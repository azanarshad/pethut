
"use client";

import React, { useState } from "react";
import Link from "next/link";
import SidePaws from "../assets/SidePaws.png";
import BoldText from "../assets/BoldText.png";
import Png3 from "../assets/png 3.png";
import ThinText from "../assets/ThinText.png";
import RightSidePic from "../assets/RightSidePic.png";
import BoldButton from "./BoldButton";
import FooterLogo from "../assets/Footerlogo.png";
import Line from "./Line";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com/pethut",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com/pethut",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-.8-.8-1.8-1.3-3-1.3-2.3 0-4.1 1.8-4.1 4.1 0 .3 0 .6.1.9-3.4-.2-6.4-1.8-8.5-4.3-.4.6-.6 1.3-.6 2.1 0 1.4.7 2.7 1.8 3.4-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1.5 1.6 2 2.8 3.8 2.8-1.4 1.1-3.2 1.8-5.1 1.8-.3 0-.7 0-1-.1 1.8 1.2 4 1.9 6.3 1.9 7.6 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2.1-2.2z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://pinterest.com/pethut",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.4 9.3-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3.2-1.9 3.2-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.6 2.2-4.6 4.4 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.1c0 .2-.1.2-.3.1-1.2-.6-2-2.3-2-3.8 0-3.1 2.2-5.9 6.5-5.9 3.4 0 6.1 2.4 6.1 5.7 0 3.4-2.1 6.1-5.1 6.1-1 0-1.9-.5-2.3-1.1l-.6 2.3c-.2.9-.8 2-1.2 2.7.9.3 1.9.4 2.9.4 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/pethut",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@pethut",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@pethut",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19.5 6.6a4.8 4.8 0 0 1-3.3-1.3A4.8 4.8 0 0 1 14.9 2h-3.1v13.3a2.7 2.7 0 1 1-1.9-2.6V9.5a5.9 5.9 0 1 0 5.1 5.8V8.5a7.9 7.9 0 0 0 4.5 1.4V6.6z" />
      </svg>
    ),
  },
];

const linkColumns = [
  {
    title: "Shop",
    href: "/shop",
    links: [
      { label: "Dog", href: "/blog-page" },
      { label: "Cat", href: "/blog-page" },
      { label: "Small pet", href: "/blog-page" },
      { label: "Fish", href: "/blog-page" },
      { label: "Reptile", href: "/blog-page" },
      { label: "All Brands", href: "/brands" },
      { label: "Deals", href: "/deals" },
    ],
  },
  {
    title: "Customer care",
    links: [
      { label: "Help centre", href: "/contact" },
      { label: "Track your order", href: "/checkout" },
      { label: "Delivery and returns", href: "/contact#delivery" },
      { label: "Contact us", href: "/contact" },
      { label: "My PetHut account", href: "/register" },
      { label: "Manage HutPass", href: "/hutpass" },
    ],
  },
  {
    title: "Sell on PetHut",
    links: [
      { label: "Become a brand partner", href: "/contact" },
      { label: "Brand login", href: "/register" },
      { label: "How it works", href: "/hutpass" },
      { label: "Fees and payouts", href: "/contact" },
      { label: "Seller support", href: "/contact" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our story", href: "/brands/pethut" },
      { label: "The Hut Journal", href: "/hut-journals" },
      { label: "Careers", href: "/contact" },
      { label: "Press", href: "/hut-journals" },
      { label: "Sustainability", href: "/brands/vivaria" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    try {
      const existing = JSON.parse(
        localStorage.getItem("pethut-subscribers") || "[]",
      );
      if (!existing.includes(trimmed.toLowerCase())) {
        localStorage.setItem(
          "pethut-subscribers",
          JSON.stringify([...existing, trimmed.toLowerCase()]),
        );
      }
    } catch {
      // Ignore storage failures in restricted modes
    }

    setEmail("");
    setStatus({
      type: "success",
      message: "Subscribed! Use code PETHUT10 at checkout for 10% off.",
    });
  };

  return (
    <footer className="w-full bg-primary">
      {/* Email signup card */}
      <div
        className="px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24"
        style={{
          background: "linear-gradient(to bottom, #ffffff 50%, transparent 50%)",
        }}
      >
        <div className="relative flex min-h-[200px] w-full items-stretch justify-between overflow-hidden rounded-2xl bg-fifth shadow-sm sm:min-h-[220px] md:min-h-[240px]">
          {/* Left content */}
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 px-5 py-6 sm:px-8 sm:py-8 md:px-10">
            <div className="flex items-center gap-1.5">
              <img
                src={BoldText.src}
                alt="First-access, first-orders, first-dibs."
                className="h-auto w-full max-w-[280px] object-contain sm:max-w-[360px] md:max-w-[420px]"
              />
              <img
                src={Png3.src}
                alt=""
                className="h-4 w-auto shrink-0 object-contain sm:h-5"
              />
            </div>

            <img
              src={ThinText.src}
              alt="Join our email list for 10% off your next order, early access to new brands, and seasonal sale alerts. Unsubscribe whenever."
              className="h-auto w-full max-w-[300px] object-contain sm:max-w-[380px] md:max-w-[440px]"
            />

            <form
              onSubmit={handleSubscribe}
              className="mt-1 flex w-full max-w-[420px] items-center rounded-full bg-white p-1"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.message) setStatus({ type: "", message: "" });
                }}
                placeholder="your@email.co.uk"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-3 text-xs text-gray-800 outline-none placeholder:text-gray-400 sm:text-sm"
              />
              <div className="shrink-0 origin-right scale-90 sm:scale-100">
                <BoldButton type="submit" text="Send me 10% off" />
              </div>
            </form>

            {status.message && (
              <p
                className={`text-xs font-semibold ${
                  status.type === "error" ? "text-red-600" : "text-green-700"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>

          {/* Right dog + cat picture */}
          <div className="relative hidden w-[42%] shrink-0 self-stretch sm:block md:w-[40%] lg:w-[38%]">
            <img
              src={RightSidePic.src}
              alt="Dog and cat"
              className="absolute bottom-0 right-0 h-full w-full object-contain object-right-bottom"
            />
          </div>
        </div>
      </div>

      {/* Footer main */}
      <div className="relative px-4 pb-6 pt-10 text-white sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <img
          src={SidePaws.src}
          alt=""
          className="pointer-events-none absolute bottom-16 right-4 w-16 object-contain sm:w-20 md:right-12 lg:right-20 xl:right-24"
        />

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:justify-between">
          {/* Brand column */}
          <div className="max-w-[260px]">
            <Link href="/" className="inline-block">
              <img
                src={FooterLogo.src}
                alt="PetHut"
                className="h-auto w-[130px] object-contain sm:w-[150px]"
              />
            </Link>
            <p className="mt-3 text-[11px] leading-relaxed sm:text-xs">
              Everything your pet needs, all in one place. Trusted brands,
              simple shopping, fast delivery.
            </p>

            <p className="mt-4 text-[11px] font-semibold sm:text-xs">
              Follow us on:
            </p>

            <div className="mt-2.5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white hover:text-primary"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 sm:gap-x-10 lg:gap-x-12">
            {linkColumns.map((col) => (
              <div key={col.title}>
                {col.href ? (
                  <Link
                    href={col.href}
                    className="inline-block text-sm font-bold transition-opacity hover:opacity-80 sm:text-base"
                  >
                    {col.title}
                  </Link>
                ) : (
                  <h4 className="text-sm font-bold sm:text-base">
                    {col.title}
                  </h4>
                )}

                <ul className="mt-3 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[11px] transition-opacity hover:opacity-80 sm:text-xs"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative z-10 mt-10">
          <Line />
        </div>

        {/* Copyright */}
        <p className="relative z-10 mt-4 text-center text-[9px] leading-relaxed sm:text-[10px]">
          © 2026 PetHut Ltd. Registered in England and Wales. VAT No. [to add].
          Terms of Service · Privacy Policy · Cookie Policy · Modern Slavery
          Statement
        </p>
      </div>
    </footer>
  );
}
