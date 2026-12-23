
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import Stars from "../assets/Stars.png";
import BoldButton from "@/components/BoldButton";
import Scart from "./Scart";
import HutPassModal from "./HutPassModal";
import AddedToCartDrawer from "./AddedToCartDrawer";
import { redirectToLogin } from "../lib/authRedirect";

const PENDING_CART_KEY = "pethut-pending-cart-product";
const PENDING_DETAILS_KEY = "pethut-pending-product-details";

const toSrc = (img) =>
  typeof img === "string" ? img : img?.src ?? "";

const num = (v) =>
  parseFloat(String(v ?? "").replace(/[^0-9.]/g, "")) || 0;

const money = (v) => {
  if (v === undefined || v === null || v === "") return "£--.--";

  const str = String(v).trim();
  return str.startsWith("£") ? str : `£${str}`;
};

const getProductId = (product) =>
  product?._id?.toString?.() || product?.id?.toString?.() || "";

const Chip = ({ label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`max-w-full break-words rounded-md border px-3 py-1.5 text-left text-[11px] font-medium transition-colors ${
      active
        ? "border-primary bg-fifth font-semibold text-primary"
        : "border-gray-200 bg-white text-third hover:border-primary"
    }`}
  >
    {label}
  </button>
);

const Radio = ({ active }) => (
  <span
    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
      active ? "border-primary" : "border-gray-300"
    }`}
  >
    {active && (
      <span className="h-2 w-2 rounded-full bg-primary" />
    )}
  </span>
);

/* Small orange outline icons */
const Icon = ({ d, children }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-3.5 w-3.5 shrink-0 fill-none stroke-primary"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const BENEFIT_ICONS = [
  <Icon
    key="a"
    d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"
  />,
  <Icon key="b">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Icon>,
  <Icon
    key="c"
    d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"
  />,
];

const OfferIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-none stroke-primary"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 12l-8 8-9-9V3h8l9 9z" />
    <circle cx="7.5" cy="7.5" r="1.2" />
  </svg>
);

export default function Product({ product }) {
  const router = useRouter();

  const sizes = product?.sizes ?? [];
  const flavours = product?.flavours ?? [];
  const images =
    product?.images ?? (product?.image ? [product.image] : []);

  const hutPass = product?.hutPass ?? {};
  const buyOnce = product?.buyOnce ?? {};

  const productId = getProductId(product);

  const [size, setSize] = useState(
    product?.defaultSize ?? sizes[0] ?? ""
  );

  const [flavour, setFlavour] = useState(
    product?.defaultFlavour ?? flavours[0] ?? ""
  );

  const [plan, setPlan] = useState("once");
  const [qty, setQty] = useState(1);

  // Favourite states
  const [liked, setLiked] = useState(false);
  const [favouriteLoading, setFavouriteLoading] = useState(true);
  const [favouriteBusy, setFavouriteBusy] = useState(false);

  const [activeImg, setActiveImg] = useState(0);

  const [showHutPass, setShowHutPass] = useState(false);
  const [showAdded, setShowAdded] = useState(false);
  const [initialDealsMode, setInitialDealsMode] = useState(false);

  // Similar products from MongoDB
  const [similarProducts, setSimilarProducts] = useState([]);
  const [similarLoading, setSimilarLoading] = useState(true);

  // Fetch similar products
  useEffect(() => {
    const controller = new AbortController();

    const fetchSimilarProducts = async () => {
      try {
        setSimilarLoading(true);

        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Similar products could not load."
          );
        }

        setSimilarProducts(data.products || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Similar products error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSimilarLoading(false);
        }
      }
    };

    fetchSimilarProducts();

    return () => controller.abort();
  }, []);

  // Reset selections when product changes
  useEffect(() => {
    setSize(product?.defaultSize ?? product?.sizes?.[0] ?? "");
    setFlavour(
      product?.defaultFlavour ?? product?.flavours?.[0] ?? ""
    );

    setPlan("once");
    setQty(1);
    setLiked(false);
    setActiveImg(0);
    setShowHutPass(false);
    setShowAdded(false);
    setInitialDealsMode(false);
  }, [productId]);

  // Check whether product is already in favourites
  useEffect(() => {
    if (!productId) {
      setLiked(false);
      setFavouriteLoading(false);
      return;
    }

    const controller = new AbortController();

    const checkFavourite = async () => {
      try {
        setFavouriteLoading(true);

        const response = await fetch("/api/favourites", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });

        const data = await response.json();

        if (response.status === 401) {
          setLiked(false);
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to check favourites."
          );
        }

        const isFavourite = (data.products || []).some(
          (item) => String(item._id) === String(productId)
        );

        setLiked(isFavourite);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Favourite status error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setFavouriteLoading(false);
        }
      }
    };

    checkFavourite();

    return () => controller.abort();
  }, [productId]);

  // Add or remove product from favourites
  const handleFavourite = async () => {
    if (!productId || favouriteBusy || favouriteLoading) return;

    try {
      setFavouriteBusy(true);

      const response = await fetch("/api/favourites", {
        method: liked ? "DELETE" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: String(productId),
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        alert("Please login first to save your favourite products.");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to update favourite."
        );
      }

      setLiked(!liked);
    } catch (error) {
      console.error("Favourite update error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setFavouriteBusy(false);
    }
  };

  // Restore pending purchase after login
  useEffect(() => {
    if (!productId) return;

    const params = new URLSearchParams(window.location.search);

    if (params.get("resumeAction") !== "add-to-cart") return;

    const pendingProductId = sessionStorage.getItem(PENDING_CART_KEY);

    if (pendingProductId !== String(productId)) return;

    const savedDetails = sessionStorage.getItem(PENDING_DETAILS_KEY);

    if (!savedDetails) return;

    try {
      const details = JSON.parse(savedDetails);

      if (details.id !== String(productId)) return;

      sessionStorage.removeItem(PENDING_CART_KEY);
      sessionStorage.removeItem(PENDING_DETAILS_KEY);

      params.delete("resumeAction");

      const query = params.toString();

      const cleanUrl =
        window.location.pathname +
        (query ? `?${query}` : "") +
        window.location.hash;

      window.history.replaceState({}, "", cleanUrl);

      const restoredSize =
        details.size ?? product?.defaultSize ?? sizes[0] ?? "";

      const restoredFlavour =
        details.flavour ??
        product?.defaultFlavour ??
        flavours[0] ??
        "";

      const restoredQty = Math.max(1, Number(details.qty) || 1);

      setSize(restoredSize);
      setFlavour(restoredFlavour);
      setQty(restoredQty);

      if (details.purchaseAction === "hutpass") {
        setPlan("hutpass");
        setInitialDealsMode(false);
        setShowHutPass(true);
      } else {
        setPlan("once");
        setInitialDealsMode(true);
        setShowAdded(true);
      }
    } catch (error) {
      console.error("Pending product restore error:", error);

      sessionStorage.removeItem(PENDING_CART_KEY);
      sessionStorage.removeItem(PENDING_DETAILS_KEY);
    }
  }, [productId]);

  // Find similar product from MongoDB
  const similarItem = useMemo(() => {
    const candidates = similarProducts.filter(
      (item) =>
        getProductId(item) !== productId &&
        item.isActive !== false
    );

    if (!candidates.length) return null;

    const currentCat = String(product?.category ?? "")
      .toLowerCase()
      .trim();

    const currentBrand = String(product?.brand ?? "")
      .toLowerCase()
      .trim();

    const currentPrice = num(product?.price);

    let best = null;
    let bestScore = -1;

    for (const item of candidates) {
      let score = 0;

      const itemCat = String(item?.category ?? "")
        .toLowerCase()
        .trim();

      const itemBrand = String(item?.brand ?? "")
        .toLowerCase()
        .trim();

      const itemPrice = num(item?.price);

      if (itemCat === "sponsored") score += 2;

      if (currentCat && itemCat && itemCat === currentCat) {
        score += 5;
      }

      if (currentBrand && itemBrand && itemBrand === currentBrand) {
        score += 3;
      }

      if (currentPrice > 0 && itemPrice > 0) {
        const diff = Math.abs(currentPrice - itemPrice);

        if (diff <= 10) score += 2;
      }

      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    return best ?? candidates[0];
  }, [similarProducts, product, productId]);

  // Buy once savings calculation
  const buyOncePriceNum = num(buyOnce.price ?? product?.price);

  const comparePriceNum = num(
    buyOnce.oldPrice ?? buyOnce.compareAt ?? product?.oldPrice
  );

  const computedSaveAmount =
    comparePriceNum > buyOncePriceNum
      ? comparePriceNum - buyOncePriceNum
      : 0;

  const computedSavePct =
    comparePriceNum > 0 && computedSaveAmount > 0
      ? Math.round((computedSaveAmount / comparePriceNum) * 100)
      : 0;

  const buyOnceSaveText =
    buyOnce.saveText ??
    (computedSaveAmount > 0
      ? `Save £${computedSaveAmount.toFixed(2)} (-${computedSavePct}%)`
      : "Save £3.00 (-10%)");

  const buyOnceStrikePrice =
    buyOnce.oldPrice ??
    buyOnce.compareAt ??
    product?.oldPrice ??
    (comparePriceNum > 0
      ? money(comparePriceNum.toFixed(2))
      : "£27.99");

  const activeUnitPrice =
    plan === "hutpass"
      ? hutPass.thisOrder ?? product?.price
      : buyOnce.price ?? product?.price;

  // Login verification for both purchase options
  const checkLoginBeforePurchase = async (purchaseAction) => {
    try {
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (
        response.ok &&
        data.loggedIn === true &&
        data.user
      ) {
        return true;
      }

      sessionStorage.setItem(
        PENDING_CART_KEY,
        String(productId)
      );

      sessionStorage.setItem(
        PENDING_DETAILS_KEY,
        JSON.stringify({
          id: String(productId),
          size,
          flavour,
          plan,
          qty,
          purchaseAction,
        })
      );

      redirectToLogin(router, "add-to-cart");

      return false;
    } catch (error) {
      console.error("Login check failed:", error);

      alert("Unable to verify your login. Please try again.");

      return false;
    }
  };

  // Buy Once or Hut Pass button
  const handleButton = async () => {
    if (plan === "hutpass") {
      const isLoggedIn =
        await checkLoginBeforePurchase("hutpass");

      if (!isLoggedIn) return;

      setShowHutPass(true);
    } else {
      const isLoggedIn =
        await checkLoginBeforePurchase("buy-once");

      if (!isLoggedIn) return;

      setInitialDealsMode(true);
      setShowAdded(true);
    }
  };

  // Hut Pass modal selection
  const handleHutPassContinue = async (choice) => {
    if (choice === "new") {
      const isLoggedIn =
        await checkLoginBeforePurchase("hutpass");

      if (!isLoggedIn) return;

      setInitialDealsMode(false);
      setShowHutPass(false);
      setShowAdded(true);
    }
  };

  // Hut Pass details also require login
  const handleHutPassDetails = async () => {
    const isLoggedIn =
      await checkLoginBeforePurchase("hutpass");

    if (!isLoggedIn) return;

    setShowHutPass(true);
  };

  const mainImg = toSrc(images[activeImg]);

  const benefits = hutPass.benefits ?? [
    "Keep saving 5% on every order",
    "Get deliveries on your schedule",
    "Skip, change, or cancel anytime",
  ];

  const offers = product?.offers?.length
    ? product.offers
    : [
        {
          text: "New customers only: Spend £40+ to get 15% off + free shipping with code WELCOME.",
          link: "Shop the deal",
          href: "/deals/welcome",
        },
        {
          text: "Spend £40 On PetHut. Get £15% eGC with code PETHUT.",
          link: "Shop the deal",
          href: "/deals/pethut",
        },
      ];

  const extraParagraphs = Array.isArray(product?.extraParagraphs)
    ? product.extraParagraphs
    : [];

  return (
    <section className="mb-10 w-full max-w-full overflow-x-hidden px-4 sm:mb-12 sm:px-6 md:px-10 lg:px-16 xl:px-24">
      <div className="grid w-full min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[1.08fr_1fr_0.92fr] lg:gap-8">

        {/* LEFT: Product Images */}
        <div className="min-w-0 max-w-full">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-fifth sm:aspect-[4/3]">
            {mainImg && (
              <img
                src={mainImg}
                alt={product?.name ?? "Product"}
                className="h-full w-full rounded-2xl object-cover"
              />
            )}

            {/* Favourite Heart Button */}
            <button
              type="button"
              onClick={handleFavourite}
              disabled={favouriteLoading || favouriteBusy}
              aria-label={
                liked
                  ? "Remove from favourites"
                  : "Add to favourites"
              }
              aria-pressed={liked}
              title={
                liked
                  ? "Remove from favourites"
                  : "Add to favourites"
              }
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105 disabled:cursor-wait disabled:opacity-60"
            >
              {favouriteBusy ? (
                <LoaderCircle
                  size={17}
                  className="animate-spin text-primary"
                />
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className={`h-4 w-4 transition-colors ${
                    liked
                      ? "fill-primary stroke-primary"
                      : "fill-none stroke-primary"
                  }`}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
                </svg>
              )}
            </button>
          </div>

          {/* Product Thumbnails */}
          <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
            {[0, 1, 2].map((i) => {
              const src = toSrc(images[i]);

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => src && setActiveImg(i)}
                  className={`aspect-square min-w-0 overflow-hidden rounded-xl bg-fifth transition sm:aspect-[4/3] ${
                    activeImg === i && src
                      ? "ring-2 ring-primary"
                      : "hover:ring-1 hover:ring-primary/50"
                  }`}
                >
                  {src && (
                    <img
                      src={src}
                      alt={`${product?.name ?? "Product"} image ${i + 1}`}
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* MIDDLE: Product Information */}
        <div className="min-w-0 max-w-full">
          <p className="break-words text-[11px] text-third">
            By{" "}
            <span className="font-semibold uppercase tracking-wide text-primary underline">
              {product?.brand ?? "BARKWELL & CO."}
            </span>
          </p>

          <h1 className="mt-1 break-words text-xl font-extrabold leading-snug text-gray-900 sm:text-2xl">
            {product?.name ??
              "Complete Chicken & Rice Adult Dry Dog Food"}
          </h1>

          <p className="mt-2 break-words text-xs leading-relaxed text-gray-500 sm:text-[13px]">
            {product?.description ??
              "Balanced chicken and rice formula for adult dogs. Supports healthy digestion, strong muscles, and sustained energy for everyday wellbeing."}
          </p>

          <div className="mt-3 flex items-center gap-1.5">
            <img
              src={Stars.src}
              alt="Rating"
              className="h-auto w-[64px] shrink-0 object-contain"
            />

            <span className="text-[11px] text-gray-400">
              {product?.rating ?? "(2 Reviews)"}
            </span>
          </div>

          {product?.badge && (
            <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-md border border-amber-200 bg-[#FFF8EC] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-amber-800">
              <span className="break-words">
                {product.badge}
              </span>
            </div>
          )}

          {sizes.length > 0 && (
            <div className="mt-5">
              <p className="text-xs text-gray-600">
                Size:{" "}
                <strong className="font-bold text-gray-900">
                  {size}
                </strong>
              </p>

              <div className="mt-2 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <Chip
                    key={s}
                    label={s}
                    active={size === s}
                    onClick={() => setSize(s)}
                  />
                ))}
              </div>
            </div>
          )}

          {flavours.length > 0 && (
            <div className="mt-5">
              <p className="break-words text-xs text-gray-600">
                Flavour:{" "}
                <strong className="font-bold text-gray-900">
                  {flavour}
                </strong>
              </p>

              <div className="mt-2 flex flex-wrap gap-2">
                {flavours.map((f) => (
                  <Chip
                    key={f}
                    label={f}
                    active={flavour === f}
                    onClick={() => setFlavour(f)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Purchase Options */}
        <div className="flex min-w-0 max-w-full flex-col gap-3">

          {/* Hut Pass Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setPlan("hutpass")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setPlan("hutpass");
              }
            }}
            className={`min-w-0 cursor-pointer rounded-xl border bg-white p-3.5 text-left transition-colors sm:p-4 ${
              plan === "hutpass"
                ? "border-primary ring-1 ring-primary/20"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <Radio active={plan === "hutpass"} />

              <span className="text-sm font-bold text-gray-900">
                Hut Pass
              </span>

              <span className="text-[11px] text-gray-400">
                · Easy, repeat deliveries
              </span>

              <span
                title="Repeat deliveries with automatic savings"
                className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-gray-300 text-[9px] font-semibold text-gray-400"
              >
                i
              </span>
            </div>

            <p className="mt-2.5 break-words text-xl font-extrabold text-gray-900 sm:text-2xl">
              {money(hutPass.thisOrder ?? product?.price)}{" "}
              <span className="text-[11px] font-normal text-gray-400">
                this order
              </span>
            </p>

            <p className="mt-1 break-words text-[11px] text-gray-500">
              <strong className="font-bold text-gray-900">
                {hutPass.saveText ?? "Save 15% today"}
              </strong>{" "}
              when you set up hutpass.
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleHutPassDetails();
              }}
              className="mt-1 inline-block text-[11px] font-semibold text-primary underline"
            >
              Details
            </button>

            <div className="mt-3 border-t border-gray-100 pt-3">
              <p className="break-words text-sm font-bold text-gray-900">
                {money(hutPass.futurePrice ?? product?.price)}{" "}
                <span className="text-[11px] font-normal text-gray-400">
                  (-{hutPass.futureOff ?? "5%"}) future orders
                </span>
              </p>

              <ul className="mt-2.5 space-y-1.5 text-[11px] text-gray-500">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-2">
                    {BENEFIT_ICONS[i % BENEFIT_ICONS.length]}

                    <span className="min-w-0 break-words">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Buy Once Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setPlan("once")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setPlan("once");
              }
            }}
            className={`min-w-0 cursor-pointer rounded-xl border bg-white p-3.5 text-left transition-colors sm:p-4 ${
              plan === "once"
                ? "border-primary ring-1 ring-primary/20"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="flex items-center gap-2">
              <Radio active={plan === "once"} />

              <span className="text-xs font-medium text-gray-700">
                Buy once
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-gray-900">
                {money(buyOnce.price ?? product?.price)}
              </span>

              <span className="text-[11px] text-gray-400">
                ({buyOnce.unit ?? "£0.75/oz"})
              </span>
            </div>

            <p className="mt-1 break-words text-[11px] text-gray-500">
              <strong className="font-bold text-gray-800">
                {buyOnceSaveText}
              </strong>{" "}

              <span className="text-gray-400 line-through">
                {money(buyOnceStrikePrice)}
              </span>
            </p>
          </div>

          {/* Offers & Paragraphs */}
          <div className="min-w-0 space-y-2.5 pt-0.5 text-[11px] leading-relaxed text-gray-500">
            {offers.map((offer, i) => (
              <p key={i} className="flex items-start gap-2">
                <OfferIcon />

                <span className="min-w-0 break-words">
                  {offer.text}{" "}

                  {offer.link && (
                    <Link
                      href={offer.href ?? "/deals"}
                      className="font-semibold text-primary underline hover:opacity-80"
                    >
                      {offer.link}
                    </Link>
                  )}
                </span>
              </p>
            ))}

            {extraParagraphs.map((para, i) => (
              <p
                key={`p-${i}`}
                className="break-words text-[11px] text-gray-500"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Quantity and Stock */}
          <div className="border-t border-gray-200 pt-3.5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-gray-600">
                  Quantity
                </p>

                <div className="mt-1.5 flex w-28 items-center justify-between rounded-md border border-gray-200 bg-white px-2.5 py-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setQty((q) => Math.max(1, q - 1))
                    }
                    className="px-1 text-sm font-semibold leading-none text-gray-500 hover:text-gray-900"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="text-xs font-bold text-gray-900">
                    {qty}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="px-1 text-sm font-semibold leading-none text-gray-500 hover:text-gray-900"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="min-w-0 text-right">
                <p className="text-xs font-bold text-[#28A745]">
                  {product?.stock ?? "In Stock"}
                </p>

                <p className="mt-0.5 break-words text-[11px] text-gray-500">
                  <strong className="font-bold text-gray-900">
                    {product?.delivery ?? "FREE 1-3 Day delivery"}
                  </strong>{" "}
                  on first order over £40
                </p>
              </div>
            </div>

            <div className="mt-3.5 w-full max-w-full [&>*]:max-w-full [&_button]:w-full [&_button]:rounded-full">
              <BoldButton
                text={
                  plan === "hutpass"
                    ? "Set Up Hut Pass"
                    : "Add to Cart"
                }
                onClick={handleButton}
              />
            </div>
          </div>

          {/* Similar product - MongoDB */}
          {similarItem && (
            <div className="mt-1.5 min-w-0 max-w-full">
              <p className="text-xs font-bold text-gray-900 sm:text-sm">
                Try this similar item by PetHut
              </p>

              <div className="mt-2.5 max-w-full overflow-hidden">
                <Link
                  href={`/product-detail/${getProductId(similarItem)}`}
                  className="block max-w-full [&>div]:!w-full [&>div]:!max-w-full"
                >
                  <Scart
                    id={getProductId(similarItem)}
                    name={similarItem.name}
                    brand={similarItem.brand}
                    price={similarItem.price}
                    rating={similarItem.rating}
                    category="Sponsored"
                    image={
                      similarItem.images?.[0] ??
                      similarItem.image
                    }
                  />
                </Link>
              </div>
            </div>
          )}

          {similarLoading && (
            <p className="mt-2 text-xs text-gray-400">
              Loading similar products...
            </p>
          )}
        </div>
      </div>

      {/* Popups */}
      {showHutPass && (
        <HutPassModal
          onClose={() => setShowHutPass(false)}
          onContinue={handleHutPassContinue}
        />
      )}

      {showAdded && (
        <AddedToCartDrawer
          onClose={() => setShowAdded(false)}
          product={product}
          plan={plan}
          qty={qty}
          image={images[0]}
          size={size}
          flavour={flavour}
          hutPassChoice={plan === "hutpass" ? "new" : ""}
          initialDealsMode={initialDealsMode}
        />
      )}
    </section>
  );
}
