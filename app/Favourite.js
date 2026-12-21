
"use client";

import React, { useEffect, useState } from "react";

import Choose from "@/components/Choose";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

import { Heart, LoaderCircle, Trash2 } from "lucide-react";

export default function Favourite() {
  const [products, setProducts] = useState([]);
  const [loggedIn, setLoggedIn] = useState(null);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [message, setMessage] = useState("");

  // Favourite products backend se fetch karna
  const fetchFavourites = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/favourites", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.status === 401) {
        setLoggedIn(false);
        setProducts([]);
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load favourites.");
      }

      setLoggedIn(true);
      setProducts(data.products || []);
    } catch (error) {
      console.error("Favourite fetch error:", error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, []);

  // Favourite remove karna
  const handleRemoveFavourite = async (productId) => {
    try {
      setRemovingId(productId);
      setMessage("");

      const response = await fetch("/api/favourites", {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (response.status === 401) {
        setLoggedIn(false);
        setProducts([]);
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to remove favourite.");
      }

      setProducts((previous) =>
        previous.filter(
          (product) => product._id !== productId
        )
      );
    } catch (error) {
      console.error("Remove favourite error:", error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Notification />
      <Navbar />
      <Choose />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 md:py-14 lg:px-10">

        {/* Page Heading */}
        <div className="mb-9 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50">
            <Heart
              size={27}
              className="fill-[#F6921E] text-[#F6921E]"
            />
          </div>

          <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl md:text-4xl">
            My Favourites
          </h1>

          <p className="mt-2 max-w-xl text-sm text-gray-500 sm:text-base">
            All the products you love, saved in one place.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <LoaderCircle
              size={38}
              className="animate-spin text-[#F6921E]"
            />

            <p className="mt-4 text-sm text-gray-500">
              Loading your favourites...
            </p>
          </div>
        )}

        {/* Not Logged In */}
        {!loading && loggedIn === false && (
          <div className="mx-auto flex min-h-[300px] max-w-xl flex-col items-center justify-center rounded-2xl border border-gray-100 bg-[#FFFAF4] px-5 py-12 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
              <Heart size={30} className="text-[#F6921E]" />
            </div>

            <h2 className="text-xl font-bold text-[#222222] sm:text-2xl">
              You are not logged in
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Please log in to view and manage your favourite products.
            </p>

            <a
              href="/register"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F6921E] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#df7d0d]"
            >
              Login / Sign Up
            </a>
          </div>
        )}

        {/* Logged In - Empty Favourites */}
        {!loading &&
          loggedIn === true &&
          products.length === 0 && (
            <div className="mx-auto flex min-h-[300px] max-w-xl flex-col items-center justify-center rounded-2xl border border-gray-100 bg-[#FFFAF4] px-5 py-12 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
                <Heart size={30} className="text-[#F6921E]" />
              </div>

              <h2 className="text-xl font-bold text-[#222222] sm:text-2xl">
                No favourites yet!
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                You haven't saved any products to your favourites.
                Explore our collection and save the products you love.
              </p>

              <a
                href="/shop"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F6921E] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#df7d0d]"
              >
                Explore Products
              </a>
            </div>
          )}

        {/* Error Message */}
        {message && (
          <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-center text-sm text-red-600">
            {message}
          </p>
        )}

        {/* Favourite Products */}
        {!loading && loggedIn === true && products.length > 0 && (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <h2 className="text-lg font-bold text-[#222222]">
                Saved Products
              </h2>

              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-[#F6921E]">
                {products.length}{" "}
                {products.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="relative flex min-w-0 flex-col"
                >
                  <Cart
                    id={product._id}
                    name={product.name}
                    brand={product.brand}
                    price={product.price}
                    oldPrice={product.oldPrice}
                    rating={product.rating}
                    category={product.category}
                    image={product.images?.[0]}
                    onAddToCart={() => {
                      console.log("Add to cart:", product._id);
                    }}
                  />

                  <button
                    type="button"
                    disabled={removingId === product._id}
                    onClick={() =>
                      handleRemoveFavourite(product._id)
                    }
                    className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white text-red-500 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label="Remove from favourites"
                    title="Remove from favourites"
                  >
                    {removingId === product._id ? (
                      <LoaderCircle
                        size={19}
                        className="animate-spin"
                      />
                    ) : (
                      <Trash2 size={19} />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <Footer />
    </main>
  );
}
