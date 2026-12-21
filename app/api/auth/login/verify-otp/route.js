
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

import connectDB from "../../../../../lib/mongodb";
import User from "../../../../../models/Users";
import PendingLogin from "../../../../../models/PendingLogin";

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

    // Find pending login
    const pendingLogin = await PendingLogin.findOne({
      email: cleanEmail,
    });

    if (!pendingLogin) {
      return NextResponse.json(
        {
          message: "No pending login found. Please login again.",
        },
        { status: 404 }
      );
    }

    // Check OTP expiry
    if (pendingLogin.expiresAt.getTime() <= Date.now()) {
      await PendingLogin.deleteOne({
        _id: pendingLogin._id,
      });

      return NextResponse.json(
        {
          message: "OTP has expired. Please login again.",
        },
        { status: 410 }
      );
    }

    // Maximum 5 attempts
    if (pendingLogin.attempts >= 5) {
      await PendingLogin.deleteOne({
        _id: pendingLogin._id,
      });

      return NextResponse.json(
        {
          message: "Too many incorrect attempts. Please login again.",
        },
        { status: 429 }
      );
    }

    // Compare OTP hash
    const isOtpValid = await bcrypt.compare(
      cleanOtp,
      pendingLogin.otpHash
    );

    if (!isOtpValid) {
      const nextAttempts = pendingLogin.attempts + 1;

      if (nextAttempts >= 5) {
        await PendingLogin.deleteOne({
          _id: pendingLogin._id,
        });

        return NextResponse.json(
          {
            message: "Too many incorrect attempts. Please login again.",
          },
          { status: 429 }
        );
      }

      await PendingLogin.updateOne(
        { _id: pendingLogin._id },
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

    // Find user again before creating session
    const user = await User.findOne({
      email: cleanEmail,
    });

    if (!user) {
      await PendingLogin.deleteOne({
        _id: pendingLogin._id,
      });

      return NextResponse.json(
        { message: "User account not found. Please login again." },
        { status: 404 }
      );
    }

    // JWT secret
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing.");
    }

    const secretKey = new TextEncoder().encode(secret);

    // Create JWT
    const token = await new SignJWT({
      userId: user._id.toString(),
      role: user.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(secretKey);

    // Delete pending login after successful verification
    await PendingLogin.deleteOne({
      _id: pendingLogin._id,
    });

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        message: "Email verified and login successful!",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );

    // Set HTTP-only login cookie
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;

  } catch (error) {
    console.error("Login Verify OTP API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
