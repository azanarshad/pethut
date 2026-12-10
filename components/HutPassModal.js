
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function HutPassModal({
  onClose,
  onContinue,
  newPassHref = "/hutpass",
  existingPassHref = "/sign-in",
}) {
  const [choice, setChoice] = useState("new");
  const router = useRouter();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const options = [
    {
      key: "new",
      title: "Start a new Hut Pass",
      sub: "Select delivery frequency at checkout",
    },
    {
      key: "existing",
      title: "Add to your Hut Pass",
      sub: "Sign in to add this item to your repeat deliveries",
    },
  ];

  const handleContinue = () => {
    if (choice === "new") {
      onContinue?.("new");
      onClose?.();
      return;
    }

    onClose?.();
    router.push(existingPassHref);
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/30"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hutpass-heading"
        onClick={(e) => e.stopPropagation()}
        className="fixed right-0 top-0 flex h-dvh w-full max-w-[360px] flex-col border-l border-gray-100 bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-3 py-3">
          <h3
            id="hutpass-heading"
            className="text-sm font-bold text-gray-500"
          >
            Select a Hut Pass
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-6 w-6 items-center justify-center text-gray-400 transition hover:text-black"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Options */}
        <div className="space-y-2 px-3 pt-3">
          {options.map((o) => {
            const active = choice === o.key;

            return (
              <button
                key={o.key}
                type="button"
                onClick={() => setChoice(o.key)}
                className={`flex w-full items-start gap-2 rounded-xl border px-2 py-2 text-left transition ${
                  active
                    ? "border-gray-200 bg-gray-50"
                    : "border-gray-100 bg-white hover:border-gray-300"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full border ${
                    active ? "border-primary" : "border-gray-300"
                  }`}
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                </span>

                <span className="min-w-0">
                  <span className="block text-[11px] font-medium text-gray-800">
                    {o.title}
                  </span>

                  <span className="mt-0.5 block text-[9px] text-gray-400">
                    {o.sub}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Continue */}
        <div className="flex justify-end px-3 pt-2">
          <button
            type="button"
            onClick={handleContinue}
            className="rounded-full bg-primary px-5 py-1.5 text-[10px] font-semibold text-white transition hover:opacity-90"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
