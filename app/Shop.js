"use client";

import React, { useEffect, useMemo, useState, useRef } from "react";
import Link from "next/link";
import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import Scart from "@/components/Scart";
import AddedToCartDrawer from "@/components/AddedToCartDrawer";
import { useSearchParams } from "next/navigation";

import LogoPaw from "@/assets/LogoPaw.png";
import FoodImg from "@/assets/Food.png";
import DfoodImg from "@/assets/Dfood.png";
import ToysImg from "@/assets/Toys.png";
import BedsImg from "@/assets/Beds and Crates.png";
import HealthImg from "@/assets/Health and Wellbeing.png";
import DealsImg from "@/assets/Deals.png";
import PetParentImg from "@/assets/Pet Parent.png";
import TickImg from "@/assets/Tick and worm.png";

import DogAvatar from "@/assets/Dog.png";
import CatAvatar from "@/assets/Cat.png";
import RabbitAvatar from "@/assets/Rabbit.png";
import BirdAvatar from "@/assets/Bird.png";
import FishAvatar from "@/assets/Fish.png";
import HorseAvatar from "@/assets/Horse.png";
import ReptileAvatar from "@/assets/reptile.png";

import foodbowl from "../assets/foodbowl.png";
import traets from "../assets/treats.png";
import toyss from "../assets/toyss.png";
import collars from "../assets/collars.png";
import flea from "../assets/flea and tick.png";
import beds from "../assets/beds.png";
import crates from "../assets/crates.png";
import yudijest from "../assets/yudijest.png";
import left from "../assets/leftarrow.png";

import barkwellImg from "@/assets/barkwell.png";
import pcImg from "@/assets/pc.png";
import pethutImg from "@/assets/pethut.png";
import pawsandplayImg from "@/assets/PawsandPlay.png";
import vetkindImg from "@/assets/vetkind.png";
import vivariaImg from "@/assets/vivaria.png";
import weikfieldImg from "@/assets/weikfield.png";
import hutchImg from "@/assets/hutchandhomes.png";

const ITEMS_PER_PAGE = 20;

const SHOP_CATEGORIES = [
  { id: "Food", label: "Food", image: foodbowl },
  { id: "Treats", label: "Treats", image: traets },
  { id: "Toys", label: "Toys", image: toyss },
  { id: "Collars", label: "Collars", image: collars },
  { id: "Flea & Tick", label: "Flea & Tick", image: flea },
  { id: "Beds", label: "Beds", image: beds },
  { id: "Crates", label: "Crates", image: crates },
  { id: "Digestive Health", label: "Digestive Health", image: yudijest },
];

const PET_AVATARS = [
  { name: "Dog", image: DogAvatar },
  { name: "Cat", image: CatAvatar },
  { name: "Small Pet", image: RabbitAvatar },
  { name: "Bird", image: BirdAvatar },
  { name: "Fish", image: FishAvatar },
  { name: "Horse", image: HorseAvatar },
  { name: "Reptile", image: ReptileAvatar },
];

const PET_TYPE_OPTIONS = [
  "Dog",
  "Cat",
  "Bird",
  "Small Pet",
  "Fish",
  "Reptile",
  "Livestock",
];

const normalizePetType = (pet) => {
  const value = String(pet ?? "")
    .trim()
    .toLowerCase();

  if (["dog", "dogs", "canine"].includes(value)) return "Dog";
  if (["cat", "cats", "feline"].includes(value)) return "Cat";

  if (
    [
      "small pet",
      "small pets",
      "rabbit",
      "rabbits",
      "hamster",
      "hamsters",
      "guinea pig",
      "guinea pigs",
    ].includes(value)
  ) {
    return "Small Pet";
  }

  if (["bird", "birds"].includes(value)) return "Bird";
  if (["fish", "fishes", "aquatic"].includes(value)) return "Fish";

  if (["reptile", "reptiles"].includes(value)) return "Reptile";

  if (
    ["livestock", "horse", "horses", "farm animal", "farm animals"].includes(
      value,
    )
  ) {
    return value === "horse" || value === "horses" ? "Horse" : "Livestock";
  }

  return String(pet ?? "").trim();
};

const POPULAR_BRANDS = [
  { name: "PetHut", slug: "pethut", image: pethutImg },
  { name: "Paws & Play", slug: "paws-and-play", image: pawsandplayImg },
  { name: "Barkwell", slug: "barkwell", image: barkwellImg },
  { name: "PC", slug: "pc", image: pcImg },
  { name: "Vetkind", slug: "vetkind", image: vetkindImg },
  { name: "Vivaria", slug: "vivaria", image: vivariaImg },
  { name: "Weikfield", slug: "weikfield", image: weikfieldImg },
  { name: "Hutch & Homes", slug: "hutch-and-homes", image: hutchImg },
];

const SIDEBAR_CATEGORY_LINKS = [
  "Food",
  "Dry Food",
  "Wet Food",
  "Treats",
  "Toys",
  "Beds & Crates",
  "Health & Pharmacy",
  "Grooming",
  "Deals",
];

const LIFESTAGE_OPTIONS = ["Puppy", "Adult", "Senior"];
const DIETARY_OPTIONS = ["Grain Free", "Natural", "Indoor"];

const PRICE_OPTIONS = [
  { value: "under-10", label: "Less than £10" },
  { value: "10-20", label: "£10 to £20" },
  { value: "20-30", label: "£20 to £30" },
  { value: "30-40", label: "£30 to £40" },
  { value: "50-75", label: "£50 to £75" },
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

const resolveLifestage = (item) => {
  const name = String(item.name ?? "").toLowerCase();
  const guideAge = String(item.details?.guide?.age ?? "").toLowerCase();

  if (name.includes("puppy") || name.includes("kitten")) return "Puppy";
  if (name.includes("senior")) return "Senior";
  if (name.includes("adult") || guideAge === "adult") return "Adult";

  return "All Ages";
};

const matchesCategorySelection = (product, selectedCategories) => {
  if (!selectedCategories.length) return true;

  const name = String(product.name ?? "").toLowerCase();
  const cat = String(product.category ?? "").toLowerCase();
  const desc = String(product.raw?.description ?? "").toLowerCase();
  const badge = String(product.badge ?? "").toLowerCase();

  return selectedCategories.some((selected) => {
    const c = selected.toLowerCase();

    if (c === "food" || c === "pet food" || c === "foods & treats") {
      return (
        cat === "foods & treats" ||
        cat.includes("food") ||
        name.includes("food")
      );
    }

    if (c === "dry food") {
      return (
        (cat === "foods & treats" || name.includes("food")) &&
        !desc.includes("wet") &&
        !name.includes("treat")
      );
    }

    if (c === "wet food") {
      return desc.includes("wet") || name.includes("tuna");
    }

    if (c === "treats") {
      return name.includes("treat");
    }

    if (c === "toys" || c === "toys & play" || c === "new") {
      return (
        cat === "new" ||
        name.includes("toy") ||
        name.includes("ball") ||
        name.includes("disc")
      );
    }

    if (c === "deals") {
      return product.onSale || badge === "best seller";
    }

    if (c === "puppy food") {
      return name.includes("puppy") || name.includes("kitten");
    }

    return cat.includes(c) || name.includes(c) || desc.includes(c);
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
      case "above-100":
        return numericPrice > 100;
      default:
        return true;
    }
  });
};

const toggleListItem = (list, val) =>
  list.includes(val) ? list.filter((x) => x !== val) : [...list, val];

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
        <span className="text-[11px] text-gray-400">{open ? "−" : "+"}</span>
      </button>

      {open && <div className="mt-2.5 space-y-2">{children}</div>}
    </div>
  );
}

export default function Shop({
  variant = "pet",
  title = "Dog Supplies",
  breadcrumb = "Home / Dog",
  initialBrand = "",
  initialCategory = "",
  initialPet = "",
  initialSearch = "",
  initialDealsOnly = false,
}) {
  const propsKey = `${variant}|${title}|${initialBrand}|${initialCategory}|${initialPet}|${initialSearch}|${initialDealsOnly}`;

  return (
    <ShopContent
      key={propsKey}
      variant={variant}
      title={title}
      breadcrumb={breadcrumb}
      initialBrand={initialBrand}
      initialCategory={initialCategory}
      initialPet={initialPet}
      initialSearch={initialSearch}
      initialDealsOnly={initialDealsOnly}
    />
  );
}

function ShopContent({
  variant,
  title,
  breadcrumb,
  initialBrand,
  initialCategory,
  initialPet,
  initialSearch,
  initialDealsOnly,
}) {
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categorySliderRef = useRef(null);
  const brandSliderRef = useRef(null);

  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.get("q") || "";
    setSearchTerm(query);
  }, [searchParams]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setIsLoadingProducts(true);
        setProductsError("");

        const response = await fetch("/api/products/get", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Products could not be loaded.");
        }

        const data = await response.json();

        const fetchedProducts = Array.isArray(data)
          ? data
          : Array.isArray(data.products)
            ? data.products
            : Array.isArray(data.data?.products)
              ? data.data.products
              : [];

        setProducts(fetchedProducts);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Shop products fetch error:", error);
          setProductsError("Unable to load products. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingProducts(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  const scrollSlider = (ref, direction) => {
    if (!ref.current) return;

    ref.current.scrollBy({
      left: direction * ref.current.clientWidth,
      behavior: "smooth",
    });
  };

  const [selectedBrands, setSelectedBrands] = useState(
    initialBrand ? [initialBrand] : [],
  );

  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : [],
  );

  const [selectedPets, setSelectedPets] = useState(
    initialPet ? [normalizePetType(initialPet)] : [],
  );

  const [selectedLifestages, setSelectedLifestages] = useState([]);
  const [selectedFlavours, setSelectedFlavours] = useState([]);
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);

  const [dealsOnly, setDealsOnly] = useState(Boolean(initialDealsOnly));
  const [searchTerm, setSearchTerm] = useState(initialSearch || "");
  const [sortBy, setSortBy] = useState("featured");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showAllSizes, setShowAllSizes] = useState(false);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  const normalizedProducts = useMemo(() => {
    return products.map((item, index) => {
      const numericPrice = parsePrice(item.price);

      const numericOldPrice =
        item.oldPrice != null ? parsePrice(item.oldPrice) : null;

      return {
        id: item.id ?? item._id ?? index + 1,
        name: String(item.name ?? ""),
        brand: String(item.brand ?? ""),
        category: String(item.category ?? ""),
        petType: normalizePetType(item.petType || item.pet || ""),
        lifestage: resolveLifestage(item),
        flavours: Array.isArray(item.flavours) ? item.flavours : [],
        sizes: Array.isArray(item.sizes) ? item.sizes : [],
        price: item.price,
        numericPrice,
        oldPrice: item.oldPrice ?? null,
        numericOldPrice,
        rating: Number(item.rating ?? 4.8),
        badge: item.badge || "",
        onSale: Boolean(
          numericOldPrice !== null && numericOldPrice > numericPrice,
        ),
        image: item.images?.[0] || "",
        raw: item,
      };
    });
  }, [products]);

  const allBrandNames = useMemo(
    () =>
      Array.from(
        new Set(normalizedProducts.map((p) => p.brand).filter(Boolean)),
      ),
    [normalizedProducts],
  );

  const allFlavourNames = useMemo(
    () =>
      Array.from(
        new Set(normalizedProducts.flatMap((p) => p.flavours).filter(Boolean)),
      ),
    [normalizedProducts],
  );

  const allSizeNames = useMemo(
    () =>
      Array.from(
        new Set(normalizedProducts.flatMap((p) => p.sizes).filter(Boolean)),
      ),
    [normalizedProducts],
  );

  // Selected pet category determines which three products appear above.
  // If no pet filter is selected, use the initial pet or the pet in the page title.
  const activePet = useMemo(() => {
    if (selectedPets.length > 0) {
      return normalizePetType(selectedPets[0]);
    }

    if (initialPet) {
      return normalizePetType(initialPet);
    }

    const titleText = String(title ?? "").toLowerCase();

    if (titleText.includes("dog")) return "Dog";
    if (titleText.includes("cat")) return "Cat";
    if (titleText.includes("small pet")) return "Small Pet";
    if (titleText.includes("bird")) return "Bird";
    if (titleText.includes("fish")) return "Fish";
    if (titleText.includes("reptile")) return "Reptile";
    if (titleText.includes("livestock")) return "Livestock";
    if (titleText.includes("horse")) return "Horse";

    return "";
  }, [selectedPets, initialPet, title]);

  // Exactly three products are selected from the active pet category.
  const featuredProducts = useMemo(() => {
    if (!activePet) return [];

    return normalizedProducts
      .filter((product) => product.petType === activePet)
      .slice(0, 3);
  }, [normalizedProducts, activePet]);

  const featuredProductIds = useMemo(
    () => new Set(featuredProducts.map((product) => String(product.id))),
    [featuredProducts],
  );

  const filteredProducts = useMemo(() => {
    let result = [...normalizedProducts];

    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();

      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.petType.toLowerCase().includes(q),
      );
    }

    if (selectedBrands.length) {
      const lowered = selectedBrands.map((b) => b.toLowerCase());

      result = result.filter((p) => lowered.includes(p.brand.toLowerCase()));
    }

    if (selectedPets.length) {
      const lowered = selectedPets.map((petName) =>
        normalizePetType(petName).toLowerCase(),
      );

      result = result.filter((p) => lowered.includes(p.petType.toLowerCase()));
    }

    if (selectedCategories.length) {
      result = result.filter((p) =>
        matchesCategorySelection(p, selectedCategories),
      );
    }

    if (selectedLifestages.length) {
      result = result.filter((p) => selectedLifestages.includes(p.lifestage));
    }

    if (selectedFlavours.length) {
      result = result.filter((p) =>
        p.flavours.some((f) => selectedFlavours.includes(f)),
      );
    }

    if (selectedDietary.length) {
      result = result.filter((p) => {
        const txt = `${p.name} ${p.raw?.description ?? ""}`.toLowerCase();

        return selectedDietary.some((d) => txt.includes(d.toLowerCase()));
      });
    }

    if (selectedSizes.length) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s)),
      );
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

    if (dealsOnly) {
      result = result.filter(
        (p) => p.onSale || p.badge.toUpperCase() === "BEST SELLER",
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    // Remove the three featured products from the main product listing.
    result = result.filter(
      (product) => !featuredProductIds.has(String(product.id)),
    );

    return result;
  }, [
    normalizedProducts,
    searchTerm,
    selectedBrands,
    selectedPets,
    selectedCategories,
    selectedLifestages,
    selectedFlavours,
    selectedDietary,
    selectedSizes,
    selectedPrices,
    selectedRatings,
    dealsOnly,
    sortBy,
    featuredProductIds,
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
    selectedCategories.length +
    selectedPets.length +
    selectedLifestages.length +
    selectedFlavours.length +
    selectedDietary.length +
    selectedSizes.length +
    selectedPrices.length +
    selectedRatings.length +
    (dealsOnly ? 1 : 0) +
    (searchTerm.trim() ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedPets([]);
    setSelectedLifestages([]);
    setSelectedFlavours([]);
    setSelectedDietary([]);
    setSelectedSizes([]);
    setSelectedPrices([]);
    setSelectedRatings([]);
    setDealsOnly(false);
    setSearchTerm("");
    setCurrentPage(1);
  };

  const visibleBrands = showAllBrands
    ? allBrandNames
    : allBrandNames.slice(0, 6);

  const visibleSizes = showAllSizes ? allSizeNames : allSizeNames.slice(0, 6);

  const filterSidebarContent = (
    <div className="space-y-2 text-xs">
      {/* Quick Category Links */}
      <div className="pb-2">
        <p className="mb-2 text-xs font-bold text-gray-900">Categories</p>

        <ul className="space-y-1.5">
          {SIDEBAR_CATEGORY_LINKS.map((catLabel) => {
            const active = selectedCategories.includes(catLabel);

            return (
              <li key={catLabel}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategories((prev) =>
                      prev.includes(catLabel) ? [] : [catLabel],
                    );

                    setCurrentPage(1);
                  }}
                  className={`text-left transition cursor-pointer ${
                    active
                      ? "font-semibold text-primary"
                      : "text-third hover:text-gray-900"
                  }`}
                >
                  {catLabel}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Brands */}
      <SidebarFilterSection title="Brands">
        {visibleBrands.map((bName) => {
          const checked = selectedBrands.includes(bName);

          return (
            <button
              key={bName}
              type="button"
              onClick={() => {
                setSelectedBrands((prev) => toggleListItem(prev, bName));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />

              <span className={checked ? "font-medium text-gray-900" : ""}>
                {bName}
              </span>
            </button>
          );
        })}

        {allBrandNames.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllBrands((p) => !p)}
            className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
          >
            {showAllBrands ? "− Show less" : "+ Show more"}
          </button>
        )}
      </SidebarFilterSection>

      {/* Pet Type */}
      <SidebarFilterSection title="Pet Type">
        {PET_TYPE_OPTIONS.map((petOpt) => {
          const checked = selectedPets.includes(petOpt);

          return (
            <button
              key={petOpt}
              type="button"
              onClick={() => {
                setSelectedPets((prev) => toggleListItem(prev, petOpt));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />

              <span className={checked ? "font-medium text-gray-900" : ""}>
                {petOpt}
              </span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Lifestage */}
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

              <span className={checked ? "font-medium text-gray-900" : ""}>
                {stage}
              </span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Flavour */}
      <SidebarFilterSection title="Flavour" defaultOpen={false}>
        {allFlavourNames.map((flav) => {
          const checked = selectedFlavours.includes(flav);

          return (
            <button
              key={flav}
              type="button"
              onClick={() => {
                setSelectedFlavours((prev) => toggleListItem(prev, flav));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{flav}</span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Dietary */}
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

      {/* Size */}
      <SidebarFilterSection title="Size" defaultOpen={false}>
        {visibleSizes.map((sz) => {
          const checked = selectedSizes.includes(sz);

          return (
            <button
              key={sz}
              type="button"
              onClick={() => {
                setSelectedSizes((prev) => toggleListItem(prev, sz));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <span>{sz}</span>
            </button>
          );
        })}

        {allSizeNames.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllSizes((p) => !p)}
            className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
          >
            {showAllSizes ? "− Show less" : "+ Show more"}
          </button>
        )}
      </SidebarFilterSection>

      {/* Price */}
      <SidebarFilterSection title="Price">
        {PRICE_OPTIONS.map((opt) => {
          const checked = selectedPrices.includes(opt.value);

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setSelectedPrices((prev) => toggleListItem(prev, opt.value));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />

              <span className={checked ? "font-medium text-gray-900" : ""}>
                {opt.label}
              </span>
            </button>
          );
        })}
      </SidebarFilterSection>

      {/* Customer Rating */}
      <SidebarFilterSection title="Customer Rating">
        {RATING_OPTIONS.map((stars) => {
          const checked = selectedRatings.includes(stars);

          return (
            <button
              key={stars}
              type="button"
              onClick={() => {
                setSelectedRatings((prev) => toggleListItem(prev, stars));
                setCurrentPage(1);
              }}
              className="flex w-full items-center gap-2 text-left text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <CheckboxTick checked={checked} />
              <StarRow filledCount={stars} />
            </button>
          );
        })}
      </SidebarFilterSection>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="mt-3 w-full rounded-full border border-primary py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition cursor-pointer"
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

      {/* Dynamic Shop Multibanner */}
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner title={title} subtitle={breadcrumb} />
      </div>

      {/* Top Strip */}
      {variant === "category" ? (
        <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-2 scrollbar-hide">
            {PET_AVATARS.map((item) => {
              const active = selectedPets.includes(item.name);

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setSelectedPets((prev) =>
                      prev.includes(item.name) ? [] : [item.name],
                    );

                    setCurrentPage(1);
                  }}
                  className="group flex shrink-0 flex-col items-center gap-2 cursor-pointer"
                >
                  <div
                    className={`h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-full border-2 transition ${
                      active
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-transparent group-hover:border-primary/60"
                    }`}
                  >
                    <img
                      src={item.image.src}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <span
                    className={`text-xs font-medium ${
                      active ? "text-primary font-bold" : "text-gray-700"
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        <>
          {/* Category Strip */}
          <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-3 sm:my-4">
            <div className="relative">
              <div
                ref={categorySliderRef}
                className="flex items-center gap-3 overflow-x-auto px-1 pb-2 scrollbar-hide scroll-smooth"
              >
                {SHOP_CATEGORIES.map((cat) => {
                  const categorySlug = cat.id
                    .toLowerCase()
                    .replace(/&/g, "")
                    .trim()
                    .replace(/\s+/g, "-");

                  return (
                    <Link
                      key={cat.id}
                      href={`/category/${categorySlug}`}
                      className="group flex w-[124px] shrink-0 snap-center flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <div className="h-[124px] w-[124px] overflow-hidden rounded-xl border-2 border-transparent bg-fifth p-1 transition group-hover:border-primary/50">
                        <img
                          src={cat.image.src}
                          alt={cat.label}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <span className="text-center text-xs font-medium leading-tight text-gray-700">
                        {cat.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollSlider(categorySliderRef, 1)}
                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white shadow-md p-2"
                aria-label="Next categories"
              >
                <img src={left.src} alt="Next" className="h-5 w-5 rotate-180" />
              </button>
            </div>
          </section>

          {/* Popular Brands Strip */}
          <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-3 sm:my-4">
            <div className="relative">
              <div
                ref={brandSliderRef}
                className="flex items-center gap-3 overflow-x-auto px-1 pb-2 scrollbar-hide scroll-smooth"
              >
                {POPULAR_BRANDS.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    className="group flex h-[124px] w-[124px] shrink-0 snap-center items-center justify-center overflow-hidden rounded-xl border-2 border-transparent bg-fifth p-2 transition hover:border-primary/50 cursor-pointer"
                  >
                    <img
                      src={b.image.src}
                      alt={b.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollSlider(brandSliderRef, 1)}
                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white shadow-md p-2"
                aria-label="Next brands"
              >
                <img src={left.src} alt="Next" className="h-5 w-5 rotate-180" />
              </button>
            </div>
          </section>
        </>
      )}

      {/* Main Shop Layout */}
      <section className="w-full flex-1 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 py-4 sm:py-6">
        {/* Mobile Filter Trigger */}
        <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-primary bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 cursor-pointer"
          >
            <span>
              {mobileFiltersOpen ? "Hide Filters" : "Filter Products"}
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

        {/* Mobile Collapsible Sidebar */}
        {mobileFiltersOpen && (
          <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:hidden">
            {filterSidebarContent}
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-[235px] xl:w-[250px] shrink-0 rounded-2xl border border-gray-100 bg-white p-4">
            {filterSidebarContent}
          </aside>

          {/* Right Main Content */}
          <div className="w-full min-w-0 flex-1">
            {/* Recommended / Featured Products Strip */}
            <div className="mb-6 rounded-2xl bg-fifth p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-bold text-fourth">
                  Featured Products
                  {activePet ? ` - ${activePet}` : ""}
                </h2>

                <Link
                  href="/brands/pethut"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Explore PetHut →
                </Link>
              </div>

              {isLoadingProducts ? (
                <p className="py-4 text-center text-xs text-gray-500">
                  Loading products...
                </p>
              ) : productsError ? (
                <p className="py-4 text-center text-xs text-red-500">
                  {productsError}
                </p>
              ) : featuredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {featuredProducts.map((product) => (
                    <div
                      key={`rec-${product.id}`}
                      className="min-w-0 [&>div]:w-full [&>div]:!max-w-none"
                    >
                      <Scart
                        id={product.id}
                        name={product.name}
                        brand={product.brand}
                        price={product.price}
                        rating={product.rating}
                        category={product.category}
                        image={product.image}
                        onAddToCart={() => handleAddToCart(product)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-xs text-gray-500">
                  {activePet
                    ? `No ${activePet} products are available right now.`
                    : "Select a pet type to see featured products."}
                </p>
              )}
            </div>

            {/* Results & Sort Bar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs sm:text-sm font-medium text-third">
                  Showing{" "}
                  <span className="font-bold text-gray-800">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </p>

                {searchTerm.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-fifth px-2.5 py-1 text-[11px] font-semibold text-primary cursor-pointer"
                  >
                    <span>Search: &ldquo;{searchTerm}&rdquo;</span>
                    <span>✕</span>
                  </button>
                )}

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Reset all
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSortOpen((prev) => !prev)}
                  className="inline-flex min-w-[165px] items-center justify-between gap-2 rounded-lg border border-primary bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-gray-700 cursor-pointer"
                >
                  <span>
                    {SORT_OPTIONS.find((o) => o.value === sortBy)?.label ||
                      "Featured"}
                  </span>

                  <span className="text-[10px] text-gray-500">▼</span>
                </button>

                {isSortOpen && (
                  <div className="absolute right-0 top-full mt-2 z-30 w-[200px] rounded-2xl border border-gray-100 bg-white p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.09)] space-y-2.5">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSortBy(opt.value);
                          setCurrentPage(1);
                          setIsSortOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 text-left text-xs text-gray-700 hover:text-gray-900 cursor-pointer"
                      >
                        <CheckboxTick checked={sortBy === opt.value} />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Product Grid */}
            {isLoadingProducts ? (
              <div className="rounded-2xl border border-gray-100 py-14 px-4 text-center">
                <p className="text-sm sm:text-base font-medium text-gray-700">
                  Loading products...
                </p>
              </div>
            ) : productsError ? (
              <div className="rounded-2xl border border-gray-100 py-14 px-4 text-center">
                <p className="text-sm sm:text-base font-medium text-red-500">
                  {productsError}
                </p>
              </div>
            ) : paginatedProducts.length === 0 ? (
              <div className="rounded-2xl border border-gray-100 py-14 px-4 text-center">
                <p className="text-sm sm:text-base font-medium text-gray-700">
                  No products match your selected filters.
                </p>

                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-3 rounded-full bg-primary px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="mx-auto grid w-full max-w-[420px] grid-cols-1 justify-items-center gap-4 sm:mx-0 sm:max-w-none sm:grid-cols-2 sm:justify-items-stretch md:grid-cols-3 xl:grid-cols-4 sm:gap-4">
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
          </div>
        </div>
      </section>

      <div className="mt-8">
        <Footer />
      </div>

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
