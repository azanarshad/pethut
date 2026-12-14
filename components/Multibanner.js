
import React from "react";
import LeftPink from "../assets/LeftPink.png";
import RightPink from "../assets/RightPink.png";

const DEFAULT_BANNER_IMAGE = "/brands/multibanner-pets.png";

function Multibanner({
  title,
  subtitle,
  breadcrumb,
  titleImage,
  subtitleImage,
  image = DEFAULT_BANNER_IMAGE,
  children,
  className = "",
}) {
  const rightSrc = typeof image === "string" ? image : image?.src;
  const titleImgSrc =
    typeof titleImage === "string" ? titleImage : titleImage?.src;
  const subImgSrc =
    typeof subtitleImage === "string" ? subtitleImage : subtitleImage?.src;

  return (
    <div
      className={`relative my-4 flex min-h-[104px] w-full flex-col overflow-hidden rounded-xl bg-fifth sm:my-5 sm:min-h-[124px] md:my-6 md:min-h-[144px] lg:my-8 lg:min-h-[164px] lg:flex-row ${className}`}
    >
      {/* Left decorative pattern */}
      <img
        src={LeftPink.src}
        alt=""
        className="pointer-events-none absolute inset-y-0 left-0 z-0 h-full w-auto max-w-[35%] object-contain object-left opacity-80 sm:max-w-[30%] sm:opacity-100"
      />

      {/* Right decorative pattern */}
      <img
        src={RightPink.src}
        alt=""
        className="pointer-events-none absolute inset-y-0 right-0 z-0 h-full w-auto max-w-[35%] object-contain object-right opacity-80 sm:max-w-[30%] sm:opacity-100"
      />

      {/* Content */}
      <div className="relative z-10 flex w-full flex-col items-center gap-2 px-4 py-3 text-center sm:px-8 sm:py-4 md:px-12 lg:flex-row lg:items-stretch lg:justify-between lg:gap-3 lg:px-20 lg:text-left xl:px-24">

        {/* Left: Breadcrumb + Title + Subtitle */}
        <div className="flex min-w-0 flex-col items-center justify-center gap-1 sm:gap-1.5 lg:items-start">

          {breadcrumb && (
            <p className="max-w-full truncate text-[10px] font-medium text-third sm:text-xs md:text-sm">
              {breadcrumb}
            </p>
          )}

          {titleImgSrc ? (
            <img
              src={titleImgSrc}
              alt={title || "Brand banner"}
              className="h-[36px] w-auto max-w-[165px] object-contain sm:h-[48px] sm:max-w-[230px] md:h-[58px] md:max-w-[280px] lg:h-[70px] lg:max-w-[340px]"
            />
          ) : (
            title && (
              <h1 className="text-lg font-bold leading-tight text-primary sm:text-2xl md:text-3xl lg:text-4xl">
                {title}
              </h1>
            )
          )}

          {subImgSrc ? (
            <img
              src={subImgSrc}
              alt=""
              className="mt-0.5 h-auto w-[140px] object-contain sm:w-[210px] md:w-[260px] lg:w-[320px]"
            />
          ) : (
            subtitle && (
              <p className="max-w-[210px] text-[10px] leading-snug text-third sm:max-w-md sm:text-xs md:text-sm">
                {subtitle}
              </p>
            )
          )}

          {children && (
            <div className="mt-1 sm:mt-1.5">{children}</div>
          )}
        </div>

        {/* Right image: mobile par neeche center, desktop par right */}
        {rightSrc && (
          <div className="relative z-10 -mb-3 flex w-full shrink-0 items-end justify-center sm:-mb-4 lg:mb-0 lg:w-auto lg:justify-end lg:self-end">
            <img
              src={rightSrc}
              alt=""
              className="h-[90px] w-auto max-w-[85%] select-none object-contain object-bottom sm:h-[110px] sm:max-w-[220px] md:h-[120px] md:max-w-none lg:h-[144px]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Multibanner;
