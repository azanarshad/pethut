
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";
import AddedToCartDrawer from "@/components/AddedToCartDrawer";

import dealbg1 from "../assets/dealbg1.png";
import dealbg2 from "../assets/dealbg2.png";
import dealbg3 from "../assets/dealbg3.png";
import dealbg4 from "../assets/dealbg4.png";
import LogoPaw from "../assets/LogoPaw.png";

const CART_STORAGE_KEY = "pethut-cart";

const CATEGORY_CONFIG = [
  { key: "all", label: "All Deals", keywords: [] },
  { key: "food", label: "Food", keywords: ["food", "dry", "wet", "kibble"] },
  { key: "toys", label: "Toys", keywords: ["toy", "toys", "plush", "chew"] },
  { key: "treats", label: "Treats", keywords: ["treat", "treats", "biscuit", "snack"] },
  {
    key: "leashes",
    label: "Leashes & Apparel",
    keywords: ["leash", "leashes", "collar", "harness", "apparel", "coat", "clothes"],
  },
  {
    key: "beds",
    label: "Beds & Crates",
    keywords: ["bed", "beds", "crate", "crates", "mat", "cushion"],
  },
  {
    key: "bowls",
    label: "Bowls & Feeders",
    keywords: ["bowl", "bowls", "feeder", "feeders", "water", "fountain"],
  },
  {
    key: "supplements",
    label: "Supplements",
    keywords: ["supplement", "supplements", "health", "vitamin", "vitamins", "dental"],
  },
];

const PROMO_BANNERS = [
  {
    id: "promo-1",
    image: dealbg1,
    filterKey: "supplements",
    title: "30% Off Select Health",
    subtitle: "Supplements, Dental Care & Vitamins",
  },
  {
    id: "promo-2",
    image: dealbg2,
    filterKey: "toys",
    title: "Deals on Toys",
    subtitle: "Save 40% Off Best Sellers",
  },
  {
    id: "promo-3",
    image: dealbg3,
    filterKey: "beds",
    title: "Clearance on Beds",
    subtitle: "Last chance - up to 50% off",
  },
  {
    id: "promo-4",
    image: dealbg4,
    filterKey: "treats",
    title: "HutBuy Treats",
    subtitle: "Buy 3, save 25%",
  },
];

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "newest", label: "Newest" },
  { value: "best-selling", label: "Best Selling" },
  { value: "price-low", label: "Price: Low to high" },
  { value: "price-high", label: "Price: High to low" },
  { value: "most-reviewed", label: "Most Reviewed" },
];

function resolveImageSrc(img) {
  if (!img) return "";

  if (typeof img === "string") return img;

  if (Array.isArray(img) && img.length > 0) {
    return resolveImageSrc(img[0]);
  }

  if (typeof img === "object") {
    if (typeof img.src === "string" && img.src) return img.src;
    if (img.default) return resolveImageSrc(img.default);
    if (typeof img.url === "string" && img.url) return img.url;
  }

  return "";
}

function matchesCategoryKey(item, categoryKey) {
  if (categoryKey === "all") return true;

  const cfg = CATEGORY_CONFIG.find((c) => c.key === categoryKey);

  if (!cfg) return true;

  const combinedText = [
    item.filterCategory,
    item.rawCategory,
    item.name,
    item.description,
  ]
    .join(" ")
    .toLowerCase();

  return (
    combinedText.includes(categoryKey) ||
    cfg.keywords.some((kw) => combinedText.includes(kw))
  );
}

function normalizeProducts(rawList) {
  return rawList.map((item) => {
    const rawName = item?.name ?? item?.title ?? item?.productName ?? "";
    const rawBrand = item?.brand ?? item?.brandName ?? "";

    const rawImgCandidate =
      item?.image ??
      item?.img ??
      item?.imageSrc ??
      item?.imgSrc ??
      item?.thumbnail ??
      item?.photo ??
      item?.images ??
      item?.src ??
      "";

    const imageSrc = resolveImageSrc(rawImgCandidate);

    const priceVal = item?.price ?? item?.salePrice ?? item?.offerPrice ?? 0;

    const oldPriceVal =
      item?.oldPrice ??
      item?.compareAtPrice ??
      item?.originalPrice ??
      item?.wasPrice ??
      "";

    const numericPrice =
      typeof priceVal === "number"
        ? priceVal
        : parseFloat(String(priceVal).replace(/[^0-9.]/g, "")) || 0;

    const reviewsValue =
      item?.reviews ?? item?.reviewCount ?? item?.reviewsCount ?? 0;

    const numericReviews =
      typeof reviewsValue === "number"
        ? reviewsValue
        : parseInt(String(reviewsValue).replace(/[^0-9]/g, ""), 10) || 0;

    const rawCat = String(
      item?.filterCategory ??
        item?.section ??
        item?.type ??
        item?.category ??
        ""
    ).toLowerCase();

    return {
      ...item,

      id: String(item?._id ?? item?.id ?? ""),

      name: rawName,
      brand: rawBrand,

      price: priceVal,
      oldPrice: oldPriceVal,

      numericPrice,
      numericReviews,

      rating: item?.rating ?? "",

      category: String(item?.badge ?? item?.category ?? ""),
      rawCategory: String(item?.category ?? ""),

      filterCategory: rawCat,

      pet: String(
        item?.pet ?? item?.petType ?? item?.animal ?? "dog"
      ).toLowerCase(),

      hasActivePromo: Boolean(
        item?.hasActivePromo ?? item?.promo ?? false
      ),

      image: imageSrc,
    };
  }).filter((item) => item.id && item.name);
}

function getPaginationItems(current, total) {
  if (total <= 8) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = new Set([1, total, current - 1, current, current + 1]);

  const sorted = Array.from(pages)
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);

  const result = [];

  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push("...");
    }

    result.push(sorted[i]);
  }

  return result;
}

export default function Deals() {
  const [normalizedProducts, setNormalizedProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("relevance");
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const [petFilter, setPetFilter] = useState("all");
  const [dealTypeFilter, setDealTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [productTypeFilter, setProductTypeFilter] = useState("all");
  const [specialDietFilter, setSpecialDietFilter] = useState("all");
  const [lifestageFilter, setLifestageFilter] = useState("all");
  const [breedSizeFilter, setBreedSizeFilter] = useState("all");

  const [hasActivePromo, setHasActivePromo] = useState(false);
  const [currentlySponsored, setCurrentlySponsored] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerProduct, setDrawerProduct] = useState(null);

  // Fetch products from MongoDB
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setProductsLoading(true);

        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Products load nahi ho sake."
          );
        }

        const formattedProducts = normalizeProducts(
          result.products || []
        );

        setNormalizedProducts(formattedProducts);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Deals products error:", error);
          setNormalizedProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setProductsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  // Mobile screen detection
  useEffect(() => {
    const checkScreen = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth < 640);
      }
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Add product to cart and open drawer
  const handleAddToCart = (cartPayload) => {
    if (!cartPayload) return;

    try {
      const productId = String(
        cartPayload.id ?? cartPayload._id ?? ""
      );

      if (!productId) return;

      const existingRaw = localStorage.getItem(CART_STORAGE_KEY);

      const existingCart = existingRaw
        ? JSON.parse(existingRaw)
        : [];

      const cartArray = Array.isArray(existingCart)
        ? existingCart
        : [];

      const idx = cartArray.findIndex(
        (item) => String(item.id) === productId
      );

      let updatedCart;

      if (idx > -1) {
        updatedCart = cartArray.map((item, i) =>
          i === idx
            ? {
                ...item,
                qty: (Number(item.qty) || 1) + 1,
              }
            : item
        );
      } else {
        updatedCart = [
          ...cartArray,
          {
            id: productId,
            name: cartPayload.name,
            brand: cartPayload.brand,
            price: cartPayload.price,
            oldPrice: cartPayload.oldPrice,
            image: resolveImageSrc(
              cartPayload.image || cartPayload.images?.[0]
            ),
            qty: 1,
          },
        ];
      }

      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(updatedCart)
      );

      window.dispatchEvent(
        new CustomEvent("pethut-cart-updated", {
          detail: updatedCart,
        })
      );

      const image = resolveImageSrc(
        cartPayload.image || cartPayload.images?.[0]
      );

      setDrawerProduct({
        ...cartPayload,
        id: productId,
        image,
      });

      setDrawerOpen(true);

      setAddedFeedback(
        `${cartPayload.name} added to cart.`
      );

      setTimeout(() => setAddedFeedback(""), 2200);
    } catch (error) {
      console.error("Add to cart error:", error);

      setAddedFeedback(
        `${cartPayload.name} selected.`
      );
    }
  };

  const categoryTabsWithCounts = useMemo(() => {
    return CATEGORY_CONFIG.map((tab) => {
      const count = normalizedProducts.filter((item) =>
        matchesCategoryKey(item, tab.key)
      ).length;

      return {
        ...tab,
        count,
      };
    });
  }, [normalizedProducts]);

  const filteredProducts = useMemo(() => {
    const list = normalizedProducts.filter((item) => {
      if (!matchesCategoryKey(item, activeCategory)) {
        return false;
      }

      if (!matchesCategoryKey(item, categoryFilter)) {
        return false;
      }

      if (petFilter !== "all" && !item.pet.includes(petFilter)) {
        return false;
      }

      if (
        brandFilter !== "all" &&
        String(item.brand).toLowerCase() !== brandFilter.toLowerCase()
      ) {
        return false;
      }

      if (priceFilter === "under-25" && item.numericPrice >= 25) {
        return false;
      }

      if (
        priceFilter === "25-50" &&
        (item.numericPrice < 25 || item.numericPrice > 50)
      ) {
        return false;
      }

      if (priceFilter === "over-50" && item.numericPrice <= 50) {
        return false;
      }

      if (hasActivePromo && !item.hasActivePromo) {
        return false;
      }

      return true;
    });

    const sorted = [...list];

    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === "most-reviewed") {
      sorted.sort((a, b) => b.numericReviews - a.numericReviews);
    } else if (sortBy === "best-selling") {
      sorted.sort((a, b) =>
        String(b.category).toLowerCase().includes("best") ? 1 : -1
      );
    }

    return sorted;
  }, [
    normalizedProducts,
    activeCategory,
    categoryFilter,
    petFilter,
    brandFilter,
    priceFilter,
    hasActivePromo,
    sortBy,
  ]);

  const perPage = isMobile ? 6 : 15;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / perPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const visibleProducts = useMemo(() => {
    const start = (safePage - 1) * perPage;

    return filteredProducts.slice(start, start + perPage);
  }, [filteredProducts, safePage, perPage]);

  const activeTabObj =
    categoryTabsWithCounts.find(
      (t) => t.key === activeCategory
    ) || categoryTabsWithCounts[0];

  const activeSortObj =
    SORT_OPTIONS.find((s) => s.value === sortBy) ||
    SORT_OPTIONS[0];

  const logoPawSrc = resolveImageSrc(LogoPaw);

  const paginationItems = useMemo(
    () => getPaginationItems(safePage, totalPages),
    [safePage, totalPages]
  );

  const handleResetFilters = () => {
    setPetFilter("all");
    setDealTypeFilter("all");
    setCategoryFilter("all");
    setPriceFilter("all");
    setBrandFilter("all");
    setProductTypeFilter("all");
    setSpecialDietFilter("all");
    setLifestageFilter("all");
    setBreedSizeFilter("all");

    setHasActivePromo(false);
    setCurrentlySponsored(false);

    setActiveCategory("all");
    setCurrentPage(1);
    setFilterOpen(false);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      <div className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner title={"Deals"} subtitle={"Home / Deals"} />
      </div>

      <main className="w-full max-w-full flex-1 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 pt-6 pb-10">
        {/* Category Buttons */}
        <div className="flex sm:grid sm:grid-cols-4 lg:grid-cols-8 gap-2 w-full overflow-x-auto sm:overflow-visible pb-1.5 sm:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {categoryTabsWithCounts.map((tab) => {
            const isActive = activeCategory === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.key);
                  setCurrentPage(1);
                }}
                className={`shrink-0 sm:shrink sm:w-full inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 sm:px-2 py-1.5 text-[11px] font-semibold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-primary/50"
                }`}
              >
                <span className="whitespace-nowrap">
                  {tab.label}
                </span>

                <span
                  className={`text-[10px] font-normal shrink-0 whitespace-nowrap ${
                    isActive
                      ? "text-white/90"
                      : "text-gray-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Promo Banners */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {PROMO_BANNERS.map((banner) => {
            const bgSrc = resolveImageSrc(banner.image);

            return (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.filterKey);
                  setCurrentPage(1);
                }}
                className="group relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gray-100 text-left cursor-pointer"
              >
                {bgSrc ? (
                  <img
                    src={bgSrc}
                    alt={banner.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : null}

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent flex flex-col justify-end p-3.5 sm:p-4">
                  <h3 className="text-sm sm:text-base font-bold leading-tight text-white">
                    {banner.title}
                  </h3>

                  <p className="mt-0.5 text-[10px] sm:text-xs font-medium text-white/95">
                    {banner.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Section Heading + Filters & Sort */}
        <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <h2 className="text-lg sm:text-xl font-bold text-sixth whitespace-nowrap">
              {activeTabObj.label}
            </h2>

            {logoPawSrc ? (
              <img
                src={logoPawSrc}
                alt=""
                className="h-4 w-4 object-contain -mt-2 shrink-0"
              />
            ) : (
              <span
                className="text-primary text-sm shrink-0"
                aria-hidden="true"
              >
                🐾
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Filters Toggle */}
            <button
              type="button"
              onClick={() => {
                setFilterOpen((prev) => !prev);
                setSortOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:border-primary/50 whitespace-nowrap transition cursor-pointer"
            >
              <span className="text-[11px]">☰</span>
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setSortOpen((prev) => !prev);
                  setFilterOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:border-primary/50 whitespace-nowrap transition cursor-pointer"
              >
                <span className="text-gray-400 text-[11px]">
                  Sort by:
                </span>

                <span className="font-semibold text-gray-900">
                  {activeSortObj.label}
                </span>

                <span className="text-[10px] text-gray-400">
                  ⌄
                </span>
              </button>

              {sortOpen && (
                <div className="absolute right-0 mt-1.5 w-44 rounded-lg border border-gray-200 bg-white py-1 shadow-lg z-30">
                  {SORT_OPTIONS.map((opt) => {
                    const selected = opt.value === sortBy;

                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSortBy(opt.value);
                          setSortOpen(false);
                          setCurrentPage(1);
                        }}
                        className={`w-full px-3 py-1.5 text-left text-xs transition cursor-pointer ${
                          selected
                            ? "bg-primary text-white font-semibold"
                            : "text-gray-700 hover:bg-fifth/60"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Filter Products Panel */}
          {filterOpen && (
            <div className="absolute right-0 top-11 w-full max-w-xs sm:max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-xl z-40">
              <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
                <h3 className="text-xs font-bold text-sixth">
                  Filter Products
                </h3>

                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  aria-label="Close filters"
                  className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="mt-3 space-y-2.5 text-xs">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Pet
                  </label>

                  <select
                    value={petFilter}
                    onChange={(e) => setPetFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Pet Types</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Deal Type
                  </label>

                  <select
                    value={dealTypeFilter}
                    onChange={(e) => setDealTypeFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Deals</option>
                    <option value="clearance">Clearance</option>
                    <option value="bundle">Bundle & Save</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Category
                  </label>

                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Categories</option>
                    <option value="food">Food</option>
                    <option value="toys">Toys</option>
                    <option value="treats">Treats</option>
                    <option value="beds">Beds & Crates</option>
                    <option value="supplements">Supplements</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Price
                  </label>

                  <select
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">Any Price</option>
                    <option value="under-25">Under £25</option>
                    <option value="25-50">£25 – £50</option>
                    <option value="over-50">Over £50</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Brand
                  </label>

                  <select
                    value={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Brands</option>
                    <option value="Barkwell & Co.">
                      Barkwell & Co.
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Product Type
                  </label>

                  <select
                    value={productTypeFilter}
                    onChange={(e) => setProductTypeFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Products</option>
                    <option value="dry">Dry</option>
                    <option value="wet">Wet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Special Diet
                  </label>

                  <select
                    value={specialDietFilter}
                    onChange={(e) => setSpecialDietFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Products</option>
                    <option value="grain-free">Grain Free</option>
                    <option value="sensitive">Sensitive Stomach</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Lifestage
                  </label>

                  <select
                    value={lifestageFilter}
                    onChange={(e) => setLifestageFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Lifestages</option>
                    <option value="puppy">Puppy / Kitten</option>
                    <option value="adult">Adult</option>
                    <option value="senior">Senior</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Breed Size
                  </label>

                  <select
                    value={breedSizeFilter}
                    onChange={(e) => setBreedSizeFilter(e.target.value)}
                    className="w-full rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-800 outline-none focus:border-primary"
                  >
                    <option value="all">All Breed Sizes</option>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                {/* Toggles */}
                <div className="pt-1 space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHasActivePromo((prev) => !prev)
                    }
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[11px] text-gray-700">
                      Has Active Promo
                    </span>

                    <span
                      className={`h-4 w-7 rounded-full p-0.5 transition ${
                        hasActivePromo
                          ? "bg-primary"
                          : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`block h-3 w-3 rounded-full bg-white transition ${
                          hasActivePromo
                            ? "translate-x-3"
                            : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentlySponsored((prev) => !prev)
                    }
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[11px] text-gray-700">
                      Currently Sponsored
                    </span>

                    <span
                      className={`h-4 w-7 rounded-full p-0.5 transition ${
                        currentlySponsored
                          ? "bg-primary"
                          : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`block h-3 w-3 rounded-full bg-white transition ${
                          currentlySponsored
                            ? "translate-x-3"
                            : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="flex-1 rounded-md border border-gray-200 bg-white py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage(1);
                      setFilterOpen(false);
                    }}
                    className="flex-1 rounded-md bg-primary py-1.5 text-xs font-semibold text-white hover:opacity-95 cursor-pointer"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {addedFeedback && (
          <div className="mt-3 rounded-lg bg-fifth px-3.5 py-2 text-xs font-semibold text-gray-900">
            {addedFeedback}
          </div>
        )}

        {/* Products Grid */}
        {productsLoading ? (
          <div className="mt-8 py-10 text-center text-sm text-gray-500">
            Loading products...
          </div>
        ) : visibleProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center sm:justify-items-stretch">
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="w-full max-w-[300px] sm:max-w-none flex justify-center sm:block"
              >
                <Cart
                  id={product.id}
                  name={product.name}
                  brand={product.brand}
                  price={product.price}
                  oldPrice={product.oldPrice}
                  rating={product.rating}
                  category={product.category}
                  image={product.image}
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-gray-200 bg-fifth/40 p-8 text-center">
            <p className="text-sm font-semibold text-sixth">
              {normalizedProducts.length === 0
                ? "No products found in the database."
                : "No deals match the selected filters."}
            </p>

            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-3 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-8 flex flex-wrap items-center justify-center sm:justify-end gap-1.5 w-full">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() =>
              setCurrentPage((p) => Math.max(1, p - 1))
            }
            aria-label="Previous page"
            className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-md px-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            ‹
          </button>

          {paginationItems.map((item, idx) =>
            item === "..." ? (
              <span
                key={`dots-${idx}`}
                className="flex h-8 min-w-7 shrink-0 items-center justify-center px-1.5 text-xs text-gray-400 whitespace-nowrap select-none"
              >
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => setCurrentPage(item)}
                className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-md px-2.5 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  safePage === item
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((p) =>
                Math.min(totalPages, p + 1)
              )
            }
            aria-label="Next page"
            className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-md px-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            ›
          </button>
        </div>
      </main>

      {/* Add To Cart Drawer */}
      {drawerOpen && drawerProduct && (
        <AddedToCartDrawer
          product={drawerProduct}
          image={drawerProduct.image}
          qty={1}
          plan="hutpass"
          onClose={() => setDrawerOpen(false)}
        />
      )}

      <Footer />
    </div>
  );
}
