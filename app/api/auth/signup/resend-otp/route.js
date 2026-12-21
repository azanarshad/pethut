
import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../../lib/mongodb";
import PendingSignup from "../../../../../models/PendingSignup";
import { sendOtpEmail } from "../../../../../lib/mailer";

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { message: "Email is required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    await connectDB();

    const pendingSignup = await PendingSignup.findOne({
      email: cleanEmail,
    });

    if (!pendingSignup) {
      return NextResponse.json(
        {
          message:
            "No pending signup found. Please start signup again.",
        },
        { status: 404 }
      );
    }

    
    // 60-second resend cooldown
if (pendingSignup.otpSentAt) {
  const secondsSinceLastOtp =
    (Date.now() - new Date(pendingSignup.otpSentAt).getTime()) / 1000;

  if (secondsSinceLastOtp < 60) {
    const remainingSeconds = Math.ceil(
      60 - secondsSinceLastOtp
    );

    return NextResponse.json(
      {
        message: `Please wait ${remainingSeconds} seconds before requesting another OTP.`,
      },
      { status: 429 }
    );
  }
}

    // Generate a new 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();
    const otpHash = await bcrypt.hash(otp, 12);

    pendingSignup.otpHash = otpHash;
    pendingSignup.expiresAt = new Date(
      Date.now() + 5 * 60 * 1000
    );
    pendingSignup.otpSentAt = new Date();
    pendingSignup.attempts = 0;

    await pendingSignup.save();

    try {
      await sendOtpEmail(cleanEmail, otp, "signup");
    } catch (emailError) {
      console.error("Resend OTP Email Error:", emailError);

      return NextResponse.json(
        {
          message: "Unable to send OTP. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "A new OTP has been sent to your email.",
        expiresIn: 300,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Resend Signup OTP API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
