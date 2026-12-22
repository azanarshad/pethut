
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
} from "lucide-react";

import Navbar from "../../components/Navbar";
import Notification from "../../components/Notification";
import Choose from "../../components/Choose";
import Footer from "../../components/Footer";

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
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const menuItems = [
    { id: "profile", label: "My Profile", icon: UserRound },
    { id: "orders", label: "My Orders", icon: Package, href: "/my-orders" },
    { id: "reviews", label: "My Reviews", icon: Star },
    { id: "wishlist", label: "My Wishlist", icon: Heart },
    { id: "password", label: "Change Password", icon: LockKeyhole },
  ];

  // Load user profile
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
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          address: data.user.address || "",
        });

        setProfileImage(data.user.profileImage || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle text fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save profile information
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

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

  // Upload profile image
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
    setMessage("");
    setError("");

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
              Manage your personal information and orders.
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

                  if (item.href) {
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-white hover:text-primary"
                      >
                        <Icon size={19} />
                        <span>{item.label}</span>
                        <ChevronRight size={17} className="ml-auto" />
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMessage("");
                        setError("");
                      }}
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
                      <LoaderCircle className="animate-spin text-primary" size={30} />
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Full Name
                        </label>
                        <div className="relative">
                          <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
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
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Address
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-4 text-gray-400" size={18} />
                          <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Enter your address"
                            className="w-full resize-none rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
                          />
                        </div>
                      </div>

                      {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                          {error}
                        </p>
                      )}

                      {message && (
                        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                          {message}
                        </p>
                      )}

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

              {activeTab === "reviews" && (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-secondary px-5 py-12 text-center">
                  <Star size={42} className="mb-4 text-primary" />
                  <h2 className="text-xl font-bold text-gray-900">My Reviews</h2>
                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Your submitted product reviews will appear here.
                  </p>
                </div>
              )}

              {activeTab === "wishlist" && (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-secondary px-5 py-12 text-center">
                  <Heart size={42} className="mb-4 text-primary" />
                  <h2 className="text-xl font-bold text-gray-900">My Wishlist</h2>
                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Your saved favourite products will appear here.
                  </p>
                </div>
              )}

              {activeTab === "password" && (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-secondary px-5 py-12 text-center">
                  <LockKeyhole size={42} className="mb-4 text-primary" />
                  <h2 className="text-xl font-bold text-gray-900">
                    Change Password
                  </h2>
                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Password management will be available here.
                  </p>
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
