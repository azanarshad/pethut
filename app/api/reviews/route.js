
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";

import User from "@/models/Users";
import Product from "@/models/Product";
import Review from "@/models/Review";

// GET: Fetch reviews of a product with actual user profile images
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { success: false, message: "Valid productId is required." },
        { status: 400 }
      );
    }

    const reviews = await Review.find({
      productId,
      status: "approved",
    })
      .sort({ createdAt: -1 })
      .lean();

    // Get unique user IDs from reviews
    const userIds = [
      ...new Set(
        reviews
          .map((review) => review.userId?.toString())
          .filter(Boolean)
      ),
    ];

    // Fetch profile images of those users
    const users = await User.find({
      _id: { $in: userIds },
    })
      .select("_id profileImage")
      .lean();

    // Create a map of user ID and profile image
    const profileImageMap = new Map(
      users.map((user) => [
        user._id.toString(),
        user.profileImage || "",
      ])
    );

    // Attach actual profile image to every review
    const reviewsWithImages = reviews.map((review) => ({
      ...review,
      profileImage:
        profileImageMap.get(review.userId?.toString()) || "",
    }));

    const totalReviews = reviewsWithImages.length;

    const averageRating =
      totalReviews > 0
        ? reviewsWithImages.reduce(
            (sum, review) => sum + review.rating,
            0
          ) / totalReviews
        : 0;

    const ratingDistribution = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    };

    reviewsWithImages.forEach((review) => {
      ratingDistribution[review.rating]++;
    });

    return NextResponse.json({
      success: true,
      totalReviews,
      averageRating: Number(averageRating.toFixed(1)),
      ratingDistribution,
      reviews: reviewsWithImages,
    });
  } catch (error) {
    console.error("GET REVIEWS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch reviews." },
      { status: 500 }
    );
  }
}

// POST: Submit a new review with user's actual profile image
export async function POST(request) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Please login to submit a review." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const { productId, rating, title, text } = body;

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, message: "Rating must be between 1 and 5." },
        { status: 400 }
      );
    }

    if (
      typeof text !== "string" ||
      !text.trim() ||
      text.trim().length > 2000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Review text is required (max 2000 characters).",
        },
        { status: 400 }
      );
    }

    if (title && (typeof title !== "string" || title.trim().length > 120)) {
      return NextResponse.json(
        {
          success: false,
          message: "Review title must be under 120 characters.",
        },
        { status: 400 }
      );
    }

    // Get authenticated user including profile image
    const user = await User.findById(currentUser.userId).select(
      "name email profileImage"
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User account not found." },
        { status: 404 }
      );
    }

    const product = await Product.findById(productId).select("_id");

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    const existingReview = await Review.findOne({
      productId,
      userId: user._id,
    });

    if (existingReview) {
      return NextResponse.json(
        {
          success: false,
          message: "You have already reviewed this product.",
        },
        { status: 409 }
      );
    }

    const newReview = await Review.create({
      productId,
      userId: user._id,
      name: user.name,
      email: user.email,
      rating,
      title: typeof title === "string" ? title.trim() : "",
      text: text.trim(),
      status: "approved",
    });

    // Return review with actual profile image
    const reviewWithImage = {
      ...newReview.toObject(),
      profileImage: user.profileImage || "",
    };

    return NextResponse.json(
      {
        success: true,
        message: "Your review has been published successfully!",
        review: reviewWithImage,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "You have already reviewed this product.",
        },
        { status: 409 }
      );
    }

    console.error("POST REVIEW ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to submit review." },
      { status: 500 }
    );
  }
}
