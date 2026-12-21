
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const jwtSecret = new TextEncoder().encode(secret);

    const { payload } = await jwtVerify(token, jwtSecret);

    if (!payload.userId) {
      return null;
    }

    return {
      userId: payload.userId,
      role: payload.role || "customer",
    };
  } catch (error) {
    return null;
  }
}

export async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  return user;
}
