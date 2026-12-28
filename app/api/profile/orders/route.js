import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import  connectDB  from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login to view your orders." },
        { status: 401 }
      );
    }

    await connectDB();

    const orders = await Order.find({
      userId: user.userId,
      paymentStatus: "paid",
    })
      .select(
        "_id items shippingAddress pricing paymentStatus orderStatus createdAt updatedAt"
      )
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      orders: orders.map((order) => ({
        ...order,
        _id: order._id.toString(),
      })),
    });
  } catch (error) {
    console.error("Fetch orders error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load your orders." },
      { status: 500 }
    );
  }
}