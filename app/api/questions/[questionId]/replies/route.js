
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";

import User from "@/models/Users";
import Question from "@/models/Question";

// POST: Reply to a question
export async function POST(request, { params }) {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Please login to reply." },
        { status: 401 }
      );
    }

    const { questionId } = await params;

    if (!mongoose.Types.ObjectId.isValid(questionId)) {
      return NextResponse.json(
        { success: false, message: "Invalid question ID." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const replyText = body.text?.trim();

    if (
      typeof replyText !== "string" ||
      !replyText ||
      replyText.length > 2000
    ) {
      return NextResponse.json(
        { success: false, message: "Reply is required (max 2000 characters)." },
        { status: 400 }
      );
    }

    const user = await User.findById(currentUser.userId).select(
      "name profileImage"
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User account not found." },
        { status: 404 }
      );
    }

    const question = await Question.findById(questionId);

    if (!question) {
      return NextResponse.json(
        { success: false, message: "Question not found." },
        { status: 404 }
      );
    }

    question.replies.push({
      userId: user._id,
      text: replyText,
    });

    await question.save();

    const savedReply = question.replies[question.replies.length - 1];

    return NextResponse.json(
      {
        success: true,
        message: "Your reply has been submitted.",
        reply: {
          ...savedReply.toObject(),
          name: user.name || "Customer",
          profileImage: user.profileImage || "",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST QUESTION REPLY ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to submit reply." },
      { status: 500 }
    );
  }
}
