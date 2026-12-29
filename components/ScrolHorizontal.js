
"use client";

import { useState, useRef } from "react";
import React from "react";
import Link from "next/link";

import arrow from "../assets/arrow.png";
import Bird from "../assets/Bird.png";
import Cat from "../assets/Cat.png";
import Cow from "../assets/Cow.png";
import Dog from "../assets/Dog.png";
import Fish from "../assets/Fish.png";
import Hen from "../assets/Hen.png";
import Parent from "../assets/Parent.png";
import Rabbit from "../assets/Rabbit.png";
import reptile from "../assets/reptile.png";
import WildBird from "../assets/WildBird.png";
import WildRabbit from "../assets/WildRabbit.png";
import Horse from "../assets/Horse.png";

import Group89 from "../assets/Group 89.png";
import Alone from "../assets/Alone.png";
import Pal from "../assets/Pal.png";
import Paw1 from "../assets/Paw1.png";
import Paw2 from "../assets/Paw2.png";
import membership from "../assets/membership.png";

import BoldButton from "./BoldButton";

export default function ScrolHorizontal() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sliderRef = useRef(null);

  const animals = [
    { name: "Dog", image: Dog, href: "/dog" },
    { name: "Cat", image: Cat, href: "/cat" },
    { name: "Parent", image: Parent, href: "/shop" },
    { name: "Horse", image: Horse, href: "/shop/horse" },
    { name: "Wild Bird", image: WildBird, href: "/bird" },
    { name: "Wild Rabbit", image: WildRabbit, href: "/small-pet" },
    { name: "Hen", image: Hen, href: "/bird" },
    { name: "Cow", image: Cow, href: "/shop" },
    { name: "Fish", image: Fish, href: "/shop/fish" },
    { name: "Reptile", image: reptile, href: "/shop/reptile" },
    { name: "Rabbit", image: Rabbit, href: "/small-pet" },
    { name: "Bird", image: Bird, href: "/bird" },
  ];

  const handleNext = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const nextIndex = (selectedIndex + 1) % animals.length;

    setSelectedIndex(nextIndex);

    const item = slider.children[nextIndex];

    if (item) {
      slider.scrollTo({
        left: item.offsetLeft - slider.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      <div className="w-full overflow-hidden">

        {/* Top Heading Image */}
        <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
          <img
            src={Group89.src}
            alt=""
            className="w-full max-w-[300px] object-contain"
          />
        </div>

        {/* Animals Slider */}
        <div className="flex items-center gap-3 mt-4 px-4 sm:px-10 md:px-12 lg:px-20 xl:px-24">

          <div
            ref={sliderRef}
            className="
              flex flex-1 min-w-0
              gap-0
              overflow-x-auto
              scroll-smooth
              snap-x snap-mandatory
              [&::-webkit-scrollbar]:hidden
              [scrollbar-width:none]
              md:gap-4
            "
          >
            {animals.map((animal) => (
              <Link
                key={animal.name}
                href={animal.href}
                className="
                  flex flex-col items-center
                  shrink-0
                  w-full
                  snap-center
                  transition-transform
                  md:w-auto
                  md:hover:scale-105
                "
              >
                <img
                  src={animal.image.src}
                  alt={animal.name}
                  className="
                    object-contain
                    w-full
                    max-w-[220px]
                    h-auto
                    md:w-auto
                    md:max-w-none
                  "
                />
              </Link>
            ))}
          </div>

          {/* Arrow Button */}
          <button
            onClick={handleNext}
            className="shrink-0 cursor-pointer"
            aria-label="Next animal"
          >
            <img
              src={arrow.src}
              alt="Next"
            />
          </button>

        </div>
      </div>

      {/* Membership Section */}
      <div className="relative mt-6 mx-10 sm:mx-10 md:mx-12 lg:mx-20 xl:mx-24 overflow-hidden rounded-2xl bg-fifth px-4 py-6 sm:px-8 md:mt-10 md:py-8">

        {/* Paw 1 */}
        <img
          className="pointer-events-none absolute left-[3%] top-[10%] w-5 -rotate-12 opacity-50 sm:w-6 md:w-8"
          src={Paw1.src}
          alt=""
        />

        {/* Paw 2 */}
        <img
          className="pointer-events-none absolute right-[3%] bottom-[12%] w-5 rotate-12 opacity-50 sm:w-6 md:right-[4%] md:bottom-[18%] md:w-8"
          src={Paw2.src}
          alt=""
        />

        <div className="relative z-10 flex flex-col items-center gap-4 md:flex-row md:justify-between md:gap-6">

          {/* Left Image */}
          <div className="order-2 flex w-full items-end justify-center md:order-1 md:w-1/4 md:justify-start">
            <img
              className="h-28 w-auto object-contain sm:h-32 md:h-40 lg:h-44"
              src={Pal.src}
              alt="Pets"
            />
          </div>

          {/* Center Text */}
          <div className="order-1 flex flex-1 flex-col items-center text-center md:order-2">

            <img
              className="mb-2 h-5 w-auto sm:h-6"
              src={membership.src}
              alt="Membership"
            />

            <h1 className="text-xl font-bold text-primary sm:text-2xl lg:text-3xl">
              Subscribe &amp; stay stocked
            </h1>

            <span className="mt-1 max-w-md text-xs text-third sm:text-sm">
              Pick, set your schedule, relax, skip or cancel anytime.
            </span>

            <div className="mt-4">
              <Link href="/hutpass">
                <BoldButton text="Get a HutPass" />
              </Link>
            </div>

          </div>

          {/* Right Image */}
          <div className="order-3 flex w-full items-center justify-center md:w-1/4 md:justify-end">
            <img
              className="h-28 w-auto object-contain sm:h-32 md:h-40 lg:h-44"
              src={Alone.src}
              alt="Cat"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
