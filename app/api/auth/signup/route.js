
import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import User from "../../../../models/Users";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    // 1. Frontend se data receive karna
    const { name, email, password, confirmPassword } =
      await request.json();

    // 2. Check karna ke tamam fields mojood hain
    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { message: "Please fill in all fields." },
        { status: 400 }
      );
    }

    // 3. Email aur name ko clean karna
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // 4. Password validation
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

    // 5. Database connection
    await connectDB();

    // 6. Check karna ke email pehle se registered to nahi
    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "This email is already registered." },
        { status: 409 }
      );
    }

    // 7. Password ko hash karna
    const hashedPassword = await bcrypt.hash(password, 12);

    // 8. Database mein user create karna
    const newUser = await User.create({
      name: cleanName,
      email: cleanEmail,
      password: hashedPassword,
    });

    // 9. Success response
    return NextResponse.json(
      {
        message: "Account created successfully!",
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
