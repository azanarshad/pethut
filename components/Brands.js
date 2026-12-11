"use client";
import { products } from "../app/Data/Products.js";
import React, { useRef, useState } from "react";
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
import pawsnestbrand from "../assets/PawNest.png";
import PromocodeDropdown from "./PromocodeDropdown";
import HutjournalDropDown from "./HutjournalDropDown";
import weikfield from "../assets/weikfield.png";
import vivaria from "../assets/vivaria.png";
import vetkind from "../assets/vetkind.png";
import hutchandhomes from "../assets/hutchandhomes.png";
import Link from "next/link";

function Brands() {
  const foodProducts = products.filter(
    (product) => product.category === "Foods & Treats",
  );

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  const scrollRef = useRef(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 10;

    if (atEnd) {
      el.scrollTo({ left: 0, behavior: "smooth" }); // end pe pohanch ke wapas shuru
    } else {
      el.scrollBy({ left: 460, behavior: "smooth" }); // approx 2 carts
    }
  };

  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        {/* Heading + description */}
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

        {/* Brand logos */}
        {/* Brand logos */}
        <div className="mt-8 flex flex-col items-center gap-6 md:mt-10 md:gap-8">
          {/* Upper row */}
          <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 lg:gap-20">
            <Link
              href="/brands/barkwell"
              className="flex items-center justify-center"
            >
              <img
                src={barkwall.src}
                alt="Barkwell"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/paws-and-play"
              className="flex items-center justify-center"
            >
              <img
                src={pawsandplay.src}
                alt="Paws & Play"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/vetkind"
              className="flex items-center justify-center"
            >
              <img
                src={vetkind.src}
                alt="Vetkind"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/hutch-and-homes"
              className="flex items-center justify-center"
            >
              <img
                src={hutchandhomes.src}
                alt="Hutch & Homes"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>
          </div>

          {/* Lower row */}
          <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 lg:gap-20">
            <Link
              href="/brands/pethut"
              className="flex items-center justify-center"
            >
              <img
                src={pethut.src}
                alt="PetHut"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/pc"
              className="flex items-center justify-center"
            >
              <img
                src={pc.src}
                alt="PC"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/pawnest"
              className="flex items-center justify-center"
            >
              <img
                src={pawsnestbrand.src}
                alt="PawNest"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/weikfield"
              className="flex items-center justify-center"
            >
              <img
                src={weikfield.src}
                alt="Weikfield"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>

            <Link
              href="/brands/vivaria"
              className="flex items-center justify-center"
            >
              <img
                src={vivaria.src}
                alt="Vivaria"
                className="h-12 w-auto max-w-[110px] object-contain transition-transform duration-200 hover:scale-105 sm:h-14 md:h-16"
              />
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        <div className="relative w-full overflow-hidden rounded-2xl bg-primary">
          {/* Horizontal scroll area */}
          <div
            ref={scrollRef}
            className="flex items-stretch gap-3 overflow-x-auto scroll-smooth px-3 py-3 sm:px-4 sm:py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="shrink-0">
              <YellowCart
                title="Buy PetHut"
                logo={White}
                image={MaskCat}
                description={`Everything your pet needs, all in
one place. Shop trusted brands
with fast delivery and no
unnecessary clutter.`}
                buttonText={"Button Text"}
              />
            </div>

            {foodProducts.map((product) => (
              <div key={product.id} className="w-[220px] shrink-0">
                <Cart
                  id={product.id}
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
            ))}
          </div>

          {/* Arrow button */}
          <button
            type="button"
            onClick={handleScroll}
            aria-label="Scroll products"
            className="absolute right-2 sm:right-4 top-1/2 z-10 flex h-11 w-11 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-transparent shadow-none transition-transform hover:scale-110 active:scale-95"
          >
            <img
              src={arrow.src}
              alt=""
              className="h-full w-full object-contain "
            />
          </button>
        </div>
      </div>

      <div className="my-6 w-full px-4 sm:px-6 md:my-8 md:px-12 lg:px-20 xl:px-24">
        <div className="relative flex h-[110px] w-full items-stretch justify-center overflow-hidden rounded-2xl bg-fifth sm:h-[130px] md:h-[150px] lg:h-[180px]">
          {/* Left pattern: full height of box */}
          <img
            src={RightPink.src}
            alt=""
            className="pointer-events-none absolute left-0 top-0 h-full w-auto max-w-[22%] object-cover object-left"
          />

          {/* Right pattern: full height of box */}
          <img
            src={LeftPink.src}
            alt=""
            className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[22%] object-cover object-right"
          />

          {/* Content group (centered) */}
          <div className="relative z-10 flex h-full items-stretch gap-3 sm:gap-6 md:gap-10 lg:gap-14">
            {/* Woman + cat: touches top and bottom, no padding */}
            <div className="h-full shrink-0">
              <img
                src={PetMoms.src}
                alt="Pet mom with cat"
                className="h-full w-auto object-contain object-bottom"
              />
            </div>

            {/* Text */}
            <div className="flex flex-col items-start justify-center">
              <img
                src={Thebestgiftsforpetmoms.src}
                alt="The best gifts for pet moms"
                className="h-auto w-[110px] object-contain sm:w-[170px] md:w-[220px] lg:w-[270px]"
              />

              <p className="mt-1 text-[8px] leading-tight text-third sm:text-[11px] md:text-xs lg:text-sm">
                Smart tech, stylish finds and more
              </p>

              <div className="mt-1.5 origin-left scale-[0.6] sm:mt-2 sm:scale-75 md:scale-90 lg:scale-100">
                <BoldButton text="Shop now" />
              </div>
            </div>
          </div>
        </div>
      </div>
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
