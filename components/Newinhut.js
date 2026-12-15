"use client";

import React, { useState } from "react";
import Heading from "./Heading";
import New from "../assets/New.png";
import Scart from "./Scart";
import Cart from "./Cart";
import { products } from "../app/Data/Products.js";
import AddedToCartDrawer from "./AddedToCartDrawer";

export default function Newinhut() {
  const scartProducts = products
    .filter((product) => product.category === "New")
    .slice(0, 3);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  const cartProduct = products.find(
    (product) =>
      product.category === "New" && product.id !== scartProducts[0]?.id,
  );

  return (
    <div>
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <Heading
          headingImage={New.src}
          subtitle={"Fresh arrivals from UK pet brands, added this week."}
          buttonText={"See All ->"}
          buttonHref="/shop/toys"
        />
      </div>

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        <div className="grid grid-cols-1 items-stretch gap-4 rounded-2xl bg-primary p-3 sm:p-4 md:grid-cols-2 lg:grid-cols-[1fr_0.9fr_1fr] lg:gap-4 lg:p-5">
          {/* Center Big Card */}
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

          {/* Left Column */}
          <div className="flex min-w-0 flex-col gap-3 lg:order-first">
            {scartProducts.map((product) => (
              <div
                key={product.id}
                className="min-w-0 flex-1 [&>div]:h-full [&>div]:w-full [&>div]:!max-w-none"
              >
                <Scart
                  id={product.id}
                  name={product.name}
                  brand={product.brand}
                  price={product.price}
                  rating={product.rating}
                  category={product.category}
                  image={product.images?.[0]}
                  onAddToCart={() => handleAddToCart(product)}
                />
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex min-w-0 flex-col gap-3">
            {scartProducts.map((product) => (
              <div
                key={product.id}
                className="min-w-0 flex-1 [&>div]:h-full [&>div]:w-full [&>div]:!max-w-none"
              >
                <Scart
                  id={product.id}
                  name={product.name}
                  brand={product.brand}
                  price={product.price}
                  rating={product.rating}
                  category={product.category}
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
