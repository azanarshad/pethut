
"use client";

import React from "react";
import Link from "next/link";
import BoldButton from "./BoldButton";

const Heading = ({
  headingImage,
  headingImageClassName = "w-auto h-auto max-w-full object-contain",
  subtitle,
  leftImage,
  rightImage,
  buttonText,
  buttonHref,
  onButtonClick,
  scrollRef,
}) => {
  // Right arrow: aagay scroll
  const handleNext = () => {
    if (scrollRef?.current) {
      scrollRef.current.scrollBy({
        left: 250,
        behavior: "smooth",
      });
    }
  };

  // Left arrow: peechay scroll
  const handlePrevious = () => {
    if (scrollRef?.current) {
      scrollRef.current.scrollBy({
        left: -250,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="my-6 w-full md:my-8">
      <div className="flex items-center justify-between gap-4">
        {/* Heading */}
        {(headingImage || subtitle) && (
          <div className="min-w-0">
            {headingImage && (
              <img
                src={headingImage?.src || headingImage}
                alt="Heading"
                className={headingImageClassName}
              />
            )}

            {subtitle && (
              <p className="mt-2 text-sm text-third">{subtitle}</p>
            )}
          </div>
        )}

        {/* Right Side Controls */}
        <div className="flex shrink-0 items-center gap-3">
          {/* Bold Button */}
          {buttonText &&
            (buttonHref ? (
              <Link href={buttonHref}>
                <BoldButton text={buttonText} />
              </Link>
            ) : (
              <div onClick={onButtonClick}>
                <BoldButton text={buttonText} />
              </div>
            ))}

          {/* Arrow Images */}
          {(leftImage || rightImage) && (
            <div className="flex items-center gap-2 rounded-full shadow-2xl">
              {leftImage && (
                <img
                  src={leftImage?.src || leftImage}
                  alt="Previous"
                  onClick={handlePrevious}
                  className="cursor-pointer"
                />
              )}

              {rightImage && (
                <img
                  src={rightImage?.src || rightImage}
                  alt="Next"
                  onClick={handleNext}
                  className="cursor-pointer"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Heading;
