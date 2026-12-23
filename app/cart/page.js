
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

import Choose from "@/components/Choose";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";

const getItemPrice = (item) => {
  const possiblePrices = [
    item.price,
    item.salePrice,
    item.finalPrice,
    item.displayPrice,
    item.productPrice,
    item.product?.price,
  ];

  const price = possiblePrices.find(
    (value) =>
      value !== undefined &&
      value !== null &&
      value !== ""
  );

  if (typeof price === "object" && price !== null) {
    return Number(price.amount || price.value || 0);
  }

  const parsedPrice = Number(
    String(price ?? 0).replace(/[^0-9.-]/g, "")
  );

  return Number.isFinite(parsedPrice) ? parsedPrice : 0;
};

const formatPrice = (price) => {
  return `£${Number(price || 0).toFixed(2)}`;
};

// Cart API helper
const cartRequest = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      result.message ||
      result.error ||
      "Something went wrong. Please try again."
    );

    error.status = response.status;
    throw error;
  }

  return result;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState("");
  const [updatingItemId, setUpdatingItemId] = useState(null);

  // Load cart from MongoDB
  const loadCart = async () => {
    try {
      setError("");

      const result = await cartRequest("/api/cart");

      if (result.success) {
        setCartItems(
          Array.isArray(result.cart) ? result.cart : []
        );
      } else {
        setCartItems([]);
        setError(result.message || "Unable to load your basket.");
      }
    } catch (err) {
      setCartItems([]);

      if (err.status === 401) {
        setError("Please login to view your basket.");
      } else {
        setError(
          err.message || "Unable to load your basket."
        );
      }
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    loadCart();

    // Listen for cart updates from other components
    const handleCartUpdate = (event) => {
      if (Array.isArray(event.detail)) {
        setCartItems(event.detail);
      } else {
        loadCart();
      }
    };

    window.addEventListener(
      "pethut-cart-updated",
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        "pethut-cart-updated",
        handleCartUpdate
      );
    };
  }, []);

  // Update quantity through MongoDB API
  const handleQuantityChange = async (item, change) => {
    const newQuantity = Number(item.qty || 1) + change;

    if (newQuantity < 1 || newQuantity > 99) return;

    const itemId = item.cartItemId;

    if (!itemId) {
      setError("Unable to identify this cart item. Please refresh.");
      return;
    }

    try {
      setUpdatingItemId(itemId);
      setError("");

      const result = await cartRequest(
        `/api/cart/${itemId}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            qty: newQuantity,
          }),
        }
      );

      if (result.success) {
        const updatedCart = Array.isArray(result.cart)
          ? result.cart
          : [];

        setCartItems(updatedCart);

        window.dispatchEvent(
          new CustomEvent("pethut-cart-updated", {
            detail: updatedCart,
          })
        );
      }
    } catch (err) {
      if (err.status === 401) {
        setError("Please login to update your basket.");
      } else {
        setError(
          err.message || "Unable to update quantity."
        );
      }
    } finally {
      setUpdatingItemId(null);
    }
  };

  // Remove item through MongoDB API
  const handleRemoveItem = async (item) => {
    const itemId = item.cartItemId;

    if (!itemId) {
      setError("Unable to identify this cart item. Please refresh.");
      return;
    }

    try {
      setUpdatingItemId(itemId);
      setError("");

      const result = await cartRequest(
        `/api/cart/${itemId}`,
        {
          method: "DELETE",
        }
      );

      if (result.success) {
        const updatedCart = Array.isArray(result.cart)
          ? result.cart
          : [];

        setCartItems(updatedCart);

        window.dispatchEvent(
          new CustomEvent("pethut-cart-updated", {
            detail: updatedCart,
          })
        );
      }
    } catch (err) {
      if (err.status === 401) {
        setError("Please login to remove items from your basket.");
      } else {
        setError(
          err.message || "Unable to remove this item."
        );
      }
    } finally {
      setUpdatingItemId(null);
    }
  };

  const subtotal = cartItems.reduce((total, item) => {
    return total + getItemPrice(item) * Number(item.qty || 1);
  }, 0);

  const totalItems = cartItems.reduce((total, item) => {
    return total + Number(item.qty || 1);
  }, 0);

  if (!isLoaded) {
    return (
      <>
        <Notification />
        <Navbar />
        <Choose />

        <div className="min-h-[300px] flex items-center justify-center">
          <p className="text-gray-500">
            Loading your basket...
          </p>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <Notification />
      <Navbar />
      <Choose />

      <main className="max-w-[1250px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>

            <span className="mx-2">/</span>

            <span className="text-gray-800">
              Your Basket
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Your Basket
              </h1>

              <p className="text-gray-500 mt-2">
                {totalItems}{" "}
                {totalItems === 1 ? "item" : "items"} in your basket
              </p>
            </div>

            <Link
              href="/shop"
              className="text-primary font-semibold hover:underline"
            >
              Continue Shopping →
            </Link>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            <p>{error}</p>

            {error.toLowerCase().includes("login") && (
              <Link
                href="/register"
                className="inline-block mt-2 font-semibold underline"
              >
                Login or Register
              </Link>
            )}

            <button
              type="button"
              onClick={loadCart}
              className="block mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {cartItems.length === 0 ? (

          /* Empty Cart */
          <div className="border border-gray-200 rounded-2xl py-16 px-5 text-center">
            <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-9 h-9 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l2.4 12.2a2 2 0 002 1.6h8.8a2 2 0 002-1.6L22 7H6"
                />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Your basket is empty
            </h2>

            <p className="text-gray-500 mt-3 max-w-md mx-auto">
              Looks like you haven't added anything to your basket yet.
              Explore our collection and find something your pet will love!
            </p>

            <Link
              href="/shop"
              className="inline-flex items-center justify-center mt-7 bg-primary text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition"
            >
              Start Shopping
            </Link>
          </div>

        ) : (

          /* Cart Content */
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_370px] gap-8 items-start">

            {/* Products */}
            <div className="border border-gray-200 rounded-2xl overflow-hidden">

              <div className="hidden sm:grid grid-cols-[minmax(0,1fr)_110px_120px_40px] gap-4 bg-gray-50 px-6 py-4 text-sm font-semibold text-gray-600">
                <span>Product</span>
                <span className="text-center">Price</span>
                <span className="text-center">Quantity</span>
                <span></span>
              </div>

              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => {
                  const price = getItemPrice(item);
                  const quantity = Number(item.qty || 1);
                  const isUpdating =
                    updatingItemId === item.cartItemId;

                  const image =
                    item.image ||
                    item.images?.[0] ||
                    item.product?.image ||
                    "";

                  return (
                    <div
                      key={item.cartItemId || item.cartKey}
                      className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_110px_120px_40px] gap-4 items-center px-5 sm:px-6 py-6"
                    >

                      {/* Product Information */}
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-24 h-24 shrink-0 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
                          {image ? (
                            <img
                              src={image}
                              alt={item.name || "Pet product"}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <span className="text-xs text-gray-400">
                              No Image
                            </span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-2">
                            {item.name || item.title || "Pet Product"}
                          </h3>

                          {item.brand && (
                            <p className="text-sm text-gray-500 mt-1">
                              {item.brand}
                            </p>
                          )}

                          {(item.size || item.flavour) && (
                            <p className="text-xs text-gray-500 mt-1">
                              {[
                                item.size,
                                item.flavour,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          )}

                          {item.plan && (
                            <p className="text-xs text-gray-500 mt-1">
                              {item.plan === "once"
                                ? "One-time purchase"
                                : item.plan}
                            </p>
                          )}

                          <p className="sm:hidden text-primary font-bold mt-2">
                            {formatPrice(price)}
                          </p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="hidden sm:block text-center">
                        <span className="font-semibold text-gray-900">
                          {formatPrice(price)}
                        </span>
                      </div>

                      {/* Quantity */}
                      <div className="flex sm:justify-center items-center gap-3">
                        <span className="sm:hidden text-sm text-gray-500">
                          Quantity:
                        </span>

                        <div className="flex items-center border border-gray-200 rounded-full h-10">
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(item, -1)
                            }
                            disabled={
                              quantity <= 1 || isUpdating
                            }
                            className="w-9 h-full text-gray-600 hover:text-primary disabled:opacity-30"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span className="w-7 text-center text-sm font-semibold">
                            {quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(item, 1)
                            }
                            disabled={
                              quantity >= 99 || isUpdating
                            }
                            className="w-9 h-full text-gray-600 hover:text-primary disabled:opacity-30"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <div className="flex sm:justify-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item)}
                          disabled={isUpdating}
                          className="text-gray-400 hover:text-red-500 transition disabled:opacity-30"
                          aria-label="Remove product"
                          title="Remove item"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Mobile Line Total */}
                      <div className="sm:hidden text-sm text-gray-500">
                        Item total:{" "}
                        <span className="font-bold text-gray-900">
                          {formatPrice(price * quantity)}
                        </span>
                      </div>

                    </div>
                  );
                })}
              </div>

              <div className="border-t border-gray-100 px-5 sm:px-6 py-4">
                <Link
                  href="/shop"
                  className="text-primary text-sm font-semibold hover:underline"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="border border-gray-200 rounded-2xl p-6 lg:sticky lg:top-6">

              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">
                    Subtotal ({totalItems} items)
                  </span>

                  <span className="font-semibold text-gray-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">
                    Shipping
                  </span>

                  <span className="font-semibold text-gray-900">
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 my-5"></div>

              <div className="flex justify-between items-center gap-3">
                <span className="font-bold text-gray-900 text-lg">
                  Subtotal
                </span>

                <span className="font-bold text-gray-900 text-xl">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <p className="text-xs text-gray-500 mt-3">
                Taxes and shipping are calculated at checkout.
              </p>

              <Link
                href="/checkout"
                className="flex items-center justify-center gap-2 w-full bg-primary text-white font-semibold py-4 rounded-full mt-7 hover:opacity-90 transition"
              >
                Proceed to Checkout
                <span>→</span>
              </Link>

              <div className="mt-6 flex items-center justify-center gap-2 text-gray-500 text-xs">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"
                  />
                </svg>

                Secure checkout
              </div>
            </div>

          </div>
        )}
      </main>

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}
