
"use client";

import { useState } from "react";
import Link from "next/link";
import png2 from "../assets/png 2.jpg";
import Group15 from "../assets/Group 15.png";
import Group2085667987 from "../assets/Group 2085667987.png";
import Vector2 from "../assets/Vector (2).png";
import Vector3 from "../assets/Vector (3).png";
import Dropdown from "../assets/Dropdown.png";

import TransparentButton from "./TransparentButton";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [search, setSearch] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Dropdown Items
  const dropdownItems = {
    Favourite: [
      { name: "New", link: "/new" },
      { name: "BestSeller", link: "/bestseller" },
    ],

    Cart: [
      { name: "Product Details", link: "/product-detail" },
      { name: "Gift Cards", link: "/gift-card" },
    ],
  };

  // Search Result
  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    // Future Product Details navigation:
    // router.push(`/product-details?search=${encodeURIComponent(search.trim())}`);

    // Abhi existing homepage par hi rakha hai.
    setShowSearchResults(false);
  };

  // Dropdown Toggle
  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  // Dropdown Component
  const renderDropdown = (name) => (
    <div className="relative">
      <button
        type="button"
        onClick={() => toggleDropdown(name)}
        className="flex items-center gap-2 cursor-pointer"
      >
        {name === "Favourite" ? (
          <>
            <img
              src={Vector2.src}
              alt=""
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm font-medium text-gray-700">
              Favourite
            </span>
          </>
        ) : (
          <>
            <img
              src={Vector3.src}
              alt=""
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm font-medium text-gray-700">
              Cart
            </span>
          </>
        )}

        <img
          src={Dropdown.src}
          alt=""
          className={`w-3 h-3 object-contain transition-transform ${
            activeDropdown === name ? "rotate-180" : ""
          }`}
        />
      </button>

      {activeDropdown === name && (
        <div className="absolute left-0 top-full mt-3 z-50 w-52 rounded-xl bg-white shadow-lg border border-gray-100 py-2">
          {dropdownItems[name].map((item) => (
            <Link
              key={item.name}
              href={item.link}
              onClick={() => {
                setActiveDropdown(null);
                setMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-secondary transition"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <main>
      <nav className="sticky top-0 z-50 w-full bg-white shadow-md px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 py-4">

        <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={png2.src}
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Search Bar */}
          <div className="relative order-3 lg:order-none w-full lg:flex-1 lg:max-w-xs lg:mx-3">

            <form
              onSubmit={handleSearch}
              className="bg-secondary rounded-full px-3 py-1.5 flex items-center gap-2"
            >
              <input
                type="text"
                value={search}
                placeholder="Search Food, Toys, Flea Treatment..."
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-sm"
              />

              <button type="submit" aria-label="Search">
                <img
                  src={Group15.src}
                  alt="Search"
                  className="h-5 w-5 object-contain shrink-0"
                />
              </button>
            </form>

            {/* Search Result */}
            {search.trim() !== "" && showSearchResults && (
              <div className="absolute top-full left-0 mt-2 z-[60] w-full rounded-xl bg-white shadow-lg border border-gray-100 overflow-hidden">

                <Link
                  href="/"
                  onClick={() => {
                    // Future Product Details navigation:
                    // router.push(`/product-details?search=${encodeURIComponent(search.trim())}`);

                    setShowSearchResults(false);
                  }}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-secondary transition"
                >
                  Search for "{search}"
                </Link>

              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-3 sm:gap-5 lg:gap-6">

            {/* Hutpass */}
            <Link
              href="/hutpass"
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Group2085667987.src}
                alt=""
                className="w-5 h-5 object-contain"
              />
              <span className="text-sm font-medium text-gray-700">
                Hutpass
              </span>
            </Link>

            {/* Favourite Dropdown */}
            {renderDropdown("Favourite")}

            {/* Cart Dropdown */}
            {renderDropdown("Cart")}

          </div>

          {/* Sign Up Button */}
          <Link href="/register" className="hidden sm:block">
            <TransparentButton text="Sign Up" />
          </Link>

          {/* Mobile Menu Icon */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(!menuOpen);
              setActiveDropdown(null);
            }}
            className="lg:hidden text-3xl text-gray-800"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-4 pt-5 mt-4 border-t">

            {/* Hutpass */}
            <Link
              href="/hutpass"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Group2085667987.src}
                alt=""
                className="w-5 h-5 object-contain"
              />
              <span>Hutpass</span>
            </Link>

            {/* Favourite Dropdown */}
            {renderDropdown("Favourite")}

            {/* Cart Dropdown */}
            {renderDropdown("Cart")}

            {/* Mobile Sign Up */}
            <Link
              href="/register"
              className="sm:hidden"
              onClick={() => setMenuOpen(false)}
            >
              <TransparentButton text="Sign Up" />
            </Link>

          </div>
        )}

      </nav>
    </main>
  );
}
