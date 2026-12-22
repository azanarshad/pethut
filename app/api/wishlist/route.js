
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Wishlist from "../../../models/Whishlist";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 }
      );
    }

    const wishlist = await Wishlist.findOne({
      userId: currentUser.userId,
    }).populate("products");

    return NextResponse.json({
      products: wishlist?.products || [],
    });
  } catch (error) {
    console.error("WISHLIST GET ERROR:", error);

    return NextResponse.json(
      { message: "Unable to load wishlist." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 }
      );
    }

    const { productId } = await request.json();

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { message: "Invalid product ID." },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found." },
        { status: 404 }
      );
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId: currentUser.userId },
      { $addToSet: { products: product._id } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).populate("products");

    return NextResponse.json({
      message: "Product added to wishlist.",
      products: wishlist.products,
    });
  } catch (error) {
    console.error("WISHLIST POST ERROR:", error);

    return NextResponse.json(
      { message: "Unable to add product to wishlist." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 }
      );
    }

    const { productId } = await request.json();

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { message: "Invalid product ID." },
        { status: 400 }
      );
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId: currentUser.userId },
      { $pull: { products: productId } },
      { new: true }
    ).populate("products");

    return NextResponse.json({
      message: "Product removed from wishlist.",
      products: wishlist?.products || [],
    });
  } catch (error) {
    console.error("WISHLIST DELETE ERROR:", error);

    return NextResponse.json(
      { message: "Unable to remove product." },
      { status: 500 }
    );
  }
}
