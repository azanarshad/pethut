
"use client";

import React, { useState } from "react";
import Heading from "./Heading";
import BoldButton from "./BoldButton";
import questionsImage from "../assets/Questions.png";

const initialQuestions = [
  {
    id: 1,
    name: "Sarah M.",
    date: "2026-12-01",
    photo: "",
    question: "Is this product suitable for everyday use?",
    answer:
      "Yes, this product is suitable for regular use. Please follow the recommended feeding or usage instructions.",
  },
  {
    id: 2,
    name: "James T.",
    date: "2026-11-28",
    photo: "",
    question: "What is the recommended age for this product?",
    answer: "",
  },
  {
    id: 3,
    name: "Emma B.",
    date: "2026-11-25",
    photo: "",
    question: "Does this product contain any artificial preservatives?",
    answer:
      "Please check the ingredients and nutrition information on the product details for the complete ingredient list.",
  },
  {
    id: 4,
    name: "Sarah M.",
    date: "2026-11-22",
    photo: "",
    question: "Is this suitable for small breed dogs?",
    answer:
      "Please check the product guide for the recommended pet size and feeding instructions.",
  },
  {
    id: 5,
    name: "James T.",
    date: "2026-11-19",
    photo: "",
    question: "What is the shelf life of this product?",
    answer: "",
  },
  {
    id: 6,
    name: "James T.",
    date: "2026-11-15",
    photo: "",
    question: "Can this product be used every day?",
    answer: "",
  },
  {
    id: 7,
    name: "James T.",
    date: "2026-11-15",
    photo: "",
    question: "Can this product be used every day?",
    answer: "",
  },
];

export default function Questions() {
  const [questionList, setQuestionList] = useState(initialQuestions);
  const [showAll, setShowAll] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [questionText, setQuestionText] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhoto, setCustomerPhoto] = useState("");

  // Sirf 6 questions initially show honge
  const visibleQuestions = showAll
    ? questionList
    : questionList.slice(0, 6);

  // Profile picture upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }

    const photoUrl = URL.createObjectURL(file);
    setCustomerPhoto(photoUrl);
  };

  // Add new question at the bottom
  const handleAddQuestion = (e) => {
    e.preventDefault();

    if (!questionText.trim() || !customerName.trim()) return;

    const newQuestion = {
      id: Date.now(),
      name: customerName.trim(),
      date: new Date().toISOString().slice(0, 10),
      photo: customerPhoto,
      question: questionText.trim(),
      answer: "",
    };

    // New question list ke end mein add hoga
    setQuestionList((prev) => [...prev, newQuestion]);

    setQuestionText("");
    setCustomerName("");
    setCustomerPhoto("");
    setIsOpen(false);
  };

  return (
    <section className="w-full">
      {/* Heading */}
      <Heading
        headingImage={questionsImage}
        buttonText="+ Add a Question"
        onButtonClick={() => setIsOpen(true)}
      />

      {/* Customer Questions Count */}
      <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        <p className="text-sixth text-sm font-bold">
          {questionList.length} Customer Questions
        </p>
      </div>

      {/* Questions List */}
      <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 mt-5 space-y-3">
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
                  ▣ Product Response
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
            text={showAll ? "Show Less Questions" : "Show More Questions"}
            onClick={() => setShowAll((prev) => !prev)}
          />
        </div>
      )}

      {/* Add Question Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Heading */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold text-black">
                Ask a Question
              </h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-2xl leading-none text-gray-500 hover:text-black"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddQuestion} className="space-y-4">
              {/* Customer Name */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-black">
                  Your Name
                </label>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-md border border-gray-200 px-3 py-3 text-xs outline-none focus:border-primary"
                />
              </div>

              {/* Customer Photo Upload */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-black">
                  Profile Picture (Optional)
                </label>

                <div className="flex items-center gap-3">
                  {customerPhoto ? (
                    <img
                      src={customerPhoto}
                      alt="Profile preview"
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F6921E] text-lg font-bold text-white">
                      {customerName.trim().charAt(0).toUpperCase() || "?"}
                    </div>
                  )}

                  <label className="cursor-pointer rounded-full border border-gray-300 px-4 py-2 text-[11px] font-medium text-third hover:border-primary">
                    Upload Picture

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {customerPhoto && (
                  <button
                    type="button"
                    onClick={() => setCustomerPhoto("")}
                    className="mt-2 text-[10px] text-red-500"
                  >
                    Remove Picture
                  </button>
                )}
              </div>

              {/* Customer Question */}
              <div>
                <label className="mb-2 block text-xs font-semibold text-black">
                  Your Question
                </label>

                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Write your question here..."
                  required
                  rows={4}
                  className="w-full resize-none rounded-md border border-gray-200 px-3 py-3 text-xs outline-none focus:border-primary"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full border border-gray-300 px-5 py-2 text-xs font-medium text-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Submit Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
