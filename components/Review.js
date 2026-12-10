
"use client";

import React, { useEffect, useRef, useState } from "react";
import Heading from "./Heading";
import Line from "./Line";
import review from "../assets/Reviews.png";
import leftarrow from "../assets/leftarrow.png";
import rightarrow from "../assets/rightarrow.png";
import reviewpic from "../assets/reviewpic.png";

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
    className="h-6 w-8 fill-primary sm:h-7 sm:w-9"
    aria-hidden="true"
  >
    <path d="M0 36V20C0 9 6 2 18 0l2 5C14 7 11 11 11 16h9v20H0zm26 0V20C26 9 32 2 44 0l2 5c-6 2-9 6-9 11h9v20H26z" />
  </svg>
);

/* ---------- Single review card ---------- */
function ReviewCard({ name, role, text, photo, rating = 5 }) {
  return (
    <div className="flex w-[300px] shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:w-[380px] md:w-[430px]">
      <div className="flex w-[34%] shrink-0 flex-col items-center justify-center px-2 py-4 text-center">
        <img
          src={photo || toSrc(reviewpic)}
          alt={name}
          className="h-12 w-12 rounded-full bg-primary object-cover sm:h-14 sm:w-14 md:h-[60px] md:w-[60px]"
        />

        <p className="mt-2 text-[11px] font-bold leading-tight text-primary sm:text-xs md:text-sm">
          {name}
        </p>

        <p className="mt-0.5 text-[9px] leading-tight text-third sm:text-[10px] md:text-[11px]">
          {role}
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col bg-fifth px-3 py-3 sm:px-4 sm:py-4">
        <QuoteIcon />

        <p className="mt-2 break-words text-[10px] leading-relaxed text-third sm:text-[11px] md:text-xs">
          {text}
        </p>

        {/* Divider */}
        <div className="my-3 w-full border-t border-gray-300" />

        {/* Review Rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              viewBox="0 0 20 20"
              className={`h-4 w-4 ${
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

  // Escape se band + background scroll lock
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();

    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0];

    if (!f) return;

    if (!["image/jpeg", "image/png"].includes(f.type)) {
      setErrors((er) => ({
        ...er,
        file: "Only JPG or PNG allowed",
      }));
      return;
    }

    if (f.size > MAX_SIZE) {
      setErrors((er) => ({
        ...er,
        file: "Max file size is 3MB",
      }));
      return;
    }

    setErrors((er) => ({ ...er, file: undefined }));
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const er = {};

    if (!form.name.trim()) er.name = "Name is required";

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
    `mt-1 w-full min-w-0 rounded-lg border bg-white px-3 py-1.5 text-xs text-black outline-none transition-colors placeholder:text-gray-400 focus:border-primary ${
      hasErr ? "border-red-400" : "border-gray-200"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        noValidate
        className="w-full max-w-[380px] rounded-2xl bg-white p-4 shadow-xl sm:p-5"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-black sm:text-base">
            Add a Review
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-7 w-7 items-center justify-center rounded-full text-black transition-colors hover:bg-fifth hover:text-black"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Full width divider */}
        <div className="mt-3 -mx-4 w-[calc(100%+2rem)] sm:-mx-5 sm:w-[calc(100%+2.5rem)]">
          <Line />
        </div>

        {/* Product + rating */}
        <div className="mt-3 flex min-w-0 items-start gap-3">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-fifth">
            {productImage && (
              <img
                src={toSrc(productImage)}
                alt=""
                className="h-full w-full object-contain"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="break-words text-[11px] leading-snug text-third">
              <span className="font-bold text-black">{productBrand}</span>{" "}
              {productName}
            </p>

            <StarRating value={rating} onChange={setRating} />
          </div>
        </div>

        {/* Name */}
        <label className="mt-3 block text-[11px] font-semibold text-black">
          Your Name <span className="text-red-500">*</span>
          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="Enter your name"
            className={inputCls(errors.name)}
          />
          {errors.name && (
            <span className="mt-0.5 block text-[10px] font-normal text-red-500">
              {errors.name}
            </span>
          )}
        </label>

        {/* Email */}
        <label className="mt-3 block text-[11px] font-semibold text-black">
          Email <span className="text-red-500">*</span>
          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="Enter your email"
            className={inputCls(errors.email)}
          />
          {errors.email && (
            <span className="mt-0.5 block text-[10px] font-normal text-red-500">
              {errors.email}
            </span>
          )}
        </label>

        {/* Message */}
        <label className="mt-3 block text-[11px] font-semibold text-black">
          Tell us more <span className="text-red-500">*</span>
          <textarea
            rows={3}
            value={form.message}
            onChange={set("message")}
            placeholder="Enter your question"
            className={`${inputCls(errors.message)} resize-none break-words`}
          />
          {errors.message && (
            <span className="mt-0.5 block text-[10px] font-normal text-red-500">
              {errors.message}
            </span>
          )}
        </label>

        {/* Upload */}
        <p className="mt-3 text-[11px] font-semibold text-black">
          Upload Photo
        </p>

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
          className="mt-1 flex h-16 w-full flex-col items-center justify-center gap-1.5 overflow-hidden rounded-lg border border-dashed border-primary bg-fifth text-[10px] text-third transition-colors hover:bg-orange-50"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="h-full w-full object-contain"
            />
          ) : (
            <>
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 fill-none stroke-primary"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="9" cy="9" r="1.5" />
                <path d="M21 15l-5-5-8 8" />
              </svg>
              JPG or PNG · Max 3MB
            </>
          )}
        </button>

        {file && !errors.file && (
          <p className="mt-1 truncate text-[10px] text-third">{file.name}</p>
        )}

        {errors.file && (
          <p className="mt-1 text-[10px] text-red-500">{errors.file}</p>
        )}

        {/* Actions */}
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-gray-100 py-2.5 text-xs font-semibold text-third transition-colors hover:bg-gray-200"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 rounded-full bg-primary py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Submit Review
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------- Main section ---------- */
export default function Review({
  productImage = null,
  productBrand = "PetHUt Made",
  productName = "Complete Chicken & Rice Adult Dry Cat Food, 12kg",
}) {
  const productsRef = useRef(null);
  const sectionRef = useRef(null);
  const autoShown = useRef(false);

  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [open, setOpen] = useState(false);

  // Section mein aane par popup sirf ek baar automatically open hoga
  useEffect(() => {
    const el = sectionRef.current;

    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !autoShown.current) {
          autoShown.current = true;
          setOpen(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    obs.observe(el);

    return () => obs.disconnect();
  }, []);

  // Review submit
  const handleSubmit = (newReview) => {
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
    <div ref={sectionRef}>
      {/* Heading */}
      <Heading
        headingImage={review}
        buttonText={"+ Add a Review"}
        onButtonClick={() => setOpen(true)}
        leftImage={leftarrow}
        rightImage={rightarrow}
        scrollRef={productsRef}
      />

      {/* Horizontal reviews */}
      <div className="mt-4 w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        <div
          ref={productsRef}
          className="flex w-full min-w-0 flex-nowrap gap-3 overflow-x-auto scroll-smooth pb-2 sm:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((r) => (
            <ReviewCard key={r.id} {...r} />
          ))}
        </div>
      </div>

      {/* Review popup */}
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
