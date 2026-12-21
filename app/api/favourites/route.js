
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

import connectDB from "@/lib/mongodb";
import Favourite from "@/models/Favourite";
import Product from "@/models/Product";

async function getUserId() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token || !process.env.JWT_SECRET) {
    return null;
  }

  try {
    const secretKey = new TextEncoder().encode(
      process.env.JWT_SECRET
    );

    const { payload } = await jwtVerify(token, secretKey);

    return payload.userId || null;
  } catch {
    return null;
  }
}

// GET: Logged-in user ke favourites
export async function GET() {
  try {
    const userId = await getUserId();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          loggedIn: false,
          message: "You are not logged in.",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const favourites = await Favourite.find({ userId })
      .populate({
        path: "productId",
        match: { isActive: true },
      })
      .sort({ createdAt: -1 })
      .lean();

    const products = favourites
      .filter((item) => item.productId)
      .map((item) => ({
        ...item.productId,
        favouriteId: item._id.toString(),
      }));

    return NextResponse.json({
      success: true,
      loggedIn: true,
      products,
      total: products.length,
    });
  } catch (error) {
    console.error("Get favourites error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch favourites.",
      },
      { status: 500 }
    );
  }
}

// POST: Favourite add karna
export async function POST(request) {
  try {
    const userId = await getUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "You are not logged in." },
        { status: 401 }
      );
    }

    const { productId } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { success: false, message: "Product ID is required." },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findOne({
      _id: productId,
      isActive: true,
    });

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    await Favourite.updateOne(
      { userId, productId },
      { $setOnInsert: { userId, productId } },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Added to favourites.",
    });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({
        success: true,
        message: "Already in favourites.",
      });
    }

    console.error("Add favourite error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to add favourite." },
      { status: 500 }
    );
  }
}

// DELETE: Favourite remove karna
export async function DELETE(request) {
  try {
    const userId = await getUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "You are not logged in." },
        { status: 401 }
      );
    }

    const { productId } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { success: false, message: "Product ID is required." },
        { status: 400 }
      );
    }

    await connectDB();

    await Favourite.deleteOne({ userId, productId });

    return NextResponse.json({
      success: true,
      message: "Removed from favourites.",
    });
  } catch (error) {
    console.error("Remove favourite error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to remove favourite." },
      { status: 500 }
    );
  }
}
