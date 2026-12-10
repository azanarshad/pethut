"use client";
import React from "react";

export default function FeatureBadgeCard({
  icon,
  description = "Curated, not endless. We don't list everything, only what's worth it. Every brand on PetHut is reviewed before going live, so you're never sorting through knock-offs or fakes.",
  onClick,
  className = "",
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onClick) {
          e.preventDefault();
          onClick(e);
        }
      }}
      className={`w-full max-w-[300px] mx-auto px-3 sm:px-4 flex flex-col items-center text-center cursor-pointer group select-none focus:outline-none ${className}`}
    >
      {/* 90x90 Concentric Soft Badge */}
      <div className="w-[90px] h-[90px] rounded-full bg-primary/5 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
          {icon ? (
            typeof icon === "string" || icon?.src ? (
              <img
                src={icon?.src ?? icon}
                alt="Feature icon"
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
              />
            ) : (
              icon
            )
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 sm:w-6 sm:h-6 text-primary"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l7 3v6c0 5-3.5 8.5-7 9.5-3.5-1-7-4.5-7-9.5V6l7-3z" />
              <path d="M12 3v18" className="opacity-40" />
            </svg>
          )}
        </div>
      </div>

      {/* Centered Description Text */}
      <p className="mt-4 text-xs sm:text-[13px] text-third leading-[1.6] group-hover:text-fourth transition-colors">
        {description}
      </p>
    </div>
  );
}