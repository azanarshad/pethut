
"use client";

import { createPortal } from "react-dom";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import Heading from "./Heading";
import review from "../assets/Reviews.png";
import leftarrow from "../assets/leftarrow.png";
import rightarrow from "../assets/rightarrow.png";
import reviewpic from "../assets/reviewpic.png";
import { redirectToLogin } from "../lib/authRedirect";

const toSrc = (img) => (typeof img === "string" ? img : img?.src);

/* ---------- Quote icon ---------- */
const QuoteIcon = () => (
  <svg
    viewBox="0 0 48 36"
    className="h-6 w-8 shrink-0 fill-primary sm:h-7 sm:w-9"
    aria-hidden="true"
  >
    <path d="M0 36V20C0 9 6 2 18 0l2 5C14 7 11 11 11 16h9v20H0zm26 0V20C26 9 32 2 44 0l2 5c-6 2-9 6-9 11h9v20H26z" />
  </svg>
);

/* ---------- Single review card ---------- */
function ReviewCard({ name, role, text, photo, rating = 5 }) {
  return (
    <div className="flex w-full min-w-0 shrink-0 basis-full snap-start overflow-hidden rounded-2xl border border-gray-200 bg-white sm:w-[380px] sm:basis-auto md:w-[430px]">
      <div className="flex w-[34%] shrink-0 flex-col items-center justify-center px-2 py-4 text-center">
        <img
          src={photo || toSrc(reviewpic)}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = toSrc(reviewpic);
          }}
          className="h-12 w-12 rounded-full bg-primary object-cover sm:h-14 sm:w-14 md:h-[60px] md:w-[60px]"
        />

        <p className="mt-2 break-words text-[11px] font-bold leading-tight text-primary sm:text-xs md:text-sm">
          {name}
        </p>

        <p className="mt-0.5 break-words text-[9px] leading-tight text-third sm:text-[10px] md:text-[11px]">
          {role}
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col bg-fifth px-3 py-3 sm:px-4 sm:py-4">
        <QuoteIcon />

        <p className="mt-2 break-words text-[10px] leading-relaxed text-third sm:text-[11px] md:text-xs">
          {text}
        </p>

        <div className="my-3 w-full border-t border-gray-300" />

        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              viewBox="0 0 20 20"
              className={`h-4 w-4 shrink-0 ${
                star <= rating ? "fill-amber-400" : "fill-gray-300"
              }`}
            >
              <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Interactive star rating ---------- */
function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="flex gap-0.5" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star`}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n)}
          className="p-0.5"
        >
          <svg
            viewBox="0 0 20 20"
            className={`h-5 w-5 transition-colors ${
              shown >= n ? "fill-amber-400" : "fill-gray-300"
            }`}
          >
            <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

/* ---------- Add Review popup ---------- */
function ReviewModal({
  onClose,
  onSubmit,
  productImage,
  productBrand,
  productName,
  submitting,
}) {
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(4);
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !submitting) onClose();
    };

    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, submitting]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) {
      setError("Please write your review.");
      return;
    }

    if (message.trim().length > 2000) {
      setError("Review cannot exceed 2000 characters.");
      return;
    }

    setError("");

    onSubmit({
      text: message.trim(),
      rating,
    });
  };

  const inputCls = (hasErr) =>
    `block w-full min-w-0 max-w-full box-border rounded-lg border bg-white px-3 py-2 text-[11px] text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#F6921E] sm:rounded-xl sm:px-4 sm:py-3 sm:text-[13px] ${
      hasErr ? "border-red-400" : "border-[#E5E7EB]"
    }`;

  const labelCls =
    "mb-1 block text-[11px] font-semibold text-[#111827] sm:mb-1.5 sm:text-[13px]";

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/35 p-3 sm:p-4"
      onClick={() => !submitting && onClose()}
    >
      <div
        className="relative box-border flex max-h-[85dvh] w-[88vw] max-w-[320px] flex-col overflow-hidden rounded-2xl bg-white p-3.5 shadow-2xl sm:max-h-[90dvh] sm:w-full sm:max-w-[440px] sm:rounded-[24px] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between pb-2.5 sm:pb-4">
          <h2 className="text-[15px] font-bold tracking-tight text-[#111827] sm:text-[20px]">
            Add a Review
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-base leading-none text-[#9CA3AF] transition hover:bg-[#F5F5F5] hover:text-[#374151] disabled:opacity-50 sm:h-8 sm:w-8 sm:text-xl"
          >
            ✕
          </button>
        </div>

        <div className="h-px w-full shrink-0 bg-[#E5E7EB]" />

        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          <div className="mt-3 flex min-w-0 items-center gap-2.5 sm:mt-5 sm:gap-3">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-fifth sm:h-16 sm:w-16 sm:rounded-xl">
              {productImage && (
                <img
                  src={toSrc(productImage)}
                  alt=""
                  className="h-full w-full object-contain"
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="break-words text-[10px] leading-snug text-third sm:text-[13px]">
                <span className="font-bold text-black">{productBrand}</span>{" "}
                {productName}
              </p>

              <div className="mt-1 origin-left scale-90 sm:mt-2 sm:scale-100">
                <StarRating value={rating} onChange={setRating} />
              </div>
            </div>
          </div>

          <form
            id="review-form"
            onSubmit={handleSubmit}
            noValidate
            className="mt-3 min-w-0 space-y-2.5 sm:mt-5 sm:space-y-4"
          >
            <div className="min-w-0">
              <label className={labelCls}>Your Review</label>

              <textarea
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setError("");
                }}
                placeholder="Tell us about your experience with this product..."
                maxLength={2000}
                disabled={submitting}
                className={`${inputCls(error)} h-[100px] resize-none sm:h-[120px]`}
              />

              <div className="mt-1 flex justify-between">
                {error ? (
                  <span className="text-[10px] text-red-500 sm:text-[11px]">
                    {error}
                  </span>
                ) : (
                  <span className="text-[10px] text-third">
                    Share your experience.
                  </span>
                )}

                <span className="text-[10px] text-third">
                  {message.length}/2000
                </span>
              </div>
            </div>
          </form>
        </div>

        <div className="mt-3 grid shrink-0 grid-cols-2 gap-2 border-t border-[#E5E7EB] pt-3 sm:mt-5 sm:gap-3.5 sm:pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="w-full cursor-pointer rounded-full bg-[#F5F5F5] py-2 text-[11px] font-semibold text-[#9CA3AF] transition hover:bg-[#EBEBEB] disabled:opacity-50 sm:py-3 sm:text-[13px]"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="review-form"
            disabled={submitting}
            className="w-full cursor-pointer rounded-full bg-[#F6921E] py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#E58210] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:py-3 sm:text-[13px]"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;

  return createPortal(modal, document.body);
}

/* ---------- Main Section ---------- */
export default function Review({
  productId,
  productImage = null,
  productBrand = "PetHUt Made",
  productName = "Complete Chicken & Rice Adult Dry Cat Food, 12kg",
}) {
  const router = useRouter();

  const productsRef = useRef(null);
  const sectionRef = useRef(null);

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const [open, setOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [loadingReviews, setLoadingReviews] = useState(true);

  // Load approved reviews from MongoDB
  useEffect(() => {
    if (!productId) {
      setReviews([]);
      setAverageRating(0);
      setTotalReviews(0);
      setLoadingReviews(false);
      return;
    }

    let cancelled = false;

    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);

        const response = await fetch(
          `/api/reviews?productId=${encodeURIComponent(productId)}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load reviews.");
        }

        if (!cancelled) {
          setReviews(data.reviews || []);
          setAverageRating(data.averageRating || 0);
          setTotalReviews(data.totalReviews || 0);
        }
      } catch (error) {
        console.error("Reviews loading error:", error);

        if (!cancelled) {
          setMessage("Unable to load reviews right now.");
        }
      } finally {
        if (!cancelled) {
          setLoadingReviews(false);
        }
      }
    };

    fetchReviews();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  // Check whether user is logged in
  const checkLogin = async () => {
    try {
      setCheckingAuth(true);

      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      return data.loggedIn === true && !!data.user;
    } catch (error) {
      console.error("Authentication check failed:", error);
      return false;
    } finally {
      setCheckingAuth(false);
    }
  };

  // Resume Add Review action after login
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resumeAction = params.get("resumeAction");

    if (resumeAction !== "add-review") return;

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

      setOpen(true);
    });
  }, []);

  // Add Review button authentication
  const handleOpenReview = async () => {
    if (!productId) {
      setMessage("Product information is missing.");
      return;
    }

    const loggedIn = await checkLogin();

    if (!loggedIn) {
      redirectToLogin(router, "add-review");
      return;
    }

    setMessage("");
    setOpen(true);
  };

  // Submit review and immediately update frontend
  const handleSubmit = async (newReview) => {
    if (!productId || submitting) return;

    const loggedIn = await checkLogin();

    if (!loggedIn) {
      setOpen(false);
      redirectToLogin(router, "add-review");
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          productId,
          rating: newReview.rating,
          text: newReview.text,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Unable to submit your review.");
        return;
      }

      // Add saved review with profile image immediately
      if (data.review && data.review.status === "approved") {
        setReviews((previousReviews) => [
          data.review,
          ...previousReviews,
        ]);

        setTotalReviews((previousTotal) => previousTotal + 1);

        setAverageRating((previousAverage) => {
          const nextTotal = totalReviews + 1;

          const nextAverage =
            (previousAverage * totalReviews + data.review.rating) /
            nextTotal;

          return Number(nextAverage.toFixed(1));
        });
      } else {
        // Reload reviews from database
        const refreshResponse = await fetch(
          `/api/reviews?productId=${encodeURIComponent(productId)}`,
          { cache: "no-store" }
        );

        const refreshData = await refreshResponse.json();

        if (refreshResponse.ok && refreshData.success) {
          setReviews(refreshData.reviews || []);
          setTotalReviews(refreshData.totalReviews || 0);
          setAverageRating(refreshData.averageRating || 0);
        }
      }

      setOpen(false);
      setMessage("Your review has been published successfully!");
    } catch (error) {
      console.error("Review submission error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={sectionRef} className="w-full min-w-0">
      {/* Heading */}
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <Heading
          headingImage={review}
          buttonText={checkingAuth ? "Checking..." : "+ Add a Review"}
          onButtonClick={handleOpenReview}
          leftImage={leftarrow}
          rightImage={rightarrow}
          scrollRef={productsRef}
        />
      </div>

      {/* Rating summary */}
      {totalReviews > 0 && (
        <div className="mt-3 px-3 text-sm text-third sm:px-10 md:px-12 lg:px-20 xl:px-24">
          <span className="font-semibold text-primary">
            {averageRating} / 5
          </span>
          {" · "}
          {totalReviews} {totalReviews === 1 ? "Review" : "Reviews"}
        </div>
      )}

      {/* Status message */}
      {message && (
        <p className="mt-3 px-3 text-sm text-primary sm:px-10 md:px-12 lg:px-20 xl:px-24">
          {message}
        </p>
      )}

      {/* Horizontal Reviews */}
      <div className="mt-4 w-full min-w-0 px-3 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        <div
          ref={productsRef}
          className="flex w-full min-w-0 snap-x snap-mandatory flex-nowrap gap-3 overflow-x-auto scroll-smooth pb-2 sm:gap-4 sm:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loadingReviews ? (
            <p className="py-4 text-sm text-third">
              Loading reviews...
            </p>
          ) : reviews.length > 0 ? (
            reviews.map((r) => (
              <ReviewCard
                key={r._id}
                name={r.name}
                role="Customer"
                text={r.text}
                photo={r.profileImage || null}
                rating={r.rating}
              />
            ))
          ) : (
            <p className="py-4 text-sm text-third">
              No reviews yet. Be the first to review this product!
            </p>
          )}
        </div>
      </div>

      {/* Review Popup */}
      {open && (
        <ReviewModal
          onClose={() => setOpen(false)}
          onSubmit={handleSubmit}
          productImage={productImage}
          productBrand={productBrand}
          productName={productName}
          submitting={submitting}
        />
      )}
    </div>
  );
}
