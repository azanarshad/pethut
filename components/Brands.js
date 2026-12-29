
"use client";

import React, { useEffect, useRef, useState } from "react";
import brands from "../assets/Brands.png";
import YellowCart from "./YellowCart";
import Cart from "./Cart";
import arrow from "../assets/arrow.png";
import LeftPink from "../assets/LeftPink.png";
import RightPink from "../assets/RightPink.png";
import PetMoms from "../assets/PetMoms.png";
import Thebestgiftsforpetmoms from "../assets/The best gifts for pet moms.png";
import BoldButton from "./BoldButton";
import MaskCat from "../assets/MaskCat.png";
import White from "../assets/White.png";
import AddedToCartDrawer from "./AddedToCartDrawer.js";
import barkwall from "../assets/barkwell.png";
import pc from "../assets/pc.png";
import pethut from "../assets/pethut.png";
import pawsandplay from "../assets/PawsandPlay.png";
import weikfield from "../assets/weikfield.png";
import vivaria from "../assets/vivaria.png";
import vetkind from "../assets/vetkind.png";
import hutchandhomes from "../assets/hutchandhomes.png";
import Link from "next/link";

const FEATURED_BRAND_LOGOS = [
  { name: "Barkwell", href: "/brands/barkwell", image: barkwall },
  { name: "Paws & Play", href: "/brands/paws-and-play", image: pawsandplay },
  { name: "Vetkind", href: "/brands/vetkind", image: vetkind },
  { name: "Hutch & Homes", href: "/brands/hutch-and-homes", image: hutchandhomes },
  { name: "PC", href: "/brands/pc", image: pc },
  { name: "PetHut", href: "/brands/pethut", image: pethut },
  { name: "Vivaria", href: "/brands/vivaria", image: vivaria },
  { name: "Weikfield", href: "/brands/weikfield", image: weikfield },
];

function Brands() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const scrollRef = useRef(null);

  // Fetch products from MongoDB
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Products could not be loaded.");
        }

        setProducts(data.products || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Products fetch error:", error);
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

  // Only food products
  const foodProducts = products.filter((product) => {
    const category = (product.category || "").toLowerCase().trim();

    return (
      category === "foods & treats" ||
      category === "food and treats" ||
      category === "food & treats"
    );
  });

  // Add to Cart
  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  // Scroll Products
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const nextItem = el.querySelector(".product-slide");
    if (!nextItem) return;

    const items = el.querySelectorAll(".product-slide");

    const currentIndex = Array.from(items).findIndex(
      (item) => item.offsetLeft >= el.scrollLeft + el.offsetLeft - 5
    );

    const nextIndex = currentIndex + 1;

    if (nextIndex >= items.length) {
      el.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    el.scrollTo({
      left: items[nextIndex].offsetLeft - items[0].offsetLeft,
      behavior: "smooth",
    });
  };

  return (
    <div>
      {/* Brands Section */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">

        {/* Heading + Description */}
        <div className="flex flex-col items-center text-center">
          <img
            className="h-8 w-auto sm:h-10 md:h-12"
            src={brands.src}
            alt="UK brands we love"
          />

          <p className="mt-3 max-w-xl text-xs text-third sm:text-sm md:max-w-2xl">
            Small, independent, and household names. Every brand on PetHut is
            vetted for quality before it joins the shelf.
          </p>
        </div>

        {/* Brand Logos */}
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 sm:grid-cols-4 sm:gap-x-10 md:mt-10 md:gap-x-14 md:gap-y-10 lg:gap-x-16">
          {FEATURED_BRAND_LOGOS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex h-14 w-full items-center justify-center sm:h-16"
            >
              <img
                src={item.image.src}
                alt={item.name}
                className="max-h-12 w-auto max-w-[130px] object-contain transition-transform duration-200 hover:scale-105 sm:max-h-14 md:max-h-16 md:max-w-[155px]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <div className="my-6 w-full px-4 sm:px-6 md:my-8 md:px-12 lg:px-20 xl:px-24">
        <div className="relative w-full overflow-hidden rounded-2xl bg-primary">

          {/* Products Slider */}
          <div
            ref={scrollRef}
            className="
              flex items-stretch
              flex-nowrap
              gap-3
              overflow-x-auto
              scroll-smooth
              snap-x snap-mandatory
              px-3 py-3 sm:px-4 sm:py-4
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >

            {/* Yellow Cart */}
            <div
              className="
                product-slide
                w-full min-w-full shrink-0
                snap-center
                md:w-auto md:min-w-0
                md:shrink-0
              "
            >
              <YellowCart
                title="Buy PetHut"
                logo={White}
                image={MaskCat}
                description={`Everything your pet needs, all in
one place. Shop trusted brands
with fast delivery and no
unnecessary clutter.`}
                buttonText="Shop All"
                href="/shop"
              />
            </div>

            {/* Loading */}
            {loading ? (
              <div className="product-slide flex w-full min-w-full shrink-0 items-center justify-center text-sm text-white snap-center md:w-[220px] md:min-w-0">
                Loading products...
              </div>
            ) : (
              foodProducts.map((product) => (
                <div
                  key={product._id}
                  className="
                    product-slide
                    w-full min-w-full shrink-0
                    snap-center
                    md:w-[220px] md:min-w-0
                    md:shrink-0
                  "
                >
                  <Cart
                    id={product._id}
                    name={product.name}
                    brand={product.brand}
                    price={product.price}
                    oldPrice={product.oldPrice}
                    rating={product.rating}
                    category="Food and treats"
                    image={product.images?.[0]}
                    onAddToCart={() => handleAddToCart(product)}
                  />
                </div>
              ))
            )}

          </div>

          {/* Arrow Button */}
          <button
            type="button"
            onClick={handleScroll}
            aria-label="Scroll products"
            className="absolute right-2 sm:right-4 top-1/2 z-10 flex h-11 w-11 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-transparent shadow-none transition-transform hover:scale-110 active:scale-95"
          >
            <img
              src={arrow.src}
              alt=""
              className="h-full w-full object-contain"
            />
          </button>

        </div>
      </div>

      {/* Pet Moms Banner */}
      <div className="my-6 w-full px-4 sm:px-6 md:my-8 md:px-12 lg:px-20 xl:px-24">
        <div className="relative flex h-[110px] w-full items-stretch justify-center overflow-hidden rounded-2xl bg-fifth sm:h-[130px] md:h-[150px] lg:h-[180px]">

          <img
            src={RightPink.src}
            alt=""
            className="pointer-events-none absolute left-0 top-0 h-full w-auto max-w-[22%] object-cover object-left"
          />

          <img
            src={LeftPink.src}
            alt=""
            className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[22%] object-cover object-right"
          />

          <div className="relative z-10 flex h-full items-stretch gap-3 sm:gap-6 md:gap-10 lg:gap-14">

            <div className="h-full shrink-0">
              <img
                src={PetMoms.src}
                alt="Pet mom with cat"
                className="h-full w-auto object-contain object-bottom"
              />
            </div>

            <div className="flex flex-col items-start justify-center">
              <img
                src={Thebestgiftsforpetmoms.src}
                alt="The best gifts for pet moms"
                className="h-auto w-[110px] object-contain sm:w-[170px] md:w-[220px] lg:w-[270px]"
              />

              <p className="mt-1 text-[8px] leading-tight text-third sm:text-[11px] md:text-xs lg:text-sm">
                Smart tech, stylish finds and more
              </p>

              <Link
                href="/shop"
                className="mt-1.5 inline-block origin-left scale-[0.6] sm:mt-2 sm:scale-75 md:scale-90 lg:scale-100"
              >
                <BoldButton text="Shop now" />
              </Link>
            </div>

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
    </div>
  );
}

export default Brands;
