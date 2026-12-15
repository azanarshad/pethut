'use client'

import Choose from '@/components/Choose'
import Footer from '@/components/Footer'
import Multibanner from '@/components/Multibanner'
import Navbar from '@/components/Navbar'
import Notification from '@/components/Notification'
import React, { useState } from 'react'
import listeningdog from '../assets/listeningDog.png'
import listeningcat from '../assets/listeningCat.png'
import delivery from '../assets/delivery.png'
import download from '../assets/download.png'
import stop from '../assets/stop.png'
import p from '../assets/p.png'
import expected from '../assets/Expected.png'
import delivered from '../assets/Delivered.png'
import outfordelivery from '../assets/outfordelivery.png'
import orderplaced from '../assets/OrderPlaced.png'
import Confirmed from '../assets/Confirmed.png'
import call from '../assets/call.png'
import subscription from '../assets/subscription.png'
import headphone from '../assets/headphone.png'
import logopaw from '../assets/LogoPaw.png'
import BoldButton from '@/components/BoldButton'
import TransparentButton from '@/components/TransparentButton'

const TRACKING_STEPS = [
  {
    key: 'placed',
    label: 'Order Placed',
    sub: '12 May, 10:15 AM',
    icon: orderplaced,
  },
  {
    key: 'confirmed',
    label: 'Confirmed',
    sub: '12 May, 11:00 AM',
    icon: Confirmed,
  },
  {
    key: 'out',
    label: 'Out for Delivery',
    sub: '14 May, 08:30 AM',
    icon: outfordelivery,
  },
  {
    key: 'expected',
    label: 'Expected',
    sub: '14 May, 02:00 PM',
    icon: expected,
  },
  {
    key: 'delivered',
    label: 'Delivered',
    sub: 'Pending',
    icon: delivered,
  },
]

const HISTORY_LOGS = [
  {
    time: '14 May, 08:30 AM',
    detail: 'Out for delivery with PetHut Express Courier',
  },
  {
    time: '13 May, 06:45 PM',
    detail: 'Arrived at local distribution hub',
  },
  {
    time: '13 May, 02:10 PM',
    detail: 'Dispatched from fulfilment centre',
  },
  {
    time: '12 May, 11:00 AM',
    detail: 'Payment confirmed & order queued for packing',
  },
]

const ORDER_ITEMS = [
  {
    id: 1,
    title: 'Royal Canin Maxi Adult Dry Dog Food — Chicken & Rice, 10kg',
    badge: 'HutPass Every 4 Weeks',
    qty: 'Qty: 1',
    price: '£44.99',
    image: p,
  },
  {
    id: 2,
    title: 'Purina Pro Plan Veterinary Diets FortiFlora Dog Supplement, 30 Sachets',
    badge: 'HutPass Every 4 Weeks',
    qty: 'Qty: 2',
    price: '£23.98',
    image: p,
  },
]

const primaryIconStyle = {
  filter:
    'invert(53%) sepia(74%) saturate(2486%) hue-rotate(356deg) brightness(99%) contrast(95%)',
}

export default function MyOrder() {
  // 3 = Expected (first 4 steps active/primary, last step 'Delivered' inactive)
  const [activeStepIdx, setActiveStepIdx] = useState(3)
  const [showHistory, setShowHistory] = useState(true)
  const [emailSmsUpdates, setEmailSmsUpdates] = useState(true)
  const [isSaved, setIsSaved] = useState(false)
  const [orderCancelled, setOrderCancelled] = useState(false)
  const [actionNotice, setActionNotice] = useState('')

  const getImgSrc = (img) =>
    typeof img === 'object' && img?.src ? img.src : img

  const handleDownloadInvoice = () => {
    setActionNotice('Invoice #PH-2026-884321 downloaded successfully.')
  }

  const handleCancelOrder = () => {
    setOrderCancelled(true)
    setActionNotice('Order #PH-2026-884321 cancellation request submitted.')
  }

  const handleActionNotice = (labelText) => {
    setActionNotice(`${labelText} updated for Order #PH-2026-884321.`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Notification />
      <Navbar />
      <Choose />
      <Multibanner
        title={'My Order'}
        subtitle={'Home / Contact Us / Track Your Order / My Order'}
      />

      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-5">
        {actionNotice && (
          <div className="rounded-xl bg-fifth border border-primary/30 px-4 py-3 flex items-center justify-between text-xs sm:text-sm text-black">
            <span>{actionNotice}</span>
            <button
              type="button"
              onClick={() => setActionNotice('')}
              className="text-primary font-semibold hover:underline cursor-pointer ml-4 w-fit"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Top Order Header Card (bg-secondary) */}
        <section className="bg-secondary rounded-2xl border border-gray-200 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-base sm:text-lg font-bold text-black">
                  Order #PH-2026-884321
                </h1>
                <button
                  type="button"
                  onClick={() => setIsSaved((prev) => !prev)}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer w-fit"
                >
                  {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>
              <p className="text-xs text-third mt-1">
                Placed on 12 May 2026 • Expected delivery 14 May 2026
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fifth text-primary text-xs font-semibold border border-primary/20">
                <img
                  src={getImgSrc(delivery)}
                  alt="Status"
                  className="w-3.5 h-3.5 object-contain"
                  style={primaryIconStyle}
                />
                {orderCancelled
                  ? 'Cancellation Requested'
                  : TRACKING_STEPS[activeStepIdx]?.label}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fifth text-primary text-xs font-semibold border border-primary/20">
                <img
                  src={getImgSrc(subscription)}
                  alt="HutPass"
                  className="w-3.5 h-3.5 object-contain"
                  style={primaryIconStyle}
                />
                HutPass Active
              </span>
            </div>
          </div>
        </section>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            {/* Tracking Stepper & Details Card (bg-secondary) */}
            <section className="bg-secondary rounded-2xl border border-gray-200 p-4 sm:p-6 space-y-6">
              {/* 5-Step Progress Bar with Full Connection Line Across All 5 Steps */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-5 left-[10%] right-[10%] h-[2px] bg-primary z-0"
                />

                <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-2">
                  {TRACKING_STEPS.map((step, idx) => {
                    const isDeliveredStep = step.key === 'delivered'
                    const completed = !isDeliveredStep && !orderCancelled
                    return (
                      <button
                        key={step.key}
                        type="button"
                        onClick={() => {
                          setOrderCancelled(false)
                          setActiveStepIdx(idx)
                        }}
                        className="flex flex-col items-center text-center cursor-pointer focus:outline-none w-full"
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center border transition ${
                            completed
                              ? 'bg-primary border-primary'
                              : 'bg-white border-gray-300'
                          }`}
                        >
                          <img
                            src={getImgSrc(step.icon)}
                            alt={step.label}
                            className={`w-5 h-5 object-contain ${
                              completed ? 'brightness-0 invert' : 'opacity-70'
                            }`}
                          />
                        </div>
                        <span
                          className={`text-xs font-semibold mt-2 ${
                            completed ? 'text-black' : 'text-third'
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="text-[11px] text-third mt-0.5">
                          {step.sub}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Courier & History Box */}
              <div className="rounded-xl bg-white border border-gray-200 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-fifth flex items-center justify-center shrink-0 border border-primary/20">
                      <img
                        src={getImgSrc(delivery)}
                        alt="Out for delivery truck"
                        className="w-4 h-4 object-contain"
                        style={primaryIconStyle}
                      />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-black">
                        DPD • Tracking #DPD99482710UK
                      </p>
                      <p className="text-[11px] text-third">
                        Estimated arrival: Today, 2:00 PM – 4:00 PM
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => handleActionNotice('Live package tracking')}
                    className="w-fit shrink-0"
                  >
                    <BoldButton text="Track Package" />
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-black font-medium">
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span>Courier out for delivery in your area</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium">
                    <img
                      src={getImgSrc(expected)}
                      alt="Expected"
                      className="w-3.5 h-3.5 object-contain shrink-0"
                      style={primaryIconStyle}
                    />
                    <span>Signature or safe-place drop available</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowHistory((prev) => !prev)}
                    className="text-xs font-semibold text-primary hover:underline pt-1 cursor-pointer w-fit block"
                  >
                    {showHistory ? 'Hide history' : 'Show history'}
                  </button>

                  {showHistory && (
                    <ul className="pl-3 border-l border-gray-200 space-y-2 pt-1">
                      {HISTORY_LOGS.map((log, i) => (
                        <li key={i} className="text-xs">
                          <p className="font-medium text-black">{log.detail}</p>
                          <p className="text-[11px] text-third">{log.time}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Items in Delivery */}
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-black">
                  Items in Delivery
                </h2>

                <div className="space-y-3">
                  {ORDER_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white border border-gray-200 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        <img
                          src={getImgSrc(item.image)}
                          alt={item.title}
                          className="w-14 h-14 rounded-lg object-contain bg-fifth/50 p-1.5 border border-gray-200 shrink-0"
                        />
                        <div>
                          <h3 className="text-xs sm:text-sm font-semibold text-black leading-snug">
                            {item.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="text-[11px] font-semibold text-primary bg-fifth px-2 py-0.5 rounded border border-primary/15">
                              {item.badge}
                            </span>
                            <span className="text-xs text-third">
                              {item.qty}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm font-bold text-black sm:text-right shrink-0">
                        {item.price}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* This delivery is part of your HutPass Section */}
              <div className="rounded-xl bg-fifth border border-primary/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0 border border-primary/20">
                    <img
                      src={getImgSrc(subscription)}
                      alt="HutPass"
                      className="w-4 h-4 object-contain"
                      style={primaryIconStyle}
                    />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-black">
                      This delivery is part of your HutPass
                    </p>
                    <p className="text-xs text-third mt-0.5 leading-relaxed">
                      Your repeat delivery scheduled through HutPass. Manage
                      delivery dates or pause anytime.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <div
                    onClick={() => handleActionNotice('HutPass schedule')}
                    className="w-fit"
                  >
                    <BoldButton text="Manage HutPass" />
                  </div>
                  <div
                    onClick={() => handleActionNotice('HutPass skip/pause')}
                    className="w-fit"
                  >
                    <TransparentButton text="Skip or Pause" />
                  </div>
                </div>
              </div>

              {/* Action Buttons Row: Exact Styling for Download, Request Return & Cancel Order */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadInvoice}
                  className="w-fit h-9 inline-flex items-center gap-2 px-3.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition cursor-pointer"
                >
                  <img
                    src={getImgSrc(download)}
                    alt="Download"
                    className="w-3.5 h-3.5 object-contain"
                  />
                  <span>Download</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleActionNotice('Return request')}
                  className="w-fit h-9 inline-flex items-center gap-2 px-3.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition cursor-pointer"
                >
                  <img
                    src={getImgSrc(delivery)}
                    alt="Request Return"
                    className="w-3.5 h-3.5 object-contain"
                  />
                  <span>Request Return</span>
                </button>

                <button
                  type="button"
                  onClick={handleCancelOrder}
                  className="w-fit h-9 inline-flex items-center gap-2 px-3.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition cursor-pointer"
                >
                  <img
                    src={getImgSrc(stop)}
                    alt="Cancel Order"
                    className="w-3.5 h-3.5 object-contain"
                  />
                  <span>Cancel Order</span>
                </button>
              </div>
            </section>

            {/* Delivery Address Card (bg-fifth, exact line-by-line format) */}
            <section className="bg-fifth rounded-2xl border border-primary/25 p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">
                Delivering to
              </p>
              <div className="text-xs sm:text-sm text-black leading-relaxed space-y-0.5">
                <p className="font-bold">Alex Morgan</p>
                <p>42 Meadowsweet Lane</p>
                <p>Kensington</p>
                <p>London</p>
                <p>SW7 4AB</p>
                <p className="text-third">United Kingdom</p>
              </div>
            </section>

            {/* Email & SMS Updates Card */}
            <section className="bg-secondary rounded-2xl border border-gray-200 p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-fifth flex items-center justify-center shrink-0 border border-primary/20">
                  <img
                    src={getImgSrc(call)}
                    alt="Email & SMS updates"
                    className="w-4 h-4 object-contain"
                    style={primaryIconStyle}
                  />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-black">
                    Email &amp; SMS updates
                  </p>
                  <p className="text-xs text-third mt-0.5">
                    Get real-time order and delivery notifications via email and
                    SMS.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={emailSmsUpdates}
                onClick={() => setEmailSmsUpdates((prev) => !prev)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 border ${
                  emailSmsUpdates
                    ? 'bg-primary border-primary'
                    : 'bg-gray-300 border-gray-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    emailSmsUpdates ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </section>
          </div>

          {/* Right Column: Order Summary Card (4 cols, bg-secondary) */}
          <aside className="lg:col-span-4 bg-secondary rounded-2xl border border-gray-200 p-4 sm:p-6 space-y-4">
            <h2 className="text-sm sm:text-base font-bold text-black pb-3 border-b border-gray-200">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-third">Subtotal</span>
                <span className="font-semibold text-black">£68.97</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-third">Delivery</span>
                <span className="font-semibold text-primary">FREE</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-third">VAT</span>
                <span className="font-semibold text-black">£11.50</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
              <span className="text-sm font-bold text-black">Total Paid</span>
              <span className="text-base font-extrabold text-black">
                £68.97
              </span>
            </div>

            <div className="pt-3 space-y-1.5 text-[11px] text-third border-t border-gray-200">
              <p>Paid by card ending in •••• 4829</p>
              <p>VAT included where applicable</p>
              <p>Returns available within 30 days</p>
            </div>
          </aside>
        </div>

        {/* Need Help With Your Order? Contact Us Section */}
        <section className="pt-4 pb-2 space-y-5">
          <div className="flex items-center justify-center gap-2 text-center">
            <h2 className="text-lg sm:text-xl font-extrabold text-black">
              Need Help With Your Order? Contact Us
            </h2>
            <img
              src={getImgSrc(logopaw)}
              alt="Paw"
              className="w-4 h-4 object-contain"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            {/* Left: listeningcat */}
            <div className="md:col-span-3 flex items-center justify-center rounded-2xl bg-fifth/60 border border-gray-200 p-2">
              <img
                src={getImgSrc(listeningcat)}
                alt="Support Cat"
                className="w-full h-44 md:h-48 object-cover rounded-xl"
              />
            </div>

            {/* Center: bg-fifth Card */}
            <div className="md:col-span-6 bg-fifth rounded-2xl border border-primary/25 p-5 sm:p-6 flex flex-col items-center justify-center text-center space-y-2">
              <div className="inline-flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
                <img
                  src={getImgSrc(headphone)}
                  alt="Headphone"
                  className="w-4 h-4 object-contain"
                  style={primaryIconStyle}
                />
                <span>Our Customer Service Team is available:</span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-black">
                Monday to Friday: 8:00 AM – 8:00 PM
              </p>
              <p className="text-xs text-third">
                Saturday &amp; Sunday: 9:00 AM – 5:00 PM
              </p>

              <p className="text-xs sm:text-sm font-bold text-primary pt-1">
                0800 123 4567
              </p>
            </div>

            {/* Right: listeningdog */}
            <div className="md:col-span-3 flex items-center justify-center rounded-2xl bg-fifth/60 border border-gray-200 p-2">
              <img
                src={getImgSrc(listeningdog)}
                alt="Support Dog"
                className="w-full h-44 md:h-48 object-cover rounded-xl"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
