
'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Search from '../../../assets/search.png'
import notification from '../../../assets/Notification.png'
import vector from '../../../assets/Vector (8).png'
import arrow from '../../../assets/Dropdown.png'
import profile from '../../../assets/AdminProfileIcon.png'

const ROUTE_LABELS = {
  admin: 'Admin',
  'command-center': 'Command Center',
  brands: 'Brands',
  applications: 'Applications',
  'all-brands': 'All Brands',
  buyers: 'Buyers',
  orders: 'Orders',
  'all-orders': 'All Orders',
  subscriptions: 'Subscriptions',
  'trust-safety': 'Trust & Safety',
  disputes: 'Disputes',
  refunds: 'Refunds',
  reviews: 'Reviews',
  qna: 'Q&A',
  flags: 'Flags',
  'vet-approved': 'Vet-Approved',
  finance: 'Finance',
  overview: 'Overview',
  commission: 'Commission',
  payout: 'Payout',
  tax: 'Tax',
  reports: 'Reports',
  marketing: 'Marketing',
  deals: 'Deals',
  sponsored: 'Sponsored',
  promotions: 'Promotions',
  loyalty: 'Loyalty',
  email: 'Email',
  content: 'Content',
  'home-page': 'Home Page',
  blogs: 'Blogs',
  configuration: 'Configuration',
  notifications: 'Notifications',
  settings: 'Settings',
  zones: 'Zones',
  api: 'API',
  'attribute-taxonomy': 'Attribute Taxonomy',
  'gift-card-designs': 'Gift Card Designs',
  'issued-gift-cards': 'Issued Gift Cards',
  'gift-card-settings': 'Gift Card Settings',
  'support-center': 'Support Center',
  'admin-users': 'Admin Users',
  profile: 'Profile Settings',
}

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New brand application #APP-108',
    time: '2m ago',
    unread: true,
  },
  {
    id: 2,
    title: 'Dispute opened on Order #ORD-449',
    time: '18m ago',
    unread: true,
  },
  {
    id: 3,
    title: 'Weekly payout report generated',
    time: '1h ago',
    unread: false,
  },
]

function formatSegmentLabel(segment) {
  const decoded = decodeURIComponent(segment)

  if (ROUTE_LABELS[decoded]) return ROUTE_LABELS[decoded]

  if (/^(app|ord|brd|dsp|ref|usr|inv)[-_]?\d+$/i.test(decoded)) {
    return decoded.toUpperCase()
  }

  return decoded
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

export default function AdminNavbar({
  breadcrumbOverride,
  onSearch,
  adminName = 'Super Admin',
  adminEmail = 'admin@pet-hut.co.uk',
}) {
  const router = useRouter()
  const pathname = usePathname() || '/admin/brands/applications'

  const [query, setQuery] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)

  const navRef = useRef(null)

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setNotifOpen(false)
        setProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const breadcrumbs = useMemo(() => {
    if (Array.isArray(breadcrumbOverride) && breadcrumbOverride.length > 0) {
      return breadcrumbOverride
    }

    const rawSegments = pathname.split('/').filter(Boolean)

    const cleanSegments =
      rawSegments[0] === 'admin' && rawSegments.length > 1
        ? rawSegments.slice(1)
        : rawSegments

    if (cleanSegments.length === 0) {
      return [{ label: 'Command Center', href: '/admin/command-center' }]
    }

    return cleanSegments.map((seg, idx) => ({
      label: formatSegmentLabel(seg),
      href: '/admin/' + cleanSegments.slice(0, idx + 1).join('/'),
    }))
  }, [pathname, breadcrumbOverride])

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications]
  )

  const handleSearchSubmit = (e) => {
    e.preventDefault()

    const trimmed = query.trim()

    if (typeof onSearch === 'function') {
      onSearch(trimmed)
      return
    }

    if (!trimmed) return

    router.push(`/admin/search?q=${encodeURIComponent(trimmed)}`)
  }

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false }))
    )
  }

  return (
    <header
      ref={navRef}
      className="sticky top-0 ml-1 mr-0 mt-0 mb-0 bg-white border border-gray-200/80 rounded-none shadow-[0_2px_10px_rgba(0,0,0,0.05)] px-3 sm:px-5 py-2.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-3 relative z-30"
    >
      {/* Left: Dynamic Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 sm:gap-2 min-w-0 overflow-x-auto no-scrollbar"
      >
        {breadcrumbs.map((crumb, idx) => {
          const isLast = idx === breadcrumbs.length - 1

          return (
            <React.Fragment key={`${crumb.href}-${idx}`}>
              {idx > 0 && (
                <img
                  src={vector.src}
                  alt=""
                  aria-hidden="true"
                  className="w-2.5 h-2.5 object-contain shrink-0 opacity-70"
                />
              )}

              {isLast ? (
                <span
                  aria-current="page"
                  className="text-xs font-semibold text-black whitespace-nowrap"
                >
                  {crumb.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => router.push(crumb.href)}
                  className="text-xs font-medium text-third hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
                >
                  {crumb.label}
                </button>
              )}
            </React.Fragment>
          )
        })}
      </nav>

      {/* Center: Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="order-3 md:order-2 w-full md:w-[340px] lg:w-[400px] flex items-center bg-white border border-gray-200 rounded-full pl-4 pr-1 py-1 focus-within:border-primary transition-colors"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search brand, order, buyers..."
          aria-label="Search brand, order, buyers"
          className="w-full bg-transparent text-xs sm:text-sm text-black placeholder:text-third focus:outline-none"
        />

        <button
          type="submit"
          aria-label="Search"
          className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 hover:opacity-95 transition cursor-pointer"
        >
          <img
            src={Search.src}
            alt="Search"
            className="w-3.5 h-3.5 object-contain brightness-0 invert"
          />
        </button>
      </form>

      {/* Right: Notifications + Vertical Divider + Profile */}
      <div className="order-2 md:order-3 flex items-center gap-3 sm:gap-4 shrink-0">

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev)
              setProfileOpen(false)
            }}
            aria-label="Notifications"
            className="relative p-1.5 rounded-full hover:bg-orange-50/60 transition cursor-pointer"
          >
            <img
              src={notification.src}
              alt="Notifications"
              className="w-4 h-4 object-contain"
            />

            {unreadCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-primary ring-2 ring-white" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-gray-200 rounded-2xl shadow-lg p-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="text-xs font-semibold text-black">
                  Notifications ({unreadCount})
                </span>

                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-[11px] font-medium text-primary hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>

              <div className="mt-2 space-y-1 max-h-60 overflow-y-auto">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setNotifications((prev) =>
                        prev.map((n) =>
                          n.id === item.id
                            ? { ...n, unread: false }
                            : n
                        )
                      )
                    }
                    className={`w-full text-left px-2.5 py-2 rounded-xl transition cursor-pointer ${
                      item.unread
                        ? 'bg-orange-50/60'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <p className="text-xs font-medium text-black">
                      {item.title}
                    </p>

                    <p className="text-[10px] text-third mt-0.5">
                      {item.time}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Vertical Divider */}
        <span
          aria-hidden="true"
          className="h-6 w-px bg-third/40 shrink-0"
        />

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev)
              setNotifOpen(false)
            }}
            className="flex items-center gap-2 sm:gap-2.5 py-1 px-1.5 rounded-full hover:bg-orange-50/50 transition cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
              <img
                src={profile.src}
                alt={adminName}
                className="w-4 h-4 object-contain"
              />
            </span>

            <span className="hidden sm:inline text-xs sm:text-sm font-medium text-third whitespace-nowrap">
              {adminName}
            </span>

            <img
              src={arrow.src}
              alt=""
              className={`w-3.5 h-3.5 object-contain transition-transform ${
                profileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-2xl shadow-lg p-2 z-50">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-xs font-semibold text-black truncate">
                  {adminName}
                </p>

                <p className="text-[11px] text-third truncate">
                  {adminEmail}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false)
                  router.push('/admin/profile')
                }}
                className="w-full text-left mt-1 px-3 py-2 rounded-xl text-xs text-third hover:text-primary hover:bg-orange-50/60 cursor-pointer"
              >
                Profile Settings
              </button>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false)
                  router.push('/admin/login')
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-third hover:text-primary hover:bg-orange-50/60 cursor-pointer"
              >
                Log out
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  )
}
