import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";
import User from "@/models/Users";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    // 1. Check login
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 },
      );
    }

    // 2. Get uploaded image
    const formData = await request.formData();
    const file = formData.get("image");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { message: "Please select an image." },
        { status: 400 },
      );
    }

    // 3. Validate image type
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { message: "Only image files are allowed." },
        { status: 400 },
      );
    }

    // 4. Validate image size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: "Image must be smaller than 5MB." },
        { status: 400 },
      );
    }

    // 5. Connect MongoDB
    await connectDB();

    const user = await User.findById(currentUser.userId);

    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    // 6. Convert image into buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 7. Upload image to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "pethut/profile-images",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary Raw Error:", error);
            reject(error);
          } else {
            resolve(result);
          }
        },
      );

      uploadStream.end(buffer);
    });

    // 8. Save image URL in MongoDB
    user.profileImage = uploadResult.secure_url;
    user.profileImagePublicId = uploadResult.public_id;

    await user.save();

    // 9. Send success response
    return NextResponse.json({
      success: true,
      message: "Profile picture uploaded successfully.",
      profileImage: user.profileImage,
    });
  } catch (error) {
    console.error("PROFILE UPLOAD ERROR DETAILS:", {
      message: error.message,
      name: error.name,
      http_code: error.http_code,
      error: error.error,
      response: error.response,
      stack: error.stack,
    });

    // Temporary check in Node / route (secret log na karein)
    console.log("CLOUD_CFG:", {
      cloud: process.env.CLOUDINARY_CLOUD_NAME,
      keyLen: process.env.CLOUDINARY_API_KEY?.length,
      secretLen: process.env.CLOUDINARY_API_SECRET?.length,
    });

    return NextResponse.json(
      {
        success: false,
        message: "Unable to upload profile picture.",
      },
      { status: 500 },
    );
  }
}
