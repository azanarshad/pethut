
import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../../lib/mongodb";
import PendingPasswordReset from "../../../../../models/PendingPasswordReset";

export async function POST(request) {
  try {
    await connectDB();

    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { success: false, message: "Email and OTP are required." },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(String(otp))) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 6-digit OTP." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    const pending = await PendingPasswordReset.findOne({
      email: normalizedEmail,
    });

    if (!pending) {
      return NextResponse.json(
        { success: false, message: "OTP expired or not found. Please request a new one." },
        { status: 400 }
      );
    }

    // Check OTP expiry
    if (pending.expiresAt.getTime() < Date.now()) {
      await PendingPasswordReset.deleteOne({ _id: pending._id });

      return NextResponse.json(
        { success: false, message: "OTP has expired. Please request a new one." },
        { status: 400 }
      );
    }

    // Maximum 5 attempts
    if (pending.attempts >= 5) {
      await PendingPasswordReset.deleteOne({ _id: pending._id });

      return NextResponse.json(
        { success: false, message: "Too many incorrect attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    const isOtpValid = await bcrypt.compare(
      String(otp),
      pending.otpHash
    );

    if (!isOtpValid) {
      pending.attempts += 1;
      await pending.save();

      return NextResponse.json(
        {
          success: false,
          message: `Incorrect OTP. ${5 - pending.attempts} attempts remaining.`,
        },
        { status: 400 }
      );
    }

    // Generate a secure temporary reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Store only the hash of the reset token
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Reset token expires in 10 minutes
    const resetTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    pending.resetTokenHash = resetTokenHash;
    pending.resetTokenExpiresAt = resetTokenExpiresAt;
    pending.expiresAt = resetTokenExpiresAt;

    // Prevent OTP from being reused
    pending.otpHash = await bcrypt.hash(crypto.randomBytes(32).toString("hex"), 10);

    await pending.save();

    return NextResponse.json({
      success: true,
      message: "OTP verified successfully.",
      resetToken,
    });
  } catch (error) {
    console.error("Forgot password verify OTP error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
