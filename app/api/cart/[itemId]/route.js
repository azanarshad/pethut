
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Cart from "@/models/Cart";

const populateCart = async (cart) => {
  await cart.populate({
    path: "items.productId",
    select: "name brand price oldPrice images stock isActive",
  });

  return {
    success: true,
    cart: cart.items
      .filter((item) => item.productId)
      .map((item) => {
        const product = item.productId;

        return {
          id: String(product._id),
          _id: String(product._id),
          cartItemId: String(item._id),

          cartKey: [
            String(product._id),
            item.size || "",
            item.flavour || "",
            item.plan || "once",
            item.hutPassChoice || "",
          ].join("::"),

          name: product.name,
          brand: product.brand,
          price: product.price,
          oldPrice: product.oldPrice,
          image: product.images?.[0] || "",

          size: item.size || "",
          flavour: item.flavour || "",
          plan: item.plan || "once",
          hutPassChoice: item.hutPassChoice || "",
          qty: item.qty,
        };
      }),
  };
};

// PATCH: Update quantity and/or Autoship plan
export async function PATCH(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const { itemId } = await params;

    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return NextResponse.json(
        { success: false, message: "Invalid cart item ID." },
        { status: 400 }
      );
    }

    const body = await request.json();

    const hasQty =
      Object.prototype.hasOwnProperty.call(body, "qty") ||
      Object.prototype.hasOwnProperty.call(body, "quantity");

    const hasPlan = Object.prototype.hasOwnProperty.call(body, "plan");

    const hasHutPassChoice =
      Object.prototype.hasOwnProperty.call(body, "hutPassChoice");

    if (!hasQty && !hasPlan && !hasHutPassChoice) {
      return NextResponse.json(
        { success: false, message: "No valid update information provided." },
        { status: 400 }
      );
    }

    let qty;

    if (hasQty) {
      qty = Math.floor(Number(body.qty ?? body.quantity));

      if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
        return NextResponse.json(
          { success: false, message: "Quantity must be between 1 and 99." },
          { status: 400 }
        );
      }
    }

    if (hasPlan && !["once", "hutpass"].includes(body.plan)) {
      return NextResponse.json(
        { success: false, message: "Invalid purchase plan." },
        { status: 400 }
      );
    }

    if (hasHutPassChoice) {
      if (
        typeof body.hutPassChoice !== "string" ||
        body.hutPassChoice.length > 50
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid HutPass choice." },
          { status: 400 }
        );
      }
    }

    await connectDB();

    const cart = await Cart.findOne({
      userId: user.userId,
    });

    if (!cart) {
      return NextResponse.json(
        { success: false, message: "Cart not found." },
        { status: 404 }
      );
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return NextResponse.json(
        { success: false, message: "Cart item not found." },
        { status: 404 }
      );
    }

    if (hasQty) {
      item.qty = qty;
    }

    if (hasPlan) {
      item.plan = body.plan;

      // A Buy Once item should not retain an Autoship choice.
      if (body.plan === "once") {
        item.hutPassChoice = "";
      } else if (!hasHutPassChoice && !item.hutPassChoice) {
        item.hutPassChoice = "autoship";
      }
    }

    if (hasHutPassChoice) {
      item.hutPassChoice = body.hutPassChoice;
    }

    await cart.save();

    return NextResponse.json({
      ...(await populateCart(cart)),
      message: "Cart updated successfully.",
    });
  } catch (error) {
    console.error("UPDATE CART ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update cart." },
      { status: 500 }
    );
  }
}

// DELETE: Remove one item
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const { itemId } = await params;

    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return NextResponse.json(
        { success: false, message: "Invalid cart item ID." },
        { status: 400 }
      );
    }

    await connectDB();

    const cart = await Cart.findOne({
      userId: user.userId,
    });

    if (!cart) {
      return NextResponse.json(
        { success: false, message: "Cart not found." },
        { status: 404 }
      );
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return NextResponse.json(
        { success: false, message: "Cart item not found." },
        { status: 404 }
      );
    }

    item.deleteOne();

    await cart.save();

    return NextResponse.json({
      ...(await populateCart(cart)),
      message: "Product removed from cart.",
    });
  } catch (error) {
    console.error("REMOVE CART ITEM ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to remove cart item." },
      { status: 500 }
    );
  }
}
