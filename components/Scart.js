"use client";

import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Stars from "../assets/Stars.png";
import TransparentButton from "./TransparentButton";
import { redirectToLogin } from "../lib/authRedirect";

const PENDING_CART_KEY = "pethut-pending-cart-product";

export default function Scart({
  id,
  name,
  brand,
  price,
  rating,
  category,
  image,
  onAddToCart,
}) {
  const router = useRouter();
  const isNew = category?.toUpperCase() === "NEW";
  const hasResumedRef = useRef(false);

  // Login ke baad pending product automatically add karo
  useEffect(() => {
    if (hasResumedRef.current || !id || !onAddToCart) return;

    const params = new URLSearchParams(window.location.search);
    const resumeAction = params.get("resumeAction");

    if (resumeAction !== "add-to-cart") return;

    const pendingProductId = sessionStorage.getItem(PENDING_CART_KEY);

    if (!pendingProductId || pendingProductId !== String(id)) return;

    hasResumedRef.current = true;

    sessionStorage.removeItem(PENDING_CART_KEY);

    params.delete("resumeAction");

    const remainingQuery = params.toString();

    const cleanUrl =
      window.location.pathname +
      (remainingQuery ? `?${remainingQuery}` : "") +
      window.location.hash;

    window.history.replaceState({}, "", cleanUrl);

    onAddToCart({
      id,
      name,
      brand,
      price,
      rating,
      category,
      image,
    });
  }, [id, name, brand, price, rating, category, image, onAddToCart]);

  // Login check before adding product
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
        sessionStorage.setItem(PENDING_CART_KEY, String(id));

        redirectToLogin(router, "add-to-cart");
        return;
      }

      onAddToCart?.({
        id,
        name,
        brand,
        price,
        rating,
        category,
        image,
      });
    } catch (error) {
      console.error("Login check failed:", error);
      alert("Unable to verify your login. Please try again.");
    }
  };

  return (
    <Link href={`/product-detail/${id}`} className="block w-full">
      <div className="w-full max-w-[440px] min-h-[132px] flex bg-white rounded-xl shadow-sm overflow-hidden">

        {/* Product Image Area */}
        <div className="relative w-[30%] shrink-0 bg-fifth overflow-hidden flex items-center justify-center rounded-l-xl">
          {image && (
            <img
              src={image}
              alt={name}
              className="w-full h-full min-h-[132px] object-cover rounded-l-xl"
            />
          )}

          {/* Category Badge */}
          {category && (
            <span
              className={`absolute top-2 left-2 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                isNew ? "bg-green-600" : "bg-gray-500"
              }`}
            >
              {category}
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0 bg-white border-l border-gray-200 px-3 py-2 flex flex-col justify-between">

          {/* Rating */}
          {rating && (
            <div className="flex items-center gap-2">
              <img
                src={Stars.src}
                alt="Rating"
                className="w-[58px] h-auto object-contain"
              />

              <span className="text-[9px] text-fourth">
                {rating}
              </span>
            </div>
          )}

          {/* Product Name */}
          {name && (
            <h3 className="text-[12px] font-bold text-black leading-[15px]">
              {name}
            </h3>
          )}

          {/* Brand */}
          {brand && (
            <p className="text-[11px] text-fourth">
              {brand}
            </p>
          )}

          {/* Price and Button */}
          {price && (
            <div className="flex items-center justify-between gap-2 mt-1">
              <span className="text-[13px] font-bold text-black whitespace-nowrap">
                {price}
              </span>

              <TransparentButton
                text="Add to Cart"
                onClick={handleAddToCartClick}
                className="!w-[120px] !min-w-[120px] !max-w-[120px] !h-[28px] !px-2 !py-0 !rounded-full !text-[10px] !font-medium flex shrink-0 items-center justify-center whitespace-nowrap leading-none"
              />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}