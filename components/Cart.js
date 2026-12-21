"use client";

import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Stars from "../assets/Stars.png";
import TransparentButton from "./TransparentButton";
import { redirectToLogin } from "../lib/authRedirect";

const PENDING_CART_KEY = "pethut-pending-cart-product";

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
  const router = useRouter();
  const isNew = category?.toUpperCase() === "NEW";
  const hasResumedRef = useRef(false);

  // Login ke baad original product automatically add karo
  useEffect(() => {
    if (hasResumedRef.current || !id || !onAddToCart) return;

    const params = new URLSearchParams(window.location.search);
    const resumeAction = params.get("resumeAction");

    if (resumeAction !== "add-to-cart") return;

    const pendingProductId = sessionStorage.getItem(PENDING_CART_KEY);

    if (!pendingProductId || pendingProductId !== String(id)) return;

    hasResumedRef.current = true;

    // Pehle pending data remove karo taake duplicate add na ho
    sessionStorage.removeItem(PENDING_CART_KEY);

    // URL se resumeAction remove karo
    params.delete("resumeAction");

    const remainingQuery = params.toString();

    const cleanUrl =
      window.location.pathname +
      (remainingQuery ? `?${remainingQuery}` : "") +
      window.location.hash;

    window.history.replaceState({}, "", cleanUrl);

    // Existing cart drawer open karo
    onAddToCart({
      id,
      name,
      brand,
      price,
      image,
    });
  }, [id, name, brand, price, image, onAddToCart]);

  // Add to Cart with login check
  const handleAddToCartClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || data.loggedIn !== true || !data.user) {
        // Product ID temporarily save karo
        sessionStorage.setItem(PENDING_CART_KEY, String(id));

        // Existing registration/login redirect system
        redirectToLogin(router, "add-to-cart");
        return;
      }

      // Logged-in user ke liye existing behavior
      onAddToCart?.({
        id,
        name,
        brand,
        price,
        image,
      });
    } catch (error) {
      console.error("Login check failed:", error);
      alert("Unable to verify your login. Please try again.");
    }
  };

  return (
    <Link
      href={`/product-detail/${id}`}
      className="mx-auto block w-full max-w-[220px]"
    >
      <div className="flex min-h-[330px] h-full w-full flex-col overflow-hidden rounded-xl bg-white shadow-sm">
        {/* Product Image Area */}
        <div className="relative flex h-[140px] shrink-0 items-center justify-center overflow-hidden bg-fifth">
          {image && (
            <img
              src={image}
              alt={name}
              className="h-full w-full rounded-xl object-cover"
            />
          )}

          {/* Category Badge */}
          {category && (
            <span
              className={`absolute left-2.5 top-2.5 rounded-full px-3 py-1 text-[10px] font-medium text-white ${
                isNew ? "bg-green-600" : "bg-gray-500"
              }`}
            >
              {category}
            </span>
          )}

          {/* Remove Button */}
          {showCross && (
            <button
              type="button"
              aria-label="Remove product"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove?.(id);
              }}
              className="absolute right-2 top-1.5 text-2xl font-normal leading-none text-gray-700 transition hover:text-black"
            >
              ×
            </button>
          )}
        </div>

        {/* Separation Line */}
        <div className="h-[1px] w-full shrink-0 bg-secondary" />

        {/* Product Details */}
        <div className="flex flex-1 flex-col bg-white px-3 py-3">
          {/* Rating */}
          <div className="mb-1.5 flex h-[22px] shrink-0 items-center gap-1.5">
            <img
              src={Stars.src}
              alt="Rating"
              className="h-auto w-[52px] object-contain"
            />

            {rating && (
              <span className="text-[10px] text-fourth">{rating}</span>
            )}
          </div>

          {/* Product Name */}
          <h3 className="h-[40px] shrink-0 overflow-y-auto text-[12px] font-bold leading-[17px] text-black">
            {name}
          </h3>

          {/* Brand */}
          <p className="mt-1.5 h-[18px] shrink-0 overflow-hidden text-[11px] text-fourth">
            {brand}
          </p>

          {/* Price */}
          <div className="mt-3 flex h-[20px] shrink-0 items-center gap-2">
            <span className="text-[13px] font-bold text-black">
              {price}
            </span>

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
              onClick={handleAddToCartClick}
              className={`flex h-[30px] w-full items-center justify-center rounded-full px-2 py-0 text-[11px] font-medium leading-none !mt-0 ${buttonClassName}`}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}