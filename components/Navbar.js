
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRound } from "lucide-react";

import png2 from "../assets/png 2.jpg";
import Group15 from "../assets/Group 15.png";
import Group2085667987 from "../assets/Group 2085667987.png";
import Vector2 from "../assets/Vector (2).png";
import Vector3 from "../assets/Vector (3).png";

import TransparentButton from "./TransparentButton";
import NavbarCartDrawer from "./NavbarCartDrawer";
import Choose from "./Choose";

const CART_STORAGE_KEY = "pethut-cart";

export default function Navbar() {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Authentication state
  const [loggedIn, setLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // User profile image
  const [profileImage, setProfileImage] = useState("");

  // Check login session and fetch profile image
  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || data.loggedIn !== true) {
          if (!cancelled) {
            setLoggedIn(false);
            setProfileImage("");
          }
          return;
        }

        if (!cancelled) {
          setLoggedIn(true);
        }

        // Fetch logged-in user's profile details
        const profileResponse = await fetch("/api/profile", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const profileData = await profileResponse.json();

        if (!cancelled) {
          if (profileResponse.ok && profileData.success) {
            setProfileImage(
              profileData.user?.profileImage || ""
            );
          } else {
            setProfileImage("");
          }
        }
      } catch (error) {
        console.error("Navbar Session Check Error:", error);

        if (!cancelled) {
          setLoggedIn(false);
          setProfileImage("");
        }
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    };

    checkSession();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load cart
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (savedCart) {
        const parsed = JSON.parse(savedCart);

        queueMicrotask(() => {
          setCartItems(Array.isArray(parsed) ? parsed : []);
        });
      }
    } catch (error) {
      console.error("Unable to load cart:", error);
    }

    const handleCartUpdate = (event) => {
      setCartItems(event.detail || []);
    };

    window.addEventListener("pethut-cart-updated", handleCartUpdate);

    return () => {
      window.removeEventListener(
        "pethut-cart-updated",
        handleCartUpdate
      );
    };
  }, []);

  // Search
  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    setShowSearchResults(false);
    setMenuOpen(false);

    router.push(`/shop?q=${encodeURIComponent(search.trim())}`);
  };

  // Open Cart
  const openCart = () => {
    setMenuOpen(false);
    setCartOpen(true);
  };

  // Cart Count
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.qty || 1),
    0
  );

  // Profile Image Component
  const ProfileButton = ({ mobile = false }) => {
    return (
      <Link
        href="/account"
        onClick={() => {
          if (mobile) setMenuOpen(false);
        }}
        aria-label="My Profile"
        title="My Profile"
        className={`flex items-center justify-center overflow-hidden rounded-full border border-primary text-primary transition hover:bg-secondary ${
          mobile ? "h-11 w-11" : "h-10 w-10"
        }`}
      >
        {profileImage ? (
          <img
            src={profileImage}
            alt="My Profile"
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <UserRound size={23} />
        )}
      </Link>
    );
  };

  return (
    <main>
      <nav className="sticky top-0 z-50 w-full bg-white shadow-md px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 py-4">

        <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={png2.src}
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Search Bar */}
          <div className="relative order-3 lg:order-none w-full lg:flex-1 lg:max-w-xs lg:mx-3">

            <form
              onSubmit={handleSearch}
              className="bg-secondary rounded-full px-3 py-1.5 flex items-center gap-2"
            >
              <input
                type="text"
                value={search}
                placeholder="Search Food, Toys, Flea Treatment..."
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-sm"
              />

              <button type="submit" aria-label="Search">
                <img
                  src={Group15.src}
                  alt="Search"
                  className="h-5 w-5 object-contain shrink-0"
                />
              </button>
            </form>

            {/* Search Result */}
            {search.trim() !== "" && showSearchResults && (
              <div className="absolute top-full left-0 mt-2 z-[60] w-full rounded-xl bg-white shadow-lg border border-gray-100 overflow-hidden">

                <Link
                  href={`/shop?q=${encodeURIComponent(search.trim())}`}
                  onClick={() => {
                    setShowSearchResults(false);
                    setMenuOpen(false);
                  }}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-secondary transition"
                >
                  Search for &ldquo;{search}&rdquo;
                </Link>

              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-3 sm:gap-5 lg:gap-6">

            {/* Hutpass */}
            <Link
              href="/hutpass"
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Group2085667987.src}
                alt=""
                className="w-5 h-5 object-contain"
              />

              <span className="text-sm font-medium text-gray-700">
                Hutpass
              </span>
            </Link>

            {/* Favourite */}
            <Link
              href="/favourite"
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Vector2.src}
                alt=""
                className="w-5 h-5 object-contain"
              />

              <span className="text-sm font-medium text-gray-700">
                Favourite
              </span>
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={openCart}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Vector3.src}
                alt=""
                className="w-5 h-5 object-contain"
              />

              <span className="text-sm font-medium text-gray-700">
                Cart
              </span>

              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Desktop Login / Profile */}
          <div className="hidden sm:flex items-center">

            {!authLoading && (
              loggedIn ? (
                <ProfileButton />
              ) : (
                <Link href="/register">
                  <TransparentButton text="Sign Up" />
                </Link>
              )
            )}

          </div>

          {/* Mobile Menu Icon */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden text-3xl text-gray-800 shrink-0"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-4 pt-5 mt-4 border-t border-gray-200">

            {/* Hutpass */}
            <Link
              href="/hutpass"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Group2085667987.src}
                alt=""
                className="w-5 h-5 object-contain"
              />

              <span>Hutpass</span>
            </Link>

            {/* Favourite */}
            <Link
              href="/favourite"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={Vector2.src}
                alt=""
                className="w-5 h-5 object-contain"
              />

              <span>Favourite</span>
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={openCart}
              className="flex items-center gap-2 cursor-pointer text-left"
            >
              <img
                src={Vector3.src}
                alt=""
                className="w-5 h-5 object-contain"
              />

              <span>Cart</span>

              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Login / Profile */}
            <div className="sm:hidden">

              {!authLoading && (
                loggedIn ? (
                  <ProfileButton mobile />
                ) : (
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                  >
                    <TransparentButton text="Sign Up" />
                  </Link>
                )
              )}

            </div>

            {/* Choose Menu */}
            <div className="border-t border-gray-200 pt-3">
              <Choose insideMobileMenu />
            </div>

          </div>
        )}

      </nav>

      {/* Navbar Cart Drawer */}
      {cartOpen && (
        <NavbarCartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onCartChange={setCartItems}
        />
      )}

    </main>
  );
}
