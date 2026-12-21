
import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../../lib/mongodb";
import PendingLogin from "../../../../../models/PendingLogin";
import { sendOtpEmail } from "../../../../../lib/mailer";

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, message: "Email is required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    await connectDB();

    const pendingLogin = await PendingLogin.findOne({
      email: cleanEmail,
    });

    if (!pendingLogin) {
      return NextResponse.json(
        {
          success: false,
          message: "Login verification request not found. Please login again.",
        },
        { status: 404 }
      );
    }

    // 60 seconds resend cooldown
    if (pendingLogin.otpSentAt) {
      const secondsSinceLastOtp =
        (Date.now() - new Date(pendingLogin.otpSentAt).getTime()) / 1000;

      if (secondsSinceLastOtp < 60) {
        const remainingSeconds = Math.ceil(60 - secondsSinceLastOtp);

        return NextResponse.json(
          {
            success: false,
            message: `Please wait ${remainingSeconds} seconds before requesting another OTP.`,
            resendAfter: remainingSeconds,
          },
          { status: 429 }
        );
      }
    }

    // Generate new 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // Hash OTP
    const otpHash = await bcrypt.hash(otp, 12);

    // Update pending login record
    pendingLogin.otpHash = otpHash;
    pendingLogin.expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    pendingLogin.otpSentAt = new Date();
    pendingLogin.attempts = 0;

    await pendingLogin.save();

    // Send OTP email
    await sendOtpEmail(cleanEmail, otp, "login");

    return NextResponse.json(
      {
        success: true,
        message: "A new login verification code has been sent to your email.",
        expiresIn: 300,
        resendAfter: 60,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login Resend OTP Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to resend OTP. Please try again.",
      },
      { status: 500 }
    );
  }
}
