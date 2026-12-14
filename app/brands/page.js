import React from "react";
import Link from "next/link";
import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Footer from "@/components/Footer";
import { brandsData } from "./brandsData";

export default function AllBrandsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner
          title="All Brands"
          subtitle="Home / Brands — Explore trusted UK pet brands curated for quality."
        />
      </div>

      <section className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {brandsData.map((brand) => (
            <Link
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-xs transition hover:border-primary hover:shadow-md"
            >
              <div>
                <div className="mb-4 flex h-20 items-center justify-center rounded-xl bg-fifth/60 p-4">
                  <img
                    src={brand.banner}
                    alt={brand.name}
                    className="max-h-14 w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>

                <h2 className="text-lg font-bold text-fourth group-hover:text-primary transition-colors">
                  {brand.name}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-third leading-relaxed">
                  {brand.tagline}
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Visit {brand.name} Store →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}
