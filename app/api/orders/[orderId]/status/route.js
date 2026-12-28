import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Order from "@/models/Order";

export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user?.userId) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    await connectDB();

    const { orderId } = await params;

    if (!orderId) {
      return NextResponse.json(
        { success: false, message: "Order ID is required." },
        { status: 400 }
      );
    }

    const order = await Order.findOne({
      _id: orderId,
      userId: user.userId,
    }).select("paymentStatus orderStatus");

    if (!order) {
      return NextResponse.json(
        { success: false, message: "Order not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
    });
  } catch (error) {
    console.error("ORDER STATUS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to check order status.",
      },
      { status: 500 }
    );
  }
}