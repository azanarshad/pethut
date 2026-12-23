
import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";

import User from "@/models/Users";
import Question from "@/models/Question";

const ALLOWED_CONTEXT_TYPES = [
  "brand",
  "product",
  "gift-card",
  "order",
  "page",
];

// GET: Load questions for a specific context
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    let contextType = searchParams
      .get("contextType")
      ?.trim()
      .toLowerCase();

    let contextId = searchParams.get("contextId")?.trim();

    // Backward compatibility with old brandSlug requests
    if (!contextType || !contextId) {
      const brandSlug = searchParams
        .get("brandSlug")
        ?.trim()
        .toLowerCase();

      if (brandSlug) {
        contextType = "brand";
        contextId = brandSlug;
      }
    }

    if (
      !contextType ||
      !contextId ||
      !ALLOWED_CONTEXT_TYPES.includes(contextType)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid question context is required.",
        },
        { status: 400 }
      );
    }

    let query = {
      contextType,
      contextId,
    };

    // Also include old brand questions that do not have context fields
    if (contextType === "brand") {
      query = {
        $or: [
          {
            contextType: "brand",
            contextId,
          },
          {
            brandSlug: contextId.toLowerCase(),
            contextType: { $exists: false },
          },
          {
            brandSlug: contextId.toLowerCase(),
            contextType: null,
          },
        ],
      };
    }

    const questions = await Question.find(query)
      .sort({ createdAt: -1 })
      .lean();

    // Collect question and reply user IDs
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

    // Fetch user information
    const users = userIds.size
      ? await User.find({
          _id: { $in: [...userIds] },
        })
          .select("_id name profileImage")
          .lean()
      : [];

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
      const questionUser = userMap.get(
        question.userId?.toString()
      );

      const repliesWithUsers = (question.replies || []).map(
        (reply) => {
          const replyUser = userMap.get(
            reply.userId?.toString()
          );

          return {
            ...reply,
            name: replyUser?.name || "Customer",
            profileImage: replyUser?.profileImage || "",
          };
        }
      );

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
      {
        success: false,
        message: "Failed to fetch questions.",
      },
      { status: 500 }
    );
  }
}

// POST: Add a question to a specific context
export async function POST(request) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login to ask a question.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    let contextType = body.contextType
      ?.trim()
      .toLowerCase();

    let contextId = body.contextId?.trim();

    // Backward compatibility with old brand-based requests
    const brandSlug = body.brandSlug
      ?.trim()
      .toLowerCase();

    const brandName = body.brandName?.trim();

    if (!contextType || !contextId) {
      if (brandSlug) {
        contextType = "brand";
        contextId = brandSlug;
      }
    }

    if (
      !contextType ||
      !contextId ||
      !ALLOWED_CONTEXT_TYPES.includes(contextType) ||
      contextId.length > 200
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid question context is required.",
        },
        { status: 400 }
      );
    }

    const questionText =
      typeof body.question === "string"
        ? body.question.trim()
        : "";

    if (!questionText || questionText.length > 2000) {
      return NextResponse.json(
        {
          success: false,
          message: "Question is required (max 2000 characters).",
        },
        { status: 400 }
      );
    }

    const user = await User.findById(
      currentUser.userId
    ).select("name email profileImage");

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User account not found.",
        },
        { status: 404 }
      );
    }

    // Keep legacy brand fields for brand questions
    const questionData = {
      contextType,
      contextId,
      userId: user._id,
      question: questionText,
      replies: [],
    };

    if (contextType === "brand") {
      questionData.brandSlug = contextId.toLowerCase();
      questionData.brandName = brandName || contextId;
    }

    const newQuestion = await Question.create(questionData);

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
      {
        success: false,
        message: "Failed to submit question.",
      },
      { status: 500 }
    );
  }
}
