
'use client'

import Choose from '@/components/Choose'
import Multibanner from '@/components/Multibanner'
import Navbar from '@/components/Navbar'
import Notification from '@/components/Notification'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import delivery from '../assets/delivery.png'
import Footer from '@/components/Footer'

const MOCK_ORDERS = {
  'PH-2026-DEMO01': {
    email: 'alex@pethut.co.uk',
    status: 'Out for Delivery',
    eta: 'Today, between 2:00 PM – 5:00 PM',
    carrier: 'PetHut Express Courier',
    items: 'Dry Dog Food (3kg) × 1',
  },
  'PH-2026-DEMO02': {
    email: 'alex@pethut.co.uk',
    status: 'Packed at Warehouse',
    eta: 'Tomorrow, by 6:00 PM',
    carrier: 'PetHut Standard Shipping',
    items: 'Cat Treats Bundle × 2',
  },
}

function TrackOrder() {
  const router = useRouter()

  const [orderNumber, setOrderNumber] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [trackedOrder, setTrackedOrder] = useState(null)
  const [loginNotice, setLoginNotice] = useState('')

  // Apne auth state / session ke mutabiq true/false set kar sakte hain
  const [isLoggedIn] = useState(false)

  const getImgSrc = (img) =>
    typeof img === 'object' && img?.src ? img.src : img

  const handleTrackSubmit = (e) => {
    e.preventDefault()
    setError('')
    setTrackedOrder(null)
    setLoginNotice('')

    const cleanOrder = orderNumber.trim().toUpperCase()
    const cleanEmail = email.trim().toLowerCase()

    if (!cleanOrder || !cleanEmail) {
      setError('Please enter both your order number and email address.')
      return
    }

    router.push(
      `/verify-email?order=${encodeURIComponent(cleanOrder)}&email=${encodeURIComponent(cleanEmail)}`
    )
  }

  const handleVerifyEmailClick = (e) => {
    e.preventDefault()
    const query = email.trim()
      ? `?email=${encodeURIComponent(email.trim())}`
      : ''
    router.push(`/verify-email${query}`)
  }

  const handleMyOrdersClick = (e) => {
    e.preventDefault()
    setError('')
    setLoginNotice('')

    const hasSession =
      isLoggedIn ||
      (typeof window !== 'undefined' &&
        Boolean(
          window.localStorage?.getItem('isLoggedIn') ||
            window.localStorage?.getItem('token') ||
            window.localStorage?.getItem('user')
        ))

    if (!hasSession) {
      setLoginNotice(
        'Please confirm you are logged in or verify your email first to view My Orders.'
      )
      return
    }

    router.push('/my-orders')
  }

  return (
    <div>
      <Notification />
      <Navbar />
      <Choose />
      <Multibanner
        title={'Track Your Order'}
        subtitle={'Home / Contact Us / Track Your Order'}
      />

      {/* Main Track Order Section */}
      <section className="w-full bg-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[440px] mx-auto bg-white rounded-2xl border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.06)] px-5 sm:px-8 py-7 sm:py-8">
          {/* Top Icon + Heading */}
          <div className="flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] flex items-center justify-center mb-3.5">
              <img
                src={getImgSrc(delivery)}
                alt="Track Order"
                className="w-6 h-6 object-contain"
                style={{
                  filter:
                    'brightness(0) saturate(100%) invert(64%) sepia(78%) saturate(1000%) hue-rotate(350deg) brightness(99%) contrast(94%)',
                }}
              />
            </div>

            <h1 className="text-[20px] sm:text-[22px] font-bold text-[#1E1E1E] leading-tight">
              Track your order
            </h1>
            <p className="text-[12px] sm:text-[13px] text-[#6B7280] mt-1.5 leading-relaxed">
              Enter your order number and the email used at checkout.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleTrackSubmit} className="mt-6 space-y-4">
            {/* Order Number */}
            <div>
              <label
                htmlFor="orderNumber"
                className="block text-[12px] font-medium text-[#374151] mb-1.5"
              >
                Order Number
              </label>
              <input
                id="orderNumber"
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="PH-2026-DEMO01"
                className="w-full h-10 px-3.5 rounded-lg border border-gray-200 bg-white text-[13px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#F58220] transition"
              />
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="emailAddress"
                className="block text-[12px] font-medium text-[#374151] mb-1.5"
              >
                Email address
              </label>
              <input
                id="emailAddress"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@pethut.co.uk"
                className="w-full h-10 px-3.5 rounded-lg border border-gray-200 bg-white text-[13px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#F58220] transition"
              />
            </div>

            {/* Helper Hint */}
            <p className="text-[11px] text-[#6B7280] text-center leading-[1.5] pt-0.5">
              Demo orders: try{' '}
              <button
                type="button"
                onClick={() => {
                  setOrderNumber('PH-2026-DEMO01')
                  setEmail('alex@pethut.co.uk')
                  setError('')
                  setLoginNotice('')
                }}
                className="font-medium text-[#374151] hover:text-[#F58220] underline-offset-2 hover:underline cursor-pointer"
              >
                PH-2026-DEMO01
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => {
                  setOrderNumber('PH-2026-DEMO02')
                  setEmail('alex@pethut.co.uk')
                  setError('')
                  setLoginNotice('')
                }}
                className="font-medium text-[#374151] hover:text-[#F58220] underline-offset-2 hover:underline cursor-pointer"
              >
                PH-2026-DEMO02
              </button>{' '}
              with{' '}
              <a
                href="/verify-email"
                onClick={handleVerifyEmailClick}
                className="font-medium text-[#374151] hover:text-[#F58220] underline-offset-2 hover:underline"
              >
                alex@pethut.co.uk
              </a>
            </p>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-[12px] text-red-600 text-center">
                {error}
              </div>
            )}

            {/* Login Confirmation Notice */}
            {loginNotice && (
              <div className="rounded-lg bg-[#FFF8F1] border border-[#FDE2C4] px-3.5 py-2.5 text-[12px] text-[#374151] text-center space-y-1.5">
                <p>{loginNotice}</p>
                <a
                  href="/verify-email"
                  onClick={handleVerifyEmailClick}
                  className="inline-block font-semibold text-[#F58220] hover:underline"
                >
                  Go to Verify Email →
                </a>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-10 sm:h-11 rounded-lg bg-[#F58220] hover:bg-[#e27314] active:scale-[0.99] text-white text-[13px] sm:text-[14px] font-semibold shadow-sm transition cursor-pointer mt-1"
            >
              Find My Order
            </button>
          </form>

          {/* Order Result Card when tracked */}
          {trackedOrder && (
            <div className="mt-5 rounded-xl bg-[#FFF8F1] border border-[#FDE2C4] p-4 text-[12px] text-[#374151] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#111827]">
                  Order #{trackedOrder.orderNumber}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F58220]/15 text-[#D96B0F] text-[11px] font-semibold">
                  {trackedOrder.status}
                </span>
              </div>
              <p className="text-[#4B5563]">
                <span className="font-medium text-[#111827]">Estimated:</span>{' '}
                {trackedOrder.eta}
              </p>
              <p className="text-[#4B5563]">
                <span className="font-medium text-[#111827]">Carrier:</span>{' '}
                {trackedOrder.carrier}
              </p>
              <p className="text-[#4B5563]">
                <span className="font-medium text-[#111827]">Items:</span>{' '}
                {trackedOrder.items}
              </p>
            </div>
          )}

          {/* Bottom Link */}
          <p className="text-[11px] sm:text-[12px] text-[#6B7280] text-center mt-5">
            Logged in?{' '}
            <a
              href="/my-orders"
              onClick={handleMyOrdersClick}
              className="font-semibold text-[#F58220] hover:underline"
            >
              Find it in My Orders
            </a>
          </p>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default TrackOrder
