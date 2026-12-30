'use client'

import React, { useMemo, useState, useRef, useEffect } from 'react'
import AdminNavbar from '../../components/AdminNavbar'
import arrow from '../../../../assets/Dropdown.png'
import download from '../../../../assets/download.png'
import pending from '../../../../assets/pending.png'
import cross from '../../../../assets/cross.png'
import approved from '../../../../assets/approved.png'

const INITIAL_APPLICATIONS = [
  {
    id: 'APP-2025-0891',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Cats',
    skuEst: 28,
    status: 'New',
    email: 'hello@wildpawsnaturals.co.uk',
    phone: '+44 7891 234567',
    role: 'Director',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456789',
    addressLine1: '14 Commerce Street',
    addressLine2: 'Shoreditch',
    country: 'United Kingdom',
    city: 'London',
    postalCode: 'E1 6RF',
    website: 'pethut.co.uk/brand/',
    yearFounded: '2004',
    petCategories: 'Dog, Bird, & Cat',
    productCategories: ['Food', 'Toys'],
    estimatedSkusRange: '51 - 100',
    ukMade: true,
    vetClaims: true,
    fulfilmentMethod: 'Self-fulfilled',
    otherMarketplaces: ['Amazon', 'Etsy'],
    bestSellingProduct: 'Grain-Free Salmon Kitten Pouches',
    description:
      'At WildPaws Naturals, we make pet care simple with high-quality food, essentials, and accessories you can trust. Everything we offer is chosen to keep your pets happy, healthy, and well cared for.',
    checks: {
      companiesHouse: false,
      vatValidity: false,
      websiteVerified: false,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: '',
  },
  {
    id: 'APP-2025-0892',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Reptiles',
    skuEst: 120,
    status: 'New',
    email: 'sales@wildpawsreptiles.co.uk',
    phone: '+44 7711 223344',
    role: 'Founder',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456790',
    addressLine1: '22 High Street',
    addressLine2: 'Camden',
    country: 'United Kingdom',
    city: 'London',
    postalCode: 'NW1 7JE',
    website: 'pethut.co.uk/wildpaws/',
    yearFounded: '2016',
    petCategories: 'Reptiles & Amphibians',
    productCategories: ['Habitats', 'Lighting'],
    estimatedSkusRange: '101 - 200',
    ukMade: true,
    vetClaims: false,
    fulfilmentMethod: 'Self-fulfilled',
    otherMarketplaces: ['Amazon'],
    bestSellingProduct: 'UVB Terrarium Heat Lamp',
    description:
      'Specialist reptile care brand delivering reliable lighting, substrates, and habitat essentials for UK pet owners.',
    checks: {
      companiesHouse: true,
      vatValidity: false,
      websiteVerified: true,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: '',
  },
  {
    id: 'APP-2025-0893',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Small Animals',
    skuEst: 28,
    status: 'Pending Info',
    email: 'info@wildpawssmall.co.uk',
    phone: '+44 7900 112233',
    role: 'Operations Manager',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456791',
    addressLine1: '8 Mill Lane',
    addressLine2: 'Soho',
    country: 'United Kingdom',
    city: 'London',
    postalCode: 'W1D 3QE',
    website: 'pethut.co.uk/small-animals/',
    yearFounded: '2019',
    petCategories: 'Small Animals',
    productCategories: ['Bedding', 'Treats'],
    estimatedSkusRange: '1 - 50',
    ukMade: true,
    vetClaims: true,
    fulfilmentMethod: 'Fulfilled by PetHut',
    otherMarketplaces: ['Etsy'],
    bestSellingProduct: 'Organic Timothy Hay Bale',
    description:
      'Fresh, dust-free hay and natural enrichment treats grown and packed in the UK.',
    checks: {
      companiesHouse: true,
      vatValidity: true,
      websiteVerified: false,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: 'Waiting on updated HMRC certificate.',
  },
  {
    id: 'APP-2025-0894',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Dogs',
    skuEst: 120,
    status: 'New',
    email: 'dogs@wildpawsnaturals.co.uk',
    phone: '+44 7822 998877',
    role: 'Director',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456792',
    addressLine1: '19 Park Road',
    addressLine2: 'Chelsea',
    country: 'United Kingdom',
    city: 'London',
    postalCode: 'SW3 5EQ',
    website: 'pethut.co.uk/dogs/',
    yearFounded: '2012',
    petCategories: 'Dogs',
    productCategories: ['Food', 'Grooming'],
    estimatedSkusRange: '101 - 200',
    ukMade: true,
    vetClaims: true,
    fulfilmentMethod: 'Self-fulfilled',
    otherMarketplaces: ['Amazon', 'eBay'],
    bestSellingProduct: 'Hypoallergenic Lamb Kibble',
    description:
      'Natural dog nutrition formulated with UK vets for sensitive stomachs and shiny coats.',
    checks: {
      companiesHouse: false,
      vatValidity: false,
      websiteVerified: false,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: '',
  },
  {
    id: 'APP-2025-0895',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Birds',
    skuEst: 120,
    status: 'In Review',
    email: 'birds@wildpawsnaturals.co.uk',
    phone: '+44 7755 667788',
    role: 'Brand Manager',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456793',
    addressLine1: '45 Station Road',
    addressLine2: 'Bristol',
    country: 'United Kingdom',
    city: 'Bristol',
    postalCode: 'BS1 6TR',
    website: 'pethut.co.uk/birds/',
    yearFounded: '2018',
    petCategories: 'Birds',
    productCategories: ['Seed Mix', 'Cages'],
    estimatedSkusRange: '101 - 200',
    ukMade: false,
    vetClaims: false,
    fulfilmentMethod: 'Self-fulfilled',
    otherMarketplaces: ['Amazon'],
    bestSellingProduct: 'Wild Garden Songbird Mix',
    description:
      'Balanced nutrition for indoor and wild birds crafted from responsibly sourced seeds.',
    checks: {
      companiesHouse: true,
      vatValidity: true,
      websiteVerified: true,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: 'Currently reviewing packaging labels.',
  },
  {
    id: 'APP-2025-0896',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Fish',
    skuEst: 28,
    status: 'New',
    email: 'aqua@wildpawsnaturals.co.uk',
    phone: '+44 7700 445566',
    role: 'Director',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456794',
    addressLine1: '10 Harbour View',
    addressLine2: 'Brighton',
    country: 'United Kingdom',
    city: 'Brighton',
    postalCode: 'BN1 1AA',
    website: 'pethut.co.uk/fish/',
    yearFounded: '2020',
    petCategories: 'Fish',
    productCategories: ['Filters', 'Water Care'],
    estimatedSkusRange: '1 - 50',
    ukMade: true,
    vetClaims: false,
    fulfilmentMethod: 'Fulfilled by PetHut',
    otherMarketplaces: ['Etsy'],
    bestSellingProduct: 'Crystal Clear Bio Filter',
    description:
      'Eco-friendly aquarium filtration and water treatment solutions for freshwater tanks.',
    checks: {
      companiesHouse: false,
      vatValidity: false,
      websiteVerified: false,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: '',
  },
  {
    id: 'APP-2025-0897',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Horses',
    skuEst: 120,
    status: 'Approved',
    email: 'equine@wildpawsnaturals.co.uk',
    phone: '+44 7799 332211',
    role: 'Founder',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456795',
    addressLine1: '3 Oak Farm',
    addressLine2: 'Cotswolds',
    country: 'United Kingdom',
    city: 'Cheltenham',
    postalCode: 'GL50 1AA',
    website: 'pethut.co.uk/horses/',
    yearFounded: '2010',
    petCategories: 'Horses',
    productCategories: ['Supplements', 'Tack Care'],
    estimatedSkusRange: '101 - 200',
    ukMade: true,
    vetClaims: true,
    fulfilmentMethod: 'Self-fulfilled',
    otherMarketplaces: ['Amazon', 'Etsy'],
    bestSellingProduct: 'Joint Support Equine Pellets',
    description:
      'Trusted equine supplements designed in partnership with UK veterinarians.',
    checks: {
      companiesHouse: true,
      vatValidity: true,
      websiteVerified: true,
      socialVerified: true,
      sampleReviewed: true,
    },
    notes: 'Approved after full compliance review.',
  },
  {
    id: 'APP-2025-0898',
    brandName: 'WildPaws Naturals',
    submittedOn: '2024-04-18',
    category: 'Reptiles',
    skuEst: 28,
    status: 'Rejected',
    email: 'support@wildpawsnaturals.co.uk',
    phone: '+44 7788 119900',
    role: 'Director',
    legalName: 'WildPaws Naturals Ltd',
    businessType: 'Limited Company',
    vatNumber: 'GB123456796',
    addressLine1: '14 Commerce Street',
    addressLine2: 'Shoreditch',
    country: 'United Kingdom',
    city: 'London',
    postalCode: 'E1 6RF',
    website: 'pethut.co.uk/brand/',
    yearFounded: '2021',
    petCategories: 'Reptiles',
    productCategories: ['Food'],
    estimatedSkusRange: '1 - 50',
    ukMade: false,
    vetClaims: false,
    fulfilmentMethod: 'Self-fulfilled',
    otherMarketplaces: [],
    bestSellingProduct: 'Dried Mealworm Pack',
    description: 'Entry-level reptile nutrition brand.',
    checks: {
      companiesHouse: false,
      vatValidity: false,
      websiteVerified: false,
      socialVerified: false,
      sampleReviewed: false,
    },
    notes: 'Missing valid import documentation.',
  },
]

const CATEGORIES = [
  'All Categories',
  'Dogs',
  'Cats',
  'Small Animals',
  'Birds',
  'Fish',
  'Reptiles',
  'Horses',
]

const STATUS_FILTERS = ['All Status', 'New', 'Pending Info', 'In Review', 'Approved', 'Rejected']

const STATUS_STYLES = {
  New: 'bg-blue-50 text-blue-600',
  'Pending Info': 'bg-red-50 text-red-500',
  'In Review': 'bg-amber-50 text-amber-600',
  Approved: 'bg-emerald-50 text-emerald-600',
  Rejected: 'bg-red-50 text-red-500',
}

export default function Page() {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS)
  const [activeTab, setActiveTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedStatus, setSelectedStatus] = useState('All Status')
  const [catDropdownOpen, setCatDropdownOpen] = useState(false)
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [bannerMessage, setBannerMessage] = useState('')

  // Modal state: { type: 'approve' | 'reject', app } | null
  const [modal, setModal] = useState(null)

  // Detail view state
  const [selectedAppId, setSelectedAppId] = useState(null)
  const [decisionChoice, setDecisionChoice] = useState('')
  const [internalNotes, setInternalNotes] = useState('')
  const [openSections, setOpenSections] = useState({
    account: true,
    company: true,
    product: true,
    checks: true,
  })

  const dropdownRef = useRef(null)
  const ITEMS_PER_PAGE = 8

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCatDropdownOpen(false)
        setStatusDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const selectedApp = useMemo(
    () => applications.find((a) => a.id === selectedAppId) || null,
    [applications, selectedAppId]
  )

  // Dynamic Tab Counts
  const tabCounts = useMemo(() => {
    return {
      All: applications.length,
      New: applications.filter((a) => a.status === 'New').length,
      'In Review': applications.filter((a) => a.status === 'In Review').length,
      'Pending Info': applications.filter((a) => a.status === 'Pending Info').length,
      'Approved (30d)': applications.filter((a) => a.status === 'Approved').length,
    }
  }, [applications])

  // Filtered rows
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      if (activeTab === 'New' && app.status !== 'New') return false
      if (activeTab === 'In Review' && app.status !== 'In Review') return false
      if (activeTab === 'Pending Info' && app.status !== 'Pending Info') return false
      if (activeTab === 'Approved (30d)' && app.status !== 'Approved') return false

      if (selectedCategory !== 'All Categories' && app.category !== selectedCategory) {
        return false
      }
      if (selectedStatus !== 'All Status' && app.status !== selectedStatus) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase()
        const match =
          app.brandName.toLowerCase().includes(q) ||
          app.id.toLowerCase().includes(q) ||
          app.category.toLowerCase().includes(q)
        if (!match) return false
      }
      return true
    })
  }, [applications, activeTab, selectedCategory, selectedStatus, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredApps.length / ITEMS_PER_PAGE))
  const paginatedApps = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredApps.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredApps, currentPage])

  const showBanner = (msg) => {
    setBannerMessage(msg)
    setTimeout(() => setBannerMessage(''), 4000)
  }

  const updateAppStatus = (id, nextStatus, extra = {}) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: nextStatus, ...extra } : app))
    )
  }

  const handleConfirmModal = () => {
    if (!modal) return
    if (modal.type === 'approve') {
      updateAppStatus(modal.app.id, 'Approved')
      showBanner(`Application approved for ${modal.app.id}`)
    } else if (modal.type === 'reject') {
      updateAppStatus(modal.app.id, 'Rejected')
      showBanner(`Application rejected for ${modal.app.id}`)
    }
    setModal(null)
  }

  const handleRequestInfo = (app) => {
    updateAppStatus(app.id, 'Pending Info')
    showBanner(`Request Info action sent for ${app.id}`)
  }

  const handleOpenDetail = (app) => {
    setSelectedAppId(app.id)
    setDecisionChoice('')
    setInternalNotes(app.notes || '')
  }

  const handleToggleCheck = (appId, checkKey) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              checks: { ...app.checks, [checkKey]: !app.checks[checkKey] },
            }
          : app
      )
    )
  }

  const handleDetailDecisionSubmit = () => {
    if (!selectedApp || !decisionChoice) return
    const statusMap = {
      approve: 'Approved',
      reject: 'Rejected',
      info: 'Pending Info',
    }
    const nextStatus = statusMap[decisionChoice]
    updateAppStatus(selectedApp.id, nextStatus, { notes: internalNotes })
    showBanner(
      decisionChoice === 'info'
        ? `Request Info action sent for ${selectedApp.id}`
        : `Decision "${nextStatus}" saved for ${selectedApp.id}`
    )
    setSelectedAppId(null)
    setDecisionChoice('')
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All Categories')
    setSelectedStatus('All Status')
    setActiveTab('All')
    setCurrentPage(1)
  }

  const toggleSelectAll = () => {
    const visibleIds = paginatedApps.map((a) => a.id)
    const allSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id))
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])))
    }
  }

  const toggleRowSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleExportCsv = () => {
    const headers = ['App ID', 'Brand Name', 'Submitted On', 'Category', 'SKU est', 'Status']
    const rows = filteredApps.map((a) => [
      a.id,
      `"${a.brandName}"`,
      a.submittedOn,
      a.category,
      a.skuEst,
      a.status,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'brand-applications.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const navbarBreadcrumbs = selectedApp
    ? [
        { label: 'Brands', href: '/admin/brands/all-brands' },
        { label: 'Applications', href: '/admin/brands/applications' },
        { label: selectedApp.brandName, href: '#' },
      ]
    : [
        { label: 'Brands', href: '/admin/brands/all-brands' },
        { label: 'Applications', href: '/admin/brands/applications' },
      ]

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <AdminNavbar breadcrumbOverride={navbarBreadcrumbs} />

      {/* DETAIL VIEW (Last 2 Screenshots Combined) */}
      {selectedApp ? (
        <main className="pb-10">
          {/* Sub-header */}
          <div className="ml-1 mr-0 bg-white border-y border-l border-gray-200 rounded-none shadow-[0_2px_10px_rgba(0,0,0,0.05)] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 mb-5">
            <h1 className="text-base sm:text-lg font-bold text-[#334155]">
              Application: {selectedApp.brandName}
            </h1>
            <button
              type="button"
              onClick={() => setSelectedAppId(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 text-xs font-medium text-third hover:text-primary hover:border-primary transition cursor-pointer"
            >
              <span>←</span>
              <span>Back to Queue</span>
            </button>
          </div>

          <div className="px-3 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-4">
              {/* Summary Card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    <img
                      src={pending.src}
                      alt=""
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-black">
                        {selectedApp.brandName}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          STATUS_STYLES[selectedApp.status] || 'bg-gray-100 text-third'
                        }`}
                      >
                        {selectedApp.status}
                      </span>
                    </div>
                    <p className="text-xs text-third mt-0.5">{selectedApp.id}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-third">Submitted By</p>
                    <p className="font-medium text-black mt-0.5">{selectedApp.email}</p>
                  </div>
                  <div>
                    <p className="text-third">Submitted On</p>
                    <p className="font-medium text-black mt-0.5">{selectedApp.submittedOn}</p>
                  </div>
                </div>
              </div>

              {/* Account Information Accordion */}
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleSection('account')}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-left border-b border-gray-100 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-black flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Account Information
                  </span>
                  <img
                    src={arrow.src}
                    alt=""
                    className={`w-3.5 h-3.5 object-contain transition-transform ${
                      openSections.account ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSections.account && (
                  <div className="px-5 divide-y divide-gray-100 text-xs">
                    {[
                      ['Full Name', selectedApp.brandName],
                      ['Email', selectedApp.email],
                      ['Phone', selectedApp.phone],
                      ['Role', selectedApp.role],
                    ].map(([label, val]) => (
                      <div key={label} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <span className="text-third">{label}</span>
                        <span className="sm:col-span-2 font-medium text-black">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Company Information Accordion */}
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleSection('company')}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-left border-b border-gray-100 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-black flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Company Information
                  </span>
                  <img
                    src={arrow.src}
                    alt=""
                    className={`w-3.5 h-3.5 object-contain transition-transform ${
                      openSections.company ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSections.company && (
                  <div className="px-5 divide-y divide-gray-100 text-xs">
                    {[
                      ['Brand Name', selectedApp.brandName],
                      ['Legal Business Name', selectedApp.legalName],
                      ['Business Type', selectedApp.businessType],
                      ['VAT Number', selectedApp.vatNumber],
                      ['Business Address line 1', selectedApp.addressLine1],
                      ['Business Address line 2', selectedApp.addressLine2],
                      ['Country of Operations', selectedApp.country],
                      ['City', selectedApp.city],
                      ['Postal Code', selectedApp.postalCode],
                      ['Website URL', selectedApp.website],
                      ['Year Founded', selectedApp.yearFounded],
                    ].map(([label, val]) => (
                      <div key={label} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <span className="text-third">{label}</span>
                        <span className="sm:col-span-2 font-medium text-black break-words">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product & Selling Info Accordion */}
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleSection('product')}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-left border-b border-gray-100 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-black flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Product &amp; Selling Info
                  </span>
                  <img
                    src={arrow.src}
                    alt=""
                    className={`w-3.5 h-3.5 object-contain transition-transform ${
                      openSections.product ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSections.product && (
                  <div className="px-5 divide-y divide-gray-100 text-xs">
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Pet Categories</span>
                      <span className="sm:col-span-2 font-medium text-black">
                        {selectedApp.petCategories}
                      </span>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Product Categories</span>
                      <div className="sm:col-span-2 flex flex-wrap gap-1.5">
                        {selectedApp.productCategories.map((cat) => (
                          <span
                            key={cat}
                            className="px-2.5 py-0.5 rounded-full bg-gray-100 text-third text-[11px]"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Estimated SKUs</span>
                      <span className="sm:col-span-2 font-medium text-black">
                        {selectedApp.estimatedSkusRange}
                      </span>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">UK-Made Products</span>
                      <div className="sm:col-span-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                            selectedApp.ukMade
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-gray-100 text-third'
                          }`}
                        >
                          {selectedApp.ukMade ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Vet Claims</span>
                      <div className="sm:col-span-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                            selectedApp.vetClaims
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-gray-100 text-third'
                          }`}
                        >
                          {selectedApp.vetClaims ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Fulfilment Method</span>
                      <span className="sm:col-span-2 font-medium text-black">
                        {selectedApp.fulfilmentMethod}
                      </span>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Other Marketplaces</span>
                      <div className="sm:col-span-2 flex flex-wrap gap-1.5">
                        {selectedApp.otherMarketplaces.length > 0 ? (
                          selectedApp.otherMarketplaces.map((m) => (
                            <span
                              key={m}
                              className="px-2.5 py-0.5 rounded-full bg-gray-100 text-third text-[11px]"
                            >
                              {m}
                            </span>
                          ))
                        ) : (
                          <span className="text-third">None</span>
                        )}
                      </div>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Best Selling Product</span>
                      <span className="sm:col-span-2 font-medium text-black">
                        {selectedApp.bestSellingProduct}
                      </span>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <span className="text-third">Brand Description</span>
                      <span className="sm:col-span-2 font-medium text-black leading-relaxed">
                        {selectedApp.description}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Admin Checks Accordion */}
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleSection('checks')}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-left border-b border-gray-100 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-black flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Admin Checks
                  </span>
                  <img
                    src={arrow.src}
                    alt=""
                    className={`w-3.5 h-3.5 object-contain transition-transform ${
                      openSections.checks ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSections.checks && (
                  <div className="p-5 space-y-3">
                    {[
                      {
                        key: 'companiesHouse',
                        title: 'Companies House Check',
                        desc: 'Auto-fetch from Companies House API',
                      },
                      {
                        key: 'vatValidity',
                        title: 'VAT Number Validity',
                        desc: 'Auto-validate via HMRC',
                      },
                      {
                        key: 'websiteVerified',
                        title: 'Website / Social Verified',
                        desc: 'Admin confirms website and social presence',
                      },
                      {
                        key: 'socialVerified',
                        title: 'Social Media Verified',
                        desc: 'Admin confirms social media accounts',
                      },
                      {
                        key: 'sampleReviewed',
                        title: 'Sample Products Reviewed',
                        desc: 'Physical or digital samples reviewed',
                      },
                    ].map((item) => {
                      const active = Boolean(selectedApp.checks[item.key])
                      return (
                        <div
                          key={item.key}
                          className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-100"
                        >
                          <div>
                            <p className="text-xs font-semibold text-black">{item.title}</p>
                            <p className="text-[11px] text-third mt-0.5">{item.desc}</p>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={active}
                            onClick={() => handleToggleCheck(selectedApp.id, item.key)}
                            className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                              active ? 'bg-primary' : 'bg-gray-200'
                            }`}
                          >
                            <span
                              className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${
                                active ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right Sticky Decision Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-black flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Decision Panel
                </h3>

                <div className="mt-4">
                  <p className="text-[11px] text-third mb-2">Decision</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                    <label className="inline-flex items-center gap-1.5 text-emerald-600 cursor-pointer">
                      <input
                        type="radio"
                        name="decision"
                        checked={decisionChoice === 'approve'}
                        onChange={() => setDecisionChoice('approve')}
                        className="accent-emerald-600"
                      />
                      Approve
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-red-500 cursor-pointer">
                      <input
                        type="radio"
                        name="decision"
                        checked={decisionChoice === 'reject'}
                        onChange={() => setDecisionChoice('reject')}
                        className="accent-red-500"
                      />
                      Reject
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-primary cursor-pointer">
                      <input
                        type="radio"
                        name="decision"
                        checked={decisionChoice === 'info'}
                        onChange={() => setDecisionChoice('info')}
                        className="accent-primary"
                      />
                      Request Info
                    </label>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-[11px] text-third mb-1.5">
                    Internal Notes (admin-only)
                  </label>
                  <textarea
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value.slice(0, 500))}
                    rows={4}
                    placeholder="Notes visible only to admin team..."
                    className="w-full rounded-xl border border-gray-200 p-3 text-xs text-black placeholder:text-third focus:outline-none focus:border-primary resize-none"
                  />
                  <p className="text-right text-[10px] text-third mt-1">
                    {internalNotes.length}/500
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!decisionChoice}
                  onClick={handleDetailDecisionSubmit}
                  className={`mt-4 w-full h-10 rounded-full text-xs font-semibold transition cursor-pointer ${
                    decisionChoice === 'approve'
                      ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                      : decisionChoice === 'reject'
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : decisionChoice === 'info'
                      ? 'bg-primary text-white hover:opacity-95'
                      : 'bg-gray-200 text-third cursor-not-allowed'
                  }`}
                >
                  {decisionChoice === 'approve'
                    ? 'Confirm Approve'
                    : decisionChoice === 'reject'
                    ? 'Confirm Reject'
                    : decisionChoice === 'info'
                    ? 'Send Info Request'
                    : 'Select a decision above'}
                </button>
              </div>
            </aside>
          </div>
        </main>
      ) : (
        /* QUEUE VIEW */
        <main className="px-3 sm:px-5 pb-10">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#475569]">
                Brand Applications
              </h1>
              <p className="text-xs sm:text-sm text-third mt-0.5">
                {applications.length} total applications in your catalogue
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-[#475569] hover:border-primary hover:text-primary transition cursor-pointer"
            >
              <img src={download.src} alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Export CSV</span>
            </button>
          </div>

          {/* Info / Action Banner */}
          {bannerMessage && (
            <div className="mb-4 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs font-medium text-emerald-700">
              <img src={approved.src} alt="" className="w-4 h-4 object-contain" />
              <span>{bannerMessage}</span>
            </div>
          )}

          {/* Status Tabs */}
          <div className="flex items-center gap-5 sm:gap-7 border-b border-gray-200 overflow-x-auto no-scrollbar mb-5">
            {Object.entries(tabCounts).map(([tabName, count]) => {
              const isActive = activeTab === tabName
              return (
                <button
                  key={tabName}
                  type="button"
                  onClick={() => {
                    setActiveTab(tabName)
                    setCurrentPage(1)
                  }}
                  className={`relative pb-3 flex items-center gap-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? 'text-primary' : 'text-third hover:text-primary'
                  }`}
                >
                  <span>{tabName}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      isActive ? 'bg-orange-50 text-primary' : 'bg-gray-100 text-third'
                    }`}
                  >
                    {count}
                  </span>
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-primary rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Filters Row */}
          <div
            ref={dropdownRef}
            className="flex flex-wrap items-center gap-3 mb-5"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search by name or App ID"
              className="w-full sm:w-[270px] h-10 px-4 rounded-xl bg-white border border-gray-200 text-xs text-black placeholder:text-third focus:outline-none focus:border-primary"
            />

            {/* Category Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCatDropdownOpen((prev) => !prev)
                  setStatusDropdownOpen(false)
                }}
                className={`h-10 min-w-[155px] px-4 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  catDropdownOpen ? 'border-primary text-black' : 'border-gray-200 text-black'
                }`}
              >
                <span>{selectedCategory}</span>
                <img
                  src={arrow.src}
                  alt=""
                  className={`w-3 h-3 object-contain transition-transform ${
                    catDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {catDropdownOpen && (
                <div className="absolute left-0 mt-1.5 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-40">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat)
                        setCatDropdownOpen(false)
                        setCurrentPage(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs transition cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-blue-600 text-white font-medium'
                          : 'text-third hover:bg-gray-50 hover:text-black'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Status Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setStatusDropdownOpen((prev) => !prev)
                  setCatDropdownOpen(false)
                }}
                className={`h-10 min-w-[135px] px-4 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  statusDropdownOpen ? 'border-primary text-black' : 'border-gray-200 text-black'
                }`}
              >
                <span>{selectedStatus}</span>
                <img
                  src={arrow.src}
                  alt=""
                  className={`w-3 h-3 object-contain transition-transform ${
                    statusDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {statusDropdownOpen && (
                <div className="absolute left-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-40">
                  {STATUS_FILTERS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setSelectedStatus(st)
                        setStatusDropdownOpen(false)
                        setCurrentPage(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs transition cursor-pointer ${
                        selectedStatus === st
                          ? 'bg-blue-600 text-white font-medium'
                          : 'text-third hover:bg-gray-50 hover:text-black'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleClearFilters}
              className="text-xs font-medium text-third hover:text-primary transition cursor-pointer px-1"
            >
              Clear filters
            </button>
          </div>

          {/* Data Table */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-[11px] font-medium text-third bg-[#fcfcfc]">
                    <th className="py-3.5 pl-5 pr-2 w-10">
                      <input
                        type="checkbox"
                        checked={
                          paginatedApps.length > 0 &&
                          paginatedApps.every((a) => selectedIds.includes(a.id))
                        }
                        onChange={toggleSelectAll}
                        className="accent-primary rounded cursor-pointer"
                      />
                    </th>
                    <th className="py-3.5 px-4">Brand Name</th>
                    <th className="py-3.5 px-4">Submitted On</th>
                    <th className="py-3.5 px-4">Categories</th>
                    <th className="py-3.5 px-4 text-center">SKU est</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 pr-5 pl-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {paginatedApps.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-third">
                        No applications match your current filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedApps.map((app) => (
                      <tr
                        key={app.id}
                        className="hover:bg-gray-50/70 transition-colors"
                      >
                        <td className="py-4 pl-5 pr-2">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(app.id)}
                            onChange={() => toggleRowSelect(app.id)}
                            className="accent-primary rounded cursor-pointer"
                          />
                        </td>
                        <td className="py-4 px-4">
                          <button
                            type="button"
                            onClick={() => handleOpenDetail(app)}
                            className="text-left font-semibold text-black hover:text-primary transition cursor-pointer leading-snug"
                          >
                            {app.brandName}
                          </button>
                        </td>
                        <td className="py-4 px-4 text-third whitespace-nowrap">
                          {app.submittedOn}
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-1 rounded-full bg-gray-100 text-third text-[11px] whitespace-nowrap">
                            {app.category}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center font-semibold text-black">
                          {app.skuEst}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                              STATUS_STYLES[app.status] || 'bg-gray-100 text-third'
                            }`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="py-4 pr-5 pl-4">
                          <div className="flex items-center justify-center gap-2.5">
                            <button
                              type="button"
                              title="Approve"
                              onClick={() => setModal({ type: 'approve', app })}
                              className="p-1 rounded-full hover:bg-emerald-50 transition cursor-pointer"
                            >
                              <img
                                src={approved.src}
                                alt="Approve"
                                className="w-4 h-4 object-contain"
                              />
                            </button>
                            <button
                              type="button"
                              title="Reject"
                              onClick={() => setModal({ type: 'reject', app })}
                              className="p-1 rounded-full hover:bg-red-50 transition cursor-pointer"
                            >
                              <img
                                src={cross.src}
                                alt="Reject"
                                className="w-4 h-4 object-contain"
                              />
                            </button>
                            <button
                              type="button"
                              title="Request Info / View Details"
                              onClick={() => handleRequestInfo(app)}
                              className="p-1 rounded-full hover:bg-orange-50 transition cursor-pointer"
                            >
                              <img
                                src={pending.src}
                                alt="Info"
                                className="w-4 h-4 object-contain"
                              />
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-third">
            <span>
              Showing {paginatedApps.length} of {filteredApps.length} applications
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-third hover:border-primary hover:text-primary disabled:opacity-40 cursor-pointer"
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1
                const active = pageNum === currentPage
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                      active
                        ? 'bg-primary text-white'
                        : 'text-third hover:bg-gray-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-third hover:border-primary hover:text-primary disabled:opacity-40 cursor-pointer"
              >
                &gt;
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Approve / Reject Confirmation Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="w-full max-w-[400px] bg-white rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  modal.type === 'approve' ? 'bg-emerald-50' : 'bg-red-50'
                }`}
              >
                <img
                  src={modal.type === 'approve' ? approved.src : cross.src}
                  alt=""
                  className="w-4 h-4 object-contain"
                />
              </div>
              <div>
                <h2 className="text-base font-bold text-black">
                  {modal.type === 'approve' ? 'Approve Application' : 'Reject Application'}
                </h2>
                <p className="text-[11px] text-third mt-0.5">{modal.app.id}</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-third leading-relaxed">
              Are you sure you want to{' '}
              <strong className="text-black">
                {modal.type === 'approve' ? 'approve' : 'reject'}
              </strong>{' '}
              this brand application? This action will be logged to the audit trail.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="px-5 py-2.5 rounded-full bg-gray-100 text-xs font-medium text-[#475569] hover:bg-gray-200 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmModal}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold text-white transition cursor-pointer ${
                  modal.type === 'approve'
                    ? 'bg-emerald-500 hover:bg-emerald-600'
                    : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {modal.type === 'approve' ? 'Confirm Approve' : 'Confirm Reject'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
