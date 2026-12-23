
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Cart from "@/models/Cart";
import Product from "@/models/Product";

const createCartKey = (item) =>
  [
    String(item.productId || item.id || ""),
    String(item.size || ""),
    String(item.flavour || ""),
    String(item.plan || "once"),
    String(item.hutPassChoice || ""),
  ].join("::");

const formatCartItem = (item) => {
  const product = item.productId;

  if (!product || typeof product === "string") {
    return null;
  }

  return {
    id: String(product._id),
    _id: String(product._id),
    cartItemId: String(item._id),
    cartKey: createCartKey({
      productId: product._id,
      size: item.size,
      flavour: item.flavour,
      plan: item.plan,
      hutPassChoice: item.hutPassChoice,
    }),

    name: product.name,
    brand: product.brand,
    price: product.price,
    oldPrice: product.oldPrice,
    image: product.images?.[0] || "",

    size: item.size,
    flavour: item.flavour,
    plan: item.plan,
    hutPassChoice: item.hutPassChoice,
    qty: item.qty,
  };
};

const getCartResponse = (cart) => ({
  success: true,
  cart: cart.items
    .map(formatCartItem)
    .filter(Boolean),
});

// GET: Current user's cart
export async function GET() {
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
    }).populate({
      path: "items.productId",
      select:
        "name brand price oldPrice images stock isActive",
    });

    if (!cart) {
      return NextResponse.json({
        success: true,
        cart: [],
      });
    }

    return NextResponse.json(getCartResponse(cart));
  } catch (error) {
    console.error("GET CART ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load cart." },
      { status: 500 }
    );
  }
}

// POST: Add product to cart
export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const productId = String(body.productId || body.id || "");
    const qty = Math.floor(Number(body.qty || body.quantity || 1));

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      return NextResponse.json(
        { success: false, message: "Quantity must be between 1 and 99." },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findOne({
      _id: productId,
      isActive: true,
    }).select(
      "name brand price oldPrice images stock isActive"
    );

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    if (
      String(product.stock || "").toLowerCase() ===
      "out of stock"
    ) {
      return NextResponse.json(
        { success: false, message: "This product is out of stock." },
        { status: 400 }
      );
    }

    const size = String(body.size || "");
    const flavour = String(body.flavour || "");
    const plan = String(body.plan || "once");
    const hutPassChoice = String(body.hutPassChoice || "");

    let cart = await Cart.findOne({
      userId: user.userId,
    });

    if (!cart) {
      cart = new Cart({
        userId: user.userId,
        items: [],
      });
    }

    const existingItem = cart.items.find((item) => {
      return (
        String(item.productId) === productId &&
        item.size === size &&
        item.flavour === flavour &&
        item.plan === plan &&
        item.hutPassChoice === hutPassChoice
      );
    });

    if (existingItem) {
      const newQty = existingItem.qty + qty;

      if (newQty > 99) {
        return NextResponse.json(
          { success: false, message: "Maximum quantity is 99." },
          { status: 400 }
        );
      }

      existingItem.qty = newQty;
    } else {
      cart.items.push({
        productId: product._id,
        size,
        flavour,
        plan,
        hutPassChoice,
        qty,
      });
    }

    await cart.save();

    await cart.populate({
      path: "items.productId",
      select:
        "name brand price oldPrice images stock isActive",
    });

    return NextResponse.json(
      {
        ...getCartResponse(cart),
        message: "Product added to cart.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("ADD TO CART ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to add product to cart." },
      { status: 500 }
    );
  }
}
