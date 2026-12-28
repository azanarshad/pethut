
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Package,
  Star,
  Heart,
  LockKeyhole,
  LogOut,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Camera,
  LoaderCircle,
  Trash2,
  ShoppingBag,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../../components/Navbar";
import Notification from "../../components/Notification";
import Choose from "../../components/Choose";
import Footer from "../../components/Footer";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary";

function Message({ message, error }) {
  if (error) {
    return (
      <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
        {error}
      </p>
    );
  }

  if (message) {
    return (
      <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
        {message}
      </p>
    );
  }

  return null;
}

function ProductImage({ src, name }) {
  return (
    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
      {src ? (
        <img
          src={src}
          alt={name || "Product"}
          className="h-full w-full object-contain"
        />
      ) : (
        <ShoppingBag className="text-gray-300" size={30} />
      )}
    </div>
  );
}

function formatOrderDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function AccountPage() {
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState("profile");
  const [profileImage, setProfileImage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  const [favourites, setFavourites] = useState([]);
  const [favouritesLoading, setFavouritesLoading] = useState(false);
  const [removingProduct, setRemovingProduct] = useState("");

  // Orders
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  const [forgotStep, setForgotStep] = useState("email");
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const [confirmResetPassword, setConfirmResetPassword] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const menuItems = [
    { id: "profile", label: "My Profile", icon: UserRound },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "reviews", label: "My Reviews", icon: Star },
    { id: "wishlist", label: "My Favourites", icon: Heart },
    { id: "password", label: "Change Password", icon: LockKeyhole },
  ];

  const clearMessages = () => {
    setMessage("");
    setError("");
  };

  // Load profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile.");
        }

        setFormData({
          name: data.user?.name || "",
          email: data.user?.email || "",
          phone: data.user?.phone || "",
          address: data.user?.address || "",
        });

        setProfileImage(data.user?.profileImage || "");
        setForgotEmail(data.user?.email || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Load reviews
  useEffect(() => {
    if (activeTab !== "reviews") return;

    let isActive = true;

    const fetchReviews = async () => {
      setReviewsLoading(true);
      clearMessages();

      try {
        const response = await fetch("/api/profile/reviews", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load reviews.");
        }

        if (isActive) {
          setReviews(data.reviews || []);
        }
      } catch (err) {
        if (isActive) setError(err.message);
      } finally {
        if (isActive) setReviewsLoading(false);
      }
    };

    fetchReviews();

    return () => {
      isActive = false;
    };
  }, [activeTab]);

  // Load favourites
  useEffect(() => {
    if (activeTab !== "wishlist") return;

    let isActive = true;

    const fetchFavourites = async () => {
      setFavouritesLoading(true);
      clearMessages();

      try {
        const response = await fetch("/api/favourites", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load favourites.");
        }

        if (isActive) {
          setFavourites(data.products || []);
        }
      } catch (err) {
        if (isActive) setError(err.message);
      } finally {
        if (isActive) setFavouritesLoading(false);
      }
    };

    fetchFavourites();

    return () => {
      isActive = false;
    };
  }, [activeTab]);

  // Load paid orders and automatically refresh every 5 seconds
  useEffect(() => {
    if (activeTab !== "orders") return;

    let isActive = true;
    let isFetching = false;

    const fetchOrders = async (showLoader = false) => {
      if (isFetching) return;

      isFetching = true;

      if (showLoader && isActive) {
        setOrdersLoading(true);
      }

      try {
        const response = await fetch("/api/profile/orders", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your orders.");
        }

        if (isActive) {
          setOrders(data.orders || []);
          setOrdersError("");
        }
      } catch (err) {
        if (isActive) {
          setOrdersError(err.message);
        }
      } finally {
        isFetching = false;

        if (isActive && showLoader) {
          setOrdersLoading(false);
        }
      }
    };

    fetchOrders(true);

    const interval = setInterval(() => {
      fetchOrders(false);
    }, 5000);

    return () => {
      isActive = false;
      clearInterval(interval);
    };
  }, [activeTab]);

  // Manual order refresh
  const handleRefreshOrders = async () => {
    if (ordersLoading) return;

    setOrdersLoading(true);
    setOrdersError("");

    try {
      const response = await fetch("/api/profile/orders", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to refresh orders.");
      }

      setOrders(data.orders || []);
    } catch (err) {
      setOrdersError(err.message);
    } finally {
      setOrdersLoading(false);
    }
  };

  // Profile input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    clearMessages();

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save profile.");
      }

      setFormData({
        name: data.user.name || "",
        email: data.user.email || "",
        phone: data.user.phone || "",
        address: data.user.address || "",
      });

      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Upload profile picture
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    setUploading(true);
    clearMessages();

    try {
      const uploadData = new FormData();
      uploadData.append("image", file);

      const response = await fetch("/api/profile/image", {
        method: "POST",
        body: uploadData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed.");
      }

      setProfileImage(data.profileImage);
      setMessage("Profile picture uploaded successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Remove favourite
  const handleRemoveFavourite = async (productId) => {
    setRemovingProduct(productId);
    clearMessages();

    try {
      const response = await fetch("/api/favourites", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to remove favourite.");
      }

      setFavourites(data.products || []);
      setMessage("Product removed from your favourites.");
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingProduct("");
    }
  };

  // Change password
  const handleChangePassword = async (e) => {
    e.preventDefault();
    clearMessages();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setPasswordSaving(true);

    try {
      const response = await fetch("/api/profile/change-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(passwordData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to change password.");
      }

      setMessage(data.message || "Password changed successfully.");

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setPasswordSaving(false);
    }
  };

  // Forgot password: send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    clearMessages();
    setForgotLoading(true);

    try {
      const response = await fetch(
        "/api/auth/forgot-password/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: forgotEmail }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send OTP.");
      }

      setForgotStep("otp");
      setMessage(data.message || "OTP sent to your email.");
    } catch (err) {
      setError(err.message);
    } finally {
      setForgotLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    clearMessages();
    setForgotLoading(true);

    try {
      const response = await fetch(
        "/api/auth/forgot-password/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: forgotEmail,
            otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed.");
      }

      if (!data.resetToken) {
        throw new Error("Reset token was not returned by the server.");
      }

      setResetToken(data.resetToken);
      setForgotStep("reset");
      setMessage("OTP verified. You can now create a new password.");
    } catch (err) {
      setError(err.message);
    } finally {
      setForgotLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    clearMessages();
    setForgotLoading(true);

    try {
      const response = await fetch(
        "/api/auth/forgot-password/resend-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: forgotEmail }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to resend OTP.");
      }

      setMessage(data.message || "A new OTP has been sent.");
    } catch (err) {
      setError(err.message);
    } finally {
      setForgotLoading(false);
    }
  };

  // Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    clearMessages();

    if (resetPassword !== confirmResetPassword) {
      setError("Passwords do not match.");
      return;
    }

    setForgotLoading(true);

    try {
      const response = await fetch(
        "/api/auth/forgot-password/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: forgotEmail,
            resetToken,
            newPassword: resetPassword,
            confirmPassword: confirmResetPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setMessage(data.message || "Password reset successfully.");

      setForgotStep("email");
      setOtp("");
      setResetToken("");
      setResetPassword("");
      setConfirmResetPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setForgotLoading(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (response.ok) {
        window.location.href = "/";
      } else {
        alert("Unable to logout.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    clearMessages();
  };

  return (
    <main className="min-h-screen bg-white">
      <Notification />
      <Navbar />

      <div className="bg-white">
        <Choose />
      </div>

      <section className="px-4 py-8 sm:px-6 md:px-10 lg:px-20 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              My Account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your personal information, orders, reviews and favourites.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            {/* Sidebar */}
            <aside className="h-fit overflow-hidden rounded-2xl border border-gray-100 bg-secondary shadow-sm">
              <div className="border-b border-gray-200 px-5 py-6 text-center">
                <div className="relative mx-auto mb-3 h-20 w-20">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-white">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound size={35} className="text-primary" />
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white"
                  >
                    {uploading ? (
                      <LoaderCircle size={14} className="animate-spin" />
                    ) : (
                      <Camera size={14} />
                    )}
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </div>

                <h2 className="font-semibold text-gray-900">
                  {formData.name || "My Account"}
                </h2>

                <p className="mt-1 break-all text-xs text-gray-500">
                  {formData.email}
                </p>
              </div>

              <nav className="space-y-1 p-3">
                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => changeTab(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                        activeTab === item.id
                          ? "bg-white text-primary shadow-sm"
                          : "text-gray-700 hover:bg-white hover:text-primary"
                      }`}
                    >
                      <Icon size={19} />
                      <span>{item.label}</span>
                      <ChevronRight size={17} className="ml-auto" />
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-white"
                >
                  <LogOut size={19} />
                  <span>Logout</span>
                  <ChevronRight size={17} className="ml-auto" />
                </button>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="min-w-0">

              {/* MY ORDERS */}
              {activeTab === "orders" && (
                <div className="rounded-2xl border border-gray-100 bg-secondary p-5 shadow-sm sm:p-8">
                  <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        My Orders
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        All your successfully paid orders in one place.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleRefreshOrders}
                      disabled={ordersLoading}
                      className="flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-primary hover:text-primary disabled:opacity-50"
                    >
                      <RefreshCw
                        size={16}
                        className={ordersLoading ? "animate-spin" : ""}
                      />
                      Refresh Orders
                    </button>
                  </div>

                  {ordersError && (
                    <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                      {ordersError}
                    </div>
                  )}

                  {ordersLoading && orders.length === 0 ? (
                    <div className="flex min-h-56 flex-col items-center justify-center">
                      <LoaderCircle
                        className="animate-spin text-primary"
                        size={34}
                      />
                      <p className="mt-3 text-sm text-gray-500">
                        Loading your orders...
                      </p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="flex min-h-64 flex-col items-center justify-center text-center">
                      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white">
                        <Package size={40} className="text-primary" />
                      </div>

                      <h3 className="font-semibold text-gray-900">
                        No paid orders yet
                      </h3>

                      <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                        Your successfully paid orders will automatically
                        appear here once Stripe confirms your payment.
                      </p>

                      <Link
                        href="/shop"
                        className="mt-5 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                      >
                        Explore Products
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>
                          {orders.length}{" "}
                          {orders.length === 1 ? "Order" : "Orders"}
                        </span>

                        <span className="flex items-center gap-1.5 text-xs text-green-700">
                          <span className="h-2 w-2 rounded-full bg-green-500" />
                          Paid orders only
                        </span>
                      </div>

                      {orders.map((order) => (
                        <div
                          key={order._id}
                          className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                        >
                          {/* Order header */}
                          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:px-5">
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-gray-500">
                                Order ID
                              </p>

                              <p className="mt-1 break-all text-sm font-bold text-gray-900">
                                #{order._id}
                              </p>

                              <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                                <CalendarDays size={14} />
                                {formatOrderDate(order.createdAt)}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                                <CheckCircle2 size={14} />
                                Payment Paid
                              </span>

                              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                                {order.orderStatus || "pending"}
                              </span>
                            </div>
                          </div>

                          {/* Order products */}
                          <div className="space-y-4 p-4 sm:p-5">
                            {(order.items || []).map((item, index) => (
                              <div
                                key={`${order._id}-${index}`}
                                className="flex items-start gap-3 sm:gap-4"
                              >
                                <ProductImage
                                  src={item.image}
                                  name={item.name}
                                />

                                <div className="min-w-0 flex-1">
                                  <h3 className="text-sm font-semibold text-gray-900">
                                    {item.name}
                                  </h3>

                                  {item.brand && (
                                    <p className="mt-1 text-xs text-gray-500">
                                      {item.brand}
                                    </p>
                                  )}

                                  {(item.size || item.flavour) && (
                                    <p className="mt-1 text-xs text-gray-500">
                                      {[item.size, item.flavour]
                                        .filter(Boolean)
                                        .join(" • ")}
                                    </p>
                                  )}

                                  <p className="mt-2 text-xs text-gray-500">
                                    Quantity: {item.qty}
                                  </p>

                                  {item.plan && item.plan !== "once" && (
                                    <p className="mt-1 text-xs font-medium text-primary">
                                      Autoship: {item.plan}
                                    </p>
                                  )}
                                </div>

                                <div className="shrink-0 text-right">
                                  <p className="text-sm font-bold text-gray-900">
                                    £
                                    {(
                                      Number(item.price || 0) *
                                      Number(item.qty || 0)
                                    ).toFixed(2)}
                                  </p>

                                  <p className="mt-1 text-xs text-gray-400">
                                    £{Number(item.price || 0).toFixed(2)} each
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Delivery address and total */}
                          <div className="border-t border-gray-100 bg-gray-50 p-4 sm:p-5">
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <MapPin
                                    size={16}
                                    className="text-primary"
                                  />

                                  <p className="text-sm font-semibold text-gray-900">
                                    Delivery Address
                                  </p>
                                </div>

                                <div className="mt-2 text-xs leading-6 text-gray-500">
                                  <p className="font-medium text-gray-700">
                                    {order.shippingAddress?.fullName ||
                                      order.shippingAddress?.name}
                                  </p>

                                  {order.shippingAddress?.street}

                                  {order.shippingAddress?.apt
                                    ? `, ${order.shippingAddress.apt}`
                                    : ""}

                                  <br />

                                  {[
                                    order.shippingAddress?.city,
                                    order.shippingAddress?.state,
                                    order.shippingAddress?.zipCode,
                                  ]
                                    .filter(Boolean)
                                    .join(", ")}

                                  {order.shippingAddress?.phone && (
                                    <p className="mt-1">
                                      Phone: {order.shippingAddress.phone}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="sm:text-right">
                                <p className="text-xs text-gray-500">
                                  Order Total
                                </p>

                                <p className="mt-1 text-2xl font-bold text-primary">
                                  £
                                  {Number(
                                    order.pricing?.total || 0
                                  ).toFixed(2)}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                  Including applicable charges
                                </p>
                              </div>
                            </div>

                            {/* Pricing breakdown */}
                            <div className="mt-5 border-t border-gray-200 pt-4">
                              <div className="ml-auto max-w-xs space-y-2 text-xs text-gray-500">
                                <div className="flex justify-between gap-4">
                                  <span>Subtotal</span>
                                  <span>
                                    £
                                    {Number(
                                      order.pricing?.subtotal || 0
                                    ).toFixed(2)}
                                  </span>
                                </div>

                                <div className="flex justify-between gap-4">
                                  <span>Shipping</span>
                                  <span>
                                    £
                                    {Number(
                                      order.pricing?.shipping || 0
                                    ).toFixed(2)}
                                  </span>
                                </div>

                                {Number(order.pricing?.discount || 0) > 0 && (
                                  <div className="flex justify-between gap-4 text-green-600">
                                    <span>Discount</span>
                                    <span>
                                      -£
                                      {Number(
                                        order.pricing.discount
                                      ).toFixed(2)}
                                    </span>
                                  </div>
                                )}

                                <div className="flex justify-between gap-4">
                                  <span>Tax</span>
                                  <span>
                                    £
                                    {Number(
                                      order.pricing?.tax || 0
                                    ).toFixed(2)}
                                  </span>
                                </div>

                                <div className="flex justify-between gap-4 border-t border-gray-200 pt-2 text-sm font-bold text-gray-900">
                                  <span>Total Paid</span>
                                  <span className="text-primary">
                                    £
                                    {Number(
                                      order.pricing?.total || 0
                                    ).toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PROFILE */}
              {activeTab === "profile" && (
                <div className="rounded-2xl border border-gray-100 bg-secondary p-5 shadow-sm sm:p-8">
                  <div className="mb-7">
                    <h2 className="text-xl font-bold text-gray-900">
                      Personal Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Update your personal details.
                    </p>
                  </div>

                  {loading ? (
                    <div className="flex min-h-48 items-center justify-center">
                      <LoaderCircle
                        className="animate-spin text-primary"
                        size={30}
                      />
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Full Name
                        </label>

                        <div className="relative">
                          <UserRound
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                          />
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className={`${inputClass} pl-11`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Email Address
                        </label>

                        <div className="relative">
                          <Mail
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                          />
                          <input
                            type="email"
                            value={formData.email}
                            readOnly
                            className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none"
                          />
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                          Your registered email cannot be changed here.
                        </p>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Phone Number
                        </label>

                        <div className="relative">
                          <Phone
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                          />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            className={`${inputClass} pl-11`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Address
                        </label>

                        <div className="relative">
                          <MapPin
                            className="absolute left-4 top-4 text-gray-400"
                            size={18}
                          />
                          <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Enter your address"
                            className={`${inputClass} resize-none pl-11`}
                          />
                        </div>
                      </div>

                      <Message message={message} error={error} />

                      <button
                        type="submit"
                        disabled={saving}
                        className="rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                      >
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* REVIEWS */}
              {activeTab === "reviews" && (
                <div className="rounded-2xl border border-gray-100 bg-secondary p-5 shadow-sm sm:p-8">
                  <div className="mb-7 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        My Reviews
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        All the product reviews you have submitted.
                      </p>
                    </div>

                    <Star className="text-primary" size={28} />
                  </div>

                  <Message message={message} error={error} />

                  {reviewsLoading ? (
                    <div className="flex min-h-48 items-center justify-center">
                      <LoaderCircle
                        className="animate-spin text-primary"
                        size={30}
                      />
                    </div>
                  ) : reviews.length === 0 ? (
                    <div className="flex min-h-64 flex-col items-center justify-center text-center">
                      <Star size={42} className="mb-4 text-primary" />
                      <h3 className="font-semibold text-gray-900">
                        No reviews yet
                      </h3>
                      <p className="mt-2 max-w-sm text-sm text-gray-500">
                        Reviews you submit on products will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {reviews.map((review) => (
                        <div
                          key={review._id}
                          className="rounded-xl border border-gray-100 bg-white p-4 sm:p-5"
                        >
                          <div className="flex flex-col gap-4 sm:flex-row">
                            <ProductImage
                              src={review.product?.images?.[0]}
                              name={review.product?.name}
                            />

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <h3 className="font-semibold text-gray-900">
                                    {review.product?.name ||
                                      "Product no longer available"}
                                  </h3>

                                  {review.product?.brand && (
                                    <p className="mt-1 text-xs text-gray-500">
                                      {review.product.brand}
                                    </p>
                                  )}
                                </div>

                                <span
                                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                    review.status === "approved"
                                      ? "bg-green-50 text-green-700"
                                      : review.status === "rejected"
                                      ? "bg-red-50 text-red-600"
                                      : "bg-yellow-50 text-yellow-700"
                                  }`}
                                >
                                  {review.status || "pending"}
                                </span>
                              </div>

                              <div className="mt-2 flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((number) => (
                                  <Star
                                    key={number}
                                    size={15}
                                    className={
                                      number <= review.rating
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-300"
                                    }
                                  />
                                ))}
                              </div>

                              {review.title && (
                                <h4 className="mt-3 text-sm font-semibold text-gray-800">
                                  {review.title}
                                </h4>
                              )}

                              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                                {review.text}
                              </p>

                              <p className="mt-3 text-xs text-gray-400">
                                {review.createdAt
                                  ? new Date(
                                      review.createdAt
                                    ).toLocaleDateString()
                                  : ""}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* FAVOURITES */}
              {activeTab === "wishlist" && (
                <div className="rounded-2xl border border-gray-100 bg-secondary p-5 shadow-sm sm:p-8">
                  <div className="mb-7 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        My Favourites
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        All the products you have added to your favourites.
                      </p>
                    </div>

                    <Heart className="text-primary" size={28} />
                  </div>

                  <Message message={message} error={error} />

                  {favouritesLoading ? (
                    <div className="flex min-h-48 items-center justify-center">
                      <LoaderCircle
                        className="animate-spin text-primary"
                        size={30}
                      />
                    </div>
                  ) : favourites.length === 0 ? (
                    <div className="flex min-h-64 flex-col items-center justify-center text-center">
                      <Heart size={42} className="mb-4 text-primary" />

                      <h3 className="font-semibold text-gray-900">
                        You haven't added any favourites yet
                      </h3>

                      <p className="mt-2 max-w-sm text-sm text-gray-500">
                        Products you add to your favourites will appear here.
                      </p>

                      <Link
                        href="/shop"
                        className="mt-5 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white"
                      >
                        Explore Products
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {favourites.map((product) => (
                        <div
                          key={product._id}
                          className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center"
                        >
                          <ProductImage
                            src={product.images?.[0]}
                            name={product.name}
                          />

                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-gray-900">
                              {product.name}
                            </h3>

                            {product.brand && (
                              <p className="mt-1 text-xs text-gray-500">
                                {product.brand}
                              </p>
                            )}

                            {product.price !== undefined && (
                              <p className="mt-2 font-semibold text-primary">
                                £{product.price}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/product-detail/${product._id}`}
                              className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white"
                            >
                              View Product
                            </Link>

                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveFavourite(product._id)
                              }
                              disabled={removingProduct === product._id}
                              className="flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              {removingProduct === product._id ? (
                                <LoaderCircle
                                  size={15}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={15} />
                              )}
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* CHANGE PASSWORD */}
              {activeTab === "password" && (
                <div className="rounded-2xl border border-gray-100 bg-secondary p-5 shadow-sm sm:p-8">
                  <div className="mb-7">
                    <LockKeyhole size={30} className="mb-3 text-primary" />

                    <h2 className="text-xl font-bold text-gray-900">
                      Change Password
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Keep your account secure with a strong password.
                    </p>
                  </div>

                  <form
                    onSubmit={handleChangePassword}
                    className="max-w-xl space-y-5"
                  >
                    {[
                      {
                        name: "currentPassword",
                        label: "Current Password",
                        placeholder: "Enter current password",
                      },
                      {
                        name: "newPassword",
                        label: "New Password",
                        placeholder: "Enter new password",
                      },
                      {
                        name: "confirmPassword",
                        label: "Confirm New Password",
                        placeholder: "Confirm new password",
                      },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          {field.label}
                        </label>

                        <div className="relative">
                          <input
                            type={showPasswords ? "text" : "password"}
                            required
                            minLength={6}
                            value={passwordData[field.name]}
                            onChange={(e) =>
                              setPasswordData((prev) => ({
                                ...prev,
                                [field.name]: e.target.value,
                              }))
                            }
                            placeholder={field.placeholder}
                            className={`${inputClass} pr-12`}
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowPasswords((prev) => !prev)
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                          >
                            {showPasswords ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}

                    <Message message={message} error={error} />

                    <button
                      type="submit"
                      disabled={passwordSaving}
                      className="rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      {passwordSaving
                        ? "Updating..."
                        : "Update Password"}
                    </button>
                  </form>

                  <div className="mt-8 border-t border-gray-200 pt-6">
                    <h3 className="font-semibold text-gray-900">
                      Forgot your current password?
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Verify your email with an OTP and create a new password.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setForgotStep("email");
                        setForgotEmail(formData.email);
                        clearMessages();
                        setActiveTab("forgot");
                      }}
                      className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      Reset Password <ChevronRight size={17} />
                    </button>
                  </div>
                </div>
              )}

              {/* FORGOT PASSWORD */}
              {activeTab === "forgot" && (
                <div className="rounded-2xl border border-gray-100 bg-secondary p-5 shadow-sm sm:p-8">
                  <button
                    type="button"
                    onClick={() => {
                      changeTab("password");
                      setForgotStep("email");
                    }}
                    className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary"
                  >
                    <ArrowLeft size={17} /> Back to Change Password
                  </button>

                  <div className="mb-7">
                    <KeyRound size={32} className="mb-3 text-primary" />

                    <h2 className="text-xl font-bold text-gray-900">
                      Reset Password
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {forgotStep === "email"
                        ? "Enter your registered email to receive an OTP."
                        : forgotStep === "otp"
                        ? "Enter the verification code sent to your email."
                        : "Create a new password for your account."}
                    </p>
                  </div>

                  <div className="max-w-xl">
                    {forgotStep === "email" && (
                      <form onSubmit={handleSendOtp} className="space-y-5">
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            Email Address
                          </label>

                          <input
                            type="email"
                            required
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                            placeholder="Enter your registered email"
                            className={inputClass}
                          />
                        </div>

                        <Message message={message} error={error} />

                        <button
                          type="submit"
                          disabled={forgotLoading}
                          className="rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
                        >
                          {forgotLoading ? "Sending..." : "Send OTP"}
                        </button>
                      </form>
                    )}

                    {forgotStep === "otp" && (
                      <form onSubmit={handleVerifyOtp} className="space-y-5">
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            6-Digit OTP
                          </label>

                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            value={otp}
                            onChange={(e) =>
                              setOtp(e.target.value.replace(/\D/g, ""))
                            }
                            placeholder="Enter OTP"
                            className={`${inputClass} tracking-[0.4em]`}
                          />
                        </div>

                        <Message message={message} error={error} />

                        <button
                          type="submit"
                          disabled={forgotLoading || otp.length !== 6}
                          className="w-full rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
                        >
                          {forgotLoading ? "Verifying..." : "Verify OTP"}
                        </button>

                        <button
                          type="button"
                          onClick={handleResendOtp}
                          disabled={forgotLoading}
                          className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline disabled:opacity-50"
                        >
                          <RefreshCw size={15} />
                          Resend OTP
                        </button>
                      </form>
                    )}

                    {forgotStep === "reset" && (
                      <form
                        onSubmit={handleResetPassword}
                        className="space-y-5"
                      >
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            New Password
                          </label>

                          <input
                            type="password"
                            required
                            minLength={6}
                            value={resetPassword}
                            onChange={(e) =>
                              setResetPassword(e.target.value)
                            }
                            placeholder="Enter new password"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            Confirm New Password
                          </label>

                          <input
                            type="password"
                            required
                            minLength={6}
                            value={confirmResetPassword}
                            onChange={(e) =>
                              setConfirmResetPassword(e.target.value)
                            }
                            placeholder="Confirm new password"
                            className={inputClass}
                          />
                        </div>

                        <Message message={message} error={error} />

                        <button
                          type="submit"
                          disabled={forgotLoading}
                          className="w-full rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
                        >
                          {forgotLoading
                            ? "Resetting..."
                            : "Reset Password"}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
