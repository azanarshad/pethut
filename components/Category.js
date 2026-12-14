
"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import BedsandCrates from "../assets/Beds and Crates.png";
import Deals from "../assets/Deals.png";
import Food from "../assets/Food.png";
import HealthandWellbeing from "../assets/Health and Wellbeing.png";
import PetParent from "../assets/Pet Parent.png";
import CategoryH from "../assets/CategoryH.png";
import arrow from "../assets/arrow.png";
import tickandworm from "../assets/Tick and worm.png";
import Toys from "../assets/Toys.png";

export default function Category() {
  const sliderRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const categories = [
    { name: "Beds and Crates", image: BedsandCrates, href: "/shop/beds-crates" },
    { name: "Deals", image: Deals, href: "/shop/deals" },
    { name: "Food", image: Food, href: "/shop/food" },
    { name: "Health and Wellbeing", image: HealthandWellbeing, href: "/shop/health-pharmacy" },
    { name: "Pet Parent", image: PetParent, href: "/shop" },
    { name: "Toys", image: Toys, href: "/shop/toys" },
    { name: "Tick and Worm", image: tickandworm, href: "/shop/health-pharmacy" },
  ];

  const handleNext = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const nextIndex = (selectedIndex + 1) % categories.length;
    setSelectedIndex(nextIndex);

    if (nextIndex === 0) {
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    const item = slider.children[nextIndex];

    if (item) {
      slider.scrollTo({
        left: item.offsetLeft - slider.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full overflow-hidden">
      <div className="mt-4 px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 p-2">
        <img src={CategoryH.src} alt="" />
      </div>

      <div className="flex items-center mt-2 gap-10 px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
        {/* Category Images Slider */}
        <div
          ref={sliderRef}
          className="flex flex-1 min-w-0 gap-10 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
        >
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="shrink-0 transition-transform hover:scale-105"
            >
              <img
                src={category.image.src}
                alt={category.name}
                className="object-contain"
              />
            </Link>
          ))}
        </div>

        {/* Arrow Button */}
        <button
          onClick={handleNext}
          className="shrink-0 cursor-pointer"
          aria-label="Next category"
        >
          <img src={arrow.src} alt="Next" />
        </button>
      </div>
    </div>
  );
}
