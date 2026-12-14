"use client";

import React from "react";
import Link from "next/link";
import barkwall from "../assets/barkwell.png";
import pc from "../assets/pc.png";
import pethut from "../assets/pethut.png";
import pawsandplay from "../assets/PawsandPlay.png";
import pawsnestbrand from "../assets/PawNest.png";
import giftcard from "../assets/GiftCard.png";

export const dogPopularBrands = [
  { name: "PetHut", slug: "pethut", image: pethut },
  { name: "Paws & Play", slug: "paws-and-play", image: pawsandplay },
  { name: "Barkwell", slug: "barkwell", image: barkwall },
  { name: "PC", slug: "pc", image: pc },
  { name: "PawNest", slug: "pawnest", image: pawsnestbrand },
];

const topColumns = [
  {
    title: "Food",
    href: "/dog/food",
    items: [
      { label: "Dry Food", href: "/dog/food/dry-food" },
      { label: "Wet Food", href: "/dog/food/wet-food" },
      { label: "Fresh Food & Toppers", href: "/dog/food/fresh-food-toppers" },
      { label: "Veterinary Diets", href: "/dog/food/veterinary-diets" },
      { label: "Shop by Health Condition", href: "/dog/food/health-condition" },
      { label: "Puppy Food", href: "/dog/food/puppy-food" },
    ],
  },
  {
    title: "Treats",
    href: "/dog/treats",
    items: [
      { label: "Bones, Bully Sticks & Naturals", href: "/dog/treats/bones-bully-sticks-naturals" },
      { label: "Soft & Chewy Treats", href: "/dog/treats/soft-chewy-treats" },
      { label: "Dental Treats", href: "/dog/treats/dental-treats" },
      { label: "Biscuits & Cookies", href: "/dog/treats/biscuits-cookies" },
      { label: "Long Lasting Chews", href: "/dog/treats/long-lasting-chews" },
      { label: "Jerky Treats", href: "/dog/treats/jerky-treats" },
      { label: "Freeze-Dried & Dehydrated", href: "/dog/treats/freeze-dried-dehydrated" },
      { label: "Lickable Treats", href: "/dog/treats/lickable-treats" },
    ],
  },
  {
    title: "Health & Pharmacy",
    href: "/dog/health-pharmacy",
    items: [
      { label: "Flea & Tick", href: "/dog/health-pharmacy/flea-tick" },
      { label: "Vitamins & Supplements", href: "/dog/health-pharmacy/vitamins-supplements" },
      { label: "Probiotics & Digestive Health", href: "/dog/health-pharmacy/probiotics-digestive-health" },
      { label: "Allergy & Itch Relief", href: "/dog/health-pharmacy/allergy-itch-relief" },
      { label: "Heartworms & Dewormers", href: "/dog/health-pharmacy/heartworms-dewormers" },
      { label: "Pharmacy & Prescriptions", href: "/dog/health-pharmacy/pharmacy-prescriptions" },
      { label: "Anxiety & Calming Care", href: "/dog/health-pharmacy/anxiety-calming-care" },
      { label: "Test Kits", href: "/dog/health-pharmacy/test-kits" },
    ],
  },
  {
    title: "Supplies",
    href: "/dog/supplies",
    items: [
      { label: "Crates, Pens & Gates", href: "/dog/supplies/crates-pens-gates" },
      { label: "Beds", href: "/dog/supplies/beds" },
      { label: "Tech & Smart Home", href: "/dog/supplies/tech-smart-home" },
      { label: "Leashes, Collars & Harnesses", href: "/dog/supplies/leashes-collars-harnesses" },
      { label: "Bowls & Feeders", href: "/dog/supplies/bowls-feeders" },
      { label: "Clothing & Accessories", href: "/dog/supplies/clothing-accessories" },
      { label: "Carriers & Travel", href: "/dog/supplies/carriers-travel" },
      { label: "Training & Behaviour", href: "/dog/supplies/training-behaviour" },
    ],
  },
];

const quickDogLinks = [
  { label: "Dog Deals", href: "/dog/deals" },
  { label: "New Dog Supplies", href: "/dog/new-supplies" },
  { label: "Pet Parent Supplies", href: "/dog/pet-parent-supplies" },
  { label: "Shop all Dog", href: "/dog" },
];

const middleRightColumns = [
  {
    title: "Toys",
    href: "/dog/toys",
    items: [
      { label: "Plush Toys", href: "/dog/toys/plush-toys" },
      { label: "Chew Toys", href: "/dog/toys/chew-toys" },
      { label: "Fetch Toys", href: "/dog/toys/fetch-toys" },
      { label: "Treat Dispensing Toys", href: "/dog/toys/treat-dispensing-toys" },
      { label: "Puzzle Toys", href: "/dog/toys/puzzle-toys" },
      { label: "Rope & Tug Toys", href: "/dog/toys/rope-tug-toys" },
    ],
  },
  {
    title: "Cleaning & Potty",
    href: "/dog/cleaning-potty",
    items: [
      { label: "Pee Pads & Diapers", href: "/dog/cleaning-potty/pee-pads-diapers" },
      { label: "Poop Bags & Scoopers", href: "/dog/cleaning-potty/poop-bags-scoopers" },
      { label: "Cleaners & Stain Removers", href: "/dog/cleaning-potty/cleaners-stain-removers" },
      { label: "Vacuum & Steam Cleaners", href: "/dog/cleaning-potty/vacuum-steam-cleaners" },
    ],
  },
  {
    title: "Grooming",
    href: "/dog/grooming",
    items: [
      { label: "Brushes & Combs", href: "/dog/grooming/brushes-combs" },
      { label: "Shampoos & Conditioners", href: "/dog/grooming/shampoos-conditioners" },
      { label: "Grooming Tools", href: "/dog/grooming/grooming-tools" },
      { label: "Paw & Nail care", href: "/dog/grooming/paw-nail-care" },
      { label: "Ear Care", href: "/dog/grooming/ear-care" },
      { label: "Skin Care", href: "/dog/grooming/skin-care" },
    ],
  },
];

export default function DogDropdown({ onClose }) {
  return (
    <div className="w-full rounded-2xl border border-gray-100 bg-white p-5 sm:p-7 shadow-2xl text-left">
      {/* Top 4 Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {topColumns.map((col) => (
          <div key={col.title}>
            <Link
              href={col.href}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75 pb-2 border-b border-gray-100 w-full"
            >
              <span>{col.title}</span>
              <span className="text-xs font-semibold">›</span>
            </Link>

            <ul className="mt-2.5 space-y-1.5">
              {col.items.map((sub) => (
                <li key={sub.label}>
                  <Link
                    href={sub.href}
                    onClick={onClose}
                    className="text-xs text-third hover:text-black transition block py-0.5"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Middle Row: Quick Dog Links (Left) + Toys, Cleaning & Potty, Grooming (Right 3 Columns) */}
      <div className="mt-7 pt-5 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div className="flex flex-col justify-start space-y-3.5 pt-1">
          {quickDogLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75"
            >
              <span>{link.label}</span>
              <span className="text-xs font-semibold">›</span>
            </Link>
          ))}
        </div>

        {middleRightColumns.map((col) => (
          <div key={col.title}>
            <Link
              href={col.href}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75 pb-2 border-b border-gray-100 w-full"
            >
              <span>{col.title}</span>
              <span className="text-xs font-semibold">›</span>
            </Link>

            <ul className="mt-2.5 space-y-1.5">
              {col.items.map((sub) => (
                <li key={sub.label}>
                  <Link
                    href={sub.href}
                    onClick={onClose}
                    className="text-xs text-third hover:text-black transition block py-0.5"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Row: Gift Cards + Popular Brands */}
      <div className="mt-7 pt-5 border-t border-gray-100 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
        {/* Gift Cards */}
        <div className="lg:col-span-1">
          <Link
            href="/gift-card"
            onClick={onClose}
            className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75 mb-2.5"
          >
            <span>Gift Cards</span>
            <span className="text-xs font-semibold">›</span>
          </Link>

          <Link
            href="/gift-card"
            onClick={onClose}
            className="block w-full max-w-[230px] rounded-xl overflow-hidden border-2 border-[#38bdf8] hover:opacity-95 transition shadow-xs"
          >
            {giftcard?.src && (
              <img
                src={giftcard.src}
                alt="Gift Cards"
                className="w-full h-24 sm:h-28 object-cover block"
              />
            )}
          </Link>
        </div>

        {/* Popular Brands */}
        <div className="lg:col-span-3">
          <Link
            href="/brands"
            onClick={onClose}
            className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75 mb-2.5"
          >
            <span>Popular Brands</span>
            <span className="text-xs font-semibold">›</span>
          </Link>

          <div className="w-full rounded-xl bg-fifth px-4 py-5 sm:px-6 sm:py-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center justify-items-center">
            {dogPopularBrands.map((brand, index) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                onClick={onClose}
                className={`w-full h-14 sm:h-16 flex items-center justify-center px-2 hover:scale-105 transition ${
                  index < dogPopularBrands.length - 1
                    ? "md:border-r md:border-amber-900/10"
                    : ""
                }`}
              >
                {brand.image?.src ? (
                  <img
                    src={brand.image.src}
                    alt={brand.name}
                    className="max-h-10 sm:max-h-12 max-w-[115px] object-contain"
                  />
                ) : (
                  <span className="text-xs font-bold text-black">
                    {brand.name}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}