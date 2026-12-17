
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Cart from "./Cart";
import v from "../assets/I-1186.png";
import l from "../assets/LogoPaw.png";
import b from "../assets/I-239.png";
import AddedToCartDrawer from "./AddedToCartDrawer.js";

const ITEMS_PER_PAGE = 20;

const LIFESTAGE_OPTIONS = ["Puppy", "Adult", "Senior"];
const CATEGORY_OPTIONS = ["Food", "Grooming", "Toys & Play"];

const PRICE_OPTIONS = [
  { value: "under-10", label: "Less than £10" },
  { value: "10-20", label: "£10 to £20" },
  { value: "20-30", label: "£20 to £30" },
  { value: "30-40", label: "£30 to £40" },
  { value: "50-75", label: "£50 to £75" },
  { value: "75-100", label: "£75 to £100" },
  { value: "above-100", label: "Above £100" },
];

const RATING_OPTIONS = [4, 3, 2, 1];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const parsePrice = (price) => {
  if (typeof price === "number") return price;

  const parsed = Number(String(price ?? "").replace(/[^0-9.-]/g, ""));

  return Number.isFinite(parsed) ? parsed : 0;
};

const matchesText = (value, filter) => {
  if (!filter) return true;

  return (
    String(value ?? "").trim().toLowerCase() ===
    String(filter).trim().toLowerCase()
  );
};

const resolveLifestage = (item) => {
  const explicit = String(item.lifestage ?? "").trim().toLowerCase();
  const guideAge = String(item.details?.guide?.age ?? "").trim().toLowerCase();
  const name = String(item.name ?? "").toLowerCase();

  if (
    explicit === "puppy" ||
    name.includes("puppy") ||
    name.includes("kitten")
  ) {
    return "Puppy";
  }

  if (explicit === "senior" || name.includes("senior")) {
    return "Senior";
  }

  if (
    explicit === "adult" ||
    guideAge === "adult" ||
    name.includes("adult")
  ) {
    return "Adult";
  }

  return "All Ages";
};

const matchesCategoryFilter = (product, selectedCategories) => {
  if (!selectedCategories.length) return true;

  const rawCategory = String(product.category ?? "").toLowerCase();
  const rawName = String(product.name ?? "").toLowerCase();
  const rawType = String(product.raw?.type ?? "").toLowerCase();

  return selectedCategories.some((selected) => {
    const target = selected.toLowerCase();

    if (target === "food") {
      return (
        rawCategory === "foods & treats" ||
        rawCategory.includes("food") ||
        rawType === "food" ||
        rawType === "catfood" ||
        rawType === "treat"
      );
    }

    if (target === "grooming") {
      return rawCategory.includes("grooming") || rawName.includes("grooming");
    }

    if (target === "toys & play") {
      return (
        rawCategory === "new" ||
        rawCategory.includes("toy") ||
        rawName.includes("toy") ||
        rawType === "toy"
      );
    }

    return rawCategory === target;
  });
};

const matchesPriceBuckets = (numericPrice, selectedBuckets) => {
  if (!selectedBuckets.length) return true;

  return selectedBuckets.some((bucket) => {
    switch (bucket) {
      case "under-10":
        return numericPrice < 10;

      case "10-20":
        return numericPrice >= 10 && numericPrice <= 20;

      case "20-30":
        return numericPrice > 20 && numericPrice <= 30;

      case "30-40":
        return numericPrice > 30 && numericPrice <= 40;

      case "50-75":
        return numericPrice >= 50 && numericPrice <= 75;

      case "75-100":
        return numericPrice > 75 && numericPrice <= 100;

      case "above-100":
        return numericPrice > 100;

      default:
        return true;
    }
  });
};

const toggleSelection = (currentList, value) => {
  if (currentList.includes(value)) {
    return currentList.filter((item) => item !== value);
  }

  return [...currentList, value];
};

function CheckboxTick({ checked }) {
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
        checked
          ? "border-[#F6921E] bg-[#F6921E] text-white"
          : "border-gray-300 bg-white text-transparent"
      }`}
    >
      <svg
        viewBox="0 0 12 10"
        fill="none"
        className="h-2.5 w-2.5"
        aria-hidden="true"
      >
        <path
          d="M1 5.2L4.2 8.4L11 1.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function StarRow({ filledCount }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 20 20"
          className={`h-3.5 w-3.5 ${
            star <= filledCount ? "text-[#FBBF24]" : "text-gray-200"
          }`}
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.171c.969 0 1.371 1.24.588 1.81l-3.375 2.453a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.538 1.118l-3.376-2.453a1 1 0 00-1.176 0l-3.376 2.453c-.783.57-1.838-.196-1.538-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.171a1 1 0 00.95-.69l1.286-3.967z" />
        </svg>
      ))}
    </span>
  );
}

function FilterDropdown({
  label,
  allLabel,
  options,
  selectedValues,
  onSelectAll,
  onToggleValue,
  isOpen,
  onToggleOpen,
  isRating = false,
  singleSelect = false,
  alignRight = false,
  fullWidth = false,
  buttonClassName = "",
}) {
  const isAllSelected = singleSelect
    ? false
    : !selectedValues || selectedValues.length === 0;

  const summaryText = useMemo(() => {
    if (singleSelect) {
      const found = options.find((opt) => opt.value === selectedValues);

      return found ? found.label : allLabel;
    }

    if (isAllSelected) return allLabel;

    if (selectedValues.length === 1) {
      const val = selectedValues[0];

      if (isRating) return `${val}★ & up`;

      const found = options.find((opt) =>
        typeof opt === "object" ? opt.value === val : opt === val,
      );

      return typeof found === "object" ? found.label : String(val);
    }

    return `${selectedValues.length} selected`;
  }, [allLabel, isAllSelected, isRating, options, selectedValues, singleSelect]);

  return (
    <div className={`relative min-w-0 ${fullWidth ? "w-full" : ""}`}>
      {label && (
        <span className="mb-1 block text-xs font-medium text-gray-600">
          {label}
        </span>
      )}

      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        className={`flex min-w-0 items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-xs font-medium text-gray-700 transition cursor-pointer sm:text-sm ${
          isOpen
            ? "border-[#F6921E] ring-1 ring-[#F6921E]/25"
            : "border-gray-200 hover:border-[#F6921E]"
        } ${fullWidth ? "w-full" : ""} ${buttonClassName}`}
      >
        <span className="min-w-0 truncate">{summaryText}</span>

        {v?.src ? (
          <img
            src={v.src}
            alt=""
            className={`h-3 w-3 shrink-0 object-contain opacity-70 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        ) : (
          <span
            className={`shrink-0 text-[10px] text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            ▼
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className={`absolute top-full z-40 mt-2 w-max min-w-[205px] max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-100 bg-white p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.09)] ${
            alignRight ? "right-0" : "left-0"
          } ${fullWidth ? "w-full min-w-0" : ""}`}
        >
          <div className="max-h-60 space-y-2.5 overflow-y-auto overflow-x-hidden pr-0.5">
            {!singleSelect && (
              <button
                type="button"
                onClick={onSelectAll}
                className="flex w-full items-center gap-2.5 text-left text-xs text-gray-700 hover:text-gray-900 cursor-pointer sm:text-[13px]"
              >
                <CheckboxTick checked={isAllSelected} />

                <span
                  className={
                    isAllSelected ? "font-medium text-gray-900" : ""
                  }
                >
                  {allLabel}
                </span>
              </button>
            )}

            {options.map((opt) => {
              const optValue = typeof opt === "object" ? opt.value : opt;
              const optLabel = typeof opt === "object" ? opt.label : opt;

              const isChecked = singleSelect
                ? selectedValues === optValue
                : selectedValues.includes(optValue);

              return (
                <button
                  key={String(optValue)}
                  type="button"
                  onClick={() => onToggleValue(optValue)}
                  className="flex w-full items-center gap-2.5 text-left text-xs text-gray-600 hover:text-gray-900 cursor-pointer sm:text-[13px]"
                >
                  <CheckboxTick checked={isChecked} />

                  {isRating ? (
                    <span className="inline-flex items-center gap-1.5">
                      <StarRow filledCount={Number(optValue)} />
                      <span className="sr-only">
                        {optValue} stars and up
                      </span>
                    </span>
                  ) : (
                    <span
                      className={
                        isChecked ? "font-medium text-gray-900" : ""
                      }
                    >
                      {optLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AllProducts({ brand, category, badge, pet }) {
  const propsKey = `${brand ?? ""}|${category ?? ""}|${badge ?? ""}|${pet ?? ""}`;

  return (
    <AllProductsContent
      key={propsKey}
      brand={brand}
      category={category}
      badge={badge}
      pet={pet}
    />
  );
}

function AllProductsContent({ brand, category, badge, pet }) {
  const sectionRef = useRef(null);

  // MongoDB products state
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  // Fetch products from MongoDB API
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setFetchError("");

        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch products.");
        }

        setProducts(Array.isArray(data.products) ? data.products : []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Products fetch error:", error);
          setFetchError(error.message || "Unable to load products.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  const normalizedProducts = useMemo(() => {
    return products.map((item) => {
      const productImage = item.images?.[0] || item.image || item.img || "";

      const imgSrc =
        typeof productImage === "string"
          ? productImage
          : productImage?.src || "";

      const numericPrice = parsePrice(item.price);

      const numericOldPrice =
        item.oldPrice != null ? parsePrice(item.oldPrice) : null;

      return {
        id: item._id || item.id,
        name: item.name || item.title || "Pet Product",
        brand: item.brand || "Paws & Co.",
        category: item.category || "General",
        petType: item.petType || item.pet || "All Pets",
        lifestage: resolveLifestage(item),
        price: item.price,
        numericPrice,
        oldPrice: item.oldPrice ?? null,
        numericOldPrice,
        rating: Number(item.rating ?? 4.8),
        reviews: Number(item.reviews ?? item.reviewCount ?? 24),
        badge: item.badge || item.tag || "",
        inStock:
          item.stock !== undefined
            ? Number(item.stock) > 0
            : item.inStock !== false,
        onSale: Boolean(
          item.onSale ||
            (numericOldPrice !== null && numericOldPrice > numericPrice),
        ),
        image: imgSrc,
        raw: item,
      };
    });
  }, [products]);

  const pageProducts = useMemo(() => {
    return normalizedProducts.filter((product) => {
      return (
        matchesText(product.brand, brand) &&
        matchesText(product.category, category) &&
        matchesText(product.badge, badge) &&
        matchesText(product.petType, pet)
      );
    });
  }, [normalizedProducts, brand, category, badge, pet]);

  const [showQuickDropdowns, setShowQuickDropdowns] = useState(false);
  const [openQuickMenu, setOpenQuickMenu] = useState(null);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [openPopoverMenu, setOpenPopoverMenu] = useState(null);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const [selectedPets, setSelectedPets] = useState([]);
  const [selectedLifestages, setSelectedLifestages] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);

  const [draftPets, setDraftPets] = useState([]);
  const [draftLifestages, setDraftLifestages] = useState([]);
  const [draftCategories, setDraftCategories] = useState([]);
  const [draftBrands, setDraftBrands] = useState([]);
  const [draftPrices, setDraftPrices] = useState([]);
  const [draftRatings, setDraftRatings] = useState([]);
  const [draftInStockOnly, setDraftInStockOnly] = useState(false);
  const [draftOnSaleOnly, setDraftOnSaleOnly] = useState(false);

  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const handleOutside = (e) => {
      if (sectionRef.current && !sectionRef.current.contains(e.target)) {
        setIsFilterOpen(false);
        setOpenPopoverMenu(null);
        setOpenQuickMenu(null);
        setIsSortOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsFilterOpen(false);
        setOpenPopoverMenu(null);
        setOpenQuickMenu(null);
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const petOptions = useMemo(() => {
    return Array.from(
      new Set(pageProducts.map((p) => p.petType).filter(Boolean)),
    );
  }, [pageProducts]);

  const brandOptions = useMemo(() => {
    return Array.from(
      new Set(pageProducts.map((p) => p.brand).filter(Boolean)),
    );
  }, [pageProducts]);

  const categoryOptions = useMemo(() => {
    const base = [...CATEGORY_OPTIONS];

    pageProducts.forEach((p) => {
      const cat = String(p.category ?? "").trim();

      if (
        cat &&
        cat !== "Foods & Treats" &&
        cat !== "New" &&
        !base.includes(cat)
      ) {
        base.push(cat);
      }
    });

    return base;
  }, [pageProducts]);

  const activeFilterCount =
    selectedPets.length +
    selectedLifestages.length +
    selectedCategories.length +
    selectedBrands.length +
    selectedPrices.length +
    selectedRatings.length +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  const openFilterPopover = () => {
    setDraftPets(selectedPets);
    setDraftLifestages(selectedLifestages);
    setDraftCategories(selectedCategories);
    setDraftBrands(selectedBrands);
    setDraftPrices(selectedPrices);
    setDraftRatings(selectedRatings);
    setDraftInStockOnly(inStockOnly);
    setDraftOnSaleOnly(onSaleOnly);

    setOpenPopoverMenu(null);
    setOpenQuickMenu(null);
    setIsSortOpen(false);
    setIsFilterOpen((prev) => !prev);
  };

  const applyFilters = (e) => {
    e.preventDefault();

    setSelectedPets(draftPets);
    setSelectedLifestages(draftLifestages);
    setSelectedCategories(draftCategories);
    setSelectedBrands(draftBrands);
    setSelectedPrices(draftPrices);
    setSelectedRatings(draftRatings);
    setInStockOnly(draftInStockOnly);
    setOnSaleOnly(draftOnSaleOnly);

    setCurrentPage(1);
    setOpenPopoverMenu(null);
    setIsFilterOpen(false);
  };

  const cancelFilters = () => {
    setDraftPets(selectedPets);
    setDraftLifestages(selectedLifestages);
    setDraftCategories(selectedCategories);
    setDraftBrands(selectedBrands);
    setDraftPrices(selectedPrices);
    setDraftRatings(selectedRatings);
    setDraftInStockOnly(inStockOnly);
    setDraftOnSaleOnly(onSaleOnly);

    setOpenPopoverMenu(null);
    setIsFilterOpen(false);
  };

  const resetAllFilters = () => {
    setSelectedPets([]);
    setSelectedLifestages([]);
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPrices([]);
    setSelectedRatings([]);
    setInStockOnly(false);
    setOnSaleOnly(false);

    setDraftPets([]);
    setDraftLifestages([]);
    setDraftCategories([]);
    setDraftBrands([]);
    setDraftPrices([]);
    setDraftRatings([]);
    setDraftInStockOnly(false);
    setDraftOnSaleOnly(false);

    setCurrentPage(1);
  };

  const processedProducts = useMemo(() => {
    let result = [...pageProducts];

    if (selectedPets.length) {
      result = result.filter((p) => selectedPets.includes(p.petType));
    }

    if (selectedLifestages.length) {
      result = result.filter((p) => selectedLifestages.includes(p.lifestage));
    }

    if (selectedCategories.length) {
      result = result.filter((p) =>
        matchesCategoryFilter(p, selectedCategories),
      );
    }

    if (selectedBrands.length) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    if (selectedPrices.length) {
      result = result.filter((p) =>
        matchesPriceBuckets(p.numericPrice, selectedPrices),
      );
    }

    if (selectedRatings.length) {
      const minRating = Math.min(...selectedRatings);
      result = result.filter((p) => p.rating >= minRating);
    }

    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    if (onSaleOnly) {
      result = result.filter((p) => p.onSale);
    }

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
    selectedPets,
    selectedLifestages,
    selectedCategories,
    selectedBrands,
    selectedPrices,
    selectedRatings,
    inStockOnly,
    onSaleOnly,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(processedProducts.length / ITEMS_PER_PAGE),
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;

    return processedProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [processedProducts, safePage]);

  const updateQuickFilter = (setter, draftSetter, updater) => {
    setter((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;

      draftSetter(next);

      return next;
    });

    setCurrentPage(1);
  };

  return (
    <section
      ref={sectionRef}
      className="mx-auto w-full min-w-0 max-w-[1380px] overflow-x-clip bg-white px-3 py-6 sm:px-6 sm:py-8 md:px-12 lg:px-20 xl:px-24"
    >
      {/* Header */}
      <div className="relative mb-4 flex min-w-0 flex-col items-stretch gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        {/* Heading */}
        <button
          type="button"
          onClick={() => {
            setShowQuickDropdowns((prev) => !prev);
            setOpenQuickMenu(null);
          }}
          aria-expanded={showQuickDropdowns}
          className="group flex min-w-0 items-center gap-1.5 self-start text-left cursor-pointer"
        >
          <h1 className="text-xl font-bold tracking-tight text-sixth transition-colors group-hover:text-primary sm:text-2xl">
            All Products
          </h1>

          {l?.src && (
            <img
              src={l.src}
              alt="Paw icon"
              className="h-5 w-5 shrink-0 object-contain -mt-2 select-none"
            />
          )}

          <svg
            viewBox="0 0 12 8"
            fill="none"
            aria-hidden="true"
            className={`ml-1 h-2.5 w-2.5 shrink-0 text-gray-500 transition-transform duration-200 ${
              showQuickDropdowns ? "rotate-180 text-primary" : ""
            }`}
          >
            <path
              d="M1 1.5L6 6.5L11 1.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Filters and Sort */}
        <div className="grid w-full min-w-0 grid-cols-2 items-center gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
          {/* Filters Button */}
          <button
            type="button"
            onClick={openFilterPopover}
            className="inline-flex min-w-0 items-center justify-center gap-2 rounded-lg border border-primary bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer sm:text-sm"
          >
            {b?.src && (
              <img
                src={b.src}
                alt="Filter icon"
                className="h-3.5 w-3.5 shrink-0 object-contain"
              />
            )}

            <span>Filters</span>

            {activeFilterCount > 0 && (
              <span className="inline-flex h-4 min-w-[16px] shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <FilterDropdown
            allLabel="Featured"
            options={SORT_OPTIONS}
            selectedValues={sortBy}
            onToggleValue={(val) => {
              setSortBy(val);
              setCurrentPage(1);
              setIsSortOpen(false);
            }}
            isOpen={isSortOpen}
            onToggleOpen={() => {
              setIsSortOpen((prev) => !prev);
              setIsFilterOpen(false);
              setOpenQuickMenu(null);
            }}
            singleSelect
            alignRight
            buttonClassName="w-full sm:w-auto sm:min-w-[140px]"
          />
        </div>

        {/* Filter Popover */}
        {isFilterOpen && (
          <form
            onSubmit={applyFilters}
            className="absolute left-0 right-0 top-full z-30 mt-2 w-full min-w-0 max-w-full rounded-2xl border border-gray-100 bg-white p-3 shadow-xl sm:left-auto sm:right-0 sm:w-[310px] sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2.5">
              <h2 className="text-sm font-bold text-gray-900">
                Filter Products
              </h2>

              <button
                type="button"
                onClick={cancelFilters}
                className="px-1 text-sm text-gray-400 hover:text-gray-700 cursor-pointer"
                aria-label="Close filters"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <FilterDropdown
                label="Pet"
                allLabel="All Pet Types"
                options={petOptions}
                selectedValues={draftPets}
                onSelectAll={() => setDraftPets([])}
                onToggleValue={(val) =>
                  setDraftPets((prev) => toggleSelection(prev, val))
                }
                isOpen={openPopoverMenu === "pet"}
                onToggleOpen={() =>
                  setOpenPopoverMenu((prev) => (prev === "pet" ? null : "pet"))
                }
                fullWidth
              />

              <FilterDropdown
                label="Lifestage"
                allLabel="All Lifestages"
                options={LIFESTAGE_OPTIONS}
                selectedValues={draftLifestages}
                onSelectAll={() => setDraftLifestages([])}
                onToggleValue={(val) =>
                  setDraftLifestages((prev) => toggleSelection(prev, val))
                }
                isOpen={openPopoverMenu === "lifestage"}
                onToggleOpen={() =>
                  setOpenPopoverMenu((prev) =>
                    prev === "lifestage" ? null : "lifestage",
                  )
                }
                fullWidth
              />

              <FilterDropdown
                label="Category"
                allLabel="All Categories"
                options={categoryOptions}
                selectedValues={draftCategories}
                onSelectAll={() => setDraftCategories([])}
                onToggleValue={(val) =>
                  setDraftCategories((prev) => toggleSelection(prev, val))
                }
                isOpen={openPopoverMenu === "category"}
                onToggleOpen={() =>
                  setOpenPopoverMenu((prev) =>
                    prev === "category" ? null : "category",
                  )
                }
                fullWidth
              />

              <FilterDropdown
                label="Product Brand"
                allLabel="All Brands"
                options={brandOptions}
                selectedValues={draftBrands}
                onSelectAll={() => setDraftBrands([])}
                onToggleValue={(val) =>
                  setDraftBrands((prev) => toggleSelection(prev, val))
                }
                isOpen={openPopoverMenu === "brand"}
                onToggleOpen={() =>
                  setOpenPopoverMenu((prev) =>
                    prev === "brand" ? null : "brand",
                  )
                }
                fullWidth
              />

              <FilterDropdown
                label="Price"
                allLabel="Any Price"
                options={PRICE_OPTIONS}
                selectedValues={draftPrices}
                onSelectAll={() => setDraftPrices([])}
                onToggleValue={(val) =>
                  setDraftPrices((prev) => toggleSelection(prev, val))
                }
                isOpen={openPopoverMenu === "price"}
                onToggleOpen={() =>
                  setOpenPopoverMenu((prev) =>
                    prev === "price" ? null : "price",
                  )
                }
                fullWidth
              />

              <FilterDropdown
                label="Rating"
                allLabel="Any Rating"
                options={RATING_OPTIONS}
                selectedValues={draftRatings}
                onSelectAll={() => setDraftRatings([])}
                onToggleValue={(val) =>
                  setDraftRatings((prev) => toggleSelection(prev, val))
                }
                isOpen={openPopoverMenu === "rating"}
                onToggleOpen={() =>
                  setOpenPopoverMenu((prev) =>
                    prev === "rating" ? null : "rating",
                  )
                }
                isRating
                fullWidth
              />

              {/* Toggles */}
              <div className="space-y-2.5 pt-1">
                <label className="flex cursor-pointer select-none items-center gap-2.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftInStockOnly}
                    onClick={() => setDraftInStockOnly((value) => !value)}
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition cursor-pointer ${
                      draftInStockOnly ? "bg-primary" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                        draftInStockOnly ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>

                  <span className="font-medium text-gray-700">
                    In Stock Only
                  </span>
                </label>

                <label className="flex cursor-pointer select-none items-center gap-2.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftOnSaleOnly}
                    onClick={() => setDraftOnSaleOnly((value) => !value)}
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition cursor-pointer ${
                      draftOnSaleOnly ? "bg-primary" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                        draftOnSaleOnly ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>

                  <span className="font-medium text-gray-700">On Sale</span>
                </label>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-medium text-gray-500 hover:text-primary cursor-pointer"
              >
                Reset
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={cancelFilters}
                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:opacity-90 cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Quick Filter Dropdowns */}
      {showQuickDropdowns && (
        <div className="mb-6 grid min-w-0 grid-cols-1 items-center gap-2.5 sm:grid-cols-2 md:flex md:flex-wrap md:gap-3">
          <FilterDropdown
            allLabel="All Lifestages"
            options={LIFESTAGE_OPTIONS}
            selectedValues={selectedLifestages}
            onSelectAll={() =>
              updateQuickFilter(setSelectedLifestages, setDraftLifestages, [])
            }
            onToggleValue={(val) =>
              updateQuickFilter(
                setSelectedLifestages,
                setDraftLifestages,
                (prev) => toggleSelection(prev, val),
              )
            }
            isOpen={openQuickMenu === "lifestage"}
            onToggleOpen={() => {
              setIsFilterOpen(false);
              setIsSortOpen(false);
              setOpenQuickMenu((prev) =>
                prev === "lifestage" ? null : "lifestage",
              );
            }}
            buttonClassName="w-full sm:min-w-[155px] md:w-auto"
          />

          <FilterDropdown
            allLabel="All Categories"
            options={categoryOptions}
            selectedValues={selectedCategories}
            onSelectAll={() =>
              updateQuickFilter(setSelectedCategories, setDraftCategories, [])
            }
            onToggleValue={(val) =>
              updateQuickFilter(
                setSelectedCategories,
                setDraftCategories,
                (prev) => toggleSelection(prev, val),
              )
            }
            isOpen={openQuickMenu === "category"}
            onToggleOpen={() => {
              setIsFilterOpen(false);
              setIsSortOpen(false);
              setOpenQuickMenu((prev) =>
                prev === "category" ? null : "category",
              );
            }}
            buttonClassName="w-full sm:min-w-[155px] md:w-auto"
          />

          <FilterDropdown
            allLabel="Any Price"
            options={PRICE_OPTIONS}
            selectedValues={selectedPrices}
            onSelectAll={() =>
              updateQuickFilter(setSelectedPrices, setDraftPrices, [])
            }
            onToggleValue={(val) =>
              updateQuickFilter(setSelectedPrices, setDraftPrices, (prev) =>
                toggleSelection(prev, val),
              )
            }
            isOpen={openQuickMenu === "price"}
            onToggleOpen={() => {
              setIsFilterOpen(false);
              setIsSortOpen(false);
              setOpenQuickMenu((prev) => (prev === "price" ? null : "price"));
            }}
            buttonClassName="w-full sm:min-w-[155px] md:w-auto"
          />

          <FilterDropdown
            allLabel="Any Rating"
            options={RATING_OPTIONS}
            selectedValues={selectedRatings}
            onSelectAll={() =>
              updateQuickFilter(setSelectedRatings, setDraftRatings, [])
            }
            onToggleValue={(val) =>
              updateQuickFilter(setSelectedRatings, setDraftRatings, (prev) =>
                toggleSelection(prev, val),
              )
            }
            isOpen={openQuickMenu === "rating"}
            onToggleOpen={() => {
              setIsFilterOpen(false);
              setIsSortOpen(false);
              setOpenQuickMenu((prev) => (prev === "rating" ? null : "rating"));
            }}
            isRating
            alignRight
            buttonClassName="w-full sm:min-w-[155px] md:w-auto"
          />

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-2 py-1 text-left text-xs font-semibold text-primary hover:underline cursor-pointer sm:text-center"
            >
              Clear All ({activeFilterCount})
            </button>
          )}
        </div>
      )}

      {/* Products */}
      {loading ? (
        <div className="py-14 text-center">
          <p className="text-sm font-medium text-gray-600">
            Loading products...
          </p>
        </div>
      ) : fetchError ? (
        <div className="rounded-2xl border border-red-100 px-4 py-14 text-center">
          <p className="text-sm font-medium text-red-600">
            {fetchError}
          </p>
        </div>
      ) : paginatedProducts.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 px-4 py-14 text-center">
          <p className="text-sm font-medium text-gray-700 sm:text-base">
            No products match your selected filters.
          </p>

          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-3 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer sm:text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid w-full min-w-0 grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:justify-items-stretch sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {paginatedProducts.map((product) => (
            <div
              key={product.id}
              className="mx-auto w-full min-w-0 max-w-[350px] sm:mx-0 sm:max-w-none"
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
                onAddToCart={() => handleAddToCart(product)}
              />
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && !fetchError && processedProducts.length > ITEMS_PER_PAGE && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:justify-end sm:text-sm">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
            aria-label="Previous page"
          >
            ‹
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg font-semibold transition cursor-pointer ${
                  safePage === pageNum
                    ? "bg-primary text-white shadow-xs"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {pageNum}
              </button>
            ),
          )}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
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
