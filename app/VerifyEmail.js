"use client";

import Choose from "@/components/Choose";
import Footer from "@/components/Footer";
import Multibanner from "@/components/Multibanner";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import delivery from "../assets/delivery.png";

const ALLOWED_ACTIONS = ["add-review", "add-question", "add-to-cart",];

export default function VerifyEmail() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("signup");
  const [nextUrl, setNextUrl] = useState("/");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(60);

  const inputRefs = useRef([]);

  // URL se email, purpose aur redirect receive karna
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const queryEmail = params.get("email");
    const queryPurpose = params.get("purpose");
    const queryNext = params.get("next");
    const queryAction = params.get("action");

    if (queryPurpose === "login" || queryPurpose === "signup") {
      setPurpose(queryPurpose);
    }

    if (queryEmail) {
      setEmail(queryEmail.trim().toLowerCase());
    } else {
      setError("Email address missing. Please try again.");
    }

    // Safe internal redirect only
    let redirectUrl = "/";

    if (
      queryNext &&
      queryNext.startsWith("/") &&
      !queryNext.startsWith("//") &&
      !queryNext.startsWith("/\\")
    ) {
      try {
        const targetUrl = new URL(
          queryNext,
          window.location.origin
        );

        if (targetUrl.origin === window.location.origin) {
          redirectUrl =
            targetUrl.pathname +
            targetUrl.search +
            targetUrl.hash;
        }
      } catch (err) {
        console.error("Invalid redirect URL:", err);
      }
    }

    // Signup aur login dono mein requested action preserve karna
    if (ALLOWED_ACTIONS.includes(queryAction)) {
      try {
        const targetUrl = new URL(
          redirectUrl,
          window.location.origin
        );

        targetUrl.searchParams.set("resumeAction", queryAction);

        redirectUrl =
          targetUrl.pathname +
          targetUrl.search +
          targetUrl.hash;
      } catch (err) {
        console.error("Action redirect error:", err);
      }
    }

    setNextUrl(redirectUrl);
  }, []);

  // Resend countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;

    const timer = setTimeout(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const getImgSrc = (img) =>
    typeof img === "object" && img?.src ? img.src : img;

  // OTP input handle karna
  const handleDigitChange = (index, value) => {
    setError("");
    setStatusMsg("");

    const digitsOnly = value.replace(/\D/g, "");

    if (!digitsOnly) {
      const updated = [...code];
      updated[index] = "";
      setCode(updated);
      return;
    }

    // Copy/paste complete OTP
    if (digitsOnly.length > 1) {
      const pasted = digitsOnly.slice(0, 6).split("");
      const nextCode = ["", "", "", "", "", ""];

      for (let i = 0; i < pasted.length; i++) {
        nextCode[i] = pasted[i];
      }

      setCode(nextCode);

      const focusIdx = Math.min(pasted.length, 5);
      inputRefs.current[focusIdx]?.focus();

      return;
    }

    const updated = [...code];
    updated[index] = digitsOnly;
    setCode(updated);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Backspace handle karna
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Correct verification API select karna
  const verifyApi =
    purpose === "login"
      ? "/api/auth/login/verify-otp"
      : "/api/auth/signup/verify-otp";

  // Correct resend API select karna
  const resendApi =
    purpose === "login"
      ? "/api/auth/login/resend-otp"
      : "/api/auth/signup/resend-otp";

  // OTP verification API
  const handleVerifySubmit = async (e) => {
    e.preventDefault();

    setError("");
    setStatusMsg("");

    const enteredOtp = code.join("");

    if (!email) {
      setError("Email address is missing. Please try again.");
      return;
    }

    if (!/^\d{6}$/.test(enteredOtp)) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(verifyApi, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp: enteredOtp,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "OTP verification failed.");
        return;
      }

      setStatusMsg(
        data.message || "Verification successful!"
      );

      setCode(["", "", "", "", "", ""]);

      // Successful verification ke baad original page par redirect
      setTimeout(() => {
        router.replace(nextUrl || "/");
        router.refresh();
      }, 1000);
    } catch (err) {
      console.error("OTP Verification Error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Signup/Login Resend OTP API
  const handleResendCode = async () => {
    if (!email || resendLoading || resendCooldown > 0) return;

    setError("");
    setStatusMsg("");

    try {
      setResendLoading(true);

      const response = await fetch(resendApi, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          setResendCooldown(
            Number(data.resendAfter) ||
              Number(data.message?.match(/\d+/)?.[0]) ||
              60
          );
        }

        setError(data.message || "Unable to resend OTP.");
        return;
      }

      setCode(["", "", "", "", "", ""]);
      setResendCooldown(data.resendAfter || 60);

      setStatusMsg(
        data.message || "A new OTP has been sent to your email."
      );

      inputRefs.current[0]?.focus();
    } catch (err) {
      console.error("Resend OTP Error:", err);
      setError("Unable to resend OTP. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  // Different email ke liye register page par wapas jana
  const handleUseDifferentEmail = () => {
    const params = new URLSearchParams();

    params.set("email", email);

    router.push(`/register?${params.toString()}`);
  };

  return (
    <div>
      <Notification />
      <Navbar />
      <Choose />

      <Multibanner
        title={"Verify Email"}
        subtitle={"Home / Contact Us / Track Your Order / Verify Email"}
      />

      {/* Main Verify Email Section */}
      <section className="w-full bg-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[440px] mx-auto bg-white rounded-2xl border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.06)] px-5 sm:px-8 py-7 sm:py-8">

          {/* Top Icon + Heading */}
          <div className="flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] flex items-center justify-center mb-3.5">
              <img
                src={getImgSrc(delivery)}
                alt="Verify Email"
                className="w-6 h-6 object-contain"
                style={{
                  filter:
                    "invert(53%) sepia(74%) saturate(2486%) hue-rotate(356deg) brightness(99%) contrast(95%)",
                }}
              />
            </div>

            <h1 className="text-[19px] sm:text-[21px] font-bold text-[#1E1E1E] leading-tight">
              Verify your identity
            </h1>

            <p className="text-[11px] sm:text-[12px] text-[#6B7280] mt-1.5 leading-relaxed">
              {purpose === "login"
                ? "Enter the login verification code sent to"
                : "We sent a 6-digit code to"}{" "}
              <span className="font-medium text-[#374151]">
                {email || "your email"}
              </span>
              .
            </p>
          </div>

          {/* 6-Digit Code Form */}
          <form onSubmit={handleVerifySubmit} className="mt-6">
            <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
              {code.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={idx === 0 ? "one-time-code" : "off"}
                  maxLength={6}
                  aria-label={`Digit ${idx + 1}`}
                  value={digit}
                  disabled={loading}
                  onChange={(e) =>
                    handleDigitChange(idx, e.target.value)
                  }
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-full h-11 sm:h-12 rounded-lg border border-gray-200 bg-white text-center text-[15px] sm:text-[16px] font-semibold text-[#111827] focus:outline-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/15 transition disabled:bg-gray-100"
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <p className="mt-3 text-[11px] sm:text-[12px] text-red-600 text-center">
                {error}
              </p>
            )}

            {/* Success Message */}
            {statusMsg && !error && (
              <p className="mt-3 text-[11px] sm:text-[12px] text-green-600 text-center">
                {statusMsg}
              </p>
            )}

            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading || !email}
              className="w-full h-10 sm:h-11 rounded-lg bg-[#F58220] hover:bg-[#e27314] active:scale-[0.99] text-white text-[13px] sm:text-[14px] font-semibold shadow-sm transition cursor-pointer mt-5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Verifying..." : "Verify"}
            </button>

            {/* Different Email Button */}
            <button
              type="button"
              onClick={handleUseDifferentEmail}
              disabled={loading || resendLoading}
              className="w-full h-10 sm:h-11 rounded-lg bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-gray-200/80 text-[#374151] text-[12px] sm:text-[13px] font-medium transition cursor-pointer mt-2.5 disabled:opacity-60"
            >
              Use a different Email
            </button>
          </form>

          {/* Resend Helper Line */}
          <p className="text-[10px] sm:text-[11px] text-[#9CA3AF] text-center mt-4 leading-relaxed">
            Did not receive a code? Check your spam folder or{" "}
            <button
              type="button"
              onClick={handleResendCode}
              disabled={
                !email ||
                loading ||
                resendLoading ||
                resendCooldown > 0
              }
              className="font-semibold text-[#F58220] hover:underline disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {resendLoading
                ? "Sending..."
                : resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend"}
            </button>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
