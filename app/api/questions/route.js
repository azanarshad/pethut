
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";

import User from "@/models/Users";
import Question from "@/models/Question";

// GET: Load questions for a brand
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const brandSlug = searchParams.get("brandSlug")?.trim().toLowerCase();

    if (!brandSlug) {
      return NextResponse.json(
        { success: false, message: "Brand slug is required." },
        { status: 400 }
      );
    }

    const questions = await Question.find({ brandSlug })
      .sort({ createdAt: -1 })
      .lean();

    // Collect all question and reply user IDs
    const userIds = new Set();

    questions.forEach((question) => {
      if (question.userId) {
        userIds.add(question.userId.toString());
      }

      question.replies?.forEach((reply) => {
        if (reply.userId) {
          userIds.add(reply.userId.toString());
        }
      });
    });

    // Fetch current profile images and names
    const users = await User.find({
      _id: { $in: [...userIds] },
    })
      .select("_id name profileImage")
      .lean();

    const userMap = new Map(
      users.map((user) => [
        user._id.toString(),
        {
          name: user.name || "Customer",
          profileImage: user.profileImage || "",
        },
      ])
    );

    // Attach user information to questions and replies
    const questionsWithUsers = questions.map((question) => {
      const questionUser = userMap.get(question.userId?.toString());

      const repliesWithUsers = (question.replies || []).map((reply) => {
        const replyUser = userMap.get(reply.userId?.toString());

        return {
          ...reply,
          name: replyUser?.name || "Customer",
          profileImage: replyUser?.profileImage || "",
        };
      });

      return {
        ...question,
        name: questionUser?.name || "Customer",
        profileImage: questionUser?.profileImage || "",
        replies: repliesWithUsers,
      };
    });

    return NextResponse.json({
      success: true,
      totalQuestions: questionsWithUsers.length,
      questions: questionsWithUsers,
    });
  } catch (error) {
    console.error("GET QUESTIONS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch questions." },
      { status: 500 }
    );
  }
}

// POST: Add a question
export async function POST(request) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Please login to ask a question." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const brandSlug = body.brandSlug?.trim().toLowerCase();
    const brandName = body.brandName?.trim();
    const questionText = body.question?.trim();

    if (!brandSlug || !brandName) {
      return NextResponse.json(
        { success: false, message: "Brand information is required." },
        { status: 400 }
      );
    }

    if (
      typeof questionText !== "string" ||
      !questionText ||
      questionText.length > 2000
    ) {
      return NextResponse.json(
        { success: false, message: "Question is required (max 2000 characters)." },
        { status: 400 }
      );
    }

    const user = await User.findById(currentUser.userId).select(
      "name email profileImage"
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User account not found." },
        { status: 404 }
      );
    }

    const newQuestion = await Question.create({
      brandSlug,
      brandName,
      userId: user._id,
      question: questionText,
      replies: [],
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your question has been submitted.",
        question: {
          ...newQuestion.toObject(),
          name: user.name || "Customer",
          profileImage: user.profileImage || "",
          replies: [],
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST QUESTION ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to submit question." },
      { status: 500 }
    );
  }
}
