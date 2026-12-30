'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  Download,
  FastForward,
  LayoutGrid,
  ListChecks,
  Pause,
  Play,
  RefreshCw,
  Search,
  SkipForward,
  Tag,
  TrendingDown,
  TrendingUp,
  User,
  X,
  XCircle,
} from 'lucide-react'
import AdminNavbar from '../../components/AdminNavbar'

const SCROLLBAR_HIDE_CLASS =
  'overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'

const TOP_CATEGORIES = [
  { name: 'Cat Food', subs: 312, pct: 38 },
  { name: 'Dog Food', subs: 198, pct: 30 },
  { name: 'Vet Supplements', subs: 142, pct: 24 },
  { name: 'Dog Treats', subs: 98, pct: 14 },
  { name: 'Cat Accessories', subs: 80, pct: 11 },
]

const TOP_BRANDS = [
  { rank: 1, name: 'Paws & Claws Co.', subs: 224, revenue: '£6,412/mo' },
  { rank: 2, name: 'NaturePet UK', subs: 187, revenue: '£5,418/mo' },
  { rank: 3, name: 'VetChoice Direct', subs: 158, revenue: '£7,020/mo' },
  { rank: 4, name: 'FurFresh Foods', subs: 142, revenue: '£3,548/mo' },
  { rank: 5, name: 'TailWag Treats', subs: 132, revenue: '£2,760/mo' },
]

const INITIAL_SUBSCRIPTIONS = [
  {
    id: 'SUB-4821',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Adult Dog Dry Food',
    brand: 'Paws & Claws Co.',
    frequency: 'Monthly',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Paused',
  },
  {
    id: 'SUB-4822',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Cat Dental Treats',
    brand: 'FurFresh Foods',
    frequency: 'Every 6 weeks',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Active',
  },
  {
    id: 'SUB-4823',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Grain-Free Salmon Pouches',
    brand: 'Paws & Claws Co.',
    frequency: 'Every 2 months',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Active',
  },
  {
    id: 'SUB-4824',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Adult Dog Dry Food',
    brand: 'Paws & Claws Co.',
    frequency: 'Monthly',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Active',
  },
  {
    id: 'SUB-4825',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Cat Dental Treats',
    brand: 'FurFresh Foods',
    frequency: 'Every 3 months',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Cancelled',
  },
  {
    id: 'SUB-4826',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Grain-Free Salmon Pouches',
    brand: 'FurFresh Foods',
    frequency: 'Monthly',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Skipped',
  },
  {
    id: 'SUB-4827',
    buyerName: 'Emma Clarke',
    buyerEmail: 'emmaclarke@gmail.com',
    initials: 'EC',
    product: 'Cat Dental Treats',
    brand: 'FurFresh Foods',
    frequency: 'Monthly',
    started: '2022-03-14',
    nextCharge: '2024-05-14',
    total: 48.99,
    status: 'Active',
  },
]

const BRAND_OPTIONS = [
  'All Brands',
  'Paws Naturals',
  'NaturePet UK',
  'FurFresh Foods',
  'TailWag Treats',
  'VetChoice Direct',
  'Paws & Claws Co.',
]

const FREQUENCY_OPTIONS = [
  'All Frequencies',
  'Monthly',
  'Every 6 weeks',
  'Every 2 months',
  'Every 3 months',
]

const STATUS_OPTIONS = ['All Statuses', 'Active', 'Paused', 'Skipped', 'Cancelled']

const SUB_STATUS_BADGE = {
  Active: 'bg-emerald-50 text-emerald-600',
  Paused: 'bg-amber-50 text-amber-600',
  Skipped: 'bg-blue-50 text-blue-600',
  Cancelled: 'bg-gray-100 text-gray-600',
}

const CANCELLATION_REASONS = [
  { label: 'Too expensive', count: 312, pct: 38 },
  { label: 'Pet no longer needs it', count: 198, pct: 30 },
  { label: 'Found cheaper alternative', count: 142, pct: 24 },
  { label: 'Product quality issues', count: 98, pct: 14 },
  { label: 'Delivery problems', count: 80, pct: 11 },
  { label: 'Other', count: 22, pct: 5 },
]

const CHURN_BY_BRAND = [
  { brand: 'TailWag Treats', rate: '6.8%', tone: 'text-red-500', cancelled: 22 },
  { brand: 'TailWag Treats', rate: '4.2%', tone: 'text-amber-500', cancelled: 12 },
  { brand: 'TailWag Treats', rate: '2.8%', tone: 'text-emerald-600', cancelled: 7 },
  { brand: 'TailWag Treats', rate: '2.8%', tone: 'text-emerald-600', cancelled: 12 },
  { brand: 'TailWag Treats', rate: '2.8%', tone: 'text-emerald-600', cancelled: 7 },
]

const INITIAL_AT_RISK = [
  {
    id: 'RISK-1',
    name: 'Amelia Clarke',
    badge: 'Paused',
    badgeTone: 'bg-amber-50 text-amber-600',
    dotTone: 'bg-amber-400',
    product: 'Premium Dog Dental Chews · TailWag Treats',
    meta: 'Paused for 32 days',
  },
  {
    id: 'RISK-2',
    name: 'James Brown',
    badge: 'Skipped',
    badgeTone: 'bg-blue-50 text-blue-600',
    dotTone: 'bg-blue-500',
    product: 'Dog Training Treats · TailWaggers',
    meta: '3 skips',
  },
  {
    id: 'RISK-3',
    name: 'Isabella Martin',
    badge: 'Paused',
    badgeTone: 'bg-gray-100 text-gray-600',
    dotTone: 'bg-gray-400',
    product: 'Kitten Wet Food Variety · Paws & Claws Co.',
    meta: 'Cancelled 2024-04-18',
  },
]

export default function SubscriptionOversightPage() {
  const [activeTab, setActiveTab] = useState('overview') // 'overview' | 'list' | 'churn'
  const [subscriptions, setSubscriptions] = useState(INITIAL_SUBSCRIPTIONS)
  const [atRiskUsers, setAtRiskUsers] = useState(INITIAL_AT_RISK)

  // Filters for Subscription List
  const [searchQuery, setSearchQuery] = useState('')
  const [brandFilter, setBrandFilter] = useState('All Brands')
  const [frequencyFilter, setFrequencyFilter] = useState('All Frequencies')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [openDropdown, setOpenDropdown] = useState(null) // 'brand' | 'frequency' | 'status' | null
  const [pageIndex, setPageIndex] = useState(1)
  const PER_PAGE = 7

  // Banner notifications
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

  const pushBanner = (message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setBanners((prev) => [...prev, { id, message }])
    setTimeout(() => {
      setBanners((prev) => prev.filter((b) => b.id !== id))
    }, 4500)
  }

  const filteredSubs = useMemo(() => {
    return subscriptions.filter((s) => {
      if (brandFilter !== 'All Brands' && s.brand !== brandFilter) return false
      if (frequencyFilter !== 'All Frequencies' && s.frequency !== frequencyFilter) return false
      if (statusFilter !== 'All Statuses' && s.status !== statusFilter) return false
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase()
        const match =
          s.id.toLowerCase().includes(q) ||
          s.buyerName.toLowerCase().includes(q) ||
          s.buyerEmail.toLowerCase().includes(q) ||
          s.product.toLowerCase().includes(q) ||
          s.brand.toLowerCase().includes(q)
        if (!match) return false
      }
      return true
    })
  }, [subscriptions, brandFilter, frequencyFilter, statusFilter, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredSubs.length / PER_PAGE))
  const visibleSubs = useMemo(() => {
    const start = (pageIndex - 1) * PER_PAGE
    return filteredSubs.slice(start, start + PER_PAGE)
  }, [filteredSubs, pageIndex])

  const clearFilters = () => {
    setSearchQuery('')
    setBrandFilter('All Brands')
    setFrequencyFilter('All Frequencies')
    setStatusFilter('All Statuses')
    setPageIndex(1)
  }

  const handleTogglePause = (sub) => {
    const nextStatus = sub.status === 'Paused' ? 'Active' : 'Paused'
    setSubscriptions((prev) =>
      prev.map((item) => (item.id === sub.id ? { ...item, status: nextStatus } : item))
    )
    pushBanner(`${sub.id} ${nextStatus.toLowerCase()}`)
  }

  const handleSkipNext = (sub) => {
    setSubscriptions((prev) =>
      prev.map((item) =>
        item.id === sub.id ? { ...item, status: 'Skipped', nextCharge: '2024-06-14' } : item
      )
    )
    pushBanner(`${sub.id} next delivery skipped`)
  }

  const handleCancelSub = (sub) => {
    setSubscriptions((prev) =>
      prev.map((item) => (item.id === sub.id ? { ...item, status: 'Cancelled' } : item))
    )
    pushBanner(`${sub.id} cancelled`)
  }

  const handleExportReport = () => {
    const headers = [
      'Sub ID',
      'Buyer',
      'Email',
      'Product',
      'Brand',
      'Frequency',
      'Started',
      'Next Charge',
      'Total',
      'Status',
    ]
    const rows = subscriptions.map((s) => [
      s.id,
      `"${s.buyerName}"`,
      s.buyerEmail,
      `"${s.product}"`,
      `"${s.brand}"`,
      `"${s.frequency}"`,
      s.started,
      s.nextCharge,
      s.total.toFixed(2),
      s.status,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'subscription-oversight-report.csv'
    link.click()
    URL.revokeObjectURL(url)
    pushBanner('Subscription report exported')
  }

  const handleWinBackEmail = (user) => {
    setAtRiskUsers((prev) => prev.filter((u) => u.id !== user.id))
    pushBanner(`Win-back email sent to ${user.name}`)
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900">
      <AdminNavbar />

      <main className="px-3 sm:px-6 py-5 space-y-5 max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Subscription Oversight
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
              Track and manage all subscriptions easily.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-orange-400 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-gray-600" />
            <span>Export Report</span>
          </button>
        </div>

        {/* Action Banners */}
        {banners.length > 0 && (
          <div className="space-y-2">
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

        {/* Navigation Tabs (Scrollable, Scrollbar Hidden) */}
        <div className={`flex items-center gap-6 border-b border-gray-200 ${SCROLLBAR_HIDE_CLASS}`}>
          {[
            { id: 'overview', label: 'Overview & KPIs', icon: LayoutGrid },
            { id: 'list', label: 'Subscription List', icon: ListChecks },
            { id: 'churn', label: 'Churn Analysis', icon: BarChart3 },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap inline-flex items-center gap-2 transition cursor-pointer ${
                  isActive ? 'text-[#ff7a00]' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7a00] rounded-full" />
                )}
              </button>
            )
          })}
        </div>

        {/* TAB 1: OVERVIEW & KPIs */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            {/* Row 1 KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff7a00] flex items-center justify-center shrink-0">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">847</p>
                  <p className="text-xs text-gray-400">Total Active Subs</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">£24,180</p>
                  <p className="text-xs text-gray-400">Monthly Recurring</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff7a00] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">£290,160</p>
                  <p className="text-xs text-gray-400">Annualised</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">+42</p>
                  <p className="text-xs text-gray-400">Gained Minus Lost</p>
                </div>
              </div>
            </div>

            {/* Row 2 KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff7a00] flex items-center justify-center shrink-0">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">£28.55</p>
                  <p className="text-xs text-gray-400">Avg Sub Value</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <TrendingDown className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">3.2%</p>
                  <p className="text-xs text-gray-400">Churn Rate</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Pause className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">8.4%</p>
                  <p className="text-xs text-gray-400">Pause Rate</p>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#ff7a00] flex items-center justify-center shrink-0">
                  <FastForward className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">5.1%</p>
                  <p className="text-xs text-gray-400">Skip Rate</p>
                </div>
              </div>
            </div>

            {/* Bottom Split: Top Categories & Top Brands */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-5">
                <h2 className="text-sm font-bold text-gray-900">Top Subscription Categories</h2>

                <div className="space-y-4">
                  {TOP_CATEGORIES.map((cat) => (
                    <div key={cat.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 font-medium">{cat.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-400">{cat.subs} subs</span>
                          <span className="font-bold text-gray-900 w-8 text-right">
                            {cat.pct}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#ff7a00]"
                          style={{ width: `${Math.min(100, cat.pct * 2.2)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-gray-900">Top Subscription Brands</h2>

                <div className="divide-y divide-gray-100">
                  {TOP_BRANDS.map((brand) => (
                    <div
                      key={brand.rank}
                      className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="w-5 text-sm font-bold text-[#ff7a00]">
                          {brand.rank}
                        </span>
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-gray-900">
                            {brand.name}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            {brand.subs} active subscriptions
                          </p>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-emerald-600 whitespace-nowrap">
                        {brand.revenue}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SUBSCRIPTION LIST */}
        {activeTab === 'list' && (
          <div className="space-y-4">
            {/* Search & Dropdown Filters */}
            <div ref={filterRef} className="flex flex-wrap items-center gap-2.5">
              <div className="relative w-full sm:w-[240px]">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setPageIndex(1)
                  }}
                  placeholder="Search buyer, product, brand.."
                  className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-white border border-gray-200 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#ff7a00]"
                />
              </div>

              {/* Brands Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown((d) => (d === 'brand' ? null : 'brand'))}
                  className={`h-10 min-w-[135px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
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

              {/* Frequencies Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown((d) => (d === 'frequency' ? null : 'frequency'))}
                  className={`h-10 min-w-[155px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                    openDropdown === 'frequency'
                      ? 'border-[#ff7a00] text-gray-900'
                      : 'border-gray-200 text-gray-700'
                  }`}
                >
                  <span>{frequencyFilter}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>
                {openDropdown === 'frequency' && (
                  <div className="absolute left-0 mt-1.5 w-48 rounded-xl bg-white border border-gray-200 shadow-lg overflow-hidden z-30">
                    {FREQUENCY_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setFrequencyFilter(opt)
                          setOpenDropdown(null)
                          setPageIndex(1)
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                          idx === 0
                            ? 'bg-blue-600 text-white font-medium'
                            : frequencyFilter === opt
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

              {/* Statuses Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown((d) => (d === 'status' ? null : 'status'))}
                  className={`h-10 min-w-[145px] px-3.5 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                    openDropdown === 'status'
                      ? 'border-[#ff7a00] text-gray-900'
                      : 'border-gray-200 text-gray-700'
                  }`}
                >
                  <span>{statusFilter}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>
                {openDropdown === 'status' && (
                  <div className="absolute left-0 mt-1.5 w-44 rounded-xl bg-white border border-gray-200 shadow-lg overflow-hidden z-30">
                    {STATUS_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setStatusFilter(opt)
                          setOpenDropdown(null)
                          setPageIndex(1)
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                          idx === 0
                            ? 'bg-blue-600 text-white font-medium'
                            : statusFilter === opt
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

              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer ml-1"
              >
                Clear
              </button>
            </div>

            {/* Subscriptions Table */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-200 text-[11px] font-medium text-gray-400 bg-[#fcfcfc]">
                      <th className="py-3.5 px-5">Sub ID</th>
                      <th className="py-3.5 px-3">Buyer</th>
                      <th className="py-3.5 px-3">Product</th>
                      <th className="py-3.5 px-3">Brands</th>
                      <th className="py-3.5 px-3">Frequency</th>
                      <th className="py-3.5 px-3">Started</th>
                      <th className="py-3.5 px-3">Next Charge</th>
                      <th className="py-3.5 px-3">Total</th>
                      <th className="py-3.5 px-3">Status</th>
                      <th className="py-3.5 px-5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {visibleSubs.length === 0 ? (
                      <tr>
                        <td colSpan={10} className="py-12 text-center text-gray-400">
                          No subscriptions match your current filters.
                        </td>
                      </tr>
                    ) : (
                      visibleSubs.map((sub) => (
                        <tr key={sub.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-3.5 px-5 text-gray-500 whitespace-nowrap">
                            {sub.id}
                          </td>
                          <td className="py-3.5 px-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-orange-50 text-[#ff7a00] font-semibold text-[10px] flex items-center justify-center shrink-0">
                                {sub.initials}
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold text-gray-900 truncate">
                                  {sub.buyerName}
                                </p>
                                <p className="text-[10px] text-gray-400 truncate">
                                  {sub.buyerEmail}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-3 text-gray-600 max-w-[160px] truncate">
                            {sub.product}
                          </td>
                          <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                            {sub.brand}
                          </td>
                          <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                            {sub.frequency}
                          </td>
                          <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                            {sub.started}
                          </td>
                          <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                            {sub.nextCharge}
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-gray-900 whitespace-nowrap">
                            £{sub.total.toFixed(2)}
                          </td>
                          <td className="py-3.5 px-3 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
                                SUB_STATUS_BADGE[sub.status] || 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {sub.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="flex items-center justify-center gap-2 text-gray-400">
                              <button
                                type="button"
                                onClick={() => handleTogglePause(sub)}
                                title={sub.status === 'Paused' ? 'Resume' : 'Pause'}
                                className="p-1 rounded hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                              >
                                {sub.status === 'Paused' ? (
                                  <Play className="w-3.5 h-3.5" />
                                ) : (
                                  <Pause className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSkipNext(sub)}
                                title="Skip Next Delivery"
                                className="p-1 rounded hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                              >
                                <SkipForward className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => pushBanner(`Viewing buyer ${sub.buyerName}`)}
                                title="View Buyer"
                                className="p-1 rounded hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                              >
                                <User className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleCancelSub(sub)}
                                title="Cancel Subscription"
                                className="p-1 rounded hover:bg-red-50 hover:text-red-500 cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                              </button>
                            </div>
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
                Showing {visibleSubs.length} of {filteredSubs.length} products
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
          </div>
        )}

        {/* TAB 3: CHURN ANALYSIS */}
        {activeTab === 'churn' && (
          <div className="space-y-5">
            {/* Top 3 Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  CHURN RATE
                </p>
                <p className="text-2xl font-bold text-red-500">3.2%</p>
                <p className="text-xs text-gray-400">Monthly average</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  AVERAGE SUBSCRIPTION LIFESPAN
                </p>
                <p className="text-2xl font-bold text-gray-900">14.2 months</p>
                <p className="text-xs text-gray-400">Before cancellation</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  AT-RISK SUBSCRIBERS
                </p>
                <p className="text-2xl font-bold text-gray-900">14.2 months</p>
                <p className="text-xs text-gray-400">Paused or skipped multiple times</p>
              </div>
            </div>

            {/* Middle Split: Cancellation Reasons & Churn by Brand */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                <h2 className="text-sm font-bold text-gray-900">
                  Cancellation Reasons (Exit Survey)
                </h2>

                <div className="space-y-3.5">
                  {CANCELLATION_REASONS.map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">{item.label}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-400">{item.count}</span>
                          <span className="font-bold text-gray-900 w-7 text-right">
                            {item.pct}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-red-500"
                          style={{ width: `${Math.min(100, item.pct * 2.2)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100">
                  <h2 className="text-sm font-bold text-gray-900">Churn by Brand</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">Brand</th>
                        <th className="py-3 px-4 text-center">Churn Rate</th>
                        <th className="py-3 px-5 text-right">Cancelled</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {CHURN_BY_BRAND.map((row, idx) => (
                        <tr key={`${row.brand}-${idx}`}>
                          <td className="py-3.5 px-5 text-gray-600">{row.brand}</td>
                          <td className={`py-3.5 px-4 text-center font-semibold ${row.tone}`}>
                            {row.rate}
                          </td>
                          <td className="py-3.5 px-5 text-right text-gray-600">
                            {row.cancelled}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* At-Risk Subscribers */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-gray-900">At-Risk Subscribers</h2>
                <span className="text-xs text-gray-400">
                  Paused or skipped multiple times — intervention recommended
                </span>
              </div>

              <div className="space-y-3">
                {atRiskUsers.length === 0 ? (
                  <p className="text-xs text-gray-400 py-4 text-center">
                    All at-risk subscribers have been contacted.
                  </p>
                ) : (
                  atRiskUsers.map((user) => (
                    <div
                      key={user.id}
                      className="rounded-xl border border-gray-200 bg-white px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${user.dotTone}`}
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-gray-900">
                              {user.name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-medium ${user.badgeTone}`}
                            >
                              {user.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-400 mt-0.5">{user.product}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="text-gray-400">{user.meta}</span>
                        <button
                          type="button"
                          onClick={() => handleWinBackEmail(user)}
                          className="px-3.5 py-1.5 rounded-lg border border-orange-200 text-[#ff7a00] font-medium hover:bg-orange-50 transition cursor-pointer"
                        >
                          Send Win-Back Email
                        </button>
                        <button
                          type="button"
                          onClick={() => pushBanner(`Opening buyer profile for ${user.name}`)}
                          className="px-3.5 py-1.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition cursor-pointer"
                        >
                          View buyer
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
