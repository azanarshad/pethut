
import { NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";

import connectDB from "../../../../../lib/mongodb";
import User from "../../../../../models/Users";
import PendingPasswordReset from "../../../../../models/PendingPasswordReset";

export async function POST(request) {
  try {
    await connectDB();

    const { email, resetToken, newPassword, confirmPassword } =
      await request.json();

    if (!email || !resetToken || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 8 characters long.",
        },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Passwords do not match." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    const pending = await PendingPasswordReset.findOne({
      email: normalizedEmail,
    });

    if (!pending || !pending.resetTokenHash || !pending.resetTokenExpiresAt) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired reset session. Please verify your OTP again.",
        },
        { status: 400 }
      );
    }

    // Check reset token expiry
    if (pending.resetTokenExpiresAt.getTime() < Date.now()) {
      await PendingPasswordReset.deleteOne({ _id: pending._id });

      return NextResponse.json(
        {
          success: false,
          message: "Reset session expired. Please start again.",
        },
        { status: 400 }
      );
    }

    // Hash received token and compare it with the saved hash
    const receivedTokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const isTokenValid = crypto.timingSafeEqual(
      Buffer.from(receivedTokenHash, "hex"),
      Buffer.from(pending.resetTokenHash, "hex")
    );

    if (!isTokenValid) {
      return NextResponse.json(
        { success: false, message: "Invalid reset token." },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      await PendingPasswordReset.deleteOne({ _id: pending._id });

      return NextResponse.json(
        { success: false, message: "User account not found." },
        { status: 404 }
      );
    }

    // Hash new password before saving
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    user.password = hashedPassword;
    await user.save();

    // Delete reset session after successful password change
    await PendingPasswordReset.deleteOne({ _id: pending._id });

    return NextResponse.json({
      success: true,
      message: "Password reset successfully. Please login with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
