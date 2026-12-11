
import React from "react";
import LogoPaw from "../assets/LogoPaw.png";
import Truck from "../assets/Truck.png";
import vector from "../assets/Vector (5).png";
import Line from "./Line";
import instagram from "../assets/instagram.png";
import facebook from "../assets/faceboot.png";
import tiktok from "../assets/tiktok.png";

const badges = [
  "100% Natural Ingredients",
  "Vet Reviewed",
  "UK Based",
];

const socialIcons = {
  instagram,
  facebook,
  tiktok,
};

export default function BrandText({ brand }) {
  if (!brand) return null;

  const socialLinks = brand.socialLinks || [];

  return (
    <section className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      {/* Top Story Block */}
      <div className="max-w-[980px]">
        <div className="relative inline-block">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#52606d] leading-snug pr-6">
            {brand.heading || `Born from love of ${brand.name}`}
          </h2>

          {LogoPaw?.src && (
            <img
              src={LogoPaw.src}
              alt={`${brand.name} logo`}
              className="w-5 h-5 sm:w-6 sm:h-6 object-contain absolute -top-1 right-0 select-none pointer-events-none"
            />
          )}
        </div>

        <p className="mt-3 text-xs sm:text-[13.5px] leading-[1.7] text-[#7b8794] font-normal whitespace-pre-line">
          {brand.description}
        </p>

        {/* Feature Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-2.5">
          {(brand.badges || badges).map((label) => (
            <span
              key={label}
              className="inline-flex items-center px-3 py-1 rounded-full bg-[#fff5eb] text-[#f5923b] text-[10px] sm:text-[11px] font-medium"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="my-7 sm:my-8">
        <Line />
      </div>

      {/* Policies Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

        {/* Shipping Policy */}
        <div>
          <h3 className="text-base sm:text-[18px] font-bold text-[#52606d] mb-2.5">
            Shipping Policy
          </h3>

          <div className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-[1.65] text-[#7b8794]">
            {Truck?.src && (
              <img
                src={Truck.src}
                alt="Shipping truck"
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain shrink-0 mt-1"
              />
            )}

            <p className="m-0">
              {brand.shippingPolicy ||
                "We dispatch all orders within 1 business day. Standard delivery takes 2–3 working days. Next-day delivery is available for orders placed before 2pm Monday–Friday. We ship across the UK."}
            </p>
          </div>
        </div>

        {/* Returns Policy */}
        <div>
          <h3 className="text-base sm:text-[18px] font-bold text-[#52606d] mb-2.5">
            Returns &amp; Refunds Policy
          </h3>

          <div className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-[1.65] text-[#7b8794]">
            {vector?.src && (
              <img
                src={vector.src}
                alt="Returns policy icon"
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain shrink-0 mt-1"
              />
            )}

            <p className="m-0">
              {brand.returnsPolicy ||
                "We want you and your pet to be completely happy. If you're not satisfied with your purchase, contact us within 30 days. Unopened products can be returned for a full refund. For damaged or faulty items, we'll arrange a free collection and replacement."}
            </p>
          </div>
        </div>
      </div>

      {/* Social Links */}
      {socialLinks.length > 0 && (
        <div className="mt-8 sm:mt-10 w-full rounded-2xl bg-[#fff3e4] px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

          <h3 className="text-base sm:text-[18px] font-bold text-[#52606d]">
            Social Links
          </h3>

          <div className="flex items-center gap-3">
            {socialLinks.map((item) => {
              const icon = socialIcons[item.name?.toLowerCase()];

              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${brand.name} on ${item.name}`}
                  title={`${brand.name} on ${item.name}`}
                  className="inline-block hover:opacity-85 active:scale-95 transition"
                >
                  {icon?.src && (
                    <img
                      src={icon.src}
                      alt={item.name}
                      className="w-9 h-9 sm:w-10 sm:h-10 object-contain block"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
