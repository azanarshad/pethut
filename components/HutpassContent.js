"use client";
import React, { useState } from "react";
import Line from "../components/Line";
import LogoPaw from "../assets/LogoPaw.png";
import MenuSearch from "../assets/MenuSearch.png";
import Account from "../assets/Account.png";
import Piggy from "../assets/Piggy.png";
import Calender from "../assets/Calender.png";
import Medicine from "../assets/Medicine.png";
import FillCart from "../assets/FillCart.png";
import GlassDog from "../assets/GlassDog.png";
import Vector from "../assets/Vector.png";

const STEPS = [
  {
    id: "account",
    title: "Create An Account",
    description:
      "Create a new account, or sign into your existing Laughing dog customer account and go to your dashboard.",
    icon: Account,
    alt: "Create an account",
  },
  {
    id: "product",
    title: "Find Your Product",
    description:
      "Navigate to your chosen product, hit subscribe and save and select your subscription frequency.",
    icon: MenuSearch,
    alt: "Find your product",
  },
  {
    id: "delivery",
    title: "Delivered to your door",
    description: "Sit back and enjoy amazing Prime Raw food delivered to your door!",
    icon: Vector,
    alt: "Delivered to your door",
  },
];

const BENEFITS = [
  {
    id: "savings",
    title: "Savings every time",
    description: "Save 5% off eligible items with every Hutpass order",
    icon: Piggy,
    alt: "Savings every time",
  },
  {
    id: "schedule",
    title: "Set your own schedule",
    description: "Choose a frequency that works for you. Change or cancel anytime",
    icon: Calender,
    alt: "Set your own schedule",
  },
  {
    id: "dibs",
    title: "Get first dibs",
    description: "You'll get access to popular items and essentials",
    icon: FillCart,
    alt: "Get first dibs",
  },
  {
    id: "refills",
    title: "Easy refills & add-ons",
    description: "Never miss a dose, and easily add one-time items",
    icon: Medicine,
    alt: "Easy refills and add-ons",
  },
];

export default function HutpassContent({ onStepClick, onBenefitClick }) {
  const [activeStepId, setActiveStepId] = useState(null);
  const [selectedBenefitId, setSelectedBenefitId] = useState(null);

  const handleStepSelect = (step) => {
    setActiveStepId(step.id);
    if (onStepClick) onStepClick(step);
  };

  const handleBenefitSelect = (benefit) => {
    setSelectedBenefitId(benefit.id);
    if (onBenefitClick) onBenefitClick(benefit);
  };

  return (
    <section className="w-full bg-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1140px] mx-auto space-y-16">
        {/* ================= TOP HERO / 3 EASY STEPS SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Heading + 3 Steps */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-[11px] font-bold tracking-wider uppercase text-primary bg-primary/10 px-3 py-1 rounded-full">
              HOW DO I GET STARTED?
            </span>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-fourth leading-tight flex flex-wrap items-center gap-2">
                <span>Subscribe Today In Three</span>
                <span className="inline-flex items-center gap-1.5">
                  <span>Easy Steps</span>
                  <img
                    src={LogoPaw.src ?? LogoPaw}
                    alt="Logo Paw"
                    className="w-7 h-7 sm:w-8 sm:h-8 object-contain inline-block"
                  />
                </span>
              </h1>

              <p className="text-sm sm:text-[15px] text-third leading-relaxed max-w-lg">
                Create your account in minutes, find the perfect product to your needs and enjoy
                fast delivery straight to your door.
              </p>
            </div>

            <Line className="my-2" />

            {/* 3 Steps List */}
            <div className="space-y-5 pt-1">
              {STEPS.map((step) => {
                const isActive = activeStepId === step.id;
                return (
                  <div
                    key={step.id}
                    onClick={() => handleStepSelect(step)}
                    className={`flex items-start gap-4 p-2.5 -mx-2.5 rounded-xl transition cursor-pointer ${
                      isActive ? "bg-primary/5" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <img
                        src={step.icon.src ?? step.icon}
                        alt={step.alt}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-primary leading-snug">
                        {step.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-third mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Framed Dog & Cat with Glasses Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] rounded-3xl border-2 border-dashed border-primary/60 bg-primary/10 p-3 sm:p-4">
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={GlassDog.src ?? GlassDog}
                  alt="Pet with glasses and treats"
                  className="w-full h-[340px] sm:h-[420px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM "WHY YOU'LL LOVE HUTPASS" SECTION ================= */}
        <div className="pt-4 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fourth inline-flex items-center justify-center gap-2 flex-wrap">
              <span>Why you&apos;ll love Hutpass</span>
              <img
                src={LogoPaw.src ?? LogoPaw}
                alt="Hutpass Paw"
                className="w-6 h-6 sm:w-7 sm:h-7 object-contain inline-block"
              />
            </h2>
            <p className="text-xs sm:text-sm text-third">
              Fresh arrivals from pet brands, added this week.
            </p>
          </div>

          {/* 4 Cards Grid: Piggy -> Calender -> FillCart -> Medicine */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BENEFITS.map((item) => {
              const isSelected = selectedBenefitId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => handleBenefitSelect(item)}
                  className={`flex flex-col items-center text-center cursor-pointer group transition ${
                    isSelected ? "scale-[1.01]" : ""
                  }`}
                >
                  <div
                    className={`w-full h-44 rounded-2xl bg-primary/10 border flex items-center justify-center p-6 transition ${
                      isSelected
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-primary/15 group-hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={item.icon.src ?? item.icon}
                      alt={item.alt}
                      className="max-h-24 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-4 text-sm sm:text-base font-bold text-fourth">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-third leading-relaxed max-w-[220px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}