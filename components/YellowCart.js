"use client";

import React from "react";
import Link from "next/link";

function YellowCart({
  title,
  description,
  image,
  logo,
  buttonText,
  href = "/shop",
  onButtonClick,
}) {
  const buttonContent = (
    <>
      {buttonText}
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 fill-none stroke-current"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </>
  );

  return (
    <div className="flex h-full min-h-[330px] w-full max-w-[220px] flex-col rounded-2xl bg-primary p-2.5 text-white">
      {/* Cat image */}
      {image && (
        <div className="h-[140px] shrink-0 overflow-hidden rounded-xl">
          <img
            className="h-full w-full object-cover"
            src={image.src}
            alt={title || ""}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col px-1.5 pt-4">
        {/* Logo + heading */}
        {(logo || title) && (
          <div className="flex items-center gap-1.5">
            {logo && <img className="h-4 w-auto" src={logo.src} alt="" />}

            {title && (
              <h2 className="text-[18px] font-bold leading-none">{title}</h2>
            )}
          </div>
        )}

        {/* Description */}
        {description && (
          <p className="mt-3 text-[11px] leading-[17px]">{description}</p>
        )}

        {/* Shop All link */}
        {buttonText &&
          (onButtonClick ? (
            <button
              type="button"
              onClick={onButtonClick}
              className="mt-4 flex items-center gap-1.5 self-start text-[12px] font-semibold transition-transform hover:translate-x-1 cursor-pointer"
            >
              {buttonContent}
            </button>
          ) : (
            <Link
              href={href}
              className="mt-4 flex items-center gap-1.5 self-start text-[12px] font-semibold transition-transform hover:translate-x-1"
            >
              {buttonContent}
            </Link>
          ))}
      </div>
    </div>
  );
}

export default YellowCart;
