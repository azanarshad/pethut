
import { NextResponse } from "next/server";
import { sendOtpEmail } from "../../../lib/mailer";

export async function GET() {
  try {
    await sendOtpEmail(
      process.env.SMTP_USER,
      "123456",
      "signup"
    );

    return NextResponse.json({
      success: true,
      message: "Test email sent successfully!",
    });
  } catch (error) {
    console.error("SMTP Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Email could not be sent.",
      },
      { status: 500 }
    );
  }
}
