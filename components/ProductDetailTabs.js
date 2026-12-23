
"use client";

import React, { useEffect, useRef, useState } from "react";
import Vector from "../assets/Vector.png";
import Box from "../assets/Box.png";
import YellowCart from "./YellowCart";
import Maskdog from "../assets/Maskdog.png";
import Cart from "./Cart";
import more from "../assets/More.png";
import Heading from "./Heading";
import leftarrow from "../assets/leftarrow.png";
import rightarrow from "../assets/rightarrow.png";
import Review from "./Review";
import Like from "../assets/Like.png";
import Seems from "../assets/Seems.png";
import Questions from "./Questions";
import AddedToCartDrawer from "./AddedToCartDrawer";
import { brandsData } from "../app/brands/brandsData";

const TABS = [
  { key: "description", label: "Description" },
  { key: "ingredients", label: "Ingredients and nutrition" },
  { key: "guide", label: "Guide" },
  { key: "delivery", label: "Delivery and returns" },
];

const DEFAULTS = {
  description: {
    text: "",
    bullets: [],
    tags: [],
  },
  ingredients: {
    ingredients: "",
    analytical: [],
  },
  guide: [],
  delivery: {
    shipping: "",
    returns: "",
  },
};

export default function ProductDetailTabs({
  product,
  content = {},
  onAddAllToCart,
}) {
  const [active, setActive] = useState("description");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Favourite products
  const [favouriteProducts, setFavouriteProducts] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const productsRef = useRef(null);
  const likeRef = useRef(null);
  const seemRef = useRef(null);

  // MongoDB se products fetch karna
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch("/api/products/get", {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Products load nahi ho sake."
          );
        }

        const formattedProducts = (result.products || [])
          .filter((item) => item.isActive !== false)
          .map((item) => ({
            ...item,
            id: String(item._id || item.id),
            _id: String(item._id || item.id),
            sellerId: item.sellerId
              ? String(item.sellerId)
              : null,
            images: Array.isArray(item.images)
              ? item.images
              : [],
            price: Number(item.price || 0),
            oldPrice: Number(item.oldPrice || 0),
            rating: Number(item.rating || 0),
            stock: Number(item.stock || 0),
            badge: item.badge || "",
          }));

        setProducts(formattedProducts);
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

  // Logged-in user ke favourite products fetch karna
  useEffect(() => {
    const controller = new AbortController();

    const fetchFavourites = async () => {
      try {
        const response = await fetch("/api/favourites", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          setFavouriteProducts([]);
          return;
        }

        const formattedFavourites = (result.products || []).map(
          (item) => ({
            ...item,
            id: String(item._id || item.id),
            _id: String(item._id || item.id),
            images: Array.isArray(item.images) ? item.images : [],
            price: Number(item.price || 0),
            oldPrice: Number(item.oldPrice || 0),
            rating: Number(item.rating || 0),
          })
        );

        setFavouriteProducts(formattedFavourites);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Favourites fetch error:", error);
          setFavouriteProducts([]);
        }
      }
    };

    fetchFavourites();

    return () => controller.abort();
  }, []);

  // Current product ki MongoDB ID
  const currentProductId = String(
    product?._id || product?.id || ""
  );

  // Current product ka brand find karna
  const currentBrand = brandsData.find((item) => {
    const productBrand = product?.brand?.trim().toLowerCase();

    return (
      item.name?.trim().toLowerCase() === productBrand ||
      item.slug?.trim().toLowerCase() === productBrand
    );
  });

  // Selected product ka apna details data
  const details = product?.details || {};

  // Related products: same pet aur same category
  const pro = product
    ? products
        .filter(
          (item) =>
            item.id !== currentProductId &&
            item.pet === product.pet &&
            item.category === product.category
        )
        .slice(0, 4)
    : [];

  // MORE PRODUCTS: same pet aur same brand
  const moreProducts = product
    ? products.filter(
        (item) =>
          item.id !== currentProductId &&
          item.pet === product.pet &&
          item.brand === product.brand
      )
    : [];

  // LIKE: current product ke ilawa products
  const likeProducts = products.filter(
    (item) => item.id !== currentProductId
  );

  // Favourite se product remove karna
  const handleRemoveFavourite = async (productId) => {
    if (!productId) return;

    try {
      const response = await fetch("/api/favourites", {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: String(productId),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Favourite remove nahi ho saka."
        );
      }

      setFavouriteProducts((previous) =>
        previous.filter(
          (item) => String(item._id || item.id) !== String(productId)
        )
      );
    } catch (error) {
      console.error("Remove favourite error:", error);
      alert("Unable to remove favourite. Please try again.");
    }
  };

  // Add to Cart
  const handleAddToCart = (selectedItem) => {
    setSelectedProduct(selectedItem);
    setShowDrawer(true);
  };

  // Description
  const description = {
    ...DEFAULTS.description,
    text: product?.description || DEFAULTS.description.text,
    ...content.description,
  };

  // Ingredients
  const ingredients = {
    ...DEFAULTS.ingredients,
    ingredients: details.ingredients?.length
      ? `Ingredients: ${details.ingredients.join(", ")}.`
      : DEFAULTS.ingredients.ingredients,
    analytical: details.nutrition
      ? [
          {
            label: "Analytical constituents:",
            value: `Protein ${details.nutrition.protein} · Fat ${details.nutrition.fat} · Fibre ${details.nutrition.fibre} · Ash ${details.nutrition.ash}`,
          },
        ]
      : DEFAULTS.ingredients.analytical,
    ...content.ingredients,
  };

  // Guide
  const guide = details.guide
    ? [
        {
          label: "Pet Type:",
          value: product?.pet || "N/A",
        },
        {
          label: "Pet Size Suitability:",
          value: details.guide.size || "N/A",
        },
        {
          label: "Pet Age / Life Stage:",
          value: details.guide.age || "N/A",
        },
        {
          label: "Pet Weight Range (kg):",
          value: details.guide.weight || "N/A",
        },
        {
          label: "Feeding / Usage Guide:",
          value: details.guide.feeding || "N/A",
        },
      ]
    : DEFAULTS.guide;

  // Delivery and returns
  const delivery = {
    ...DEFAULTS.delivery,
    shipping: details.deliveryInfo || DEFAULTS.delivery.shipping,
    returns: details.returns || DEFAULTS.delivery.returns,
    ...content.delivery,
  };

  const data = {
    description,
    ingredients,
    guide: content.guide ?? guide,
    delivery,
  };

  // Slider classes
  const sliderClass =
    "flex w-full min-w-0 snap-x snap-mandatory items-stretch gap-0 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4";

  const cardWrapperClass =
    "flex w-full shrink-0 basis-full snap-center items-center justify-center sm:w-[220px] sm:basis-[220px]";

  return (
    <div className="w-full min-w-0 max-w-full overflow-x-clip">
      {/* ===== PRODUCT DETAIL TABS ===== */}

      <section className="mb-10 w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
        <div
          role="tablist"
          className="flex w-full min-w-0 gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((t) => {
            const isActive = active === t.key;

            return (
              <button
                key={t.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(t.key)}
                className={`shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-[11px] font-medium transition-colors duration-200 sm:text-xs ${
                  isActive
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-third hover:bg-fifth hover:text-primary"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div
          key={active}
          className="mt-5 w-full min-w-0 max-w-4xl animate-[tabfade_0.25s_ease-out] break-words text-[11px] leading-relaxed text-third sm:text-xs"
        >
          {/* Description */}
          {active === "description" && (
            <div className="min-w-0">
              <p>{data.description.text}</p>

              {data.description.bullets.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {data.description.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full bg-primary" />
                      <span className="min-w-0">{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {data.description.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {data.description.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-fifth px-3 py-1 text-[10px] font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Ingredients and nutrition */}
          {active === "ingredients" && (
            <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 md:gap-0">
              <div className="min-w-0 md:pr-8">
                <p>{data.ingredients.ingredients}</p>
              </div>

              <div className="min-w-0 space-y-3 md:border-l md:border-gray-200 md:pl-8">
                {data.ingredients.analytical.map((a) => (
                  <p key={a.label}>
                    <span className="font-bold text-black">
                      {a.label}
                    </span>{" "}
                    {a.value}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Guide */}
          {active === "guide" && (
            <div className="min-w-0">
              {data.guide.map((row) => (
                <div
                  key={row.label}
                  className="break-words border-b border-gray-200 py-3 first:pt-0 last:border-b-0"
                >
                  {row.label}{" "}
                  <span className="font-bold text-black">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Delivery and returns */}
          {active === "delivery" && (
            <div className="min-w-0 space-y-4">
              <div className="flex min-w-0 items-start gap-2">
                <img
                  src={Vector.src}
                  alt=""
                  className="mt-0.5 h-4 w-auto shrink-0 object-contain"
                />
                <p className="min-w-0">{data.delivery.shipping}</p>
              </div>

              <div className="flex min-w-0 items-start gap-2">
                <img
                  src={Box.src}
                  alt=""
                  className="mt-0.5 h-4 w-auto shrink-0 object-contain"
                />
                <p className="min-w-0">{data.delivery.returns}</p>
              </div>
            </div>
          )}
        </div>

        <style jsx global>{`
          @keyframes tabfade {
            from {
              opacity: 0;
              transform: translateY(4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>

      {/* ===== RELATED PRODUCTS SECTION ===== */}

      <div className="my-6 w-full min-w-0 px-3 sm:my-8 sm:px-6 md:my-10 md:px-10 lg:px-16 xl:px-24">
        <div className="mx-auto flex w-full min-w-0 max-w-full overflow-hidden rounded-2xl bg-primary p-2 sm:rounded-3xl sm:p-3 md:p-4">
          <div className={sliderClass}>
            <div className={cardWrapperClass}>
              <div className="w-[220px] max-w-full">
                <YellowCart
                  image={Maskdog}
                  title="Often bought with this"
                  description="Bundle up and save, get all your pet’s essentials in one convenient package."
                  buttonText="Add all to cart"
                  onClick={() => onAddAllToCart?.(pro)}
                />
              </div>
            </div>

            {pro.map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                className={cardWrapperClass}
              >
                <div className="w-[220px] max-w-full">
                  <Cart
                    id={relatedProduct.id}
                    name={relatedProduct.name}
                    brand={relatedProduct.brand}
                    price={relatedProduct.price}
                    oldPrice={relatedProduct.oldPrice}
                    rating={relatedProduct.rating}
                    category={relatedProduct.badge}
                    rossicon={relatedProduct.rossicon}
                    image={relatedProduct.images?.[0]}
                    onAddToCart={() =>
                      handleAddToCart(relatedProduct)
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== MORE PRODUCTS SECTION ===== */}

      <div className="w-full min-w-0">
        <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <Heading
            headingImage={more}
            buttonText={
              currentBrand ? `More from ${currentBrand.name} →` : ""
            }
            buttonHref={
              currentBrand
                ? `/brands/${currentBrand.slug}`
                : undefined
            }
            leftImage={leftarrow}
            rightImage={rightarrow}
            scrollRef={productsRef}
            headingImageClassName="w-100 h-auto object-contain"
          />
        </div>

        <div className="my-6 w-full min-w-0 px-3 sm:my-8 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="w-full min-w-0 max-w-full overflow-hidden rounded-md bg-primary p-2 sm:p-3 md:p-4">
            <div ref={productsRef} className={sliderClass}>
              {moreProducts.map((item) => (
                <div key={item.id} className={cardWrapperClass}>
                  <div className="w-[220px] max-w-full">
                    <Cart
                      id={item.id}
                      name={item.name}
                      brand={item.brand}
                      price={item.price}
                      oldPrice={item.oldPrice}
                      rating={item.rating}
                      category={item.badge}
                      image={item.images?.[0]}
                      onAddToCart={() => handleAddToCart(item)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== REVIEW ===== */}

      <Review
        productId={currentProductId}
        productImage={product?.images?.[0] || null}
        productBrand={product?.brand || ""}
        productName={product?.name || ""}
      />

      {/* ===== LIKE SECTION ===== */}

      <div className="w-full min-w-0">
        <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <Heading
            headingImage={Like}
            leftImage={leftarrow}
            rightImage={rightarrow}
            scrollRef={likeRef}
          />
        </div>

        <div className="my-6 w-full min-w-0 px-3 sm:my-8 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="w-full min-w-0 max-w-full overflow-hidden rounded-md bg-primary p-2 sm:p-3 md:p-4">
            <div ref={likeRef} className={sliderClass}>
              {likeProducts.map((item) => (
                <div key={item.id} className={cardWrapperClass}>
                  <div className="w-[220px] max-w-full">
                    <Cart
                      id={item.id}
                      name={item.name}
                      brand={item.brand}
                      price={item.price}
                      oldPrice={item.oldPrice}
                      rating={item.rating}
                      category={item.badge}
                      image={item.images?.[0]}
                      onAddToCart={() => handleAddToCart(item)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== SEEMS SECTION: FAVOURITES ===== */}

      {favouriteProducts.length > 0 && (
        <div className="w-full min-w-0">
          <div className="w-full min-w-0 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24">
            <Heading
              headingImage={Seems}
              leftImage={leftarrow}
              rightImage={rightarrow}
              scrollRef={seemRef}
            />
          </div>

          <div className="my-6 w-full min-w-0 px-3 sm:my-8 sm:px-6 md:px-10 lg:px-16 xl:px-24">
            <div className="w-full min-w-0 max-w-full overflow-hidden rounded-md bg-primary p-2 sm:p-3 md:p-4">
              <div ref={seemRef} className={sliderClass}>
                {favouriteProducts.map((item) => (
                  <div key={item.id} className={cardWrapperClass}>
                    <div className="w-[220px] max-w-full">
                      <Cart
                        id={item.id}
                        name={item.name}
                        brand={item.brand}
                        price={item.price}
                        oldPrice={item.oldPrice}
                        rating={item.rating}
                        category={item.badge}
                        showCross={true}
                        onRemove={handleRemoveFavourite}
                        image={item.images?.[0]}
                        onAddToCart={() => handleAddToCart(item)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== QUESTIONS ===== */}

      <Questions
        contextType="product"
        contextId={currentProductId}
        brand={currentBrand || null}
      />

      {/* ===== ADD TO CART DRAWER ===== */}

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
