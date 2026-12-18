
import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../../lib/mongodb";
import User from "../../../../../models/Users";
import PendingSignup from "../../../../../models/PendingSignup";
import { sendOtpEmail } from "../../../../../lib/mailer";

export async function POST(request) {
  try {
    const { name, email, password, confirmPassword } =
      await request.json();

    // 1. Validate required fields
    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { message: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // 2. Validate name and email
    if (cleanName.length < 2 || cleanName.length > 80) {
      return NextResponse.json(
        { message: "Name must be between 2 and 80 characters." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 3. Validate password
    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { message: "Passwords do not match." },
        { status: 400 }
      );
    }

    await connectDB();

    // 4. Check existing registered user
    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "This email is already registered." },
        { status: 409 }
      );
    }

    // 5. Check pending signup and resend cooldown
    const existingPending = await PendingSignup.findOne({
      email: cleanEmail,
    });

    if (existingPending && existingPending.otpSentAt) {
      const secondsSinceLastOtp =
        (Date.now() - existingPending.otpSentAt.getTime()) / 1000;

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

    // 6. Generate 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // 7. Hash password and OTP
    const hashedPassword = await bcrypt.hash(password, 12);
    const otpHash = await bcrypt.hash(otp, 12);

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const otpSentAt = new Date();

    // 8. Save pending signup
    await PendingSignup.findOneAndUpdate(
      { email: cleanEmail },
      {
        name: cleanName,
        email: cleanEmail,
        password: hashedPassword,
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
      }
    );

    // 9. Send OTP email
    try {
      await sendOtpEmail(cleanEmail, otp, "signup");
    } catch (emailError) {
      console.error("Signup OTP Email Error:", emailError);

      await PendingSignup.deleteOne({ email: cleanEmail });

      return NextResponse.json(
        { message: "Unable to send OTP email. Please try again later." },
        { status: 500 }
      );
    }

    // 10. Success response
    return NextResponse.json(
      {
        success: true,
        message: "OTP sent successfully to your email.",
        email: cleanEmail,
        expiresIn: 300,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Signup Send OTP API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
