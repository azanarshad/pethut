
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

const getPrice = (value) => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  const parsed = Number(
    String(value ?? "").replace(/[^0-9.]/g, "")
  );

  return Number.isFinite(parsed) ? parsed : 0;
};

const formatPrice = (value) =>
  `£${getPrice(value).toFixed(2)}`;

const normalizeCart = (items) =>
  Array.isArray(items) ? items : [];

export default function NavbarCartDrawer({
  onClose,
  items = [],
  onCartChange,
}) {
  const [cartItems, setCartItems] = useState(() =>
    normalizeCart(items)
  );

  const [loading, setLoading] = useState(false);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [error, setError] = useState("");

  // Update local cart and Navbar cart together.
  const syncCart = useCallback(
    (updatedItems) => {
      const safeItems = normalizeCart(updatedItems);

      setCartItems(safeItems);
      onCartChange?.(safeItems);
    },
    [onCartChange]
  );

  // Fetch cart from MongoDB.
  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/cart", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load your cart."
        );
      }

      const updatedItems = normalizeCart(data.cart);

      syncCart(updatedItems);

      return updatedItems;
    } catch (err) {
      console.error("Navbar Cart Drawer Error:", err);
      setError(err.message || "Unable to load your cart.");
      syncCart([]);

      return [];
    } finally {
      setLoading(false);
    }
  }, [syncCart]);

  // Keep drawer synchronized with Navbar and other components.
  useEffect(() => {
    syncCart(items);
  }, [items, syncCart]);

  useEffect(() => {
    fetchCart();

    const handleCartUpdate = (event) => {
      const updatedItems = event?.detail;

      if (Array.isArray(updatedItems)) {
        syncCart(updatedItems);
      } else {
        fetchCart();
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
  }, [fetchCart, syncCart]);

  // Change product quantity in MongoDB.
  const changeQuantity = async (item, amount) => {
    if (!item?.cartItemId) {
      setError("Unable to identify this cart item. Please refresh.");
      return;
    }

    const currentQuantity = Number(item.qty || 1);

    const newQuantity = Math.max(
      1,
      Math.min(99, currentQuantity + amount)
    );

    if (newQuantity === currentQuantity) {
      return;
    }

    try {
      setUpdatingItem(item.cartItemId);
      setError("");

      const response = await fetch(
        `/api/cart/${item.cartItemId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            qty: newQuantity,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update quantity."
        );
      }

      const updatedItems = normalizeCart(data.cart);

      syncCart(updatedItems);
    } catch (err) {
      console.error("Cart quantity update error:", err);
      setError(err.message || "Unable to update quantity.");
    } finally {
      setUpdatingItem(null);
    }
  };

  // Remove product from MongoDB.
  const removeItem = async (item) => {
    if (!item?.cartItemId) {
      setError("Unable to identify this cart item. Please refresh.");
      return;
    }

    try {
      setUpdatingItem(item.cartItemId);
      setError("");

      const response = await fetch(
        `/api/cart/${item.cartItemId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to remove product."
        );
      }

      const updatedItems = normalizeCart(data.cart);

      syncCart(updatedItems);
    } catch (err) {
      console.error("Remove cart item error:", err);
      setError(err.message || "Unable to remove product.");
    } finally {
      setUpdatingItem(null);
    }
  };

  // Always use a safe array.
  const safeCartItems = normalizeCart(cartItems);

  // Calculate subtotal.
  const subtotal = useMemo(() => {
    return safeCartItems.reduce(
      (total, item) =>
        total +
        getPrice(item?.price) * Number(item?.qty || 1),
      0
    );
  }, [safeCartItems]);

  // Calculate total quantity.
  const totalItems = useMemo(() => {
    return safeCartItems.reduce(
      (total, item) =>
        total + Math.max(0, Number(item?.qty || 1)),
      0
    );
  }, [safeCartItems]);

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your Cart"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[445px] flex-col overflow-hidden bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Your Cart
            </h2>

            <p className="mt-0.5 text-xs text-gray-500">
              {totalItems}{" "}
              {totalItems === 1 ? "item" : "items"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-gray-500 transition hover:bg-gray-100"
          >
            ×
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-5 mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </div>
        )}

        {/* Products */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading && safeCartItems.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-sm text-gray-500">
                Loading your cart...
              </p>
            </div>
          ) : safeCartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-3xl">
                🛒
              </div>

              <h3 className="text-base font-bold text-gray-900">
                Your cart is empty
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Looks like you haven't added any products yet.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {safeCartItems.map((item, index) => {
                const itemKey =
                  item.cartItemId ||
                  item.cartKey ||
                  item.id ||
                  index;

                const quantity = Number(item.qty || 1);
                const itemTotal =
                  getPrice(item.price) * quantity;

                const isUpdating =
                  updatingItem === item.cartItemId;

                return (
                  <div
                    key={itemKey}
                    className="flex gap-3 border-b border-gray-100 pb-4"
                  >
                    {/* Product Image */}
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-fifth p-2">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name || "Product"}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="text-xs text-gray-400">
                          No image
                        </span>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-gray-500">
                            {item.brand}
                          </p>

                          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-gray-900">
                            {item.name}
                          </h3>

                          {item.size && (
                            <p className="mt-1 text-xs text-gray-500">
                              Size: {item.size}
                            </p>
                          )}

                          {item.flavour && (
                            <p className="text-xs text-gray-500">
                              Flavour: {item.flavour}
                            </p>
                          )}

                          {item.plan && (
                            <p className="text-xs text-gray-500">
                              Plan:{" "}
                              {item.plan === "once"
                                ? "Buy Once"
                                : "HutPass"}
                            </p>
                          )}
                        </div>

                        {/* Remove Product */}
                        <button
                          type="button"
                          onClick={() => removeItem(item)}
                          disabled={isUpdating}
                          aria-label="Remove product"
                          className="shrink-0 text-xl leading-none text-gray-400 transition hover:text-red-500 disabled:opacity-40"
                        >
                          ×
                        </button>
                      </div>

                      {/* Quantity and Price */}
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <div className="flex items-center gap-3 rounded-full border border-gray-200 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => changeQuantity(item, -1)}
                            disabled={isUpdating || quantity <= 1}
                            aria-label="Decrease quantity"
                            className="px-1 text-sm font-semibold text-gray-600 disabled:opacity-40"
                          >
                            −
                          </button>

                          <span className="min-w-4 text-center text-xs font-semibold">
                            {quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => changeQuantity(item, 1)}
                            disabled={isUpdating || quantity >= 99}
                            aria-label="Increase quantity"
                            className="px-1 text-sm font-semibold text-gray-600 disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-sm font-bold text-gray-900">
                          {formatPrice(itemTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {safeCartItems.length > 0 && (
          <div className="shrink-0 border-t border-gray-200 bg-white px-5 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Subtotal
              </span>

              <span className="text-lg font-bold text-gray-900">
                {formatPrice(subtotal)}
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-500">
              Shipping and discounts calculated at checkout.
            </p>

            <div className="mt-4 flex gap-3">
              <Link
                href="/cart"
                onClick={onClose}
                className="flex-1 rounded-full border border-primary py-3 text-center text-sm font-semibold text-primary transition hover:bg-primary/5"
              >
                View Cart
              </Link>

              <Link
                href="/checkout"
                onClick={onClose}
                className="flex-1 rounded-full bg-primary py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
