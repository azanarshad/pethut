"use client";

import React, { useState } from "react";
import Link from "next/link";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import Questions from "@/components/Questions";
import Footer from "@/components/Footer";
import giftcard from "../assets/GiftCard.png";
import cart from "../assets/Vector (3).png";
import mail from "../assets/mail.png";
import refund from "../assets/refund.png";
import remainingbalnce from "../assets/remainingbalance.png";

const CART_STORAGE_KEY = "pethut-cart";

const CARD_DESIGNS = [
  { id: 1, label: "New Bestie" },
  { id: 2, label: "Design 2" },
  { id: 3, label: "Design 3" },
  { id: 4, label: "Design 4" },
  { id: 5, label: "Design 5" },
  { id: 6, label: "Design 6" },
  { id: 7, label: "Design 7" },
  { id: 8, label: "Design 8" },
  { id: 9, label: "Design 9" },
  { id: 10, label: "Design 10" },
  { id: 11, label: "Design 11" },
  { id: 12, label: "Design 12" },
];

const PRESET_AMOUNTS = [15, 25, 30, 75, 100, 150, 200];

const ABOUT_GIFT_CARDS = [
  {
    id: "delivery",
    title: "How delivery works",
    description:
      "After purchase, your eGift card is sent to the recipient's email within 30 minutes of your chosen send date. The email includes the card design, your gift message, and a unique code they enter at checkout.",
    icon: mail,
    alt: "Email delivery",
  },
  {
    id: "refund",
    title: "Refund policy",
    description:
      "eGift cards are not refundable except as required by law. If you need help with a mistaken purchase, contact our support team within 24 hours.",
    icon: refund,
    alt: "Refund policy",
  },
  {
    id: "redeem",
    title: "Redeeming at checkout",
    description:
      "At the payment step, the recipient enters the eGift card code. The balance is applied instantly, reducing the order total.",
    icon: cart,
    alt: "Redeeming at checkout",
  },
  {
    id: "balance",
    title: "Remaining balances",
    description:
      "If the full amount is not used, the balance stays on the card for future purchases. Recipients with accounts can track their balance in their wallet.",
    icon: remainingbalnce,
    alt: "Remaining balances",
  },
];

function getImgSrc(img) {
  if (!img) return "";
  return typeof img === "string" ? img : img.src || "";
}

export default function PromoCodes() {
  const [selectedDesignId, setSelectedDesignId] = useState(1);
  const [selectedAmount, setSelectedAmount] = useState(30);
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [customAmount, setCustomAmount] = useState("");

  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [giftMessage, setGiftMessage] = useState("");

  const [formError, setFormError] = useState("");
  const [addedNotice, setAddedNotice] = useState("");

  const selectedDesign =
    CARD_DESIGNS.find((d) => d.id === selectedDesignId) || CARD_DESIGNS[0];

  const effectiveAmount = isCustomAmount
    ? Math.max(0, Number(customAmount) || 0)
    : selectedAmount;

  const giftCardImgSrc = getImgSrc(giftcard);

  const handleAddToCart = (e) => {
    e.preventDefault();
    setFormError("");
    setAddedNotice("");

    const cleanRecipientEmail = recipientEmail.trim();
    if (!cleanRecipientEmail || !cleanRecipientEmail.includes("@")) {
      setFormError("Please enter a valid recipient email address.");
      return;
    }

    if (!effectiveAmount || effectiveAmount < 5) {
      setFormError("Please choose or enter a gift card amount (minimum £5).");
      return;
    }

    const newGiftItem = {
      id: `giftcard-${selectedDesign.id}-${effectiveAmount}-${Date.now()}`,
      name: `PetHut eGift Card (£${effectiveAmount.toFixed(0)}) - ${selectedDesign.label}`,
      price: effectiveAmount,
      qty: 1,
      image: giftCardImgSrc,
      isGiftCard: true,
      giftDetails: {
        design: selectedDesign.label,
        recipientEmail: cleanRecipientEmail,
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        message: giftMessage.trim(),
      },
    };

    try {
      const existingRaw = localStorage.getItem(CART_STORAGE_KEY);
      const existingCart = existingRaw ? JSON.parse(existingRaw) : [];
      const updatedCart = Array.isArray(existingCart)
        ? [...existingCart, newGiftItem]
        : [newGiftItem];

      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedCart));
      window.dispatchEvent(
        new CustomEvent("pethut-cart-updated", { detail: updatedCart }),
      );

      setAddedNotice(
        `£${effectiveAmount.toFixed(0)} eGift card added to your cart for ${cleanRecipientEmail}.`,
      );
    } catch {
      setAddedNotice(
        `£${effectiveAmount.toFixed(0)} eGift card selected for ${cleanRecipientEmail}.`,
      );
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />
      <Multibanner title={"Gift Cards"} subtitle={"Home / Gift Cards"} />

      {/* Main Gift Card Section */}
      <section className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 pt-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Preview Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-fifth">
                {giftCardImgSrc ? (
                  <img
                    src={giftCardImgSrc}
                    alt={selectedDesign.label}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
            </div>
            <p className="mt-2.5 text-center text-[11px] text-third">
              Preview updates as you choose
            </p>
          </div>

          {/* Right Form & Options */}
          <div className="lg:col-span-7 max-w-xl min-w-0">
            <p className="text-xs sm:text-sm font-medium text-gray-800">
              Pick a design, choose an amount, and send it by email in minutes.
            </p>

            {/* Info Row */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-third">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-primary">🕒</span>
                <span>Sent within 30 minutes</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-primary">🚫</span>
                <span>No expiry</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-primary">🛍️</span>
                <span>Redeemable on any order</span>
              </span>
            </div>

            {/* Select Design */}
            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                SELECT DESIGN
              </p>

              <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                {CARD_DESIGNS.map((design) => {
                  const isSelected = design.id === selectedDesignId;
                  return (
                    <button
                      key={design.id}
                      type="button"
                      onClick={() => setSelectedDesignId(design.id)}
                      className={`relative aspect-[16/10] w-full overflow-hidden rounded-md border transition cursor-pointer ${
                        isSelected
                          ? "border-primary ring-1 ring-primary"
                          : "border-gray-200 hover:border-primary/50"
                      }`}
                    >
                      {giftCardImgSrc ? (
                        <img
                          src={giftCardImgSrc}
                          alt={design.label}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                      {isSelected && (
                        <span className="sr-only">
                          Selected: {design.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select Amount */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-gray-800 mb-2">
                Select Amount
              </p>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {PRESET_AMOUNTS.map((amt) => {
                  const active = !isCustomAmount && selectedAmount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setIsCustomAmount(false);
                        setSelectedAmount(amt);
                        setFormError("");
                      }}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        active
                          ? "border-primary bg-fifth/70 text-primary font-semibold"
                          : "border-gray-200 bg-white text-gray-600 hover:border-primary/50"
                      }`}
                    >
                      £{amt}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomAmount(true);
                    setFormError("");
                  }}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    isCustomAmount
                      ? "border-primary bg-fifth/70 text-primary font-semibold"
                      : "border-gray-200 bg-white text-gray-600 hover:border-primary/50"
                  }`}
                >
                  Custom amount
                </button>

                {isCustomAmount && (
                  <div className="flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs">
                    <span className="mr-1 font-semibold text-gray-500">£</span>
                    <input
                      type="number"
                      min="5"
                      max="1000"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-28 bg-transparent text-xs text-gray-900 outline-none"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Delivery Details Form */}
            <form onSubmit={handleAddToCart} className="mt-7 space-y-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                DELIVERY DETAILS
              </p>

              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">
                  Recipient Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="friend@gmail.com"
                  className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-primary transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-primary transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Shown as the sender"
                  className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-primary transition"
                />
                <p className="mt-1 text-[10px] text-gray-400">
                  Shown as the sender
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">
                  Gift Message
                </label>
                <textarea
                  rows={3}
                  maxLength={150}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Enjoy your eGift card!"
                  className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-primary transition resize-none"
                />
                <div className="mt-1 text-[10px] text-gray-400">
                  {giftMessage.length}/150
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-red-600">{formError}</p>
              )}

              {addedNotice && (
                <p className="rounded-md bg-fifth px-3 py-2 text-xs font-semibold text-gray-900">
                  {addedNotice}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-primary py-2.5 text-xs sm:text-sm font-bold text-white hover:opacity-95 transition cursor-pointer"
              >
                Add to Cart
              </button>

              <p className="text-center text-[10px] text-gray-400">
                No expiry. Redeemable on any order.{" "}
                <Link
                  href="/gift-card-terms"
                  className="text-primary font-medium hover:underline"
                >
                  Gift Card Terms
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* About PetHut eGift Cards Section */}
        <section className="mt-12 pt-8 max-w-4xl">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-5">
            About PetHut eGift Cards
          </h2>

          <div className="divide-y divide-gray-100">
            {ABOUT_GIFT_CARDS.map((item) => {
              const iconSrc = getImgSrc(item.icon);
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3.5 sm:gap-4 py-4 first:pt-1"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-fifth/80">
                    {iconSrc ? (
                      <img
                        src={iconSrc}
                        alt={item.alt}
                        className="h-4 w-4 object-contain"
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-third leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </section>

      
      <Questions contextType="gift-card" contextId="gift-cards" />
      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}
