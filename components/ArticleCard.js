"use client";
import React from "react";
import Link from "next/link";

export default function ArticleCard({
  image,
  badge = "Puppy care",
  title,
  description,
  actionText = "Read more",
  actionHref = "/hut-journals",
  onActionClick,
  className = "",
}) {
  return (
    <div
      className={`w-full h-full min-h-[390px] sm:min-h-[410px] rounded-2xl overflow-hidden bg-fifth flex flex-col ${className}`}
    >
      {/* Top Image + Badge */}
      <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-gray-200 shrink-0">
        <img
          src={image?.src ?? image}
          alt={title || badge}
          className="w-full h-full object-cover"
        />

        {badge && (
          <span className="absolute top-3 left-3 bg-black/45 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
      </div>

      {/* Bottom Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-[15px] sm:text-base font-bold text-black leading-snug">
            {title}
          </h3>

          <p className="mt-2 text-xs text-third leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-4 pt-1">
          {onActionClick ? (
            <button
              type="button"
              onClick={onActionClick}
              className="text-xs sm:text-[13px] font-semibold text-primary underline underline-offset-4 hover:opacity-80 transition cursor-pointer"
            >
              {actionText}
            </button>
          ) : (
            <Link
              href={actionHref}
              className="inline-block text-xs sm:text-[13px] font-semibold text-primary underline underline-offset-4 hover:opacity-80 transition"
            >
              {actionText}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}