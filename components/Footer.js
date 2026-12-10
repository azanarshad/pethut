import React from "react";
import icons from "../assets/icons.png";
import SidePaws from "../assets/SidePaws.png";
import BoldText from "../assets/BoldText.png";
import Png3 from "../assets/png 3.png";
import ThinText from "../assets/ThinText.png";
import RightSidePic from "../assets/RightSidePic.png";
import BoldButton from "./BoldButton";
import FooterLogo from "../assets/Footerlogo.png";
import Line from "./Line";

const linkColumns = [
  {
    title: "Shop",
    links: ["Dog", "Cat", "Small pet", "Fish", "Reptile", "All Brands", "Deals"],
  },
  {
    title: "Customer care",
    links: [
      "Help centre",
      "Track your order",
      "Delivery and returns",
      "Contact us",
      "My PetHut account",
      "Manage HutPass",
    ],
  },
  {
    title: "Sell on PetHut",
    links: [
      "Become a brand partner",
      "Brand login",
      "How it works",
      "Fees and payouts",
      "Seller support",
    ],
  },
  {
    title: "About",
    links: ["Our story", "The Hut Journal", "Careers", "Press", "Sustainability"],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-primary">
      {/* Email signup card (white top half, primary bottom half) */}
      <div
        className="px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24"
        style={{
          background: "linear-gradient(to bottom, #ffffff 50%, transparent 50%)",
        }}
      >
        <div className="relative flex min-h-[200px] w-full items-stretch justify-between overflow-hidden rounded-2xl bg-fifth shadow-sm sm:min-h-[220px] md:min-h-[240px]">
          {/* Left content */}
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 px-5 py-6 sm:px-8 sm:py-8 md:px-10">
            {/* Bold text + Png3 (paw icon) */}
            <div className="flex items-center gap-1.5">
              <img
                src={BoldText.src}
                alt="First-access, first-orders, first-dibs."
                className="h-auto w-full max-w-[280px] object-contain sm:max-w-[360px] md:max-w-[420px]"
              />
              <img
                src={Png3.src}
                alt=""
                className="h-4 w-auto shrink-0 object-contain sm:h-5"
              />
            </div>

            <img
              src={ThinText.src}
              alt="Join our email list for 10% off your next order, early access to new brands, and seasonal sale alerts. Unsubscribe whenever."
              className="h-auto w-full max-w-[300px] object-contain sm:max-w-[380px] md:max-w-[440px]"
            />

            {/* Email input + button */}
            <div className="mt-1 flex w-full max-w-[420px] items-center rounded-full bg-white p-1">
              <input
                type="email"
                placeholder="your@email.co.uk"
                className="min-w-0 flex-1 bg-transparent px-3 text-xs outline-none placeholder:text-gray-400 sm:text-sm"
              />
              <div className="shrink-0 origin-right scale-90 sm:scale-100">
                <BoldButton text="Send me 10% off" />
              </div>
            </div>
          </div>

          {/* Right dog + cat picture (bada, poori height, bottom-right se chipka) */}
          <div className="relative hidden w-[42%] shrink-0 self-stretch sm:block md:w-[40%] lg:w-[38%]">
            <img
              src={RightSidePic.src}
              alt="Dog and cat"
              className="absolute bottom-0 right-0 h-full w-full object-contain object-right-bottom"
            />
          </div>
        </div>
      </div>

      {/* Footer main */}
      <div className="relative px-4 pb-6 pt-10 text-white sm:px-6 md:px-12 lg:px-20 xl:px-24">
        {/* Bottom-right decorative paws */}
        <img
          src={SidePaws.src}
          alt=""
          className="pointer-events-none absolute bottom-16 right-4 w-16 object-contain sm:w-20 md:right-12 lg:right-20 xl:right-24"
        />

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:justify-between">
          {/* Brand column */}
          <div className="max-w-[260px]">
            <img
              src={FooterLogo.src}
              alt="PetHut"
              className="h-auto w-[130px] object-contain sm:w-[150px]"
            />
            <p className="mt-3 text-[11px] leading-relaxed sm:text-xs">
              Everything your pet needs, all in one place. Trusted brands,
              simple shopping, fast delivery.
            </p>

            <p className="mt-4 text-[11px] font-semibold sm:text-xs">
              Follow us on:
            </p>
            <img
              src={icons.src}
              alt="Social media"
              className="mt-2 h-4 w-auto object-contain"
            />
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 sm:gap-x-10 lg:gap-x-12">
            {linkColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-bold sm:text-base">{col.title}</h4>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[11px] transition-opacity hover:opacity-80 sm:text-xs"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative z-10 mt-10">
          <Line />
        </div>

        {/* Copyright */}
        <p className="relative z-10 mt-4 text-center text-[9px] leading-relaxed sm:text-[10px]">
          © 2026 PetHut Ltd. Registered in England and Wales. VAT No. [to add].
          Terms of Service · Privacy Policy · Cookie Policy · Modern Slavery
          Statement
        </p>
      </div>
    </footer>
  );
}