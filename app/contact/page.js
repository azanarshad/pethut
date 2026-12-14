"use client";

import React, { useState } from "react";
import Link from "next/link";
import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import BoldButton from "@/components/BoldButton";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order & Delivery");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    setError("");
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner
          title="Contact Us"
          subtitle="Home / Contact Us — UK-based pet parent support, 7 days a week."
        />
      </div>

      <section className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-fifth p-6">
              <h2 className="text-lg font-bold text-fourth">
                We&apos;re here to help
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-third leading-relaxed">
                Have a question about an order, HutPass subscription, delivery,
                or choosing the right food for your pet? Send us a message and
                our UK team will reply within 1 working day.
              </p>

              <div className="mt-5 space-y-3 text-xs sm:text-sm text-gray-700">
                <div>
                  <p className="font-bold text-fourth">Customer Care Email</p>
                  <p className="text-third">support@pethut.co.uk</p>
                </div>
                <div>
                  <p className="font-bold text-fourth">Opening Hours</p>
                  <p className="text-third">Mon – Sun, 8:00 AM – 8:00 PM GMT</p>
                </div>
                <div id="delivery">
                  <p className="font-bold text-fourth">Delivery &amp; Returns</p>
                  <p className="text-third">
                    Free UK delivery over £35 · Easy 30-day returns on eligible
                    items.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/hutpass"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Manage HutPass →
                </Link>
                <Link
                  href="/shop"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Continue Shopping →
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-fourth">
              Send us a message
            </h2>

            {submitted ? (
              <div className="mt-5 rounded-xl bg-green-50 border border-green-200 p-5">
                <p className="text-sm font-bold text-green-800">
                  Message sent successfully!
                </p>
                <p className="mt-1 text-xs sm:text-sm text-green-700">
                  Thank you for reaching out to PetHut. Our customer care team
                  will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.co.uk"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  >
                    <option>Order &amp; Delivery</option>
                    <option>HutPass Subscription</option>
                    <option>Returns &amp; Refunds</option>
                    <option>Brand Partnership</option>
                    <option>General Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you and your pet today?"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>

                <BoldButton type="submit" text="Send Message" />
              </form>
            )}
          </div>
        </div>
      </section>

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}
