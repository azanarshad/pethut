
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

import Two from "../assets/Two.png";
import EatingDog from "../assets/EatingDog.png";
import EatingCat from "../assets/EatingCat.png";
import Poodle from "../assets/Poodle.png";
import Parrot from "../assets/Parrot.png";

import Heading from "./Heading";
import CategoryH from "../assets/CategoryH.png";
import left from "../assets/left.png";
import right from "../assets/right.png";
import Feature from "../assets/Feature.png";

import Cart from "./Cart";
import AddedToCartDrawer from "./AddedToCartDrawer.js";

const categories = [
  {
    id: "dog-food",
    title: "Dog Food",
    image: EatingDog,
    filterCategory: "Foods & Treats",
    pet: "Dog",
  },
  {
    id: "cat-food",
    title: "Cat Food",
    image: EatingCat,
    filterCategory: "Foods & Treats",
    pet: "Cat",
  },
  {
    id: "grooming",
    title: "Grooming",
    image: Poodle,
    filterCategory: "Grooming",
    pet: "",
  },
  {
    id: "toys-play",
    title: "Toys & Play",
    image: Parrot,
    filterCategory: "New",
    pet: "",
  },
];

export default function BrandBanner({ brand }) {
  const productsRef = useRef(null);
  const featuredRef = useRef(null);

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // MongoDB se products fetch karna
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/products/get", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Products load nahi ho sake.");
        }

        setAllProducts(Array.isArray(data.products) ? data.products : []);
      } catch (err) {
        console.error("Brand products fetch error:", err);
        setError("Products load nahi ho sake. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  // Current brand ke MongoDB products
  const brandProducts = allProducts.filter((product) => {
    return (
      product.brand?.trim().toLowerCase() ===
      brand?.name?.trim().toLowerCase()
    );
  });

  // Category ke mutabiq products filter karna
  const getCategoryProducts = (item) => {
    return brandProducts.filter((product) => {
      const productCategory = product.category?.toLowerCase() || "";
      const productPet = product.pet?.toLowerCase() || "";
      const productName = product.name?.toLowerCase() || "";

      if (item.id === "dog-food") {
        return (
          productPet === "dog" &&
          productCategory === "foods & treats"
        );
      }

      if (item.id === "cat-food") {
        return (
          productPet === "cat" &&
          productCategory === "foods & treats"
        );
      }

      if (item.id === "grooming") {
        return (
          productCategory.includes("grooming") ||
          productName.includes("grooming")
        );
      }

      if (item.id === "toys-play") {
        return (
          productCategory === "new" ||
          productCategory.includes("toy") ||
          productName.includes("toy")
        );
      }

      return false;
    });
  };

  // Featured products: current brand ke NEW aur BEST SELLER
  const featuredProducts = brandProducts.filter((product) => {
    const badge = product.badge?.toUpperCase().trim();

    return badge === "NEW" || badge === "BEST SELLER";
  });

  return (
    <div>
      {/* First Banner Section - Unchanged */}
      <section className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 my-8">
        <div className="relative w-full max-w-5xl mx-auto h-[170px] sm:h-[210px] md:h-[240px] rounded-[24px] sm:rounded-[28px] overflow-hidden flex items-center justify-center bg-[#f9a640]">
          <img
            src={Two.src}
            alt="Nourish Play Love dogs banner"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          />

          <div className="absolute inset-0 bg-[#f9a640]/45 sm:bg-transparent pointer-events-none" />

          <div className="relative z-10 max-w-[420px] mx-auto px-4 text-center flex flex-col items-center justify-center">
            <h2 className="text-white text-lg sm:text-2xl md:text-[32px] font-extrabold tracking-tight leading-tight">
              Nourish. Play. Love.
            </h2>

            <p className="text-white/95 text-[10px] sm:text-xs md:text-[13px] font-medium mt-1.5 sm:mt-2 max-w-[240px] sm:max-w-[360px] leading-[1.4]">
              Premium pet food, toys &amp; accessories crafted with care for
              every furry family member
            </p>

            <Link
              href="/shop"
              className="mt-3 sm:mt-4 inline-flex items-center justify-center bg-white text-[#f5821f] hover:bg-[#fff8f1] active:scale-95 transition-all duration-200 font-semibold text-[11px] sm:text-xs px-5 sm:px-6 py-1.5 sm:py-2 rounded-full shadow-sm"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Categories */}
      <section className="w-full max-w-[1320px] mx-auto my-8">
        <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <Heading
            headingImage={CategoryH}
            leftImage={right}
            rightImage={left}
            scrollRef={productsRef}
          />
        </div>

        <div
          ref={productsRef}
          className="mt-5 flex flex-nowrap gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((item) => {
            const categoryProducts = getCategoryProducts(item);

            const shopUrl = `/shop?brand=${encodeURIComponent(
              brand?.name || ""
            )}&category=${encodeURIComponent(
              item.filterCategory
            )}${item.pet ? `&pet=${encodeURIComponent(item.pet)}` : ""}`;

            return (
              <Link
                key={item.id}
                href={shopUrl}
                className="group relative shrink-0 snap-start w-[240px] sm:w-[270px] md:w-[290px] lg:w-[calc((100%-60px)/4)] h-[145px] sm:h-[160px] md:h-[170px] rounded-[20px] sm:rounded-[24px] overflow-hidden block shadow-sm"
              >
                <img
                  src={item.image.src}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 select-none"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent pointer-events-none" />

                <div className="absolute bottom-3.5 left-4 right-4 z-10 text-left text-white">
                  <h3 className="text-base sm:text-[18px] font-bold leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] font-normal text-white/90 mt-0.5 leading-snug">
                    {loading
                      ? "Loading products..."
                      : `${categoryProducts.length} products`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <Heading
            headingImage={Feature}
            leftImage={right}
            rightImage={left}
            scrollRef={featuredRef}
          />
        </div>

        <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
          <div className="bg-primary rounded-md p-4">
            <div
              ref={featuredRef}
              className="flex flex-nowrap items-stretch gap-4 overflow-x-auto scrollbar-hide"
            >
              {loading ? (
                <p className="w-full py-8 text-center text-sm font-medium text-white">
                  Loading featured products...
                </p>
              ) : error ? (
                <p className="w-full py-8 text-center text-sm font-medium text-white">
                  {error}
                </p>
              ) : featuredProducts.length > 0 ? (
                featuredProducts.map((product) => (
                  <div
                    key={product._id || product.id}
                    className="w-[220px] shrink-0"
                  >
                    <Cart
                      id={product._id || product.id}
                      name={product.name}
                      brand={product.brand}
                      price={product.price}
                      oldPrice={product.oldPrice}
                      rating={product.rating}
                      category={product.badge}
                      image={product.images?.[0]}
                      onAddToCart={() => handleAddToCart(product)}
                    />
                  </div>
                ))
              ) : (
                <p className="w-full py-8 text-center text-sm font-medium text-white">
                  No featured products available for{" "}
                  {brand?.name || "this brand"} yet.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Add to Cart Drawer */}
        {showDrawer && selectedProduct && (
          <AddedToCartDrawer
            product={selectedProduct}
            image={selectedProduct.images?.[0]}
            plan="hutpass"
            initialDealsMode={true}
            onClose={() => setShowDrawer(false)}
          />
        )}
      </section>
    </div>
  );
}
