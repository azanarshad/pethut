
"use client";

import React from "react";
import BoldButton from "./BoldButton";

const Heading = ({
  headingImage,
  headingImageClassName = "w-auto h-auto max-w-full object-contain",
  subtitle,
  leftImage,
  rightImage,
  buttonText,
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
    <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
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
              <p className="text-third text-sm mt-2">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Right Side Controls */}
        <div className="flex items-center gap-3 shrink-0">

          {/* Bold Button */}
          {buttonText && (
            <div onClick={onButtonClick}>
              <BoldButton text={buttonText} />
            </div>
          )}

          {/* Arrow Images */}
          {(leftImage || rightImage) && (
            <div className="flex items-center gap-2 shadow-2xl rounded-full">

              {/* Previous Arrow */}
              {leftImage && (
                <img
                  src={leftImage?.src || leftImage}
                  alt="Previous"
                  onClick={handlePrevious}
                  className="cursor-pointer"
                />
              )}

              {/* Next Arrow */}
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
