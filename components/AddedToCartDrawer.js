"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Cart from "./Cart";
import Vector from "../assets/Vector.png";
import leftarrow from "../assets/leftarrow.png";
import rightarrow from "../assets/rightarrow.png";

const toSrc = (img) => (typeof img === "string" ? img : img?.src ?? "");
const num = (v) => parseFloat(String(v ?? "").replace(/[^0-9.]/g, "")) || 0;
const fmt = (n) => `£${n.toFixed(2)}`;

/* Green Cart Icon matching header */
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

/* Solid Orange Tag Icon matching offers */
const TagIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-primary text-primary"
    aria-hidden="true"
  >
    <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
  </svg>
);

function getUnitPrices(item, activePlan) {
  const hutPass = item?.hutPass ?? {};
  const buyOnce = item?.buyOnce ?? {};

  const unit =
    activePlan === "hutpass"
      ? num(hutPass.thisOrder ?? item?.price)
      : num(buyOnce.price ?? item?.oldPrice ?? item?.price);

  const original = Math.max(
    unit,
    num(
      buyOnce.oldPrice ??
        item?.oldPrice ??
        buyOnce.price ??
        item?.price ??
        unit
    )
  );

  return { unit, original };
}

/* Horizontal row of Cart components with arrows + in-drawer selection/add */
function Row({ title, items, onPickProduct }) {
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
    ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  if (!items || items.length === 0) return null;

  const handleRowClickCapture = (e) => {
    const cardEl = e.target.closest("[data-drawer-product-id]");
    if (!cardEl) return;

    const pid = cardEl.getAttribute("data-drawer-product-id");
    const clickedProduct = items.find(
      (item) => String(item.id) === String(pid)
    );
    if (!clickedProduct) return;

    e.preventDefault();
    e.stopPropagation();
    onPickProduct(clickedProduct);
  };

  return (
    <section className="mt-5 sm:mt-6">
      <h4 className="text-sm font-bold leading-snug text-gray-800 sm:text-[15px]">
        {title}
      </h4>

      <div className="relative mt-3" onClickCapture={handleRowClickCapture}>
        <div
          ref={ref}
          onScroll={update}
          className="flex gap-3 overflow-x-auto scroll-smooth pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((p) => (
            <div
              key={p.id}
              data-drawer-product-id={p.id}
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
              />
            </div>
          ))}
        </div>

        {canLeft && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              scroll(-1);
            }}
            aria-label="Previous"
            className="absolute left-1.5 top-[38%] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            {leftarrow ? (
              <img
                src={toSrc(leftarrow)}
                alt=""
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-base font-bold leading-none">‹</span>
            )}
          </button>
        )}

        {canRight && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              scroll(1);
            }}
            aria-label="Next"
            className="absolute right-1.5 top-[38%] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-md transition-transform hover:scale-105 active:scale-95"
          >
            {rightarrow ? (
              <img
                src={toSrc(rightarrow)}
                alt=""
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-base font-bold leading-none">›</span>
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
  plan = "hutpass",
  qty = 1,
  image,
  onCartUpdate,
  initialDealsMode = false,
}) {
  const [hasAddedFromDrawer, setHasAddedFromDrawer] =
    useState(initialDealsMode);

  const [showAllDeals, setShowAllDeals] = useState(false);

  // MongoDB se products load honge
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Products load nahi ho sake.");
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
            stock: Number(item.stock || 0),
            sellerId: item.sellerId ? String(item.sellerId) : null,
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
    const [featuredItem, setFeaturedItem] = useState(() => ({
    id: product?.id ?? product?._id ?? "initial-item",
    name:
      product?.name ?? "Complete Chicken & Rice Adult Dry Dog Food, 12kg",
    image: toSrc(image ?? product?.image ?? product?.images?.[0]),
    price: product?.price ?? "9.50",
    oldPrice: product?.oldPrice ?? "10.50",
    hutPass: product?.hutPass,
    buyOnce: product?.buyOnce,
    offers: product?.offers,
    plan,
  }));

  const [cartItems, setCartItems] = useState(() => {
    const safeQty = Math.max(1, Number(qty) || 1);
    const base = {
      ...product,
      price: product?.price ?? "9.50",
      oldPrice: product?.oldPrice ?? "10.50",
    };

    const { unit, original } = getUnitPrices(base, plan);

    return [
      {
        id: product?.id ?? product?._id ?? "initial-item",
        name:
          product?.name ?? "Complete Chicken & Rice Adult Dry Dog Food, 12kg",
        image: toSrc(image ?? product?.image ?? product?.images?.[0]),
        qty: safeQty,
        unitPrice: unit > 0 ? unit : 9.5,
        originalPrice: original > 0 ? original : 10.5,
        plan,
      },
    ];
  });

  // Reset drawer whenever a new main product or mode is opened
  useEffect(() => {
    const safeQty = Math.max(1, Number(qty) || 1);
    const resolvedImg = toSrc(image ?? product?.image ?? product?.images?.[0]);

    const baseObj = {
      id: product?.id ?? product?._id ?? "initial-item",
      name:
        product?.name ?? "Complete Chicken & Rice Adult Dry Dog Food, 12kg",
      image: resolvedImg,
      price: product?.price ?? "9.50",
      oldPrice: product?.oldPrice ?? "10.50",
      hutPass: product?.hutPass,
      buyOnce: product?.buyOnce,
      offers: product?.offers,
      plan,
    };

    setHasAddedFromDrawer(initialDealsMode);
    setShowAllDeals(false);
    setFeaturedItem(baseObj);

    const { unit, original } = getUnitPrices(baseObj, plan);

    setCartItems([
      {
        id: baseObj.id,
        name: baseObj.name,
        image: resolvedImg,
        qty: safeQty,
        unitPrice: unit > 0 ? unit : 9.5,
        originalPrice: original > 0 ? original : 10.5,
        plan,
      },
    ]);
  }, [product?.id, product?._id, qty, plan, image, initialDealsMode]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && onClose) onClose();
    };

    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  useEffect(() => {
    if (typeof onCartUpdate === "function") {
      onCartUpdate(cartItems);
    }
  }, [cartItems, onCartUpdate]);

  // Triggered whenever user clicks any card/Add to Cart inside the drawer
  const handlePickProduct = (picked) => {
    if (!picked) return;

    const pickedImg = toSrc(picked?.image ?? picked?.images?.[0]);
    const itemPlan = picked?.hutPass ? "hutpass" : plan;

    const { unit, original } = getUnitPrices(picked, itemPlan);

    const safeUnit = unit > 0 ? unit : 9.5;
    const safeOrig = original > 0 ? original : safeUnit;

    // Switch to deals UI on first click and keep it on subsequent clicks
    setHasAddedFromDrawer(true);

    // Promote clicked product to top
    setFeaturedItem({
      ...picked,
      image: pickedImg,
      plan: itemPlan,
    });

    // Add or increment in cartItems
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (entry) => String(entry.id) === String(picked.id)
      );

      if (idx > -1) {
        const next = [...prev];

        next[idx] = {
          ...next[idx],
          qty: next[idx].qty + 1,
          image: next[idx].image || pickedImg,
        };

        return next;
      }

      return [
        ...prev,
        {
          id: picked.id,
          name: picked.name,
          image: pickedImg,
          qty: 1,
          unitPrice: safeUnit,
          originalPrice: safeOrig,
          plan: itemPlan,
        },
      ];
    });
  };

  const totalItemsCount = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + (Number(item.qty) || 1),
        0
      ),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) =>
          sum +
          (Number(item.unitPrice) || 0) * (Number(item.qty) || 1),
        0
      ),
    [cartItems]
  );

  const originalSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) =>
          sum +
          (Number(item.originalPrice) || Number(item.unitPrice) || 0) *
            (Number(item.qty) || 1),
        0
      ),
    [cartItems]
  );

  const freeShippingThreshold = 40;

  const shippingProgress =
    subtotal >= freeShippingThreshold || subtotal > 0
      ? 100
      : Math.min(100, (subtotal / freeShippingThreshold) * 100);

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

  const pool = useMemo(() => {
    const list = Array.isArray(products) ? products : [];

    const filtered = list.filter(
      (p) => String(p.id) !== String(featuredItem?.id)
    );

    return filtered.length ? filtered : list;
  }, [products, featuredItem?.id]);

  const firstRowItems = pool.slice(0, 15);
  const secondRowItems = [...pool].reverse().slice(0, 15);
  const extraDealsItems = pool.slice(15, 30);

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
        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          {/* Top Header */}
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
              className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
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

          {/* Active Product Info */}
          <div className="mt-3 flex items-start gap-3.5 sm:gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FDF5E8] p-2 sm:h-24 sm:w-24">
              {featuredItem?.image ? (
                <img
                  src={featuredItem.image}
                  alt={featuredItem?.name ?? "Product"}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="h-full w-full rounded-lg bg-[#F7E8D0]" />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-xs font-bold leading-snug text-gray-900 sm:text-[13.5px]">
                {featuredItem?.name ??
                  "Complete Chicken & Rice Adult Dry Dog Food, 12kg"}
              </p>

              <div className="space-y-1.5">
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
            </div>
          </div>

          {/* MODE 1: EXISTING INITIAL UI */}
          {!hasAddedFromDrawer ? (
            <>
              {/* Orange-Bordered Hut Pass Info Box */}
              {showHutPassBox && (
                <div className="mt-4 rounded-xl border border-primary/60 bg-white px-3.5 py-2.5 text-[11px] leading-relaxed text-gray-600 sm:px-4 sm:py-3 sm:text-xs">
                  <span className="font-bold text-gray-900">
                    {featuredItem?.hutPass?.saveText ?? "Saving 35% (up to £40)"}
                  </span>{" "}
                  on your first Hut Pass order. Choose delivery frequency at
                  checkout.
                </div>
              )}

              {/* Free Shipping Progress Bar */}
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

              {/* Price Summary */}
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

              {/* Cart & Checkout CTAs */}
              <div className="mt-3.5 flex gap-3">
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="flex-1 rounded-full border border-primary bg-white py-2.5 text-center text-xs font-semibold text-primary transition-colors hover:bg-primary/5 sm:text-sm"
                >
                  Cart
                </Link>

                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex-1 rounded-full bg-primary py-2.5 text-center text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:text-sm"
                >
                  Proceed to Checkout
                </Link>
              </div>

              {/* Existing Recommendation Rows */}
              <Row
                title="Pet lovers also shopped for"
                items={firstRowItems}
                onPickProduct={handlePickProduct}
              />

              <Row
                title="Pet lovers also bought"
                items={secondRowItems}
                onPickProduct={handlePickProduct}
              />
            </>
          ) : (
            /* MODE 2: DEALS & MULTI-ITEM UI */
            <>
              <Row
                title="New customers only: Spend £40+ to get 15% off + free shipping with code WELCOME"
                items={firstRowItems}
                onPickProduct={handlePickProduct}
              />

              <Row
                title="Spend £40 ON PetHut. Get £15% eGC with code PETHUT"
                items={secondRowItems}
                onPickProduct={handlePickProduct}
              />

              {showAllDeals && extraDealsItems.length > 0 && (
                <Row
                  title="More eligible deal items"
                  items={extraDealsItems}
                  onPickProduct={handlePickProduct}
                />
              )}

              {/* See all deals CTA */}
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllDeals((v) => !v)}
                  className="rounded-full bg-primary px-6 py-2 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
                >
                  {showAllDeals ? "Show fewer deals" : "See all deals"}
                </button>
              </div>

              {/* Terms and Conditions */}
              <div className="mt-5 border-t border-gray-100 pt-3.5 text-[10px] leading-relaxed text-gray-500">
                <p className="mb-1 text-xs font-semibold text-gray-700">
                  Terms and Conditions
                </p>

                <p>
                  New Customers Only: Spend £40+ to get 15% off + free shipping
                  with code WELCOME. Offer valid on select PetHut appliances
                  only. Must add £40.00 or more of eligible items to cart and
                  enter code WELCOME to receive discount. Limit 1 use per order,
                  limit 1 each per customer. Discount applied at checkout with
                  qualifying purchase. Customer must be logged into a PetHut
                  account to view all applicable promotions. Brand exclusions
                  apply. Subject to Chewy Terms and Conditions. Valid while
                  supplies last.
                </p>

                <p className="mt-2">
                  Spend £40 On PetHut. Get £15% eGC with code PETHUT. Receive
                  $10 off select items in cart and enter code OMWY for eGC. Card
                  to be added at checkout. Offer valid at checkout with
                  qualifying purchase and logs mutually exclusive per Pet Hut
                  account while your order ships. Customer must be logged into
                  account to see applicable promotions. Gift Cards cannot be
                  returned, refunded or redeemed for cash except as required by
                  law. Promotion is not exclusive with existing Chewy promotions.
                  Limit 1 eGC per order per customer. Valid through 12.31.26 at
                  11:59 PM ET, while supplies last. Subject to Terms.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Sticky Bottom Footer (Deals / Multi-item UI) */}
        {hasAddedFromDrawer && (
          <div className="shrink-0 border-t border-gray-200 bg-white px-4 pb-4 pt-2.5 sm:px-5">
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <span>
                Your order ships{" "}
                <strong className="font-extrabold text-gray-900">FREE</strong>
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
                className="flex-1 rounded-full border border-primary bg-white py-2.5 text-center text-xs font-semibold text-primary transition-colors hover:bg-primary/5 sm:text-sm"
              >
                Cart
              </Link>

              <Link
                href="/checkout"
                onClick={onClose}
                className="flex-1 rounded-full bg-primary py-2.5 text-center text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:text-sm"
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