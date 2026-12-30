'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import AdminNavbar from '../../components/AdminNavbar'
import eye from '../../../../assets/eye.png'
import download from '../../../../assets/download.png'
import dropdown from '../../../../assets/Dropdown.png'
import viewstore from '../../../../assets/viewstore.png'
import mail from '../../../../assets/adminmessagemail.png'

const INITIAL_BRANDS = [
  {
    id: 'BRD-001',
    name: 'Paws & Claws Co.',
    status: 'Live',
    tier: 'Premium',
    verified: true,
    vetApproved: true,
    subscriptions: true,
    location: 'London',
    categories: ['Cats', 'Reptiles'],
    skusLive: 28,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 2998,
    subscribers: 28,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456789',
      companiesHouseNo: '12345678',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2004',
      contactName: 'WildPaws Naturals',
      email: 'hello@wildpawsnaturals.co.uk',
      phone: '+44 7891 234567',
      role: 'Director',
      addressLine1: '14 Commerce Street',
      addressLine2: 'Shoreditch',
      postalCode: 'E1 6RF',
      country: 'United Kingdom',
      description:
        'Paws & Claws Co. is a premium UK pet food brand founded in 2019, specialising in grain-free, natural nutrition for cats and dogs. All our recipes are developed with veterinary nutritionists and use only human-grade ingredients sourced from British farms where possible. We are proud to be vet-approved and committed to sustainable packaging.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '18 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'London, UK',
    },
    overviewStats: {
      tier: 'Premium',
      liveSkus: 142,
      thisMonthGmv: 48210,
      totalCommission: 22356,
      avgRating: '4.8',
      disputeRate: '0.8%',
      refundRate: '2.1%',
      qnaResponse: '4.2hr',
      fulfilmentSpeed: '18hr',
    },
    products: [
      {
        id: 'PRD-1',
        name: 'Grain-Free Salmon Kitten Pouches',
        sku: 'PC-KIT-001',
        category: 'Fish',
        price: 4.99,
        stock: 2840,
        unitsSold: 2998,
        revenue: 42399,
        status: 'Live',
        vetApproved: false,
      },
      {
        id: 'PRD-2',
        name: 'Adult Dog Dry Food 5kg',
        sku: 'PC-KIT-002',
        category: 'Dog',
        price: 24.99,
        stock: 1234,
        unitsSold: 1120,
        revenue: 42399,
        status: 'Out of Stock',
        vetApproved: true,
      },
      {
        id: 'PRD-3',
        name: 'Puppy Starter Pack',
        sku: 'PC-KIT-003',
        category: 'Horses',
        price: 4.99,
        stock: 980,
        unitsSold: 2908,
        revenue: 42399,
        status: 'Discontinued',
        vetApproved: false,
      },
      {
        id: 'PRD-4',
        name: 'Adult Dog Dry Food 5kg',
        sku: 'PC-KIT-004',
        category: 'Fish',
        price: 4.99,
        stock: 0,
        unitsSold: 120,
        revenue: 42399,
        status: 'Live',
        vetApproved: true,
      },
      {
        id: 'PRD-5',
        name: 'Puppy Starter Pack',
        sku: 'PC-KIT-005',
        category: 'Small Animals',
        price: 24.99,
        stock: 345,
        unitsSold: 567,
        revenue: 42399,
        status: 'Live',
        vetApproved: false,
      },
      {
        id: 'PRD-6',
        name: 'Puppy Starter Pack',
        sku: 'PC-KIT-006',
        category: 'Reptiles',
        price: 4.99,
        stock: 456,
        unitsSold: 2908,
        revenue: 42399,
        status: 'Discontinued',
        vetApproved: false,
      },
      {
        id: 'PRD-7',
        name: 'Grain-Free Salmon Kitten Pouches',
        sku: 'PC-KIT-007',
        category: 'Dog',
        price: 4.99,
        stock: 0,
        unitsSold: 786,
        revenue: 42399,
        status: 'Live',
        vetApproved: false,
      },
      {
        id: 'PRD-8',
        name: 'Grain-Free Salmon Kitten Pouches',
        sku: 'PC-KIT-008',
        category: 'Cat',
        price: 4.99,
        stock: 0,
        unitsSold: 1248,
        revenue: 42399,
        status: 'Out of Stock',
        vetApproved: false,
      },
    ],
    recentOrders: [
      { id: 'ORD-88421', buyer: 'Emma Wilson', amount: 1278, status: 'Delivered', date: '2024-04-23' },
      { id: 'ORD-88422', buyer: 'Emma Wilson', amount: 1278, status: 'Dispatched', date: '2024-04-23' },
      { id: 'ORD-88423', buyer: 'Emma Wilson', amount: 1278, status: 'Processing', date: '2024-04-23' },
      { id: 'ORD-88424', buyer: 'Emma Wilson', amount: 1278, status: 'Delivered', date: '2024-04-23' },
      { id: 'ORD-88425', buyer: 'Emma Wilson', amount: 1278, status: 'Delivered', date: '2024-04-23' },
    ],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '50',
      canUsePromotions: true,
      canUseSponsored: false,
      canUseVetApproved: false,
      featureOnHomepage: false,
      adminNote: 'Top performing brand. Priority support. Renewal due Q3 2024.',
    },
  },
  {
    id: 'BRD-002',
    name: 'Paws & Claws Co.',
    status: 'Suspended',
    tier: 'Standard',
    verified: true,
    vetApproved: true,
    subscriptions: false,
    location: 'Manchester',
    categories: ['Small Animals'],
    skusLive: 120,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 1120,
    subscribers: 120,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456790',
      companiesHouseNo: '12345679',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2011',
      contactName: 'Oliver Bennett',
      email: 'oliver@wildpawsnaturals.co.uk',
      phone: '+44 7891 111222',
      role: 'Operations Lead',
      addressLine1: '18 Deansgate',
      addressLine2: 'City Centre',
      postalCode: 'M3 1LQ',
      country: 'United Kingdom',
      description: 'Natural pet care and enrichment supplies for UK households.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '24 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Manchester, UK',
    },
    overviewStats: {
      tier: 'Standard',
      liveSkus: 120,
      thisMonthGmv: 31400,
      totalCommission: 14200,
      avgRating: '4.5',
      disputeRate: '1.4%',
      refundRate: '2.9%',
      qnaResponse: '6.0hr',
      fulfilmentSpeed: '24hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '35',
      canUsePromotions: false,
      canUseSponsored: false,
      canUseVetApproved: true,
      featureOnHomepage: false,
      adminNote: 'Account under suspension review.',
    },
  },
  {
    id: 'BRD-003',
    name: 'Paws & Claws Co.',
    status: 'In Review',
    tier: 'Premium',
    verified: true,
    vetApproved: true,
    subscriptions: true,
    location: 'Bristol',
    categories: ['Horses', 'Reptiles', 'Dogs'],
    skusLive: 28,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 2908,
    subscribers: 2308,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456791',
      companiesHouseNo: '12345680',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2015',
      contactName: 'Hannah Clarke',
      email: 'hannah@wildpawsnaturals.co.uk',
      phone: '+44 7891 333444',
      role: 'Director',
      addressLine1: '45 Station Road',
      addressLine2: 'Harbourside',
      postalCode: 'BS1 6TR',
      country: 'United Kingdom',
      description: 'Specialist pet nutrition and habitat collections.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '16 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Bristol, UK',
    },
    overviewStats: {
      tier: 'Premium',
      liveSkus: 86,
      thisMonthGmv: 29800,
      totalCommission: 11800,
      avgRating: '4.7',
      disputeRate: '0.6%',
      refundRate: '1.8%',
      qnaResponse: '3.5hr',
      fulfilmentSpeed: '16hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '50',
      canUsePromotions: true,
      canUseSponsored: true,
      canUseVetApproved: true,
      featureOnHomepage: false,
      adminNote: 'Verification documents approved.',
    },
  },
  {
    id: 'BRD-004',
    name: 'Paws & Claws Co.',
    status: 'Live',
    tier: 'Standard',
    verified: true,
    vetApproved: false,
    subscriptions: false,
    location: 'Edinburgh',
    categories: ['Fish'],
    skusLive: 120,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 120,
    subscribers: 76,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456792',
      companiesHouseNo: '12345681',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2018',
      contactName: 'Callum Reid',
      email: 'callum@wildpawsnaturals.co.uk',
      phone: '+44 7891 555666',
      role: 'Founder',
      addressLine1: '12 Princes Street',
      addressLine2: 'New Town',
      postalCode: 'EH2 2AN',
      country: 'United Kingdom',
      description: 'Aquatics and filtration essentials for pet owners.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '20 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Edinburgh, UK',
    },
    overviewStats: {
      tier: 'Standard',
      liveSkus: 64,
      thisMonthGmv: 19400,
      totalCommission: 8100,
      avgRating: '4.6',
      disputeRate: '0.9%',
      refundRate: '1.5%',
      qnaResponse: '5.0hr',
      fulfilmentSpeed: '20hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '40',
      canUsePromotions: true,
      canUseSponsored: false,
      canUseVetApproved: false,
      featureOnHomepage: false,
      adminNote: '',
    },
  },
  {
    id: 'BRD-005',
    name: 'Paws & Claws Co.',
    status: 'Live',
    tier: 'Premium',
    verified: true,
    vetApproved: true,
    subscriptions: true,
    location: 'Birmingham',
    categories: ['Dogs', 'Horses'],
    skusLive: 120,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 567,
    subscribers: 347,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456793',
      companiesHouseNo: '12345682',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2014',
      contactName: 'Priya Patel',
      email: 'priya@wildpawsnaturals.co.uk',
      phone: '+44 7891 777888',
      role: 'Director',
      addressLine1: '5 Bull Street',
      addressLine2: 'Colmore',
      postalCode: 'B4 6AF',
      country: 'United Kingdom',
      description: 'Canine and equine wellness nutrition.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '18 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Birmingham, UK',
    },
    overviewStats: {
      tier: 'Premium',
      liveSkus: 95,
      thisMonthGmv: 35600,
      totalCommission: 15100,
      avgRating: '4.9',
      disputeRate: '0.4%',
      refundRate: '1.2%',
      qnaResponse: '2.8hr',
      fulfilmentSpeed: '18hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '60',
      canUsePromotions: true,
      canUseSponsored: true,
      canUseVetApproved: true,
      featureOnHomepage: true,
      adminNote: '',
    },
  },
  {
    id: 'BRD-006',
    name: 'Paws & Claws Co.',
    status: 'Paused',
    tier: 'Standard',
    verified: false,
    vetApproved: false,
    subscriptions: false,
    location: 'Leeds',
    categories: ['Dogs'],
    skusLive: 28,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 2908,
    subscribers: 267,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456794',
      companiesHouseNo: '12345683',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2020',
      contactName: 'Liam Taylor',
      email: 'liam@wildpawsnaturals.co.uk',
      phone: '+44 7891 999000',
      role: 'Manager',
      addressLine1: '27 Albion Street',
      addressLine2: 'Leeds',
      postalCode: 'LS1 5AT',
      country: 'United Kingdom',
      description: 'Temporarily paused brand inventory.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '22 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Leeds, UK',
    },
    overviewStats: {
      tier: 'Standard',
      liveSkus: 28,
      thisMonthGmv: 12000,
      totalCommission: 4900,
      avgRating: '4.4',
      disputeRate: '1.1%',
      refundRate: '2.0%',
      qnaResponse: '5.5hr',
      fulfilmentSpeed: '22hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '30',
      canUsePromotions: false,
      canUseSponsored: false,
      canUseVetApproved: false,
      featureOnHomepage: false,
      adminNote: '',
    },
  },
  {
    id: 'BRD-007',
    name: 'Paws & Claws Co.',
    status: 'Paused',
    tier: 'Premium',
    verified: true,
    vetApproved: true,
    subscriptions: true,
    location: 'Liverpool',
    categories: ['Birds'],
    skusLive: 120,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 786,
    subscribers: 34,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456795',
      companiesHouseNo: '12345684',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2017',
      contactName: 'Chloe Evans',
      email: 'chloe@wildpawsnaturals.co.uk',
      phone: '+44 7891 222999',
      role: 'Director',
      addressLine1: '60 Bold Street',
      addressLine2: 'Liverpool',
      postalCode: 'L1 4EA',
      country: 'United Kingdom',
      description: 'Bird care and seed blends.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '19 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Liverpool, UK',
    },
    overviewStats: {
      tier: 'Premium',
      liveSkus: 52,
      thisMonthGmv: 17500,
      totalCommission: 7400,
      avgRating: '4.7',
      disputeRate: '0.7%',
      refundRate: '1.6%',
      qnaResponse: '4.0hr',
      fulfilmentSpeed: '19hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '50',
      canUsePromotions: true,
      canUseSponsored: false,
      canUseVetApproved: true,
      featureOnHomepage: false,
      adminNote: '',
    },
  },
  {
    id: 'BRD-008',
    name: 'Paws & Claws Co.',
    status: 'Terminated',
    tier: 'Standard',
    verified: false,
    vetApproved: false,
    subscriptions: false,
    location: 'Sheffield',
    categories: ['Horses'],
    skusLive: 28,
    lifetimeGmv: 248400,
    thirtyDayGmv: 48400,
    orders: 1248,
    subscribers: 456,
    profile: {
      brandName: 'WildPaws Naturals',
      legalName: 'WildPaws Naturals Ltd',
      businessType: 'Limited Company',
      vatNumber: 'GB123456796',
      companiesHouseNo: '12345685',
      website: 'www.pawsandclaws.co.uk',
      instagram: '@pawsandclawsco',
      yearFounded: '2013',
      contactName: 'George Hall',
      email: 'george@wildpawsnaturals.co.uk',
      phone: '+44 7891 444111',
      role: 'Director',
      addressLine1: '9 Fargate',
      addressLine2: 'Sheffield',
      postalCode: 'S1 2HE',
      country: 'United Kingdom',
      description: 'Archived brand account.',
      fulfilmentMethod: 'Self-fulfilled',
      avgDispatchTime: '24 hrs',
      returnPolicy: '30 days',
      warehouseLocation: 'Sheffield, UK',
    },
    overviewStats: {
      tier: 'Standard',
      liveSkus: 0,
      thisMonthGmv: 0,
      totalCommission: 0,
      avgRating: '4.2',
      disputeRate: '2.0%',
      refundRate: '3.4%',
      qnaResponse: '8.0hr',
      fulfilmentSpeed: '24hr',
    },
    products: [],
    recentOrders: [],
    settings: {
      commissionRate: '9',
      payoutHoldDays: '7',
      maxDailySponsoredBid: '0',
      canUsePromotions: false,
      canUseSponsored: false,
      canUseVetApproved: false,
      featureOnHomepage: false,
      adminNote: 'Account terminated.',
    },
  },
]

const BRAND_ORDERS_DATA = [
  { id: 'ORD-88421', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Grain-Free Salmon Kitten Pouches', items: 2, total: 42.0, status: 'Delivered' },
  { id: 'ORD-88422', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Adult Dog Dry Food 5kg', items: 1, total: 34.0, status: 'Refunded' },
  { id: 'ORD-88423', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Puppy Starter Pack', items: 9, total: 34.99, status: 'Dispatched' },
  { id: 'ORD-88424', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Adult Dog Dry Food 5kg', items: 6, total: 42.0, status: 'Delivered' },
  { id: 'ORD-88425', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Puppy Starter Pack', items: 4, total: 42.0, status: 'Delivered' },
  { id: 'ORD-88426', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Puppy Starter Pack', items: 6, total: 42.0, status: 'Processing' },
  { id: 'ORD-88427', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Grain-Free Salmon Kitten Pouches', items: 5, total: 42.0, status: 'Delivered' },
  { id: 'ORD-88428', date: '2024-04-18', buyer: 'Emma Wilson', buyerId: 'BUY-00421', product: 'Grain-Free Salmon Kitten Pouches', items: 3, total: 34.0, status: 'Dispatched' },
]

const BRAND_PAYOUT_HISTORY = Array.from({ length: 8 }, (_, idx) => ({
  rowKey: `pay-${idx}`,
  id: 'PAY-0421',
  period: '1–15 April 2024',
  grossGmv: 24180,
  commission: -2176,
  netPayout: 22004,
  paidOn: '2024-04-18',
  status: 'Paid',
  method: 'Bank Transfer',
}))

const INITIAL_BRAND_REVIEWS = [
  {
    id: 'REV-1',
    rating: 5,
    status: 'Public',
    title: 'My cats absolutely love these!',
    meta: 'Emma Wilson · Grain-Free Salmon Kitten Pouches · 2024-04-10',
    body: 'Switched to these pouches 3 months ago and my two cats have never been happier. Great quality, no artificial ingredients.',
    helpful: 24,
  },
  {
    id: 'REV-2',
    rating: 5,
    status: 'Public',
    title: 'My cats absolutely love these!',
    meta: 'Emma Wilson · Grain-Free Salmon Kitten Pouches · 2024-04-10',
    body: 'Switched to these pouches 3 months ago and my two cats have never been happier. Great quality, no artificial ingredients.',
    helpful: 24,
  },
  {
    id: 'REV-3',
    rating: 1,
    status: 'Flagged',
    title: 'Terrible quality, nothing like photos',
    meta: 'Charlotte Hughes · Dog Dental Chews 30pk · 2024-03-16',
    body: 'Completely misleading product photos. The chews were tiny and my dog ignored them. Waste of money. Requesting refund.',
    helpful: 2,
  },
  {
    id: 'REV-4',
    rating: 5,
    status: 'Published',
    title: 'Noticeable improvement in 2 weeks',
    meta: 'George Thompson · Vet-Approved Joint Supplement · 2024-02-28',
    body: "My 8-year-old beagle was struggling with stairs. After 2 weeks of these supplements, he's much more mobile.",
    helpful: 24,
  },
]

const INITIAL_BRAND_DISPUTES = [
  {
    id: 'DIS-001',
    orderId: 'ORD-67890',
    status: 'Public',
    amount: 41.98,
    title: 'Items not as described - product quality significantly below expectations',
    buyer: 'George Thompson',
    opened: '2024-03-14',
    resolved: '2024-03-16',
    admin: 'Sarah K.',
    outcome: 'Full refund issued',
  },
  {
    id: 'DIS-002',
    orderId: 'ORD-67890',
    status: 'Public',
    amount: 41.98,
    title: 'Items not as described - product quality significantly below expectations',
    buyer: 'George Thompson',
    opened: '2024-03-14',
    resolved: '2024-03-16',
    admin: 'Sarah K.',
    outcome: 'Full refund issued',
  },
  {
    id: 'DIS-003',
    orderId: 'ORD-85210',
    status: 'Escalated',
    amount: 41.98,
    title: 'Order never arrived - tracking shows delivered but buyer denies receipt',
    buyer: 'Liam Johnson',
    opened: '2024-02-28',
    resolved: null,
    admin: 'Sarah K.',
    outcome: '',
  },
]

const INITIAL_PLACEMENTS = [
  {
    id: 'PLC-1',
    state: 'held',
    title: 'Search Top Spot',
    badge: 'Search Results Page',
    competition: 'High Competition',
    description:
      'The #1 sponsored result when shoppers search on PetHut. Highest visibility placement on the entire platform.',
    avgImpressions: '48,000/mo',
    avgConversion: '4.2%',
    productName: 'Premium Dog Dental Chews 30pk',
    heldSince: '2024-04-10',
    dailyFee: '£14.00/day',
    totalSpend: 196,
    metrics: [
      { label: 'Total Spend', value: '22,400' },
      { label: 'Clicks', value: '940' },
      { label: 'Conversions', value: '39' },
    ],
    history: [
      '2024-04-10 — Spot won with £14.00/day bid',
      '2024-04-17 — Weekly spend audit passed (£98.00)',
    ],
  },
  {
    id: 'PLC-2',
    state: 'outbid',
    title: 'Home Page Hero Banner',
    badge: 'Homepage',
    competition: 'High Competition',
    description:
      'Featured product banner on the PetHut Homepage. Seen by every visitor before they even search',
    avgImpressions: '72,000/mo',
    avgConversion: '2.8%',
    holderName: 'NaturePet UK',
    holderProduct: 'Raw Freeze-Dry Dog Food',
    theirBid: '£28.00/day',
    minToTake: '£38.00/day',
    yourLastBid: '£22.00/day',
    metrics: [
      { label: 'Impressions Earned', value: '12,200' },
      { label: 'Clicks', value: '399' },
      { label: 'Conversions', value: '11' },
    ],
    history: [
      '2024-04-12 — Outbid by NaturePet UK (£28.00/day)',
      '2024-04-05 — Previous bid placed at £22.00/day',
    ],
  },
  {
    id: 'PLC-3',
    state: 'available',
    title: 'Dog Food Category — Top',
    badge: 'Dog Food Category',
    competition: 'Medium competition',
    description:
      'Top featured product on the Dog Food category page. Targeted to buyers actively browsing dog food.',
    avgImpressions: '22,000/mo',
    avgConversion: '3.8%',
    startingFee: '£5.00/day',
    history: ['2024-04-01 — Placement opened for bidding'],
  },
  {
    id: 'PLC-4',
    state: 'available',
    title: 'Basket Upsell Spot',
    badge: 'Basket / Checkout Page',
    competition: 'Medium competition',
    description:
      'Shown to shoppers right before they checkout. Highest purchase intent of any placement.',
    avgImpressions: '19,000/mo',
    avgConversion: '5.1%',
    startingFee: '£8.00/day',
    history: ['2024-04-01 — Placement opened for bidding'],
  },
]

const INITIAL_MESSAGES = [
  {
    id: 'MSG-1',
    sender: 'admin',
    author: 'Admin (Sarah K.)',
    timestamp: '2024-04-10 10:14',
    text: 'Congratulations on your outstanding Q1 performance! Your metrics have been excellent this quarter',
  },
  {
    id: 'MSG-2',
    sender: 'brand',
    author: 'Paws & Claws Co.',
    timestamp: '2024-04-10 10:14',
    text: 'Congratulations on your outstanding Q1 performance! Your metrics have been excellent this quarter',
  },
  {
    id: 'MSG-3',
    sender: 'admin',
    author: 'Admin (Sarah K.)',
    timestamp: '2024-04-10 10:14',
    text: 'Congratulations on your outstanding Q1 performance! Your metrics have been excellent this quarter',
  },
  {
    id: 'MSG-4',
    sender: 'brand',
    author: 'Paws & Claws Co.',
    timestamp: '2024-04-10 10:14',
    text: 'Congratulations on your outstanding Q1 performance! Your metrics have been excellent this quarter',
  },
  {
    id: 'MSG-5',
    sender: 'admin',
    author: 'Admin (Sarah K.)',
    timestamp: '2024-04-10 10:14',
    text: 'Congratulations on your outstanding Q1 performance! Your metrics have been excellent this quarter',
  },
  {
    id: 'MSG-6',
    sender: 'brand',
    author: 'Paws & Claws Co.',
    timestamp: '2024-04-10 10:14',
    text: 'Congratulations on your outstanding Q1 performance! Your metrics have been excellent this quarter',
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

const LOCATIONS = [
  'All Locations',
  'London',
  'Manchester',
  'Bristol',
  'Edinburgh',
  'Birmingham',
  'Leeds',
  'Liverpool',
  'Sheffield',
]

const ORDER_STATUS_OPTIONS = [
  'All',
  'Delivered',
  'Dispatched',
  'Processing',
  'Refunded',
  'Cancelled',
]

const DETAIL_TABS = [
  { id: 'overview', label: 'Overview', ready: true },
  { id: 'profile', label: 'Profile', ready: true },
  { id: 'products', label: 'Products', ready: true },
  { id: 'orders', label: 'Orders', ready: true },
  { id: 'financial', label: 'Financial', ready: true },
  { id: 'reviews', label: 'Reviews & Q&A', ready: true },
  { id: 'disputes', label: 'Disputes', ready: true },
  { id: 'sponsored', label: 'Sponsored Activity', ready: true },
  { id: 'communications', label: 'Communications', ready: true },
  { id: 'settings', label: 'Admin Settings', ready: true },
]

const BRAND_STATUS_STYLES = {
  Live: 'bg-emerald-50 text-emerald-600',
  Paused: 'bg-gray-100 text-third',
  Suspended: 'bg-red-50 text-red-500',
  Terminated: 'bg-slate-100 text-slate-600',
  'In Review': 'bg-amber-50 text-amber-600',
  'Setup Incomplete': 'bg-orange-50 text-primary',
}

const PRODUCT_STATUS_STYLES = {
  Live: 'bg-emerald-50 text-emerald-600',
  'Out of Stock': 'bg-red-50 text-red-500',
  Discontinued: 'bg-gray-100 text-third',
  Paused: 'bg-amber-50 text-amber-600',
}

const ORDER_STATUS_STYLES = {
  Delivered: 'bg-emerald-50 text-emerald-600',
  Dispatched: 'bg-blue-50 text-blue-600',
  Processing: 'bg-amber-50 text-amber-600',
  Refunded: 'bg-red-50 text-red-500',
  Cancelled: 'bg-gray-100 text-third',
}

const REVIEW_STATUS_STYLES = {
  Public: 'bg-emerald-50 text-emerald-600',
  Published: 'bg-emerald-50 text-emerald-600',
  Flagged: 'bg-red-50 text-red-500',
  Removed: 'bg-gray-100 text-third',
}

const DISPUTE_STATUS_STYLES = {
  Public: 'bg-emerald-50 text-emerald-600',
  Resolved: 'bg-emerald-50 text-emerald-600',
  Escalated: 'bg-red-50 text-red-500',
}

export default function Page() {
  const [brands, setBrands] = useState(INITIAL_BRANDS)
  const [activeStatusTab, setActiveStatusTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [catOpen, setCatOpen] = useState(false)
  const [locOpen, setLocOpen] = useState(false)
  const [onlyVerified, setOnlyVerified] = useState(false)
  const [onlyVetApproved, setOnlyVetApproved] = useState(false)
  const [onlySubscriptions, setOnlySubscriptions] = useState(false)
  const [selectedIds, setSelectedIds] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  // Detail view state
  const [selectedBrandId, setSelectedBrandId] = useState(null)
  const [activeDetailTab, setActiveDetailTab] = useState('overview')
  const [productSearch, setProductSearch] = useState('')
  const [productStatusFilter, setProductStatusFilter] = useState('All')
  const [productStatusOpen, setProductStatusOpen] = useState(false)

  // Orders tab state
  const [orderSearch, setOrderSearch] = useState('')
  const [orderStatusFilter, setOrderStatusFilter] = useState('All')
  const [orderStatusOpen, setOrderStatusOpen] = useState(false)
  const [orderPage, setOrderPage] = useState(1)

  // Reviews & Disputes tab state
  const [brandReviews, setBrandReviews] = useState(INITIAL_BRAND_REVIEWS)
  const [brandDisputes, setBrandDisputes] = useState(INITIAL_BRAND_DISPUTES)

  // Sponsored Activity tab state
  const [placementSubTab, setPlacementSubTab] = useState('all')
  const [placements, setPlacements] = useState(INITIAL_PLACEMENTS)
  const [maxDailyBidCap, setMaxDailyBidCap] = useState('50')
  const [sponsoredAccessEnabled, setSponsoredAccessEnabled] = useState(true)
  const [historyPlacement, setHistoryPlacement] = useState(null)
  const [managePlacementModal, setManagePlacementModal] = useState(null)
  const [bidInput, setBidInput] = useState('')

  // Communications tab state
  const [threadMessages, setThreadMessages] = useState(INITIAL_MESSAGES)
  const [threadDraft, setThreadDraft] = useState('')
  const threadEndRef = useRef(null)

  // Admin Settings tab state
  const [settingsForm, setSettingsForm] = useState(INITIAL_BRANDS[0].settings)

  const [messageModalBrand, setMessageModalBrand] = useState(null)
  const [messageText, setMessageText] = useState('')
  const [toastMsg, setToastMsg] = useState('')

  const filterRef = useRef(null)
  const productFilterRef = useRef(null)
  const orderFilterRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setCatOpen(false)
        setLocOpen(false)
      }
      if (productFilterRef.current && !productFilterRef.current.contains(e.target)) {
        setProductStatusOpen(false)
      }
      if (orderFilterRef.current && !orderFilterRef.current.contains(e.target)) {
        setOrderStatusOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  useEffect(() => {
    if (activeDetailTab === 'communications') {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [activeDetailTab, threadMessages.length])

  const showToast = (msg) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(''), 3500)
  }

  const selectedBrand = useMemo(
    () => brands.find((b) => b.id === selectedBrandId) || null,
    [brands, selectedBrandId]
  )

  const statusCounts = useMemo(() => {
    return {
      All: brands.length,
      Live: brands.filter((b) => b.status === 'Live').length,
      Paused: brands.filter((b) => b.status === 'Paused').length,
      Suspended: brands.filter((b) => b.status === 'Suspended').length,
      Terminated: brands.filter((b) => b.status === 'Terminated').length,
      'Setup Incomplete': brands.filter((b) => b.status === 'Setup Incomplete').length,
    }
  }, [brands])

  const filteredBrands = useMemo(() => {
    return brands.filter((b) => {
      if (activeStatusTab !== 'All' && b.status !== activeStatusTab) return false
      if (selectedCategory !== 'All Categories' && !b.categories.includes(selectedCategory)) {
        return false
      }
      if (selectedLocation !== 'All Locations' && b.location !== selectedLocation) return false
      if (onlyVerified && !b.verified) return false
      if (onlyVetApproved && !b.vetApproved) return false
      if (onlySubscriptions && !b.subscriptions) return false
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase()
        const hit =
          b.name.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          b.location.toLowerCase().includes(q)
        if (!hit) return false
      }
      return true
    })
  }, [
    brands,
    activeStatusTab,
    selectedCategory,
    selectedLocation,
    onlyVerified,
    onlyVetApproved,
    onlySubscriptions,
    searchQuery,
  ])

  const ITEMS_PER_PAGE = 8
  const totalPages = Math.max(1, Math.ceil(filteredBrands.length / ITEMS_PER_PAGE))
  const paginatedBrands = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredBrands.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredBrands, currentPage])

  const toggleSelectAll = () => {
    const ids = paginatedBrands.map((b) => b.id)
    const allChecked = ids.length > 0 && ids.every((id) => selectedIds.includes(id))
    if (allChecked) {
      setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...ids])))
    }
  }

  const toggleRowSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleExportCsv = () => {
    const headers = ['ID', 'Brand', 'Status', 'Categories', 'SKUs Live', 'Lifetime GMV', '30d GMV', 'Orders', 'Subscribers']
    const rows = filteredBrands.map((b) => [
      b.id,
      `"${b.name}"`,
      b.status,
      `"${b.categories.join(', ')}"`,
      b.skusLive,
      b.lifetimeGmv,
      b.thirtyDayGmv,
      b.orders,
      b.subscribers,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'all-brands.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const openBrandDetail = (brandId, tab = 'overview') => {
    const target = brands.find((b) => b.id === brandId)
    setSelectedBrandId(brandId)
    setActiveDetailTab(tab)
    setProductSearch('')
    setProductStatusFilter('All')
    setOrderSearch('')
    setOrderStatusFilter('All')
    setOrderPage(1)
    setPlacementSubTab('all')
    if (target?.settings) {
      setSettingsForm(target.settings)
      setMaxDailyBidCap(target.settings.maxDailySponsoredBid || '50')
      setSponsoredAccessEnabled(Boolean(target.settings.canUseSponsored))
    }
  }

  const handleToggleProductPause = (brandId, productId) => {
    setBrands((prev) =>
      prev.map((b) => {
        if (b.id !== brandId) return b
        return {
          ...b,
          products: b.products.map((p) => {
            if (p.id !== productId) return p
            const nextStatus = p.status === 'Paused' ? 'Live' : 'Paused'
            return { ...p, status: nextStatus }
          }),
        }
      })
    )
    showToast('Product status updated.')
  }

  const filteredProducts = useMemo(() => {
    if (!selectedBrand) return []
    return selectedBrand.products.filter((p) => {
      if (productStatusFilter !== 'All' && p.status !== productStatusFilter) return false
      if (productSearch.trim()) {
        const q = productSearch.trim().toLowerCase()
        return (
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [selectedBrand, productSearch, productStatusFilter])

  const productStats = useMemo(() => {
    if (!selectedBrand) return { total: 0, live: 0, outOfStock: 0, vetApproved: 0 }
    const prods = selectedBrand.products
    return {
      total: prods.length || 7,
      live: prods.filter((p) => p.status === 'Live').length || 5,
      outOfStock: prods.filter((p) => p.status === 'Out of Stock').length || 1,
      vetApproved: prods.filter((p) => p.vetApproved).length || 3,
    }
  }, [selectedBrand])

  const filteredBrandOrders = useMemo(() => {
    return BRAND_ORDERS_DATA.filter((o) => {
      if (orderStatusFilter !== 'All' && o.status !== orderStatusFilter) return false
      if (orderSearch.trim()) {
        const q = orderSearch.trim().toLowerCase()
        return (
          o.id.toLowerCase().includes(q) ||
          o.buyer.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [orderSearch, orderStatusFilter])

  const brandOrderRevenue = useMemo(
    () => filteredBrandOrders.reduce((sum, o) => sum + o.total, 0),
    [filteredBrandOrders]
  )

  const handleExportPayoutHistory = () => {
    const headers = ['Payout ID', 'Period', 'Gross GMV', 'Commission (9%)', 'Net Payout', 'Paid On', 'Status', 'Method']
    const rows = BRAND_PAYOUT_HISTORY.map((p) => [
      p.id,
      `"${p.period}"`,
      p.grossGmv,
      p.commission,
      p.netPayout,
      p.paidOn,
      p.status,
      `"${p.method}"`,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${selectedBrand?.id || 'brand'}-payout-history.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Payout history exported.')
  }

  const updateBrandReviewStatus = (id, status) => {
    setBrandReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    showToast(`Review marked as ${status}.`)
  }

  const resolveBrandDispute = (id, outcome) => {
    setBrandDisputes((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: 'Resolved',
              resolved: '2026-12-30',
              outcome,
            }
          : d
      )
    )
    showToast(`Dispute ${id} resolved (${outcome}).`)
  }

  // Sponsored Activity handlers
  const heldCount = useMemo(
    () => placements.filter((p) => p.state === 'held').length,
    [placements]
  )
  const outbidCount = useMemo(
    () => placements.filter((p) => p.state === 'outbid').length,
    [placements]
  )
  const visiblePlacements = useMemo(() => {
    if (placementSubTab === 'held') return placements.filter((p) => p.state === 'held')
    if (placementSubTab === 'outbid') return placements.filter((p) => p.state === 'outbid')
    if (placementSubTab === 'available') return placements.filter((p) => p.state === 'available')
    return placements
  }, [placements, placementSubTab])

  const handleRevokeSpot = (id) => {
    setPlacements((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              state: 'available',
              startingFee: p.dailyFee || p.startingFee || '£10.00/day',
              history: [`2026-12-30 — Spot revoked by admin`, ...(p.history || [])],
            }
          : p
      )
    )
    showToast('Placement revoked and returned to Available.')
  }

  const handleCounterBid = (placement) => {
    const nextBid = placement.minToTake || '£38.00/day'
    setPlacements((prev) =>
      prev.map((p) =>
        p.id === placement.id
          ? {
              ...p,
              state: 'held',
              productName: placement.holderProduct || 'Featured Brand Product',
              heldSince: '2026-12-30',
              dailyFee: nextBid,
              totalSpend: p.totalSpend || 220,
              metrics: p.metrics || [
                { label: 'Total Spend', value: '12,200' },
                { label: 'Clicks', value: '399' },
                { label: 'Conversions', value: '11' },
              ],
              history: [`2026-12-30 — Counter-bid won at ${nextBid}`, ...(p.history || [])],
            }
          : p
      )
    )
    showToast(`Counter-bid placed. Brand now holds ${placement.title}.`)
  }

  const handleDismissAlert = (id) => {
    setPlacements((prev) => prev.filter((p) => p.id !== id))
    showToast('Outbid alert dismissed.')
  }

  const handleClaimSpot = (placement) => {
    if (!sponsoredAccessEnabled) {
      showToast('Enable Sponsored Access first to claim placements.')
      return
    }
    setPlacements((prev) =>
      prev.map((p) =>
        p.id === placement.id
          ? {
              ...p,
              state: 'held',
              productName: 'Grain-Free Salmon Kitten Pouches',
              heldSince: '2026-12-30',
              dailyFee: placement.startingFee || '£8.00/day',
              totalSpend: 0,
              metrics: [
                { label: 'Total Spend', value: '0' },
                { label: 'Clicks', value: '0' },
                { label: 'Conversions', value: '0' },
              ],
              history: [
                `2026-12-30 — Claimed at ${placement.startingFee || '£8.00/day'}`,
                ...(p.history || []),
              ],
            }
          : p
      )
    )
    showToast(`Claimed ${placement.title} for ${selectedBrand?.name || 'brand'}.`)
  }

  const handleSaveBidSettings = () => {
    const num = Number(maxDailyBidCap)
    if (Number.isNaN(num) || num <= 0) {
      showToast('Enter a valid positive Max Daily Bid Cap.')
      return
    }
    showToast(
      `Saved Max Daily Bid Cap (£${num}) & Sponsored Access (${
        sponsoredAccessEnabled ? 'Enabled' : 'Disabled'
      }).`
    )
  }

  const handleRevokeAllPlacements = () => {
    setPlacements((prev) =>
      prev.map((p) => ({
        ...p,
        state: 'available',
        startingFee: p.dailyFee || p.startingFee || '£10.00/day',
        history: ['2026-12-30 — All placements revoked by admin', ...(p.history || [])],
      }))
    )
    showToast('All placements revoked for this brand.')
  }

  // Communications handler
  const handleSendThreadMessage = () => {
    const trimmed = threadDraft.trim()
    if (!trimmed) return
    const now = new Date()
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`

    setThreadMessages((prev) => [
      ...prev,
      {
        id: `MSG-${Date.now()}`,
        sender: 'admin',
        author: 'Admin (Sarah K.)',
        timestamp: stamp,
        text: trimmed,
      },
    ])
    setThreadDraft('')
    showToast(`Message sent to ${selectedBrand?.name || 'brand'}.`)
  }

  // Admin Settings handlers
  const handleSaveAdminSettings = () => {
    if (!selectedBrand) return
    setBrands((prev) =>
      prev.map((b) =>
        b.id === selectedBrand.id
          ? {
              ...b,
              vetApproved: Boolean(settingsForm.canUseVetApproved),
              settings: { ...settingsForm },
            }
          : b
      )
    )
    setSponsoredAccessEnabled(Boolean(settingsForm.canUseSponsored))
    setMaxDailyBidCap(settingsForm.maxDailySponsoredBid || '50')
    showToast(`Admin settings saved for ${selectedBrand.name}.`)
  }

  const handleAdminStatusAction = (nextStatus, label) => {
    if (!selectedBrand) return
    setBrands((prev) =>
      prev.map((b) => (b.id === selectedBrand.id ? { ...b, status: nextStatus } : b))
    )
    showToast(`${label} applied to ${selectedBrand.name}.`)
  }

  const breadcrumbs = selectedBrand
    ? [
        { label: 'Brands', href: '/admin/brands/all-brands' },
        { label: 'All Brands', href: '/admin/brands/all-brands' },
        { label: selectedBrand.name, href: '#' },
      ]
    : [
        { label: 'Brands', href: '/admin/brands/all-brands' },
        { label: 'All Brands', href: '/admin/brands/all-brands' },
      ]

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <AdminNavbar breadcrumbOverride={breadcrumbs} />

      {toastMsg && (
        <div className="mx-3 sm:mx-5 mb-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700">
          {toastMsg}
        </div>
      )}

      {selectedBrand ? (
        /* BRAND DETAIL VIEW */
        <main className="pb-10">
          {/* Top Sub-header */}
          <div className="ml-1 mr-0 bg-white border-y border-l border-gray-200 rounded-none shadow-[0_2px_10px_rgba(0,0,0,0.05)] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 mb-5">
            <h1 className="text-base sm:text-lg font-bold text-sixth">
              {selectedBrand.name}
            </h1>
            <button
              type="button"
              onClick={() => setSelectedBrandId(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-third hover:text-primary hover:border-primary transition cursor-pointer"
            >
              <span>←</span>
              <span>Back to Brands</span>
            </button>
          </div>

          <div className="px-3 sm:px-5 space-y-5">
            {/* Brand Summary Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                  <img src={viewstore.src} alt="" className="w-5 h-5 object-contain" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base sm:text-lg font-bold text-sixth truncate">
                      {selectedBrand.name}
                    </h2>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        BRAND_STATUS_STYLES[selectedBrand.status] || 'bg-gray-100 text-third'
                      }`}
                    >
                      {selectedBrand.status}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-primary">
                      {selectedBrand.tier}
                    </span>
                    {selectedBrand.verified && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-600">
                        Verified
                      </span>
                    )}
                    {selectedBrand.vetApproved && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-50 text-red-500">
                        Vet-Approved
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-third mt-0.5">
                    {selectedBrand.id} · {selectedBrand.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMessageModalBrand(selectedBrand)
                    setMessageText('')
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                >
                  <img src={mail.src} alt="" className="w-3.5 h-3.5 object-contain brightness-0 invert" />
                  <span>Message</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast(`Opening storefront for ${selectedBrand.name}`)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-third hover:text-primary hover:border-primary transition cursor-pointer"
                >
                  <img src={viewstore.src} alt="" className="w-3.5 h-3.5 object-contain" />
                  <span>View Store</span>
                </button>
              </div>
            </div>

            {/* Detail Sub-Navigation Tabs */}
            <div className="flex items-center gap-5 sm:gap-6 border-b border-gray-200 overflow-x-auto no-scrollbar">
              {DETAIL_TABS.map((tab) => {
                const isActive = activeDetailTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDetailTab(tab.id)}
                    className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                      isActive ? 'text-primary' : 'text-third hover:text-primary'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-primary rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeDetailTab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                  {[
                    { label: 'Status', value: selectedBrand.status, cls: 'text-emerald-600' },
                    { label: 'Tier', value: selectedBrand.overviewStats.tier, cls: 'text-primary' },
                    { label: 'Live SKUs', value: selectedBrand.overviewStats.liveSkus, cls: 'text-black' },
                    {
                      label: 'Lifetime GMV',
                      value: `£${selectedBrand.lifetimeGmv.toLocaleString()}`,
                      cls: 'text-black',
                    },
                    {
                      label: 'This Month GMV',
                      value: `£${selectedBrand.overviewStats.thisMonthGmv.toLocaleString()}`,
                      cls: 'text-black',
                    },
                    {
                      label: 'Total Commission',
                      value: `£${selectedBrand.overviewStats.totalCommission.toLocaleString()}`,
                      cls: 'text-black',
                    },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="bg-white border border-gray-200 rounded-2xl p-4"
                    >
                      <p className="text-[11px] text-third">{card.label}</p>
                      <p className={`text-lg font-bold mt-1.5 ${card.cls}`}>{card.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                  {[
                    { label: 'Avg Rating', value: `★ ${selectedBrand.overviewStats.avgRating}` },
                    { label: 'Dispute Rate', value: selectedBrand.overviewStats.disputeRate },
                    { label: 'Refund Rate', value: selectedBrand.overviewStats.refundRate },
                    { label: 'Q&A Response', value: selectedBrand.overviewStats.qnaResponse },
                    { label: 'Fulfilment Speed', value: selectedBrand.overviewStats.fulfilmentSpeed },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="bg-white border border-gray-200 rounded-2xl p-4"
                    >
                      <p className="text-[11px] text-third">{card.label}</p>
                      <p className="text-lg font-bold text-black mt-1.5">{card.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-sixth">Products</h3>
                      <button
                        type="button"
                        onClick={() => setActiveDetailTab('products')}
                        className="text-xs text-primary hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-gray-100 text-[11px] text-third bg-[#fcfcfc]">
                            <th className="py-2.5 px-4">Product</th>
                            <th className="py-2.5 px-3">SKU</th>
                            <th className="py-2.5 px-3">Price</th>
                            <th className="py-2.5 px-3">Stock</th>
                            <th className="py-2.5 px-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {selectedBrand.products.slice(0, 5).map((p) => (
                            <tr key={p.id}>
                              <td className="py-3 px-4 font-medium text-black">{p.name}</td>
                              <td className="py-3 px-3 text-third">{p.sku}</td>
                              <td className="py-3 px-3 font-semibold text-black">£{p.price}</td>
                              <td className="py-3 px-3 text-third">{p.stock}</td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap ${
                                    PRODUCT_STATUS_STYLES[p.status] || 'bg-gray-100 text-third'
                                  }`}
                                >
                                  {p.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-sixth">Recent Orders</h3>
                      <button
                        type="button"
                        onClick={() => setActiveDetailTab('orders')}
                        className="text-xs text-primary hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-gray-100 text-[11px] text-third bg-[#fcfcfc]">
                            <th className="py-2.5 px-4">Order ID</th>
                            <th className="py-2.5 px-3">Buyer</th>
                            <th className="py-2.5 px-3">Amount</th>
                            <th className="py-2.5 px-3">Status</th>
                            <th className="py-2.5 px-4">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {selectedBrand.recentOrders.map((ord) => (
                            <tr key={ord.id}>
                              <td className="py-3 px-4 text-third whitespace-nowrap">{ord.id}</td>
                              <td className="py-3 px-3 font-medium text-black whitespace-nowrap">
                                {ord.buyer}
                              </td>
                              <td className="py-3 px-3 font-semibold text-black">£{ord.amount}</td>
                              <td className="py-3 px-3">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap ${
                                    ORDER_STATUS_STYLES[ord.status] || 'bg-gray-100 text-third'
                                  }`}
                                >
                                  {ord.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-third whitespace-nowrap">{ord.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PROFILE */}
            {activeDetailTab === 'profile' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-5">
                    <h3 className="text-sm font-semibold text-sixth mb-3">Public Profile</h3>
                    <div className="divide-y divide-gray-100 text-xs">
                      {[
                        ['Brand Name', selectedBrand.profile.brandName],
                        ['Legal Business Name', selectedBrand.profile.legalName],
                        ['Business Type', selectedBrand.profile.businessType],
                        ['VAT Number', selectedBrand.profile.vatNumber],
                        ['Companies House No.', selectedBrand.profile.companiesHouseNo],
                        ['Website', selectedBrand.profile.website],
                        ['Instagram', selectedBrand.profile.instagram],
                        ['Year Founded', selectedBrand.profile.yearFounded],
                      ].map(([k, v]) => (
                        <div key={k} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                          <span className="text-third">{k}</span>
                          <span className="sm:col-span-2 font-medium text-black">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                      <h3 className="text-sm font-semibold text-sixth mb-3">Contact Information</h3>
                      <div className="divide-y divide-gray-100 text-xs">
                        {[
                          ['Full Name', selectedBrand.profile.contactName],
                          ['Email', selectedBrand.profile.email],
                          ['Phone', selectedBrand.profile.phone],
                          ['Role', selectedBrand.profile.role],
                        ].map(([k, v]) => (
                          <div key={k} className="py-3 grid grid-cols-3 gap-1">
                            <span className="text-third">{k}</span>
                            <span className="col-span-2 font-medium text-black break-all">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl p-5">
                      <h3 className="text-sm font-semibold text-sixth mb-3">Registered Address</h3>
                      <div className="divide-y divide-gray-100 text-xs">
                        {[
                          ['Line 1', selectedBrand.profile.addressLine1],
                          ['Line 2', selectedBrand.profile.addressLine2],
                          ['Postal Code', selectedBrand.profile.postalCode],
                          ['Country', selectedBrand.profile.country],
                        ].map(([k, v]) => (
                          <div key={k} className="py-3 grid grid-cols-3 gap-1">
                            <span className="text-third">{k}</span>
                            <span className="col-span-2 font-medium text-black">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-sixth mb-2">Brand Description</h3>
                  <p className="text-xs text-third leading-relaxed">
                    {selectedBrand.profile.description}
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-sixth mb-3.5">
                    Fulfilment &amp; Operations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                      ['FULFILMENT METHOD', selectedBrand.profile.fulfilmentMethod],
                      ['AVG DISPATCH TIME', selectedBrand.profile.avgDispatchTime],
                      ['RETURN POLICY', selectedBrand.profile.returnPolicy],
                      ['WAREHOUSE LOCATION', selectedBrand.profile.warehouseLocation],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-xl bg-[#fafafa] border border-gray-100 p-3.5"
                      >
                        <p className="text-[10px] font-medium text-third">{k}</p>
                        <p className="text-xs font-semibold text-black mt-1">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => showToast('Brand profile changes saved.')}
                    className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: PRODUCTS */}
            {activeDetailTab === 'products' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {[
                    { label: 'Total SKUs', value: productStats.total },
                    { label: 'Live', value: productStats.live },
                    { label: 'Out of Stock', value: productStats.outOfStock },
                    { label: 'Vet Approved', value: productStats.vetApproved },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="bg-white border border-gray-200 rounded-2xl p-4"
                    >
                      <p className="text-xl font-bold text-black">{s.value}</p>
                      <p className="text-xs text-third mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div ref={productFilterRef} className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-full sm:w-[270px] h-10 px-4 rounded-xl bg-white border border-gray-200 text-xs text-black placeholder:text-third focus:outline-none focus:border-primary"
                  />

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setProductStatusOpen((prev) => !prev)}
                      className="h-10 min-w-[130px] px-4 rounded-xl bg-white border border-gray-200 flex items-center justify-between gap-2 text-xs font-medium text-black cursor-pointer"
                    >
                      <span>{productStatusFilter}</span>
                      <img
                        src={dropdown.src}
                        alt=""
                        className={`w-3 h-3 object-contain transition-transform ${
                          productStatusOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {productStatusOpen && (
                      <div className="absolute left-0 mt-1.5 w-40 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-40">
                        {['All', 'Live', 'Out of Stock', 'Discontinued', 'Paused'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => {
                              setProductStatusFilter(st)
                              setProductStatusOpen(false)
                            }}
                            className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                              productStatusFilter === st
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
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-gray-200 text-[11px] text-third bg-[#fcfcfc]">
                          <th className="py-3.5 px-5">Product</th>
                          <th className="py-3.5 px-4">SKUs Live</th>
                          <th className="py-3.5 px-4">Category</th>
                          <th className="py-3.5 px-4">Price</th>
                          <th className="py-3.5 px-4">Stock</th>
                          <th className="py-3.5 px-4">Units Sold</th>
                          <th className="py-3.5 px-4">Revenue</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-5 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredProducts.length === 0 ? (
                          <tr>
                            <td colSpan={9} className="py-10 text-center text-third">
                              No products found for this brand/filter.
                            </td>
                          </tr>
                        ) : (
                          filteredProducts.map((prod) => (
                            <tr key={prod.id} className="hover:bg-gray-50/70">
                              <td className="py-3.5 px-5 font-medium text-black">
                                {prod.name}{' '}
                                {prod.vetApproved && (
                                  <span className="text-red-500 ml-1" title="Vet Approved">
                                    ♥
                                  </span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-third">{prod.sku}</td>
                              <td className="py-3.5 px-4">
                                <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-third text-[11px]">
                                  {prod.category}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-black">
                                £{prod.price.toFixed(2)}
                              </td>
                              <td
                                className={`py-3.5 px-4 font-medium ${
                                  prod.stock === 0 ? 'text-red-500' : 'text-emerald-600'
                                }`}
                              >
                                {prod.stock.toLocaleString()}
                              </td>
                              <td className="py-3.5 px-4 text-third">
                                {prod.unitsSold.toLocaleString()}
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-black">
                                £{prod.revenue.toLocaleString()}
                              </td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                                    PRODUCT_STATUS_STYLES[prod.status] || 'bg-gray-100 text-third'
                                  }`}
                                >
                                  {prod.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-5">
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    type="button"
                                    title="Inspect product"
                                    onClick={() => showToast(`Inspecting ${prod.sku}`)}
                                    className="p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
                                  >
                                    <img src={eye.src} alt="View" className="w-4 h-4 object-contain" />
                                  </button>
                                  <button
                                    type="button"
                                    title={prod.status === 'Paused' ? 'Resume' : 'Pause'}
                                    onClick={() => handleToggleProductPause(selectedBrand.id, prod.id)}
                                    className="px-2 py-0.5 rounded-md border border-gray-200 text-[10px] text-third hover:text-primary cursor-pointer"
                                  >
                                    {prod.status === 'Paused' ? 'Resume' : 'Pause'}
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
              </div>
            )}

            {/* TAB 4: ORDERS */}
            {activeDetailTab === 'orders' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{filteredBrandOrders.length}</p>
                    <p className="text-xs text-third mt-0.5">Total Orders</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">£{brandOrderRevenue.toFixed(2)}</p>
                    <p className="text-xs text-third mt-0.5">Revenue (shown)</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {BRAND_ORDERS_DATA.filter((o) => o.status === 'Refunded').length}
                    </p>
                    <p className="text-xs text-third mt-0.5">Refunds</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {BRAND_ORDERS_DATA.filter((o) => o.status === 'Processing').length}
                    </p>
                    <p className="text-xs text-third mt-0.5">Processing</p>
                  </div>
                </div>

                <div ref={orderFilterRef} className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => {
                      setOrderSearch(e.target.value)
                      setOrderPage(1)
                    }}
                    placeholder="Search orders..."
                    className="w-full sm:w-[270px] h-10 px-4 rounded-xl bg-white border border-gray-200 text-xs text-black placeholder:text-third focus:outline-none focus:border-primary"
                  />

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOrderStatusOpen((prev) => !prev)}
                      className={`h-10 min-w-[130px] px-4 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                        orderStatusOpen ? 'border-primary text-black' : 'border-gray-200 text-black'
                      }`}
                    >
                      <span>{orderStatusFilter}</span>
                      <img
                        src={dropdown.src}
                        alt=""
                        className={`w-3 h-3 object-contain transition-transform ${
                          orderStatusOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {orderStatusOpen && (
                      <div className="absolute left-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-40">
                        {ORDER_STATUS_OPTIONS.map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => {
                              setOrderStatusFilter(st)
                              setOrderStatusOpen(false)
                            }}
                            className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                              orderStatusFilter === st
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
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-gray-200 text-[11px] text-third bg-[#fcfcfc]">
                          <th className="py-3.5 px-5">Order ID</th>
                          <th className="py-3.5 px-4">Date</th>
                          <th className="py-3.5 px-4">Buyer</th>
                          <th className="py-3.5 px-4">Product</th>
                          <th className="py-3.5 px-3 text-center">Items</th>
                          <th className="py-3.5 px-4">Total</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-5 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredBrandOrders.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="py-10 text-center text-third">
                              No orders match your filter.
                            </td>
                          </tr>
                        ) : (
                          filteredBrandOrders.map((o) => (
                            <tr key={o.id} className="hover:bg-gray-50/70">
                              <td className="py-3.5 px-5 text-third whitespace-nowrap">{o.id}</td>
                              <td className="py-3.5 px-4 text-third whitespace-nowrap">{o.date}</td>
                              <td className="py-3.5 px-4">
                                <span className="block font-semibold text-black">{o.buyer}</span>
                                <span className="block text-[10px] text-third">{o.buyerId}</span>
                              </td>
                              <td className="py-3.5 px-4 font-medium text-black">{o.product}</td>
                              <td className="py-3.5 px-3 text-center text-third">{o.items}</td>
                              <td className="py-3.5 px-4 font-semibold text-black whitespace-nowrap">
                                £{o.total.toFixed(2)}
                              </td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                                    ORDER_STATUS_STYLES[o.status] || 'bg-gray-100 text-third'
                                  }`}
                                >
                                  {o.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-5 text-center">
                                <button
                                  type="button"
                                  onClick={() => showToast(`Inspecting order ${o.id}`)}
                                  className="p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
                                >
                                  <img src={eye.src} alt="View" className="w-4 h-4 object-contain" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-third">
                  <span>
                    Showing {filteredBrandOrders.length} of {BRAND_ORDERS_DATA.length} orders
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={orderPage === 1}
                      onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                      className="w-7 h-7 rounded-lg border border-gray-200 disabled:opacity-40 cursor-pointer"
                    >
                      &lt;
                    </button>
                    {[1, 2].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setOrderPage(num)}
                        className={`w-7 h-7 rounded-lg font-semibold cursor-pointer ${
                          orderPage === num ? 'bg-primary text-white' : 'hover:bg-gray-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setOrderPage((p) => Math.min(2, p + 1))}
                      className="w-7 h-7 rounded-lg border border-gray-200 cursor-pointer"
                    >
                      &gt;
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: FINANCIAL */}
            {activeDetailTab === 'financial' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      £{selectedBrand.lifetimeGmv.toLocaleString()}
                    </p>
                    <p className="text-xs text-third mt-0.5">Lifetime GMV</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      £{selectedBrand.overviewStats.totalCommission.toLocaleString()}
                    </p>
                    <p className="text-xs text-third mt-0.5">Total Commission Paid</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{settingsForm.commissionRate}%</p>
                    <p className="text-xs text-third mt-0.5">Commission Rate</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{settingsForm.payoutHoldDays} Days</p>
                    <p className="text-xs text-third mt-0.5">Payout Hold Period</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-sm font-bold text-sixth">Payout History</h3>
                    <button
                      type="button"
                      onClick={handleExportPayoutHistory}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                    >
                      <img
                        src={download.src}
                        alt=""
                        className="w-3.5 h-3.5 object-contain brightness-0 invert"
                      />
                      <span>Export</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-gray-200 text-[11px] text-third bg-[#fcfcfc]">
                          <th className="py-3.5 px-5">Payout ID</th>
                          <th className="py-3.5 px-4">Period</th>
                          <th className="py-3.5 px-4">Gross GMV</th>
                          <th className="py-3.5 px-4">Commission ({settingsForm.commissionRate}%)</th>
                          <th className="py-3.5 px-4">Net Payout</th>
                          <th className="py-3.5 px-4">Paid On</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-5">Method</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {BRAND_PAYOUT_HISTORY.map((p) => (
                          <tr key={p.rowKey} className="hover:bg-gray-50/70">
                            <td className="py-3.5 px-5 text-third whitespace-nowrap">{p.id}</td>
                            <td className="py-3.5 px-4 text-third whitespace-nowrap">{p.period}</td>
                            <td className="py-3.5 px-4 font-semibold text-black">
                              £{p.grossGmv.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 font-medium text-red-500">
                              -£{Math.abs(p.commission).toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-emerald-600">
                              £{p.netPayout.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-third whitespace-nowrap">{p.paidOn}</td>
                            <td className="py-3.5 px-4">
                              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-medium">
                                {p.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-third whitespace-nowrap">{p.method}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: REVIEWS & Q&A */}
            {activeDetailTab === 'reviews' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">3.8</p>
                    <p className="text-xs text-third mt-0.5">Avg Rating</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{brandReviews.length}</p>
                    <p className="text-xs text-third mt-0.5">Total Reviews</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {brandReviews.filter((r) => r.status === 'Flagged').length}
                    </p>
                    <p className="text-xs text-third mt-0.5">Flagged</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {brandReviews.filter((r) => r.rating === 5).length}
                    </p>
                    <p className="text-xs text-third mt-0.5">5-Star</p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {brandReviews.map((rev) => {
                    const isFlagged = rev.status === 'Flagged'
                    return (
                      <div
                        key={rev.id}
                        className={`bg-white rounded-2xl p-5 border ${
                          isFlagged ? 'border-red-200 bg-red-50/15' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs tracking-tight text-primary">
                              {'★'.repeat(rev.rating)}
                              <span className="text-gray-200">{'★'.repeat(5 - rev.rating)}</span>
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                                REVIEW_STATUS_STYLES[rev.status] || 'bg-gray-100 text-third'
                              }`}
                            >
                              {rev.status}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs text-third">{rev.helpful} helpful</span>
                            {isFlagged && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => updateBrandReviewStatus(rev.id, 'Removed')}
                                  className="px-3 py-1 rounded-full bg-red-50 text-red-500 text-[11px] font-medium hover:bg-red-100 transition cursor-pointer"
                                >
                                  Remove
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateBrandReviewStatus(rev.id, 'Published')}
                                  className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-medium hover:bg-emerald-100 transition cursor-pointer"
                                >
                                  Approve
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <h4 className="text-sm font-bold text-black mt-2.5">{rev.title}</h4>
                        <p className="text-[11px] text-third mt-0.5">{rev.meta}</p>
                        <p className="text-xs text-third mt-2.5 leading-relaxed">{rev.body}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TAB 7: DISPUTES */}
            {activeDetailTab === 'disputes' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{brandDisputes.length}</p>
                    <p className="text-xs text-third mt-0.5">Total Disputes</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {brandDisputes.filter((d) => d.status !== 'Escalated').length}
                    </p>
                    <p className="text-xs text-third mt-0.5">Resolved</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {brandDisputes.filter((d) => d.status === 'Escalated').length}
                    </p>
                    <p className="text-xs text-third mt-0.5">Escalated</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">
                      {selectedBrand.overviewStats.disputeRate}
                    </p>
                    <p className="text-xs text-third mt-0.5">Dispute Rate</p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {brandDisputes.map((d) => {
                    const isEscalated = d.status === 'Escalated'
                    return (
                      <div
                        key={d.id}
                        className="bg-white border border-gray-200 rounded-2xl p-5 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 text-xs">
                            <span className="font-semibold text-black">{d.id}</span>
                            <span className="text-third">{d.orderId}</span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                                DISPUTE_STATUS_STYLES[d.status] || 'bg-gray-100 text-third'
                              }`}
                            >
                              {d.status}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-black">£{d.amount.toFixed(2)}</span>
                            {isEscalated && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    resolveBrandDispute(d.id, 'Resolved in favour of brand')
                                  }
                                  className="px-3 py-1.5 rounded-full bg-gray-100 text-sixth text-[11px] font-medium hover:bg-gray-200 transition cursor-pointer"
                                >
                                  Resolve Dispute
                                </button>
                                <button
                                  type="button"
                                  onClick={() => resolveBrandDispute(d.id, 'Full refund issued')}
                                  className="px-3 py-1.5 rounded-full bg-red-50 text-red-500 text-[11px] font-medium hover:bg-red-100 transition cursor-pointer"
                                >
                                  Issue Refund
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm font-medium text-black">{d.title}</p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-third pt-1">
                          <span>
                            Buyer: <strong className="text-black font-medium">{d.buyer}</strong>
                          </span>
                          <span>Opened: {d.opened}</span>
                          {d.resolved && <span>Resolved: {d.resolved}</span>}
                          <span>Admin: {d.admin}</span>
                          {d.outcome && (
                            <span className="text-emerald-600 font-medium">
                              Outcome: {d.outcome}
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TAB 8: SPONSORED ACTIVITY */}
            {activeDetailTab === 'sponsored' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{heldCount}</p>
                    <p className="text-xs text-third mt-0.5">Spots Held</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">{outbidCount}</p>
                    <p className="text-xs text-third mt-0.5">Outbid Alerts</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">£284.00</p>
                    <p className="text-xs text-third mt-0.5">Total Ad Spend</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-black">36,600</p>
                    <p className="text-xs text-third mt-0.5">Total Impressions</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-amber-50/50 border border-amber-200/80 px-5 py-4">
                  <p className="text-xs font-semibold text-primary">
                    How Placement Bidding Works
                  </p>
                  <p className="text-xs text-third mt-1 leading-relaxed">
                    Brands bid a daily fee to hold a placement spot. The highest daily bid wins the spot and keeps it until outbid. When outbid, the brand receives an instant alert and can counter bid. Admins can set a max daily bid cap per brand.
                  </p>
                </div>

                <div className="flex items-center gap-6 border-b border-gray-200 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all', label: 'All Placements' },
                    { id: 'held', label: `Held (${heldCount})` },
                    { id: 'outbid', label: `Outbid (${outbidCount})` },
                    { id: 'available', label: 'Available' },
                  ].map((sub) => {
                    const active = placementSubTab === sub.id
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setPlacementSubTab(sub.id)}
                        className={`relative pb-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                          active ? 'text-primary' : 'text-third hover:text-primary'
                        }`}
                      >
                        {sub.label}
                        {active && (
                          <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-primary rounded-full" />
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="space-y-4">
                  {visiblePlacements.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-third">
                      No placements in this sub-tab.
                    </div>
                  ) : (
                    visiblePlacements.map((plc) => {
                      const isHeld = plc.state === 'held'
                      const isOutbid = plc.state === 'outbid'
                      const borderCls = isHeld
                        ? 'border-emerald-200'
                        : isOutbid
                        ? 'border-red-200'
                        : 'border-gray-200'

                      return (
                        <div
                          key={plc.id}
                          className={`bg-white border ${borderCls} rounded-2xl p-5 space-y-4`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 font-medium">
                              <span
                                className={
                                  isHeld
                                    ? 'text-emerald-600'
                                    : isOutbid
                                    ? 'text-red-500'
                                    : 'text-third'
                                }
                              >
                                {isHeld
                                  ? '✓ You Hold This Spot'
                                  : isOutbid
                                  ? '⚠ Outbid Alert'
                                  : '+ Available'}
                              </span>
                            </div>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                                isOutbid
                                  ? 'bg-red-50 text-red-500'
                                  : isHeld
                                  ? 'bg-emerald-50 text-emerald-600'
                                  : 'bg-amber-50 text-primary'
                              }`}
                            >
                              {plc.competition}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-sm sm:text-base font-bold text-sixth">
                                  {plc.title}
                                </h3>
                                <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-third text-[11px]">
                                  {plc.badge}
                                </span>
                              </div>
                              <p className="text-xs text-third mt-1">{plc.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-[11px] text-third">Avg Impressions</p>
                              <p className="text-xs sm:text-sm font-bold text-black">
                                {plc.avgImpressions}
                              </p>
                              <p className="text-[11px] text-third mt-1">Avg. Conversion</p>
                              <p className="text-xs font-semibold text-emerald-600">
                                {plc.avgConversion}
                              </p>
                            </div>
                          </div>

                          {isHeld && (
                            <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="text-[11px] font-medium text-emerald-700">
                                  Your product in this spot
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-black mt-0.5">
                                  {plc.productName}
                                </p>
                                <p className="text-[11px] text-third mt-0.5">
                                  Held since {plc.heldSince} · Daily fee:{' '}
                                  <strong className="text-emerald-600">{plc.dailyFee}</strong>
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-[11px] text-third">Total Spend</p>
                                <p className="text-sm font-bold text-black">
                                  £{(plc.totalSpend ?? 196).toFixed(2)}
                                </p>
                              </div>
                            </div>
                          )}

                          {isOutbid && (
                            <div className="rounded-xl bg-red-50/60 border border-red-100 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="text-[11px] font-medium text-red-500">
                                  Currently held by
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-black mt-0.5">
                                  {plc.holderName}
                                </p>
                                <p className="text-xs text-third">{plc.holderProduct}</p>
                                <p className="text-[11px] text-red-500 mt-1">
                                  Their bid: {plc.theirBid} · Min to take:{' '}
                                  <strong>{plc.minToTake}</strong>
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-[11px] text-third">Your last bid</p>
                                <p className="text-sm font-bold text-black">{plc.yourLastBid}</p>
                              </div>
                            </div>
                          )}

                          {plc.state === 'available' && (
                            <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-xs text-third">
                              No current holder · Starting from{' '}
                              <strong className="text-black">{plc.startingFee}</strong>
                            </div>
                          )}

                          {plc.metrics && (
                            <div className="grid grid-cols-3 gap-3">
                              {plc.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-xl bg-[#fafafa] border border-gray-100 py-3 px-2 text-center"
                                >
                                  <p className="text-sm sm:text-base font-bold text-black">
                                    {m.value}
                                  </p>
                                  <p className="text-[11px] text-third mt-0.5">{m.label}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            {isHeld && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setManagePlacementModal(plc)
                                    setBidInput(plc.dailyFee || '£14.00/day')
                                  }}
                                  className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                                >
                                  Manage Placement
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRevokeSpot(plc.id)}
                                  className="px-4 py-2 rounded-full bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition cursor-pointer"
                                >
                                  Revoke Spot
                                </button>
                              </>
                            )}

                            {isOutbid && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleCounterBid(plc)}
                                  className="px-4 py-2 rounded-full bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition cursor-pointer"
                                >
                                  Counter-Bid &amp; Take Spot
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDismissAlert(plc.id)}
                                  className="px-4 py-2 rounded-full bg-white border border-gray-200 text-third text-xs font-medium hover:bg-gray-50 transition cursor-pointer"
                                >
                                  Dismiss Alert
                                </button>
                              </>
                            )}

                            {plc.state === 'available' && (
                              <button
                                type="button"
                                onClick={() => handleClaimSpot(plc)}
                                className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                              >
                                Claim Spot for Brand
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => setHistoryPlacement(plc)}
                              className="px-4 py-2 rounded-full bg-white border border-gray-200 text-third text-xs font-medium hover:border-primary hover:text-primary transition cursor-pointer"
                            >
                              View History
                            </button>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-8">
                      <label className="block text-xs font-semibold text-black mb-1.5">
                        Max Daily Bid Cap (£)
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={maxDailyBidCap}
                        onChange={(e) => setMaxDailyBidCap(e.target.value)}
                        className="w-full h-10 px-4 rounded-xl border border-gray-200 text-xs text-black focus:outline-none focus:border-primary"
                      />
                      <p className="text-[11px] text-third mt-1">
                        Brand cannot bid above this amount per day
                      </p>
                    </div>

                    <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-4">
                      <div>
                        <p className="text-xs font-semibold text-black">Sponsored Access</p>
                        <p className="text-[11px] text-third">Can use sponsored placements</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={sponsoredAccessEnabled}
                        onClick={() => setSponsoredAccessEnabled((prev) => !prev)}
                        className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                          sponsoredAccessEnabled ? 'bg-primary' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            sponsoredAccessEnabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={handleSaveBidSettings}
                      className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                    >
                      Save Settings
                    </button>
                    <button
                      type="button"
                      onClick={handleRevokeAllPlacements}
                      className="px-5 py-2.5 rounded-full bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition cursor-pointer"
                    >
                      Revoke All Placements
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 9: COMMUNICATIONS */}
            {activeDetailTab === 'communications' && (
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src={mail.src} alt="" className="w-4 h-4 object-contain" />
                    <h3 className="text-sm font-bold text-sixth">Communication Threads</h3>
                  </div>
                  <span className="text-xs text-third">{threadMessages.length} messages</span>
                </div>

                <div className="p-4 sm:p-5 space-y-4 max-h-[430px] overflow-y-auto bg-[#fcfcfc]">
                  {threadMessages.map((msg) => {
                    const isAdmin = msg.sender === 'admin'
                    return (
                      <div
                        key={msg.id}
                        className={`flex items-start gap-3 ${
                          isAdmin ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {!isAdmin && (
                          <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 mt-0.5">
                            <img src={viewstore.src} alt="" className="w-4 h-4 object-contain" />
                          </div>
                        )}

                        <div
                          className={`max-w-[85%] sm:max-w-[68%] ${
                            isAdmin ? 'text-right' : 'text-left'
                          }`}
                        >
                          <div
                            className={`flex items-center gap-2 text-[11px] text-third mb-1 ${
                              isAdmin ? 'justify-end' : 'justify-start'
                            }`}
                          >
                            <span className="font-semibold text-black">{msg.author}</span>
                            <span>{msg.timestamp}</span>
                          </div>
                          <div
                            className={`rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                              isAdmin
                                ? 'bg-orange-50/70 border border-orange-100 text-black'
                                : 'bg-gray-100/90 text-black'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>

                        {isAdmin && (
                          <div className="w-8 h-8 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-primary">
                            A
                          </div>
                        )}
                      </div>
                    )
                  })}
                  <div ref={threadEndRef} />
                </div>

                <div className="p-4 sm:p-5 border-t border-gray-100 bg-white space-y-3">
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={threadDraft}
                    onChange={(e) => setThreadDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendThreadMessage()
                      }
                    }}
                    placeholder={`Write a message to ${selectedBrand.name}...`}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-xs text-black placeholder:text-third focus:outline-none focus:border-primary resize-none"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-third">{threadDraft.length}/500</span>
                    <button
                      type="button"
                      disabled={!threadDraft.trim()}
                      onClick={handleSendThreadMessage}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-100 text-sixth text-xs font-semibold hover:bg-primary hover:text-white disabled:opacity-50 transition cursor-pointer"
                    >
                      <span>✈</span>
                      <span>Send Message</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 10: ADMIN SETTINGS */}
            {activeDetailTab === 'settings' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                  <h3 className="text-sm font-bold text-sixth">Brand Settings</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-black mb-1.5">
                        Commission Rate (%)
                      </label>
                      <input
                        type="number"
                        value={settingsForm.commissionRate}
                        onChange={(e) =>
                          setSettingsForm((prev) => ({
                            ...prev,
                            commissionRate: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-black focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-black mb-1.5">
                        Payout Hold (Days)
                      </label>
                      <input
                        type="number"
                        value={settingsForm.payoutHoldDays}
                        onChange={(e) =>
                          setSettingsForm((prev) => ({
                            ...prev,
                            payoutHoldDays: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-black focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="sm:w-1/2">
                    <label className="block text-xs font-medium text-black mb-1.5">
                      Max Daily Sponsored Bid (£)
                    </label>
                    <input
                      type="number"
                      value={settingsForm.maxDailySponsoredBid}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          maxDailySponsoredBid: e.target.value,
                        }))
                      }
                      className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-black focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="divide-y divide-gray-100 pt-1">
                    {[
                      { key: 'canUsePromotions', label: 'Can Use Promotions' },
                      { key: 'canUseSponsored', label: 'Can Use Sponsored' },
                      { key: 'canUseVetApproved', label: 'Can Use Vet-Approved' },
                      { key: 'featureOnHomepage', label: 'Feature on Homepage' },
                    ].map((toggle) => {
                      const enabled = Boolean(settingsForm[toggle.key])
                      return (
                        <div
                          key={toggle.key}
                          className="py-3 flex items-center justify-between gap-4"
                        >
                          <span className="text-xs font-medium text-black">{toggle.label}</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={enabled}
                            onClick={() =>
                              setSettingsForm((prev) => ({
                                ...prev,
                                [toggle.key]: !prev[toggle.key],
                              }))
                            }
                            className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                              enabled ? 'bg-primary' : 'bg-gray-200'
                            }`}
                          >
                            <span
                              className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                                enabled ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      )
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-black mb-1.5">
                      Admin Notes
                    </label>
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={settingsForm.adminNote}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({ ...prev, adminNote: e.target.value }))
                      }
                      className="w-full rounded-xl border border-gray-200 p-3 text-xs text-black focus:outline-none focus:border-primary resize-none"
                    />
                    <div className="text-right text-[11px] text-third mt-1">
                      {(settingsForm.adminNote || '').length}/500
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveAdminSettings}
                    className="w-full h-11 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-95 transition cursor-pointer"
                  >
                    Save Settings
                  </button>
                </div>

                <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-bold text-sixth mb-2">Admin Actions</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setMessageModalBrand(selectedBrand)
                        setMessageText('')
                      }}
                      className="h-11 px-4 rounded-xl bg-gray-100 text-sixth text-xs font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <img src={mail.src} alt="" className="w-3.5 h-3.5 object-contain" />
                      <span>Send Message</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdminStatusAction('Suspended', 'Suspend Brand')}
                      className="h-11 px-4 rounded-xl bg-amber-50 text-primary text-xs font-medium hover:bg-amber-100 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>⏸</span>
                      <span>Suspend Brand</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdminStatusAction('Terminated', 'Terminate Brand')}
                      className="h-11 px-4 rounded-xl bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>⊘</span>
                      <span>Terminate Brand</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => showToast(`Password reset email sent to ${selectedBrand.profile.email}.`)}
                      className="h-11 px-4 rounded-xl bg-gray-100 text-sixth text-xs font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>🔒</span>
                      <span>Reset Password</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => showToast(`Active sessions revoked for ${selectedBrand.name}.`)}
                    className="w-full h-11 px-4 rounded-xl bg-red-50/70 text-red-500 text-xs font-medium hover:bg-red-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>↪</span>
                    <span>Revoke Sessions</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      ) : (
        /* ALL BRANDS LIST VIEW */
        <main className="px-3 sm:px-5 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-sixth">All Brands</h1>
              <p className="text-xs sm:text-sm text-third mt-0.5">
                {brands.length} total brands in your catalogue
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-sixth hover:border-primary hover:text-primary transition cursor-pointer"
            >
              <img src={download.src} alt="" className="w-3.5 h-3.5 object-contain" />
              <span>Export CSV</span>
            </button>
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-5 sm:gap-7 border-b border-gray-200 overflow-x-auto no-scrollbar mb-5">
            {Object.entries(statusCounts).map(([tab, count]) => {
              const isActive = activeStatusTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveStatusTab(tab)
                    setCurrentPage(1)
                  }}
                  className={`relative pb-3 flex items-center gap-2 text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive ? 'text-primary' : 'text-third hover:text-primary'
                  }`}
                >
                  <span>{tab}</span>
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
          <div ref={filterRef} className="flex flex-wrap items-center gap-3 mb-5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search brands..."
              className="w-full sm:w-[240px] h-10 px-4 rounded-xl bg-white border border-gray-200 text-xs text-black placeholder:text-third focus:outline-none focus:border-primary"
            />

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCatOpen((prev) => !prev)
                  setLocOpen(false)
                }}
                className={`h-10 min-w-[150px] px-4 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  catOpen ? 'border-primary text-black' : 'border-gray-200 text-black'
                }`}
              >
                <span>{selectedCategory}</span>
                <img
                  src={dropdown.src}
                  alt=""
                  className={`w-3 h-3 object-contain transition-transform ${
                    catOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {catOpen && (
                <div className="absolute left-0 mt-1.5 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-40">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat)
                        setCatOpen(false)
                        setCurrentPage(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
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

            {/* Locations Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setLocOpen((prev) => !prev)
                  setCatOpen(false)
                }}
                className={`h-10 min-w-[145px] px-4 rounded-xl bg-white border flex items-center justify-between gap-2 text-xs font-medium cursor-pointer ${
                  locOpen ? 'border-primary text-black' : 'border-gray-200 text-black'
                }`}
              >
                <span>{selectedLocation}</span>
                <img
                  src={dropdown.src}
                  alt=""
                  className={`w-3 h-3 object-contain transition-transform ${
                    locOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {locOpen && (
                <div className="absolute left-0 mt-1.5 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-40">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc)
                        setLocOpen(false)
                        setCurrentPage(1)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs cursor-pointer ${
                        selectedLocation === loc
                          ? 'bg-blue-600 text-white font-medium'
                          : 'text-third hover:bg-gray-50 hover:text-black'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Checkboxes */}
            <label className="inline-flex items-center gap-1.5 text-xs text-third cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyVerified}
                onChange={(e) => {
                  setOnlyVerified(e.target.checked)
                  setCurrentPage(1)
                }}
                className="accent-primary rounded cursor-pointer"
              />
              <span>Verified</span>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs text-third cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyVetApproved}
                onChange={(e) => {
                  setOnlyVetApproved(e.target.checked)
                  setCurrentPage(1)
                }}
                className="accent-primary rounded cursor-pointer"
              />
              <span>Vet-Approved</span>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs text-third cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlySubscriptions}
                onChange={(e) => {
                  setOnlySubscriptions(e.target.checked)
                  setCurrentPage(1)
                }}
                className="accent-primary rounded cursor-pointer"
              />
              <span>Subscriptions</span>
            </label>
          </div>

          {/* Brands Table */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-[11px] font-medium text-third bg-[#fcfcfc]">
                    <th className="py-3.5 pl-5 pr-2 w-10">
                      <input
                        type="checkbox"
                        checked={
                          paginatedBrands.length > 0 &&
                          paginatedBrands.every((b) => selectedIds.includes(b.id))
                        }
                        onChange={toggleSelectAll}
                        className="accent-primary rounded cursor-pointer"
                      />
                    </th>
                    <th className="py-3.5 px-4">Brand</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 px-3">Categories</th>
                    <th className="py-3.5 px-3 text-center">SKUs Live</th>
                    <th className="py-3.5 px-3">Lifetime GMV</th>
                    <th className="py-3.5 px-3">30d GMV</th>
                    <th className="py-3.5 px-3 text-center">Orders</th>
                    <th className="py-3.5 px-3 text-center">Subscribers</th>
                    <th className="py-3.5 pr-5 pl-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedBrands.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-12 text-center text-third">
                        No brands match your filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedBrands.map((brand) => {
                      const visibleCats = brand.categories.slice(0, 2)
                      const extraCount = brand.categories.length - visibleCats.length
                      return (
                        <tr key={brand.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-4 pl-5 pr-2">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(brand.id)}
                              onChange={() => toggleRowSelect(brand.id)}
                              className="accent-primary rounded cursor-pointer"
                            />
                          </td>
                          <td className="py-4 px-4">
                            <button
                              type="button"
                              onClick={() => openBrandDetail(brand.id, 'overview')}
                              className="flex items-center gap-2.5 text-left cursor-pointer group"
                            >
                              <span className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                                <img
                                  src={viewstore.src}
                                  alt=""
                                  className="w-3.5 h-3.5 object-contain"
                                />
                              </span>
                              <span>
                                <span className="block font-semibold text-black group-hover:text-primary transition">
                                  {brand.name}
                                </span>
                                <span className="block text-[10px] text-third">
                                  {brand.id}
                                </span>
                              </span>
                            </button>
                          </td>
                          <td className="py-4 px-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                                BRAND_STATUS_STYLES[brand.status] || 'bg-gray-100 text-third'
                              }`}
                            >
                              {brand.status}
                            </span>
                          </td>
                          <td className="py-4 px-3">
                            <div className="flex flex-wrap items-center gap-1">
                              {visibleCats.map((cat) => (
                                <span
                                  key={cat}
                                  className="px-2 py-0.5 rounded-full bg-gray-100 text-third text-[10px]"
                                >
                                  {cat}
                                </span>
                              ))}
                              {extraCount > 0 && (
                                <span className="text-[10px] text-third">+{extraCount}</span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-3 text-center font-medium text-black">
                            {brand.skusLive}
                          </td>
                          <td className="py-4 px-3 font-semibold text-black whitespace-nowrap">
                            £{brand.lifetimeGmv.toLocaleString()}
                          </td>
                          <td className="py-4 px-3 text-black whitespace-nowrap">
                            £{brand.thirtyDayGmv.toLocaleString()}
                          </td>
                          <td className="py-4 px-3 text-center text-third">
                            {brand.orders.toLocaleString()}
                          </td>
                          <td className="py-4 px-3 text-center text-third">
                            {brand.subscribers.toLocaleString()}
                          </td>
                          <td className="py-4 pr-5 pl-3 text-center">
                            <button
                              type="button"
                              title="View brand details"
                              onClick={() => openBrandDetail(brand.id, 'overview')}
                              className="p-1.5 rounded-lg hover:bg-orange-50 transition cursor-pointer"
                            >
                              <img src={eye.src} alt="View" className="w-4 h-4 object-contain" />
                            </button>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-third">
            <span>
              Showing {paginatedBrands.length} of {filteredBrands.length} brands
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const n = idx + 1
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCurrentPage(n)}
                    className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                      n === currentPage ? 'bg-primary text-white' : 'text-third hover:bg-gray-100'
                    }`}
                  >
                    {n}
                  </button>
                )
              })}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                &gt;
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Message Modal */}
      {messageModalBrand && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setMessageModalBrand(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-sixth">
              Message {messageModalBrand.name}
            </h3>
            <p className="text-xs text-third mt-0.5">{messageModalBrand.profile.email}</p>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Write a message to this brand..."
              className="mt-4 w-full rounded-xl border border-gray-200 p-3 text-xs text-black focus:outline-none focus:border-primary resize-none"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setMessageModalBrand(null)}
                className="px-4 py-2 rounded-full bg-gray-100 text-xs font-medium text-third cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const trimmed = messageText.trim()
                  if (trimmed) {
                    setThreadMessages((prev) => [
                      ...prev,
                      {
                        id: `MSG-${Date.now()}`,
                        sender: 'admin',
                        author: 'Admin (Sarah K.)',
                        timestamp: 'Just now',
                        text: trimmed,
                      },
                    ])
                  }
                  showToast(`Message sent to ${messageModalBrand.name}`)
                  setMessageModalBrand(null)
                }}
                className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Placement Modal */}
      {managePlacementModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setManagePlacementModal(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-sixth">
              Manage {managePlacementModal.title}
            </h3>
            <p className="text-xs text-third mt-0.5">{managePlacementModal.productName}</p>
            <label className="block text-xs text-third mt-4 mb-1.5">Daily Bid Fee</label>
            <input
              type="text"
              value={bidInput}
              onChange={(e) => setBidInput(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-black focus:outline-none focus:border-primary"
            />
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setManagePlacementModal(null)}
                className="px-4 py-2 rounded-full bg-gray-100 text-xs font-medium text-third cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlacements((prev) =>
                    prev.map((p) =>
                      p.id === managePlacementModal.id
                        ? {
                            ...p,
                            dailyFee: bidInput || p.dailyFee,
                            history: [
                              `2026-12-30 — Bid updated to ${bidInput || p.dailyFee}`,
                              ...(p.history || []),
                            ],
                          }
                        : p
                    )
                  )
                  showToast(`Updated ${managePlacementModal.title} bid.`)
                  setManagePlacementModal(null)
                }}
                className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer"
              >
                Update Placement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Placement History Modal */}
      {historyPlacement && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setHistoryPlacement(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-sixth">
              {historyPlacement.title} — History
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-third">
              {(historyPlacement.history || ['No history recorded yet.']).map((entry, idx) => (
                <li
                  key={`${historyPlacement.id}-h-${idx}`}
                  className="px-3 py-2 rounded-xl bg-gray-50 border border-gray-100"
                >
                  {entry}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setHistoryPlacement(null)}
                className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
