
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import Review from "@/models/Review";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const reviews = await Review.find({
      userId: currentUser.userId,
    })
      .sort({ createdAt: -1 })
      .lean();

    const productIds = [
      ...new Set(reviews.map((review) => String(review.productId))),
    ];

    const products = await Product.find({
      _id: { $in: productIds },
    })
      .select("_id name brand images price")
      .lean();

    const productMap = new Map(
      products.map((product) => [
        String(product._id),
        product,
      ])
    );

    const result = reviews.map((review) => ({
      ...review,
      product: productMap.get(String(review.productId)) || null,
    }));

    return NextResponse.json({
      success: true,
      totalReviews: result.length,
      reviews: result,
    });
  } catch (error) {
    console.error("MY REVIEWS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch your reviews." },
      { status: 500 }
    );
  }
}
