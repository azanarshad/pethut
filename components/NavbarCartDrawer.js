
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const CART_STORAGE_KEY = "pethut-cart";

const getPrice = (value) => {
  if (typeof value === "number") return value;

  const parsed = Number(String(value ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatPrice = (value) =>
  `£${Number(value).toFixed(2)}`;

export default function NavbarCartDrawer({ onClose, items = [], onCartChange }) {
  const [cartItems, setCartItems] = useState(items);

  useEffect(() => {
    setCartItems(items);
  }, [items]);

  const updateCart = (updatedItems) => {
    setCartItems(updatedItems);

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
    } catch (error) {
      console.error("Unable to update cart:", error);
    }

    onCartChange?.(updatedItems);

    window.dispatchEvent(
      new CustomEvent("pethut-cart-updated", {
        detail: updatedItems,
      })
    );
  };

  const changeQuantity = (id, amount) => {
    const updated = cartItems
      .map((item) =>
        String(item.id) === String(id)
          ? { ...item, qty: Math.max(1, (item.qty || 1) + amount) }
          : item
      );

    updateCart(updated);
  };

  const removeItem = (id) => {
    updateCart(
      cartItems.filter((item) => String(item.id) !== String(id))
    );
  };

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + getPrice(item.price) * (item.qty || 1),
        0
      ),
    [cartItems]
  );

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
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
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

        {/* Products */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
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
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 border-b border-gray-100 pb-4"
                >
                  {/* Product Image */}
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-fifth p-2">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name || "Product"}
                        className="h-full w-full object-contain"
                      />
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
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove product"
                        className="shrink-0 text-xl leading-none text-gray-400 hover:text-red-500"
                      >
                        ×
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <div className="flex items-center gap-3 rounded-full border border-gray-200 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, -1)}
                          className="px-1 text-sm font-semibold text-gray-600"
                        >
                          −
                        </button>

                        <span className="min-w-4 text-center text-xs font-semibold">
                          {item.qty || 1}
                        </span>

                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, 1)}
                          className="px-1 text-sm font-semibold text-gray-600"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-bold text-gray-900">
                        {formatPrice(
                          getPrice(item.price) * (item.qty || 1)
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="shrink-0 border-t border-gray-200 bg-white px-5 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Subtotal</span>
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