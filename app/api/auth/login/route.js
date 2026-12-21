import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../lib/mongodb";
import User from "../../../../models/Users";
import PendingLogin from "../../../../models/PendingLogin";
import { sendOtpEmail } from "../../../../lib/mailer";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 },
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    await connectDB();

    // Find user
    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 },
      );
    }

    // Verify password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 },
      );
    }

    if (!user || !user.password) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Check existing OTP cooldown
    const existingPending = await PendingLogin.findOne({
      email: cleanEmail,
    });

    if (existingPending?.otpSentAt) {
      const secondsSinceLastOtp =
        (Date.now() - new Date(existingPending.otpSentAt).getTime()) / 1000;

      if (secondsSinceLastOtp < 60) {
        const remainingSeconds = Math.ceil(60 - secondsSinceLastOtp);

        return NextResponse.json(
          {
            success: true,
            requiresVerification: true,
            email: cleanEmail,
            message: "A login verification code has already been sent.",
            resendAfter: remainingSeconds,
          },
          { status: 200 },
        );
      }
    }

    // Generate OTP
    const otp = randomInt(100000, 1000000).toString();
    const otpHash = await bcrypt.hash(otp, 12);

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const otpSentAt = new Date();

    await PendingLogin.findOneAndUpdate(
      { email: cleanEmail },
      {
        email: cleanEmail,
        otpHash,
        expiresAt,
        otpSentAt,
        attempts: 0,
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    // Send login OTP email
    try {
      await sendOtpEmail(cleanEmail, otp, "login");
    } catch (emailError) {
      console.error("Login OTP Email Error:", emailError);

      await PendingLogin.deleteOne({ email: cleanEmail });

      return NextResponse.json(
        { message: "Unable to send verification email. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        requiresVerification: true,
        email: cleanEmail,
        message: "Login verification code sent to your email.",
        expiresIn: 300,
        resendAfter: 60,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Login API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
