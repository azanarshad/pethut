
"use client";

import React, { useEffect, useRef, useState } from "react";
import Heading from "./Heading";
import BeatSeller from "../assets/BeatSeller.png";
import left from "../assets/left.png";
import right from "../assets/right.png";
import Cart from "./Cart";
import AddedToCartDrawer from "./AddedToCartDrawer.js";

export default function BestSeller() {
  const productsRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // Fetch products from MongoDB
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Products fetch nahi ho sake.");
        }

        const data = await response.json();

        if (data.success && Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          setProducts([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("BestSeller products error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  // Add to Cart
  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  // Only active Best Seller products
  const bestSellerProducts = products
    .filter(
      (product) =>
        product.badge === "BEST SELLER" &&
        product.isActive !== false
    )
    .map((product) => ({
      ...product,
      id: String(product._id || product.id),
    }));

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
      <div className="w-full px-4 sm:px-10 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        <div className="bg-primary rounded-md p-4">

          {/* Products */}
          <div
            ref={productsRef}
            className="
              flex flex-nowrap items-stretch
              gap-4
              overflow-x-auto
              scrollbar-hide
              snap-x snap-mandatory
            "
          >
            {loading ? (
              <p className="py-8 text-center text-white w-full">
                Loading products...
              </p>
            ) : bestSellerProducts.length > 0 ? (
              bestSellerProducts.map((product) => (
                <div
                  key={product.id}
                  className="
                    w-full
                    min-w-full
                    shrink-0
                    snap-center
                    md:w-[220px]
                    md:min-w-0
                    md:shrink-0
                  "
                >
                  <Cart
                    id={product.id}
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
              <p className="py-8 text-center text-white w-full">
                No Best Seller products available.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Add To Cart Drawer */}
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
