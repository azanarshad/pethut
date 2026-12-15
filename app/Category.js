
"use client";

import React, { useMemo, useState } from "react";
import { useParams } from "next/navigation";

import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import AddedToCartDrawer from "@/components/AddedToCartDrawer";

import { products } from "@/app/Data/Products";

const ITEMS_PER_PAGE = 20;

const CATEGORY_DETAILS = {
  food: {
    title: "Food",
    description:
      "Explore nutritious meals and everyday food essentials for your pet.",
  },
  treats: {
    title: "Treats",
    description:
      "Discover tasty treats to reward your pet and make every day special.",
  },
  toys: {
    title: "Toys",
    description:
      "Keep your pet happy, active and entertained with our toy collection.",
  },
  collars: {
    title: "Collars",
    description:
      "Find everyday collars and accessories for your beloved pet.",
  },
  "flea-tick": {
    title: "Flea & Tick",
    description:
      "Explore products designed to help protect your pet from fleas and ticks.",
  },
  beds: {
    title: "Beds",
    description:
      "Give your pet a comfortable place to rest and relax.",
  },
  crates: {
    title: "Crates",
    description:
      "Discover practical crates and comfortable spaces for your pet.",
  },
  "digestive-health": {
    title: "Digestive Health",
    description:
      "Explore products selected to support your pet's digestive wellbeing.",
  },
};

const LIFESTAGE_OPTIONS = ["Puppy", "Adult", "Senior", "All Ages"];

const DIETARY_OPTIONS = ["Grain Free", "Natural", "Indoor"];

const PRICE_OPTIONS = [
  { value: "under-10", label: "Less than £10" },
  { value: "10-20", label: "£10 to £20" },
  { value: "20-30", label: "£20 to £30" },
  { value: "30-40", label: "£30 to £40" },
  { value: "50-75", label: "£50 to £75" },
  { value: "above-100", label: "Above £100" },
];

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

const getLifestage = (product) => {
  const name = String(product.name ?? "").toLowerCase();
  const age = String(product.details?.guide?.age ?? "").toLowerCase();

  if (name.includes("puppy") || name.includes("kitten")) return "Puppy";
  if (name.includes("senior")) return "Senior";
  if (name.includes("adult") || age === "adult") return "Adult";

  return "All Ages";
};

const getCategoryMatch = (product, slug) => {
  const name = String(product.name ?? "").toLowerCase();
  const category = String(product.category ?? "").toLowerCase();
  const description = String(product.raw?.description ?? "").toLowerCase();

  switch (slug) {
    case "food":
      return (
        category.includes("food") ||
        name.includes("food") ||
        name.includes("kibble")
      );

    case "treats":
      return (
        name.includes("treat") ||
        category.includes("treat")
      );

    case "toys":
      return (
        category.includes("toy") ||
        name.includes("toy") ||
        name.includes("ball") ||
        name.includes("disc")
      );

    case "collars":
      return (
        category.includes("collar") ||
        name.includes("collar") ||
        name.includes("lead")
      );

    case "flea-tick":
      return (
        name.includes("flea") ||
        name.includes("tick") ||
        category.includes("flea") ||
        category.includes("tick")
      );

    case "beds":
      return (
        category.includes("bed") ||
        name.includes("bed")
      );

    case "crates":
      return (
        category.includes("crate") ||
        name.includes("crate")
      );

    case "digestive-health":
      return (
        name.includes("digestive") ||
        name.includes("digestion") ||
        name.includes("probiotic") ||
        category.includes("digestive") ||
        description.includes("digestive")
      );

    default:
      return category.includes(slug.replace(/-/g, " "));
  }
};

const matchesPriceBuckets = (price, selectedBuckets) => {
  if (!selectedBuckets.length) return true;

  return selectedBuckets.some((bucket) => {
    switch (bucket) {
      case "under-10":
        return price < 10;
      case "10-20":
        return price >= 10 && price <= 20;
      case "20-30":
        return price > 20 && price <= 30;
      case "30-40":
        return price > 30 && price <= 40;
      case "50-75":
        return price >= 50 && price <= 75;
      case "above-100":
        return price > 100;
      default:
        return true;
    }
  });
};

const toggleListItem = (list, value) =>
  list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];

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

function SidebarFilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-gray-100 pt-3.5 pb-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left text-xs font-bold text-gray-800 cursor-pointer"
      >
        <span>{title}</span>
        <span className="text-[11px] text-gray-400">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && <div className="mt-2.5 space-y-2">{children}</div>}
    </div>
  );
}

export default function CategoryPage() {
  const params = useParams();

  const slug = Array.isArray(params?.slug)
    ? params.slug[0]
    : params?.slug || "food";

  const categoryInfo = CATEGORY_DETAILS[slug] || {
    title: slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    description: "Explore our products for your beloved pet.",
  };

  const categoryTitle = categoryInfo.title;

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedLifestages, setSelectedLifestages] = useState([]);
  const [selectedFlavours, setSelectedFlavours] = useState([]);
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);

  const [brandSearch, setBrandSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showAllSizes, setShowAllSizes] = useState(false);

  const normalizedProducts = useMemo(() => {
    return products.map((item) => {
      const numericPrice = parsePrice(item.price);
      const numericOldPrice =
        item.oldPrice != null ? parsePrice(item.oldPrice) : null;

      return {
        ...item,
        numericPrice,
        numericOldPrice,
        lifestage: getLifestage(item),
        flavours: Array.isArray(item.flavours) ? item.flavours : [],
        sizes: Array.isArray(item.sizes) ? item.sizes : [],
        image: item.images?.[0] || "",
        onSale:
          numericOldPrice !== null && numericOldPrice > numericPrice,
        raw: item,
      };
    });
  }, []);

  const categoryProducts = useMemo(() => {
    return normalizedProducts.filter((product) =>
      getCategoryMatch(product, slug),
    );
  }, [normalizedProducts, slug]);

  const allBrandNames = useMemo(
    () =>
      Array.from(
        new Set(categoryProducts.map((product) => product.brand).filter(Boolean)),
      ).sort(),
    [categoryProducts],
  );

  const allFlavourNames = useMemo(
    () =>
      Array.from(
        new Set(
          categoryProducts.flatMap((product) => product.flavours).filter(Boolean),
        ),
      ).sort(),
    [categoryProducts],
  );

  const allSizeNames = useMemo(
    () =>
      Array.from(
        new Set(
          categoryProducts.flatMap((product) => product.sizes).filter(Boolean),
        ),
      ).sort(),
    [categoryProducts],
  );

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];

    if (searchTerm.trim()) {
      const query = searchTerm.trim().toLowerCase();

      result = result.filter(
        (product) =>
          String(product.name ?? "").toLowerCase().includes(query) ||
          String(product.brand ?? "").toLowerCase().includes(query) ||
          String(product.category ?? "").toLowerCase().includes(query),
      );
    }

    if (selectedBrands.length) {
      result = result.filter((product) =>
        selectedBrands.includes(product.brand),
      );
    }

    if (selectedLifestages.length) {
      result = result.filter((product) =>
        selectedLifestages.includes(product.lifestage),
      );
    }

    if (selectedFlavours.length) {
      result = result.filter((product) =>
        product.flavours.some((flavour) =>
          selectedFlavours.includes(flavour),
        ),
      );
    }

    if (selectedDietary.length) {
      result = result.filter((product) => {
        const text =
          `${product.name} ${product.raw?.description ?? ""}`.toLowerCase();

        return selectedDietary.some((diet) =>
          text.includes(diet.toLowerCase()),
        );
      });
    }

    if (selectedSizes.length) {
      result = result.filter((product) =>
        product.sizes.some((size) => selectedSizes.includes(size)),
      );
    }

    if (selectedPrices.length) {
      result = result.filter((product) =>
        matchesPriceBuckets(product.numericPrice, selectedPrices),
      );
    }

    if (selectedRatings.length) {
      const minimumRating = Math.min(...selectedRatings);

      result = result.filter(
        (product) => Number(product.rating ?? 0) >= minimumRating,
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0),
      );
    }

    return result;
  }, [
    categoryProducts,
    searchTerm,
    selectedBrands,
    selectedLifestages,
    selectedFlavours,
    selectedDietary,
    selectedSizes,
    selectedPrices,
    selectedRatings,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;

    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const activeFilterCount =
    selectedBrands.length +
    selectedLifestages.length +
    selectedFlavours.length +
    selectedDietary.length +
    selectedSizes.length +
    selectedPrices.length +
    selectedRatings.length +
    (searchTerm.trim() ? 1 : 0);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedLifestages([]);
    setSelectedFlavours([]);
    setSelectedDietary([]);
    setSelectedSizes([]);
    setSelectedPrices([]);
    setSelectedRatings([]);
    setBrandSearch("");
    setSearchTerm("");
    setCurrentPage(1);
  };

  const visibleBrands = showAllBrands
    ? allBrandNames
    : allBrandNames.slice(0, 6);

  const visibleSizes = showAllSizes
    ? allSizeNames
    : allSizeNames.slice(0, 6);

  const filterSidebarContent = (
    <div className="space-y-2 text-xs">
      {/* Brand Filter */}
      <SidebarFilterSection title="Brands">
        <input
          type="text"
          value={brandSearch}
          onChange={(event) => setBrandSearch(event.target.value)}
          placeholder="Search brands..."
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs outline-none focus:border-primary"
        />

        {visibleBrands
          .filter((brand) =>
            brand.toLowerCase().includes(brandSearch.toLowerCase()),
          )
          .map((brand) => {
            const checked = selectedBrands.includes(brand);

            return (
              <button
                key={brand}
                type="button"
                onClick={() => {
                  setSelectedBrands((prev) => toggleListItem(prev, brand));
                  setCurrentPage(1);
                }}
                className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                <CheckboxTick checked={checked} />
                <span>{brand}</span>
              </button>
            );
          })}

        {allBrandNames.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllBrands((prev) => !prev)}
            className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
          >
            {showAllBrands ? "− Show less" : "+ Show more"}
          </button>
        )}
      </SidebarFilterSection>

      {/* Lifestage Filter */}
      <SidebarFilterSection title="Lifestage">
        {LIFESTAGE_OPTIONS.map((stage) => {
          const checked = selectedLifestages.includes(stage);

          return (
            <button
              key={stage}
              type="button"
              onClick={() => {
                setSelectedLifestages((prev) => toggleListItem(prev, stage));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{stage}</span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Flavour Filter */}
      <SidebarFilterSection title="Flavour" defaultOpen={false}>
        {allFlavourNames.map((flavour) => {
          const checked = selectedFlavours.includes(flavour);

          return (
            <button
              key={flavour}
              type="button"
              onClick={() => {
                setSelectedFlavours((prev) =>
                  toggleListItem(prev, flavour),
                );
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{flavour}</span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Dietary Filter */}
      <SidebarFilterSection title="Dietary" defaultOpen={false}>
        {DIETARY_OPTIONS.map((diet) => {
          const checked = selectedDietary.includes(diet);

          return (
            <button
              key={diet}
              type="button"
              onClick={() => {
                setSelectedDietary((prev) => toggleListItem(prev, diet));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{diet}</span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Size Filter */}
      <SidebarFilterSection title="Size" defaultOpen={false}>
        {visibleSizes.map((size) => {
          const checked = selectedSizes.includes(size);

          return (
            <button
              key={size}
              type="button"
              onClick={() => {
                setSelectedSizes((prev) => toggleListItem(prev, size));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{size}</span>
            </button>
          );
        })}

        {allSizeNames.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllSizes((prev) => !prev)}
            className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
          >
            {showAllSizes ? "− Show less" : "+ Show more"}
          </button>
        )}
      </SidebarFilterSection>

      {/* Price Filter */}
      <SidebarFilterSection title="Price">
        {PRICE_OPTIONS.map((option) => {
          const checked = selectedPrices.includes(option.value);

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setSelectedPrices((prev) =>
                  toggleListItem(prev, option.value),
                );
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{option.label}</span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Rating Filter */}
      <SidebarFilterSection title="Customer Rating">
        {[4, 3, 2, 1].map((rating) => {
          const checked = selectedRatings.includes(rating);

          return (
            <button
              key={rating}
              type="button"
              onClick={() => {
                setSelectedRatings((prev) =>
                  toggleListItem(prev, rating),
                );
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <StarRow filledCount={rating} />
              <span className="text-[11px]">& Up</span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="mt-3 w-full rounded-full border border-primary py-2 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white cursor-pointer"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      {/* Dynamic Category Banner */}
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 mt-4">
        <Multibanner
          title={categoryTitle}
          subtitle={`Home / Shop / ${categoryTitle}`}
        />
      </div>

      {/* Main Category Content */}
      <main className="w-full flex-1 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 py-5 sm:py-6">
        {/* Mobile Filter Bar */}
        <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-primary bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 cursor-pointer"
          >
            <span>
              {mobileFilterOpen ? "Hide Filters" : "Filter Products"}
            </span>

            {activeFilterCount > 0 && (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <span className="text-xs text-third">
            {filteredProducts.length} products
          </span>
        </div>

        {/* Mobile Filters */}
        {mobileFilterOpen && (
          <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:hidden">
            {filterSidebarContent}
          </div>
        )}

        <div className="flex flex-col items-start gap-6 lg:flex-row lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden w-[235px] shrink-0 rounded-2xl border border-gray-100 bg-white p-4 lg:block xl:w-[250px]">
            {filterSidebarContent}
          </aside>

          {/* Products Area */}
          <div className="w-full min-w-0 flex-1">
            {/* Category Intro */}
            <div className="mb-5">
              <h1 className="text-xl sm:text-2xl font-bold text-fourth">
                {categoryTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-third">
                {categoryInfo.description}
              </p>
            </div>

            {/* Search, Results & Sort */}
            <div className="mb-5 flex flex-col gap-3 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs sm:text-sm font-medium text-third">
                  Showing{" "}
                  <span className="font-bold text-gray-800">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </p>

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search products..."
                  className="w-full sm:w-[190px] rounded-lg border border-gray-200 px-3 py-2 text-xs outline-none focus:border-primary"
                />

                <select
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-lg border border-primary bg-white px-3 py-2 text-xs font-medium text-gray-700 outline-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Product Grid - Existing Cart Component */}
            {paginatedProducts.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 px-4 py-14 text-center">
                <p className="text-sm sm:text-base font-medium text-gray-700">
                  No products found in this category.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-3 rounded-full bg-primary px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="mx-auto grid w-full max-w-[420px] grid-cols-1 justify-items-center gap-4 sm:mx-0 sm:max-w-none sm:grid-cols-2 sm:justify-items-stretch md:grid-cols-3 xl:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <div key={product.id} className="w-full min-w-0">
                    <Cart
                      id={product.id}
                      name={product.name}
                      brand={product.brand}
                      price={product.price}
                      oldPrice={product.oldPrice}
                      rating={product.rating}
                      category={product.badge || product.category}
                      image={product.image}
                      onAddToCart={() => handleAddToCart(product)}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > ITEMS_PER_PAGE && (
              <div className="mt-8 flex items-center justify-end gap-1.5 text-xs sm:text-sm">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
                  aria-label="Previous page"
                >
                  ‹
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (pageNumber) => (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setCurrentPage(pageNumber)}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg font-semibold transition cursor-pointer ${
                        safePage === pageNumber
                          ? "bg-primary text-white shadow-xs"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((page) =>
                      Math.min(totalPages, page + 1),
                    )
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
                  aria-label="Next page"
                >
                  ›
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <div className="mt-8">
        <Footer />
      </div>

      {/* Existing Add To Cart Drawer */}
      {showDrawer && selectedProduct && (
        <AddedToCartDrawer
          product={selectedProduct.raw || selectedProduct}
          image={selectedProduct.image}
          plan="hutpass"
          initialDealsMode={true}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </div>
  );
}
