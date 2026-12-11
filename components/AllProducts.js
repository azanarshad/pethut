
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Cart from "./Cart";
import { products } from "../app/Data/Products.js";
import v from "../assets/I-1186.png";
import l from "../assets/LogoPaw.png";
import b from "../assets/I-239.png";
import AddedToCartDrawer from "./AddedToCartDrawer.js";

const ITEMS_PER_PAGE = 20;

// Convert prices like "£19.99" into numbers for filtering and sorting
const parsePrice = (price) => {
  if (typeof price === "number") return price;

  const parsed = Number(String(price ?? "").replace(/[^0-9.-]/g, ""));

  return Number.isFinite(parsed) ? parsed : 0;
};

// Compare text values without case sensitivity
const matchesText = (value, filter) => {
  if (!filter) return true;

  return String(value ?? "").trim().toLowerCase() ===
    String(filter).trim().toLowerCase();
};

export default function AllProducts({
  brand,
  category,
  badge,
  pet,
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  // Normalize products data
  const normalizedProducts = useMemo(() => {
    const list = Array.isArray(products) ? products : [];

    return list.map((item, idx) => {
      const productImage = item.images?.[0] || item.image || item.img || "";

      const imgSrc =
        typeof productImage === "string"
          ? productImage
          : productImage?.src || "";

      const numericPrice = parsePrice(item.price);
      const numericOldPrice =
        item.oldPrice != null ? parsePrice(item.oldPrice) : null;

      return {
        id: item.id ?? idx + 1,
        name: item.name || item.title || "Pet Product",
        brand: item.brand || "Paws & Co.",
        category: item.category || "General",
        petType: item.petType || item.pet || "All Pets",

        price: item.price,
        numericPrice,

        oldPrice: item.oldPrice ?? null,
        numericOldPrice,

        rating: Number(item.rating ?? 4.8),
        reviews: Number(item.reviews ?? item.reviewCount ?? 24),

        badge: item.badge || item.tag || "",

        inStock: item.inStock !== false,

        onSale: Boolean(
          item.onSale ||
            (numericOldPrice !== null &&
              numericOldPrice > numericPrice),
        ),

        image: imgSrc,
        raw: item,
      };
    });
  }, []);

  // Apply fixed page-level filters
  // Any prop that is not provided will be ignored
  const pageProducts = useMemo(() => {
    return normalizedProducts.filter((product) => {
      const matchesBrand = matchesText(product.brand, brand);
      const matchesCategory = matchesText(product.category, category);
      const matchesBadge = matchesText(product.badge, badge);
      const matchesPet = matchesText(product.petType, pet);

      return (
        matchesBrand &&
        matchesCategory &&
        matchesBadge &&
        matchesPet
      );
    });
  }, [normalizedProducts, brand, category, badge, pet]);

  // Filter states
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [selectedPet, setSelectedPet] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);

  // Draft filter states
  const [draftPet, setDraftPet] = useState("All");
  const [draftCategory, setDraftCategory] = useState("All");
  const [draftBrand, setDraftBrand] = useState("All");
  const [draftPriceRange, setDraftPriceRange] = useState("All");
  const [draftInStockOnly, setDraftInStockOnly] = useState(false);
  const [draftOnSaleOnly, setDraftOnSaleOnly] = useState(false);

  // Sort and pagination
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  // Reset filters when changing page-level props
  useEffect(() => {
    setSelectedPet("All");
    setSelectedCategory("All");
    setSelectedBrand("All");
    setPriceRange("All");
    setInStockOnly(false);
    setOnSaleOnly(false);

    setDraftPet("All");
    setDraftCategory("All");
    setDraftBrand("All");
    setDraftPriceRange("All");
    setDraftInStockOnly(false);
    setDraftOnSaleOnly(false);

    setCurrentPage(1);
    setIsFilterOpen(false);
  }, [brand, category, badge, pet]);

  // Dynamic filter options based on current page products
  const petOptions = useMemo(() => {
    const options = new Set(
      pageProducts.map((p) => p.petType).filter(Boolean),
    );

    return ["All", ...Array.from(options)];
  }, [pageProducts]);

  const categoryOptions = useMemo(() => {
    const options = new Set(
      pageProducts.map((p) => p.category).filter(Boolean),
    );

    return ["All", ...Array.from(options)];
  }, [pageProducts]);

  const brandOptions = useMemo(() => {
    const options = new Set(
      pageProducts.map((p) => p.brand).filter(Boolean),
    );

    return ["All", ...Array.from(options)];
  }, [pageProducts]);

  // Open filters
  const openFilterPopover = () => {
    setDraftPet(selectedPet);
    setDraftCategory(selectedCategory);
    setDraftBrand(selectedBrand);
    setDraftPriceRange(priceRange);
    setDraftInStockOnly(inStockOnly);
    setDraftOnSaleOnly(onSaleOnly);

    setIsFilterOpen((prev) => !prev);
  };

  // Apply filters
  const applyFilters = (e) => {
    e.preventDefault();

    setSelectedPet(draftPet);
    setSelectedCategory(draftCategory);
    setSelectedBrand(draftBrand);
    setPriceRange(draftPriceRange);
    setInStockOnly(draftInStockOnly);
    setOnSaleOnly(draftOnSaleOnly);

    setCurrentPage(1);
    setIsFilterOpen(false);
  };

  // Cancel filters
  const cancelFilters = () => {
    setDraftPet(selectedPet);
    setDraftCategory(selectedCategory);
    setDraftBrand(selectedBrand);
    setDraftPriceRange(priceRange);
    setDraftInStockOnly(inStockOnly);
    setDraftOnSaleOnly(onSaleOnly);

    setIsFilterOpen(false);
  };

  // Reset all interactive filters
  const resetAllFilters = () => {
    setSelectedPet("All");
    setSelectedCategory("All");
    setSelectedBrand("All");
    setPriceRange("All");
    setInStockOnly(false);
    setOnSaleOnly(false);

    setDraftPet("All");
    setDraftCategory("All");
    setDraftBrand("All");
    setDraftPriceRange("All");
    setDraftInStockOnly(false);
    setDraftOnSaleOnly(false);

    setCurrentPage(1);
  };

  // Filtered and sorted products
  const processedProducts = useMemo(() => {
    let result = [...pageProducts];

    if (selectedPet !== "All") {
      result = result.filter((p) => p.petType === selectedPet);
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand !== "All") {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    if (priceRange === "under-25") {
      result = result.filter((p) => p.numericPrice < 25);
    } else if (priceRange === "25-50") {
      result = result.filter(
        (p) => p.numericPrice >= 25 && p.numericPrice <= 50,
      );
    } else if (priceRange === "above-50") {
      result = result.filter((p) => p.numericPrice > 50);
    }

    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    if (onSaleOnly) {
      result = result.filter((p) => p.onSale);
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [
    pageProducts,
    selectedPet,
    selectedCategory,
    selectedBrand,
    priceRange,
    inStockOnly,
    onSaleOnly,
    sortBy,
  ]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(processedProducts.length / ITEMS_PER_PAGE),
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;

    return processedProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [processedProducts, safePage]);

  return (
    <section className="w-full max-w-[1380px] mx-auto px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 py-6 sm:py-8 bg-white">
      {/* Header */}
      <div className="relative flex flex-wrap items-center justify-between gap-4 mb-6">
        {/* Heading */}
        <div className="flex items-center gap-1.5">
          <h1 className="text-xl sm:text-2xl font-bold text-sixth tracking-tight">
            All Products
          </h1>

          {l?.src && (
            <img
              src={l.src}
              alt="Paw icon"
              className="w-5 h-5 object-contain -mt-2 select-none"
            />
          )}
        </div>

        {/* Filters and Sort */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Filters Button */}
          <button
            type="button"
            onClick={openFilterPopover}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-primary bg-white hover:bg-gray-50 text-xs sm:text-sm font-medium text-gray-700 transition cursor-pointer"
          >
            {b?.src && (
              <img
                src={b.src}
                alt="Filter icon"
                className="w-3.5 h-3.5 object-contain"
              />
            )}

            <span>Filters</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none pl-3.5 pr-8 py-2 rounded-lg border border-primary bg-white hover:bg-gray-50 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            {v?.src && (
              <img
                src={v.src}
                alt="Dropdown arrow"
                className="w-3 h-3 object-contain pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-70"
              />
            )}
          </div>
        </div>

        {/* Filter Popover */}
        {isFilterOpen && (
          <form
            onSubmit={applyFilters}
            className="absolute right-0 top-12 z-30 w-full max-w-[290px] sm:w-[290px] rounded-2xl border border-gray-100 bg-white p-4 shadow-xl"
          >
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-900">
                Filter Products
              </h2>

              <button
                type="button"
                onClick={cancelFilters}
                className="text-gray-400 hover:text-gray-700 text-sm px-1 cursor-pointer"
                aria-label="Close filters"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {/* Pet */}
              <div>
                <label className="block font-medium text-gray-600 mb-1">
                  Pet
                </label>

                <select
                  value={draftPet}
                  onChange={(e) => setDraftPet(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-gray-800 bg-white focus:outline-none focus:border-primary"
                >
                  {petOptions.map((petOption) => (
                    <option key={petOption} value={petOption}>
                      {petOption === "All" ? "All Pet Types" : petOption}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="block font-medium text-gray-600 mb-1">
                  Category
                </label>

                <select
                  value={draftCategory}
                  onChange={(e) => setDraftCategory(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-gray-800 bg-white focus:outline-none focus:border-primary"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Categories" : cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brand */}
              <div>
                <label className="block font-medium text-gray-600 mb-1">
                  Product Brand
                </label>

                <select
                  value={draftBrand}
                  onChange={(e) => setDraftBrand(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-gray-800 bg-white focus:outline-none focus:border-primary"
                >
                  {brandOptions.map((brandOption) => (
                    <option key={brandOption} value={brandOption}>
                      {brandOption === "All" ? "All Brands" : brandOption}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block font-medium text-gray-600 mb-1">
                  Price
                </label>

                <select
                  value={draftPriceRange}
                  onChange={(e) => setDraftPriceRange(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-gray-800 bg-white focus:outline-none focus:border-primary"
                >
                  <option value="All">Any Price</option>
                  <option value="under-25">Under £25</option>
                  <option value="25-50">£25 – £50</option>
                  <option value="above-50">Above £50</option>
                </select>
              </div>

              {/* Toggles */}
              <div className="pt-1 space-y-2.5">
                {/* In Stock */}
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftInStockOnly}
                    onClick={() =>
                      setDraftInStockOnly((value) => !value)
                    }
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
                      draftInStockOnly ? "bg-primary" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                        draftInStockOnly
                          ? "translate-x-4.5"
                          : "translate-x-1"
                      }`}
                    />
                  </button>

                  <span className="text-gray-700 font-medium">
                    In Stock Only
                  </span>
                </label>

                {/* On Sale */}
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftOnSaleOnly}
                    onClick={() =>
                      setDraftOnSaleOnly((value) => !value)
                    }
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
                      draftOnSaleOnly ? "bg-primary" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                        draftOnSaleOnly
                          ? "translate-x-4.5"
                          : "translate-x-1"
                      }`}
                    />
                  </button>

                  <span className="text-gray-700 font-medium">
                    On Sale
                  </span>
                </label>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={cancelFilters}
                className="px-3.5 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-primary hover:opacity-90 text-xs font-semibold text-white shadow-sm cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Products */}
      {paginatedProducts.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 py-14 px-4 text-center">
          <p className="text-sm sm:text-base font-medium text-gray-700">
            No products match your selected filters.
          </p>

          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-3 px-5 py-2 rounded-full bg-primary text-white text-xs sm:text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {paginatedProducts.map((product) => (
            <div key={product.id} className="w-full min-w-0">
              <Cart
                id={product.id}
                name={product.name}
                brand={product.brand}
                price={product.price}
                oldPrice={product.oldPrice}
                rating={product.rating}
                category={product.category}
                image={product.image}
                onAddToCart={() => handleAddToCart(product)}
              />
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {processedProducts.length > ITEMS_PER_PAGE && (
        <div className="mt-8 flex items-center justify-end gap-1.5 text-xs sm:text-sm">
          {/* Previous */}
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
            aria-label="Previous page"
          >
            ‹
          </button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold transition cursor-pointer ${
                  safePage === pageNum
                    ? "bg-primary text-white shadow-xs"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {pageNum}
              </button>
            ),
          )}

          {/* Next */}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
            aria-label="Next page"
          >
            ›
          </button>
        </div>
      )}

      {/* Added to Cart Drawer */}
      {showDrawer && selectedProduct && (
        <AddedToCartDrawer
          product={selectedProduct.raw || selectedProduct}
          image={selectedProduct.image}
          plan="hutpass"
          initialDealsMode={true}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </section>
  );
}
