
'use client'

import React, { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

import Home from '../../../assets/Home.png'
import Blog from '../../../assets/Blog.png'
import loyality from '../../../assets/Loyality.png'
import sponcerd from '../../../assets/Sponsered.png'
import Deal from '../../../assets/Deal.png'
import Tax from '../../../assets/Tax.png'
import Commission from '../../../assets/Commission.png'
import Payout from '../../../assets/Payout.png'
import Report from '../../../assets/Report.png'
import Overview from '../../../assets/Overview.png'
import Disputes from '../../../assets/Disputes.png'
import reefund from '../../../assets/reefund.png'
import review from '../../../assets/review.png'
import vet from '../../../assets/veti.png'
import QandA from '../../../assets/QandA.png'
import Subscribe from '../../../assets/Subscribe.png'
import Notification from '../../../assets/Notification.png'
import Zones from '../../../assets/Zones.png'
import Flag from '../../../assets/Flag.png'
import Api from '../../../assets/Api.png'
import attributetaxonomy from '../../../assets/Attribute Taxonomy.png'
import giftcarddesign from '../../../assets/Gift Card Design.png'
import issuedcarddesign from '../../../assets/Issued Gift Card.png'
import arrow from '../../../assets/Arroww.png'
import adminUsers from '../../../assets/AdminUsers.png'
import Configuration from '../../../assets/Configuration.png'
import Trustandsafety from '../../../assets/TrustandSafety.png'
import Marketing from '../../../assets/Marketing.png'
import Buyers from '../../../assets/Buyers.png'
import Finance from '../../../assets/Finance.png'
import Content from '../../../assets/Content.png'
import Application from '../../../assets/Application.png'
import Brand from '../../../assets/Brand.png'
import CommandCenter from '../../../assets/CommandCenter.png'
import SupportCenter from '../../../assets/SupportCenter.png'
import sidebartoggler from '../../../assets/Toggler.png'
import logo from '../../../assets/AdminPethutLogo.png'

const NAV_ITEMS = [
  {
    id: 'command-center',
    label: 'Command Center',
    icon: CommandCenter.src,
    href: '/admin/command-center',
  },
  {
    id: 'brands',
    label: 'Brands',
    icon: Brand.src,
    children: [
      {
        id: 'applications',
        label: 'Applications',
        icon: Application.src,
        href: '/admin/brands/applications',
        badge: 8,
      },
      {
        id: 'all-brands',
        label: 'All Brands',
        icon: Brand.src,
        href: '/admin/brands/all-brands',
      },
    ],
  },
  {
    id: 'buyers',
    label: 'Buyers',
    icon: Buyers.src,
    href: '/admin/buyers',
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: Overview.src,
    children: [
      {
        id: 'all-orders',
        label: 'All Orders',
        icon: Overview.src,
        href: '/admin/orders/all-orders',
      },
      {
        id: 'subscriptions',
        label: 'Subscriptions',
        icon: Subscribe.src,
        href: '/admin/orders/subscriptions',
      },
    ],
  },
  {
    id: 'trust-safety',
    label: 'Trust & Safety',
    icon: Trustandsafety.src,
    children: [
      {
        id: 'disputes',
        label: 'Disputes',
        icon: Disputes.src,
        href: '/admin/trust-safety/disputes',
      },
      {
        id: 'refunds',
        label: 'Refunds',
        icon: reefund.src,
        href: '/admin/trust-safety/refunds',
      },
      {
        id: 'reviews',
        label: 'Reviews',
        icon: review.src,
        href: '/admin/trust-safety/reviews',
      },
      {
        id: 'qna',
        label: 'Q&A',
        icon: QandA.src,
        href: '/admin/trust-safety/qna',
      },
      {
        id: 'flags',
        label: 'Flags',
        icon: Flag.src,
        href: '/admin/trust-safety/flags',
      },
      {
        id: 'vet-approved',
        label: 'Vet-Approved',
        icon: vet.src,
        href: '/admin/trust-safety/vet-approved',
      },
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: Finance.src,
    children: [
      {
        id: 'overview',
        label: 'Overview',
        icon: Overview.src,
        href: '/admin/finance/overview',
      },
      {
        id: 'commission',
        label: 'Commission',
        icon: Commission.src,
        href: '/admin/finance/commission',
      },
      {
        id: 'payout',
        label: 'Payout',
        icon: Payout.src,
        href: '/admin/finance/payout',
      },
      {
        id: 'tax',
        label: 'Tax',
        icon: Tax.src,
        href: '/admin/finance/tax',
      },
      {
        id: 'reports',
        label: 'Reports',
        icon: Report.src,
        href: '/admin/finance/reports',
      },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing',
    icon: Marketing.src,
    children: [
      {
        id: 'deals',
        label: 'Deals',
        icon: Deal.src,
        href: '/admin/marketing/deals',
      },
      {
        id: 'sponsored',
        label: 'Sponsored',
        icon: sponcerd.src,
        href: '/admin/marketing/sponsored',
      },
      {
        id: 'promotions',
        label: 'Promotions',
        icon: Deal.src,
        href: '/admin/marketing/promotions',
      },
      {
        id: 'loyalty',
        label: 'Loyalty',
        icon: loyality.src,
        href: '/admin/marketing/loyalty',
      },
      {
        id: 'email',
        label: 'Email',
        icon: Subscribe.src,
        href: '/admin/marketing/email',
      },
    ],
  },
  {
    id: 'content',
    label: 'Content',
    icon: Content.src,
    children: [
      {
        id: 'home-page',
        label: 'Home Page',
        icon: Home.src,
        href: '/admin/content/home-page',
      },
      {
        id: 'blogs',
        label: 'Blogs',
        icon: Blog.src,
        href: '/admin/content/blogs',
      },
    ],
  },
  {
    id: 'configuration',
    label: 'Configuration',
    icon: Configuration.src,
    children: [
      {
        id: 'notifications',
        label: 'Notifications',
        icon: Notification.src,
        href: '/admin/configuration/notifications',
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: Configuration.src,
        href: '/admin/configuration/settings',
      },
      {
        id: 'zones',
        label: 'Zones',
        icon: Zones.src,
        href: '/admin/configuration/zones',
      },
      {
        id: 'flags-config',
        label: 'Flags',
        icon: Flag.src,
        href: '/admin/configuration/flags',
      },
      {
        id: 'api',
        label: 'API',
        icon: Api.src,
        href: '/admin/configuration/api',
      },
      {
        id: 'attribute-taxonomy',
        label: 'Attribute Taxonomy',
        icon: attributetaxonomy.src,
        href: '/admin/configuration/attribute-taxonomy',
      },
      {
        id: 'gift-card-designs',
        label: 'Gift Card Designs',
        icon: giftcarddesign.src,
        href: '/admin/configuration/gift-card-designs',
      },
      {
        id: 'issued-gift-cards',
        label: 'Issued Gift Cards',
        icon: issuedcarddesign.src,
        href: '/admin/configuration/issued-gift-cards',
      },
      {
        id: 'gift-card-settings',
        label: 'Gift Card Settings',
        icon: Configuration.src,
        href: '/admin/configuration/gift-card-settings',
      },
    ],
  },
  {
    id: 'support-center',
    label: 'Support Center',
    icon: SupportCenter.src,
    href: '/admin/support-center',
  },
  {
    id: 'admin-users',
    label: 'Admin Users',
    icon: adminUsers.src,
    href: '/admin/admin-users',
  },
]

// Default icon color: third
// Active and hover icon color: primary

const getIconClass = (isActive) =>
  isActive
    ? 'w-4 h-4 object-contain shrink-0 transition-all duration-150 opacity-100 [filter:invert(58%)_sepia(89%)_saturate(1869%)_hue-rotate(356deg)_brightness(100%)_contrast(96%)]'
    : 'w-4 h-4 object-contain shrink-0 transition-all duration-150 brightness-0 opacity-50 group-hover:opacity-100 group-hover:[filter:invert(58%)_sepia(89%)_saturate(1869%)_hue-rotate(356deg)_brightness(100%)_contrast(96%)]'

export default function RightSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  // Command Center is selected by default.
  const [selectedHref, setSelectedHref] = useState(
    '/admin/command-center'
  )

  // Controls visibility of all other navigation items.
  const [navVisible, setNavVisible] = useState(true)

  const [openGroups, setOpenGroups] = useState({})

  // Only one submenu group can stay open at a time.
  const handleToggleGroup = (groupId) => {
    if (collapsed) setCollapsed(false)

    setSelectedHref(null)
    setNavVisible(true)

    setOpenGroups((prev) =>
      prev[groupId] ? {} : { [groupId]: true }
    )
  }

  // Command Center shows/hides the remaining navigation.
  const handleToggleCommandCenter = () => {
    if (collapsed) setCollapsed(false)

    setNavVisible((prev) => {
      const nextVisible = !prev

      setSelectedHref(
        nextVisible ? '/admin/command-center' : null
      )

      return nextVisible
    })

    setOpenGroups({})
  }

  const handleNavigate = (href, parentGroupId = null) => {
    setSelectedHref(href)
    setNavVisible(true)

    // Close the previous group and keep only the selected parent open.
    setOpenGroups(
      parentGroupId ? { [parentGroupId]: true } : {}
    )

    setMobileOpen(false)
    setProfileOpen(false)

    router.push(href)
  }

  const isPathActive = (href) =>
    Boolean(href) &&
    (pathname === href || selectedHref === href)

  const sidebarContent = (
    <aside
      className={`h-dvh max-h-dvh overflow-hidden bg-white border-r border-gray-200 flex flex-col transition-all duration-200 select-none ${
        collapsed ? 'w-[76px]' : 'w-[260px]'
      }`}
    >
      {/* Top Header */}
      <div className="h-16 px-4 border-b border-gray-200 flex items-center justify-between shrink-0">
        {!collapsed && (
          <div className="flex items-center">
            <img
              src={logo.src}
              alt="PetHut"
              className="h-7 w-auto object-contain"
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            if (mobileOpen) {
              setMobileOpen(false)
            } else {
              setCollapsed((prev) => !prev)
            }
          }}
          aria-label="Toggle sidebar"
          className={`group p-1.5 rounded-lg hover:bg-orange-50/60 transition cursor-pointer ${
            collapsed ? 'mx-auto' : ''
          }`}
        >
          <img
            src={sidebartoggler.src}
            alt="Toggle sidebar"
            className="w-5 h-5 object-contain brightness-0 opacity-50 group-hover:opacity-100 group-hover:[filter:invert(58%)_sepia(89%)_saturate(1869%)_hue-rotate(356deg)_brightness(100%)_contrast(96%)] transition-all duration-150"
          />
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-3 pt-2 pb-5 flex flex-col gap-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NAV_ITEMS.map((item) => {
          const isCommandCenter =
            item.id === 'command-center'

          // Hide every other navigation item when Command Center is closed.
          if (!isCommandCenter && !navVisible) {
            return null
          }

          const hasChildren =
            isCommandCenter ||
            (Array.isArray(item.children) &&
              item.children.length > 0)

          const isOpen = isCommandCenter
            ? navVisible
            : Boolean(openGroups[item.id])

          const isChildActive =
            !isCommandCenter && hasChildren
              ? item.children.some((child) =>
                  isPathActive(child.href)
                )
              : false

          const isActive = isCommandCenter
            ? selectedHref === '/admin/command-center' &&
              navVisible
            : hasChildren
              ? isChildActive || isOpen
              : isPathActive(item.href)

          return (
            <div key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (isCommandCenter) {
                    handleToggleCommandCenter()
                  } else if (hasChildren) {
                    handleToggleGroup(item.id)
                  } else {
                    handleNavigate(item.href)
                  }
                }}
                className={`group relative w-full flex items-center justify-between px-3 py-2 [@media(max-height:720px)]:py-1 rounded-lg text-[13px] font-medium transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? 'text-primary bg-orange-50/80'
                    : 'text-third hover:text-primary hover:bg-orange-50/40'
                }`}
              >
                {isActive && !hasChildren && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[4px] rounded-r-full bg-primary" />
                )}

                <span className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={item.icon}
                    alt=""
                    className={getIconClass(isActive)}
                  />

                  {!collapsed && (
                    <span className="truncate">
                      {item.label}
                    </span>
                  )}
                </span>

                {!collapsed && hasChildren && (
                  <img
                    src={arrow.src}
                    alt=""
                    className={`w-3 h-3 object-contain shrink-0 transition-all duration-200 ${
                      isOpen ? 'rotate-90' : ''
                    } ${
                      isActive
                        ? 'opacity-100 [filter:invert(58%)_sepia(89%)_saturate(1869%)_hue-rotate(356deg)_brightness(100%)_contrast(96%)]'
                        : 'brightness-0 opacity-50 group-hover:opacity-100 group-hover:[filter:invert(58%)_sepia(89%)_saturate(1869%)_hue-rotate(356deg)_brightness(100%)_contrast(96%)]'
                    }`}
                  />
                )}
              </button>

              {/* Submenu */}
              {!collapsed &&
                !isCommandCenter &&
                hasChildren &&
                isOpen && (
                  <div className="mt-0.5 ml-5 pl-2 space-y-0.5">
                    {item.children.map((child) => {
                      const childActive = isPathActive(
                        child.href
                      )

                      return (
                        <button
                          key={child.id}
                          type="button"
                          onClick={() =>
                            handleNavigate(child.href, item.id)
                          }
                          className={`group relative w-full flex items-center justify-between px-3 py-1.5 [@media(max-height:720px)]:py-1 rounded-lg text-[12px] font-medium transition-colors cursor-pointer shrink-0 ${
                            childActive
                              ? 'text-primary bg-orange-50/80'
                              : 'text-third hover:text-primary hover:bg-orange-50/40'
                          }`}
                        >
                          {childActive && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-[4px] rounded-r-full bg-primary" />
                          )}

                          <span className="flex items-center gap-3 min-w-0">
                            <img
                              src={child.icon}
                              alt=""
                              className={getIconClass(childActive)}
                            />

                            <span className="truncate">
                              {child.label}
                            </span>
                          </span>

                          {typeof child.badge === 'number' && (
                            <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-red-500 text-white leading-none">
                              {child.badge}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
            </div>
          )
        })}
      </nav>

      {/* Bottom Profile Footer */}
      <div className="relative border-t border-gray-200 px-3 py-3 shrink-0">
        {/* Profile Dropdown */}
        {!collapsed && profileOpen && (
          <div className="absolute bottom-full left-2 right-2 mb-2 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg space-y-0.5">
            <button
              type="button"
              onClick={() =>
                handleNavigate('/admin/profile')
              }
              className="w-full text-left px-3 py-2 rounded-lg text-xs text-third hover:text-primary hover:bg-orange-50/50 cursor-pointer"
            >
              Profile Settings
            </button>

            <button
              type="button"
              onClick={() => {
                setProfileOpen(false)
                router.push('/admin/login')
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-xs text-third hover:text-primary hover:bg-orange-50/50 cursor-pointer"
            >
              Log out
            </button>
          </div>
        )}

        {/* Profile Button */}
        <button
          type="button"
          onClick={() =>
            setProfileOpen((prev) => !prev)
          }
          className="w-full flex items-center justify-between gap-3 px-2 py-1.5 rounded-xl hover:bg-orange-50/40 transition cursor-pointer"
        >
          <span className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
              <img
                src={adminUsers.src}
                alt="Super Admin"
                className="w-4 h-4 object-contain invert"
              />
            </span>

            {!collapsed && (
              <span className="text-left min-w-0">
                <span className="block text-[13px] font-semibold text-third truncate">
                  Super Admin
                </span>

                <span className="block text-[11px] text-third truncate">
                  admin@pet-hut.co.uk
                </span>
              </span>
            )}
          </span>

          {!collapsed && (
            <img
              src={arrow.src}
              alt=""
              className={`w-3 h-3 object-contain brightness-0 opacity-50 transition-transform ${
                profileOpen ? 'rotate-90' : '-rotate-90'
              }`}
            />
          )}
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen flex bg-white">
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-3 left-3 z-40">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
          className="p-2 rounded-xl bg-white border border-gray-200 text-third hover:text-primary cursor-pointer"
        >
          <img
            src={sidebartoggler.src}
            alt="Menu"
            className="w-5 h-5 object-contain"
          />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />

          <div className="relative z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </div>
  )
}
