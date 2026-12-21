
import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../../lib/mongodb";
import User from "../../../../../models/Users";
import PendingPasswordReset from "../../../../../models/PendingPasswordReset";
import { sendOtpEmail } from "../../../../../lib/mailer";

export async function POST(request) {
  try {
    await connectDB();

    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return NextResponse.json({
        success: true,
        message: "If an account exists, an OTP has been sent to your email.",
      });
    }

    const pending = await PendingPasswordReset.findOne({
      email: normalizedEmail,
    });

    if (!pending) {
      return NextResponse.json(
        {
          success: false,
          message: "Please start the forgot password process again.",
        },
        { status: 400 }
      );
    }

    // 60-second resend cooldown
    if (
      Date.now() - pending.otpSentAt.getTime() < 60 * 1000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please wait 60 seconds before requesting another OTP.",
        },
        { status: 429 }
      );
    }

    const otp = crypto.randomInt(100000, 1000000).toString();
    const otpHash = await bcrypt.hash(otp, 10);

    const now = new Date();

    pending.otpHash = otpHash;
    pending.expiresAt = new Date(now.getTime() + 5 * 60 * 1000);
    pending.otpSentAt = now;
    pending.attempts = 0;
    pending.resetTokenHash = null;
    pending.resetTokenExpiresAt = null;

    await pending.save();

    await sendOtpEmail(normalizedEmail, otp, "forgot-password");

    return NextResponse.json({
      success: true,
      message: "A new OTP has been sent to your email.",
    });
  } catch (error) {
    console.error("Forgot password resend OTP error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
