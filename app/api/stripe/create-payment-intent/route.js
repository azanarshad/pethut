import { NextResponse } from "next/server";
import Stripe from "stripe";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Cart from "@/models/Cart";
import Order from "@/models/Order";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  let paymentIntent = null;
  let createdOrder = null;

  try {
    const user = await getCurrentUser();

    if (!user?.userId) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();

    const {
      shippingAddress,
      billingAddress,
      autoship,
      promoCode,
    } = body;

    if (
      !shippingAddress?.fullName?.trim() ||
      !shippingAddress?.street?.trim() ||
      !shippingAddress?.zipCode?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete your shipping address.",
        },
        { status: 400 }
      );
    }

    const cart = await Cart.findOne({
      userId: user.userId,
    }).populate({
      path: "items.productId",
      select: "name brand price images stock isActive",
    });

    if (!cart || !cart.items.length) {
      return NextResponse.json(
        { success: false, message: "Your cart is empty." },
        { status: 400 }
      );
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.productId;
      const qty = Number(item.qty);

      if (!product || product.isActive === false) {
        return NextResponse.json(
          {
            success: false,
            message: "A product is unavailable.",
          },
          { status: 400 }
        );
      }

      if (
        !Number.isInteger(qty) ||
        qty < 1 ||
        qty > 99
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid product quantity.",
          },
          { status: 400 }
        );
      }

      const price = Number(product.price);

      if (!Number.isFinite(price) || price < 0) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid product price.",
          },
          { status: 400 }
        );
      }

      subtotal += price * qty;

      orderItems.push({
        cartItemId: item._id,
        productId: product._id,
        name: product.name,
        brand: product.brand || "",
        price,
        qty,
        image: product.images?.[0] || "",
        size: item.size || "",
        flavour: item.flavour || "",
        plan: item.plan || "once",
        hutPassChoice: item.hutPassChoice || "",
      });
    }

    const shipping =
      subtotal >= 49 || subtotal === 0 ? 0 : 4.95;

    const discount = 0;
    const beforeTax = subtotal + shipping - discount;
    const tax = beforeTax * 0.06;
    const total = beforeTax + tax;
    const amount = Math.round(total * 100);

    if (amount < 50) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment amount is too small.",
        },
        { status: 400 }
      );
    }

    paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "gbp",
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        userId: String(user.userId),
      },
    });

    createdOrder = await Order.create({
      userId: user.userId,
      items: orderItems,
      shippingAddress,
      billingAddress: billingAddress?.street
        ? billingAddress
        : shippingAddress,
      autoship: autoship || {},
      promoCode: promoCode || "",
      pricing: {
        subtotal,
        shipping,
        discount,
        tax,
        total,
        currency: "gbp",
      },
      stripePaymentIntentId: paymentIntent.id,
      paymentStatus: "pending",
      orderStatus: "pending",
    });

    await stripe.paymentIntents.update(paymentIntent.id, {
      metadata: {
        userId: String(user.userId),
        orderId: String(createdOrder._id),
      },
    });

    return NextResponse.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      orderId: String(createdOrder._id),
      amount,
      currency: "gbp",
    });
  } catch (error) {
    console.error("CREATE PAYMENT INTENT ERROR:", error);

    if (createdOrder) {
      try {
        await Order.deleteOne({ _id: createdOrder._id });
      } catch (deleteError) {
        console.error("PENDING ORDER CLEANUP ERROR:", deleteError);
      }
    }

    if (paymentIntent) {
      try {
        await stripe.paymentIntents.cancel(paymentIntent.id);
      } catch (cancelError) {
        console.error(
          "PAYMENT INTENT CANCEL ERROR:",
          cancelError
        );
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to prepare your order and payment.",
      },
      { status: 500 }
    );
  }
}