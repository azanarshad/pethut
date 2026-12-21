
import { NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";
import { SignJWT } from "jose";

import connectDB from "../../../../lib/mongodb";
import User from "../../../../models/Users";

const googleClient = new OAuth2Client(
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
);

export async function POST(request) {
  try {
    await connectDB();

    const { credential } = await request.json();

    if (!credential) {
      return NextResponse.json(
        { success: false, message: "Google credential is missing." },
        { status: 400 }
      );
    }

    // Verify Google's ID token on the server.
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (
      !payload ||
      !payload.sub ||
      !payload.email ||
      payload.email_verified !== true
    ) {
      return NextResponse.json(
        { success: false, message: "Google account verification failed." },
        { status: 401 }
      );
    }

    const googleId = payload.sub;
    const email = payload.email.toLowerCase().trim();
    const name = payload.name || email.split("@")[0];

    // Find account using Google's permanent account ID first.
    let user = await User.findOne({ googleId });

    if (!user) {
      // Check whether this email already belongs to an account.
      user = await User.findOne({ email });

      if (user) {
        // Only automatically link existing accounts when Google
        // is authoritative for the email (Gmail or Workspace).
        const isGmail = email.endsWith("@gmail.com");
        const isGoogleWorkspace = Boolean(payload.hd);

        if (!isGmail && !isGoogleWorkspace) {
          return NextResponse.json(
            {
              success: false,
              message:
                "Please sign in with your password first, then link your Google account.",
            },
            { status: 409 }
          );
        }

        // Link Google to the existing account.
        user.googleId = googleId;
        await user.save();
      } else {
        // Create a new Google account.
        user = await User.create({
          name,
          email,
          googleId,
          role: "customer",
        });
      }
    }

    // Create the same JWT used by the existing authentication system.
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const jwtSecret = new TextEncoder().encode(secret);

    const token = await new SignJWT({
      userId: user._id.toString(),
      role: user.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(jwtSecret);

    const response = NextResponse.json({
      success: true,
      message: "Google authentication successful.",
      isNewUser: user.createdAt?.getTime() === user.updatedAt?.getTime(),
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Google authentication error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Google authentication failed. Please try again.",
      },
      { status: 500 }
    );
  }
}
