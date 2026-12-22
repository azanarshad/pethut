
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function GET() {
  try {
    const result = await cloudinary.uploader.upload(
      "https://res.cloudinary.com/demo/image/upload/sample.jpg",
      {
        folder: "pethut/test",
        resource_type: "image",
      }
    );

    return NextResponse.json({
      success: true,
      message: "Cloudinary upload successful",
      public_id: result.public_id,
      secure_url: result.secure_url,
    });
  } catch (error) {
    console.error("CLOUDINARY UPLOAD TEST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
        http_code: error.http_code,
        name: error.name,
      },
      { status: 500 }
    );
  }
}
