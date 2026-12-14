const PET_SLUG_MAP = {
  dog: "Dog",
  cat: "Cat",
  bird: "Bird",
  "small-pet": "Small Pet",
  fish: "Fish",
  horse: "Horse",
  reptile: "Reptile",
};

const CATEGORY_SLUG_MAP = {
  food: "Food",
  "pet-food": "Pet Food",
  "dry-food": "Dry Food",
  "wet-food": "Wet Food",
  "puppy-food": "Puppy Food",
  treats: "Treats",
  toys: "Toys",
  "toys-play": "Toys & Play",
  "beds-crates": "Beds & Crates",
  beds: "Beds & Crates",
  "health-pharmacy": "Health & Pharmacy",
  grooming: "Grooming",
  "cleaning-potty": "Cleaning & Potty",
  supplies: "Supplies",
  deals: "Deals",
  new: "Toys",
};

function toTitleCase(slug) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function resolveShopProps({ slugSegments = [], searchParams = {} } = {}) {
  const cleanSegments = Array.isArray(slugSegments)
    ? slugSegments.map((s) => decodeURIComponent(String(s)).toLowerCase())
    : [];

  let initialPet = typeof searchParams.pet === "string" ? searchParams.pet : "";
  let initialCategory =
    typeof searchParams.category === "string" ? searchParams.category : "";
  let initialBrand =
    typeof searchParams.brand === "string" ? searchParams.brand : "";
  const initialSearch =
    typeof searchParams.q === "string" ? searchParams.q : "";
  let initialDealsOnly =
    searchParams.deals === "true" || searchParams.deals === "1";

  const breadcrumbParts = ["Home"];

  for (let i = 0; i < cleanSegments.length; i += 1) {
    const seg = cleanSegments[i];
    if (seg === "brands" && cleanSegments[i + 1]) {
      initialBrand = toTitleCase(cleanSegments[i + 1]);
      breadcrumbParts.push("Brands", initialBrand);
      i += 1;
      continue;
    }

    if (PET_SLUG_MAP[seg] && !initialPet) {
      initialPet = PET_SLUG_MAP[seg];
      breadcrumbParts.push(initialPet);
      continue;
    }

    if (seg === "deals") {
      initialDealsOnly = true;
      breadcrumbParts.push("Deals");
      continue;
    }

    if (CATEGORY_SLUG_MAP[seg]) {
      initialCategory = CATEGORY_SLUG_MAP[seg];
      breadcrumbParts.push(initialCategory);
      continue;
    }

    const label = toTitleCase(seg);
    if (!initialCategory) initialCategory = label;
    breadcrumbParts.push(label);
  }

  // Decide template variant: "category" when browsing a category without a specific pet, else "pet" (Dog default)
  const hasCategoryOnly = Boolean(initialCategory) && !initialPet && !initialBrand;
  const variant = hasCategoryOnly ? "category" : "pet";

  let title = "Dog Supplies";
  if (initialBrand && initialCategory) {
    title = `${initialBrand} ${initialCategory}`;
  } else if (initialBrand) {
    title = `${initialBrand} Shop`;
  } else if (initialPet && initialCategory) {
    title = `${initialPet} ${initialCategory}`;
  } else if (initialPet) {
    title = `${initialPet} Supplies`;
  } else if (initialCategory) {
    title =
      initialCategory.toLowerCase() === "food"
        ? "Pet Food"
        : initialCategory;
  } else if (initialDealsOnly) {
    title = "PetHut Deals";
  } else if (initialSearch) {
    title = `Results for "${initialSearch}"`;
  }

  if (breadcrumbParts.length === 1) {
    if (initialPet) breadcrumbParts.push(initialPet);
    else if (initialBrand) breadcrumbParts.push("Brands", initialBrand);
    else if (initialCategory) breadcrumbParts.push(initialCategory);
    else if (initialDealsOnly) breadcrumbParts.push("Deals");
    else breadcrumbParts.push("Dog");
  }

  return {
    variant,
    title,
    breadcrumb: breadcrumbParts.join(" / "),
    initialBrand,
    initialCategory,
    initialPet,
    initialSearch,
    initialDealsOnly,
  };
}
