"use client";

import Link from "next/link";
import React from "react";
import Stars from "../assets/Stars.png";
import TransparentButton from "./TransparentButton";

export default function Cart({
  id,
  name,
  brand,
  price,
  oldPrice,
  rating,
  category,
  image,
  showCross = false,
  buttonClassName = "",
  onRemove,
  onAddToCart,
}) {
  const isNew = category?.toUpperCase() === "NEW";

  return (
    <Link href={`/product-detail/${id}`}>
      <div className="w-full h-full min-h-[330px] max-w-[220px] bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
        {/* Product Image Area */}
        <div className="relative h-[140px] shrink-0 bg-fifth overflow-hidden flex items-center justify-center">
          {image && (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover rounded-xl"
            />
          )}

          {/* Category Badge */}
          {category && (
            <span
              className={`absolute top-2.5 left-2.5 text-white text-[10px] font-medium px-3 py-1 rounded-full ${
                isNew ? "bg-green-600" : "bg-gray-500"
              }`}
            >
              {category}
            </span>
          )}

          {/* Simple Cross Icon */}
          {showCross && (
            <button
              type="button"
              aria-label="Remove product"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove?.(id);
              }}
              className="absolute top-1.5 right-2 text-2xl font-normal leading-none text-gray-700 hover:text-black transition"
            >
              ×
            </button>
          )}
        </div>

        {/* Separation Line */}
        <div className="w-full h-[1px] shrink-0 bg-secondary"></div>

        {/* Product Details */}
        <div className="bg-white px-3 py-3 flex-1 flex flex-col">
          {/* Rating */}
          <div className="h-[22px] shrink-0 flex items-center gap-1.5 mb-1.5">
            <img
              src={Stars.src}
              alt="Rating"
              className="w-[52px] h-auto object-contain"
            />

            {rating && (
              <span className="text-[10px] text-fourth">{rating}</span>
            )}
          </div>

          {/* Product Name */}
          <h3 className="h-[40px] shrink-0 overflow-y-auto text-[12px] font-bold text-black leading-[17px]">
            {name}
          </h3>

          {/* Brand */}
          <p className="h-[18px] shrink-0 text-[11px] text-fourth mt-1.5 overflow-hidden">
            {brand}
          </p>

          {/* Price */}
          <div className="h-[20px] shrink-0 flex items-center gap-2 mt-3">
            <span className="text-[13px] font-bold text-black">{price}</span>

            {oldPrice && (
              <span className="text-[10px] text-fourth line-through">
                {oldPrice}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <div
            className="mt-auto pt-3"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <TransparentButton
              text="Add to Cart"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                onAddToCart?.({
                  id,
                  name,
                  brand,
                  price,
                  image,
                });
              }}
              className={`w-full h-[30px] !mt-0 px-2 py-0 rounded-full text-[11px] font-medium flex items-center justify-center leading-none ${buttonClassName}`}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
