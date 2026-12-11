"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const promoCodes = [
  {
    id: 1,
    badgeTop: "20%",
    badgeBottom: "OFF",
    code: "SUMMER20",
    description: "Save 20% on this summer",
    href: "/promo-codes",
  },
  {
    id: 2,
    badgeTop: "15%",
    badgeBottom: "OFF",
    code: "WELCOME15",
    description: "Save 15% on your first order",
    href: "/promo-codes",
  },
  {
    id: 3,
    badgeTop: "5%",
    badgeBottom: "OFF",
    code: "DOGFOOD5",
    description: "Save 5% on dog food",
    href: "/promo-codes",
  },
  {
    id: 4,
    badgeTop: "FREE",
    badgeBottom: "SHIP",
    code: "FREESHIP",
    description: "Free shipping on orders £30+",
    href: "/promo-codes",
  },
  {
    id: 5,
    badgeTop: "20%",
    badgeBottom: "OFF",
    code: "SAVE20",
    description: "Save 20% on orders £20+",
    href: "/promo-codes",
  },
  {
    id: 6,
    badgeTop: "10%",
    badgeBottom: "OFF",
    code: "PETHUT10",
    description: "Save 20% on your first order",
    href: "/promo-codes",
  },
  {
    id: 7,
    badgeTop: "30%",
    badgeBottom: "OFF",
    code: "Black30",
    description: "Save 30% on black friday",
    href: "/promo-codes",
  },
  {
    id: 8,
    badgeTop: "15%",
    badgeBottom: "OFF",
    code: "WELCOME15-2",
    displayCode: "WELCOME15",
    description: "Save 15% on your first order",
    href: "/promo-codes",
  },
  {
    id: 9,
    badgeTop: "15%",
    badgeBottom: "OFF",
    code: "PET15",
    description: "Save 15% on selected pet food",
    href: "/promo-codes",
  },
];

export default function PromocodeDropdown({ onClose }) {
  const router = useRouter();
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (e, item) => {
    e.preventDefault();
    e.stopPropagation();

    const textToCopy = item.displayCode || item.code;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(item.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1500);
    } catch {
      setCopiedId(item.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1500);
    }
  };

  const handleNavigate = (href) => {
    if (onClose) onClose();
    router.push(href || "/promo-codes");
  };

  return (
    <div className="w-full rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 shadow-2xl text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {promoCodes.map((item) => {
          const visibleCode = item.displayCode || item.code;
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              onClick={() => handleNavigate(item.href)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleNavigate(item.href);
                }
              }}
              className="group flex items-center gap-3.5 rounded-xl border border-[#F1ECE6] bg-white p-3 hover:border-[#F6921E]/50 hover:shadow-xs transition cursor-pointer"
            >
              {/* Left Discount Badge */}
              <div className="h-16 w-14 sm:h-[68px] sm:w-[60px] shrink-0 rounded-xl bg-fifth flex flex-col items-center justify-center text-center leading-tight select-none">
                <span className="text-xs sm:text-[13px] font-extrabold text-[#F5821F]">
                  {item.badgeTop}
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold text-[#F5821F]">
                  {item.badgeBottom}
                </span>
              </div>

              {/* Center Details & Copy Action */}
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-[13px] font-extrabold text-black tracking-tight truncate">
                  {visibleCode}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-third truncate">
                  {item.description}
                </p>

                <button
                  type="button"
                  onClick={(e) => handleCopy(e, item)}
                  className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#F5821F] hover:text-[#D96B0E] transition cursor-pointer"
                >
                  <span>{isCopied ? "✓" : "❐"}</span>
                  <span>{isCopied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}