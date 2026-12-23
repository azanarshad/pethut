
"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import Heading from "./Heading";
import BoldButton from "./BoldButton";
import questionsImage from "../assets/Questions.png";
import Line from "./Line";
import reviewpic from "../assets/reviewpic.png";
import { redirectToLogin } from "../lib/authRedirect";

const toSrc = (img) =>
  typeof img === "string" ? img : img?.src;

function UserAvatar({ name, photo, size = "h-8 w-8" }) {
  const fallback = toSrc(reviewpic);

  return (
    <img
      src={photo || fallback}
      alt={name || "Customer"}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
      className={`${size} shrink-0 rounded-full bg-primary object-cover`}
    />
  );
}

export default function Questions({
  brand,
  contextType,
  contextId,
}) {
  const router = useRouter();
  const sectionRef = useRef(null);

  const [questionList, setQuestionList] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const [questionText, setQuestionText] = useState("");

  const [replyOpen, setReplyOpen] = useState(null);
  const [replyText, setReplyText] = useState("");

  const [loading, setLoading] = useState(true);
  const [checkingAuth, setCheckingAuth] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const brandSlug = brand?.slug || "";
  const brandName = brand?.name || "Brand";

  // Context identification
  // Product, brand, gift-card, order etc.
  const activeContextType =
    contextType || (brandSlug ? "brand" : "");

  const activeContextId =
    contextId || (activeContextType === "brand" ? brandSlug : "");

  const hasValidContext =
    Boolean(activeContextType && activeContextId);

  // Context-specific question heading
  const questionHeading =
    activeContextType === "product"
      ? "Ask a Product Question"
      : activeContextType === "brand"
      ? `Ask ${brandName} Question`
      : activeContextType === "gift-card"
      ? "Ask a Gift Card Question"
      : activeContextType === "order"
      ? "Ask an Order Question"
      : "Ask a Question";

  // Load questions from MongoDB
  const loadQuestions = async () => {
    if (!hasValidContext) {
      setQuestionList([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const params = new URLSearchParams({
        contextType: activeContextType,
        contextId: activeContextId,
      });

      const response = await fetch(
        `/api/questions?${params.toString()}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load questions.");
      }

      setQuestionList(data.questions || []);
    } catch (error) {
      console.error("Questions loading error:", error);
      setQuestionList([]);
      setMessage("Unable to load questions right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setQuestionList([]);
    setShowAll(false);
    setIsOpen(false);
    setReplyOpen(null);
    setReplyText("");

    loadQuestions();
  }, [activeContextType, activeContextId]);

  // Check login
  const checkLogin = async () => {
    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) return false;

      const result = await response.json();

      return result.loggedIn === true && !!result.user?.id;
    } catch (error) {
      console.error("Login check error:", error);
      return false;
    }
  };

  // Resume action after login
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resumeAction = params.get("resumeAction");

    if (resumeAction !== "add-question") return;

    params.delete("resumeAction");

    const remainingQuery = params.toString();

    const newUrl =
      window.location.pathname +
      (remainingQuery ? `?${remainingQuery}` : "") +
      window.location.hash;

    window.history.replaceState(window.history.state, "", newUrl);

    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      setIsOpen(true);
    });
  }, []);

  // Open question form
  const handleOpenQuestionForm = async () => {
    if (checkingAuth || submitting) return;

    if (!hasValidContext) {
      setMessage("Question section context is missing.");
      return;
    }

    setCheckingAuth(true);

    const loggedIn = await checkLogin();

    setCheckingAuth(false);

    if (!loggedIn) {
      redirectToLogin(router, "add-question");
      return;
    }

    setMessage("");
    setIsOpen(true);
  };

  // Submit question to database
  const handleAddQuestion = async (e) => {
    e.preventDefault();

    if (submitting || !questionText.trim()) return;

    if (!hasValidContext) {
      setMessage("Question section context is missing.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      const loggedIn = await checkLogin();

      if (!loggedIn) {
        setIsOpen(false);
        redirectToLogin(router, "add-question");
        return;
      }

      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          contextType: activeContextType,
          contextId: activeContextId,

          // Legacy brand information
          brandSlug,
          brandName,

          question: questionText.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Unable to submit question.");
        return;
      }

      setQuestionList((previous) => [
        data.question,
        ...previous,
      ]);

      setQuestionText("");
      setIsOpen(false);
      setMessage("Your question has been submitted successfully!");
    } catch (error) {
      console.error("Question submission error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Open reply form
  const handleOpenReply = async (questionId) => {
    const loggedIn = await checkLogin();

    if (!loggedIn) {
      redirectToLogin(router, "add-question");
      return;
    }

    setMessage("");
    setReplyText("");
    setReplyOpen(questionId);
  };

  // Submit reply
  const handleAddReply = async (e, questionId) => {
    e.preventDefault();

    if (submitting || !replyText.trim()) return;

    setSubmitting(true);
    setMessage("");

    try {
      const loggedIn = await checkLogin();

      if (!loggedIn) {
        setReplyOpen(null);
        redirectToLogin(router, "add-question");
        return;
      }

      const response = await fetch(
        `/api/questions/${questionId}/replies`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            text: replyText.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Unable to submit reply.");
        return;
      }

      setQuestionList((previous) =>
        previous.map((question) =>
          question._id === questionId
            ? {
                ...question,
                replies: [
                  ...(question.replies || []),
                  data.reply,
                ],
              }
            : question
        )
      );

      setReplyText("");
      setReplyOpen(null);
      setMessage("Your reply has been submitted successfully!");
    } catch (error) {
      console.error("Reply submission error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const visibleQuestions = showAll
    ? questionList
    : questionList.slice(0, 6);

  return (
    <section ref={sectionRef} className="w-full">
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <Heading
          headingImage={questionsImage}
          buttonText={
            checkingAuth ? "Checking..." : "+ Add a Question"
          }
          onButtonClick={handleOpenQuestionForm}
        />
      </div>

      {/* Questions Count */}
      <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        <p className="text-sixth text-sm font-bold">
          {questionList.length} Customer Questions
        </p>
      </div>

      <Line />

      {/* Status message */}
      {message && (
        <p className="mt-3 px-10 text-sm text-primary sm:px-10 md:px-12 lg:px-20 xl:px-24">
          {message}
        </p>
      )}

      {/* Questions List */}
      <div className="mt-5 w-full space-y-3 px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        {loading ? (
          <p className="py-4 text-sm text-third">
            Loading questions...
          </p>
        ) : visibleQuestions.length > 0 ? (
          visibleQuestions.map((item) => (
            <div
              key={item._id}
              className="w-full rounded-md bg-[#FFF4E5] px-4 py-4 sm:px-6"
            >
              {/* Question Author */}
              <div className="flex items-center gap-2">
                <UserAvatar
                  name={item.name}
                  photo={item.profileImage}
                  size="h-8 w-8"
                />

                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-black">
                    {item.name}
                  </p>

                  <span className="text-[9px] text-fourth">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Question */}
              <div className="mt-2 pl-10">
                <p className="text-[11px] leading-relaxed text-third">
                  {item.question}
                </p>
              </div>

              {/* Replies */}
              {(item.replies || []).map((reply) => (
                <div
                  key={reply._id}
                  className="mt-4 ml-6 border-l-2 border-[#F6921E] pl-3"
                >
                  <div className="flex items-center gap-2">
                    <UserAvatar
                      name={reply.name}
                      photo={reply.profileImage}
                      size="h-7 w-7"
                    />

                    <div>
                      <p className="text-[10px] font-bold text-black">
                        {reply.name}
                      </p>

                      <span className="text-[9px] text-fourth">
                        {new Date(reply.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 pl-9 text-[11px] leading-relaxed text-third">
                    {reply.text}
                  </p>
                </div>
              ))}

              {/* Reply Button */}
              <div className="mt-3 pl-10">
                <button
                  type="button"
                  onClick={() => handleOpenReply(item._id)}
                  className="text-[11px] font-bold text-[#D99A32] transition hover:text-primary"
                >
                  + Reply
                </button>
              </div>

              {/* Reply Form */}
              {replyOpen === item._id && (
                <form
                  onSubmit={(e) => handleAddReply(e, item._id)}
                  className="mt-3 ml-10 space-y-2"
                >
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write your reply..."
                    rows={3}
                    maxLength={2000}
                    required
                    className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[11px] text-[#111827] outline-none focus:border-[#F6921E]"
                  />

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={submitting || !replyText.trim()}
                      className="rounded-full bg-[#F6921E] px-4 py-2 text-[10px] font-semibold text-white disabled:opacity-50"
                    >
                      {submitting ? "Sending..." : "Submit Reply"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setReplyOpen(null);
                        setReplyText("");
                      }}
                      disabled={submitting}
                      className="rounded-full bg-white px-4 py-2 text-[10px] font-semibold text-third"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          ))
        ) : (
          <p className="py-4 text-sm text-third">
            No questions yet. Be the first to ask a question!
          </p>
        )}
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
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[19px] font-bold tracking-tight text-[#111827] sm:text-[20px]">
                {questionHeading}
              </h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={submitting}
                aria-label="Close modal"
                className="cursor-pointer text-xl leading-none text-[#9CA3AF] hover:text-[#374151] disabled:opacity-50"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleAddQuestion}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#111827]">
                  Your Question
                </label>

                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Write your question here..."
                  required
                  maxLength={2000}
                  rows={4}
                  className="w-full resize-none rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-xs text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#F6921E] sm:text-[13px]"
                />

                <p className="mt-1 text-right text-[10px] text-third">
                  {questionText.length}/2000
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={submitting}
                  className="w-full rounded-full bg-[#F5F5F5] py-3 text-xs font-semibold text-[#9CA3AF] hover:bg-[#EBEBEB] disabled:opacity-50 sm:text-[13px]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting || !questionText.trim()}
                  className="w-full rounded-full bg-[#F6921E] py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#E58210] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[13px]"
                >
                  {submitting ? "Submitting..." : "Submit Question"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
