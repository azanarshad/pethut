
"use client";

import React from "react";
import Link from "next/link";
import giftcard from "../assets/GiftCard.png";
import { dogPopularBrands } from "./DogDropdown";

const categoryData = [
  {
    title: "Food",
    items: [
      "Dry Food",
      "Wet Food",
      "Fresh Food & Toppers",
      "Veterinary Diets",
      "Shop by Health Condition",
      "Puppy Food",
    ],
    slugs: [
      "dry-food",
      "wet-food",
      "fresh-food-toppers",
      "veterinary-diets",
      "health-condition",
      "puppy-food",
    ],
  },
  {
    title: "Treats",
    items: [
      "Bones, Bully Sticks & Naturals",
      "Soft & Chewy Treats",
      "Dental Treats",
      "Biscuits & Cookies",
      "Long Lasting Chews",
      "Jerky Treats",
      "Freeze-Dried & Dehydrated",
      "Lickable Treats",
    ],
    slugs: [
      "bones-bully-sticks-naturals",
      "soft-chewy-treats",
      "dental-treats",
      "biscuits-cookies",
      "long-lasting-chews",
      "jerky-treats",
      "freeze-dried-dehydrated",
      "lickable-treats",
    ],
  },
  {
    title: "Health & Pharmacy",
    items: [
      "Flea & Tick",
      "Vitamins & Supplements",
      "Probiotics & Digestive Health",
      "Allergy & Itch Relief",
      "Heartworms & Dewormers",
      "Pharmacy & Prescriptions",
      "Anxiety & Calming Care",
      "Test Kits",
    ],
    slugs: [
      "flea-tick",
      "vitamins-supplements",
      "probiotics-digestive-health",
      "allergy-itch-relief",
      "heartworms-dewormers",
      "pharmacy-prescriptions",
      "anxiety-calming-care",
      "test-kits",
    ],
  },
  {
    title: "Supplies",
    items: [
      "Crates, Pens & Gates",
      "Beds",
      "Tech & Smart Home",
      "Leashes, Collars & Harnesses",
      "Bowls & Feeders",
      "Clothing & Accessories",
      "Carriers & Travel",
      "Training & Behaviour",
    ],
    slugs: [
      "crates-pens-gates",
      "beds",
      "tech-smart-home",
      "leashes-collars-harnesses",
      "bowls-feeders",
      "clothing-accessories",
      "carriers-travel",
      "training-behaviour",
    ],
  },
];

const middleCategoryData = [
  {
    title: "Toys",
    items: [
      "Plush Toys",
      "Chew Toys",
      "Fetch Toys",
      "Treat Dispensing Toys",
      "Puzzle Toys",
      "Rope & Tug Toys",
    ],
    slugs: [
      "plush-toys",
      "chew-toys",
      "fetch-toys",
      "treat-dispensing-toys",
      "puzzle-toys",
      "rope-tug-toys",
    ],
  },
  {
    title: "Cleaning & Potty",
    items: [
      "Pee Pads & Diapers",
      "Poop Bags & Scoopers",
      "Cleaners & Stain Removers",
      "Vacuum & Steam Cleaners",
    ],
    slugs: [
      "pee-pads-diapers",
      "poop-bags-scoopers",
      "cleaners-stain-removers",
      "vacuum-steam-cleaners",
    ],
  },
  {
    title: "Grooming",
    items: [
      "Brushes & Combs",
      "Shampoos & Conditioners",
      "Grooming Tools",
      "Paw & Nail care",
      "Ear Care",
      "Skin Care",
    ],
    slugs: [
      "brushes-combs",
      "shampoos-conditioners",
      "grooming-tools",
      "paw-nail-care",
      "ear-care",
      "skin-care",
    ],
  },
];

export default function PetDropdown({ pet, onClose }) {
  const petSlug = pet.toLowerCase().replace(/\s+/g, "-");
  const petName = pet;

  const makeHref = (category, subcategory) => {
    return subcategory
      ? `/${petSlug}/${category}/${subcategory}`
      : `/${petSlug}/${category}`;
  };

  const quickLinks = [
    { label: `${petName} Deals`, href: `/${petSlug}/deals` },
    { label: `New ${petName} Supplies`, href: `/${petSlug}/new-supplies` },
    {
      label: "Pet Parent Supplies",
      href: `/${petSlug}/pet-parent-supplies`,
    },
    { label: `Shop all ${petName}`, href: `/${petSlug}` },
  ];

  return (
    <div className="w-full rounded-2xl border border-gray-100 bg-white p-5 sm:p-7 shadow-2xl text-left">
      {/* Top 4 Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {categoryData.map((col) => {
          const categorySlug = col.title
            .toLowerCase()
            .replace(/ & /g, "-")
            .replace(/\s+/g, "-");

          return (
            <div key={col.title}>
              <Link
                href={makeHref(categorySlug)}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75 pb-2 border-b border-gray-100 w-full"
              >
                <span>{col.title}</span>
                <span className="text-xs font-semibold">›</span>
              </Link>

              <ul className="mt-2.5 space-y-1.5">
                {col.items.map((item, index) => (
                  <li key={item}>
                    <Link
                      href={makeHref(categorySlug, col.slugs[index])}
                      onClick={onClose}
                      className="text-xs text-third hover:text-black transition block py-0.5"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Middle Row */}
      <div className="mt-7 pt-5 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div className="flex flex-col justify-start space-y-3.5 pt-1">
          {quickLinks.map((link) => (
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

        {middleCategoryData.map((col) => {
          const categorySlug = col.title
            .toLowerCase()
            .replace(/ & /g, "-")
            .replace(/\s+/g, "-");

          return (
            <div key={col.title}>
              <Link
                href={makeHref(categorySlug)}
                onClick={onClose}
                className="inline-flex items-center gap-1 text-sm font-bold text-black hover:opacity-75 pb-2 border-b border-gray-100 w-full"
              >
                <span>{col.title}</span>
                <span className="text-xs font-semibold">›</span>
              </Link>

              <ul className="mt-2.5 space-y-1.5">
                {col.items.map((item, index) => (
                  <li key={item}>
                    <Link
                      href={makeHref(categorySlug, col.slugs[index])}
                      onClick={onClose}
                      className="text-xs text-third hover:text-black transition block py-0.5"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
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
