"use client";
import React, { useState, useMemo, useEffect } from "react";
import BoldButton from "@/components/BoldButton";

const DEFAULT_CART_ITEMS = [
  {
    id: "item-1",
    name: "Hill's Science Diet Sensitive Stomach & Skin Chicken & Brown Rice Dry Dog Food, 4-lb bag",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=200&q=80",
    quantity: 1,
    deliveryNote: "Arrives Oct 24 from warehouse",
    autoshipEligible: true,
    autoshipEnabled: true,
  },
  {
    id: "item-2",
    name: "Hill's Science Diet Sensitive Stomach & Skin Chicken & Brown Rice Dry Dog Food, 15.5-lb bag",
    price: 54.99,
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=200&q=80",
    quantity: 1,
    deliveryNote: "",
    autoshipEligible: true,
    autoshipEnabled: false,
  },
  {
    id: "item-3",
    name: "Hill's Science Diet Sensitive Stomach & Skin Chicken & Brown Rice Dry Dog Food, 30-lb bag",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=200&q=80",
    quantity: 2,
    deliveryNote: "",
    autoshipEligible: true,
    autoshipEnabled: false,
  },
];

const FREQUENCY_OPTIONS = [
  "Every 1 week",
  "Every 2 weeks",
  "Every 3 weeks",
  "Every 4 weeks",
  "Every 6 weeks",
  "Every 8 weeks",
];

const US_STATES = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "IL",
  "NY",
  "TX",
  "WA",
];

export default function CheckoutInternalContent({
  items: incomingItems,
  initialItems = DEFAULT_CART_ITEMS,
  onOrderSubmit,
}) {
  const sourceItems = incomingItems ?? initialItems;

  // 1. Cart Items State (syncs when cart items update)
  const [items, setItems] = useState(sourceItems);
  useEffect(() => {
    setItems(sourceItems);
  }, [sourceItems]);

  const [openQtyDropdownId, setOpenQtyDropdownId] = useState(null);

  // 2. Shipping Address State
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

  // 3. Autoship State
  const [autoshipChoice, setAutoshipChoice] = useState("yes");
  const [autoshipFrequency, setAutoshipFrequency] = useState("Every 4 weeks");
  const [isFreqDropdownOpen, setIsFreqDropdownOpen] = useState(false);

  // 4. Promo Code State
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  // 5. Payment & Billing State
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

  const handleShippingChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
  };

  const handleBillingChange = (e) => {
    setBillingAddress({ ...billingAddress, [e.target.name]: e.target.value });
  };

  const updateItemQuantity = (id, newQty) => {
    if (newQty === 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
    setOpenQtyDropdownId(null);
  };

  const toggleItemAutoship = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, autoshipEnabled: !item.autoshipEnabled } : item
      )
    );
  };

  const handleApplyPromo = (codeToApply = promoInput) => {
    const cleanCode = codeToApply.trim().toUpperCase();
    if (!cleanCode) return;

    if (cleanCode === "SAVE20" || cleanCode === "FIRST20") {
      setAppliedPromo({ code: cleanCode, discountRate: 0.2 });
      setPromoInput(cleanCode);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try SAVE20");
    }
  };

  const summary = useMemo(() => {
    const itemsSubtotal = items.reduce(
      (acc, item) => acc + Number(item.price || 0) * Number(item.quantity || 1),
      0
    );

    const autoshipEligibleSubtotal =
      autoshipChoice === "yes"
        ? items
            .filter((item) => item.autoshipEnabled)
            .reduce(
              (acc, item) => acc + Number(item.price || 0) * Number(item.quantity || 1),
              0
            )
        : 0;

    const autoshipDiscount = Math.min(autoshipEligibleSubtotal * 0.35, 20.0);
    const promoDiscount = appliedPromo ? itemsSubtotal * appliedPromo.discountRate : 0;
    const shippingCost = itemsSubtotal >= 49 || itemsSubtotal === 0 ? 0 : 4.95;

    const totalBeforeTax = Math.max(
      0,
      itemsSubtotal - autoshipDiscount - promoDiscount + shippingCost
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
  }, [items, autoshipChoice, appliedPromo]);

  const handlePlaceOrder = async () => {
    if (!shippingAddress.fullName || !shippingAddress.street || !shippingAddress.zipCode) {
      alert("Please fill in your Shipping Address details before placing the order.");
      return;
    }
    if (!paymentInfo.cardNumber || !paymentInfo.nameOnCard) {
      alert("Please enter your Payment Card details.");
      return;
    }

    const orderPayload = {
      shippingAddress,
      autoship: {
        enabled: autoshipChoice === "yes",
        frequency: autoshipChoice === "yes" ? autoshipFrequency : null,
      },
      items,
      paymentMethod: {
        nameOnCard: paymentInfo.nameOnCard,
        last4: paymentInfo.cardNumber.slice(-4),
        expMonth: paymentInfo.expMonth,
        expYear: paymentInfo.expYear,
      },
      billingAddress: billingAddress.street ? billingAddress : shippingAddress,
      promoCode: appliedPromo?.code || null,
      pricing: summary,
      createdAt: new Date().toISOString(),
    };

    try {
      setIsSubmitting(true);
      if (onOrderSubmit) {
        await onOrderSubmit(orderPayload);
      } else {
        console.log("Order Payload Ready for Database:", orderPayload);
        alert(`Order Placed Successfully! Total: $${summary.orderTotal.toFixed(2)}`);
      }
    } catch (error) {
      console.error("Order failed:", error);
      alert("Something went wrong while placing your order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-6 px-4 sm:px-6 lg:px-8 text-[#333333]">
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ================= LEFT COLUMN (8 Cols) ================= */}
        <div className="lg:col-span-8 space-y-4">
          {/* 1. YOUR SHIPPING ADDRESS SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[17px] font-bold text-[#1A1A1A]">Your Shipping Address</h2>
              {addressSaved && (
                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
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
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                name="street"
                value={shippingAddress.street}
                onChange={handleShippingChange}
                placeholder="Street Address"
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                name="apt"
                value={shippingAddress.apt}
                onChange={handleShippingChange}
                placeholder="Apt, Suite, Unit, Building (Optional)"
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleShippingChange}
                  placeholder="City"
                  className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
                <div className="relative">
                  <select
                    name="state"
                    value={shippingAddress.state}
                    onChange={handleShippingChange}
                    className="w-full h-10 px-3 text-sm border border-gray-300 rounded bg-white text-gray-600 appearance-none focus:outline-none focus:border-primary"
                  >
                    <option value="">State</option>
                    {US_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                    ▼
                  </span>
                </div>
                <input
                  type="text"
                  name="zipCode"
                  value={shippingAddress.zipCode}
                  onChange={handleShippingChange}
                  placeholder="ZIP Code"
                  className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="tel"
                  name="phone"
                  value={shippingAddress.phone}
                  onChange={handleShippingChange}
                  placeholder="Phone Number"
                  className="w-full sm:w-[66%] h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
                <span
                  title="Used only for delivery updates"
                  className="text-xs text-[#1C49C2] hover:underline cursor-pointer"
                >
                  Why Ask?
                </span>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowInstructions(!showInstructions)}
                  className="text-xs text-[#1C49C2] font-medium hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Add delivery instructions <span>{showInstructions ? "▲" : "▼"}</span>
                </button>
                {showInstructions && (
                  <textarea
                    name="instructions"
                    value={shippingAddress.instructions}
                    onChange={handleShippingChange}
                    rows={2}
                    placeholder="Gate code, leave at front porch, etc."
                    className="mt-2 w-full p-2.5 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                  />
                )}
              </div>

              <div className="pt-2">
                <BoldButton
                  text="Ship to This Address"
                  onClick={() => setAddressSaved(true)}
                  className="!py-2.5 !px-6 !text-xs sm:!text-sm"
                />
              </div>
            </div>
          </div>

          {/* 2. AUTOSHIP SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5 sm:p-6">
            <h3 className="text-[15px] font-bold text-[#1A1A1A]">
              Set up your first <span className="text-primary">Autoship</span> order and save up to{" "}
              <span className="text-primary">35% ($20.00)</span> today on eligible items!
            </h3>
            <button
              type="button"
              className="text-xs text-[#1C49C2] hover:underline mt-0.5 mb-3 cursor-pointer"
            >
              More Info
            </button>

            {/* Option 1: Yes, make my life easy */}
            <div
              onClick={() => setAutoshipChoice("yes")}
              className={`rounded-lg border p-4 transition cursor-pointer ${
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
                  className="mt-1 accent-primary w-4 h-4 cursor-pointer"
                />
                <div className="flex-1">
                  <p className="text-sm font-bold text-emerald-700">Yes, make my life easy</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    You&apos;ll save an additional{" "}
                    <span className="text-primary font-semibold">
                      ${summary.autoshipDiscount.toFixed(2)}
                    </span>{" "}
                    on this order!
                  </p>

                  {/* Frequency Custom Dropdown + Product Thumbnails */}
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="relative w-52" onClick={(e) => e.stopPropagation()}>
                      <label className="block text-[10px] text-gray-500 bg-white px-1 rounded absolute -top-2 left-2.5 z-10">
                        Frequency
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsFreqDropdownOpen(!isFreqDropdownOpen)}
                        className="w-full h-10 px-3 text-left text-xs font-medium text-gray-800 bg-white border border-gray-300 rounded flex items-center justify-between hover:border-primary cursor-pointer"
                      >
                        <span>{autoshipFrequency}</span>
                        <span className="text-primary text-[10px]">▼</span>
                      </button>

                      {/* Dropdown Menu with text-third on items */}
                      {isFreqDropdownOpen && (
                        <ul className="absolute left-0 top-11 w-full bg-white border border-gray-300 rounded shadow-lg z-30 py-1 max-h-48 overflow-y-auto">
                          {FREQUENCY_OPTIONS.map((freq) => {
                            const isSelected = freq === autoshipFrequency;
                            return (
                              <li
                                key={freq}
                                onClick={() => {
                                  setAutoshipFrequency(freq);
                                  setIsFreqDropdownOpen(false);
                                }}
                                className={`px-3 py-1.5 text-xs text-third cursor-pointer transition ${
                                  isSelected
                                    ? "bg-[#1967D2] !text-white font-medium"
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

                    {/* Dynamic Cart Thumbnails */}
                    <div className="flex items-center gap-2">
                      {items.slice(0, 3).map((item) => (
                        <img
                          key={item.id}
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-12 object-contain border border-gray-200 rounded p-0.5 bg-white"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500 mt-3 leading-relaxed">
                    You can easily change, pause, or cancel your Autoship at any time.
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">
                    You&apos;ll save 35% (up to $20) on your first Autoship order and 5% on future
                    eligible orders. Discount applies once per household.
                  </p>
                </div>
              </div>
            </div>

            {/* Option 2: No, thank you */}
            <div
              onClick={() => setAutoshipChoice("no")}
              className={`mt-3 rounded-lg border p-3.5 transition cursor-pointer ${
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
                  className="mt-0.5 accent-primary w-4 h-4 cursor-pointer"
                />
                <div>
                  <p className="text-sm font-bold text-emerald-700">No, thank you</p>
                  <p className="text-xs text-gray-500">I&apos;ll place this order once.</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. YOUR ITEMS SECTION (Same Layout, Dynamic Cart Info) */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5 sm:p-6">
            <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-4">Your Items</h2>

            {items.length === 0 ? (
              <p className="text-sm text-gray-500 py-4">Your cart is empty.</p>
            ) : (
              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    {/* Product Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-contain border border-gray-200 bg-white rounded p-1 shrink-0"
                      />
                      <div className="space-y-1">
                        <p className="text-xs sm:text-sm font-semibold text-[#1A1A1A] leading-snug">
                          {item.name}
                        </p>
                        <p className="text-sm font-bold text-primary">
                          ${Number(item.price || 0).toFixed(2)}
                        </p>

                        {item.deliveryNote && (
                          <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                            <span>🚚</span> {item.deliveryNote}
                          </p>
                        )}

                        {item.autoshipEligible !== false && (
                          <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={Boolean(item.autoshipEnabled) && autoshipChoice === "yes"}
                              onChange={() => {
                                if (autoshipChoice === "no") setAutoshipChoice("yes");
                                toggleItemAutoship(item.id);
                              }}
                              className="w-3.5 h-3.5 accent-primary rounded cursor-pointer"
                            />
                            <span className="text-[11px] text-gray-600">
                              <strong className="text-primary">Autoship</strong> Save 35% today (up
                              to $20) + 5%
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Custom Quantity Dropdown with text-third on options */}
                    <div className="relative w-28 shrink-0 self-end sm:self-start">
                      <label className="block text-[10px] text-gray-500 bg-white px-1 rounded absolute -top-2 left-2 z-10">
                        Quantity
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenQtyDropdownId(openQtyDropdownId === item.id ? null : item.id)
                        }
                        className="w-full h-9 px-3 text-left text-xs font-medium text-gray-800 bg-white border border-gray-300 rounded flex items-center justify-between hover:border-primary cursor-pointer"
                      >
                        <span>{item.quantity}</span>
                        <span className="text-primary text-[10px]">▼</span>
                      </button>

                      {openQtyDropdownId === item.id && (
                        <ul className="absolute right-0 top-10 w-full bg-white border border-gray-300 rounded shadow-lg z-30 py-1 max-h-48 overflow-y-auto">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <li
                              key={num}
                              onClick={() => updateItemQuantity(item.id, num)}
                              className={`px-3 py-1 text-xs text-third cursor-pointer ${
                                item.quantity === num
                                  ? "bg-[#1967D2] !text-white font-semibold"
                                  : "hover:bg-gray-100"
                              }`}
                            >
                              {num === 0 ? "0 (Remove)" : num}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. YOUR PAYMENT INFORMATION SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[17px] font-bold text-[#1A1A1A]">Your Payment Information</h2>
              {paymentSaved && (
                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  ✓ Card Saved
                </span>
              )}
            </div>

            <p className="text-xs font-bold text-primary mb-3">Credit or Debit Card</p>

            <div className="space-y-3">
              <input
                type="text"
                name="nameOnCard"
                value={paymentInfo.nameOnCard}
                onChange={handlePaymentChange}
                placeholder="Name on Card"
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                name="cardNumber"
                maxLength={19}
                value={paymentInfo.cardNumber}
                onChange={handlePaymentChange}
                placeholder="Card Number"
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <select
                    name="expMonth"
                    value={paymentInfo.expMonth}
                    onChange={handlePaymentChange}
                    className="w-full h-10 px-3 text-sm border border-gray-300 rounded bg-white text-gray-600 appearance-none focus:outline-none focus:border-primary"
                  >
                    <option value="">Exp Month</option>
                    {Array.from({ length: 12 }, (_, i) => {
                      const m = String(i + 1).padStart(2, "0");
                      return (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      );
                    })}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                    ▼
                  </span>
                </div>

                <div className="relative">
                  <select
                    name="expYear"
                    value={paymentInfo.expYear}
                    onChange={handlePaymentChange}
                    className="w-full h-10 px-3 text-sm border border-gray-300 rounded bg-white text-gray-600 appearance-none focus:outline-none focus:border-primary"
                  >
                    <option value="">Exp Year</option>
                    {Array.from({ length: 10 }, (_, i) => {
                      const yr = 2026 + i;
                      return (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      );
                    })}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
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
                  className="w-full sm:w-2/3 h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
                <span
                  title="3 or 4 digit security code on your card"
                  className="text-xs text-[#1C49C2] hover:underline cursor-pointer"
                >
                  Where is this?
                </span>
              </div>
            </div>

            {/* Billing Address Sub-section */}
            <p className="text-xs font-bold text-primary mt-6 mb-3">Billing Address</p>
            <div className="space-y-3">
              <input
                type="text"
                name="street"
                value={billingAddress.street}
                onChange={handleBillingChange}
                placeholder="Street Address"
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                name="apt"
                value={billingAddress.apt}
                onChange={handleBillingChange}
                placeholder="Apt, Suite, Unit, Building (Optional)"
                className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  name="city"
                  value={billingAddress.city}
                  onChange={handleBillingChange}
                  placeholder="City"
                  className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
                <div className="relative">
                  <select
                    name="state"
                    value={billingAddress.state}
                    onChange={handleBillingChange}
                    className="w-full h-10 px-3 text-sm border border-gray-300 rounded bg-white text-gray-600 appearance-none focus:outline-none focus:border-primary"
                  >
                    <option value="">State</option>
                    {US_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                    ▼
                  </span>
                </div>
                <input
                  type="text"
                  name="zipCode"
                  value={billingAddress.zipCode}
                  onChange={handleBillingChange}
                  placeholder="ZIP Code"
                  className="w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="tel"
                  name="phone"
                  value={billingAddress.phone}
                  onChange={handleBillingChange}
                  placeholder="Phone (Optional)"
                  className="w-full sm:w-2/3 h-10 px-3 text-sm bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
                />
                <span className="text-xs text-[#1C49C2] hover:underline cursor-pointer">
                  Why Ask?
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <BoldButton
                  text="Use Card"
                  onClick={() => setPaymentSaved(true)}
                  className="!py-2 !px-6 !text-xs sm:!text-sm"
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
                  className="px-5 py-2 rounded-full text-xs sm:text-sm font-medium border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          {/* 5. BOTTOM ORDER SUMMARY SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5 sm:p-6">
            <h2 className="text-[17px] font-bold text-[#1A1A1A] mb-2">Order Summary</h2>
            <p className="text-[11px] text-gray-500 leading-relaxed mb-4">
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
              . If you selected Autoship, your selected items will automatically ship at your chosen
              frequency until you cancel.
            </p>
            <BoldButton
              text={isSubmitting ? "Placing Order..." : "Place Order"}
              onClick={handlePlaceOrder}
              className="!py-2.5 !px-8"
            />
          </div>
        </div>

        {/* ================= RIGHT COLUMN / SIDEBAR (4 Cols) ================= */}
        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-6">
          {/* 1. TOP ORDER SUMMARY SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5">
            <p className="text-[11px] text-gray-500 leading-relaxed mb-3">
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
              . If you selected Autoship, your selected items will automatically ship at your chosen
              frequency.
            </p>

            <BoldButton
              text={isSubmitting ? "Placing Order..." : "Place Order"}
              onClick={handlePlaceOrder}
              className="w-full !py-2.5 mb-5"
            />

            <h3 className="text-[15px] font-bold text-[#1A1A1A] mb-3">Order Summary</h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-gray-700">
                <span>
                  Items ({items.reduce((sum, i) => sum + Number(i.quantity || 1), 0)}):
                </span>
                <span>${summary.itemsSubtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-700">
                <span>Flat-Rate Shipping:</span>
                <span className={summary.shippingCost === 0 ? "text-primary font-semibold" : ""}>
                  {summary.shippingCost === 0 ? "FREE" : `$${summary.shippingCost.toFixed(2)}`}
                </span>
              </div>

              {summary.autoshipDiscount > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>35% Off First Autoship Order:</span>
                  <span className="text-primary font-medium">
                    -${summary.autoshipDiscount.toFixed(2)}
                  </span>
                </div>
              )}

              {summary.promoDiscount > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>Promo ({appliedPromo.code}):</span>
                  <span className="text-primary font-medium">
                    -${summary.promoDiscount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between text-gray-700">
                <span>Total Before Tax:</span>
                <span>${summary.totalBeforeTax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-700 pb-2 border-b border-gray-200">
                <span>Estimated Tax:</span>
                <span>${summary.estimatedTax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-[#1A1A1A] pt-1">
                <span>Order Total:</span>
                <span>${summary.orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* 2. PROMO CODE SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5">
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Add a Promo Code"
                className="flex-1 h-9 px-3 text-xs bg-white border border-gray-300 rounded focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() => handleApplyPromo(promoInput)}
                className="px-4 h-9 text-xs font-semibold border border-primary text-primary bg-white rounded hover:bg-primary hover:text-white transition cursor-pointer"
              >
                Apply
              </button>
            </div>
            {promoError && <p className="text-[11px] text-red-500 mt-1.5">{promoError}</p>}

            <div className="mt-4 pt-3 border-t border-gray-200">
              <p className="text-xs font-bold text-[#1A1A1A] mb-2">Available Promo Codes</p>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] text-gray-600 leading-snug">
                  Save 20% on your first order with code{" "}
                  <span className="font-semibold">SAVE20</span>
                </p>
                <BoldButton
                  text={appliedPromo?.code === "SAVE20" ? "Applied" : "Apply"}
                  onClick={() => handleApplyPromo("SAVE20")}
                  className="!px-4 !py-1.5 !text-xs"
                />
              </div>
            </div>
          </div>

          {/* 3. SHOP WITH CONFIDENCE SECTION */}
          <div className="bg-secondary rounded-lg border border-gray-200 p-5">
            <div className="flex items-start gap-2.5 mb-3">
              <div className="w-6 h-6 rounded-full bg-white border border-primary/30 flex items-center justify-center text-primary text-xs shrink-0 mt-0.5">
                ★
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1A1A1A]">Shop with Confidence</h4>
                <p className="text-[11px] text-gray-500">
                  We&apos;ve got you covered every step of the way!
                </p>
              </div>
            </div>

            <ul className="space-y-2 text-[11px] text-gray-700 pl-1">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>100% Unconditional Satisfaction</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>Free 365-Day Returns</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>Secured Transactions</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>24/7 Customer Support</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}