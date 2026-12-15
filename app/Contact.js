"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import Footer from "@/components/Footer";
import BoldButton from "@/components/BoldButton";

// Images
import search from "../assets/search.png";
import danger from "../assets/danger.png";
import headphone from "../assets/headphone.png";
import call from "../assets/call.png";
import paws from "../assets/paws.png";
import privacy from "../assets/privacy.png";
import brandsandproducts from "../assets/brandsandproducts.png";
import favourite from "../assets/faceboot.png";
import reward from "../assets/reward.png";
import wallet from "../assets/wallet.png";
import subscription from "../assets/subscription.png";
import orders from "../assets/orders.png";
import returns from "../assets/returns.png";
import delivery from "../assets/delivery.png";
import listeningdog from "../assets/listeningDog.png";
import listeningCat from "../assets/listeningCat.png";
import contactbackground from "../assets/contactbackground.png";
import logopaw from "../assets/LogoPaw.png";

// Browse by Topic Data
const TOPICS_DATA = [
  {
    id: "delivery",
    title: "Delivery and Tracking",
    desc: "Track your order, shipping times, and delivery zones.",
    articlesCount: "12 Articles",
    icon: delivery,
  },
  {
    id: "returns",
    title: "Returns and Refunds",
    desc: "Return policies, refund timelines, and exchange steps.",
    articlesCount: "8 Articles",
    icon: returns,
  },
  {
    id: "orders",
    title: "Orders and Payments",
    desc: "Manage orders, payment methods, and billing invoices.",
    articlesCount: "15 Articles",
    icon: orders,
  },
  {
    id: "subscription",
    title: "Subscriptions & Autoship",
    desc: "Pause, skip, or modify your recurring pet deliveries.",
    articlesCount: "9 Articles",
    icon: subscription,
  },
  {
    id: "wallet",
    title: "Wallet and Credits",
    desc: "Check wallet balance, store credits, and gift cards.",
    articlesCount: "6 Articles",
    icon: wallet,
  },
  {
    id: "reward",
    title: "Loyalty and Rewards",
    desc: "Earn paw points, redeem rewards, and tier benefits.",
    articlesCount: "10 Articles",
    icon: reward,
  },
  {
    id: "favourite",
    title: "My Pets & Favourites",
    desc: "Update pet profiles, saved items, and vet preferences.",
    articlesCount: "7 Articles",
    icon: favourite,
  },
  {
    id: "brands",
    title: "Brands and Products",
    desc: "Ingredients, sizing guides, and product availability.",
    articlesCount: "14 Articles",
    icon: brandsandproducts,
  },
  {
    id: "privacy",
    title: "Privacy and Account",
    desc: "Password reset, data security, and account settings.",
    articlesCount: "11 Articles",
    icon: privacy,
  },
];

// Help Centre Articles
const HELP_ARTICLES = [
  {
    id: 1,
    topicId: "delivery",
    category: "Delivery & Tracking",
    question: "How do I track my order?",
    answer:
      "Go to 'My Orders' in your account dashboard and click 'Track Shipment' next to your order ID for live courier updates.",
  },
  {
    id: 2,
    topicId: "returns",
    category: "Orders & Returns",
    question: "What is your return policy?",
    answer:
      "Unopened items in original packaging can be returned within 14 days of delivery for a full refund or store credit.",
  },
  {
    id: 3,
    topicId: "subscription",
    category: "Subscription & Repeat",
    question: "How do I manage my autoship subscription?",
    answer:
      "Visit the Subscriptions tab in your profile to pause, skip a delivery, change frequency, or cancel anytime with one click.",
  },
  {
    id: 4,
    topicId: "orders",
    category: "Orders & Payments",
    question: "Can I cancel or modify my order after placing it?",
    answer:
      "Orders can be modified or cancelled within 30 minutes of placement before they enter the warehouse packing stage.",
  },
  {
    id: 5,
    topicId: "wallet",
    category: "Wallet & Credits",
    question: "How do I use my PetHut Wallet balance?",
    answer:
      "Select 'Use Wallet Credits' at the checkout payment step to automatically deduct your available balance from the total.",
  },
  {
    id: 6,
    topicId: "reward",
    category: "Loyalty & Rewards",
    question: "How do I earn and redeem Paw Points?",
    answer:
      "You earn 5 Paw Points on every Rs. 100 spent. Redeem them at checkout for instant discounts on food and accessories.",
  },
];

export default function Contact() {
  const router = useRouter();

  // Interactive States
  const [activeTopic, setActiveTopic] = useState("delivery");
  const [heroSearch, setHeroSearch] = useState("");
  const [helpSearch, setHelpSearch] = useState("");
  const [expandedArticle, setExpandedArticle] = useState(null);

  // Contact Form States
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Delivery and Tracking",
    orderNumber: "",
    message: "",
  });

  const [attachedFile, setAttachedFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Image helper
  const getImgSrc = (img) =>
    typeof img === "object" && img?.src ? img.src : img;

  // Quick Navigation
  const QUICK_LINKS = [
    {
      label: "Track Order",
      path: "/track-order",
    },
    {
      label: "Return Item",
      path: "/returns",
    },
    {
      label: "Autoship",
      path: "/subscriptions",
    },
  ];

  // Topic selection
  const handleTopicSelect = (topic) => {
    setActiveTopic(topic.id);
    setFormData((prev) => ({
      ...prev,
      topic: topic.title,
    }));
  };

  // Hero Search
  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    setHelpSearch(heroSearch);

    document
      .getElementById("help-centre-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // Help Articles Filtering
  const displayedArticles = useMemo(() => {
    const query = helpSearch.trim().toLowerCase();

    if (query) {
      return HELP_ARTICLES.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query)
      );
    }

    const topicMatched = HELP_ARTICLES.filter(
      (item) => item.topicId === activeTopic
    );

    return topicMatched.length >= 3
      ? topicMatched.slice(0, 3)
      : [
          ...topicMatched,
          ...HELP_ARTICLES.filter(
            (item) => item.topicId !== activeTopic
          ),
        ].slice(0, 3);
  }, [activeTopic, helpSearch]);

  // Contact Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      return;
    }

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);

      setFormData({
        name: "",
        email: "",
        topic: "Delivery and Tracking",
        orderNumber: "",
        message: "",
      });

      setAttachedFile(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <Notification />
      <Navbar />
      <Choose />

      <Multibanner
        title={"Contact Us"}
        subtitle={"Home/ContactUs"}
      />

      {/* 1. HOW CAN WE HELP HERO BANNER */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 mt-8">
        <div
          className="relative rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat py-10 sm:py-14 px-4 sm:px-8 text-center"
          style={{
            backgroundImage: `url(${getImgSrc(contactbackground)})`,
          }}
        >
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              How can we help?
            </h2>

            <p className="text-white/90 text-xs sm:text-sm mt-1.5 mb-5">
              Search our help centre or browse topics below
            </p>

            {/* Search Input */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="flex items-center bg-white rounded-full p-1 pl-4 shadow-md max-w-md mx-auto"
            >
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Ask a question e.g. where is my order..."
                className="flex-1 text-xs sm:text-sm text-gray-700 bg-transparent focus:outline-none"
              />

              <button
                type="submit"
                className="bg-primary hover:opacity-90 text-white text-xs font-semibold px-4 py-2 rounded-full transition cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Quick Navigation Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              {QUICK_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => router.push(item.path)}
                  className="text-[11px] text-white border border-white/50 hover:border-white hover:bg-white/15 px-3 py-1 rounded-full transition cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. BROWSE BY TOPIC */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 mt-12">
        <div className="mb-6">
          <div className="inline-flex items-start gap-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-sixth">
              Browse by topic
            </h2>

            <img
              src={getImgSrc(logopaw)}
              alt="Paw"
              className="w-4 h-4 object-contain -mt-1"
            />
          </div>

          <p className="text-xs sm:text-sm text-third mt-1">
            Select a category below to find quick answers and support
          </p>
        </div>

        {/* Topic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TOPICS_DATA.map((topic) => {
            const isSelected = activeTopic === topic.id;

            return (
              <div
                key={topic.id}
                onClick={() => handleTopicSelect(topic)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleTopicSelect(topic);
                  }
                }}
                tabIndex={0}
                className={`text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-fifth border-primary/40 shadow-sm"
                    : "bg-white border-gray-200 hover:border-primary/40 hover:shadow-sm"
                }`}
              >
                <div>
                  {/* Icon Box */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 transition-colors ${
                      isSelected ? "bg-primary" : "bg-fifth"
                    }`}
                  >
                    <img
                      src={getImgSrc(topic.icon)}
                      alt={topic.title}
                      className={`w-5 h-5 object-contain ${
                        isSelected ? "brightness-0 invert" : ""
                      }`}
                    />
                  </div>

                  {/* Card Title */}
                  <h3
                    className={`font-bold text-sm sm:text-base transition-colors ${
                      isSelected ? "text-primary" : "text-sixth"
                    }`}
                  >
                    {topic.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-third mt-1 leading-relaxed">
                    {topic.desc}
                  </p>
                </div>

                {/* Articles Count - Click to Blog */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push("/blog");
                  }}
                  className="text-[11px] font-semibold text-primary mt-4 text-left hover:underline cursor-pointer w-fit"
                >
                  {topic.articlesCount} →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SPEAK TO SOMEONE */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 mt-14">
        <div className="text-center mb-6">
          <div className="inline-flex items-start justify-center gap-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-sixth">
              Would you prefer to speak to someone?
            </h2>

            <img
              src={getImgSrc(logopaw)}
              alt="Paw"
              className="w-4 h-4 object-contain -mt-1"
            />
          </div>

          <p className="text-xs sm:text-sm text-third mt-1">
            Our friendly pet-loving support team is ready to assist you
          </p>
        </div>

        {/* Contact Information Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          {/* Left Image */}
          <div className="md:col-span-3 flex items-center justify-center rounded-2xl overflow-hidden bg-fifth/50 p-2">
            <img
              src={getImgSrc(listeningCat)}
              alt="Listening Cat"
              className="w-full h-44 md:h-48 object-cover rounded-xl"
            />
          </div>

          {/* Center Contact Box */}
          <div className="md:col-span-6 bg-fifth rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden border border-primary/15">
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
              <img
                src={getImgSrc(headphone)}
                alt="Support"
                className="w-5 h-5 object-contain"
              />

              <span>
                Our Customer Service Team is available:
              </span>
            </div>

            <div className="mt-3 space-y-1 text-xs sm:text-sm text-sixth">
              <p>
                <span className="font-bold">Monday to Friday:</span>{" "}
                9:00 AM – 6:00 PM
              </p>

              <p className="text-third text-xs">
                Closed on Weekends & Public Holidays
              </p>
            </div>

            <a
              href="tel:08001234567"
              className="mt-3 inline-flex items-center gap-2 font-extrabold text-sixth hover:text-primary transition text-sm sm:text-base"
            >
              <img
                src={getImgSrc(call)}
                alt="Call"
                className="w-4 h-4 object-contain"
              />

              <span>0800 123 4567</span>
            </a>

            <span className="text-[11px] text-primary font-medium mt-1">
              Free from landlines & mobiles
            </span>

            {/* Decorative Paws */}
            <img
              src={getImgSrc(paws)}
              alt=""
              className="w-12 h-12 object-contain opacity-20 absolute bottom-2 right-3 pointer-events-none"
            />
          </div>

          {/* Right Image */}
          <div className="md:col-span-3 flex items-center justify-center rounded-2xl overflow-hidden bg-fifth/50 p-2">
            <img
              src={getImgSrc(listeningdog)}
              alt="Listening Dog"
              className="w-full h-44 md:h-48 object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Urgent Help Strip */}
        <div className="mt-4 bg-fifth/80 border border-primary/20 rounded-2xl px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <img
              src={getImgSrc(danger)}
              alt="Urgent"
              className="w-8 h-8 object-contain shrink-0"
            />

            <div>
              <p className="text-xs sm:text-sm font-bold text-sixth">
                Need urgent help with a live order?
              </p>

              <p className="text-[11px] sm:text-xs text-third">
                Start an instant live chat with our priority dispatch team.
              </p>
            </div>
          </div>

          <div
            onClick={() =>
              alert("Connecting you to PetHut Priority Live Chat...")
            }
            className="shrink-0"
          >
            <BoldButton text="Start Live Chat" />
          </div>
        </div>
      </section>

      {/* 4. SEND US A MESSAGE FORM */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 mt-14">
        <div className="text-center mb-6">
          <div className="inline-flex items-start justify-center gap-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-sixth">
              Send us a message
            </h2>

            <img
              src={getImgSrc(logopaw)}
              alt="Paw"
              className="w-4 h-4 object-contain -mt-1"
            />
          </div>

          <p className="text-xs sm:text-sm text-third mt-1">
            We aim to reply to all messages within 24 hours
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="bg-fifth border border-primary/30 rounded-xl p-6 text-center">
              <p className="text-primary font-extrabold text-base">
                Message Sent Successfully!
              </p>

              <p className="text-xs text-third mt-1">
                Thank you for reaching out. Our support team will get back to
                you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-sixth mb-1">
                    Name
                  </label>

                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    placeholder="Your Name"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-sixth focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-sixth mb-1">
                    Email
                  </label>

                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    placeholder="you@example.com"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-sixth focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Topic Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-sixth mb-1">
                  Topic
                </label>

                <select
                  value={formData.topic}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      topic: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-sixth bg-white focus:outline-none focus:border-primary"
                >
                  {TOPICS_DATA.map((t) => (
                    <option key={t.id} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Order Number */}
              <div>
                <label className="block text-xs font-semibold text-sixth mb-1">
                  Order Number (Optional)
                </label>

                <input
                  type="text"
                  value={formData.orderNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      orderNumber: e.target.value,
                    })
                  }
                  placeholder="e.g. #PH-98234"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-sixth focus:outline-none focus:border-primary"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-sixth mb-1">
                  Message
                </label>

                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  placeholder="Tell us how we can help..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs text-sixth focus:outline-none focus:border-primary resize-none"
                />
              </div>

              {/* Attachment Upload */}
              <div>
                <label className="block text-xs font-semibold text-sixth mb-1">
                  Attachment
                </label>

                <label className="flex flex-col items-center justify-center bg-fifth/70 border border-dashed border-primary/40 rounded-xl py-5 px-4 cursor-pointer hover:bg-fifth transition">
                  <span className="text-primary text-base font-bold mb-1">
                    📎
                  </span>

                  <span className="text-xs font-medium text-third text-center">
                    {attachedFile
                      ? `Selected: ${attachedFile.name}`
                      : "Click to upload or drag and drop (PNG, JPG, PDF)"}
                  </span>

                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.pdf"
                    className="hidden"
                    onChange={(e) =>
                      setAttachedFile(e.target.files?.[0] || null)
                    }
                  />
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex justify-center">
                <button type="submit" className="w-full">
                  <BoldButton text="Send Message" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 5. BROWSE THE HELP CENTRE */}
      <section
        id="help-centre-section"
        className="max-w-6xl mx-auto w-full px-4 sm:px-6 mt-14 mb-14"
      >
        <div className="mb-4">
          <div className="inline-flex items-start gap-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-sixth">
              Browse the Help centre
            </h2>

            <img
              src={getImgSrc(logopaw)}
              alt="Paw"
              className="w-4 h-4 object-contain -mt-1"
            />
          </div>

          <p className="text-xs sm:text-sm text-third mt-1">
            Find instant answers to the most frequently asked questions
          </p>
        </div>

        {/* Help Search */}
        <div className="relative max-w-sm mb-6">
          <img
            src={getImgSrc(search)}
            alt="Search"
            className="w-4 h-4 object-contain absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60"
          />

          <input
            type="text"
            value={helpSearch}
            onChange={(e) => setHelpSearch(e.target.value)}
            placeholder="Search help articles..."
            className="w-full border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs text-sixth focus:outline-none focus:border-primary"
          />
        </div>

        {/* Article Cards - Click to Blog Page */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {displayedArticles.length > 0 ? (
            displayedArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => router.push("/blog")}
                className="text-left bg-white border border-gray-200 rounded-2xl p-5 hover:border-primary/40 hover:shadow-sm transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-bold text-black uppercase tracking-wide">
                    {article.category}
                  </p>

                  <h3 className="text-sm font-bold text-third mt-1.5">
                    {article.question}
                  </h3>

                  <p className="text-xs text-sixth mt-2.5 leading-relaxed bg-fifth/60 p-3 rounded-lg">
                    {article.answer}
                  </p>
                </div>

                <p className="text-xs font-bold text-primary mt-4">
                  Read Article →
                </p>
              </button>
            ))
          ) : (
            <div className="col-span-full text-center py-8 bg-fifth/40 rounded-2xl">
              <p className="text-sm font-semibold text-sixth">
                No articles found.
              </p>

              <p className="text-xs text-third mt-1">
                Try searching with another keyword.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}