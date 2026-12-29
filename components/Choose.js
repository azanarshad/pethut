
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
      href: "/blog-page",
      dropdownKey: "journal",
    },
  ];

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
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

  // Render dropdown content
  const renderDropdown = (key) => {
    switch (key) {
      case "dog":
        return (
          <DogDropdown onClose={() => setActiveDropdown(null)} />
        );

      case "cat":
        return (
          <PetDropdown
            pet="Cat"
            onClose={() => setActiveDropdown(null)}
          />
        );

      case "small-pet":
        return (
          <PetDropdown
            pet="Small Pet"
            onClose={() => setActiveDropdown(null)}
          />
        );

      case "bird":
        return (
          <PetDropdown
            pet="Bird"
            onClose={() => setActiveDropdown(null)}
          />
        );

      case "brands":
        return (
          <div className="w-full rounded-xl border border-gray-100 bg-white p-4 shadow-lg sm:p-6">
            <h2 className="mb-5 text-lg font-semibold text-third">
              Explore Our Brands
            </h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {individualBrands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={brand.href}
                  onClick={() => setActiveDropdown(null)}
                  className="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-primary hover:bg-secondary"
                >
                  <div className="flex h-16 w-full items-center justify-center">
                    <img
                      src={brand.image.src}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <span className="text-center text-sm font-medium text-third">
                    {brand.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        );

      case "promo":
        return (
          <PromocodeDropdown
            onClose={() => setActiveDropdown(null)}
          />
        );

      case "journal":
        return (
          <HutjournalDropDown
            onClose={() => setActiveDropdown(null)}
          />
        );

      default:
        return null;
    }
  };

  // Mobile: show only the selected menu item when dropdown is open.
  const visibleMenuItems =
    insideMobileMenu && activeDropdown
      ? menuItems.filter(
          (item) => item.dropdownKey === activeDropdown
        )
      : menuItems;

  return (
    <div
      ref={containerRef}
      className={
        insideMobileMenu
          ? "relative w-full"
          : "relative hidden w-full px-10 sm:px-10 md:px-12 lg:block lg:px-20 xl:px-24"
      }
    >
      <nav>
        <div
          className={
            insideMobileMenu
              ? "flex flex-col items-stretch gap-1 text-third"
              : "grid grid-cols-2 gap-3 text-third sm:grid-cols-4 lg:flex lg:items-center lg:justify-between lg:gap-6"
          }
        >
          {visibleMenuItems.map((item) => {
            if (item.dropdownKey) {
              const isOpen = activeDropdown === item.dropdownKey;

              return (
                <div key={item.name} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.dropdownKey)}
                    aria-expanded={isOpen}
                    className={`flex w-full cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 transition hover:bg-secondary sm:px-2 lg:px-3 lg:py-2 ${
                      insideMobileMenu
                        ? "justify-between text-left"
                        : "justify-center"
                    }`}
                  >
                    <span className="text-sm font-medium sm:text-base">
                      {item.name}
                    </span>

                    {DropDown?.src && (
                      <img
                        src={DropDown.src}
                        alt="Dropdown icon"
                        className={`h-3.5 w-3.5 object-contain transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Mobile dropdown opens directly below selected item */}
                  {insideMobileMenu && isOpen && (
                    <div className="relative z-50 mt-2 w-full">
                      {renderDropdown(item.dropdownKey)}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className={`flex w-full cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 transition hover:bg-secondary sm:px-2 lg:px-3 lg:py-2 ${
                    insideMobileMenu
                      ? "justify-start text-left"
                      : "justify-center"
                  }`}
                >
                  <span className="text-sm font-medium sm:text-base">
                    {item.name}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Desktop Dropdown Panels - Original Position and Behaviour */}
      {!insideMobileMenu && (
        <>
          {activeDropdown === "dog" && (
            <div className="z-50 mt-2 w-full">
              {renderDropdown("dog")}
            </div>
          )}

          {activeDropdown === "cat" && (
            <div className="z-50 mt-2 w-full">
              {renderDropdown("cat")}
            </div>
          )}

          {activeDropdown === "small-pet" && (
            <div className="z-50 mt-2 w-full">
              {renderDropdown("small-pet")}
            </div>
          )}

          {activeDropdown === "bird" && (
            <div className="z-50 mt-2 w-full">
              {renderDropdown("bird")}
            </div>
          )}

          {activeDropdown === "brands" && (
            <div className="absolute left-0 top-full z-50 mt-2 w-full rounded-xl border border-gray-100 bg-white p-5 shadow-lg sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-third">
                  Explore Our Brands
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {individualBrands.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={brand.href}
                    onClick={() => setActiveDropdown(null)}
                    className="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 p-4 transition hover:border-primary hover:bg-secondary"
                  >
                    <div className="flex h-16 w-full items-center justify-center">
                      <img
                        src={brand.image.src}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <span className="text-center text-sm font-medium text-third">
                      {brand.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeDropdown === "promo" && (
            <div className="z-50 mt-2 w-full">
              {renderDropdown("promo")}
            </div>
          )}

          {activeDropdown === "journal" && (
            <div className="z-50 mt-2 w-full">
              {renderDropdown("journal")}
            </div>
          )}
        </>
      )}
    </div>
  );
}
