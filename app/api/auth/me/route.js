import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { loggedIn: false },
        { status: 200 }
      );
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing.");
    }

    const secretKey = new TextEncoder().encode(secret);

    const { payload } = await jwtVerify(token, secretKey);

    return NextResponse.json({
      loggedIn: true,
      user: {
        id: payload.userId,
        role: payload.role,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { loggedIn: false },
      { status: 200 }
    );
  }
}