'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  GitMerge,
  Home,
  KeyRound,
  Laptop,
  Mail,
  MapPin,
  MessageSquare,
  PauseCircle,
  PawPrint,
  Phone,
  RotateCcw,
  Scale,
  ShieldAlert,
  Smartphone,
  Star,
  UserCheck,
  UserCog,
  X,
} from 'lucide-react'
import AdminNavbar from '../components/AdminNavbar'
import crown from '../../../assets/Crown.png'
import Paypal from '../../../assets/Paypal.png'
import mastercard from '../../../assets/MasterCard.png'
import visa from '../../../assets/visa.png'
import search from '../../../assets/search.png'
import back from '../../../assets/back.png'
import subscriptionactive from '../../../assets/SubscriptionActive.png'
import PointBalance from '../../../assets/PointBalance.png'
import refundraterate from '../../../assets/RefundRate.png'
import avgorderrate from '../../../assets/AvgOrderRate.png'
import totalorders from '../../../assets/TotalOrders.png'
import lifetimespend from '../../../assets/LifetimeSpend.png'
import lifetimesuspended from '../../../assets/LifetimeSuspended.png'
import active from '../../../assets/active.png'
import totalbuyers from '../../../assets/totalbuyers.png'
import accountacive from '../../../assets/AccountActive.png'
import dropdown from '../../../assets/Dropdown.png'

const SCROLLBAR_HIDE_CLASS =
  'overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'

const INITIAL_BUYERS = [
  {
    id: 'BUY-00421',
    name: 'Emma Clarke',
    email: 'emma.wilson@gmail.com',
    phone: '+44 7891 234001',
    status: 'Active',
    tier: 'Gold',
    orderId: 48,
    lifetimeSpend: 2184.5,
    activeSubs: 3,
    registered: '2022-08-14',
    location: 'London',
    emailVerified: true,
    phoneVerified: true,
    gender: 'Female',
    dob: '1990-03-22',
    primaryAddress: '14 Maple Street, Islington, London, N1 2AB',
    avgOrderValue: 45.51,
    refundRate: '1.2%',
    pointsBalance: 4820,
    loyaltyTier: 'Silver',
    nextTierName: 'Gold',
    nextTierPoints: 5000,
    pointsToNextTier: 180,
    orders: [
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 3, total: 48.99, brands: 'Paws & Claws Co.', fulfilment: 'Delivered' },
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 2, total: 48.99, brands: 'FurFresh foods', fulfilment: 'Refunded' },
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 1, total: 48.99, brands: 'Paws & Claws Co.', fulfilment: 'Delivered' },
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 2, total: 48.99, brands: 'Paws & Claws Co.', fulfilment: 'Delivered' },
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 4, total: 48.99, brands: 'FurFresh foods', fulfilment: 'Refunded' },
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 3, total: 48.99, brands: 'FurFresh foods', fulfilment: 'In Transit' },
      { id: '#ORD-7820', date: '2024-04-23', brandsCount: 2, total: 48.99, brands: 'FurFresh foods', fulfilment: 'Delivered' },
    ],
    subscriptions: [
      {
        id: 'SUB-1',
        product: 'Grain-Free Salmon Kitten Pouches',
        meta: 'Paws & Claws Co. · 85g x 12 pack · Qty: 2',
        status: 'Active',
        price: 14.99,
        frequency: 'Monthly',
        nextDelivery: '2024-05-14',
        started: '2023-09-14',
        totalDeliveries: 8,
        paymentMethod: 'Visa ending in 4242',
        shippingAddress: '14 Maple Street, Islington, London, N1 2AB',
      },
      {
        id: 'SUB-2',
        product: 'Adult Dog Dry Food',
        meta: 'NaturePet UK · 5kg bag · Qty: 1',
        status: 'Active',
        price: 14.99,
        frequency: 'Monthly',
        nextDelivery: '2024-05-14',
        started: '2023-09-14',
        totalDeliveries: 8,
        paymentMethod: 'Visa ending in 4242',
        shippingAddress: '14 Maple Street, Islington, London, N1 2AB',
      },
      {
        id: 'SUB-3',
        product: 'Cat Dental Treats',
        meta: 'Paws & Claws Co. · 60 pack · Qty: 1',
        status: 'Active',
        price: 14.99,
        frequency: 'Monthly',
        nextDelivery: '2024-05-14',
        started: '2023-09-14',
        totalDeliveries: 8,
        paymentMethod: 'Visa ending in 4242',
        shippingAddress: '14 Maple Street, Islington, London, N1 2AB',
      },
    ],
    addresses: [
      {
        id: 'ADDR-1',
        label: 'Home',
        isDefault: true,
        recipient: 'Emma Clarke',
        lines: ['14 Rosewood Avenue', 'London, SW4 8QR', 'United Kingdom'],
        phone: '+44 7891 234001',
      },
      {
        id: 'ADDR-2',
        label: 'Work',
        isDefault: false,
        recipient: 'Emma Clarke',
        lines: ['3rd Floor, 22 Canary Wharf', 'One Canada Square', 'London, E14 5AB', 'United Kingdom'],
        phone: '+44 7891 234001',
      },
      {
        id: 'ADDR-3',
        label: 'Parent',
        isDefault: false,
        recipient: 'Margaret Wilson',
        lines: ['8 Oak Lane', 'Brighton, BN1 3TG', 'United Kingdom'],
        phone: '+44 7712 998877',
      },
    ],
    addressUsage: [
      { orderId: 'ORD-88421', date: '2024-04-23', deliveredTo: 'Emma Clarke', addressUsed: '14 Rosewood Avenue, London SW4 8QR' },
      { orderId: 'ORD-88421', date: '2024-04-23', deliveredTo: 'Emma Clarke', addressUsed: '14 Rosewood Avenue, London SW4 8QR' },
      { orderId: 'ORD-88421', date: '2024-04-23', deliveredTo: 'Emma Clarke', addressUsed: '3rd Floor, 22 Canary Wharf, London E14 5AB' },
    ],
    paymentMethods: [
      {
        id: 'PM-1',
        type: 'visa',
        title: 'Visa',
        added: 'Added 2022-08-14',
        masked: '•••• •••• •••• 4821',
        extra: 'Expires 09/26',
        holder: 'Emma Clarke',
        isDefault: true,
      },
      {
        id: 'PM-2',
        type: 'mastercard',
        title: 'Mastercard',
        added: 'Added 2023-06-02',
        masked: '•••• •••• •••• 7734',
        extra: 'Expires 03/25',
        holder: 'Emma Clarke',
        isDefault: false,
      },
      {
        id: 'PM-3',
        type: 'paypal',
        title: 'PayPal',
        added: 'Added 2023-11-18',
        masked: 'emmaclarke@gmail.com',
        extra: '',
        holder: 'emmaclarke@gmail.com',
        isDefault: false,
      },
    ],
    chargebacks: [
      {
        id: 'CB-001',
        date: '2024-04-23',
        amount: 34.99,
        orderId: 'ORD-88421',
        reason: 'Items not received',
        status: 'Resolved',
        outcome: 'Refunded',
      },
    ],
    reviews: [
      {
        id: 'REV-1',
        rating: 5,
        status: 'Published',
        date: '2024-04-10',
        helpful: 24,
        title: 'My cats absolutely love these!',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        body: 'Switched to these pouches 3 months ago and my two cats have never been happier. Great quality, no artificial ingredients. Will definitely keep buying.',
        orderRef: 'ORD-87912',
      },
      {
        id: 'REV-2',
        rating: 4,
        status: 'Published',
        date: '2024-04-10',
        helpful: 24,
        title: 'My cats absolutely love these!',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        body: 'Switched to these pouches 3 months ago and my two cats have never been happier. Great quality, no artificial ingredients. Will definitely keep buying.',
        orderRef: 'ORD-87912',
      },
      {
        id: 'REV-3',
        rating: 2,
        status: 'Flagged',
        date: '2024-04-10',
        helpful: 3,
        title: 'My cats absolutely love these!',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        body: 'Switched to these pouches 3 months ago and my two cats have never been happier. Great quality, no artificial ingredients. Will definitely keep buying.',
        orderRef: 'ORD-87912',
      },
      {
        id: 'REV-4',
        rating: 4,
        status: 'Published',
        date: '2024-04-10',
        helpful: 24,
        title: 'My cats absolutely love these!',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        body: 'Switched to these pouches 3 months ago and my two cats have never been happier. Great quality, no artificial ingredients. Will definitely keep buying.',
        orderRef: 'ORD-87912',
      },
    ],
    qna: [
      {
        id: 'QNA-1',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        status: 'Answered',
        date: '2024-03-20',
        helpful: 8,
        question: 'Is this suitable for kittens under 6 months?',
        responseDate: '2024-03-21',
        response: 'Yes, this formula is suitable for kittens from 4 months onwards. It contains all the essential nutrients for healthy development.',
      },
      {
        id: 'QNA-2',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        status: 'Answered',
        date: '2024-03-20',
        helpful: 8,
        question: 'Is this suitable for kittens under 6 months?',
        responseDate: '2024-03-21',
        response: 'Yes, this formula is suitable for kittens from 4 months onwards. It contains all the essential nutrients for healthy development.',
      },
      {
        id: 'QNA-3',
        productMeta: 'Grain-Free Salmon Kitten Pouches · Paws & Claws Co.',
        status: 'Pending',
        date: '2024-03-20',
        helpful: 2,
        question: 'Can this be given alongside other medications?',
        responseDate: null,
        response: null,
      },
    ],
    refundHistory: [
      {
        id: 'REF-001',
        orderId: 'ORD-86890',
        date: '23 April 2026',
        amount: 34.99,
        brand: 'TailWag Treats',
        reason: 'Item not as described',
        method: 'Original payment method',
        status: 'Completed',
        processedBy: 'System (auto)',
      },
    ],
    disputeHistory: [
      {
        id: 'DIS-001',
        orderId: 'ORD-86890',
        status: 'Resolved',
        amount: 34.99,
        title: 'Item not as described — chews significantly smaller than advertised',
        opened: '2024-03-14',
        resolved: '2024-03-16',
        assigned: 'Sarah K.',
        outcome: 'Full refund issued',
      },
    ],
    referrals: {
      total: 3,
      qualified: 2,
      pointsEarned: 400,
      code: 'EMMA2024',
      link: 'https://pet-hut.co.uk/ref/EMMA2024',
      referredBuyers: [
        { name: 'James Brown', email: 'j.brown@outlook.com', joined: '2023-02-10', status: 'Active', orders: 22, totalSpend: 891.2, pointsEarned: '+200', qualified: true },
        { name: 'James Brown', email: 'j.brown@outlook.com', joined: '2023-02-10', status: 'Active', orders: 7, totalSpend: 891.2, pointsEarned: '+200', qualified: true },
        { name: 'James Brown', email: 'j.brown@outlook.com', joined: '2023-02-10', status: 'Dormant', orders: 1, totalSpend: 891.2, pointsEarned: '+200', qualified: false },
      ],
    },
    pets: [
      {
        id: 'PET-1',
        name: 'Biscuit',
        species: 'Dog',
        breed: 'Golden Retriever',
        age: '4 years',
        weight: '32kg',
        dietaryNeeds: 'Grain-free',
        orders: ['ORD-88421 · £47.98', 'ORD-87912 · £24.99', 'ORD-87401 · £89.97'],
      },
      {
        id: 'PET-2',
        name: 'Whiskers',
        species: 'Cat',
        breed: 'British Shorthair',
        age: '2 years',
        weight: '4.5kg',
        dietaryNeeds: 'None',
        orders: ['ORD-88421 · £47.98', 'ORD-87912 · £24.99', 'ORD-87401 · £89.97'],
      },
    ],
    sessions: [
      { id: 'SES-1', device: 'Chrome / macOS', current: true, location: 'London, UK · 82.132.xxx.xxx', lastActive: '2 minutes ago' },
      { id: 'SES-2', device: 'Safari / iPhone 15', current: false, location: 'London, UK · 82.132.xxx.xxx', lastActive: '2 days ago' },
    ],
    securityFlags: [
      { id: 'FLG-1', message: 'Failed login from new location (Manchester) 2024-04-18', severity: 'Warning' },
    ],
    loginHistory: [
      { timestamp: '2024-04-24 09:14', ip: '82.132.xxx.xxx', detail: 'ORD-88421', points: '+200', balance: 4820 },
      { timestamp: '2024-04-24 09:14', ip: '82.132.xxx.xxx', detail: 'SUB-1042', points: '+200', balance: 4820 },
      { timestamp: '2024-04-24 09:14', ip: '82.132.xxx.xxx', detail: 'Gold tier reached', points: '+200', balance: 4820 },
    ],
    passwordChanges: [
      { label: 'Account settings', ip: '82.132.xxx.xxx', date: '2024-03-20 10:12' },
      { label: 'Password reset email', ip: '82.132.xxx.xxx', date: '2023-11-08 14:30' },
    ],
  },
  {
    id: 'BUY-00422',
    name: 'Oliver Bennett',
    email: 'oliver.bennett@gmail.com',
    phone: '+44 7891 555102',
    status: 'Active',
    tier: 'Silver',
    orderId: 22,
    lifetimeSpend: 1094.2,
    activeSubs: 1,
    registered: '2023-02-19',
    location: 'Manchester',
    emailVerified: true,
    phoneVerified: false,
    gender: 'Male',
    dob: '1987-11-04',
    primaryAddress: '48 Deansgate, Manchester, M3 2EG',
    avgOrderValue: 49.73,
    refundRate: '0.8%',
    pointsBalance: 2150,
    loyaltyTier: 'Silver',
    nextTierName: 'Gold',
    nextTierPoints: 5000,
    pointsToNextTier: 2850,
    orders: [
      { id: '#ORD-7910', date: '2024-04-12', brandsCount: 1, total: 54.0, brands: 'Paws & Claws Co.', fulfilment: 'Delivered' },
    ],
    subscriptions: [],
    addresses: [],
    addressUsage: [],
    paymentMethods: [],
    chargebacks: [],
    reviews: [],
    qna: [],
    refundHistory: [],
    disputeHistory: [],
    referrals: { total: 1, qualified: 1, pointsEarned: 200, code: 'OLIVER24', link: 'https://pet-hut.co.uk/ref/OLIVER24', referredBuyers: [] },
    pets: [],
    sessions: [{ id: 'SES-O1', device: 'Chrome / Windows', current: true, location: 'Manchester, UK · 82.140.xxx.xxx', lastActive: '1 hour ago' }],
    securityFlags: [],
    loginHistory: [],
    passwordChanges: [],
  },
  {
    id: 'BUY-00423',
    name: 'Sophie Patel',
    email: 'sophie.patel@gmail.com',
    phone: '+44 7891 666309',
    status: 'Dormant',
    tier: 'Bronze',
    orderId: 7,
    lifetimeSpend: 289.0,
    activeSubs: 0,
    registered: '2023-07-02',
    location: 'Birmingham',
    emailVerified: true,
    phoneVerified: true,
    gender: 'Female',
    dob: '1995-06-18',
    primaryAddress: '19 Colmore Row, Birmingham, B3 2QD',
    avgOrderValue: 41.28,
    refundRate: '0.0%',
    pointsBalance: 410,
    loyaltyTier: 'Bronze',
    nextTierName: 'Silver',
    nextTierPoints: 1500,
    pointsToNextTier: 1090,
    orders: [],
    subscriptions: [],
    addresses: [],
    addressUsage: [],
    paymentMethods: [],
    chargebacks: [],
    reviews: [],
    qna: [],
    refundHistory: [],
    disputeHistory: [],
    referrals: { total: 0, qualified: 0, pointsEarned: 0, code: 'SOPHIE24', link: 'https://pet-hut.co.uk/ref/SOPHIE24', referredBuyers: [] },
    pets: [],
    sessions: [],
    securityFlags: [],
    loginHistory: [],
    passwordChanges: [],
  },
  {
    id: 'BUY-00424',
    name: 'Liam Gallagher',
    email: 'liam.g@gmail.com',
    phone: '+44 7891 777412',
    status: 'Suspended',
    tier: 'Silver',
    orderId: 14,
    lifetimeSpend: 642.8,
    activeSubs: 0,
    registered: '2022-11-30',
    location: 'Leeds',
    emailVerified: true,
    phoneVerified: false,
    gender: 'Male',
    dob: '1992-01-29',
    primaryAddress: '7 Albion Street, Leeds, LS1 5ES',
    avgOrderValue: 45.91,
    refundRate: '4.1%',
    pointsBalance: 980,
    loyaltyTier: 'Bronze',
    nextTierName: 'Silver',
    nextTierPoints: 1500,
    pointsToNextTier: 520,
    orders: [],
    subscriptions: [],
    addresses: [],
    addressUsage: [],
    paymentMethods: [],
    chargebacks: [],
    reviews: [],
    qna: [],
    refundHistory: [],
    disputeHistory: [],
    referrals: { total: 0, qualified: 0, pointsEarned: 0, code: 'LIAM24', link: 'https://pet-hut.co.uk/ref/LIAM24', referredBuyers: [] },
    pets: [],
    sessions: [],
    securityFlags: [],
    loginHistory: [],
    passwordChanges: [],
  },
  {
    id: 'BUY-00425',
    name: 'Charlotte Hughes',
    email: 'charlotte.h@gmail.com',
    phone: '+44 7891 888920',
    status: 'Banned',
    tier: 'Bronze',
    orderId: 3,
    lifetimeSpend: 112.5,
    activeSubs: 0,
    registered: '2024-01-11',
    location: 'Bristol',
    emailVerified: false,
    phoneVerified: false,
    gender: 'Female',
    dob: '1998-09-09',
    primaryAddress: '23 Harbourside, Bristol, BS1 5DB',
    avgOrderValue: 37.5,
    refundRate: '12.0%',
    pointsBalance: 50,
    loyaltyTier: 'Bronze',
    nextTierName: 'Silver',
    nextTierPoints: 1500,
    pointsToNextTier: 1450,
    orders: [],
    subscriptions: [],
    addresses: [],
    addressUsage: [],
    paymentMethods: [],
    chargebacks: [],
    reviews: [],
    qna: [],
    refundHistory: [],
    disputeHistory: [],
    referrals: { total: 0, qualified: 0, pointsEarned: 0, code: 'CHARLOTTE24', link: 'https://pet-hut.co.uk/ref/CHARLOTTE24', referredBuyers: [] },
    pets: [],
    sessions: [],
    securityFlags: [],
    loginHistory: [],
    passwordChanges: [],
  },
  {
    id: 'BUY-00426',
    name: 'George Thompson',
    email: 'george.t@gmail.com',
    phone: '+44 7891 900112',
    status: 'Active',
    tier: 'Gold',
    orderId: 36,
    lifetimeSpend: 1740.0,
    activeSubs: 2,
    registered: '2022-05-03',
    location: 'Edinburgh',
    emailVerified: true,
    phoneVerified: true,
    gender: 'Male',
    dob: '1984-04-12',
    primaryAddress: '11 Princes Street, Edinburgh, EH2 2AN',
    avgOrderValue: 48.33,
    refundRate: '0.9%',
    pointsBalance: 3920,
    loyaltyTier: 'Silver',
    nextTierName: 'Gold',
    nextTierPoints: 5000,
    pointsToNextTier: 1080,
    orders: [],
    subscriptions: [],
    addresses: [],
    addressUsage: [],
    paymentMethods: [],
    chargebacks: [],
    reviews: [],
    qna: [],
    refundHistory: [],
    disputeHistory: [],
    referrals: { total: 2, qualified: 2, pointsEarned: 400, code: 'GEORGE24', link: 'https://pet-hut.co.uk/ref/GEORGE24', referredBuyers: [] },
    pets: [],
    sessions: [],
    securityFlags: [],
    loginHistory: [],
    passwordChanges: [],
  },
]

const INITIAL_REWARDS = [
  { id: 'RW-1', title: '£5 Off Next Order', points: 500, status: 'Can Redeem' },
  { id: 'RW-2', title: 'Free Delivery (3 orders)', points: 1000, status: 'Can Redeem' },
  { id: 'RW-3', title: '£15 Off £50+ Spend', points: 1500, status: 'Can Redeem' },
  { id: 'RW-4', title: 'Gold Exclusive: 20% Off', points: 3000, status: 'Can Redeem' },
  { id: 'RW-5', title: 'Platinum Exclusive: Free Gift Box', points: 8000, status: 'Locked' },
]

const INITIAL_POINTS_HISTORY = [
  { date: '2024-04-23', action: 'Order placed', detail: 'ORD-88421', points: '+480', balance: 4820 },
  { date: '2024-04-23', action: 'Subscription renewal bonus', detail: 'SUB-1042', points: '+280', balance: 4820 },
  { date: '2024-04-23', action: 'Tier upgrade bonus', detail: 'Gold tier reached', points: '-350', balance: 4820 },
]

const DETAIL_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'orders', label: 'Orders' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'addresses', label: 'Addresses' },
  { id: 'payments', label: 'Payment Methods' },
  { id: 'loyalty', label: 'Loyalty & Rewards' },
  { id: 'reviews', label: 'Reviews Written' },
  { id: 'qna', label: 'Q&A Posted' },
  { id: 'refunds', label: 'Refunds & Disputes' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'pets', label: 'Pets' },
  { id: 'security', label: 'Security' },
  { id: 'admin-actions', label: 'Admin Actions' },
]

const STATUS_BADGE = {
  Active: 'bg-emerald-50 text-emerald-600',
  Dormant: 'bg-gray-100 text-gray-600',
  Suspended: 'bg-amber-50 text-amber-600',
  Banned: 'bg-red-50 text-red-500',
}

const TIER_BADGE = {
  Gold: 'bg-amber-50 text-amber-600',
  Silver: 'bg-slate-100 text-slate-600',
  Bronze: 'bg-orange-50 text-orange-600',
}

const FULFILMENT_BADGE = {
  Delivered: 'bg-emerald-50 text-emerald-600',
  Refunded: 'bg-red-50 text-red-500',
  'In Transit': 'bg-blue-50 text-blue-600',
}

const TIER_BENEFITS = [
  '2x points on subscriptions',
  'Free delivery on orders £30+',
  'Early access to sales',
  'Priority customer support',
  'Gold exclusive rewards',
]

export default function Page() {
  const [buyers, setBuyers] = useState(INITIAL_BUYERS)
  const [statusTab, setStatusTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [tierFilter, setTierFilter] = useState('All Tiers')
  const [locationFilter, setLocationFilter] = useState('All Locations')
  const [spendFilter, setSpendFilter] = useState('All Spend')
  const [hasActiveSubsOnly, setHasActiveSubsOnly] = useState(false)

  const [openDropdown, setOpenDropdown] = useState(null) // 'tier' | 'location' | 'spend' | null
  const [pageIndex, setPageIndex] = useState(1)

  const [selectedBuyerId, setSelectedBuyerId] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  const [rewards, setRewards] = useState(INITIAL_REWARDS)
  const [pointsHistory, setPointsHistory] = useState(INITIAL_POINTS_HISTORY)
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false)
  const [toast, setToast] = useState('')

  // Admin Actions tab inputs
  const [pointsAmount, setPointsAmount] = useState('')
  const [pointsReason, setPointsReason] = useState('')
  const [creditAmount, setCreditAmount] = useState('')

  const dropdownWrapRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (dropdownWrapRef.current && !dropdownWrapRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3200)
  }

  const selectedBuyer = useMemo(
    () => buyers.find((b) => b.id === selectedBuyerId) || null,
    [buyers, selectedBuyerId]
  )

  const summaryCounts = useMemo(() => {
    const total = buyers.length
    const activeCount = buyers.filter((b) => b.status === 'Active').length
    const suspendedOrBanned = buyers.filter(
      (b) => b.status === 'Suspended' || b.status === 'Banned'
    ).length
    const subActive = buyers.filter((b) => b.activeSubs > 0).length
    return {
      total: 10,
      active: 6,
      suspendedOrBanned: 3,
      subActive: 6,
      liveTotal: total,
      liveActive: activeCount,
      liveSuspended: suspendedOrBanned,
      liveSubs: subActive,
    }
  }, [buyers])

  const filteredBuyers = useMemo(() => {
    return buyers.filter((b) => {
      if (statusTab === 'Active' && b.status !== 'Active') return false
      if (statusTab === 'Dormant' && b.status !== 'Dormant') return false
      if (statusTab === 'Suspended' && b.status !== 'Suspended') return false
      if (statusTab === 'Banned' && b.status !== 'Banned') return false

      if (tierFilter !== 'All Tiers' && b.tier !== tierFilter) return false
      if (locationFilter !== 'All Locations' && b.location !== locationFilter) return false
      if (spendFilter === 'Under £500' && b.lifetimeSpend >= 500) return false
      if (spendFilter === '£500 - £1,500' && (b.lifetimeSpend < 500 || b.lifetimeSpend > 1500))
        return false
      if (spendFilter === '£1,500+' && b.lifetimeSpend < 1500) return false
      if (hasActiveSubsOnly && b.activeSubs <= 0) return false

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase()
        const match =
          b.name.toLowerCase().includes(q) ||
          b.email.toLowerCase().includes(q) ||
          b.phone.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          String(b.orderId).includes(q)
        if (!match) return false
      }
      return true
    })
  }, [
    buyers,
    statusTab,
    tierFilter,
    locationFilter,
    spendFilter,
    hasActiveSubsOnly,
    searchQuery,
  ])

  const PER_PAGE = 8
  const totalPages = Math.max(1, Math.ceil(filteredBuyers.length / PER_PAGE))
  const visibleBuyers = useMemo(() => {
    const start = (pageIndex - 1) * PER_PAGE
    return filteredBuyers.slice(start, start + PER_PAGE)
  }, [filteredBuyers, pageIndex])

  const clearAllFilters = () => {
    setStatusTab('All')
    setSearchQuery('')
    setTierFilter('All Tiers')
    setLocationFilter('All Locations')
    setSpendFilter('All Spend')
    setHasActiveSubsOnly(false)
    setPageIndex(1)
  }

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Name',
      'Email',
      'Status',
      'Tier',
      'Orders',
      'Lifetime Spend',
      'Active Subs',
      'Registered',
      'Location',
    ]
    const rows = filteredBuyers.map((b) => [
      b.id,
      `"${b.name}"`,
      b.email,
      b.status,
      b.tier,
      b.orderId,
      b.lifetimeSpend.toFixed(2),
      b.activeSubs,
      b.registered,
      b.location,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'buyer-accounts.csv'
    link.click()
    URL.revokeObjectURL(url)
    showToast('Buyer accounts CSV exported.')
  }

  const updateBuyerStatus = (buyerId, nextStatus) => {
    setBuyers((prev) =>
      prev.map((b) => (b.id === buyerId ? { ...b, status: nextStatus } : b))
    )
    setActionsMenuOpen(false)
    showToast(`Account status updated to ${nextStatus}.`)
  }

  const updateSubscriptionAction = (buyerId, subId, action) => {
    setBuyers((prev) =>
      prev.map((b) => {
        if (b.id !== buyerId) return b
        const nextSubs = b.subscriptions
          .map((s) => {
            if (s.id !== subId) return s
            if (action === 'edit') {
              return {
                ...s,
                frequency: s.frequency === 'Monthly' ? 'Every 2 Weeks' : 'Monthly',
              }
            }
            if (action === 'skip') {
              return { ...s, nextDelivery: '2024-06-14' }
            }
            if (action === 'cancel') {
              return { ...s, status: 'Cancelled' }
            }
            return s
          })
          .filter((s) => s.status !== 'Cancelled')
        return {
          ...b,
          subscriptions: nextSubs,
          activeSubs: nextSubs.filter((s) => s.status === 'Active').length,
        }
      })
    )
    showToast(
      action === 'edit'
        ? 'Subscription cadence updated.'
        : action === 'skip'
        ? 'Next delivery skipped.'
        : 'Subscription cancelled.'
    )
  }

  const setDefaultAddress = (buyerId, addrId) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? {
              ...b,
              addresses: b.addresses.map((a) => ({ ...a, isDefault: a.id === addrId })),
            }
          : b
      )
    )
    showToast('Default shipping address updated.')
  }

  const removeAddress = (buyerId, addrId) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? { ...b, addresses: b.addresses.filter((a) => a.id !== addrId) }
          : b
      )
    )
    showToast('Address removed.')
  }

  const setDefaultPayment = (buyerId, pmId) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? {
              ...b,
              paymentMethods: b.paymentMethods.map((pm) => ({
                ...pm,
                isDefault: pm.id === pmId,
              })),
            }
          : b
      )
    )
    showToast('Default payment method updated.')
  }

  const removePayment = (buyerId, pmId) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? { ...b, paymentMethods: b.paymentMethods.filter((pm) => pm.id !== pmId) }
          : b
      )
    )
    showToast('Payment method removed.')
  }

  const redeemReward = (reward) => {
    if (!selectedBuyer || selectedBuyer.pointsBalance < reward.points) return
    const nextBalance = Math.max(0, selectedBuyer.pointsBalance - reward.points)
    setBuyers((prev) =>
      prev.map((b) => (b.id === selectedBuyer.id ? { ...b, pointsBalance: nextBalance } : b))
    )
    setPointsHistory((prev) => [
      {
        date: '2026-12-30',
        action: `Redeemed: ${reward.title}`,
        detail: reward.id,
        points: `-${reward.points}`,
        balance: nextBalance,
      },
      ...prev,
    ])
    setRewards((prev) =>
      prev.map((r) => (r.id === reward.id ? { ...r, status: 'Redeemed' } : r))
    )
    showToast(`Redeemed "${reward.title}".`)
  }

  const removeBuyerReview = (buyerId, reviewId) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? { ...b, reviews: b.reviews.filter((r) => r.id !== reviewId) }
          : b
      )
    )
    showToast('Flagged review removed.')
  }

  const handleCopyReferralLink = async (link) => {
    try {
      await navigator.clipboard.writeText(link)
      showToast('Referral link copied to clipboard.')
    } catch {
      showToast(`Referral link: ${link}`)
    }
  }

  const handleRevokeSession = (buyerId, sessionId) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? { ...b, sessions: (b.sessions || []).filter((s) => s.id !== sessionId) }
          : b
      )
    )
    showToast('Session revoked.')
  }

  const handleAwardPoints = () => {
    if (!selectedBuyer) return
    const pts = Number(pointsAmount)
    if (!pts || pts <= 0) {
      showToast('Enter a valid positive points amount.')
      return
    }
    const nextBalance = selectedBuyer.pointsBalance + pts
    setBuyers((prev) =>
      prev.map((b) => (b.id === selectedBuyer.id ? { ...b, pointsBalance: nextBalance } : b))
    )
    setPointsHistory((prev) => [
      {
        date: '2026-12-30',
        action: pointsReason.trim() || 'Admin loyalty award',
        detail: 'ADMIN-AWARD',
        points: `+${pts}`,
        balance: nextBalance,
      },
      ...prev,
    ])
    setPointsAmount('')
    setPointsReason('')
    showToast(`Awarded ${pts} points to ${selectedBuyer.name}.`)
  }

  const handleIssueCredit = () => {
    if (!selectedBuyer) return
    const amt = Number(creditAmount)
    if (!amt || amt <= 0) {
      showToast('Enter a valid positive credit amount.')
      return
    }
    setCreditAmount('')
    showToast(`Issued £${amt.toFixed(2)} platform credit to ${selectedBuyer.name}.`)
  }

  const renderCardBrandIcon = (type) => {
    if (type === 'visa') return <img src={visa.src} alt="Visa" className="w-6 h-4 object-contain" />
    if (type === 'mastercard')
      return <img src={mastercard.src} alt="Mastercard" className="w-6 h-4 object-contain" />
    return <img src={Paypal.src} alt="PayPal" className="w-5 h-5 object-contain" />
  }

  const renderStars = (count) => (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`w-3.5 h-3.5 ${
            idx < count ? 'fill-amber-400 text-amber-400' : 'text-gray-200'
          }`}
        />
      ))}
    </div>
  )

  const totalRefundAmount = useMemo(() => {
    if (!selectedBuyer?.refundHistory?.length) return 0
    return selectedBuyer.refundHistory.reduce((sum, r) => sum + Number(r.amount || 0), 0)
  }, [selectedBuyer])

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <AdminNavbar />

      {toast && (
        <div className="mx-3 sm:mx-6 mt-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 flex items-center justify-between">
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} className="cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {selectedBuyer ? (
        /* BUYER DETAIL VIEW */
        <main className="px-3 sm:px-6 py-5 space-y-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {selectedBuyer.name}
            </h1>

            <div className="relative flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActionsMenuOpen((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-orange-400 transition cursor-pointer"
              >
                <img src={accountacive.src} alt="" className="w-3.5 h-3.5 object-contain" />
                <span>Account Actions</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedBuyerId(null)
                  setActionsMenuOpen(false)
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer"
              >
                <img src={back.src} alt="" className="w-3.5 h-3.5 object-contain brightness-0 invert" />
                <span>Back</span>
              </button>

              {actionsMenuOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-40 text-xs">
                  {['Active', 'Dormant', 'Suspended', 'Banned'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateBuyerStatus(selectedBuyer.id, st)}
                      className="w-full text-left px-3.5 py-2 hover:bg-gray-50 text-gray-700 cursor-pointer"
                    >
                      Mark as {st}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Buyer Summary Header Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-full bg-orange-50 text-[#ff7a00] font-bold text-base flex items-center justify-center shrink-0">
                {selectedBuyer.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-gray-900">
                    {selectedBuyer.name}
                  </h2>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      STATUS_BADGE[selectedBuyer.status] || 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {selectedBuyer.status}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      TIER_BADGE[selectedBuyer.tier] || 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {selectedBuyer.tier}
                  </span>
                  {selectedBuyer.emailVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Email verified
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {selectedBuyer.email} · {selectedBuyer.phone}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {selectedBuyer.id} · {selectedBuyer.location} · Joined {selectedBuyer.registered}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-[11px] text-gray-400">Lifetime Spend</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900">
                £{selectedBuyer.lifetimeSpend.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>

          {/* Detail Tabs (Scrollable, Scrollbar Hidden) */}
          <div className={`flex items-center gap-5 sm:gap-6 border-b border-gray-200 ${SCROLLBAR_HIDE_CLASS}`}>
            {DETAIL_TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive ? 'text-[#ff7a00]' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7a00] rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {[
                  { label: 'Lifetime spend', value: `£${selectedBuyer.lifetimeSpend.toFixed(2)}`, icon: lifetimespend },
                  { label: 'Total Orders', value: selectedBuyer.orderId, icon: totalorders },
                  { label: 'Avg Order Value', value: `£${selectedBuyer.avgOrderValue.toFixed(2)}`, icon: avgorderrate },
                  { label: 'Refund Rate', value: selectedBuyer.refundRate, icon: refundraterate },
                  { label: 'Points Balance', value: selectedBuyer.pointsBalance.toLocaleString(), icon: PointBalance },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-gray-200 rounded-2xl p-4">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center mb-3">
                      <img src={stat.icon.src} alt="" className="w-4 h-4 object-contain" />
                    </div>
                    <p className="text-[11px] text-gray-400">{stat.label}</p>
                    <p className="text-lg font-bold text-gray-900 mt-0.5">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <UserCheck className="w-4 h-4 text-[#ff7a00]" />
                  <span>Details</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-xs border-b border-gray-100 pb-5">
                  <div>
                    <p className="text-gray-400 mb-1">Email</p>
                    <p className="font-semibold text-gray-900 inline-flex items-center gap-1.5">
                      <span>{selectedBuyer.email}</span>
                      {selectedBuyer.emailVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Phone</p>
                    <p className="font-semibold text-gray-900 inline-flex items-center gap-1.5">
                      <span>{selectedBuyer.phone}</span>
                      {selectedBuyer.phoneVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Gender</p>
                    <p className="font-semibold text-gray-900">{selectedBuyer.gender}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Date of Birth</p>
                    <p className="font-semibold text-gray-900">{selectedBuyer.dob}</p>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-5 text-xs">
                  <p className="text-gray-400 mb-1">Address</p>
                  <p className="font-semibold text-gray-900">{selectedBuyer.primaryAddress}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-gray-400 mb-1">Registered</p>
                    <p className="font-semibold text-gray-900">{selectedBuyer.registered}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Active Subscriptions</p>
                    <p className="font-semibold text-gray-900">{selectedBuyer.activeSubs}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS */}
          {activeTab === 'orders' && (
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Order History</h3>
                <span className="text-xs text-gray-400">
                  {selectedBuyer.orders.length} Items
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                      <th className="py-3.5 px-5">Order</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Brands</th>
                      <th className="py-3.5 px-4">Total</th>
                      <th className="py-3.5 px-4">Brands</th>
                      <th className="py-3.5 px-4">Fulfilment</th>
                      <th className="py-3.5 px-5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {selectedBuyer.orders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-gray-400">
                          No orders found for this buyer.
                        </td>
                      </tr>
                    ) : (
                      selectedBuyer.orders.map((ord, idx) => (
                        <tr key={`${ord.id}-${idx}`} className="hover:bg-gray-50/70">
                          <td className="py-3.5 px-5 font-semibold text-gray-900">{ord.id}</td>
                          <td className="py-3.5 px-4 text-gray-500">{ord.date}</td>
                          <td className="py-3.5 px-4 text-gray-600">{ord.brandsCount}</td>
                          <td className="py-3.5 px-4 font-semibold text-gray-900">
                            £{ord.total.toFixed(2)}
                          </td>
                          <td className="py-3.5 px-4 text-gray-500">{ord.brands}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                                FULFILMENT_BADGE[ord.fulfilment] || 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {ord.fulfilment}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-center">
                            <button
                              type="button"
                              onClick={() => showToast(`Viewing order ${ord.id}`)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
                            >
                              <Eye className="w-4 h-4 text-gray-500 inline" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: SUBSCRIPTIONS */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-4">
              {selectedBuyer.subscriptions.length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-400">
                  No active subscriptions for this buyer.
                </div>
              ) : (
                selectedBuyer.subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                          <img src={subscriptionactive.src} alt="" className="w-4 h-4 object-contain" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold text-gray-900">{sub.product}</h3>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-medium">
                              {sub.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 mt-0.5">{sub.meta}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-900">£{sub.price.toFixed(2)}</p>
                        <p className="text-[11px] text-gray-400">per delivery</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-1">
                      <div>
                        <p className="text-gray-400 text-[11px]">Frequency</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{sub.frequency}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-[11px]">Next Delivery</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{sub.nextDelivery}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-[11px]">Started</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{sub.started}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-[11px]">Total Deliveries</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{sub.totalDeliveries}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-b border-gray-100 pb-4">
                      <div>
                        <p className="text-gray-400 text-[11px]">Payment Method</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{sub.paymentMethod}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-[11px]">Shipping Address</p>
                        <p className="font-semibold text-gray-900 mt-0.5">{sub.shippingAddress}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateSubscriptionAction(selectedBuyer.id, sub.id, 'edit')}
                        className="px-4 py-2 rounded-full bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer"
                      >
                        Edit Subscription
                      </button>
                      <button
                        type="button"
                        onClick={() => updateSubscriptionAction(selectedBuyer.id, sub.id, 'skip')}
                        className="px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                      >
                        Skip Next
                      </button>
                      <button
                        type="button"
                        onClick={() => updateSubscriptionAction(selectedBuyer.id, sub.id, 'cancel')}
                        className="px-4 py-2 rounded-full bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 4: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-5">
              <p className="text-xs text-gray-500">
                {selectedBuyer.addresses.length} saved addresses
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedBuyer.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                          <span className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center text-[#ff7a00]">
                            {addr.label === 'Home' ? (
                              <Home className="w-3.5 h-3.5" />
                            ) : (
                              <MapPin className="w-3.5 h-3.5" />
                            )}
                          </span>
                          <span>{addr.label}</span>
                        </div>
                        {addr.isDefault && (
                          <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-600 text-[10px] font-semibold">
                            DEFAULT
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-gray-500 space-y-0.5">
                        <p className="font-semibold text-gray-800">{addr.recipient}</p>
                        {addr.lines.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                        <p className="inline-flex items-center gap-1 pt-1 text-gray-400">
                          <Phone className="w-3 h-3" />
                          <span>{addr.phone}</span>
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      {!addr.isDefault ? (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(selectedBuyer.id, addr.id)}
                          className="text-amber-600 font-medium hover:underline cursor-pointer"
                        >
                          Set as Default
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => removeAddress(selectedBuyer.id, addr.id)}
                        className="text-red-500 font-medium hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Address Usage in Orders</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">Order ID</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Delivered To</th>
                        <th className="py-3 px-5">Address Used</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedBuyer.addressUsage.map((row, idx) => (
                        <tr key={`${row.orderId}-${idx}`}>
                          <td className="py-3 px-5 text-gray-500">{row.orderId}</td>
                          <td className="py-3 px-4 text-gray-500">{row.date}</td>
                          <td className="py-3 px-4 text-gray-700">{row.deliveredTo}</td>
                          <td className="py-3 px-5 text-gray-700">{row.addressUsed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PAYMENT METHODS */}
          {activeTab === 'payments' && (
            <div className="space-y-5">
              <div className="rounded-xl bg-orange-50/70 border border-orange-200 px-4 py-3 text-xs text-amber-700 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Card numbers are masked for PCI compliance. Only last 4 digits are stored.</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedBuyer.paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                            {renderCardBrandIcon(pm.type)}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-gray-900">{pm.title}</h3>
                            <p className="text-[11px] text-gray-400">{pm.added}</p>
                          </div>
                        </div>
                        {pm.isDefault && (
                          <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-600 text-[10px] font-semibold">
                            DEFAULT
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-gray-600 space-y-0.5">
                        <p className="font-semibold text-gray-900">{pm.masked}</p>
                        {pm.extra && <p className="text-gray-400 text-[11px]">{pm.extra}</p>}
                        <p className="text-gray-400 text-[11px]">{pm.holder}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      {!pm.isDefault ? (
                        <button
                          type="button"
                          onClick={() => setDefaultPayment(selectedBuyer.id, pm.id)}
                          className="text-amber-600 font-medium hover:underline cursor-pointer"
                        >
                          Set as Default
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => removePayment(selectedBuyer.id, pm.id)}
                        className="text-red-500 font-medium hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900">Chargeback History</h3>
                  <span className="text-xs text-gray-400">
                    {selectedBuyer.chargebacks.length} item
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">ID</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Reason</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5">Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedBuyer.chargebacks.map((cb) => (
                        <tr key={cb.id}>
                          <td className="py-3 px-5 text-gray-500">{cb.id}</td>
                          <td className="py-3 px-4 text-gray-500">{cb.date}</td>
                          <td className="py-3 px-4 font-semibold text-gray-900">
                            £{cb.amount.toFixed(2)}
                          </td>
                          <td className="py-3 px-4 text-gray-500">{cb.orderId}</td>
                          <td className="py-3 px-4 text-gray-600">{cb.reason}</td>
                          <td className="py-3 px-4">
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-medium">
                              {cb.status}
                            </span>
                          </td>
                          <td className="py-3 px-5 text-gray-600">{cb.outcome}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: LOYALTY & REWARDS */}
          {activeTab === 'loyalty' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 bg-orange-50/40 border border-orange-200 rounded-2xl p-5 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold text-gray-400">CURRENT TIER</p>
                      <div className="flex items-center gap-2 mt-1">
                        <img src={crown.src} alt="" className="w-5 h-5 object-contain" />
                        <span className="text-lg font-bold text-[#ff7a00]">
                          {selectedBuyer.loyaltyTier}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-semibold text-gray-400">POINTS BALANCE</p>
                      <p className="text-xl font-bold text-gray-900 mt-0.5">
                        {selectedBuyer.pointsBalance.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span>{selectedBuyer.loyaltyTier}</span>
                      <span>
                        {selectedBuyer.nextTierName} at {selectedBuyer.nextTierPoints} points
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className="h-full bg-[#ff7a00] rounded-full transition-all"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              (selectedBuyer.pointsBalance / selectedBuyer.nextTierPoints) * 100
                            )
                          )}%`,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-gray-500">
                      {Math.max(
                        0,
                        selectedBuyer.nextTierPoints - selectedBuyer.pointsBalance
                      )}{' '}
                      points to {selectedBuyer.nextTierName}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-5">
                  <p className="text-[11px] font-semibold text-gray-400 mb-3">TIER BENEFITS</p>
                  <ul className="space-y-2 text-xs text-gray-600">
                    {TIER_BENEFITS.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Available Rewards</h3>
                </div>
                <div className="divide-y divide-gray-100">
                  {rewards.map((rw) => {
                    const canRedeem =
                      rw.status !== 'Redeemed' && selectedBuyer.pointsBalance >= rw.points
                    return (
                      <div
                        key={rw.id}
                        className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                            <img src={PointBalance.src} alt="" className="w-4 h-4 object-contain" />
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-gray-900">
                              {rw.title}
                            </p>
                            <p className="text-[11px] text-gray-400">
                              {rw.points.toLocaleString()} points
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!canRedeem}
                          onClick={() => redeemReward(rw)}
                          className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
                            rw.status === 'Redeemed'
                              ? 'bg-gray-100 text-gray-500'
                              : canRedeem
                              ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 cursor-pointer'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {rw.status === 'Redeemed'
                            ? 'Redeemed'
                            : canRedeem
                            ? 'Can Redeem'
                            : 'Locked'}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Points History</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[550px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">Date</th>
                        <th className="py-3 px-4">Action</th>
                        <th className="py-3 px-4">Detail</th>
                        <th className="py-3 px-4">Points</th>
                        <th className="py-3 px-5">Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {pointsHistory.map((row, idx) => (
                        <tr key={`${row.date}-${idx}`}>
                          <td className="py-3 px-5 text-gray-500">{row.date}</td>
                          <td className="py-3 px-4 text-gray-700">{row.action}</td>
                          <td className="py-3 px-4 text-gray-500">{row.detail}</td>
                          <td
                            className={`py-3 px-4 font-semibold ${
                              String(row.points).startsWith('+')
                                ? 'text-emerald-600'
                                : 'text-red-500'
                            }`}
                          >
                            {row.points}
                          </td>
                          <td className="py-3 px-5 text-gray-700">{row.balance.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: REVIEWS WRITTEN */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[
                  { label: 'Total Reviews', value: selectedBuyer.reviews.length },
                  { label: 'Avg Rating', value: '4.0' },
                  {
                    label: 'Published',
                    value: selectedBuyer.reviews.filter((r) => r.status === 'Published').length,
                  },
                  {
                    label: 'Flagged',
                    value: selectedBuyer.reviews.filter((r) => r.status === 'Flagged').length,
                  },
                ].map((c) => (
                  <div key={c.label} className="bg-white border border-gray-200 rounded-2xl p-4">
                    <p className="text-xl font-bold text-gray-900">{c.value}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{c.label}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3.5">
                {selectedBuyer.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className={`bg-white rounded-2xl p-5 border space-y-2 ${
                      rev.status === 'Flagged' ? 'border-red-200' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {renderStars(rev.rating)}
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            rev.status === 'Flagged'
                              ? 'bg-red-50 text-red-500'
                              : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          {rev.status}
                        </span>
                        <span className="text-[11px] text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">
                          {rev.helpful} found helpful
                        </span>
                        {rev.status === 'Flagged' && (
                          <button
                            type="button"
                            onClick={() => removeBuyerReview(selectedBuyer.id, rev.id)}
                            className="px-2.5 py-0.5 rounded-full border border-red-200 text-red-500 text-[11px] hover:bg-red-50 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900">{rev.title}</h4>
                    <p className="text-[11px] text-gray-400">{rev.productMeta}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{rev.body}</p>
                    <p className="text-[10px] text-gray-400 pt-1">Order: {rev.orderRef}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: Q&A POSTED */}
          {activeTab === 'qna' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="bg-white border border-gray-200 rounded-2xl p-4">
                  <p className="text-xl font-bold text-gray-900">{selectedBuyer.qna.length}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Questions Asked</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-4">
                  <p className="text-xl font-bold text-gray-900">
                    {selectedBuyer.qna.filter((q) => q.status === 'Answered').length}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Answered</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-4">
                  <p className="text-xl font-bold text-gray-900">
                    {selectedBuyer.qna.filter((q) => q.status === 'Pending').length}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Awaiting Answer</p>
                </div>
              </div>

              <div className="space-y-3.5">
                {selectedBuyer.qna.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">{item.productMeta}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            item.status === 'Answered'
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-amber-50 text-amber-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <span className="text-[11px] text-gray-400">
                        {item.date} · {item.helpful} found helpful
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-900">
                      <MessageSquare className="w-4 h-4 text-[#ff7a00] shrink-0" />
                      <span>{item.question}</span>
                    </div>

                    {item.response ? (
                      <div className="rounded-xl bg-orange-50/60 border border-orange-200 px-4 py-3 text-xs space-y-1">
                        <div className="flex items-center gap-2 font-semibold text-[#ff7a00]">
                          <span>Brand Response</span>
                          <span className="text-[11px] font-normal text-gray-400">
                            {item.responseDate}
                          </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{item.response}</p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-[11px] text-amber-600">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Awaiting response from brand</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: REFUNDS & DISPUTES */}
          {activeTab === 'refunds' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                    <RotateCcw className="w-4 h-4 text-red-500" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {(selectedBuyer.refundHistory || []).length}
                    </p>
                    <p className="text-[11px] text-gray-400">Total Refunds</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    <img src={lifetimespend.src} alt="" className="w-4 h-4 object-contain" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      £{totalRefundAmount.toFixed(2)}
                    </p>
                    <p className="text-[11px] text-gray-400">Total Refunded</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                    <Scale className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {(selectedBuyer.disputeHistory || []).length}
                    </p>
                    <p className="text-[11px] text-gray-400">Disputes Opened</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <img src={refundraterate.src} alt="" className="w-4 h-4 object-contain" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">{selectedBuyer.refundRate}</p>
                    <p className="text-[11px] text-gray-400">Refund Rate</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Refund History</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">Refund ID</th>
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Brand</th>
                        <th className="py-3 px-4">Reason</th>
                        <th className="py-3 px-4">Method</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-5">Processed By</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {(selectedBuyer.refundHistory || []).length === 0 ? (
                        <tr>
                          <td colSpan={9} className="py-8 text-center text-gray-400">
                            No refunds recorded for this buyer.
                          </td>
                        </tr>
                      ) : (
                        selectedBuyer.refundHistory.map((ref) => (
                          <tr key={ref.id}>
                            <td className="py-3.5 px-5 text-gray-500">{ref.id}</td>
                            <td className="py-3.5 px-4 text-gray-500">{ref.orderId}</td>
                            <td className="py-3.5 px-4 text-gray-500">{ref.date}</td>
                            <td className="py-3.5 px-4 font-semibold text-gray-900">
                              £{ref.amount.toFixed(2)}
                            </td>
                            <td className="py-3.5 px-4 text-gray-600">{ref.brand}</td>
                            <td className="py-3.5 px-4 text-gray-600">{ref.reason}</td>
                            <td className="py-3.5 px-4 text-gray-500">{ref.method}</td>
                            <td className="py-3.5 px-4">
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-medium">
                                {ref.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-gray-500">{ref.processedBy}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Dispute History</h3>
                </div>
                <div className="divide-y divide-gray-100">
                  {(selectedBuyer.disputeHistory || []).length === 0 ? (
                    <p className="p-6 text-center text-xs text-gray-400">
                      No disputes recorded for this buyer.
                    </p>
                  ) : (
                    selectedBuyer.disputeHistory.map((dis) => (
                      <div key={dis.id} className="p-5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-gray-500 font-medium">{dis.id}</span>
                            <span className="text-gray-400">{dis.orderId}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-medium">
                              {dis.status}
                            </span>
                          </div>
                          <span className="text-sm font-bold text-gray-900">
                            £{dis.amount.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-gray-900">
                          {dis.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-400">
                          <span>Opened: {dis.opened}</span>
                          <span>Resolved: {dis.resolved}</span>
                          <span>Assigned: {dis.assigned}</span>
                          <span className="text-emerald-600 font-medium">
                            Outcome: {dis.outcome}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: REFERRALS */}
          {activeTab === 'referrals' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    <img src={totalbuyers.src} alt="" className="w-4 h-4 object-contain" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {selectedBuyer.referrals?.total ?? 0}
                    </p>
                    <p className="text-[11px] text-gray-400">Total Referrals</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {selectedBuyer.referrals?.qualified ?? 0}
                    </p>
                    <p className="text-[11px] text-gray-400">Qualified</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    <img src={crown.src} alt="" className="w-4 h-4 object-contain" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {selectedBuyer.referrals?.pointsEarned ?? 0}
                    </p>
                    <p className="text-[11px] text-gray-400">Points Earned</p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                    <img src={PointBalance.src} alt="" className="w-4 h-4 object-contain" />
                  </div>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-gray-900">
                      {selectedBuyer.referrals?.code || 'N/A'}
                    </p>
                    <p className="text-[11px] text-gray-400">Referral Code</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-gray-900">Referral Link</h3>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <input
                    type="text"
                    readOnly
                    value={selectedBuyer.referrals?.link || ''}
                    className="flex-1 h-10 px-4 rounded-xl border border-gray-200 bg-white text-xs text-gray-700 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopyReferralLink(selectedBuyer.referrals?.link || '')}
                    className="inline-flex items-center justify-center gap-2 px-5 h-10 rounded-full bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </button>
                </div>
                <p className="text-[11px] text-gray-400">
                  Buyer earns 200 points per qualified referral (referral must place first order)
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Referred Buyers</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">Name</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Joined</th>
                        <th className="py-3 px-4">Orders</th>
                        <th className="py-3 px-4">Orders</th>
                        <th className="py-3 px-4">Total Spend</th>
                        <th className="py-3 px-4">Points Earned</th>
                        <th className="py-3 px-5 text-center">Qualified</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {(selectedBuyer.referrals?.referredBuyers || []).length === 0 ? (
                        <tr>
                          <td colSpan={8} className="py-8 text-center text-gray-400">
                            No referred buyers yet.
                          </td>
                        </tr>
                      ) : (
                        selectedBuyer.referrals.referredBuyers.map((refBuyer, idx) => (
                          <tr key={`${refBuyer.email}-${idx}`}>
                            <td className="py-3.5 px-5 font-medium text-gray-900">
                              {refBuyer.name}
                            </td>
                            <td className="py-3.5 px-4 text-gray-500">{refBuyer.email}</td>
                            <td className="py-3.5 px-4 text-gray-500">{refBuyer.joined}</td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                                  STATUS_BADGE[refBuyer.status] || 'bg-gray-100 text-gray-600'
                                }`}
                              >
                                {refBuyer.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-gray-600">{refBuyer.orders}</td>
                            <td className="py-3.5 px-4 font-semibold text-gray-900">
                              £{refBuyer.totalSpend.toFixed(2)}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-emerald-600">
                              {refBuyer.pointsEarned}
                            </td>
                            <td className="py-3.5 px-5 text-center">
                              {refBuyer.qualified ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 inline" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-red-500 inline" />
                              )}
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

          {/* TAB 11: PETS */}
          {activeTab === 'pets' && (
            <div className="space-y-4">
              {(selectedBuyer.pets || []).length === 0 ? (
                <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-400">
                  No pet profiles registered for this buyer.
                </div>
              ) : (
                selectedBuyer.pets.map((pet) => (
                  <div
                    key={pet.id}
                    className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
                  >
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-[#ff7a00]">
                        <PawPrint className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">{pet.name}</h3>
                        <p className="text-xs text-gray-400">{pet.species}</p>
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs border-b border-gray-100 pb-4">
                        <div>
                          <p className="text-gray-400 text-[11px]">Breed</p>
                          <p className="font-semibold text-gray-900 mt-0.5">{pet.breed}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-[11px]">Age</p>
                          <p className="font-semibold text-gray-900 mt-0.5">{pet.age}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-[11px]">Weight</p>
                          <p className="font-semibold text-gray-900 mt-0.5">{pet.weight}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-[11px]">Dietary Needs</p>
                          <p className="font-semibold text-gray-900 mt-0.5">{pet.dietaryNeeds}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-2">
                          Associated Orders
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          {(pet.orders || []).map((ordLabel) => (
                            <span
                              key={ordLabel}
                              className="px-3 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-600"
                            >
                              {ordLabel}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 12: SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-5">
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-gray-900">Active Sessions</h3>
                  <span className="text-xs text-gray-400">
                    {(selectedBuyer.sessions || []).length} items
                  </span>
                </div>
                <div className="divide-y divide-gray-100">
                  {(selectedBuyer.sessions || []).length === 0 ? (
                    <p className="p-6 text-center text-xs text-gray-400">
                      No active sessions.
                    </p>
                  ) : (
                    selectedBuyer.sessions.map((ses) => (
                      <div
                        key={ses.id}
                        className="px-5 py-4 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-[#ff7a00]">
                            {ses.device.toLowerCase().includes('iphone') ? (
                              <Smartphone className="w-4 h-4" />
                            ) : (
                              <Laptop className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs sm:text-sm font-semibold text-gray-900">
                                {ses.device}
                              </span>
                              {ses.current && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-medium">
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-gray-400">{ses.location}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs">
                          <span className="text-gray-400">{ses.lastActive}</span>
                          {!ses.current && (
                            <button
                              type="button"
                              onClick={() => handleRevokeSession(selectedBuyer.id, ses.id)}
                              className="px-3 py-1 rounded-full border border-red-200 text-red-500 text-[11px] font-medium hover:bg-red-50 cursor-pointer"
                            >
                              Revoke
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {(selectedBuyer.securityFlags || []).length > 0 && (
                <div className="space-y-2.5">
                  {selectedBuyer.securityFlags.map((flag) => (
                    <div
                      key={flag.id}
                      className="rounded-2xl bg-red-50/60 border border-red-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-red-600 inline-flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Suspicious Activity Flags</span>
                        </p>
                        <p className="text-xs text-red-500">{flag.message}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full border border-red-200 bg-white text-red-500 text-[11px] font-medium">
                        {flag.severity}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Login History (last 50)</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-[#fcfcfc]">
                        <th className="py-3 px-5">Date &amp; Time</th>
                        <th className="py-3 px-4">IP Address</th>
                        <th className="py-3 px-4">Detail</th>
                        <th className="py-3 px-4">Points</th>
                        <th className="py-3 px-5">Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {(selectedBuyer.loginHistory || []).length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-6 text-center text-gray-400">
                            No login history recorded.
                          </td>
                        </tr>
                      ) : (
                        selectedBuyer.loginHistory.map((row, idx) => (
                          <tr key={`${row.timestamp}-${idx}`}>
                            <td className="py-3 px-5 text-gray-500">{row.timestamp}</td>
                            <td className="py-3 px-4 text-gray-500">{row.ip}</td>
                            <td className="py-3 px-4 text-gray-600">{row.detail}</td>
                            <td className="py-3 px-4 font-semibold text-emerald-600">
                              {row.points}
                            </td>
                            <td className="py-3 px-5 text-gray-600">
                              {row.balance.toLocaleString()}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Password Changes</h3>
                </div>
                <div className="divide-y divide-gray-100">
                  {(selectedBuyer.passwordChanges || []).length === 0 ? (
                    <p className="p-6 text-center text-xs text-gray-400">
                      No recent password changes.
                    </p>
                  ) : (
                    selectedBuyer.passwordChanges.map((pc, idx) => (
                      <div
                        key={`${pc.date}-${idx}`}
                        className="px-5 py-3.5 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">{pc.label}</p>
                          <p className="text-[11px] text-gray-400">{pc.ip}</p>
                        </div>
                        <span className="text-gray-400">{pc.date}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 13: ADMIN ACTIONS */}
          {activeTab === 'admin-actions' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-6 bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Admin Actions</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => showToast(`Email sent to ${selectedBuyer.email}.`)}
                    className="h-11 px-4 rounded-xl bg-gray-100 text-gray-700 text-xs font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setBuyers((prev) =>
                        prev.map((b) =>
                          b.id === selectedBuyer.id ? { ...b, emailVerified: true } : b
                        )
                      )
                      showToast('Email verified manually.')
                    }}
                    className="h-11 px-4 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-medium hover:bg-emerald-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify Email Manually</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setBuyers((prev) =>
                        prev.map((b) =>
                          b.id === selectedBuyer.id ? { ...b, phoneVerified: true } : b
                        )
                      )
                      showToast('Phone verified manually.')
                    }}
                    className="h-11 px-4 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-medium hover:bg-emerald-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Verify Phone Manually</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => showToast(`Password reset email sent to ${selectedBuyer.email}.`)}
                    className="h-11 px-4 rounded-xl bg-gray-100 text-gray-700 text-xs font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Reset Password</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setBuyers((prev) =>
                        prev.map((b) =>
                          b.id === selectedBuyer.id ? { ...b, sessions: [] } : b
                        )
                      )
                      showToast('All active sessions revoked.')
                    }}
                    className="h-11 px-4 rounded-xl bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Revoke Sessions</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => showToast(`Read-only impersonation started for ${selectedBuyer.name}.`)}
                    className="h-11 px-4 rounded-xl bg-gray-100 text-gray-700 text-xs font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UserCog className="w-4 h-4" />
                    <span>Impersonate (Read-only)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateBuyerStatus(selectedBuyer.id, 'Suspended')}
                    className="h-11 px-4 rounded-xl bg-amber-50 text-amber-600 text-xs font-medium hover:bg-amber-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PauseCircle className="w-4 h-4" />
                    <span>Suspend Account</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateBuyerStatus(selectedBuyer.id, 'Banned')}
                    className="h-11 px-4 rounded-xl bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Ban className="w-4 h-4" />
                    <span>Ban Account</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setBuyers((prev) =>
                        prev.map((b) =>
                          b.id === selectedBuyer.id ? { ...b, sessions: [] } : b
                        )
                      )
                      showToast('Sessions force-revoked.')
                    }}
                    className="h-11 px-4 rounded-xl bg-red-50/70 text-red-500 text-xs font-medium hover:bg-red-100 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Revoke Sessions</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => showToast(`Merge actions queued for ${selectedBuyer.id}.`)}
                    className="h-11 px-4 rounded-xl bg-gray-100 text-gray-700 text-xs font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <GitMerge className="w-4 h-4" />
                    <span>Merge Actions</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                  <h3 className="text-sm font-bold text-gray-900">Award Loyalty Points</h3>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Points Amount
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={pointsAmount}
                      onChange={(e) => setPointsAmount(e.target.value)}
                      placeholder="e.g. 500"
                      className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Reason
                    </label>
                    <input
                      type="text"
                      value={pointsReason}
                      onChange={(e) => setPointsReason(e.target.value)}
                      placeholder="e.g. Goodwill gesture for delayed order"
                      className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAwardPoints}
                    className="w-full h-11 rounded-full bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer"
                  >
                    Award Points
                  </button>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
                  <h3 className="text-sm font-bold text-gray-900">Issue Platform Credit</h3>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Credit Amount (£)
                    </label>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={creditAmount}
                      onChange={(e) => setCreditAmount(e.target.value)}
                      placeholder="e.g. 10.00"
                      className="w-full h-10 px-3.5 rounded-xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#ff7a00]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleIssueCredit}
                    className="w-full h-11 rounded-full bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600 transition cursor-pointer"
                  >
                    Issue Credit
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      ) : (
        /* BUYER ACCOUNTS LIST VIEW */
        <main className="px-3 sm:px-6 py-5 space-y-5">
          {/* Heading + Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Buyer Accounts</h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                8 total applications in your catalogue
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => showToast('Bulk account actions menu ready.')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-orange-400 transition cursor-pointer"
              >
                <img src={accountacive.src} alt="" className="w-3.5 h-3.5 object-contain" />
                <span>Account Actions</span>
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff7a00] text-white text-xs font-semibold hover:bg-[#e86e00] transition cursor-pointer"
              >
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Buyers', value: summaryCounts.total, icon: totalbuyers },
              { label: 'Active (90d)', value: summaryCounts.active, icon: active },
              { label: 'Suspended / Banned', value: summaryCounts.suspendedOrBanned, icon: lifetimesuspended },
              { label: 'Subscription Active', value: summaryCounts.subActive, icon: subscriptionactive },
            ].map((card) => (
              <div
                key={card.label}
                className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                  <img src={card.icon.src} alt="" className="w-5 h-5 object-contain" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">{card.value}</p>
                  <p className="text-xs text-gray-400">{card.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Status Filter Tabs (Scrollable, Scrollbar Hidden) */}
          <div className={`flex items-center gap-6 border-b border-gray-200 ${SCROLLBAR_HIDE_CLASS}`}>
            {[
              { id: 'All', label: `All (${summaryCounts.total})` },
              { id: 'Active', label: 'Active (Last 90d)' },
              { id: 'Dormant', label: 'Dormant' },
              { id: 'Suspended', label: 'Suspended' },
              { id: 'Banned', label: 'Banned' },
            ].map((t) => {
              const isActive = statusTab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setStatusTab(t.id)
                    setPageIndex(1)
                  }}
                  className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive ? 'text-[#ff7a00]' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {t.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7a00] rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Search & Dropdown Filters */}
          <div ref={dropdownWrapRef} className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-[270px]">
              <img
                src={search.src}
                alt=""
                className="w-3.5 h-3.5 object-contain absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPageIndex(1)
                }}
                placeholder="Search by name, email, phone, order ID..."
                className="w-full h-10 pl-9 pr-4 rounded-xl bg-white border border-gray-200 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#ff7a00]"
              />
            </div>

            {/* Tiers Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'tier' ? null : 'tier'))}
                className="h-10 min-w-[130px] px-3.5 rounded-xl bg-white border border-gray-200 flex items-center justify-between gap-2 text-xs font-medium text-gray-700 cursor-pointer"
              >
                <span>{tierFilter}</span>
                <img src={dropdown.src} alt="" className="w-3 h-3 object-contain" />
              </button>
              {openDropdown === 'tier' && (
                <div className="absolute left-0 mt-1.5 w-40 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30">
                  {['All Tiers', 'Gold', 'Silver', 'Bronze'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setTierFilter(opt)
                        setOpenDropdown(null)
                        setPageIndex(1)
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-gray-50 cursor-pointer"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'location' ? null : 'location'))}
                className="h-10 min-w-[140px] px-3.5 rounded-xl bg-white border border-gray-200 flex items-center justify-between gap-2 text-xs font-medium text-gray-700 cursor-pointer"
              >
                <span>{locationFilter}</span>
                <img src={dropdown.src} alt="" className="w-3 h-3 object-contain" />
              </button>
              {openDropdown === 'location' && (
                <div className="absolute left-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30">
                  {['All Locations', 'London', 'Manchester', 'Birmingham', 'Leeds', 'Bristol', 'Edinburgh'].map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setLocationFilter(opt)
                          setOpenDropdown(null)
                          setPageIndex(1)
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-gray-50 cursor-pointer"
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Spend Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((d) => (d === 'spend' ? null : 'spend'))}
                className="h-10 min-w-[130px] px-3.5 rounded-xl bg-white border border-gray-200 flex items-center justify-between gap-2 text-xs font-medium text-gray-700 cursor-pointer"
              >
                <span>{spendFilter}</span>
                <img src={dropdown.src} alt="" className="w-3 h-3 object-contain" />
              </button>
              {openDropdown === 'spend' && (
                <div className="absolute left-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30">
                  {['All Spend', 'Under £500', '£500 - £1,500', '£1,500+'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setSpendFilter(opt)
                        setOpenDropdown(null)
                        setPageIndex(1)
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-gray-50 cursor-pointer"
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
                checked={hasActiveSubsOnly}
                onChange={(e) => {
                  setHasActiveSubsOnly(e.target.checked)
                  setPageIndex(1)
                }}
                className="accent-[#ff7a00] rounded cursor-pointer"
              />
              <span>Has active subs</span>
            </label>

            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              Clear filters
            </button>
          </div>

          {/* Buyers Table */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-[11px] font-medium text-gray-400 bg-[#fcfcfc]">
                    <th className="py-3.5 px-5">Buyer</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 px-3">Tier</th>
                    <th className="py-3.5 px-3 text-center">Order ID</th>
                    <th className="py-3.5 px-3">Lifetime spend</th>
                    <th className="py-3.5 px-3 text-center">Active Subs</th>
                    <th className="py-3.5 px-3">Registered</th>
                    <th className="py-3.5 px-3">Location</th>
                    <th className="py-3.5 px-5 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {visibleBuyers.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-12 text-center text-gray-400">
                        No buyers match your current filters.
                      </td>
                    </tr>
                  ) : (
                    visibleBuyers.map((buyer) => (
                      <tr key={buyer.id} className="hover:bg-gray-50/70 transition-colors">
                        <td className="py-4 px-5">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBuyerId(buyer.id)
                              setActiveTab('overview')
                            }}
                            className="text-left cursor-pointer group"
                          >
                            <span className="block font-semibold text-gray-900 group-hover:text-[#ff7a00] transition">
                              {buyer.name}
                            </span>
                            <span className="block text-[11px] text-gray-400">{buyer.email}</span>
                            <span className="block text-[10px] text-gray-400">{buyer.id}</span>
                          </button>
                        </td>
                        <td className="py-4 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                              STATUS_BADGE[buyer.status] || 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {buyer.status}
                          </span>
                        </td>
                        <td className="py-4 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                              TIER_BADGE[buyer.tier] || 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {buyer.tier}
                          </span>
                        </td>
                        <td className="py-4 px-3 text-center text-gray-500">{buyer.orderId}</td>
                        <td className="py-4 px-3 font-semibold text-gray-900 whitespace-nowrap">
                          £{buyer.lifetimeSpend.toLocaleString('en-GB', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-4 px-3 text-center">
                          <span className="inline-flex items-center justify-center gap-1 text-emerald-600 font-semibold">
                            <img src={subscriptionactive.src} alt="" className="w-3.5 h-3.5 object-contain" />
                            <span>{buyer.activeSubs}</span>
                          </span>
                        </td>
                        <td className="py-4 px-3 text-gray-500 whitespace-nowrap">
                          {buyer.registered}
                        </td>
                        <td className="py-4 px-3 text-gray-700 whitespace-nowrap">
                          {buyer.location}
                        </td>
                        <td className="py-4 px-5 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBuyerId(buyer.id)
                              setActiveTab('overview')
                            }}
                            className="p-1.5 rounded-lg hover:bg-orange-50 transition cursor-pointer"
                            title="View buyer details"
                          >
                            <Eye className="w-4 h-4 text-gray-500 inline" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
            <span>
              Showing {visibleBuyers.length} of {filteredBuyers.length} products
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={pageIndex === 1}
                onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPageIndex(n)}
                    className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer ${
                      pageIndex === n ? 'bg-[#ff7a00] text-white' : 'text-gray-600 hover:bg-gray-100'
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
              >
                &gt;
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
