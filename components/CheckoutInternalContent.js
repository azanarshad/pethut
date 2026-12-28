
"use client";

import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import { loadStripe } from "@stripe/stripe-js";
import BoldButton from "@/components/BoldButton";

import {
  getCart,
  updateCartQuantity,
  removeCartItem,
} from "@/lib/cart";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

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

/* Stripe payment form inside modal */

function StripePaymentFields({
  onConfirmReady,
  onDetailsChange,
}) {
  const stripe = useStripe();
  const elements = useElements();

  useEffect(() => {
    if (!stripe || !elements) {
      onConfirmReady(null);
      return;
    }

    const confirmPayment = async () => {
      const { error: submitError } = await elements.submit();

      if (submitError) {
        throw new Error(
          submitError.message || "Please complete your payment details."
        );
      }

      const { error, paymentIntent } =
        await stripe.confirmPayment({
          elements,
          confirmParams: {
            return_url: window.location.href,
          },
          redirect: "if_required",
        });

      if (error) {
        throw new Error(
          error.message || "Your payment could not be processed."
        );
      }

      if (
        paymentIntent?.status === "succeeded" ||
        paymentIntent?.status === "processing"
      ) {
        return paymentIntent;
      }

      throw new Error("Payment has not been completed.");
    };

    onConfirmReady(confirmPayment);

    return () => onConfirmReady(null);
  }, [stripe, elements, onConfirmReady]);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <PaymentElement
        onChange={(event) => onDetailsChange(event.complete)}
        options={{
          layout: "tabs",
          fields: {
            billingDetails: {
              address: "auto",
            },
          },
        }}
      />
    </div>
  );
}

export default function CheckoutInternalContent({
  items: incomingItems,
  initialItems = [],
  onOrderSubmit,
}) {
  const [items, setItems] = useState([]);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [cartError, setCartError] = useState("");

  const [openQtyDropdownId, setOpenQtyDropdownId] = useState(null);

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

  const [autoshipChoice, setAutoshipChoice] = useState("yes");
  const [autoshipFrequency, setAutoshipFrequency] =
    useState("Every 4 weeks");
  const [isFreqDropdownOpen, setIsFreqDropdownOpen] = useState(false);

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  const [billingAddress, setBillingAddress] = useState({
    street: "",
    apt: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
  });

  const [clientSecret, setClientSecret] = useState("");
  const [orderId, setOrderId] = useState("");

  const [paymentConfirmHandler, setPaymentConfirmHandler] =
    useState(null);

  const [paymentDetailsComplete, setPaymentDetailsComplete] =
    useState(false);

  const [isPaymentModalOpen, setIsPaymentModalOpen] =
    useState(false);

  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [shippingError, setShippingError] = useState("");
  const [billingError, setBillingError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const verificationLock = useRef(false);

  const normalizeCartItems = (cartItems) => {
    return (Array.isArray(cartItems) ? cartItems : []).map((item) => {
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
    });
  };

  const handleConfirmReady = useCallback((handler) => {
    setPaymentConfirmHandler(() => handler);
  }, []);

  const handlePaymentDetailsChange = useCallback((complete) => {
    setPaymentDetailsComplete(Boolean(complete));
  }, []);

  const resetPaymentSession = () => {
    if (verificationLock.current) return false;

    setClientSecret("");
    setOrderId("");
    setPaymentConfirmHandler(null);
    setPaymentDetailsComplete(false);
    setIsPaymentModalOpen(false);
    setPaymentStatus("");
    setPaymentError("");

    return true;
  };

  const validateShippingAddress = (address) => {
    const missing = [];

    if (!address.fullName?.trim()) missing.push("Full Name");
    if (!address.street?.trim()) missing.push("Street Address");
    if (!address.city?.trim()) missing.push("City");
    if (!address.state?.trim()) missing.push("State");
    if (!address.zipCode?.trim()) missing.push("ZIP Code");

    return missing.length
      ? `Please complete your shipping address: ${missing.join(", ")}.`
      : "";
  };

  const validateBillingAddress = (address) => {
    const missing = [];

    if (!address.street?.trim()) missing.push("Street Address");
    if (!address.city?.trim()) missing.push("City");
    if (!address.state?.trim()) missing.push("State");
    if (!address.zipCode?.trim()) missing.push("ZIP Code");

    return missing.length
      ? `Please complete your billing address: ${missing.join(", ")}.`
      : "";
  };

  const getLatestShippingAddress = () => ({
    ...shippingAddress,
    fullName: shippingAddress.fullName.trim(),
    street: shippingAddress.street.trim(),
    apt: shippingAddress.apt.trim(),
    city: shippingAddress.city.trim(),
    state: shippingAddress.state.trim(),
    zipCode: shippingAddress.zipCode.trim(),
    phone: shippingAddress.phone.trim(),
    instructions: shippingAddress.instructions.trim(),
  });

  const getLatestBillingAddress = () => ({
    ...billingAddress,
    street: billingAddress.street.trim(),
    apt: billingAddress.apt.trim(),
    city: billingAddress.city.trim(),
    state: billingAddress.state.trim(),
    zipCode: billingAddress.zipCode.trim(),
    phone: billingAddress.phone.trim(),
  });

  const validateAddresses = () => {
    const latestShipping = getLatestShippingAddress();
    const latestBilling = getLatestBillingAddress();

    const shippingValidation =
      validateShippingAddress(latestShipping);

    const billingValidation =
      validateBillingAddress(latestBilling);

    setShippingError(shippingValidation);
    setBillingError(billingValidation);

    if (shippingValidation) {
      document
        .getElementById("shipping-address-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return false;
    }

    if (billingValidation) {
      document
        .getElementById("billing-address-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return false;
    }

    return true;
  };

  // Load cart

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
          setCartError(error.message || "Unable to load your cart.");
        }
      } finally {
        if (isMounted) setIsCartLoading(false);
      }
    };

    syncCart();

    window.addEventListener("pethut-cart-updated", syncCart);

    return () => {
      isMounted = false;
      window.removeEventListener("pethut-cart-updated", syncCart);
    };
  }, []);

  const syncCartState = (updatedCart) => {
    const normalized = normalizeCartItems(updatedCart);
    setItems(normalized);

    window.dispatchEvent(
      new CustomEvent("pethut-cart-updated", {
        detail: updatedCart,
      })
    );
  };

  // Shipping input

  const handleShippingChange = (e) => {
    if (verificationLock.current) return;

    const { name, value } = e.target;

    setShippingAddress((prev) => ({
      ...prev,
      [name]: value,
    }));

    setShippingError("");
    resetPaymentSession();
  };

  // Billing input

  const handleBillingChange = (e) => {
    if (verificationLock.current) return;

    const { name, value } = e.target;

    setBillingAddress((prev) => ({
      ...prev,
      [name]: value,
    }));

    setBillingError("");
    resetPaymentSession();
  };

  // Update quantity

  const updateItemQuantity = async (item, newQty) => {
    if (verificationLock.current) return;

    try {
      if (!item.cartItemId) {
        throw new Error("Cart item ID is missing.");
      }

      const updatedCart =
        newQty === 0
          ? await removeCartItem(item.cartItemId)
          : await updateCartQuantity(item.cartItemId, newQty);

      syncCartState(updatedCart);
      resetPaymentSession();
    } catch (error) {
      console.error("Cart quantity update failed:", error);
      alert(error.message || "Unable to update your cart.");
    } finally {
      setOpenQtyDropdownId(null);
    }
  };

  // Toggle HutPass

  const toggleItemAutoship = async (item) => {
    if (verificationLock.current) return;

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
        throw new Error(result.message || "Unable to update HutPass.");
      }

      syncCartState(result.cart || []);
      resetPaymentSession();
    } catch (error) {
      console.error("HutPass update failed:", error);
      alert(error.message || "Unable to update HutPass.");
    }
  };

  // Promo code

  const handleApplyPromo = (codeToApply = promoInput) => {
    if (verificationLock.current) return;

    const cleanCode = codeToApply.trim().toUpperCase();
    if (!cleanCode) return;

    if (cleanCode === "SAVE20" || cleanCode === "FIRST20") {
      setAppliedPromo({
        code: cleanCode,
        discountRate: 0,
      });

      setPromoInput(cleanCode);

      setPromoError(
        "Promo code received. Discount will apply after server validation."
      );
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid promo code. Try SAVE20");
    }

    resetPaymentSession();
  };

  // Order calculations

  const summary = useMemo(() => {
    const itemsSubtotal = items.reduce(
      (acc, item) =>
        acc +
        getItemPrice(item) *
          Number(item.qty || item.quantity || 1),
      0
    );

    const autoshipDiscount = 0;
    const promoDiscount = 0;

    const shippingCost =
      itemsSubtotal >= 49 || itemsSubtotal === 0 ? 0 : 4.95;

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

  // Create PaymentIntent

  const createPaymentIntent = async (
    latestShipping,
    latestBilling
  ) => {
    if (!stripePromise) {
      throw new Error(
        "Stripe publishable key is missing. Configure NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY."
      );
    }

    const latestCart = await getCart();

    if (!Array.isArray(latestCart) || latestCart.length === 0) {
      throw new Error("Your cart is empty.");
    }

    const latestItems = normalizeCartItems(latestCart);
    setItems(latestItems);

    const response = await fetch(
      "/api/stripe/create-payment-intent",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shippingAddress: latestShipping,
          billingAddress: latestBilling,
          autoship: {
            enabled: autoshipChoice === "yes",
            frequency:
              autoshipChoice === "yes"
                ? autoshipFrequency
                : null,
          },
          promoCode: appliedPromo?.code || "",
        }),
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Unable to initialize secure payment."
      );
    }

    if (!result.clientSecret || !result.orderId) {
      throw new Error("Stripe did not return a valid payment session.");
    }

    setClientSecret(result.clientSecret);
    setOrderId(result.orderId);
    setPaymentStatus("");
    setPaymentError("");
    setPaymentDetailsComplete(false);

    return result;
  };

  // Open payment modal

  const handleSelectPaymentMethod = async () => {
    if (isSubmitting || isVerifying || verificationLock.current) return;

    setPaymentError("");

    if (!validateAddresses()) return;

    if (!items.length) {
      setPaymentError("Your cart is empty.");
      return;
    }

    try {
      setIsSubmitting(true);

      if (!clientSecret || !orderId) {
        await createPaymentIntent(
          getLatestShippingAddress(),
          getLatestBillingAddress()
        );
      }

      setIsPaymentModalOpen(true);
    } catch (error) {
      console.error("Payment initialization failed:", error);

      setPaymentError(
        error.message || "Unable to open secure payment form."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Verify payment through webhook-updated order

  const verifyOrderPayment = async (currentOrderId) => {
    if (!currentOrderId) {
      throw new Error("Order ID is missing.");
    }

    if (verificationLock.current) return;

    verificationLock.current = true;
    setIsVerifying(true);
    setPaymentStatus("verifying");
    setPaymentError("");

    try {
      for (let attempt = 0; attempt < 30; attempt++) {
        const response = await fetch(
          `/api/orders/${currentOrderId}/status`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          continue;
        }

        const currentStatus = String(
          result.paymentStatus || ""
        ).toLowerCase();

        if (currentStatus === "paid") {
          setPaymentStatus("success");

          const updatedCart = await getCart();

          syncCartState(
            Array.isArray(updatedCart) ? updatedCart : []
          );

          setPaymentError("");
          setIsPaymentModalOpen(false);

          setTimeout(() => {
            window.location.reload();
          }, 1200);

          return true;
        }

        if (
          currentStatus === "failed" ||
          currentStatus === "canceled" ||
          currentStatus === "cancelled"
        ) {
          setPaymentStatus("failed");

          throw new Error(
            "Your payment was not completed. Your cart has been kept safe."
          );
        }

        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      setPaymentStatus("verifying");

      setPaymentError(
        "Your payment has been submitted. We are waiting for secure confirmation from Stripe. Please do not submit another payment."
      );

      return false;
    } catch (error) {
      console.error("Payment verification failed:", error);

      setPaymentError(
        error.message ||
          "Unable to verify your payment. Your cart has not been cleared."
      );

      return false;
    } finally {
      setIsVerifying(false);
      verificationLock.current = false;
    }
  };

  // Final Place Order

  const handlePlaceOrder = async () => {
    if (isSubmitting || isVerifying || verificationLock.current) return;
    if (paymentStatus === "success") return;

    if (paymentStatus === "verifying") {
      await verifyOrderPayment(orderId);
      return;
    }

    setPaymentError("");

    if (!validateAddresses()) return;

    if (!items.length) {
      setPaymentError("Your cart is empty.");
      return;
    }

    if (!clientSecret || !orderId) {
      setPaymentError("Please select a payment method first.");
      return;
    }

    if (!paymentDetailsComplete) {
      setPaymentError(
        "Please complete your payment details using Select Payment Method before placing your order."
      );
      setIsPaymentModalOpen(true);
      return;
    }

    if (typeof paymentConfirmHandler !== "function") {
      setPaymentError(
        "Your secure payment form is still loading. Please wait a moment."
      );
      setIsPaymentModalOpen(true);
      return;
    }

    try {
      setIsSubmitting(true);

      const paymentIntent = await paymentConfirmHandler();

      if (
        paymentIntent?.status === "succeeded" ||
        paymentIntent?.status === "processing"
      ) {
        setIsPaymentModalOpen(false);
        await verifyOrderPayment(orderId);
      } else {
        throw new Error("Payment has not been completed.");
      }
    } catch (error) {
      console.error("Checkout payment failed:", error);

      setPaymentError(
        error.message ||
          "Something went wrong while processing your payment."
      );

      setIsPaymentModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalQuantity = items.reduce(
    (sum, item) =>
      sum + Number(item.qty || item.quantity || 1),
    0
  );

  const stripeOptions = useMemo(
    () => ({
      clientSecret,
      appearance: {
        theme: "stripe",
        variables: {
          colorPrimary: "#F6921E",
          colorText: "#333333",
          colorDanger: "#dc2626",
          fontFamily: "inherit",
          borderRadius: "6px",
        },
      },
    }),
    [clientSecret]
  );

  const paymentButtonText = isSubmitting
    ? "Processing..."
    : isVerifying || paymentStatus === "verifying"
      ? "Checking Payment..."
      : paymentStatus === "success"
        ? "Payment Successful"
        : "Place Order";

  return (
    <div className="min-h-screen bg-white px-4 py-6 text-[#333333] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-start gap-5 lg:grid-cols-12">

        {/* LEFT COLUMN */}

        <div className="space-y-4 lg:col-span-8">

          {/* SHIPPING ADDRESS */}

          <div
            id="shipping-address-section"
            className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6"
          >
            <h2 className="mb-4 text-[17px] font-bold text-[#1A1A1A]">
              Your Shipping Address
            </h2>

            <div className="space-y-3">
              <input
                type="text"
                name="fullName"
                value={shippingAddress.fullName}
                onChange={handleShippingChange}
                placeholder="First and Last Name"
                autoComplete="name"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
              />

              <input
                type="text"
                name="street"
                value={shippingAddress.street}
                onChange={handleShippingChange}
                placeholder="Street Address"
                autoComplete="street-address"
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
                  autoComplete="address-level2"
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
                      <option key={st} value={st}>{st}</option>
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
                  autoComplete="postal-code"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <input
                type="tel"
                name="phone"
                value={shippingAddress.phone}
                onChange={handleShippingChange}
                placeholder="Phone Number"
                autoComplete="tel"
                className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none sm:w-[66%]"
              />

              <div>
                <button
                  type="button"
                  onClick={() => setShowInstructions(!showInstructions)}
                  className="flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1C49C2] hover:underline"
                >
                  Add delivery instructions
                  <span>{showInstructions ? "▲" : "▼"}</span>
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

              {shippingError && (
                <p className="rounded border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {shippingError}
                </p>
              )}
            </div>
          </div>

          {/* AUTOSHIP */}

          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <h3 className="text-[15px] font-bold text-[#1A1A1A]">
              Set up your first{" "}
              <span className="text-primary">Autoship</span>{" "}
              order and save up to{" "}
              <span className="text-primary">35% (£20.00)</span>{" "}
              today on eligible items!
            </h3>

            <button
              type="button"
              className="mb-3 mt-0.5 cursor-pointer text-xs text-[#1C49C2] hover:underline"
            >
              More Info
            </button>

            <div
              onClick={() => {
                if (verificationLock.current) return;
                setAutoshipChoice("yes");
                resetPaymentSession();
              }}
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
                  onChange={() => {
                    if (verificationLock.current) return;
                    setAutoshipChoice("yes");
                    resetPaymentSession();
                  }}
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
                          setIsFreqDropdownOpen(!isFreqDropdownOpen)
                        }
                        className="flex h-10 w-full cursor-pointer items-center justify-between rounded border border-gray-300 bg-white px-3 text-left text-xs font-medium text-gray-800 hover:border-primary"
                      >
                        <span>{autoshipFrequency}</span>
                        <span className="text-[10px] text-primary">▼</span>
                      </button>

                      {isFreqDropdownOpen && (
                        <ul className="absolute left-0 top-11 z-30 max-h-48 w-full overflow-y-auto rounded border border-gray-300 bg-white py-1 shadow-lg">
                          {FREQUENCY_OPTIONS.map((freq) => (
                            <li
                              key={freq}
                              onClick={() => {
                                setAutoshipFrequency(freq);
                                setIsFreqDropdownOpen(false);
                                resetPaymentSession();
                              }}
                              className={`cursor-pointer px-3 py-1.5 text-xs text-third transition ${
                                freq === autoshipFrequency
                                  ? "bg-[#1967D2] font-medium !text-white"
                                  : "hover:bg-gray-100"
                              }`}
                            >
                              {freq}
                            </li>
                          ))}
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

            <div
              onClick={() => {
                if (verificationLock.current) return;
                setAutoshipChoice("no");
                resetPaymentSession();
              }}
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
                  onChange={() => {
                    if (verificationLock.current) return;
                    setAutoshipChoice("no");
                    resetPaymentSession();
                  }}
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
              <p className="py-4 text-sm text-red-500">{cartError}</p>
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
                                if (verificationLock.current) return;

                                if (autoshipChoice === "no") {
                                  setAutoshipChoice("yes");
                                }

                                toggleItemAutoship(item);
                              }}
                              className="h-3.5 w-3.5 cursor-pointer rounded accent-primary"
                            />

                            <span className="text-[11px] text-gray-600">
                              <strong className="text-primary">HutPass</strong>{" "}
                              Save 35% today (up to £20) + 5%
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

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
                        <span className="text-[10px] text-primary">▼</span>
                      </button>

                      {openQtyDropdownId === item.cartItemId && (
                        <ul className="absolute right-0 top-10 z-30 max-h-48 w-full overflow-y-auto rounded border border-gray-300 bg-white py-1 shadow-lg">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <li
                              key={num}
                              onClick={() => updateItemQuantity(item, num)}
                              className={`cursor-pointer px-3 py-1 text-xs text-third ${
                                item.qty === num
                                  ? "bg-[#1967D2] font-semibold !text-white"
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

          {/* PAYMENT INFORMATION - SAME POSITION */}

          <div className="rounded-lg border border-gray-200 bg-secondary p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[17px] font-bold text-[#1A1A1A]">
                Your Payment Information
              </h2>

              {paymentStatus === "success" && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  ✓ Payment Successful
                </span>
              )}
            </div>

            {/* BILLING ADDRESS - MOVED ABOVE PAYMENT METHOD */}

            <div id="billing-address-section">
              <h3 className="mb-1 text-sm font-bold text-[#1A1A1A]">
                Billing Address
              </h3>

              <p className="mb-3 text-xs text-gray-500">
                Enter the billing address associated with your payment method.
              </p>

              <div className="space-y-3">
                <input
                  type="text"
                  name="street"
                  value={billingAddress.street}
                  onChange={handleBillingChange}
                  placeholder="Street Address"
                  autoComplete="billing street-address"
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
                    autoComplete="billing address-level2"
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
                        <option key={st} value={st}>{st}</option>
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
                    autoComplete="billing postal-code"
                    className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>

                <input
                  type="tel"
                  name="phone"
                  value={billingAddress.phone}
                  onChange={handleBillingChange}
                  placeholder="Phone (Optional)"
                  autoComplete="billing tel"
                  className="h-10 w-full rounded border border-gray-300 bg-white px-3 text-sm focus:border-primary focus:outline-none sm:w-2/3"
                />
              </div>

              {billingError && (
                <p className="mt-3 rounded border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {billingError}
                </p>
              )}
            </div>

            <div className="my-5 border-t border-gray-200" />

            {/* SELECT PAYMENT METHOD - MOVED BELOW BILLING */}

            <div>
              <h3 className="mb-1 text-sm font-bold text-[#1A1A1A]">
                Select Payment Method
              </h3>

              <p className="mb-3 text-xs text-gray-500">
                Choose your preferred secure payment method.
              </p>

              {!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ? (
                <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  Stripe publishable key is missing. Add
                  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to your .env.local file.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSelectPaymentMethod}
                  disabled={isSubmitting || isVerifying || paymentStatus === "success"}
                  className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-gray-300 bg-white p-4 text-left transition hover:border-primary hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-primary">
                      <span className="text-xl">▣</span>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#1A1A1A]">
                        {paymentDetailsComplete
                          ? "Payment Method Added"
                          : "Secure Payment"}
                      </p>

                      <p className="text-xs text-gray-500">
                        {paymentDetailsComplete
                          ? "Your payment details are ready."
                          : "Available payment methods will appear here."}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm font-semibold text-primary">
                    {paymentDetailsComplete ? "Edit" : "Select"}
                  </span>
                </button>
              )}

              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Select your payment method to securely enter your card or other available payment details.
              </p>
            </div>

            {paymentError && (
              <p className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-xs leading-relaxed text-red-700">
                {paymentError}
              </p>
            )}

            {paymentStatus === "verifying" && (
              <div className="mt-3 rounded border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                Your payment has been submitted. We are waiting for secure
                confirmation from Stripe. Please do not submit another payment.

                <button
                  type="button"
                  onClick={() => verifyOrderPayment(orderId)}
                  className="mt-2 block cursor-pointer font-bold text-[#1C49C2] underline"
                >
                  Check Payment Status
                </button>
              </div>
            )}

            {paymentStatus === "success" && (
              <p className="mt-3 rounded border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700">
                Payment confirmed successfully! Your cart is being updated.
              </p>
            )}
          </div>

          {/* BOTTOM ORDER SUMMARY / ONLY FINAL BUTTON */}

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
              . If you selected Autoship, your selected items will
              automatically ship at your chosen frequency until you cancel.
            </p>

            <BoldButton
              text={paymentButtonText}
              onClick={handlePlaceOrder}
              className="w-full !px-8 !py-3"
            />
          </div>
        </div>

        {/* RIGHT SIDEBAR */}

        <div className="space-y-4 lg:sticky lg:top-6 lg:col-span-4">

          {/* ORDER SUMMARY */}

          <div className="rounded-lg border border-gray-200 bg-secondary p-5">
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
                    appliedPromo?.code === "SAVE20" ? "Applied" : "Apply"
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

      {/* STRIPE PAYMENT MODAL
          Keep Elements mounted after first opening so closing the modal
          does not discard the entered payment details. */}

      {clientSecret && (
        <Elements
          stripe={stripePromise}
          options={stripeOptions}
          key={clientSecret}
        >
          <PaymentModalContent
            isOpen={isPaymentModalOpen}
            onClose={() => setIsPaymentModalOpen(false)}
            onConfirmReady={handleConfirmReady}
            onDetailsChange={handlePaymentDetailsChange}
            paymentDetailsComplete={paymentDetailsComplete}
          />
        </Elements>
      )}
    </div>
  );
}

/* Modal is kept mounted while hidden, preserving Stripe Element state. */

function PaymentModalContent({
  isOpen,
  onClose,
  onConfirmReady,
  onDetailsChange,
  paymentDetailsComplete,
}) {
  return (
    <div
      className={
        isOpen
          ? "fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          : "hidden"
      }
      aria-hidden={!isOpen}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="stripe-payment-modal-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              id="stripe-payment-modal-title"
              className="text-lg font-bold text-[#1A1A1A]"
            >
              Select Payment Method
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Secure payment powered by Stripe.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-lg text-gray-600 hover:bg-gray-200"
            aria-label="Close payment window"
          >
            ×
          </button>
        </div>

        <StripePaymentFields
          onConfirmReady={onConfirmReady}
          onDetailsChange={onDetailsChange}
        />

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            {paymentDetailsComplete
              ? "Payment details completed."
              : "Complete the required payment fields."}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
