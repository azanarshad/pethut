
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendOtpEmail(email, otp, purpose = "signup") {
 const subject =
  purpose === "forgot-password"
    ? "PetHut Password Reset OTP"
    : purpose === "login"
    ? "PetHut Login Verification OTP"
    : "Verify Your PetHut Email";

  const heading =
  purpose === "forgot-password"
    ? "Password Reset Verification"
    : purpose === "login"
    ? "Verify Your Login"
    : "Verify Your Email Address";

  return transporter.sendMail({
    from: `"PetHut" <${process.env.SMTP_FROM}>`,
    to: email,
    subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 25px;">
        <h2 style="color: #F6921E;">${heading}</h2>
        <p>Your PetHut verification code is:</p>
        <h1 style="letter-spacing: 8px; color: #F6921E;">${otp}</h1>
        <p>This code will expire in 5 minutes.</p>
        <p>If you did not request this code, you can ignore this email.</p>
        <p>Thank you,<br/>PetHut Team</p>
      </div>
    `,
  });
}

export default transporter;
