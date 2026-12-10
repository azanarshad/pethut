import React from "react";
import LeftPink from "../assets/LeftPink.png";
import RightPink from "../assets/RightPink.png";
import Multibannerimg from "../assets/MultibannerImg.png";

function Multibanner({
  title,              // text (primary, bold)
  subtitle,           // text ya JSX (third), maslan breadcrumb
  titleImage,         // title ki jagah image (BoldText jesi)
  subtitleImage,      // subtitle ki jagah image (ThinText jesi)
  image = Multibannerimg, // right side picture
  children,           // text ke neeche kuch bhi (maslan BoldButton)
  className = "",
}) {
  const rightSrc = typeof image === "string" ? image : image?.src;
  const titleImgSrc = typeof titleImage === "string" ? titleImage : titleImage?.src;
  const subImgSrc = typeof subtitleImage === "string" ? subtitleImage : subtitleImage?.src;

  return (
    <div
      className={`my-4 flex h-[80px] w-full items-stretch overflow-hidden rounded-xl bg-fifth sm:my-5 sm:h-[95px] md:my-6 md:h-[115px] lg:my-8 lg:h-[135px] ${className}`}
    >
      {/* 1) Left pattern: left edge pe */}
      <img
        src={LeftPink.src}
        alt=""
        className="pointer-events-none relative z-0 h-full w-auto shrink-0 object-contain object-left"
      />

      {/* 2) Content area: patterns par overlap (negative margin) */}
      <div className="relative z-10 -mx-4 flex min-w-0 flex-1 items-stretch justify-between sm:-mx-6 md:-mx-9 lg:-mx-14">

        {/* Text */}
        <div className="flex min-w-0 flex-col justify-center">
          {titleImgSrc ? (
            <img
              src={titleImgSrc}
              alt={title || ""}
              className="h-auto w-[110px] object-contain sm:w-[160px] md:w-[210px] lg:w-[270px]"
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
              className="mt-1 h-auto w-[130px] object-contain sm:w-[200px] md:w-[260px] lg:w-[320px]"
            />
          ) : (
            subtitle && (
              <p className="mt-1 text-[8px] leading-tight text-third sm:text-[10px] md:text-xs lg:mt-1.5 lg:text-sm">
                {subtitle}
              </p>
            )
          )}

          {children && <div className="mt-1.5 sm:mt-2">{children}</div>}
        </div>

        {/* Picture: neeche se touch, RightPink par overlap */}
        {rightSrc && (
          <div className="flex shrink-0 items-end self-stretch">
            <img
              src={rightSrc}
              alt=""
              className="h-[92%] w-auto object-contain object-bottom"
            />
          </div>
        )}
      </div>

      {/* 3) Right pattern: right edge pe */}
      <img
        src={RightPink.src}
        alt=""
        className="pointer-events-none relative z-0 h-full w-auto shrink-0 object-contain object-right"
      />
    </div>
  );
}

export default Multibanner;