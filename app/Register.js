"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LogoPaw from "../assets/LogoPaw.png";

const ALLOWED_ACTIONS = ["add-review", "add-question"];

export default function Register() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  // Original page + component action restore karna
  const getRedirectUrl = () => {
    const params = new URLSearchParams(window.location.search);

    const next = params.get("next");
    const action = params.get("action");

    let redirectUrl = "/";

    // Sirf same website ke internal paths allow honge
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

    // Approved action ko original page ke URL mein add karo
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

  // Signup ke baad verification page ka URL banana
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
        console.error("Invalid verification redirect:", error);
      }
    }

    if (action && ALLOWED_ACTIONS.includes(action)) {
      verificationParams.set("action", action);
    }

    return `/verify-email?${verificationParams.toString()}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Signup validation
    if (activeTab === "signup") {
      if (formData.password.length < 6) {
        setMessage("Password must be at least 6 characters.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }
    }

    try {
      setLoading(true);

      // Login ya Signup API
      const apiUrl =
        activeTab === "login"
          ? "/api/auth/login"
          : "/api/auth/signup/send-otp";

      const requestBody =
        activeTab === "login"
          ? {
              email: formData.email,
              password: formData.password,
            }
          : {
              name: formData.name,
              email: formData.email,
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
        setMessage(data.message || "Something went wrong.");
        return;
      }

      // Successful Login
      if (activeTab === "login") {
        setMessage("Login successful!");

        const redirectUrl = getRedirectUrl();

        router.replace(redirectUrl);
        router.refresh();

        return;
      }

      // OTP successfully sent
      const cleanEmail = formData.email.trim().toLowerCase();

      router.push(getVerificationUrl(cleanEmail));
    } catch (error) {
      console.error("Authentication Error:", error);

      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setMessage("");
    setShowPassword(false);

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#F6921E] focus:bg-white focus:ring-2 focus:ring-orange-100";

  return (
    <main className="min-h-screen bg-[#FFF9F2] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[28px] bg-white shadow-[0_15px_60px_rgba(90,60,30,0.10)] lg:grid-cols-2">

          {/* Left Side */}
          <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-[#F6921E] p-8 text-white sm:p-12 lg:min-h-[680px]">

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />

            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[35px] border-white/10" />

            <Link
              href="/"
              className="relative z-10 text-3xl font-extrabold tracking-tight"
            >
              Pet<span className="text-[#5A3215]">Hut</span>
              <span className="ml-1">.</span>
            </Link>

            <div className="relative z-10 my-8">
              <div className="mb-7 flex items-center justify-center">
                <div className="flex h-48 w-48 items-center justify-center rounded-full bg-white/20 shadow-inner sm:h-60 sm:w-60">
                  <img
                    src={LogoPaw.src}
                    alt="PetHut Paw"
                    className="h-28 w-28 object-contain sm:h-36 sm:w-36"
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

          {/* Right Side */}
          <div className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14">
            <div className="w-full max-w-md">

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

              {/* Login / Signup Tabs */}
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

              {/* Form */}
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
                        className="text-xs font-semibold text-[#F6921E] hover:underline"
                        onClick={() =>
                          setMessage(
                            "Password recovery will be available soon."
                          )
                        }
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
                      minLength={activeTab === "signup" ? 6 : undefined}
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

                {/* Success / Error Message */}
                {message && (
                  <p
                    className={`rounded-xl px-4 py-3 text-sm ${
                      message.toLowerCase().includes("successfully")
                        ? "bg-green-50 text-green-700"
                        : "bg-orange-50 text-[#A65B0A]"
                    }`}
                  >
                    {message}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-[#F6921E] py-4 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#E78310] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? activeTab === "login"
                      ? "Logging In..."
                      : "Sending Verification Code..."
                    : activeTab === "login"
                      ? "Login to Your Account"
                      : "Create My Account"}
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />

                <span className="text-xs text-gray-400">OR</span>

                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <p className="text-center text-sm text-gray-500">
                {activeTab === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}

                <button
                  type="button"
                  onClick={() =>
                    switchTab(activeTab === "login" ? "signup" : "login")
                  }
                  className="ml-1 font-bold text-[#F6921E] hover:underline"
                >
                  {activeTab === "login" ? "Sign Up" : "Login"}
                </button>
              </p>

              <p className="mt-8 text-center text-xs text-gray-400">
                By continuing, you agree to PetHut's Terms & Privacy Policy.
              </p>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}