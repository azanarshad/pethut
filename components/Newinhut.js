
"use client";

import React, { useEffect, useState } from "react";
import Heading from "./Heading";
import New from "../assets/New.png";
import Scart from "./Scart";
import Cart from "./Cart";
import AddedToCartDrawer from "./AddedToCartDrawer";

export default function Newinhut() {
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
          console.error("New products error:", error);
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

  // Only active NEW badge products
  const newProducts = products
    .filter(
      (product) =>
        String(product.badge || "").trim().toUpperCase() === "NEW" &&
        product.isActive !== false
    )
    .map((product) => ({
      ...product,
      id: String(product._id || product.id),
    }));

  // Same 3 NEW products for left and right sides
  const scartProducts = newProducts.slice(0, 3);

  // Separate center Cart product
  const cartProduct = newProducts[3] || null;

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  return (
    <div>
      {/* Heading */}
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <Heading
          headingImage={New.src}
          subtitle="Fresh arrivals from UK pet brands, added this week."
          buttonText="See All ->"
          buttonHref="/shop/toys"
        />
      </div>

      {/* Products Background Box */}
      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        <div className="grid grid-cols-1 items-stretch gap-4 rounded-2xl bg-primary p-3 sm:p-4 md:grid-cols-2 lg:grid-cols-[1fr_0.9fr_1fr] lg:gap-4 lg:p-5">

          {loading ? (
            <p className="col-span-full py-8 text-center text-white">
              Loading new products...
            </p>
          ) : newProducts.length === 0 ? (
            <p className="col-span-full py-8 text-center text-white">
              No new products available.
            </p>
          ) : (
            <>
              {/* Center Big Card - Separate Product */}
              <div className="order-first flex min-w-0 w-full md:col-span-2 lg:order-none lg:col-span-1 [&>a]:!w-full [&>a]:!max-w-none [&>a>div]:!w-full [&>a>div]:!max-w-none [&>div]:!w-full [&>div]:!max-w-none">
                {cartProduct && (
                  <Cart
                    id={cartProduct.id}
                    name={cartProduct.name}
                    brand={cartProduct.brand}
                    price={cartProduct.price}
                    oldPrice={cartProduct.oldPrice}
                    rating={cartProduct.rating}
                    category={cartProduct.badge}
                    rossicon={cartProduct.rossicon}
                    image={cartProduct.images?.[0]}
                    onAddToCart={() => handleAddToCart(cartProduct)}
                  />
                )}
              </div>

              {/* Left Column - 3 Scart Products */}
              <div className="flex min-w-0 flex-col gap-3 lg:order-first">
                {scartProducts.map((product) => (
                  <div
                    key={`left-${product.id}`}
                    className="min-w-0 flex-1 [&>div]:h-full [&>div]:w-full [&>div]:!max-w-none"
                  >
                    <Scart
                      id={product.id}
                      name={product.name}
                      brand={product.brand}
                      price={product.price}
                      rating={product.rating}
                      category={product.badge}
                      image={product.images?.[0]}
                      onAddToCart={() => handleAddToCart(product)}
                    />
                  </div>
                ))}
              </div>

              {/* Right Column - Same 3 Scart Products */}
              <div className="flex min-w-0 flex-col gap-3">
                {scartProducts.map((product) => (
                  <div
                    key={`right-${product.id}`}
                    className="min-w-0 flex-1 [&>div]:h-full [&>div]:w-full [&>div]:!max-w-none"
                  >
                    <Scart
                      id={product.id}
                      name={product.name}
                      brand={product.brand}
                      price={product.price}
                      rating={product.rating}
                      category={product.badge}
                      image={product.images?.[0]}
                      onAddToCart={() => handleAddToCart(product)}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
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
