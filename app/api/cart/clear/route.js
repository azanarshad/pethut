
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Cart from "@/models/Cart";

export async function DELETE() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    await connectDB();

    const cart = await Cart.findOne({
      userId: user.userId,
    });

    if (!cart) {
      return NextResponse.json({
        success: true,
        cart: [],
        message: "Cart is already empty.",
      });
    }

    cart.items = [];

    await cart.save();

    return NextResponse.json({
      success: true,
      cart: [],
      message: "Cart cleared successfully.",
    });
  } catch (error) {
    console.error("CLEAR CART ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to clear cart." },
      { status: 500 }
    );
  }
}
