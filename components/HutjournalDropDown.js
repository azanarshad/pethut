"use client";

import React from "react";
import { useRouter } from "next/navigation";
import girl from "../assets/girl.png";
import kapil from "../assets/kapil.png";

export const defaultHutJournals = [
  {
    id: 1,
    slug: "essential-tips-first-time-pet-owners-1",
    title: "10 essential tips for first-time pet owners",
    excerpt:
      "Everything you need to know before bringing a furry friend home",
    date: "May 20, 2026",
    image: girl,
    href: "/hut-journals",
  },
  {
    id: 2,
    slug: "best-dog-breeds-apartment-living-1",
    title: "Best dog breeds for apartment living",
    excerpt:
      "Small-space dog breeds perfect for comfortable apartment living.",
    date: "May 20, 2026",
    image: kapil,
    href: "/hut-journals",
  },
  {
    id: 3,
    slug: "essential-tips-first-time-pet-owners-2",
    title: "10 essential tips for first-time pet owners",
    excerpt:
      "Everything you need to know before bringing a furry friend home",
    date: "May 20, 2026",
    image: girl,
    href: "/hut-journals",
  },
  {
    id: 4,
    slug: "best-dog-breeds-apartment-living-2",
    title: "Best dog breeds for apartment living",
    excerpt:
      "Small-space dog breeds perfect for comfortable apartment living.",
    date: "May 20, 2026",
    image: kapil,
    href: "/hut-journals",
  },
  {
    id: 5,
    slug: "essential-tips-first-time-pet-owners-3",
    title: "10 essential tips for first-time pet owners",
    excerpt:
      "Everything you need to know before bringing a furry friend home",
    date: "May 20, 2026",
    image: girl,
    href: "/hut-journals",
  },
  {
    id: 6,
    slug: "best-dog-breeds-apartment-living-3",
    title: "Best dog breeds for apartment living",
    excerpt:
      "Small-space dog breeds perfect for comfortable apartment living.",
    date: "May 20, 2026",
    image: kapil,
    href: "/hut-journals",
  },
  {
    id: 7,
    slug: "essential-tips-first-time-pet-owners-4",
    title: "10 essential tips for first-time pet owners",
    excerpt:
      "Everything you need to know before bringing a furry friend home",
    date: "May 20, 2026",
    image: girl,
    href: "/hut-journals",
  },
  {
    id: 8,
    slug: "best-dog-breeds-apartment-living-4",
    title: "Best dog breeds for apartment living",
    excerpt:
      "Small-space dog breeds perfect for comfortable apartment living.",
    date: "May 20, 2026",
    image: kapil,
    href: "/hut-journals",
  },
  {
    id: 9,
    slug: "essential-tips-first-time-pet-owners-5",
    title: "10 essential tips for first-time pet owners",
    excerpt:
      "Everything you need to know before bringing a furry friend home",
    date: "May 20, 2026",
    image: girl,
    href: "/hut-journals",
  },
  {
    id: 10,
    slug: "best-dog-breeds-apartment-living-5",
    title: "Best dog breeds for apartment living",
    excerpt:
      "Small-space dog breeds perfect for comfortable apartment living.",
    date: "May 20, 2026",
    image: kapil,
    href: "/hut-journals",
  },
];

export default function HutjournalDropDown({
  journals = defaultHutJournals,
  onClose,
}) {
  const router = useRouter();

  const items =
    Array.isArray(journals) && journals.length > 0
      ? journals
      : defaultHutJournals;

  const handleCardClick = (item) => {
    if (onClose) onClose();
    router.push(item.href || "/hut-journals");
  };

  return (
    <div className="w-full rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-2xl text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {items.map((item, idx) => {
          const imgSrc =
            typeof item.image === "string" ? item.image : item.image?.src || "";
          const cardKey = item.id ?? item.slug ?? idx;

          return (
            <article
              key={cardKey}
              onClick={() => handleCardClick(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardClick(item);
                }
              }}
              className="group flex flex-col justify-between rounded-xl border border-gray-100 bg-white overflow-hidden hover:border-gray-200 hover:shadow-md transition cursor-pointer"
            >
              <div>
                {/* Top Photo */}
                <div className="w-full aspect-[16/10] bg-gray-100 overflow-hidden">
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={item.title || "Hut Journal"}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : null}
                </div>

                {/* Title & Excerpt */}
                <div className="p-3 sm:p-3.5">
                  <h3 className="text-xs sm:text-[13px] font-bold text-black leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] text-third leading-relaxed line-clamp-3">
                    {item.excerpt || item.description}
                  </p>
                </div>
              </div>

              {/* Date Footer */}
              <div className="px-3 sm:px-3.5 pb-3 pt-1 flex items-center gap-1.5 text-[10px] sm:text-[11px] text-third">
                <span aria-hidden="true" className="text-xs leading-none">
                  📅
                </span>
                <span>{item.date}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}