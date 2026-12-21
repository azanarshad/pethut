
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

import connectDB from "../../../../../lib/mongodb";
import User from "../../../../../models/Users";
import PendingSignup from "../../../../../models/PendingSignup";

export async function POST(request) {
  try {
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { message: "Email and OTP are required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = String(otp).trim();

    if (!/^\d{6}$/.test(cleanOtp)) {
      return NextResponse.json(
        { message: "Please enter a valid 6-digit OTP." },
        { status: 400 }
      );
    }

    await connectDB();

    // Find pending signup
    const pendingSignup = await PendingSignup.findOne({
      email: cleanEmail,
    });

    if (!pendingSignup) {
      return NextResponse.json(
        {
          message: "No pending signup found. Please request a new OTP.",
        },
        { status: 404 }
      );
    }

    // Check OTP expiry
    if (pendingSignup.expiresAt.getTime() <= Date.now()) {
      await PendingSignup.deleteOne({
        _id: pendingSignup._id,
      });

      return NextResponse.json(
        { message: "OTP has expired. Please request a new one." },
        { status: 410 }
      );
    }

    // Maximum 5 attempts
    if (pendingSignup.attempts >= 5) {
      await PendingSignup.deleteOne({
        _id: pendingSignup._id,
      });

      return NextResponse.json(
        {
          message: "Too many incorrect attempts. Please request a new OTP.",
        },
        { status: 429 }
      );
    }

    // Compare entered OTP with hashed OTP
    const isOtpValid = await bcrypt.compare(
      cleanOtp,
      pendingSignup.otpHash
    );

    if (!isOtpValid) {
      const nextAttempts = pendingSignup.attempts + 1;

      if (nextAttempts >= 5) {
        await PendingSignup.deleteOne({
          _id: pendingSignup._id,
        });

        return NextResponse.json(
          {
            message: "Too many incorrect attempts. Please request a new OTP.",
          },
          { status: 429 }
        );
      }

      await PendingSignup.updateOne(
        { _id: pendingSignup._id },
        { $inc: { attempts: 1 } }
      );

      return NextResponse.json(
        {
          message: "Incorrect OTP. Please try again.",
          attemptsRemaining: 5 - nextAttempts,
        },
        { status: 400 }
      );
    }

    // Check if account already exists
    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      await PendingSignup.deleteOne({
        _id: pendingSignup._id,
      });

      return NextResponse.json(
        { message: "This email is already registered." },
        { status: 409 }
      );
    }

    // Create user account after successful verification
    const newUser = await User.create({
      name: pendingSignup.name,
      email: pendingSignup.email,
      password: pendingSignup.password,
    });

    // Automatically login user after successful verification
const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET is not configured.");
}

const token = await new SignJWT({
  userId: newUser._id.toString(),
  role: newUser.role,
})
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("7d")
  .sign(new TextEncoder().encode(secret));

    // Delete pending signup data
    await PendingSignup.deleteOne({
      _id: pendingSignup._id,
    });

    const response = NextResponse.json(
  {
    success: true,
    message: "Email verified and account created successfully!",
    user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    },
  },
  { status: 201 }
);

response.cookies.set("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
});

return response;
  } catch (error) {
    console.error("Signup Verify OTP API Error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "This email is already registered." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
