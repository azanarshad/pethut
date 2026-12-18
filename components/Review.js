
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

const DEFAULT_REVIEWS = [
  {
    id: 1,
    name: "Emiley Rogers",
    role: "Owner of Luna",
    text: "Really impressed with the quality,my pet absolutely loves these products, and I've noticed a clear improvement in their health and happiness. Definitely worth it!",
    photo: null,
  },
  {
    id: 2,
    name: "Emiley Rogers",
    role: "Owner of Luna",
    text: "Really impressed with the quality,my pet absolutely loves these products, and I've noticed a clear improvement in their health and happiness. Definitely worth it!",
    photo: null,
  },
];

const NEW_REVIEW_ROLE = "Verified customer";
const MAX_SIZE = 3 * 1024 * 1024;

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
}) {
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [rating, setRating] = useState(4);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  // Escape key + background scroll lock
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  // Uploaded image URL cleanup
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleFile = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setErrors((er) => ({
        ...er,
        file: "Only JPG or PNG allowed",
      }));

      e.target.value = "";
      return;
    }

    if (selectedFile.size > MAX_SIZE) {
      setErrors((er) => ({
        ...er,
        file: "Max file size is 3MB",
      }));

      e.target.value = "";
      return;
    }

    setErrors((er) => ({ ...er, file: undefined }));

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const er = {};

    if (!form.name.trim()) {
      er.name = "Name is required";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      er.email = "Enter a valid email";
    }

    if (!form.message.trim()) {
      er.message = "Please tell us more";
    }

    setErrors(er);

    if (Object.keys(er).length) return;

    onSubmit({
      id: Date.now(),
      name: form.name.trim(),
      role: NEW_REVIEW_ROLE,
      text: form.message.trim(),
      photo: preview,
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
      onClick={onClose}
    >
      <div
        className="relative box-border flex max-h-[85dvh] w-[88vw] max-w-[320px] flex-col overflow-hidden rounded-2xl bg-white p-3.5 shadow-2xl sm:max-h-[90dvh] sm:w-full sm:max-w-[440px] sm:rounded-[24px] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Heading */}
        <div className="flex shrink-0 items-center justify-between pb-2.5 sm:pb-4">
          <h2 className="text-[15px] font-bold tracking-tight text-[#111827] sm:text-[20px]">
            Add a Review
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-base leading-none text-[#9CA3AF] transition hover:bg-[#F5F5F5] hover:text-[#374151] sm:h-8 sm:w-8 sm:text-xl"
          >
            ✕
          </button>
        </div>

        <div className="h-px w-full shrink-0 bg-[#E5E7EB]" />

        {/* Scrollable content */}
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          {/* Product + Rating */}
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

          {/* Form */}
          <form
            id="review-form"
            onSubmit={handleSubmit}
            noValidate
            className="mt-3 min-w-0 space-y-2.5 sm:mt-5 sm:space-y-4"
          >
            <div className="min-w-0">
              <label className={labelCls}>
                Your Name <span className="text-[#EF4444]">*</span>
              </label>

              <input
                type="text"
                value={form.name}
                onChange={set("name")}
                placeholder="Enter your name"
                className={inputCls(errors.name)}
              />

              {errors.name && (
                <span className="mt-1 block text-[10px] text-red-500 sm:text-[11px]">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <label className={labelCls}>
                Email <span className="text-[#EF4444]">*</span>
              </label>

              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="Enter your email"
                className={inputCls(errors.email)}
              />

              {errors.email && (
                <span className="mt-1 block text-[10px] text-red-500 sm:text-[11px]">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <label className={labelCls}>
                Tell us more <span className="text-[#EF4444]">*</span>
              </label>

              <textarea
                rows={3}
                value={form.message}
                onChange={set("message")}
                placeholder="Enter your review"
                className={`${inputCls(errors.message)} h-[70px] resize-none sm:h-[100px]`}
              />

              {errors.message && (
                <span className="mt-1 block text-[10px] text-red-500 sm:text-[11px]">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <label className={labelCls}>Upload Photo</label>

              <input
                ref={fileRef}
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleFile}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="box-border flex min-h-[64px] w-full max-w-full cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-lg border border-dashed border-[#F6921E] bg-[#FFF4E5] px-3 py-2 text-center text-[10px] text-[#9CA3AF] transition hover:bg-orange-50 sm:min-h-[90px] sm:gap-2 sm:rounded-xl sm:py-3 sm:text-xs"
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-[80px] max-w-full object-contain"
                  />
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 fill-none stroke-[#F6921E] sm:h-7 sm:w-7"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <circle cx="9" cy="9" r="1.5" />
                      <path d="M21 15l-5-5-8 8" />
                    </svg>

                    <span>JPG or PNG · Max 3MB</span>
                  </>
                )}
              </button>

              {file && !errors.file && (
                <p className="mt-1 break-all text-[10px] text-third sm:text-[11px]">
                  {file.name}
                </p>
              )}

              {errors.file && (
                <p className="mt-1 text-[10px] text-red-500 sm:text-[11px]">
                  {errors.file}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Buttons */}
        <div className="mt-3 grid shrink-0 grid-cols-2 gap-2 border-t border-[#E5E7EB] pt-3 sm:mt-5 sm:gap-3.5 sm:pt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full cursor-pointer rounded-full bg-[#F5F5F5] py-2 text-[11px] font-semibold text-[#9CA3AF] transition hover:bg-[#EBEBEB] sm:py-3 sm:text-[13px]"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="review-form"
            className="w-full cursor-pointer rounded-full bg-[#F6921E] py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#E58210] active:scale-[0.99] sm:py-3 sm:text-[13px]"
          >
            Submit Review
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
  productImage = null,
  productBrand = "PetHUt Made",
  productName = "Complete Chicken & Rice Adult Dry Cat Food, 12kg",
}) {
  const router = useRouter();

  const productsRef = useRef(null);
  const sectionRef = useRef(null);

  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [open, setOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(false);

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

      if (data.loggedIn === true && data.user) {
        return true;
      }

      return false;
    } catch (error) {
      console.error("Authentication check failed:", error);
      return false;
    } finally {
      setCheckingAuth(false);
    }
  };

  // Add Review button authentication
  const handleOpenReview = async () => {
    const loggedIn = await checkLogin();

    if (!loggedIn) {
      redirectToLogin(router, "add-review");
      return;
    }

    setOpen(true);
  };

  // Resume Add Review action after successful login
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const resumeAction = params.get("resumeAction");

    if (resumeAction !== "add-review") return;

    // Remove the consumed action from URL
    params.delete("resumeAction");

    const remainingQuery = params.toString();

    const newUrl =
      window.location.pathname +
      (remainingQuery ? `?${remainingQuery}` : "") +
      window.location.hash;

    window.history.replaceState(window.history.state, "", newUrl);

    // Scroll to Review section and automatically open modal
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      setOpen(true);
    });
  }, []);

  // Review submit authentication
  const handleSubmit = async (newReview) => {
    const loggedIn = await checkLogin();

    if (!loggedIn) {
      setOpen(false);
      redirectToLogin(router, "add-review");
      return;
    }

    setReviews((prev) => [...prev, newReview]);
    setOpen(false);

    setTimeout(() => {
      const el = productsRef.current;

      if (el) {
        el.scrollTo({
          left: el.scrollWidth,
          behavior: "smooth",
        });
      }
    }, 100);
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

      {/* Horizontal Reviews */}
      <div className="mt-4 w-full min-w-0 px-3 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        <div
          ref={productsRef}
          className="flex w-full min-w-0 snap-x snap-mandatory flex-nowrap gap-3 overflow-x-auto scroll-smooth pb-2 sm:gap-4 sm:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((r) => (
            <ReviewCard key={r.id} {...r} />
          ))}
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
        />
      )}
    </div>
  );
}
