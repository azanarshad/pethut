
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

import DogDropdown from "./DogDropdown";
import PetDropdown from "./PetDropdown";

import DropDown from "../assets/Dropdown.png";
import barkwall from "../assets/barkwell.png";
import pc from "../assets/pc.png";
import pethut from "../assets/pethut.png";
import pawsandplay from "../assets/PawsandPlay.png";
import pawsnestbrand from "../assets/PawNest.png";

import PromocodeDropdown from "./PromocodeDropdown";
import HutjournalDropDown from "./HutjournalDropDown";

import weikfield from "../assets/weikfield.png";
import vivaria from "../assets/vivaria.png";
import vetkind from "../assets/vetkind.png";
import hutchandhomes from "../assets/hutchandhomes.png";

export const individualBrands = [
  { name: "PetHut", slug: "pethut", image: pethut, href: "/brands/pethut" },
  {
    name: "Paws & Play",
    slug: "paws-and-play",
    image: pawsandplay,
    href: "/brands/paws-and-play",
  },
  {
    name: "Barkwell",
    slug: "barkwell",
    image: barkwall,
    href: "/brands/barkwell",
  },
  { name: "PC", slug: "pc", image: pc, href: "/brands/pc" },
  {
    name: "PawNest",
    slug: "pawnest",
    image: pawsnestbrand,
    href: "/brands/pawnest",
  },
  {
    name: "Weikfield",
    slug: "weikfield",
    image: weikfield,
    href: "/brands/weikfield",
  },
  {
    name: "Vivaria",
    slug: "vivaria",
    image: vivaria,
    href: "/brands/vivaria",
  },
  {
    name: "Vetkind",
    slug: "vetkind",
    image: vetkind,
    href: "/brands/vetkind",
  },
  {
    name: "Hutch & Homes",
    slug: "hutch-and-homes",
    image: hutchandhomes,
    href: "/brands/hutch-and-homes",
  },
];

export default function Choose({ insideMobileMenu = false }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const containerRef = useRef(null);

  const menuItems = [
    { name: "Dog", href: "/dog", dropdownKey: "dog" },
    { name: "Cat", href: "/cat", dropdownKey: "cat" },
    { name: "Small Pet", href: "/small-pet", dropdownKey: "small-pet" },
    { name: "Bird", href: "/bird", dropdownKey: "bird" },
    { name: "Brands", href: "/brands", dropdownKey: "brands" },
    { name: "Promo Codes", href: "/promo-codes", dropdownKey: "promo" },
    {
      name: "The Hut Journals",
      href: "/hut-journals",
      dropdownKey: "journal",
    },
  ];

  // Original outside-click functionality
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const toggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <div
      ref={containerRef}
      className={
        insideMobileMenu
          ? "relative w-full"
          : "hidden lg:block relative w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24"
      }
    >
      <nav>
        <div
          className={
            insideMobileMenu
              ? "flex flex-col items-stretch gap-1 text-third"
              : "grid grid-cols-2 sm:grid-cols-4 lg:flex lg:items-center lg:justify-between gap-3 lg:gap-6 text-third"
          }
        >
          {menuItems.map((item) => {
            if (item.dropdownKey) {
              const isOpen = activeDropdown === item.dropdownKey;

              return (
                <div key={item.name} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.dropdownKey)}
                    aria-expanded={isOpen}
                    className={`w-full flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 sm:px-2 lg:px-3 lg:py-2 hover:bg-secondary transition cursor-pointer ${
                      insideMobileMenu
                        ? "justify-between text-left"
                        : "justify-center"
                    }`}
                  >
                    <span className="text-sm sm:text-base font-medium">
                      {item.name}
                    </span>

                    {DropDown?.src && (
                      <img
                        src={DropDown.src}
                        alt="Dropdown icon"
                        className={`w-3.5 h-3.5 object-contain transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className={`w-full flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 sm:px-2 lg:px-3 lg:py-2 hover:bg-secondary transition cursor-pointer ${
                    insideMobileMenu
                      ? "justify-start text-left"
                      : "justify-center"
                  }`}
                >
                  <span className="text-sm sm:text-base font-medium">
                    {item.name}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Dog Dropdown */}
      {activeDropdown === "dog" && (
        <div className="mt-2 z-50 w-full">
          <DogDropdown onClose={() => setActiveDropdown(null)} />
        </div>
      )}

      {/* Cat Dropdown */}
      {activeDropdown === "cat" && (
        <div className="mt-2 z-50 w-full">
          <PetDropdown
            pet="Cat"
            onClose={() => setActiveDropdown(null)}
          />
        </div>
      )}

      {/* Small Pet Dropdown */}
      {activeDropdown === "small-pet" && (
        <div className="mt-2 z-50 w-full">
          <PetDropdown
            pet="Small Pet"
            onClose={() => setActiveDropdown(null)}
          />
        </div>
      )}

      {/* Bird Dropdown */}
      {activeDropdown === "bird" && (
        <div className="mt-2 z-50 w-full">
          <PetDropdown
            pet="Bird"
            onClose={() => setActiveDropdown(null)}
          />
        </div>
      )}

      {/* Original Brands Dropdown Panel */}
      {activeDropdown === "brands" && (
        <div
          className={`${
            insideMobileMenu
              ? "relative left-0 top-0"
              : "absolute left-0 top-full"
          } mt-2 z-50 w-full rounded-xl bg-white border border-gray-100 shadow-lg p-5 sm:p-6`}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-third">
              Explore Our Brands
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {individualBrands.map((brand) => (
              <Link
                key={brand.slug}
                href={brand.href}
                onClick={() => setActiveDropdown(null)}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 p-4 hover:bg-secondary hover:border-primary transition"
              >
                <div className="w-full h-16 flex items-center justify-center">
                  <img
                    src={brand.image.src}
                    alt={brand.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <span className="text-sm font-medium text-third text-center">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Original Promo Codes Dropdown Panel */}
      {activeDropdown === "promo" && (
        <div className="mt-2 z-50 w-full">
          <PromocodeDropdown onClose={() => setActiveDropdown(null)} />
        </div>
      )}

      {/* Original Hut Journals Dropdown Panel */}
      {activeDropdown === "journal" && (
        <div className="mt-2 z-50 w-full">
          <HutjournalDropDown onClose={() => setActiveDropdown(null)} />
        </div>
      )}
    </div>
  );
}
