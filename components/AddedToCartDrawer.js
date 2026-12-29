
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Cart from "./Cart";
import Vector from "../assets/Vector.png";
import leftarrow from "../assets/leftarrow.png";
import rightarrow from "../assets/rightarrow.png";

const toSrc = (img) =>
  typeof img === "string" ? img : img?.src ?? "";

const num = (v) =>
  parseFloat(String(v ?? "").replace(/[^0-9.]/g, "")) || 0;

const fmt = (n) => `£${n.toFixed(2)}`;

const getItemPrice = (item) =>
  num(item?.price ?? item?.unitPrice ?? 0);

const getOriginalPrice = (item) =>
  Math.max(
    getItemPrice(item),
    num(item?.oldPrice ?? item?.originalPrice ?? item?.price)
  );

/* Green Cart Icon */
const GreenCartIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5 shrink-0 fill-none stroke-[#28A745]"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="9" cy="20" r="1.4" className="fill-[#28A745] stroke-none" />
    <circle cx="18" cy="20" r="1.4" className="fill-[#28A745] stroke-none" />
    <path d="M2.5 3.5h2.4l2.2 11.2a1.6 1.6 0 0 0 1.6 1.3h8.8a1.6 1.6 0 0 0 1.5-1.2l1.6-6.8H6.1" />
  </svg>
);

/* Orange Tag Icon */
const TagIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-primary text-primary"
    aria-hidden="true"
  >
    <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
  </svg>
);

/* Recommendation Row */
function Row({ title, items, onPickProduct, disabled }) {
  const ref = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = () => {
    const el = ref.current;
    if (!el) return;

    setCanLeft(el.scrollLeft > 5);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, [items]);

  const scroll = (dir) =>
    ref.current?.scrollBy({
      left: dir * 320,
      behavior: "smooth",
    });

  if (!items?.length) return null;

  return (
    <section className="mt-5 sm:mt-6">
      <h4 className="text-sm font-bold leading-snug text-gray-800 sm:text-[15px]">
        {title}
      </h4>

      <div className="relative mt-3">
        <div
          ref={ref}
          onScroll={update}
          className="flex gap-3 overflow-x-auto scroll-smooth pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((p) => (
            <div
              key={p.id}
              className="w-[164px] shrink-0 cursor-pointer rounded-xl transition-transform hover:-translate-y-0.5 sm:w-[180px]"
            >
              <Cart
                id={p.id}
                name={p.name}
                brand={p.brand}
                price={p.price}
                oldPrice={p.oldPrice}
                rating={p.rating}
                reviews={p.reviews}
                category={p.category}
                image={p.image ?? p.images?.[0]}
                hutPass={p.hutPass}
                onAddToCart={() => onPickProduct(p)}
                onSelect={() => onPickProduct(p)}
                disabled={disabled}
              />
            </div>
          ))}
        </div>

        {canLeft && (
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous"
            className="absolute left-1.5 top-[38%] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-md"
          >
            {leftarrow ? (
              <img
                src={toSrc(leftarrow)}
                alt=""
                className="h-full w-full object-contain"
              />
            ) : (
              "‹"
            )}
          </button>
        )}

        {canRight && (
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next"
            className="absolute right-1.5 top-[38%] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-md"
          >
            {rightarrow ? (
              <img
                src={toSrc(rightarrow)}
                alt=""
                className="h-full w-full object-contain"
              />
            ) : (
              "›"
            )}
          </button>
        )}
      </div>
    </section>
  );
}

export default function AddedToCartDrawer({
  onClose,
  product,
  plan = "once",
  qty = 1,
  image,
  size = "",
  flavour = "",
  hutPassChoice = "",
  onCartUpdate,
  initialDealsMode = false,
}) {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  const [hasAddedFromDrawer, setHasAddedFromDrawer] =
    useState(initialDealsMode);

  const [showAllDeals, setShowAllDeals] = useState(false);

  // Recommendations show/hide state
  const [showRecommendations, setShowRecommendations] = useState(false);

  const [featuredItem, setFeaturedItem] = useState(null);

  const [cartLoading, setCartLoading] = useState(true);
  const [addingProduct, setAddingProduct] = useState(false);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [cartError, setCartError] = useState("");

  const mainProductAddedRef = useRef(false);

  /* API helper */
  const cartRequest = async (url, options = {}) => {
    const response = await fetch(url, {
      ...options,
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const result = await response.json();

    if (response.status === 401) {
      throw new Error("Please login to use your cart.");
    }

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Cart request failed.");
    }

    return result;
  };

  /* Keep cart synchronized */
  const syncCart = (updatedItems) => {
    const safeItems = Array.isArray(updatedItems) ? updatedItems : [];

    setCartItems(safeItems);
    onCartUpdate?.(safeItems);

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("pethut-cart-updated", {
          detail: safeItems,
        })
      );
    }
  };

  /* Load cart and add main product */
  useEffect(() => {
    let cancelled = false;

    const loadCartAndAddProduct = async () => {
      setCartLoading(true);
      setCartError("");

      try {
        const result = await cartRequest("/api/cart");

        if (cancelled) return;

        setCartItems(result.cart || []);

        const id = String(product?.id ?? product?._id ?? "");

        const featured = {
          ...product,
          id,
          name: product?.name ?? "Product",
          image: toSrc(image ?? product?.image ?? product?.images?.[0]),
          plan,
        };

        setFeaturedItem(featured);
        setHasAddedFromDrawer(initialDealsMode);
        setShowAllDeals(false);
        setShowRecommendations(false);

        if (!mainProductAddedRef.current && id) {
          mainProductAddedRef.current = true;
          setAddingProduct(true);

          try {
            const addResult = await cartRequest("/api/cart", {
              method: "POST",
              body: JSON.stringify({
                productId: id,
                size,
                flavour,
                plan,
                hutPassChoice,
                qty: Math.max(1, Number(qty) || 1),
              }),
            });

            if (cancelled) return;

            syncCart(addResult.cart || []);
          } finally {
            if (!cancelled) {
              setAddingProduct(false);
            }
          }
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Cart loading error:", error);
          setCartError(error.message || "Unable to load your cart.");
        }
      } finally {
        if (!cancelled) {
          setCartLoading(false);
        }
      }
    };

    loadCartAndAddProduct();

    return () => {
      cancelled = true;
    };
  }, [
    product,
    image,
    plan,
    qty,
    size,
    flavour,
    hutPassChoice,
    initialDealsMode,
  ]);

  /* Listen for cart updates */
  useEffect(() => {
    const handleCartUpdated = (event) => {
      if (Array.isArray(event.detail)) {
        setCartItems(event.detail);
      }
    };

    window.addEventListener("pethut-cart-updated", handleCartUpdated);

    return () => {
      window.removeEventListener("pethut-cart-updated", handleCartUpdated);
    };
  }, []);

  /* Load recommendations */
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Products could not load.");
        }

        const formattedProducts = (result.products || [])
          .filter((item) => item.isActive !== false)
          .map((item) => ({
            ...item,
            id: String(item._id || item.id),
            _id: String(item._id || item.id),
            image: item.image || item.images?.[0] || "",
            images: Array.isArray(item.images) ? item.images : [],
            price: item.price ?? 0,
            oldPrice: item.oldPrice ?? item.price ?? 0,
            rating: Number(item.rating || 0),
            reviews: Number(item.reviews || 0),
            hutPass: item.hutPass || {},
            buyOnce: item.buyOnce || {},
            offers: Array.isArray(item.offers) ? item.offers : [],
          }));

        setProducts(formattedProducts);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("AddedToCartDrawer products fetch error:", error);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  /* Close with Escape and lock background scroll */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  /* Notify parent when cart changes */
  useEffect(() => {
    onCartUpdate?.(cartItems);
  }, [cartItems, onCartUpdate]);

  /* Add recommendation to cart */
  const handlePickProduct = async (picked) => {
    if (!picked || addingProduct) return;

    const pickedId = String(picked.id || picked._id || "");

    if (!pickedId) return;

    setAddingProduct(true);
    setCartError("");

    try {
      const result = await cartRequest("/api/cart", {
        method: "POST",
        body: JSON.stringify({
          productId: pickedId,
          size: picked.defaultSize ?? picked.sizes?.[0] ?? "",
          flavour: picked.defaultFlavour ?? picked.flavours?.[0] ?? "",
          plan: "once",
          hutPassChoice: "",
          qty: 1,
        }),
      });

      syncCart(result.cart || []);

      setFeaturedItem({
        ...picked,
        image: toSrc(picked.image ?? picked.images?.[0]),
        plan: "once",
      });

      setHasAddedFromDrawer(true);
    } catch (error) {
      console.error("Recommendation add error:", error);
      setCartError(error.message || "Unable to add this product.");
    } finally {
      setAddingProduct(false);
    }
  };

  /* Change quantity */
  const changeQuantity = async (item, amount) => {
    if (!item?.cartItemId) {
      setCartError("Unable to identify this cart item. Please refresh.");
      return;
    }

    const currentQuantity = Number(item.qty || 1);
    const newQuantity = Math.max(1, Math.min(99, currentQuantity + amount));

    if (newQuantity === currentQuantity) return;

    try {
      setUpdatingItem(item.cartItemId);
      setCartError("");

      const result = await cartRequest(
        `/api/cart/${item.cartItemId}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            qty: newQuantity,
          }),
        }
      );

      syncCart(result.cart || []);
    } catch (error) {
      console.error("Cart quantity update error:", error);
      setCartError(error.message || "Unable to update quantity.");
    } finally {
      setUpdatingItem(null);
    }
  };

  /* Remove product */
  const removeItem = async (item) => {
    if (!item?.cartItemId) {
      setCartError("Unable to identify this cart item. Please refresh.");
      return;
    }

    try {
      setUpdatingItem(item.cartItemId);
      setCartError("");

      const result = await cartRequest(
        `/api/cart/${item.cartItemId}`,
        {
          method: "DELETE",
        }
      );

      syncCart(result.cart || []);
    } catch (error) {
      console.error("Remove cart item error:", error);
      setCartError(error.message || "Unable to remove product.");
    } finally {
      setUpdatingItem(null);
    }
  };

  /* Cart calculations */
  const totalItemsCount = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + Number(item.qty || 1),
        0
      ),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) =>
          sum + getItemPrice(item) * Number(item.qty || 1),
        0
      ),
    [cartItems]
  );

  const originalSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) =>
          sum + getOriginalPrice(item) * Number(item.qty || 1),
        0
      ),
    [cartItems]
  );

  const freeShippingThreshold = 40;

  const shippingProgress = Math.min(
    100,
    (subtotal / freeShippingThreshold) * 100
  );

  const offers = featuredItem?.offers?.length
    ? featuredItem.offers
    : [
        {
          text: "New customers only: Spend £40+ to get 15% off + free shipping with code WELCOME.",
        },
        {
          text: "Spend £40 On PetHut. Get £15% eGC with code PETHUT.",
        },
      ];

  const showHutPassBox =
    !hasAddedFromDrawer &&
    (plan === "hutpass" || Boolean(featuredItem?.hutPass));

  /* Exclude products already in cart */
  const pool = useMemo(() => {
    const cartIds = new Set(
      cartItems.map((item) =>
        String(item.productId ?? item.product?._id ?? item.id ?? "")
      )
    );

    return (Array.isArray(products) ? products : []).filter(
      (p) => !cartIds.has(String(p.id))
    );
  }, [products, cartItems]);

  const firstRowItems = pool.slice(0, 15);
  const secondRowItems = [...pool].reverse().slice(0, 15);
  const extraDealsItems = pool.slice(15, 30);

  /* Show recommendations button */
  const RecommendationsButton = () => (
    <button
      type="button"
      onClick={() => setShowRecommendations(true)}
      className="mt-5 w-full rounded-full border border-primary bg-white py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
    >
      Show More
    </button>
  );

  /* Hide recommendations button */
  const HideRecommendationsButton = () => (
    <button
      type="button"
      onClick={() => {
        setShowRecommendations(false);
        setShowAllDeals(false);
      }}
      className="mt-4 w-full rounded-full border border-primary bg-white py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
    >
      Show Less
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/50 backdrop-blur-[1px] transition-opacity"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Added to Cart"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[445px] flex-col overflow-hidden bg-white shadow-2xl"
      >
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Header */}
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-2.5">
              <GreenCartIcon />
              <h3 className="text-base font-bold tracking-tight text-[#28A745] sm:text-lg">
                Added to Cart
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Errors */}
          {cartError && (
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
              {cartError}
            </div>
          )}

          {/* HutPass information */}
          {showHutPassBox && (
            <div className="mt-3 rounded-xl border border-primary/60 bg-white px-3.5 py-2.5 text-[11px] leading-relaxed text-gray-600 sm:px-4 sm:py-3 sm:text-xs">
              <span className="font-bold text-gray-900">
                {featuredItem?.hutPass?.saveText ?? "Saving 35% (up to £40)"}
              </span>{" "}
              on your first Hut Pass order. Choose delivery frequency at checkout.
            </div>
          )}

          {/* CART PRODUCTS */}
          <div className="mt-3 border-t border-gray-100 pt-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-bold text-gray-900">
                Your Cart
              </h4>

              <span className="text-xs text-gray-500">
                {totalItemsCount}{" "}
                {totalItemsCount === 1 ? "item" : "items"}
              </span>
            </div>

            {cartLoading && cartItems.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-sm text-gray-500">
                  Loading your cart...
                </p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="rounded-xl bg-gray-50 px-4 py-6 text-center">
                <p className="text-sm font-semibold text-gray-700">
                  Your cart is empty
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Add a product to see it here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item, index) => {
                  const itemKey =
                    item.cartItemId ||
                    item.cartKey ||
                    item.id ||
                    index;

                  const quantity = Number(item.qty || 1);
                  const itemTotal = getItemPrice(item) * quantity;
                  const isUpdating = updatingItem === item.cartItemId;

                  return (
                    <div
                      key={itemKey}
                      className="flex gap-3 border-b border-gray-100 pb-4"
                    >
                      {/* Product Image */}
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-fifth p-2">
                        {item.image ? (
                          <img
                            src={toSrc(item.image)}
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
                                {item.plan === "once" ? "Buy Once" : "HutPass"}
                              </p>
                            )}
                          </div>

                          {/* Remove Product */}
                          <button
                            type="button"
                            onClick={() => removeItem(item)}
                            disabled={isUpdating}
                            aria-label={`Remove ${item.name || "product"}`}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl leading-none text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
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
                            {fmt(itemTotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Offer information */}
          <div className="mt-4 space-y-2">
            {offers.map((o, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-[11px] leading-snug text-gray-500"
              >
                <TagIcon />
                <span>{o.text}</span>
              </div>
            ))}
          </div>

          {/* Initial mode */}
          {!hasAddedFromDrawer ? (
            <>
              {/* Free shipping */}
              <div className="mt-4 border-t border-gray-200 pt-3.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600 sm:text-[13px]">
                  <span>
                    Your order ships{" "}
                    <strong className="font-extrabold text-gray-900">
                      FREE
                    </strong>
                  </span>

                  {Vector && (
                    <img
                      src={toSrc(Vector)}
                      alt="Free shipping"
                      className="h-4 w-auto object-contain"
                    />
                  )}
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Subtotal */}
              <div className="mt-3 flex items-baseline justify-end gap-2">
                <span className="text-base font-extrabold text-gray-900 sm:text-lg">
                  {fmt(subtotal)}
                </span>

                {originalSubtotal > subtotal && (
                  <span className="text-xs text-gray-400 line-through sm:text-sm">
                    {fmt(originalSubtotal)}
                  </span>
                )}
              </div>

              {/* Buttons */}
              <div className="mt-3.5 flex gap-3">
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="flex-1 rounded-full border border-primary bg-white py-2.5 text-center text-xs font-semibold text-primary hover:bg-primary/5 sm:text-sm"
                >
                  Cart
                </Link>

                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex-1 rounded-full bg-primary py-2.5 text-center text-xs font-semibold text-white hover:opacity-90 sm:text-sm"
                >
                  Proceed to Checkout
                </Link>
              </div>

              {/* Recommendations Toggle */}
              {!showRecommendations ? (
                <RecommendationsButton />
              ) : (
                <>
                  <Row
                    title="Pet lovers also shopped for"
                    items={firstRowItems}
                    onPickProduct={handlePickProduct}
                    disabled={addingProduct}
                  />

                  <Row
                    title="Pet lovers also bought"
                    items={secondRowItems}
                    onPickProduct={handlePickProduct}
                    disabled={addingProduct}
                  />

                  <HideRecommendationsButton />
                </>
              )}
            </>
          ) : (
            /* Deals mode */
            <>
              {/* Recommendations Toggle */}
              {!showRecommendations ? (
                <RecommendationsButton />
              ) : (
                <>
                  <Row
                    title="New customers only: Spend £40+ to get 15% off + free shipping with code WELCOME"
                    items={firstRowItems}
                    onPickProduct={handlePickProduct}
                    disabled={addingProduct}
                  />

                  <Row
                    title="Spend £40 ON PetHut. Get £15% eGC with code PETHUT"
                    items={secondRowItems}
                    onPickProduct={handlePickProduct}
                    disabled={addingProduct}
                  />

                  {showAllDeals && extraDealsItems.length > 0 && (
                    <Row
                      title="More eligible deal items"
                      items={extraDealsItems}
                      onPickProduct={handlePickProduct}
                      disabled={addingProduct}
                    />
                  )}

                  <div className="mt-4 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllDeals((v) => !v)}
                      className="rounded-full bg-primary px-6 py-2 text-xs font-semibold text-white hover:opacity-90"
                    >
                      {showAllDeals ? "Show fewer deals" : "See all deals"}
                    </button>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-3.5 text-[10px] leading-relaxed text-gray-500">
                    <p className="mb-1 text-xs font-semibold text-gray-700">
                      Terms and Conditions
                    </p>

                    <p>
                      New Customers Only: Spend £40+ to get 15% off + free
                      shipping with code WELCOME. Offer valid on select
                      PetHut appliances only. Must add £40.00 or more of
                      eligible items to cart and enter code WELCOME to
                      receive discount. Limit 1 use per order, limit 1
                      each per customer. Discount applied at checkout
                      with qualifying purchase. Customer must be logged
                      into a PetHut account to view all applicable
                      promotions. Brand exclusions apply. Subject to
                      Chewy Terms and Conditions. Valid while supplies last.
                    </p>

                    <p className="mt-2">
                      Spend £40 On PetHut. Get £15% eGC with code PETHUT.
                      Receive $10 off select items in cart and enter code
                      OMWY for eGC. Card to be added at checkout. Offer
                      valid at checkout with qualifying purchase and logs
                      mutually exclusive per Pet Hut account while your
                      order ships. Customer must be logged into account to
                      see applicable promotions. Gift Cards cannot be
                      returned, refunded or redeemed for cash except as
                      required by law. Promotion is not exclusive with
                      existing Chewy promotions. Limit 1 eGC per order per
                      customer. Valid through 12.31.26 at 11:59 PM ET,
                      while supplies last. Subject to Terms.
                    </p>
                  </div>

                  <HideRecommendationsButton />
                </>
              )}
            </>
          )}
        </div>

        {/* Sticky Footer */}
        {hasAddedFromDrawer && (
          <div className="shrink-0 border-t border-gray-200 bg-white px-4 pb-4 pt-2.5 sm:px-5">
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <span>
                Your order ships{" "}
                <strong className="font-extrabold text-gray-900">
                  FREE
                </strong>
              </span>

              {Vector && (
                <img
                  src={toSrc(Vector)}
                  alt="Free shipping"
                  className="h-4 w-auto object-contain"
                />
              )}
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <span className="text-xs text-gray-500">
                Subtotal ({totalItemsCount}{" "}
                {totalItemsCount === 1 ? "item" : "items"}):
              </span>

              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-extrabold text-gray-900 sm:text-lg">
                  {fmt(subtotal)}
                </span>

                {originalSubtotal > subtotal && (
                  <span className="text-xs text-gray-400 line-through">
                    {fmt(originalSubtotal)}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 flex gap-3">
              <Link
                href="/cart"
                onClick={onClose}
                className="flex-1 rounded-full border border-primary bg-white py-2.5 text-center text-xs font-semibold text-primary hover:bg-primary/5 sm:text-sm"
              >
                Cart
              </Link>

              <Link
                href="/checkout"
                onClick={onClose}
                className="flex-1 rounded-full bg-primary py-2.5 text-center text-xs font-semibold text-white hover:opacity-90 sm:text-sm"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
