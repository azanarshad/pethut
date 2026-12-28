import { NextResponse } from "next/server";
import Stripe from "stripe";

import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";
import Cart from "@/models/Cart";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      {
        success: false,
        message: "Missing Stripe signature.",
      },
      { status: 400 }
    );
  }

  let event;

  try {
    const body = await request.text();

    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error(
      "STRIPE WEBHOOK SIGNATURE ERROR:",
      error.message
    );

    return NextResponse.json(
      {
        success: false,
        message: "Invalid webhook signature.",
      },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    switch (event.type) {
      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object;

        const order = await Order.findOne({
          stripePaymentIntentId: paymentIntent.id,
        });

        if (!order) {
          console.error(
            "No order found for PaymentIntent:",
            paymentIntent.id
          );

          return NextResponse.json(
            {
              received: false,
              message: "Order not found.",
            },
            { status: 500 }
          );
        }

        // Verify that this PaymentIntent belongs to this order.
        if (
          paymentIntent.metadata?.orderId !==
            String(order._id) ||
          paymentIntent.metadata?.userId !==
            String(order.userId)
        ) {
          console.error("PaymentIntent metadata mismatch.");

          return NextResponse.json(
            {
              received: false,
              message: "Payment metadata mismatch.",
            },
            { status: 400 }
          );
        }

        // Verify the actual successful payment amount.
        const expectedAmount = Math.round(
          Number(order.pricing.total) * 100
        );

        if (
          paymentIntent.currency !== "gbp" ||
          paymentIntent.amount_received !== expectedAmount
        ) {
          console.error("Payment amount/currency mismatch:", {
            paymentIntentId: paymentIntent.id,
            expectedAmount,
            receivedAmount: paymentIntent.amount_received,
            currency: paymentIntent.currency,
          });

          return NextResponse.json(
            {
              received: false,
              message: "Payment amount verification failed.",
            },
            { status: 400 }
          );
        }

        // Mark the order as paid. Repeated webhook events
        // will not downgrade an already-paid order.
        await Order.updateOne(
          {
            _id: order._id,
            paymentStatus: { $ne: "paid" },
          },
          {
            $set: {
              paymentStatus: "paid",
              orderStatus: "processing",
            },
          }
        );

        // Remove only cart items that were part of this order.
        const purchasedCartItemIds = order.items
          .map((item) => item.cartItemId)
          .filter(Boolean);

        if (purchasedCartItemIds.length > 0) {
          await Cart.updateOne(
            { userId: order.userId },
            {
              $pull: {
                items: {
                  _id: { $in: purchasedCartItemIds },
                },
              },
            }
          );
        }

        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object;

        await Order.updateOne(
          {
            stripePaymentIntentId: paymentIntent.id,
            paymentStatus: "pending",
          },
          {
            $set: {
              paymentStatus: "failed",
              orderStatus: "pending",
            },
          }
        );

        break;
      }

      default:
        console.log(
          `Unhandled Stripe event: ${event.type}`
        );
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("STRIPE WEBHOOK ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Webhook processing failed.",
      },
      { status: 500 }
    );
  }
}