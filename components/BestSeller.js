"use client";
import { products } from "../app/Data/Products.js";
import React, { useRef, useState } from "react";
import Heading from "./Heading";
import BeatSeller from "../assets/BeatSeller.png";
import left from "../assets/left.png";
import right from "../assets/right.png";
import Cart from "./Cart";
import AddedToCartDrawer from "./AddedToCartDrawer.js";

export default function BestSeller() {
  const productsRef = useRef(null);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  // Products Array
  const foodProducts = products.filter(
    (product) => product.category === "Foods & Treats",
  );

  return (
    <div>
      {/* Heading */}
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
      <Heading
        headingImage={BeatSeller}
        subtitle="Fresh off the shelf, loved by thousands of UK pets."
        leftImage={right}
        rightImage={left}
        scrollRef={productsRef}
      />
      </div>

      {/* Products Background Box */}
      <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        <div className="bg-primary rounded-md p-4">
          {/* Products */}
          <div
            ref={productsRef}
            className="flex flex-nowrap items-stretch gap-4 overflow-x-auto scrollbar-hide"
          >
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
