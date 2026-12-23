
"use client";

import React, { useState, useMemo, useEffect } from "react";
import BoldButton from "@/components/BoldButton";

import {
  getCart,
  updateCartQuantity,
  removeCartItem,
} from "@/lib/cart";

const FREQUENCY_OPTIONS = [
  "Every 1 week",
  "Every 2 weeks",
  "Every 3 weeks",
  "Every 4 weeks",
  "Every 6 weeks",
  "Every 8 weeks",
];

const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT",
  "DE", "FL", "GA", "IL", "NY", "TX", "WA",
];

const getItemPrice = (item) => {
  const price = Number(item?.price ?? 0);
  return Number.isFinite(price) && price >= 0 ? price : 0;
};

const formatPrice = (value) =>
  `£${Number(value || 0).toFixed(2)}`;

export default function CheckoutInternalContent({
  items: incomingItems,
  initialItems = [],
  onOrderSubmit,
}) {
  const [items, setItems] = useState([]);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [cartError, setCartError] = useState("");

  const [openQtyDropdownId, setOpenQtyDropdownId] =
    useState(null);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    street: "",
    apt: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
    instructions: "",
  });

  const [showInstructions, setShowInstructions] = useState(false);
  const [addressSaved, setAddressSaved] = useState(false);

  const [autoshipChoice, setAutoshipChoice] = useState("yes");
  const [autoshipFrequency, setAutoshipFrequency] =
    useState("Every 4 weeks");
  const [isFreqDropdownOpen, setIsFreqDropdownOpen] =
    useState(false);

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  const [paymentInfo, setPaymentInfo] = useState({
    nameOnCard: "",
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvv: "",
  });

  const [billingAddress, setBillingAddress] = useState({
    street: "",
    apt: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
  });

  const [paymentSaved, setPaymentSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Normalize items received from MongoDB.
  const normalizeCartItems = (cartItems) => {
    return (Array.isArray(cartItems) ? cartItems : []).map(
      (item) => {
        const quantity = Math.max(
          1,
          Number(item.qty || item.quantity || 1)
        );

        return {
          ...item,
          id: String(item.id || item._id || ""),
          cartItemId: String(item.cartItemId || ""),
          qty: quantity,
          quantity,
          price: getItemPrice(item),
          cartKey:
            item.cartKey ||
            `${item.id || item._id || ""}::${item.size || ""}::${item.flavour || ""}::${item.plan || "once"}::${item.hutPassChoice || ""}`,
          autoshipEligible: true,
          autoshipEnabled: item.plan === "hutpass",
        };
      }
    );
  };

  // Load and synchronize cart from MongoDB.
  useEffect(() => {
    let isMounted = true;

    const syncCart = async (event) => {
      try {
        if (Array.isArray(event?.detail)) {
          if (isMounted) {
            setItems(normalizeCartItems(event.detail));
            setCartError("");
            setIsCartLoading(false);
          }
          return;
        }

        const cart = await getCart();

        if (isMounted) {
          setItems(normalizeCartItems(cart));
          setCartError("");
        }
      } catch (error) {
        console.error("Checkout cart loading failed:", error);

        if (isMounted) {
          setCartError(
            error.message || "Unable to load your cart."
          );
        }
      } finally {
        if (isMounted) {
          setIsCartLoading(false);
        }
      }
    };

    syncCart();

    window.addEventListener("pethut-cart-updated", syncCart);

    return () => {
      isMounted = false;
      window.removeEventListener(
        "pethut-cart-updated",
        syncCart
      );
    };
  }, []);

  const syncCartState = (updatedCart) => {
    const normalized = normalizeCartItems(updatedCart);
    setItems(normalized);

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("pethut-cart-updated", {
          detail: updatedCart,
        })
      );
    }
  };

  // Shipping input.
  const handleShippingChange = (e) => {
    setShippingAddress((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setAddressSaved(false);
  };

  // Payment input.
  const handlePaymentChange = (e) => {
    setPaymentInfo((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setPaymentSaved(false);
  };

  // Billing input.
  const handleBillingChange = (e) => {
    setBillingAddress((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Update quantity or remove item using MongoDB cartItemId.
  const updateItemQuantity = async (item, newQty) => {
    try {
      if (!item.cartItemId) {
        throw new Error("Cart item ID is missing.");
      }

      let updatedCart;

      if (newQty === 0) {
        updatedCart = await removeCartItem(item.cartItemId);
      } else {
        updatedCart = await updateCartQuantity(
          item.cartItemId,
          newQty
        );
      }

      syncCartState(updatedCart);
    } catch (error) {
      console.error("Cart quantity update failed:", error);

      alert(error.message || "Unable to update your cart.");
    } finally {
      setOpenQtyDropdownId(null);
    }
  };

  // Toggle HutPass / Buy Once in MongoDB.
  const toggleItemAutoship = async (item) => {
    try {
      if (!item.cartItemId) {
        throw new Error("Cart item ID is missing.");
      }

      const nextPlan =
        item.plan === "hutpass" ? "once" : "hutpass";

      const response = await fetch(
        `/api/cart/${item.cartItemId}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            plan: nextPlan,
            hutPassChoice:
              nextPlan === "hutpass" ? "autoship" : "",
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to update HutPass."
        );
      }

      syncCartState(result.cart || []);
    } catch (error) {
      console.error("HutPass update failed:", error);
      alert(error.message || "Unable to update HutPass.");
    }
  };

  // Promo code UI.
  // Discounts are not applied until server-side validation exists.
  const handleApplyPromo = (codeToApply = promoInput) => {
    const cleanCode = codeToApply.trim().toUpperCase();

    if (!cleanCode) return;

    if (
      cleanCode === "SAVE20" ||
      cleanCode === "FIRST20"
    ) {
      setAppliedPromo({
        code: cleanCode,
        discountRate: 0,
      });

      setPromoInput(cleanCode);
      setPromoError(
        "Promo code received. Discount will apply after server validation is connected."
      );
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid promo code. Try SAVE20");
    }
  };

  // Order calculations.
  // Product prices come directly from MongoDB Product.price.
  const summary = useMemo(() => {
    const itemsSubtotal = items.reduce(
      (acc, item) =>
        acc +
        getItemPrice(item) *
          Number(item.qty || item.quantity || 1),
      0
    );

    // HutPass discounts will be calculated on the server later.
    const autoshipDiscount = 0;
    const promoDiscount = 0;

    const shippingCost =
      itemsSubtotal >= 49 || itemsSubtotal === 0
        ? 0
        : 4.95;

    const totalBeforeTax = Math.max(
      0,
      itemsSubtotal -
        autoshipDiscount -
        promoDiscount +
        shippingCost
    );

    const estimatedTax = totalBeforeTax * 0.06;
    const orderTotal = totalBeforeTax + estimatedTax;

    return {
      itemsSubtotal,
      autoshipDiscount,
      promoDiscount,
      shippingCost,
      totalBeforeTax,
      estimatedTax,
      orderTotal,
    };
  }, [items]);

  // Place order.
  const handlePlaceOrder = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      // Always fetch the latest cart from the backend.
      const latestCart = await getCart();

      if (!latestCart.length) {
        alert(
          "Your cart is empty. Please add products before checkout."
        );
        return;
      }

      if (
        !shippingAddress.fullName.trim() ||
        !shippingAddress.street.trim() ||
        !shippingAddress.zipCode.trim()
      ) {
        alert(
          "Please fill in your Shipping Address details before placing the order."
        );
        return;
      }

      if (
        !paymentInfo.cardNumber.trim() ||
        !paymentInfo.nameOnCard.trim()
      ) {
        alert("Please enter your Payment Card details.");
        return;
      }

      const latestItems = normalizeCartItems(latestCart);

      const latestSubtotal = latestItems.reduce(
        (total, item) =>
          total + getItemPrice(item) * item.qty,
        0
      );

      const latestShipping =
        latestSubtotal >= 49 || latestSubtotal === 0
          ? 0
          : 4.95;

      const latestBeforeTax = latestSubtotal + latestShipping;
      const latestTax = latestBeforeTax * 0.06;

      const latestSummary = {
        itemsSubtotal: latestSubtotal,
        autoshipDiscount: 0,
        promoDiscount: 0,
        shippingCost: latestShipping,
        totalBeforeTax: latestBeforeTax,
        estimatedTax: latestTax,
        orderTotal: latestBeforeTax + latestTax,
      };

      const orderPayload = {
        shippingAddress,

        autoship: {
          enabled: autoshipChoice === "yes",
          frequency:
            autoshipChoice === "yes"
              ? autoshipFrequency
              : null,
        },

        items: latestItems.map((item) => ({
          productId: item.id,
          cartItemId: item.cartItemId,
          name: item.name,
          brand: item.brand,
          price: item.price,
          qty: item.qty,
          size: item.size,
          flavour: item.flavour,
          plan: item.plan,
          hutPassChoice: item.hutPassChoice,
        })),

        paymentMethod: {
          nameOnCard: paymentInfo.nameOnCard,
          last4: paymentInfo.cardNumber
            .replace(/\s/g, "")
            .slice(-4),
          expMonth: paymentInfo.expMonth,
          expYear: paymentInfo.expYear,
        },

        billingAddress: billingAddress.street
          ? billingAddress
          : shippingAddress,

        promoCode: appliedPromo?.code || null,
        pricing: latestSummary,
        createdAt: new Date().toISOString(),
      };

      if (onOrderSubmit) {
        await onOrderSubmit(orderPayload);
      } else {
        console.log(
          "Order Payload Ready for Database:",
          orderPayload
        );

        alert(
          `Order information prepared. Total: ${formatPrice(
            latestSummary.orderTotal
          )}. Payment/order processing is not connected yet.`
        );
      }
    } catch (error) {
      console.error("Order failed:", error);

      alert(
        error.message ||
          "Something went wrong while placing the order."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalQuantity = items.reduce(
    (sum, item) =>
      sum + Number(item.qty || item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-white px-4 py-6 text-[#333333] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-start gap-5 lg:grid-cols-12">

        {/* LEFT COLUMN */}
        <div className="space-y-4 lg:col-span-8">

          {/* SHIPPING ADDRESS */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[17px] font-bold text-[#1A1A1A]">
                Your Shipping Address
              </h2>

              {addressSaved && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  ✓ Address Selected
                </span>
              )}
            </div>

            <div className="space-y-3">
              <input
                type="text"
                name="fullName"
                value={shippingAddress.fullName}
                onChange={handleShippingChange}
                placeholder="First and Last Name"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <input
                type="text"
                name="street"
                value={shippingAddress.street}
                onChange={handleShippingChange}
                placeholder="Street Address"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <input
                type="text"
                name="apt"
                value={shippingAddress.apt}
                onChange={handleShippingChange}
                placeholder="Apt, Suite, Unit, Building (Optional)"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleShippingChange}
                  placeholder="City"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
                />

                <div className="relative">
                  <select
                    name="state"
                    value={shippingAddress.state}
                    onChange={handleShippingChange}
                    className="h-10 w-full appearance-none rounded border border-gray-300 bg-white px-3 text-sm text-gray-600 focus:border-primary focus:outline-none"
                  >
                    <option value="">State</option>
                    {US_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    ▼
                  </span>
                </div>

                <input
                  type="text"
                  name="zipCode"
                  value={shippingAddress.zipCode}
                  onChange={handleShippingChange}
                  placeholder="ZIP Code"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="tel"
                  name="phone"
                  value={shippingAddress.phone}
                  onChange={handleShippingChange}
                  placeholder="Phone Number"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none sm:w-[66%]"
                />

                <span
                  title="Used only for delivery updates"
                  className="cursor-pointer text-xs text-[#1C49C2] hover:underline"
                >
                  Why Ask?
                </span>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setShowInstructions(!showInstructions)
                  }
                  className="flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1C49C2] hover:underline"
                >
                  Add delivery instructions
                  <span>
                    {showInstructions ? "▲" : "▼"}
                  </span>
                </button>

                {showInstructions && (
                  <textarea
                    name="instructions"
                    value={shippingAddress.instructions}
                    onChange={handleShippingChange}
                    rows={2}
                    placeholder="Gate code, leave at front porch, etc."
                    className="mt-2 w-full rounded border border-gray-300 bg-white p-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                )}
              </div>

              <div className="pt-2">
                <BoldButton
                  text="Ship to This Address"
                  onClick={() => setAddressSaved(true)}
                  className="!px-6 !py-2.5 !text-xs sm:!text-sm"
                />
              </div>
            </div>
          </div>

          {/* AUTOSHIP */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <h3 className="text-[15px] font-bold text-[#1A1A1A]">
              Set up your first{" "}
              <span className="text-primary">Autoship</span>{" "}
              order and save up to{" "}
              <span className="text-primary">
                35% (£20.00)
              </span>{" "}
              today on eligible items!
            </h3>

            <button
              type="button"
              className="mb-3 mt-0.5 cursor-pointer text-xs text-[#1C49C2] hover:underline"
            >
              More Info
            </button>

            {/* YES OPTION */}
            <div
              onClick={() => setAutoshipChoice("yes")}
              className={`cursor-pointer rounded-lg border p-4 transition ${
                autoshipChoice === "yes"
                  ? "border-primary bg-white/80"
                  : "border-gray-200 bg-white/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="autoshipOption"
                  checked={autoshipChoice === "yes"}
                  onChange={() => setAutoshipChoice("yes")}
                  className="mt-1 h-4 w-4 cursor-pointer accent-primary"
                />

                <div className="flex-1">
                  <p className="text-sm font-bold text-emerald-700">
                    Yes, make my life easy
                  </p>

                  <p className="mt-0.5 text-xs text-gray-600">
                    You'll save an additional{" "}
                    <span className="font-semibold text-primary">
                      {formatPrice(summary.autoshipDiscount)}
                    </span>{" "}
                    on this order!
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div
                      className="relative w-52"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <label className="absolute -top-2 left-2.5 z-10 rounded bg-white px-1 text-[10px] text-gray-500">
                        Frequency
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          setIsFreqDropdownOpen(
                            !isFreqDropdownOpen
                          )
                        }
                        className="flex h-10 w-full cursor-pointer items-center justify-between rounded border border-gray-300 bg-white px-3 text-left text-xs font-medium text-gray-800 hover:border-primary"
                      >
                        <span>{autoshipFrequency}</span>
                        <span className="text-[10px] text-primary">
                          ▼
                        </span>
                      </button>

                      {isFreqDropdownOpen && (
                        <ul className="absolute left-0 top-11 z-30 max-h-48 w-full overflow-y-auto rounded border border-gray-300 bg-white py-1 shadow-lg">
                          {FREQUENCY_OPTIONS.map((freq) => {
                            const selected =
                              freq === autoshipFrequency;

                            return (
                              <li
                                key={freq}
                                onClick={() => {
                                  setAutoshipFrequency(freq);
                                  setIsFreqDropdownOpen(false);
                                }}
                                className={`cursor-pointer px-3 py-1.5 text-xs text-third transition ${
                                  selected
                                    ? "bg-[#1967D2] font-medium !text-white"
                                    : "hover:bg-gray-100"
                                }`}
                              >
                                {freq}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {items.map((item) => (
                        <img
                          key={item.cartItemId || item.cartKey}
                          src={item.image || item.images?.[0] || ""}
                          alt={item.name || "Product"}
                          className="h-12 w-10 rounded border border-gray-200 bg-white p-0.5 object-contain"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] leading-relaxed text-gray-500">
                    You can easily change, pause, or cancel your Autoship at any time.
                  </p>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-gray-500">
                    You'll save 35% (up to £20) on your first Autoship order and 5% on future eligible orders. Discount applies once per household.
                  </p>
                </div>
              </div>
            </div>

            {/* NO OPTION */}
            <div
              onClick={() => setAutoshipChoice("no")}
              className={`mt-3 cursor-pointer rounded-lg border p-3.5 transition ${
                autoshipChoice === "no"
                  ? "border-primary bg-white/80"
                  : "border-gray-200 bg-white/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="autoshipOption"
                  checked={autoshipChoice === "no"}
                  onChange={() => setAutoshipChoice("no")}
                  className="mt-0.5 h-4 w-4 cursor-pointer accent-primary"
                />

                <div>
                  <p className="text-sm font-bold text-emerald-700">
                    No, thank you
                  </p>

                  <p className="text-xs text-gray-500">
                    I'll place this order once.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* YOUR ITEMS */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <h2 className="mb-4 text-[17px] font-bold text-[#1A1A1A]">
              Your Items
            </h2>

            {isCartLoading ? (
              <p className="py-4 text-sm text-gray-500">
                Loading your cart...
              </p>
            ) : cartError ? (
              <p className="py-4 text-sm text-red-500">
                {cartError}
              </p>
            ) : items.length === 0 ? (
              <p className="py-4 text-sm text-gray-500">
                Your cart is empty.
              </p>
            ) : (
              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <div
                    key={item.cartItemId || item.cartKey}
                    className="flex flex-col justify-between gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start"
                  >
                    <div className="flex flex-1 items-start gap-4">
                      <img
                        src={item.image || item.images?.[0] || ""}
                        alt={item.name || "Product"}
                        className="h-20 w-16 shrink-0 rounded border border-gray-200 bg-white p-1 object-contain"
                      />

                      <div className="space-y-1">
                        <p className="text-xs font-semibold leading-snug text-[#1A1A1A] sm:text-sm">
                          {item.name}
                        </p>

                        {item.brand && (
                          <p className="text-[11px] text-gray-500">
                            {item.brand}
                          </p>
                        )}

                        {item.size && (
                          <p className="text-[11px] text-gray-500">
                            Size: {item.size}
                          </p>
                        )}

                        {item.flavour && (
                          <p className="text-[11px] text-gray-500">
                            Flavour: {item.flavour}
                          </p>
                        )}

                        <p className="text-sm font-bold text-primary">
                          {formatPrice(getItemPrice(item))}
                        </p>

                        {item.autoshipEligible !== false && (
                          <label className="flex cursor-pointer select-none items-center gap-2 pt-1">
                            <input
                              type="checkbox"
                              checked={
                                item.plan === "hutpass" &&
                                autoshipChoice === "yes"
                              }
                              onChange={() => {
                                if (autoshipChoice === "no") {
                                  setAutoshipChoice("yes");
                                }

                                toggleItemAutoship(item);
                              }}
                              className="h-3.5 w-3.5 cursor-pointer rounded accent-primary"
                            />

                            <span className="text-[11px] text-gray-600">
                              <strong className="text-primary">
                                HutPass
                              </strong>{" "}
                              Save 35% today (up to £20) + 5%
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* QUANTITY */}
                    <div className="relative w-28 shrink-0 self-end sm:self-start">
                      <label className="absolute -top-2 left-2 z-10 rounded bg-white px-1 text-[10px] text-gray-500">
                        Quantity
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenQtyDropdownId(
                            openQtyDropdownId === item.cartItemId
                              ? null
                              : item.cartItemId
                          )
                        }
                        className="flex h-9 w-full cursor-pointer items-center justify-between rounded border border-gray-300 bg-white px-3 text-left text-xs font-medium text-gray-800 hover:border-primary"
                      >
                        <span>{item.qty}</span>
                        <span className="text-[10px] text-primary">
                          ▼
                        </span>
                      </button>

                      {openQtyDropdownId === item.cartItemId && (
                        <ul className="absolute right-0 top-10 z-30 max-h-48 w-full overflow-y-auto rounded border border-gray-300 bg-white py-1 shadow-lg">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(
                            (num) => (
                              <li
                                key={num}
                                onClick={() =>
                                  updateItemQuantity(item, num)
                                }
                                className={`cursor-pointer px-3 py-1 text-xs text-third ${
                                  item.qty === num
                                    ? "bg-[#1967D2] font-semibold !text-white"
                                    : "hover:bg-gray-100"
                                }`}
                              >
                                {num === 0
                                  ? "0 (Remove)"
                                  : num}
                              </li>
                            )
                          )}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PAYMENT INFORMATION */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[17px] font-bold text-[#1A1A1A]">
                Your Payment Information
              </h2>

              {paymentSaved && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  ✓ Card Saved
                </span>
              )}
            </div>

            <p className="mb-3 text-xs font-bold text-primary">
              Credit or Debit Card
            </p>

            <div className="space-y-3">
              <input
                type="text"
                name="nameOnCard"
                value={paymentInfo.nameOnCard}
                onChange={handlePaymentChange}
                placeholder="Name on Card"
                autoComplete="cc-name"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <input
                type="text"
                name="cardNumber"
                maxLength={19}
                value={paymentInfo.cardNumber}
                onChange={handlePaymentChange}
                placeholder="Card Number"
                autoComplete="cc-number"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative">
                  <select
                    name="expMonth"
                    value={paymentInfo.expMonth}
                    onChange={handlePaymentChange}
                    autoComplete="cc-exp-month"
                    className="h-10 w-full appearance-none rounded border border-gray-300 bg-white px-3 text-sm text-gray-600 focus:border-primary focus:outline-none"
                  >
                    <option value="">Exp Month</option>

                    {Array.from({ length: 12 }, (_, i) => {
                      const month = String(i + 1).padStart(2, "0");

                      return (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      );
                    })}
                  </select>

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    ▼
                  </span>
                </div>

                <div className="relative">
                  <select
                    name="expYear"
                    value={paymentInfo.expYear}
                    onChange={handlePaymentChange}
                    autoComplete="cc-exp-year"
                    className="h-10 w-full appearance-none rounded border border-gray-300 bg-white px-3 text-sm text-gray-600 focus:border-primary focus:outline-none"
                  >
                    <option value="">Exp Year</option>

                    {Array.from({ length: 10 }, (_, i) => {
                      const year = new Date().getFullYear() + i;

                      return (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      );
                    })}
                  </select>

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    ▼
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  name="cvv"
                  maxLength={4}
                  value={paymentInfo.cvv}
                  onChange={handlePaymentChange}
                  placeholder="CVV"
                  autoComplete="cc-csc"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none sm:w-2/3"
                />

                <span className="cursor-pointer text-xs text-[#1C49C2] hover:underline">
                  Where is this?
                </span>
              </div>
            </div>

            {/* BILLING ADDRESS */}
            <p className="mb-3 mt-6 text-xs font-bold text-primary">
              Billing Address
            </p>

            <div className="space-y-3">
              <input
                type="text"
                name="street"
                value={billingAddress.street}
                onChange={handleBillingChange}
                placeholder="Street Address"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <input
                type="text"
                name="apt"
                value={billingAddress.apt}
                onChange={handleBillingChange}
                placeholder="Apt, Suite, Unit, Building (Optional)"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  name="city"
                  value={billingAddress.city}
                  onChange={handleBillingChange}
                  placeholder="City"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
                />

                <div className="relative">
                  <select
                    name="state"
                    value={billingAddress.state}
                    onChange={handleBillingChange}
                    className="h-10 w-full appearance-none rounded border border-gray-300 bg-white px-3 text-sm text-gray-600 focus:border-primary focus:outline-none"
                  >
                    <option value="">State</option>

                    {US_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    ▼
                  </span>
                </div>

                <input
                  type="text"
                  name="zipCode"
                  value={billingAddress.zipCode}
                  onChange={handleBillingChange}
                  placeholder="ZIP Code"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="tel"
                  name="phone"
                  value={billingAddress.phone}
                  onChange={handleBillingChange}
                  placeholder="Phone (Optional)"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none sm:w-2/3"
                />

                <span className="cursor-pointer text-xs text-[#1C49C2] hover:underline">
                  Why Ask?
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <BoldButton
                  text="Use Card"
                  onClick={() => setPaymentSaved(true)}
                  className="!px-6 !py-2 !text-xs sm:!text-sm"
                />

                <button
                  type="button"
                  onClick={() => {
                    setPaymentInfo({
                      nameOnCard: "",
                      cardNumber: "",
                      expMonth: "",
                      expYear: "",
                      cvv: "",
                    });

                    setPaymentSaved(false);
                  }}
                  className="cursor-pointer rounded-full border border-gray-300 bg-white px-5 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50 sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          {/* BOTTOM ORDER SUMMARY */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <h2 className="mb-2 text-[17px] font-bold text-[#1A1A1A]">
              Order Summary
            </h2>

            <p className="mb-4 text-[11px] leading-relaxed text-gray-500">
              By placing your order, you agree to our{" "}
              <a href="#privacy" className="text-[#1C49C2] hover:underline">
                Privacy Policy
              </a>
              ,{" "}
              <a href="#terms" className="text-[#1C49C2] hover:underline">
                Terms of Use
              </a>{" "}
              and{" "}
              <a href="#autoship-terms" className="text-[#1C49C2] hover:underline">
                Autoship Terms
              </a>
              . If you selected Autoship, your selected items will automatically ship at your chosen frequency until you cancel.
            </p>

            <BoldButton
              text={
                isSubmitting
                  ? "Placing Order..."
                  : "Place Order"
              }
              onClick={handlePlaceOrder}
              className="!px-8 !py-2.5"
            />
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-4 lg:sticky lg:top-6 lg:col-span-4">

          {/* ORDER SUMMARY */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5">
            <p className="mb-3 text-[11px] leading-relaxed text-gray-500">
              By placing your order, you agree to our{" "}
              <a href="#privacy" className="text-[#1C49C2] hover:underline">
                Privacy Policy
              </a>
              ,{" "}
              <a href="#terms" className="text-[#1C49C2] hover:underline">
                Terms of Use
              </a>{" "}
              and{" "}
              <a href="#autoship" className="text-[#1C49C2] hover:underline">
                Autoship Terms
              </a>
              .
            </p>

            <BoldButton
              text={
                isSubmitting
                  ? "Placing Order..."
                  : "Place Order"
              }
              onClick={handlePlaceOrder}
              className="mb-5 w-full !py-2.5"
            />

            <h3 className="mb-3 text-[15px] font-bold text-[#1A1A1A]">
              Order Summary
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-gray-700">
                <span>Items ({totalQuantity}):</span>
                <span>{formatPrice(summary.itemsSubtotal)}</span>
              </div>

              <div className="flex justify-between text-gray-700">
                <span>Flat-Rate Shipping:</span>

                <span
                  className={
                    summary.shippingCost === 0
                      ? "font-semibold text-primary"
                      : ""
                  }
                >
                  {summary.shippingCost === 0
                    ? "FREE"
                    : formatPrice(summary.shippingCost)}
                </span>
              </div>

              {summary.autoshipDiscount > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>35% Off First HutPass Order:</span>

                  <span className="font-medium text-primary">
                    -{formatPrice(summary.autoshipDiscount)}
                  </span>
                </div>
              )}

              {summary.promoDiscount > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>Promo ({appliedPromo.code}):</span>

                  <span className="font-medium text-primary">
                    -{formatPrice(summary.promoDiscount)}
                  </span>
                </div>
              )}

              <div className="mt-2 flex justify-between border-t border-gray-200 pt-2 text-gray-700">
                <span>Total Before Tax:</span>
                <span>{formatPrice(summary.totalBeforeTax)}</span>
              </div>

              <div className="flex justify-between border-b border-gray-200 pb-2 text-gray-700">
                <span>Estimated Tax:</span>
                <span>{formatPrice(summary.estimatedTax)}</span>
              </div>

              <div className="flex justify-between pt-1 text-sm font-bold text-[#1A1A1A]">
                <span>Order Total:</span>
                <span>{formatPrice(summary.orderTotal)}</span>
              </div>
            </div>
          </div>

          {/* PROMO CODE */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5">
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Add a Promo Code"
                className="h-9 flex-1 rounded border border-gray-300 bg-white px-3 text-xs focus:border-primary focus:outline-none"
              />

              <button
                type="button"
                onClick={() => handleApplyPromo(promoInput)}
                className="h-9 cursor-pointer rounded border border-primary bg-white px-4 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                Apply
              </button>
            </div>

            {promoError && (
              <p className="mt-1.5 text-[11px] text-gray-600">
                {promoError}
              </p>
            )}

            <div className="mt-4 border-t border-gray-200 pt-3">
              <p className="mb-2 text-xs font-bold text-[#1A1A1A]">
                Available Promo Codes
              </p>

              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] leading-snug text-gray-600">
                  Save 20% on your first order with code{" "}
                  <span className="font-semibold">SAVE20</span>
                </p>

                <BoldButton
                  text={
                    appliedPromo?.code === "SAVE20"
                      ? "Applied"
                      : "Apply"
                  }
                  onClick={() => handleApplyPromo("SAVE20")}
                  className="!px-4 !py-1.5 !text-xs"
                />
              </div>
            </div>
          </div>

          {/* SHOP WITH CONFIDENCE */}
          <div className="rounded-lg border border-gray-200 bg-secondary p-5">
            <div className="mb-3 flex items-start gap-2.5">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-white text-xs text-primary">
                ★
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#1A1A1A]">
                  Shop with Confidence
                </h4>

                <p className="text-[11px] text-gray-500">
                  We've got you covered every step of the way!
                </p>
              </div>
            </div>

            <ul className="space-y-2 pl-1 text-[11px] text-gray-700">
              <li className="flex items-center gap-2">
                <span className="font-bold text-emerald-600">✓</span>
                100% Unconditional Satisfaction
              </li>

              <li className="flex items-center gap-2">
                <span className="font-bold text-emerald-600">✓</span>
                Free 365-Day Returns
              </li>

              <li className="flex items-center gap-2">
                <span className="font-bold text-emerald-600">✓</span>
                Secured Transactions
              </li>

              <li className="flex items-center gap-2">
                <span className="font-bold text-emerald-600">✓</span>
                24/7 Customer Support
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
