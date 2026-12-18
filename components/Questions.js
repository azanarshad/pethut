
"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Heading from "./Heading";
import BoldButton from "./BoldButton";
import questionsImage from "../assets/Questions.png";
import Line from "./Line";
import { redirectToLogin } from "../lib/authRedirect";

// Dummy customer names
const customerNames = [
  "Olivia Smith",
  "Harry Wilson",
  "Emily Johnson",
  "Jack Brown",
  "Sophie Taylor",
  "Charlie Davis",
  "Amelia Thomas",
  "George White",
  "Isla Martin",
  "Noah Anderson",
  "Mia Thompson",
  "Leo Walker",
  "Grace Harris",
  "Oscar Lewis",
  "Ella Robinson",
  "Thomas Clark",
  "Ava Lewis",
  "Lucas Hall",
  "Freya Young",
  "James King",
];

// Different topics
const topics = [
  "puppies with sensitive stomachs",
  "adult dogs",
  "indoor cats",
  "senior pets",
  "pets with allergies",
  "small breed dogs",
  "large breed dogs",
  "young kittens",
  "pets with sensitive skin",
];

// Question templates
const questionTemplates = [
  "Is this product suitable for",
  "Would you recommend this product for",
  "Can this product be used daily for",
  "Is this a good choice for",
  "Does this product work well for",
  "Are there any special instructions for using this with",
  "Is this product safe to use with",
  "What benefits does this product offer for",
  "Would this be suitable as a regular choice for",
  "Can you tell me more about using this product for",
];

// Dummy answers
const answers = [
  "Yes! This product is designed with quality and everyday pet needs in mind.",
  "We recommend checking the product details to make sure it suits your pet.",
  "Absolutely! Please follow the feeding or usage instructions on the packaging.",
  "Thank you for your question! This product is a popular choice among pet owners.",
  "For the best results, always follow the instructions provided with the product.",
  "This product has been selected with your pet's comfort and wellbeing in mind.",
];

// Generate exactly 89 questions
const createQuestions = (brand) => {
  const existingQuestions = brand?.questions || [];

  const questions = [...existingQuestions].slice(0, 89);

  const remaining = 89 - questions.length;

  for (let i = 0; i < remaining; i++) {
    const index = i;

    const topic =
      topics[
        Math.floor(index / questionTemplates.length) % topics.length
      ];

    const template =
      questionTemplates[index % questionTemplates.length];

    questions.push({
      id: `dummy-${brand?.slug || "brand"}-${index}`,
      name: customerNames[index % customerNames.length],
      email: "",
      date: `2026-12-${String((index % 28) + 1).padStart(2, "0")}`,
      photo: "",
      question: `${template} ${topic}?`,
      answer:
        index % 3 === 0
          ? answers[index % answers.length]
          : "",
    });
  }

  return questions;
};

export default function Questions({ brand }) {
  const router = useRouter();
  const sectionRef = useRef(null);

  const [questionList, setQuestionList] = useState(() =>
    createQuestions(brand)
  );

  const [showAll, setShowAll] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [questionText, setQuestionText] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const [checkingAuth, setCheckingAuth] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Check whether user is logged in
  const checkLogin = async () => {
    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        return false;
      }

      const result = await response.json();

      return (
        result.loggedIn === true &&
        !!result.user?.id
      );
    } catch (error) {
      console.error("Login check error:", error);
      return false;
    }
  };

  // Brand change hone par questions load honge
  useEffect(() => {
    setQuestionList(createQuestions(brand));
    setShowAll(false);
    setIsOpen(false);
  }, [brand?.slug]);

  // Login ke baad Add Question action automatically resume hoga
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resumeAction = params.get("resumeAction");

    if (resumeAction !== "add-question") return;

    // Action ko URL se remove kar do
    params.delete("resumeAction");

    const remainingQuery = params.toString();

    const newUrl =
      window.location.pathname +
      (remainingQuery ? `?${remainingQuery}` : "") +
      window.location.hash;

    window.history.replaceState(window.history.state, "", newUrl);

    // Questions section par scroll aur form open
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      setIsOpen(true);
    });
  }, []);

  // Add Question button click
  const handleOpenQuestionForm = async () => {
    if (checkingAuth || submitting) return;

    setCheckingAuth(true);

    const loggedIn = await checkLogin();

    setCheckingAuth(false);

    if (!loggedIn) {
      redirectToLogin(router, "add-question");
      return;
    }

    setIsOpen(true);
  };

  // Initially 6 questions show honge
  const visibleQuestions = showAll
    ? questionList
    : questionList.slice(0, 6);

  // Submit Question
  const handleAddQuestion = async (e) => {
    e.preventDefault();

    if (submitting || checkingAuth) return;

    if (
      !questionText.trim() ||
      !customerName.trim() ||
      !customerEmail.trim()
    ) {
      return;
    }

    setSubmitting(true);

    try {
      // Submit se pehle dobara login check
      const loggedIn = await checkLogin();

      if (!loggedIn) {
        setIsOpen(false);
        redirectToLogin(router, "add-question");
        return;
      }

      // Abhi sirf frontend state mein question add hoga
      const newQuestion = {
        id: `customer-${Date.now()}`,
        name: customerName.trim(),
        email: customerEmail.trim(),
        date: new Date().toISOString().slice(0, 10),
        photo: "",
        question: questionText.trim(),
        answer: "",
      };

      setQuestionList((prev) => [...prev, newQuestion]);

      setQuestionText("");
      setCustomerName("");
      setCustomerEmail("");

      setIsOpen(false);
    } catch (error) {
      console.error("Question submission error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} className="w-full">
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        {/* Heading */}
        <Heading
          headingImage={questionsImage}
          buttonText={
            checkingAuth ? "Checking..." : "+ Add a Question"
          }
          onButtonClick={handleOpenQuestionForm}
        />
      </div>

      {/* Customer Questions Count */}
      <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        <p className="text-sixth text-sm font-bold">
          {questionList.length} Customer Questions
        </p>
      </div>

      <Line />

      {/* Questions List */}
      <div className="mt-5 w-full space-y-3 px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        {visibleQuestions.map((item) => (
          <div
            key={item.id}
            className="w-full rounded-md bg-[#FFF4E5] px-4 py-4 sm:px-6"
          >
            {/* Customer Name and Photo */}
            <div className="flex items-center gap-2">
              {item.photo ? (
                <img
                  src={item.photo}
                  alt={item.name}
                  className="h-7 w-7 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6921E] text-xs font-bold text-white">
                  {item.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[11px] font-bold text-black">
                    {item.name}
                  </p>

                  <span className="text-[9px] text-fourth">
                    {item.date}
                  </span>
                </div>
              </div>
            </div>

            {/* Customer Question */}
            <div className="mt-2 pl-9">
              <p className="text-[11px] leading-relaxed text-third">
                {item.question}
              </p>
            </div>

            {/* Answer */}
            {item.answer && (
              <div className="mt-4 pl-9">
                <p className="mb-1 text-[11px] font-bold text-[#D99A32]">
                  ▣ {brand?.name || "Brand"} Response
                </p>

                <p className="text-[11px] leading-relaxed text-third">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Show More / Show Less */}
      {questionList.length > 6 && (
        <div className="mt-6 flex justify-center">
          <BoldButton
            text={
              showAll
                ? "Show Less Questions"
                : "Show More Questions"
            }
            onClick={() => setShowAll((prev) => !prev)}
          />
        </div>
      )}

      {/* Add Question Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/35 px-4"
          onClick={() => {
            if (!submitting) setIsOpen(false);
          }}
        >
          <div
            className="w-full max-w-[440px] rounded-[24px] bg-white px-6 py-6 shadow-2xl sm:px-7 sm:py-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Heading */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[19px] font-bold tracking-tight text-[#111827] sm:text-[20px]">
                Ask {brand?.name || "a"} Question
              </h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={submitting}
                aria-label="Close modal"
                className="cursor-pointer text-xl leading-none text-[#9CA3AF] transition hover:text-[#374151] disabled:cursor-not-allowed"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleAddQuestion}
              className="space-y-4"
            >
              {/* Your Name */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#111827] sm:text-[13px]">
                  Your Name <span className="text-[#EF4444]">*</span>
                </label>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) =>
                    setCustomerName(e.target.value)
                  }
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-xs text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#F6921E] sm:text-[13px]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#111827] sm:text-[13px]">
                  Email <span className="text-[#EF4444]">*</span>
                </label>

                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) =>
                    setCustomerEmail(e.target.value)
                  }
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-xs text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#F6921E] sm:text-[13px]"
                />
              </div>

              {/* Your Question */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#111827] sm:text-[13px]">
                  Your Question <span className="text-[#EF4444]">*</span>
                </label>

                <textarea
                  value={questionText}
                  onChange={(e) =>
                    setQuestionText(e.target.value)
                  }
                  placeholder={`Ask something about ${brand?.name || "this brand"}`}
                  required
                  rows={4}
                  className="w-full resize-none rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-xs text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#F6921E] sm:text-[13px]"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#F5F5F5] py-3 text-xs font-semibold text-[#9CA3AF] transition hover:bg-[#EBEBEB] disabled:cursor-not-allowed sm:text-[13px]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#F6921E] py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#E58210] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[13px]"
                >
                  {submitting
                    ? "Checking..."
                    : "Submit Question"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
