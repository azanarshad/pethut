
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LogoPaw from "../assets/LogoPaw.png";

const ALLOWED_ACTIONS = ["add-review", "add-question", "add-to-cart",];

export default function Register() {
  const router = useRouter();
  const googleButtonRef = useRef(null);

  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [resetData, setResetData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
    resetToken: "",
  });

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#F6921E] focus:bg-white focus:ring-2 focus:ring-orange-100";

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handleResetChange = (e) => {
    setResetData({
      ...resetData,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  // Safe redirect URL
  const getRedirectUrl = () => {
    const params = new URLSearchParams(window.location.search);

    const next = params.get("next");
    const action = params.get("action");

    let redirectUrl = "/";

    if (
      next &&
      next.startsWith("/") &&
      !next.startsWith("//") &&
      !next.startsWith("/\\")
    ) {
      try {
        const targetUrl = new URL(next, window.location.origin);

        if (targetUrl.origin === window.location.origin) {
          redirectUrl =
            targetUrl.pathname + targetUrl.search + targetUrl.hash;
        }
      } catch (error) {
        console.error("Invalid redirect URL:", error);
      }
    }

    if (action && ALLOWED_ACTIONS.includes(action)) {
      try {
        const targetUrl = new URL(redirectUrl, window.location.origin);
        targetUrl.searchParams.set("resumeAction", action);

        redirectUrl =
          targetUrl.pathname + targetUrl.search + targetUrl.hash;
      } catch (error) {
        console.error("Action redirect error:", error);
      }
    }

    return redirectUrl;
  };

  // Signup verification URL
  const getVerificationUrl = (email) => {
    const params = new URLSearchParams(window.location.search);
    const verificationParams = new URLSearchParams();

    verificationParams.set("purpose", "signup");
    verificationParams.set("email", email);

    const next = params.get("next");
    const action = params.get("action");

    if (
      next &&
      next.startsWith("/") &&
      !next.startsWith("//") &&
      !next.startsWith("/\\")
    ) {
      try {
        const targetUrl = new URL(next, window.location.origin);

        if (targetUrl.origin === window.location.origin) {
          verificationParams.set(
            "next",
            targetUrl.pathname + targetUrl.search + targetUrl.hash
          );
        }
      } catch (error) {
        console.error("Invalid verification URL:", error);
      }
    }

    if (action && ALLOWED_ACTIONS.includes(action)) {
      verificationParams.set("action", action);
    }

    return `/verify-email?${verificationParams.toString()}`;
  };

  // Login verification URL
  const getLoginVerificationUrl = (email) => {
    const params = new URLSearchParams();

    params.set("purpose", "login");
    params.set("email", email);
    params.set("next", getRedirectUrl());

    return `/verify-email?${params.toString()}`;
  };

  // Normal Login / Signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (activeTab === "signup") {
      if (formData.password.length < 6) {
        showMessage("Password must be at least 6 characters.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        showMessage("Passwords do not match.");
        return;
      }
    }

    try {
      setLoading(true);

      const cleanEmail = formData.email.trim().toLowerCase();

      const apiUrl =
        activeTab === "login"
          ? "/api/auth/login"
          : "/api/auth/signup/send-otp";

      const requestBody =
        activeTab === "login"
          ? {
              email: cleanEmail,
              password: formData.password,
            }
          : {
              name: formData.name,
              email: cleanEmail,
              password: formData.password,
              confirmPassword: formData.confirmPassword,
            };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Something went wrong.");
        return;
      }

      if (activeTab === "login") {
        router.push(getLoginVerificationUrl(cleanEmail));
        return;
      }

      router.push(getVerificationUrl(cleanEmail));
    } catch (error) {
      console.error("Authentication Error:", error);
      showMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google authentication
  const handleGoogleCredential = async (googleResponse) => {
    if (!googleResponse?.credential) {
      showMessage("Google verification failed. Please try again.");
      return;
    }

    try {
      setGoogleLoading(true);
      setMessage("");

      const response = await fetch("/api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          credential: googleResponse.credential,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(
          data.message || "Google authentication failed. Please try again."
        );
        return;
      }

      router.replace(getRedirectUrl());
      router.refresh();
    } catch (error) {
      console.error("Google Authentication Error:", error);
      showMessage("Google login failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  // Google button
  useEffect(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    if (!clientId) return;

    let isMounted = true;
    let scriptElement = null;

    const renderGoogleButton = () => {
      if (
        !isMounted ||
        !googleButtonRef.current ||
        !window.google?.accounts?.id
      ) {
        return;
      }

      googleButtonRef.current.innerHTML = "";

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleCredential,
        auto_select: false,
      });

      window.google.accounts.id.renderButton(
        googleButtonRef.current,
        {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "left",
          width: Math.min(
            googleButtonRef.current.clientWidth || 360,
            400
          ),
        }
      );
    };

    const existingScript = document.getElementById("google-gsi-script");

    if (window.google?.accounts?.id) {
      renderGoogleButton();
    } else if (existingScript) {
      scriptElement = existingScript;
      existingScript.addEventListener("load", renderGoogleButton);
    } else {
      const script = document.createElement("script");

      script.id = "google-gsi-script";
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = renderGoogleButton;

      document.head.appendChild(script);
      scriptElement = script;
    }

    return () => {
      isMounted = false;

      if (scriptElement) {
        scriptElement.removeEventListener("load", renderGoogleButton);
      }
    };
  }, []);

  // Send password reset OTP
  const handleForgotSendOtp = async (e) => {
    e.preventDefault();
    setMessage("");

    const email = resetData.email.trim().toLowerCase();

    if (!email) {
      showMessage("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/auth/forgot-password/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Unable to send OTP.");
        return;
      }

      setResetData((prev) => ({
        ...prev,
        email,
      }));

      setForgotStep(2);
      showMessage(
        data.message || "Verification code sent to your email.",
        "success"
      );
    } catch (error) {
      console.error("Forgot password send OTP error:", error);
      showMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Verify password reset OTP
  const handleVerifyResetOtp = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!/^\d{6}$/.test(resetData.otp)) {
      showMessage("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/auth/forgot-password/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: resetData.email,
            otp: resetData.otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "OTP verification failed.");
        return;
      }

      if (!data.resetToken) {
        showMessage("Reset verification token was not received.");
        return;
      }

      setResetData((prev) => ({
        ...prev,
        resetToken: data.resetToken,
      }));

      setForgotStep(3);
      showMessage("Email verified successfully.", "success");
    } catch (error) {
      console.error("OTP verification error:", error);
      showMessage("Unable to verify OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend password reset OTP
  const handleResendResetOtp = async () => {
    setMessage("");

    try {
      setLoading(true);

      const response = await fetch(
        "/api/auth/forgot-password/resend-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: resetData.email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Unable to resend OTP.");
        return;
      }

      setResetData((prev) => ({
        ...prev,
        otp: "",
      }));

      showMessage(data.message || "A new OTP has been sent.", "success");
    } catch (error) {
      console.error("Resend OTP error:", error);
      showMessage("Unable to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    if (resetData.newPassword.length < 8) {
      showMessage("Password must be at least 8 characters.");
      return;
    }

    if (resetData.newPassword !== resetData.confirmPassword) {
      showMessage("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/auth/forgot-password/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: resetData.email,
            resetToken: resetData.resetToken,
            newPassword: resetData.newPassword,
            confirmPassword: resetData.confirmPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Unable to reset password.");
        return;
      }

      setForgotMode(false);
      setForgotStep(1);
      setActiveTab("login");

      setFormData({
        name: "",
        email: resetData.email,
        password: "",
        confirmPassword: "",
      });

      setResetData({
        email: "",
        otp: "",
        newPassword: "",
        confirmPassword: "",
        resetToken: "",
      });

      showMessage(
        "Password updated successfully. Please login with your new password.",
        "success"
      );
    } catch (error) {
      console.error("Password reset error:", error);
      showMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Open forgot password
  const openForgotPassword = () => {
    setForgotMode(true);
    setForgotStep(1);
    setMessage("");

    setResetData({
      email: formData.email.trim().toLowerCase(),
      otp: "",
      newPassword: "",
      confirmPassword: "",
      resetToken: "",
    });
  };

  // Back to login
  const backToLogin = () => {
    setForgotMode(false);
    setForgotStep(1);
    setMessage("");

    setResetData({
      email: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
      resetToken: "",
    });
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setMessage("");
    setShowPassword(false);
    setForgotMode(false);

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const messageClass =
    messageType === "success"
      ? "rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700"
      : "rounded-xl bg-orange-50 px-4 py-3 text-sm text-[#A65B0A]";

  return (
    <main className="min-h-screen bg-[#FFF9F2] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[28px] bg-white shadow-[0_15px_60px_rgba(90,60,30,0.10)] lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-[#F6921E] p-8 text-white sm:p-12 lg:min-h-[680px]">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />

            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[35px] border-white/10" />

            <Link
              href="/"
              className="relative z-10 text-3xl font-extrabold tracking-tight"
            >
              Pet<span className="text-[#5A3215]">Hut</span>.
            </Link>

            <div className="relative z-10 my-8">
              <div className="mb-7 flex items-center justify-center">
                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-white/20 shadow-inner sm:h-60 sm:w-60">
                  <img
                    src={LogoPaw.src}
                    alt="PetHut Paw"
                    className="h-24 w-24 object-contain sm:h-36 sm:w-36"
                  />
                </div>
              </div>

              <h1 className="max-w-md text-3xl font-extrabold leading-tight sm:text-4xl">
                Everything your pet needs, all in one place.
              </h1>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/90 sm:text-base">
                Join the PetHut family and discover a happier, healthier world
                for your furry friends.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 text-sm font-medium text-white/90">
              <img
                src={LogoPaw.src}
                alt="Paw"
                className="h-6 w-6 object-contain"
              />
              Made with love for pets and their people.
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center justify-center px-5 py-10 sm:px-12 lg:px-14">
            <div className="w-full max-w-md">

              {/* FORGOT PASSWORD SCREEN */}
              {forgotMode ? (
                <>
                  <div className="mb-8 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl">
                      {forgotStep === 1
                        ? "🔐"
                        : forgotStep === 2
                          ? "✉️"
                          : "🔑"}
                    </div>

                    <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#F6921E]">
                      PetHut Account Security
                    </p>

                    <h2 className="text-3xl font-extrabold text-[#252525]">
                      {forgotStep === 1
                        ? "Forgot Password?"
                        : forgotStep === 2
                          ? "Verify Your Email"
                          : "Create New Password"}
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      {forgotStep === 1
                        ? "Enter your registered email address. We'll send you a verification code."
                        : forgotStep === 2
                          ? `We've sent a 6-digit verification code to ${resetData.email}.`
                          : "Your email is verified. Now create a strong new password."}
                    </p>
                  </div>

                  {/* STEP INDICATOR */}
                  <div className="mb-8 flex items-center justify-center gap-3">
                    {[1, 2, 3].map((step) => (
                      <React.Fragment key={step}>
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                            forgotStep >= step
                              ? "bg-[#F6921E] text-white"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {forgotStep > step ? "✓" : step}
                        </div>

                        {step !== 3 && (
                          <div
                            className={`h-1 w-10 rounded-full ${
                              forgotStep > step
                                ? "bg-[#F6921E]"
                                : "bg-gray-200"
                            }`}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* STEP 1: EMAIL */}
                  {forgotStep === 1 && (
                    <form
                      onSubmit={handleForgotSendOtp}
                      className="space-y-5"
                    >
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Registered Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={resetData.email}
                          onChange={handleResetChange}
                          placeholder="Enter your registered email"
                          className={inputClass}
                          required
                        />
                      </div>

                      {message && (
                        <p className={messageClass}>{message}</p>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#F6921E] py-4 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E78310] disabled:opacity-60"
                      >
                        {loading ? "Sending Code..." : "Send Verification Code"}
                      </button>
                    </form>
                  )}

                  {/* STEP 2: OTP */}
                  {forgotStep === 2 && (
                    <form
                      onSubmit={handleVerifyResetOtp}
                      className="space-y-5"
                    >
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          6-Digit Verification Code
                        </label>

                        <input
                          type="text"
                          name="otp"
                          value={resetData.otp}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 6);

                            setResetData((prev) => ({
                              ...prev,
                              otp: value,
                            }));

                            setMessage("");
                          }}
                          placeholder="Enter 6-digit OTP"
                          className={`${inputClass} text-center text-xl font-bold tracking-[8px]`}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          required
                        />
                      </div>

                      {message && (
                        <p className={messageClass}>{message}</p>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#F6921E] py-4 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E78310] disabled:opacity-60"
                      >
                        {loading ? "Verifying..." : "Verify OTP"}
                      </button>

                      <button
                        type="button"
                        onClick={handleResendResetOtp}
                        disabled={loading}
                        className="w-full text-sm font-semibold text-[#F6921E] hover:underline disabled:opacity-50"
                      >
                        Resend Verification Code
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setForgotStep(1);
                          setMessage("");
                        }}
                        className="w-full text-sm text-gray-500 hover:text-gray-800"
                      >
                        Change Email Address
                      </button>
                    </form>
                  )}

                  {/* STEP 3: NEW PASSWORD */}
                  {forgotStep === 3 && (
                    <form
                      onSubmit={handleResetPassword}
                      className="space-y-5"
                    >
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          New Password
                        </label>

                        <div className="relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            name="newPassword"
                            value={resetData.newPassword}
                            onChange={handleResetChange}
                            placeholder="Enter new password"
                            className={`${inputClass} pr-20`}
                            minLength={8}
                            autoComplete="new-password"
                            required
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowNewPassword(!showNewPassword)
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#F6921E]"
                          >
                            {showNewPassword ? "Hide" : "Show"}
                          </button>
                        </div>

                        <p className="mt-2 text-xs text-gray-400">
                          Use at least 8 characters.
                        </p>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Confirm New Password
                        </label>

                        <input
                          type={showNewPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={resetData.confirmPassword}
                          onChange={handleResetChange}
                          placeholder="Confirm your new password"
                          className={inputClass}
                          minLength={8}
                          autoComplete="new-password"
                          required
                        />
                      </div>

                      {message && (
                        <p className={messageClass}>{message}</p>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#F6921E] py-4 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E78310] disabled:opacity-60"
                      >
                        {loading ? "Updating Password..." : "Update Password"}
                      </button>
                    </form>
                  )}

                  <button
                    type="button"
                    onClick={backToLogin}
                    className="mt-7 w-full text-center text-sm font-bold text-[#F6921E] hover:underline"
                  >
                    ← Back to Login
                  </button>
                </>
              ) : (
                <>
                  {/* NORMAL LOGIN / SIGNUP HEADER */}
                  <div className="mb-8 text-center">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#F6921E]">
                      Welcome to PetHut
                    </p>

                    <h2 className="text-3xl font-extrabold text-[#252525] sm:text-4xl">
                      {activeTab === "login"
                        ? "Welcome Back!"
                        : "Create Account"}
                    </h2>

                    <p className="mt-3 text-sm text-gray-500">
                      {activeTab === "login"
                        ? "Login to continue your pet shopping journey."
                        : "Sign up and become part of our pet-loving family."}
                    </p>
                  </div>

                  {/* TABS */}
                  <div className="mb-8 grid grid-cols-2 rounded-xl bg-gray-100 p-1.5">
                    <button
                      type="button"
                      onClick={() => switchTab("login")}
                      className={`rounded-lg py-3 text-sm font-bold transition ${
                        activeTab === "login"
                          ? "bg-[#F6921E] text-white shadow-md"
                          : "text-gray-500 hover:text-gray-800"
                      }`}
                    >
                      Login
                    </button>

                    <button
                      type="button"
                      onClick={() => switchTab("signup")}
                      className={`rounded-lg py-3 text-sm font-bold transition ${
                        activeTab === "signup"
                          ? "bg-[#F6921E] text-white shadow-md"
                          : "text-gray-500 hover:text-gray-800"
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>

                  {/* LOGIN / SIGNUP FORM */}
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {activeTab === "signup" && (
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Full Name
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={inputClass}
                          required
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-semibold text-gray-700">
                          Password
                        </label>

                        {activeTab === "login" && (
                          <button
                            type="button"
                            onClick={openForgotPassword}
                            className="text-xs font-semibold text-[#F6921E] hover:underline"
                          >
                            Forgot Password?
                          </button>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Enter your password"
                          className={`${inputClass} pr-20`}
                          required
                          minLength={
                            activeTab === "signup" ? 6 : undefined
                          }
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#F6921E]"
                        >
                          {showPassword ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>

                    {activeTab === "signup" && (
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                          Confirm Password
                        </label>

                        <input
                          type={showPassword ? "text" : "password"}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Confirm your password"
                          className={inputClass}
                          required
                          minLength={6}
                        />
                      </div>
                    )}

                    {message && (
                      <p className={messageClass}>{message}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-xl bg-[#F6921E] py-4 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E78310] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading
                        ? activeTab === "login"
                          ? "Sending Login Code..."
                          : "Sending Verification Code..."
                        : activeTab === "login"
                          ? "Login to Your Account"
                          : "Create My Account"}
                    </button>
                  </form>

                  {/* OR SEPARATOR */}
                  <div className="my-7 flex items-center gap-4">
                    <div className="h-px flex-1 bg-gray-200" />
                    <span className="text-xs text-gray-400">OR</span>
                    <div className="h-px flex-1 bg-gray-200" />
                  </div>

                  {/* GOOGLE BUTTON */}
                  <div className="w-full">
                    <div
                      ref={googleButtonRef}
                      className="flex min-h-11 w-full justify-center"
                    />

                    {googleLoading && (
                      <p className="mt-3 text-center text-sm text-gray-500">
                        Signing in with Google...
                      </p>
                    )}
                  </div>

                  {/* SWITCH LOGIN / SIGNUP */}
                  <p className="mt-7 text-center text-sm text-gray-500">
                    {activeTab === "login"
                      ? "Don't have an account?"
                      : "Already have an account?"}

                    <button
                      type="button"
                      onClick={() =>
                        switchTab(
                          activeTab === "login" ? "signup" : "login"
                        )
                      }
                      className="ml-1 font-bold text-[#F6921E] hover:underline"
                    >
                      {activeTab === "login" ? "Sign Up" : "Login"}
                    </button>
                  </p>

                  {message && (
                    <p className={`${messageClass} mt-4`}>{message}</p>
                  )}

                  <p className="mt-8 text-center text-xs text-gray-400">
                    By continuing, you agree to PetHut's Terms & Privacy Policy.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
