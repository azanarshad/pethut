"use client";

import { useState } from "react";
import Dropdown from "../assets/Dropdown.png";

export default function Choose() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = [
    {
      name: "Dog",
      options: [
        "Dog Food",
        "Dog Toys",
        "Dog Beds",
        "Dog Accessories",
        "Dog Health",
      ],
    },
    {
      name: "Cat",
      options: [
        "Cat Food",
        "Cat Toys",
        "Cat Beds",
        "Cat Litter",
        "Cat Accessories",
      ],
    },
    {
      name: "Small Pet",
      options: [
        "Rabbit",
        "Hamster",
        "Guinea Pig",
        "Small Pet Food",
        "Small Pet Accessories",
      ],
    },
    {
      name: "Bird",
      options: ["Bird Food", "Bird Cages", "Bird Toys", "Bird Accessories"],
    },
    {
      name: "Brands",
      options: ["Popular Brands", "New Brands", "All Brands"],
    },
    {
      name: "Promo Codes",
      options: ["Latest Offers", "Special Discounts", "Sale"],
    },
    {
      name: "The Hut Journals",
      options: ["Pet Care", "Pet Health", "Training Tips", "Pet Guides"],
    },
  ];

  return (
    <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24">
      <nav>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:items-center lg:justify-between gap-3 lg:gap-6 text-third">
          {menuItems.map((item) => (
            <div key={item.name} className="relative">
              <button
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === item.name ? null : item.name,
                  )
                }
                className="w-full flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 sm:px-2 lg:px-3 lg:py-2 hover:bg-secondary transition cursor-pointer"
              >
                <span className="text-sm sm:text-base font-medium">
                  {item.name}
                </span>

                <img
                  className={`w-2 h-2 object-contain shrink-0 transition-transform ${
                    activeDropdown === item.name ? "rotate-180" : ""
                  }`}
                  src={Dropdown.src}
                  alt=""
                />
              </button>

              {activeDropdown === item.name && (
                <div className="absolute left-0 top-full mt-2 z-50 min-w-full w-52 rounded-xl bg-white shadow-lg border border-gray-100 py-2">
                  {item.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setActiveDropdown(null)}
                      className="block w-full text-left px-4 py-2.5 text-sm text-third hover:bg-secondary transition"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
