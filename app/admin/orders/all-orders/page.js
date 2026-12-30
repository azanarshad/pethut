'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  Flag,
  Gift,
  Link2,
  Mail,
  Percent,
  Phone,
  RotateCcw,
  Search,
  ShieldAlert,
  User,
  X,
  XCircle,
} from 'lucide-react'
import AdminNavbar from '../../components/AdminNavbar'

const SCROLLBAR_HIDE_CLASS =
  'overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'

const INITIAL_ORDERS = [
  {
    id: 'ORD-7820',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-24 09:45',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@protonmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Bronze',
      ordersCount: 31,
      initials: 'EC',
    },
    brand: {
      name: 'Paws & Claws Co.',
      email: 'ops@pawsandclaws.co.uk',
      category: 'Dog Food',
      zone: 'UK Mainland',
    },
    total: 48.99,
    commission: 4.99,
    paymentStatus: 'Refund in process',
    fulfilmentStatus: 'Awaiting Pickup',
    isToday: true,
    flagged: true,
    hasRefund: true,
    hasDispute: false,
    payment: {
      method: 'PayPal',
      reference: 'PP-8X2K3L4M7N',
      status: 'Paid',
      shipping: 'Standard (3-5 days)',
    },
    items: [
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
    ],
    notes: [
      {
        id: 'N-1',
        author: 'Admin Sarah K.',
        date: '2024-04-24 10:12',
        visibility: 'Admin only',
        text: 'Flagged for manual review — disposable email + IP mismatch. Holding fulfilment.',
      },
    ],
  },
  {
    id: 'ORD-7821',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-24 09:45',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@gmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Bronze',
      ordersCount: 31,
      initials: 'EC',
    },
    brand: {
      name: 'FurFresh Foods',
      email: 'ops@furfresh.co.uk',
      category: 'Cat Food',
      zone: 'Scotland',
    },
    total: 48.99,
    commission: 4.99,
    paymentStatus: 'Cancelled',
    fulfilmentStatus: 'Not shipped',
    isToday: true,
    flagged: false,
    hasRefund: false,
    hasDispute: false,
    payment: {
      method: 'Visa ending 4242',
      reference: 'TX-99104A',
      status: 'Refunded',
      shipping: 'Express Next Day',
    },
    items: [
      { sku: 'FCF-102', product: 'Grain-Free Salmon Pouches 12x85g', qty: 2, unit: 24.49, total: 48.99 },
    ],
    notes: [],
  },
  {
    id: 'ORD-7822',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-23 16:20',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@gmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Gold',
      ordersCount: 48,
      initials: 'EC',
    },
    brand: {
      name: 'Paws Naturals',
      email: 'hello@pawsnaturals.co.uk',
      category: 'Dog Treats',
      zone: 'UK Mainland',
    },
    total: 48.99,
    commission: 4.99,
    paymentStatus: 'Paid',
    fulfilmentStatus: 'Delivered',
    isToday: false,
    flagged: false,
    hasRefund: false,
    hasDispute: false,
    payment: {
      method: 'Mastercard ending 7734',
      reference: 'MC-55219B',
      status: 'Paid',
      shipping: 'Standard (3-5 days)',
    },
    items: [
      { sku: 'PNT-019', product: 'Organic Dental Chews Pack', qty: 3, unit: 16.33, total: 48.99 },
    ],
    notes: [],
  },
  {
    id: 'ORD-7823',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-23 14:05',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@gmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Silver',
      ordersCount: 24,
      initials: 'EC',
    },
    brand: {
      name: 'Nature Pet UK',
      email: 'support@naturepet.co.uk',
      category: 'Vet Supplies',
      zone: 'Northern Ireland',
    },
    total: 648.0,
    commission: 97.2,
    paymentStatus: 'Disputed',
    fulfilmentStatus: 'Delivered',
    isToday: false,
    flagged: true,
    hasRefund: false,
    hasDispute: true,
    payment: {
      method: 'PayPal',
      reference: 'PP-8X2K3L4M7N',
      status: 'Disputed',
      shipping: 'Tracked Courier',
    },
    items: [
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
      { sku: 'TWT-001', product: 'Premium Dog Training Treats 200g', qty: 6, unit: 12.99, total: 77.94 },
    ],
    notes: [
      {
        id: 'N-2',
        author: 'Admin Sarah K.',
        date: '2024-04-24 10:12',
        visibility: 'Admin only',
        text: 'Flagged for manual review — disposable email + IP mismatch. Holding fulfilment.',
      },
    ],
  },
  {
    id: 'ORD-7824',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-23 11:30',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@gmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Bronze',
      ordersCount: 19,
      initials: 'EC',
    },
    brand: {
      name: 'TailWag Treats',
      email: 'orders@tailwag.co.uk',
      category: 'Dog Accessories',
      zone: 'Channel Islands',
    },
    total: 48.99,
    commission: 4.99,
    paymentStatus: 'Paid',
    fulfilmentStatus: 'Cancelled',
    isToday: false,
    flagged: false,
    hasRefund: false,
    hasDispute: false,
    payment: {
      method: 'Visa ending 4242',
      reference: 'TX-44019C',
      status: 'Paid',
      shipping: 'Standard (3-5 days)',
    },
    items: [
      { sku: 'TWT-044', product: 'Reflective Nylon Harness M', qty: 1, unit: 48.99, total: 48.99 },
    ],
    notes: [],
  },
  {
    id: 'ORD-7825',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-23 10:10',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@gmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Silver',
      ordersCount: 31,
      initials: 'EC',
    },
    brand: {
      name: 'Vet Choice Direct',
      email: 'care@vetchoice.co.uk',
      category: 'Cat Accessories',
      zone: 'UK Mainland',
    },
    total: 48.99,
    commission: 4.99,
    paymentStatus: 'Paid',
    fulfilmentStatus: 'In Transit',
    isToday: false,
    flagged: false,
    hasRefund: false,
    hasDispute: false,
    payment: {
      method: 'PayPal',
      reference: 'PP-30918D',
      status: 'Paid',
      shipping: 'Tracked 48h',
    },
    items: [
      { sku: 'VCD-088', product: 'Ceramic Elevated Cat Bowl', qty: 2, unit: 24.49, total: 48.99 },
    ],
    notes: [],
  },
  {
    id: 'ORD-7826',
    displayId: '#ORD-7820',
    date: '2024-04-23',
    timestamp: '2024-04-23 09:00',
    buyer: {
      name: 'Emma Clarke',
      email: 'emmaclarke@gmail.com',
      phone: '+44 7301 789006',
      address: '14 Princes Street, Edinburgh, EH2 2AN',
      tier: 'Gold',
      ordersCount: 41,
      initials: 'EC',
    },
    brand: {
      name: 'FurFresh Foods',
      email: 'ops@furfresh.co.uk',
      category: 'Cat Food',
      zone: 'Scotland',
    },
    total: 48.99,
    commission: 4.99,
    paymentStatus: 'Paid',
    fulfilmentStatus: 'Delivered',
    isToday: false,
    flagged: true,
    hasRefund: false,
    hasDispute: true,
    payment: {
      method: 'Visa ending 4242',
      reference: 'TX-12904E',
      status: 'Paid',
      shipping: 'Standard (3-5 days)',
    },
    items: [
      { sku: 'FCF-200', product: 'Indoor Chicken Dry Food 2kg', qty: 1, unit: 48.99, total: 48.99 },
    ],
    notes: [],
  },
]

const BRAND_OPTIONS = [
  'All Brands',
  'Paws Naturals',
  'Nature Pet UK',
  'FurFresh Foods',
  'TailWag Treats',
  'Vet Choice Direct',
  'Paws & Claws Co.',
]

const CATEGORY_OPTIONS = [
  'All Categories',
  'Dog Food',
  'Cat Food',
  'Dog Treats',
  'Vet Supplies',
  'Dog Accessories',
  'Cat Accessories',
]

const ZONE_OPTIONS = [
  'All Zones',
  'UK Mainland',
  'Scotland',
  'Northern Ireland',
  'Channel Islands',
]

const VALUE_OPTIONS = [
  'All Values',
  'Under £50',
  '£50 to £200',
  '£200 - £500',
  'Over £500',
]

const PAYMENT_BADGE = {
  Paid: 'bg-emerald-50 text-emerald-600',
  'Refund in process': 'bg-amber-50 text-amber-600',
  Cancelled: 'bg-gray-100 text-gray-600',
  Disputed: 'bg-red-50 text-red-500',
  Refunded: 'bg-slate-100 text-slate-600',
}

const FULFILMENT_BADGE = {
  Delivered: 'bg-emerald-50 text-emerald-600',
  'Awaiting Pickup': 'bg-amber-50 text-amber-600',
  'Not shipped': 'bg-red-50 text-red-500',
  Cancelled: 'bg-gray-100 text-gray-600',
  'In Transit': 'bg-blue-50 text-blue-600',
}

const CANCELLATION_REASONS = [
  'Fraud Suspected',
  'Out of Stock',
  'Buyer Requested',
  'Address Undeliverable',
  'Duplicate Order',
]

const NOTE_VISIBILITY_OPTIONS = [
  'Admin only',
  'Visible to brand',
  'Visible to buyer',
  'Visible to everyone',
]

export default function AllOrdersPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS)
  const [activeTab, setActiveTab] = useState('All')

  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [brandFilter, setBrandFilter] = useState('All Brands')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [zoneFilter, setZoneFilter] = useState('All Zones')
  const [valueFilter, setValueFilter] = useState('All Values')
  const [hasRefundOnly, setHasRefundOnly] = useState(false)
  const [hasDisputeOnly, setHasDisputeOnly] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null) // 'brand' | 'category' | 'zone' | 'value' | null

  // Selection & pagination
  const [selectedIds, setSelectedIds] = useState([])
  const [pageIndex, setPageIndex] = useState(1)
  const PER_PAGE = 7

  // Detail / Intervention view state
  const [activeOrderId, setActiveOrderId] = useState(null)
  const [detailTab, setDetailTab] = useState('overview') // 'overview' | 'override'

  // Admin Notes state
  const [noteText, setNoteText] = useState('')
  const [noteVisibility, setNoteVisibility] = useState('Admin only')
  const [visibilityMenuOpen, setVisibilityMenuOpen] = useState(false)

  // Admin Override inputs
  const [refundAmount, setRefundAmount] = useState('648')
  const [refundSource, setRefundSource] = useState('Brand') // 'Brand' | 'Platform' | 'Split (50/50)'
  const [cancelReason, setCancelReason] = useState('Fraud Suspected')
  const [notifyBuyer, setNotifyBuyer] = useState(true)
  const [notifyBrand, setNotifyBrand] = useState(true)
  const [creditAmount, setCreditAmount] = useState('')
  const [creditReason, setCreditReason] = useState('')

  // Confirmation modal state: null | 'refund' | 'credit' | 'cancel'
  const [confirmModal, setConfirmModal] = useState(null)

  // Banner notifications (stacked like screenshots)
  const [banners, setBanners] = useState([])

  const filterRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  const pushBanner = (message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setBanners((prev) => [...prev, { id, message, tone }])
    setTimeout(() => {
      setBanners((prev) => prev.filter((b) => b.id !== id))
    }, 4500)
  }

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === activeOrderId) || null,
    [orders, activeOrderId]
  )

  const openOrderIntervention = (order) => {
    setActiveOrderId(order.id)
    setDetailTab('overview')
    setRefundAmount(String(order.total))
    setRefundSource('Brand')
    setCancelReason('Fraud Suspected')
    setCreditAmount('')
    setCreditReason('')
    setConfirmModal(null)
  }

  const tabCounts = useMemo(() => {
    return {
      All: orders.length,
      Today: orders.filter((o) => o.isToday).length,
      Unfilled: orders.filter((o) => o.fulfilmentStatus === 'Not shipped').length,
      'Refund in Progress': orders.filter((o) => o.paymentStatus === 'Refund in process').length,
      'High Value (>£500)': orders.filter((o) => o.total > 500).length,
      Flagged: orders.filter((o) => o.flagged).length,
      Cancelled: orders.filter(
        (o) => o.paymentStatus === 'Cancelled' || o.fulfilmentStatus === 'Cancelled'
      ).length,
    }
  }, [orders])

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (activeTab === 'Today' && !o.isToday) return false
      if (activeTab === 'Unfilled' && o.fulfilmentStatus !== 'Not shipped') return false
      if (activeTab === 'Refund in Progress' && o.paymentStatus !== 'Refund in process')
        return false
      if (activeTab === 'High Value (>£500)' && o.total <= 500) return false
      if (activeTab === 'Flagged' && !o.flagged) return false
      if (
        activeTab === 'Cancelled' &&
        o.paymentStatus !== 'Cancelled' &&
        o.fulfilmentStatus !== 'Cancelled'
      )
        return false

      if (brandFilter !== 'All Brands' && o.brand.name !== brandFilter) return false
      if (categoryFilter !== 'All Categories' && o.brand.category !== categoryFilter) return false
      if (zoneFilter !== 'All Zones' && o.brand.zone !== zoneFilter) return false

      if (valueFilter === 'Under £50' && o.total >= 50) return false
      if (valueFilter === '£50 to £200' && (o.total < 50 || o.total > 200)) return false
      if (valueFilter === '£200 - £500' && (o.total < 200 || o.total > 500)) return false
      if (valueFilter === 'Over £500' && o.total <= 500) return false

      if (hasRefundOnly && !o.hasRefund) return false
      if (hasDisputeOnly && !o.hasDispute) return false

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase()
        const matches =
          o.id.toLowerCase().includes(q) ||
          o.displayId.toLowerCase().includes(q) ||
          o.buyer.name.toLowerCase().includes(q) ||
          o.buyer.email.toLowerCase().includes(q) ||
          o.brand.name.toLowerCase().includes(q)
        if (!matches) return false
      }
      return true
    })
  }, [
    orders,
    activeTab,
    brandFilter,
    categoryFilter,
    zoneFilter,
    valueFilter,
    hasRefundOnly,
    hasDisputeOnly,
    searchQuery,
  ])

  const totalRevenue = useMemo(
    () => filteredOrders.reduce((sum, o) => sum + o.total, 0),
    [filteredOrders]
  )
  const totalCommission = useMemo(
    () => filteredOrders.reduce((sum, o) => sum + o.commission, 0),
    [filteredOrders]
  )
  const flaggedOrDisputedCount = useMemo(
    () => filteredOrders.filter((o) => o.flagged || o.hasDispute).length,
    [filteredOrders]
  )

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PER_PAGE))
  const visibleOrders = useMemo(() => {
    const start = (pageIndex - 1) * PER_PAGE
    return filteredOrders.slice(start, start + PER_PAGE)
  }, [filteredOrders, pageIndex])

  const allVisibleSelected =
    visibleOrders.length > 0 && visibleOrders.every((o) => selectedIds.includes(o.id))

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleOrders.some((o) => o.id === id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleOrders.map((o) => o.id)])))
    }
  }

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const clearFilters = () => {
    setActiveTab('All')
    setSearchQuery('')
    setBrandFilter('All Brands')
    setCategoryFilter('All Categories')
    setZoneFilter('All Zones')
    setValueFilter('All Values')
    setHasRefundOnly(false)
    setHasDisputeOnly(false)
    setPageIndex(1)
  }

  const handleExportCsv = () => {
    const headers = [
      'Order ID',
      'Date',
      'Buyer',
      'Email',
      'Brand',
      'Total',
      'Commission',
      'Payment',
      'Fulfilment',
    ]
    const rows = filteredOrders.map((o) => [
      o.id,
      o.date,
      `"${o.buyer.name}"`,
      o.buyer.email,
      `"${o.brand.name}"`,
      o.total.toFixed(2),
      o.commission.toFixed(2),
      `"${o.paymentStatus}"`,
      `"${o.fulfilmentStatus}"`,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'all-orders.csv'
    link.click()
    URL.revokeObjectURL(url)
    pushBanner(`Exported ${filteredOrders.length} orders to CSV.`)
  }

  const handleAddNote = () => {
    if (!activeOrder || !noteText.trim()) return
    const nextNote = {
      id: `N-${Date.now()}`,
      author: 'Super Admin',
      date: '2026-12-30 18:20',
      visibility: noteVisibility,
      text: noteText.trim(),
    }
    setOrders((prev) =>
      prev.map((o) =>
        o.id === activeOrder.id ? { ...o, notes: [nextNote, ...(o.notes || [])] } : o
      )
    )
    setNoteText('')
    pushBanner(`Note added (${noteVisibility}).`)
  }

  const executeConfirmAction = () => {
    if (!activeOrder) return
    if (confirmModal === 'refund') {
      const amt = Number(refundAmount) || activeOrder.total
      setOrders((prev) =>
        prev.map((o) =>
          o.id === activeOrder.id
            ? { ...o, paymentStatus: 'Refunded', hasRefund: true }
            : o
        )
      )
      pushBanner(`Force refund of £${amt.toFixed(2)} (${refundSource}) processed for ${activeOrder.id}.`)
    } else if (confirmModal === 'credit') {
      const amt = Number(creditAmount) || 0
      pushBanner(
        `Issued £${amt.toFixed(2)} platform credit to ${activeOrder.buyer.name}${
          creditReason.trim() ? ` — ${creditReason.trim()}` : ''
        }.`
      )
      setCreditAmount('')
      setCreditReason('')
    } else if (confirmModal === 'cancel') {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === activeOrder.id
            ? { ...o, paymentStatus: 'Cancelled', fulfilmentStatus: 'Cancelled' }
            : o
        )
      )
      pushBanner(`Order ${activeOrder.id} cancelled (${cancelReason}).`)
    }
    setConfirmModal(null)
  }

  const itemsTotal = useMemo(() => {
    if (!activeOrder?.items?.length) return 0
    return activeOrder.items.reduce((sum, item) => sum + item.total, 0)
  }, [activeOrder])

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900">
      <AdminNavbar />

      {/* Stacked Action Banners */}
      {banners.length > 0 && (
        <div className="mx-3 sm:mx-6 mt-3 space-y-2">
          {banners.map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs font-medium text-emerald-700"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{b.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setBanners((prev) => prev.filter((item) => item.id !== b.id))}
                className="text-emerald-600 hover:text-emerald-900 cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {activeOrder ? (
        /* ORDER INTERVENTION DETAIL VIEW */
        <main className="px-3 sm:px-6 py-5 space-y-5 max-w-[1440px] mx-auto">
          {/* Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Order Intervention — {activeOrder.id}
              </h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                Review and manage flagged orders quickly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  pushBanner(`Opening buyer profile for ${activeOrder.buyer.name}.`)
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-orange-400 transition cursor-pointer"
              >
                <User className="w-3.5 h-3.5 text-gray-500" />
                <span>View Buyer</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveOrderId(null)
                  setConfirmModal(null)
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Orders</span>
              </button>
            </div>
          </div>

          {/* Highlighted Order Summary Strip */}
          <div className="rounded-2xl border border-red-200 bg-red-50/40 px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-gray-900">{activeOrder.id}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100/80 text-amber-700 text-[11px] font-medium">
                  {activeOrder.fulfilmentStatus}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100/80 text-emerald-700 text-[11px] font-medium">
                  {activeOrder.payment.status}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                {activeOrder.timestamp} · {activeOrder.buyer.name} · {activeOrder.brand.name}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-lg sm:text-xl font-bold text-gray-900">
                £{activeOrder.total.toFixed(2)}
              </p>
              <p className="text-[11px] text-gray-400">
                Commission: £{activeOrder.commission.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Detail Tabs (Scrollable, Scrollbar Hidden) */}
          <div className={`flex items-center gap-6 border-b border-gray-200 ${SCROLLBAR_HIDE_CLASS}`}>
            <button
              type="button"
              onClick={() => setDetailTab('overview')}
              className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap inline-flex items-center gap-2 transition cursor-pointer ${
                detailTab === 'overview'
                  ? 'text-[#ff7a00]'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Order Overview</span>
              {detailTab === 'overview' && (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7a00] rounded-full" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDetailTab('override')}
              className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap inline-flex items-center gap-2 transition cursor-pointer ${
                detailTab === 'override'
                  ? 'text-[#ff7a00]'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin Override</span>
              {detailTab === 'override' && (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7a00] rounded-full" />
              )}
            </button>
          </div>

          {detailTab === 'overview' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Column: Order Items */}
              <div className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100">
                  <h2 className="text-sm font-bold text-gray-900">
                    Order Item ({activeOrder.items.length} lines)
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">SKU</th>
                        <th className="py-3 px-4">Product</th>
                        <th className="py-3 px-4 text-center">QTY</th>
                        <th className="py-3 px-4 text-right">Unit</th>
                        <th className="py-3 px-5 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {activeOrder.items.map((item, idx) => (
                        <tr key={`${item.sku}-${idx}`}>
                          <td className="py-3.5 px-5 text-gray-500">{item.sku}</td>
                          <td className="py-3.5 px-4 text-gray-700">{item.product}</td>
                          <td className="py-3.5 px-4 text-center text-gray-600">{item.qty}</td>
                          <td className="py-3.5 px-4 text-right text-gray-600">
                            £{item.unit.toFixed(2)}
                          </td>
                          <td className="py-3.5 px-5 text-right font-semibold text-gray-900">
                            £{item.total.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-end gap-10 text-xs">
                  <span className="text-gray-500 font-medium">Order Total</span>
                  <span className="text-sm font-bold text-gray-900">
                    £{itemsTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Right Column: Buyer, Brand, Payment, Admin Notes */}
              <div className="lg:col-span-4 space-y-4">
                {/* Buyer Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-2 text-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    BUYER
                  </p>
                  <p className="text-sm font-bold text-gray-900">{activeOrder.buyer.name}</p>
                  <p className="text-gray-500">{activeOrder.buyer.email}</p>
                  <p className="text-gray-500">{activeOrder.buyer.phone}</p>
                  <p className="text-gray-500">{activeOrder.buyer.address}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2 py-0.5 rounded bg-orange-50 text-[#ff7a00] text-[10px] font-semibold">
                      {activeOrder.buyer.tier}
                    </span>
                    <span className="text-[11px] text-gray-400">
                      {activeOrder.buyer.ordersCount} orders
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      pushBanner(`Viewing full profile for ${activeOrder.buyer.name}.`)
                    }
                    className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#ff7a00] hover:underline cursor-pointer"
                  >
                    <span>View full buyer profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                {/* Brand Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-1.5 text-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    BRAND
                  </p>
                  <p className="text-sm font-bold text-gray-900">{activeOrder.brand.name}</p>
                  <p className="text-gray-500">{activeOrder.brand.email}</p>
                  <button
                    type="button"
                    onClick={() =>
                      pushBanner(`Viewing brand profile for ${activeOrder.brand.name}.`)
                    }
                    className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#ff7a00] hover:underline cursor-pointer"
                  >
                    <span>View brand profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                {/* Payment Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-2.5 text-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    PAYMENT
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Method</span>
                    <span className="font-semibold text-gray-900">
                      {activeOrder.payment.method}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Reference</span>
                    <span className="text-gray-600">{activeOrder.payment.reference}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Status</span>
                    <span className="font-semibold text-emerald-600">
                      {activeOrder.payment.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span className="font-semibold text-gray-900">
                      {activeOrder.payment.shipping}
                    </span>
                  </div>
                </div>

                {/* Admin Notes Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3.5 text-xs">
                  <h3 className="text-sm font-bold text-gray-900">Admin Notes</h3>

                  {(activeOrder.notes || []).map((note) => (
                    <div
                      key={note.id}
                      className="rounded-xl bg-gray-50 border border-gray-200 p-3 space-y-1"
                    >
                      <p className="text-[10px] text-gray-400">
                        {note.author} · {note.date} · {note.visibility}
                      </p>
                      <p className="text-gray-800 leading-relaxed">{note.text}</p>
                    </div>
                  ))}

                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add a note"
                    className="w-full rounded-xl border border-gray-200 p-3 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#ff7a00] resize-none"
                  />

                  <div className="flex items-center gap-2.5">
                    <div className="relative flex-1">
                      <button
                        type="button"
                        onClick={() => setVisibilityMenuOpen((p) => !p)}
                        className="w-full h-10 px-3.5 rounded-xl border border-gray-200 bg-white flex items-center justify-between text-xs text-gray-700 cursor-pointer"
                      >
                        <span>{noteVisibility}</span>
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      </button>

                      {visibilityMenuOpen && (
                        <div className="absolute left-0 bottom-11 w-full rounded-xl bg-blue-600 text-white shadow-lg py-1 z-30">
                          {NOTE_VISIBILITY_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setNoteVisibility(opt)
                                setVisibilityMenuOpen(false)
                              }}
                              className="w-full text-left px-3.5 py-2 text-xs hover:bg-blue-700 cursor-pointer"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleAddNote}
                      className="h-10 px-5 rounded-xl bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer shrink-0"
                    >
                      Add Note
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ADMIN OVERRIDE TAB */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
              {/* Force Refund */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Force Refund</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Bypass brand — issue refund directly from platform
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-gray-700">
                    Refund Amount (£)
                  </label>
                  <input
                    type="number"
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                  />
                  <p className="text-[11px] text-gray-400">
                    Order total: £{activeOrder.total.toFixed(2)}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-gray-700">Refund Source</p>
                  <div className="flex flex-wrap items-center gap-5 text-xs text-gray-700">
                    {['Brand', 'Platform', 'Split (50/50)'].map((src) => (
                      <label key={src} className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="refundSource"
                          checked={refundSource === src}
                          onChange={() => setRefundSource(src)}
                          className="accent-[#ff7a00] cursor-pointer"
                        />
                        <span>{src}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmModal('refund')}
                  className="w-full h-11 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Force Refund</span>
                </button>
              </div>

              {/* Cancel Order */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Cancel Order</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Cancel this order and notify all parties
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-gray-700">
                    Cancellation Reason
                  </label>
                  <select
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                  >
                    {CANCELLATION_REASONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2.5 pt-1 text-xs text-gray-700">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyBuyer}
                      onChange={(e) => setNotifyBuyer(e.target.checked)}
                      className="accent-[#ff7a00] rounded cursor-pointer"
                    />
                    <span>Notify buyer by email</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyBrand}
                      onChange={(e) => setNotifyBrand(e.target.checked)}
                      className="accent-[#ff7a00] rounded cursor-pointer"
                    />
                    <span>Notify brand by email</span>
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmModal('cancel')}
                  className="w-full h-11 rounded-xl border border-red-200 bg-red-50/40 text-red-500 text-xs font-semibold hover:bg-red-50 transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Cancel Order</span>
                </button>
              </div>

              {/* Issue Platform Credit */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Issue Platform Credit</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Award store credit to the buyer
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-gray-700">
                    Credit Amount (£)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={creditAmount}
                    onChange={(e) => setCreditAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-gray-700">Reason</label>
                  <input
                    type="text"
                    value={creditReason}
                    onChange={(e) => setCreditReason(e.target.value)}
                    placeholder="e.g. Goodwill gesture for delayed order"
                    className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmModal('credit')}
                  className="w-full h-11 rounded-xl bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Gift className="w-4 h-4" />
                  <span>Issue Credit</span>
                </button>
              </div>

              {/* Other Admin Actions */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
                <div className="mb-1">
                  <h2 className="text-sm font-bold text-gray-900">Other Admin Actions</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Manage additional admin tasks and controls
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => pushBanner('Reverse Chargeback initiated')}
                  className="w-full h-10 px-4 rounded-xl border border-blue-200 bg-blue-50/50 text-blue-600 text-xs font-medium hover:bg-blue-50 transition flex items-center gap-2.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>Reverse Chargeback</span>
                </button>

                <button
                  type="button"
                  onClick={() => pushBanner('Escalate to Finance Team initiated')}
                  className="w-full h-10 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 text-xs font-medium hover:bg-gray-100 transition flex items-center gap-2.5 cursor-pointer"
                >
                  <Building2 className="w-4 h-4 shrink-0 text-gray-500" />
                  <span>Escalate to Finance Team</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOrders((prev) =>
                      prev.map((o) =>
                        o.id === activeOrder.id ? { ...o, flagged: true } : o
                      )
                    )
                    pushBanner('Flag Order to Fraud initiated')
                  }}
                  className="w-full h-10 px-4 rounded-xl border border-red-200 bg-red-50/50 text-red-500 text-xs font-medium hover:bg-red-50 transition flex items-center gap-2.5 cursor-pointer"
                >
                  <Flag className="w-4 h-4 shrink-0" />
                  <span>Flag Order to Fraud</span>
                </button>

                <button
                  type="button"
                  onClick={() => pushBanner('Contact Brand initiated')}
                  className="w-full h-10 px-4 rounded-xl border border-emerald-200 bg-emerald-50/50 text-emerald-600 text-xs font-medium hover:bg-emerald-50 transition flex items-center gap-2.5 cursor-pointer"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>Contact Brand</span>
                </button>

                <button
                  type="button"
                  onClick={() => pushBanner('Contact Buyer initiated')}
                  className="w-full h-10 px-4 rounded-xl border border-emerald-200 bg-emerald-50/50 text-emerald-600 text-xs font-medium hover:bg-emerald-50 transition flex items-center gap-2.5 cursor-pointer"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Contact Buyer</span>
                </button>
              </div>
            </div>
          )}

          {/* Confirmation Modals */}
          {confirmModal && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4">
              <div className="w-full max-w-md rounded-2xl bg-white border border-gray-200 shadow-xl p-6 space-y-5">
                {confirmModal === 'refund' && (
                  <>
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">Confirm Force Refund</h3>
                        <p className="text-xs text-gray-400 mt-0.5">
                          This action is logged and irreversible
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-red-50/70 border border-red-100 p-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Order</span>
                        <span className="font-semibold text-gray-900">{activeOrder.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Amount</span>
                        <span className="font-semibold text-red-600">
                          £{Number(refundAmount || activeOrder.total).toFixed(0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Source</span>
                        <span className="font-semibold text-gray-900">{refundSource}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setConfirmModal(null)}
                        className="h-10 rounded-xl border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={executeConfirmAction}
                        className="h-10 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer"
                      >
                        Confirm Refund
                      </button>
                    </div>
                  </>
                )}

                {confirmModal === 'credit' && (
                  <>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-gray-900">Confirm Platform Credit</h3>
                      <p className="text-xs text-gray-500">
                        Issue £{creditAmount || ''} platform credit to {activeOrder.buyer.name}.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setConfirmModal(null)}
                        className="h-10 rounded-xl border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={executeConfirmAction}
                        className="h-10 rounded-xl bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] cursor-pointer"
                      >
                        Issue Credit
                      </button>
                    </div>
                  </>
                )}

                {confirmModal === 'cancel' && (
                  <>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-gray-900">Confirm Order Cancellation</h3>
                      <p className="text-xs text-gray-500">
                        This will cancel order {activeOrder.id} and notify all parties. This action
                        is logged.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setConfirmModal(null)}
                        className="h-10 rounded-xl border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={executeConfirmAction}
                        className="h-10 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer"
                      >
                        Cancel Order
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </main>
      ) : (
        /* ALL ORDERS LIST VIEW */
        <main className="px-3 sm:px-6 py-5 space-y-5 max-w-[1440px] mx-auto">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">All Orders</h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                {orders.length} total orders in your catalogue
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-orange-400 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-gray-600" />
              <span>Export CSV</span>
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff7a00] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 leading-tight">
                  {filteredOrders.length}
                </p>
                <p className="text-xs text-gray-400">Total Orders</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Coins className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 leading-tight">
                  £{totalRevenue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-gray-400">Revenue (Filtered)</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff7a00] flex items-center justify-center shrink-0">
                <Percent className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 leading-tight">
                  £{totalCommission.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-gray-400">Commission (Filtered)</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 leading-tight">
                  {flaggedOrDisputedCount}
                </p>
                <p className="text-xs text-gray-400">Flagged / Disputed</p>
              </div>
            </div>
          </div>

          {/* Filter Tabs (Scrollable, Scrollbar Hidden) */}
          <div className={`flex items-center gap-6 border-b border-gray-200 ${SCROLLBAR_HIDE_CLASS}`}>
            {Object.entries(tabCounts).map(([label, count]) => {
              const isActive = activeTab === label
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setActiveTab(label)
                    setPageIndex(1)
                  }}
                  className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap inline-flex items-center gap-1.5 transition cursor-pointer ${
                    isActive ? 'text-[#ff7a00]' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      isActive
                        ? 'bg-orange-50 text-[#ff7a00]'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {count}
                  </span>
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7a00] rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Search & Dropdown Filters */}
          <div ref={filterRef} className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-[230px]">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPageIndex(1)
                }}
                placeholder="Search order ID, buyer, brand.."
                className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-white border border-gray-200 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#ff7a00]"
              />
            </div>

            {/* Brands Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'brand' ? null : 'brand'))}
                className={`h-10 min-w-[130px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  openDropdown === 'brand'
                    ? 'border-[#ff7a00] text-gray-900'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                <span>{brandFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              {openDropdown === 'brand' && (
                <div className="absolute left-0 mt-1.5 w-48 rounded-xl bg-white border border-gray-200 shadow-lg overflow-hidden z-30">
                  {BRAND_OPTIONS.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setBrandFilter(opt)
                        setOpenDropdown(null)
                        setPageIndex(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                        idx === 0
                          ? 'bg-blue-600 text-white font-medium'
                          : brandFilter === opt
                          ? 'bg-orange-50 text-[#ff7a00] font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'category' ? null : 'category'))}
                className={`h-10 min-w-[140px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  openDropdown === 'category'
                    ? 'border-[#ff7a00] text-gray-900'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                <span>{categoryFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              {openDropdown === 'category' && (
                <div className="absolute left-0 mt-1.5 w-48 rounded-xl bg-white border border-gray-200 shadow-lg overflow-hidden z-30">
                  {CATEGORY_OPTIONS.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setCategoryFilter(opt)
                        setOpenDropdown(null)
                        setPageIndex(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                        idx === 0
                          ? 'bg-blue-600 text-white font-medium'
                          : categoryFilter === opt
                          ? 'bg-orange-50 text-[#ff7a00] font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Zones Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'zone' ? null : 'zone'))}
                className={`h-10 min-w-[125px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  openDropdown === 'zone'
                    ? 'border-[#ff7a00] text-gray-900'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                <span>{zoneFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              {openDropdown === 'zone' && (
                <div className="absolute left-0 mt-1.5 w-44 rounded-xl bg-white border border-gray-200 shadow-lg overflow-hidden z-30">
                  {ZONE_OPTIONS.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setZoneFilter(opt)
                        setOpenDropdown(null)
                        setPageIndex(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                        idx === 0
                          ? 'bg-blue-600 text-white font-medium'
                          : zoneFilter === opt
                          ? 'bg-orange-50 text-[#ff7a00] font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Values Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'value' ? null : 'value'))}
                className={`h-10 min-w-[125px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  openDropdown === 'value'
                    ? 'border-[#ff7a00] text-gray-900'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                <span>{valueFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>
              {openDropdown === 'value' && (
                <div className="absolute left-0 mt-1.5 w-44 rounded-xl bg-white border border-gray-200 shadow-lg overflow-hidden z-30">
                  {VALUE_OPTIONS.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setValueFilter(opt)
                        setOpenDropdown(null)
                        setPageIndex(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                        idx === 0
                          ? 'bg-blue-600 text-white font-medium'
                          : valueFilter === opt
                          ? 'bg-orange-50 text-[#ff7a00] font-medium'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <label className="inline-flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hasRefundOnly}
                onChange={(e) => {
                  setHasRefundOnly(e.target.checked)
                  setPageIndex(1)
                }}
                className="accent-[#ff7a00] rounded cursor-pointer"
              />
              <span>Has refund</span>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hasDisputeOnly}
                onChange={(e) => {
                  setHasDisputeOnly(e.target.checked)
                  setPageIndex(1)
                }}
                className="accent-[#ff7a00] rounded cursor-pointer"
              />
              <span>Has dispute</span>
            </label>

            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              Clear
            </button>
          </div>

          {/* Orders Table */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-[11px] font-medium text-gray-400 bg-[#fcfcfc]">
                    <th className="py-3.5 pl-5 pr-2 w-10">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        className="accent-[#ff7a00] rounded cursor-pointer"
                        aria-label="Select all orders"
                      />
                    </th>
                    <th className="py-3.5 px-3">Order</th>
                    <th className="py-3.5 px-3">Date</th>
                    <th className="py-3.5 px-3">Buyer</th>
                    <th className="py-3.5 px-3">Brands</th>
                    <th className="py-3.5 px-3">Total</th>
                    <th className="py-3.5 px-3">Commission</th>
                    <th className="py-3.5 px-3">Payment</th>
                    <th className="py-3.5 px-3">Fulfilment</th>
                    <th className="py-3.5 pl-3 pr-5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {visibleOrders.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-12 text-center text-gray-400">
                        No orders match your current filters.
                      </td>
                    </tr>
                  ) : (
                    visibleOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                        <td className="py-3.5 pl-5 pr-2">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(order.id)}
                            onChange={() => toggleSelectOne(order.id)}
                            className="accent-[#ff7a00] rounded cursor-pointer"
                            aria-label={`Select ${order.id}`}
                          />
                        </td>
                        <td className="py-3.5 px-3 font-semibold text-gray-900 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openOrderIntervention(order)}
                            className="hover:text-[#ff7a00] transition cursor-pointer"
                          >
                            {order.displayId}
                          </button>
                        </td>
                        <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                          {order.date}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-orange-50 text-[#ff7a00] font-semibold text-[10px] flex items-center justify-center shrink-0">
                              {order.buyer.initials}
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-gray-900 truncate">
                                {order.buyer.name}
                              </p>
                              <p className="text-[10px] text-gray-400 truncate">
                                {order.buyer.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                          {order.brand.name}
                        </td>
                        <td className="py-3.5 px-3 font-semibold text-gray-900 whitespace-nowrap">
                          £{order.total.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-3 font-medium text-emerald-600 whitespace-nowrap">
                          £{order.commission.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
                              PAYMENT_BADGE[order.paymentStatus] || 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
                              FULFILMENT_BADGE[order.fulfilmentStatus] ||
                              'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {order.fulfilmentStatus}
                          </span>
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-center">
                          <button
                            type="button"
                            onClick={() => openOrderIntervention(order)}
                            title="Open Order Intervention"
                            className="p-1.5 rounded-lg hover:bg-orange-50 text-gray-500 hover:text-[#ff7a00] transition cursor-pointer inline-flex items-center justify-center"
                          >
                            <Link2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
            <span>
              Showing {visibleOrders.length} of {filteredOrders.length} products
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={pageIndex === 1}
                onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const n = idx + 1
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPageIndex(n)}
                    className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                      pageIndex === n
                        ? 'bg-[#ff7a00] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {n}
                  </button>
                )
              })}

              <button
                type="button"
                disabled={pageIndex === totalPages}
                onClick={() => setPageIndex((p) => Math.min(totalPages, p + 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
