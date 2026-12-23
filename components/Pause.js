
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Heading from "./Heading";
import Group90 from "../assets/Group 90.png";
import left from "../assets/left.png";
import right from "../assets/right.png";
import Cart from "./Cart";
import AddedToCartDrawer from "./AddedToCartDrawer.js";

export default function Pause() {
  const productsRef = useRef(null);

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  // Fetch logged-in user's cart
  const fetchCart = useCallback(async (signal) => {
    try {
      const response = await fetch("/api/cart", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        signal,
      });

      if (!response.ok) {
        throw new Error("Cart fetch nahi ho saka.");
      }

      const data = await response.json();

      const items = Array.isArray(data.cart) ? data.cart : [];

      setCartItems(items);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Pause cart error:", error);
        setCartItems([]);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchCart(controller.signal);

    // Listen for cart updates from other components
    const handleCartUpdate = (event) => {
      if (Array.isArray(event.detail)) {
        setCartItems(event.detail);
      } else {
        fetchCart();
      }
    };

    window.addEventListener("pethut-cart-updated", handleCartUpdate);

    return () => {
      controller.abort();
      window.removeEventListener("pethut-cart-updated", handleCartUpdate);
    };
  }, [fetchCart]);

  // Remove product from cart using its cartItemId
  const handleRemove = async (cartItemId) => {
    if (!cartItemId) return;

    try {
      const response = await fetch(
        `/api/cart/${encodeURIComponent(cartItemId)}`,
        {
          method: "DELETE",
          credentials: "include",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Product remove nahi ho saka.");
      }

      let updatedCart;

      if (Array.isArray(data.cart)) {
        updatedCart = data.cart;
      } else {
        updatedCart = cartItems.filter(
          (item) => String(item.cartItemId) !== String(cartItemId)
        );
      }

      setCartItems(updatedCart);

      // Update Navbar and other cart listeners
      window.dispatchEvent(
        new CustomEvent("pethut-cart-updated", {
          detail: updatedCart,
        })
      );
    } catch (error) {
      console.error("Remove cart item error:", error);
      alert("Unable to remove this product. Please try again.");
    }
  };

  // Add to Cart drawer
  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setShowDrawer(true);
  };

  // Hide the complete component when cart is empty
  if (loading || cartItems.length === 0) {
    return null;
  }

  return (
    <div>
      {/* Heading */}
      <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <Heading
          headingImage={Group90.src}
          leftImage={right}
          rightImage={left.src}
          scrollRef={productsRef}
        />
      </div>

      {/* Products Background Box */}
      <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        <div className="bg-primary rounded-md p-4">
          {/* Products */}
          <div
            ref={productsRef}
            className={`flex flex-nowrap items-stretch gap-4 overflow-x-auto scrollbar-hide ${
              cartItems.length === 1 ? "justify-center" : "justify-start"
            }`}
          >
            {cartItems.map((item) => {
              const productId = String(
                item.productId ||
                item.id ||
                item.product?._id ||
                item._id ||
                ""
              );

              return (
                <div
                  key={item.cartItemId}
                  className="w-[220px] shrink-0"
                >
                  <Cart
                    id={productId}
                    removeId={item.cartItemId}
                    name={item.name || item.product?.name}
                    brand={item.brand || item.product?.brand}
                    price={item.price ?? item.product?.price}
                    oldPrice={item.oldPrice ?? item.product?.oldPrice}
                    rating={item.rating ?? item.product?.rating}
                    showCross={true}
                    category="Food and treats"
                    image={
                      item.image ||
                      item.product?.images?.[0] ||
                      item.product?.image
                    }
                    onRemove={handleRemove}
                    onAddToCart={handleAddToCart}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add To Cart Drawer */}
      {showDrawer && selectedProduct && (
        <AddedToCartDrawer
          product={selectedProduct}
          image={selectedProduct.image}
          plan="hutpass"
          initialDealsMode={true}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </div>
  );
}
