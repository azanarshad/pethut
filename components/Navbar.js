
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRound, Search, X } from "lucide-react";

import png2 from "../assets/png 2.jpg";
import Group2085667987 from "../assets/Group 2085667987.png";
import Vector2 from "../assets/Vector (2).png";
import Vector3 from "../assets/Vector (3).png";

import TransparentButton from "./TransparentButton";
import NavbarCartDrawer from "./NavbarCartDrawer";
import Choose from "./Choose";

import { brandsData } from "@/app/brands/brandsData";
import AddedToCartDrawer from "./AddedToCartDrawer";

export default function Navbar() {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const [loggedIn, setLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const [profileImage, setProfileImage] = useState("");

  // Keep cart state synchronized safely.
  const updateCartState = useCallback((items) => {
    const safeItems = Array.isArray(items) ? items : [];

    setCartItems((previousItems) => {
      // Avoid unnecessary state updates when the same array is received.
      if (previousItems === safeItems) {
        return previousItems;
      }

      return safeItems;
    });
  }, []);

  // Stable callback for NavbarCartDrawer.
  const handleCartChange = useCallback(
    (items) => {
      updateCartState(items);
    },
    [updateCartState]
  );

  // Fetch actual products from MongoDB.
  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setProductsLoading(true);

      try {
        const response = await fetch("/api/products/get", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to fetch products."
          );
        }

        if (!cancelled) {
          setProducts(
            Array.isArray(data.products) ? data.products : []
          );
        }
      } catch (error) {
        console.error("Navbar product search error:", error);
      } finally {
        if (!cancelled) {
          setProductsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch cart directly from MongoDB.
  const fetchCart = async () => {
    try {
      const response = await fetch("/api/cart", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        updateCartState([]);
        return [];
      }

      const items = Array.isArray(data.cart)
        ? data.cart
        : [];

      updateCartState(items);

      return items;
    } catch (error) {
      console.error("Navbar cart loading error:", error);

      updateCartState([]);

      return [];
    }
  };

  // Check login session and fetch profile image.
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
            updateCartState([]);
          }

          return;
        }

        if (!cancelled) {
          setLoggedIn(true);
        }

        // Fetch logged-in user's profile details.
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

        // Load MongoDB cart after login is confirmed.
        if (!cancelled) {
          await fetchCart();
        }
      } catch (error) {
        console.error("Navbar Session Check Error:", error);

        if (!cancelled) {
          setLoggedIn(false);
          setProfileImage("");
          updateCartState([]);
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
  }, [updateCartState]);

  // Listen for cart updates from other components.
  useEffect(() => {
    const handleCartUpdate = (event) => {
      const updatedCart = event?.detail;

      if (Array.isArray(updatedCart)) {
        updateCartState(updatedCart);
      } else if (loggedIn) {
        fetchCart();
      } else {
        updateCartState([]);
      }
    };

    window.addEventListener(
      "pethut-cart-updated",
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        "pethut-cart-updated",
        handleCartUpdate
      );
    };
  }, [loggedIn, updateCartState]);

  // Refresh cart when user returns to this tab.
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        loggedIn
      ) {
        fetchCart();
      }
    };

    window.addEventListener(
      "focus",
      handleVisibilityChange
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.removeEventListener(
        "focus",
        handleVisibilityChange
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [loggedIn]);

  // Live product and brand search.
  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return { products: [], brands: [] };
    }

    const matchedProducts = products
      .filter((product) => {
        const name = String(product.name || "").toLowerCase();
        const brand = String(product.brand || "").toLowerCase();
        const category = String(product.category || "").toLowerCase();

        return (
          name.includes(query) ||
          brand.includes(query) ||
          category.includes(query)
        );
      })
      .slice(0, 5);

    const matchedBrands = (brandsData || [])
      .filter((brand) =>
        String(brand.name || "")
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 4);

    return {
      products: matchedProducts,
      brands: matchedBrands,
    };
  }, [search, products]);

  // Search submit.
  const handleSearch = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (!query) return;

    setShowSearchResults(false);
    setMenuOpen(false);

    router.push(`/shop?q=${encodeURIComponent(query)}`);
  };

  // Close search dropdown.
  const closeSearch = () => {
    setShowSearchResults(false);
  };

  // Open cart.
  const openCart = async () => {
    setMenuOpen(false);

    if (!loggedIn) {
      router.push("/login");
      return;
    }

    await fetchCart();

    setCartOpen(true);
  };

  // Safe cart array.
  const safeCartItems = Array.isArray(cartItems)
    ? cartItems
    : [];

  // Cart count.
  const cartCount = safeCartItems.reduce(
    (total, item) => {
      const quantity = Number(item?.qty ?? 1);

      return (
        total +
        (
          Number.isFinite(quantity) && quantity > 0
            ? quantity
            : 0
        )
      );
    },
    0
  );

  // Profile image component.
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

  // Search dropdown component.
  const SearchDropdown = () => {
    const hasProducts = searchResults.products.length > 0;
    const hasBrands = searchResults.brands.length > 0;
    const hasResults = hasProducts || hasBrands;

    return (
      <div className="absolute left-0 top-full z-[70] mt-2 w-full min-w-[290px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">

        {/* Product Results */}
        {hasProducts && (
          <div className="p-3">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Products
            </p>

            <div className="flex flex-col gap-1">
              {searchResults.products.map((product) => {
                const productId = product._id || product.id;

                const image =
                  product.images?.[0] || product.image || "";

                return (
                  <Link
                    key={String(productId)}
                    href={`/product-detail/${productId}`}
                    onClick={closeSearch}
                    className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-secondary"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-50">
                      {image ? (
                        <img
                          src={image}
                          alt={product.name || "Product"}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="text-xs text-gray-400">
                          No image
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-800">
                        {product.name}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-primary">
                        £{Number(product.price || 0).toFixed(2)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Brand Results */}
        {hasBrands && (
          <div className="border-t border-gray-100 p-3">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Brands
            </p>

            <div className="flex flex-col gap-1">
              {searchResults.brands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  onClick={closeSearch}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-secondary"
                >
                  <span>{brand.name}</span>
                  <span className="text-primary">
                    View brand →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Loading */}
        {productsLoading && !hasResults && (
          <p className="px-4 py-4 text-sm text-gray-500">
            Loading products...
          </p>
        )}

        {/* No Results */}
        {!productsLoading && !hasResults && (
          <p className="px-4 py-4 text-sm text-gray-500">
            No matching products or brands found.
          </p>
        )}

        {/* Search all */}
        <button
          type="button"
          onClick={handleSearch}
          className="flex w-full items-center justify-center gap-2 border-t border-gray-100 px-4 py-3 text-sm font-semibold text-primary transition hover:bg-secondary"
        >
          <Search size={16} />
          Search for &ldquo;{search.trim()}&rdquo;
        </button>
      </div>
    );
  };

  return (
    <main>
      <nav className="sticky top-0 z-50 w-full bg-white px-4 py-4 shadow-md sm:px-6 md:px-12 lg:px-20 xl:px-24">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 lg:flex-nowrap">

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={png2.src}
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Search Bar */}
          <div className="relative order-3 w-full lg:order-none lg:mx-3 lg:max-w-xs lg:flex-1">

            <form
              onSubmit={handleSearch}
              className="flex items-center gap-2 rounded-full bg-secondary px-3 py-2"
            >
              <input
                type="text"
                value={search}
                placeholder="Search Food, Toys, Flea Treatment..."
                autoComplete="off"
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setShowSearchResults(false);
                  }
                }}
                className="min-w-0 flex-1 border-none bg-transparent text-sm outline-none"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setShowSearchResults(false);
                  }}
                  aria-label="Clear search"
                  className="text-gray-400 transition hover:text-gray-700"
                >
                  <X size={17} />
                </button>
              )}

              <button type="submit" aria-label="Search">
                <Search
                  size={20}
                  className="shrink-0 text-gray-700"
                />
              </button>
            </form>

            {/* Live Search Results */}
            {search.trim() !== "" && showSearchResults && (
              <SearchDropdown />
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-3 sm:gap-5 lg:flex lg:gap-6">

            {/* Hutpass */}
            <Link
              href="/hutpass"
              className="flex cursor-pointer items-center gap-2"
            >
              <img
                src={Group2085667987.src}
                alt=""
                className="h-5 w-5 object-contain"
              />

              <span className="text-sm font-medium text-gray-700">
                Hutpass
              </span>
            </Link>

            {/* Favourite */}
            <Link
              href="/favourite"
              className="flex cursor-pointer items-center gap-2"
            >
              <img
                src={Vector2.src}
                alt=""
                className="h-5 w-5 object-contain"
              />

              <span className="text-sm font-medium text-gray-700">
                Favourite
              </span>
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={openCart}
              className="flex cursor-pointer items-center gap-2"
            >
              <img
                src={Vector3.src}
                alt=""
                className="h-5 w-5 object-contain"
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
          <div className="hidden items-center sm:flex">
            {!authLoading &&
              (loggedIn ? (
                <ProfileButton />
              ) : (
                <Link href="/register">
                  <TransparentButton text="Sign Up" />
                </Link>
              ))}
          </div>

          {/* Mobile Menu Icon */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="shrink-0 text-3xl text-gray-800 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mt-4 flex flex-col gap-4 border-t border-gray-200 pt-5 lg:hidden">

            {/* Hutpass */}
            <Link
              href="/hutpass"
              onClick={() => setMenuOpen(false)}
              className="flex cursor-pointer items-center gap-2"
            >
              <img
                src={Group2085667987.src}
                alt=""
                className="h-5 w-5 object-contain"
              />

              <span>Hutpass</span>
            </Link>

            {/* Favourite */}
            <Link
              href="/favourite"
              onClick={() => setMenuOpen(false)}
              className="flex cursor-pointer items-center gap-2"
            >
              <img
                src={Vector2.src}
                alt=""
                className="h-5 w-5 object-contain"
              />

              <span>Favourite</span>
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={openCart}
              className="flex cursor-pointer items-center gap-2 text-left"
            >
              <img
                src={Vector3.src}
                alt=""
                className="h-5 w-5 object-contain"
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
              {!authLoading &&
                (loggedIn ? (
                  <ProfileButton mobile />
                ) : (
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                  >
                    <TransparentButton text="Sign Up" />
                  </Link>
                ))}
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
        <AddedToCartDrawer
          items={safeCartItems}
          onClose={() => setCartOpen(false)}
          onCartChange={handleCartChange}
        />
      )}
    </main>
  );
}
