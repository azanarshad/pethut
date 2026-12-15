'use client'

import Choose from '@/components/Choose'
import Footer from '@/components/Footer'
import Multibanner from '@/components/Multibanner'
import Navbar from '@/components/Navbar'
import Notification from '@/components/Notification'
import React, { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import delivery from '../assets/delivery.png'

export default function VerifyEmail() {
  const router = useRouter()

  const [email, setEmail] = useState('demo@pethut.co.uk')
  const [editingEmail, setEditingEmail] = useState(false)
  const [tempEmail, setTempEmail] = useState('demo@pethut.co.uk')
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [statusMsg, setStatusMsg] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)

  const inputRefs = useRef([])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const queryEmail = params.get('email')
      if (queryEmail) {
        setEmail(queryEmail)
        setTempEmail(queryEmail)
      }
    }
  }, [])

  useEffect(() => {
    if (resendCooldown <= 0) return
    const timer = setTimeout(() => {
      setResendCooldown((prev) => prev - 1)
    }, 1000)
    return () => clearTimeout(timer)
  }, [resendCooldown])

  const getImgSrc = (img) =>
    typeof img === 'object' && img?.src ? img.src : img

  const handleDigitChange = (index, value) => {
    setError('')
    setStatusMsg('')

    const digitsOnly = value.replace(/\D/g, '')
    if (!digitsOnly) {
      const updated = [...code]
      updated[index] = ''
      setCode(updated)
      return
    }

    if (digitsOnly.length > 1) {
      const pasted = digitsOnly.slice(0, 6).split('')
      const nextCode = ['', '', '', '', '', '']
      for (let i = 0; i < pasted.length; i++) {
        nextCode[i] = pasted[i]
      }
      setCode(nextCode)
      const focusIdx = Math.min(pasted.length, 5)
      inputRefs.current[focusIdx]?.focus()
      return
    }

    const updated = [...code]
    updated[index] = digitsOnly
    setCode(updated)

    if (index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerifySubmit = (e) => {
    e.preventDefault()
    setError('')

    const enteredOtp = code.join('')
    if (enteredOtp.length < 6) {
      setError('Please enter the complete 6-digit verification code.')
      return
    }

    if (typeof window !== 'undefined') {
      try {
        window.localStorage?.setItem('isLoggedIn', 'true')
        window.localStorage?.setItem('verifiedEmail', email)
      } catch {}
    }

    router.push('/my-orders')
  }

  const handleUseDifferentEmail = () => {
    setTempEmail(email)
    setEditingEmail((prev) => !prev)
    setError('')
    setStatusMsg('')
  }

  const handleSaveNewEmail = (e) => {
    e.preventDefault()
    const clean = tempEmail.trim()
    if (!clean) {
      setError('Please enter a valid email address.')
      return
    }
    setEmail(clean)
    setEditingEmail(false)
    setCode(['', '', '', '', '', ''])
    setError('')
    setStatusMsg(`A new 6-digit code was sent to ${clean}.`)
    setResendCooldown(30)
    inputRefs.current[0]?.focus()
  }

  const handleResendCode = (e) => {
    e.preventDefault()
    if (resendCooldown > 0) return
    setError('')
    setCode(['', '', '', '', '', ''])
    setStatusMsg(`Verification code resent to ${email}.`)
    setResendCooldown(30)
    inputRefs.current[0]?.focus()
  }

  return (
    <div>
      <Notification />
      <Navbar />
      <Choose />
      <Multibanner
        title={'Verify Email'}
        subtitle={'Home / Contact Us / Track Your Order / Verify Email'}
      />

      {/* Main Verify Email Section */}
      <section className="w-full bg-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[440px] mx-auto bg-white rounded-2xl border border-gray-100 shadow-[0_10px_35px_rgba(0,0,0,0.06)] px-5 sm:px-8 py-7 sm:py-8">
          {/* Top Icon + Heading */}
          <div className="flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] flex items-center justify-center mb-3.5">
              <img
                src={getImgSrc(delivery)}
                alt="Verify Email"
                className="w-6 h-6 object-contain"
                style={{
                  filter:
                    'invert(53%) sepia(74%) saturate(2486%) hue-rotate(356deg) brightness(99%) contrast(95%)',
                }}
              />
            </div>

            <h1 className="text-[19px] sm:text-[21px] font-bold text-[#1E1E1E] leading-tight">
              Verify your identity
            </h1>
            <p className="text-[11px] sm:text-[12px] text-[#6B7280] mt-1.5 leading-relaxed">
              We sent a 6-digit code to{' '}
              <span className="font-medium text-[#374151]">{email}</span>.
            </p>
          </div>

          {/* Optional Edit Email Box */}
          {editingEmail && (
            <form
              onSubmit={handleSaveNewEmail}
              className="mt-4 rounded-xl bg-[#FFF8F1] border border-[#FDE2C4] p-3 space-y-2.5"
            >
              <label
                htmlFor="newEmailInput"
                className="block text-[11px] font-medium text-[#374151]"
              >
                Enter a different email address
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="newEmailInput"
                  type="email"
                  value={tempEmail}
                  onChange={(e) => setTempEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="flex-1 h-9 px-3 rounded-lg border border-gray-200 bg-white text-[12px] text-[#111827] focus:outline-none focus:border-[#F58220]"
                />
                <button
                  type="submit"
                  className="h-9 px-3.5 rounded-lg bg-[#F58220] hover:bg-[#e27314] text-white text-[12px] font-semibold transition cursor-pointer shrink-0"
                >
                  Update
                </button>
              </div>
            </form>
          )}

          {/* 6-Digit Code Form */}
          <form onSubmit={handleVerifySubmit} className="mt-6">
            <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
              {code.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  aria-label={`Digit ${idx + 1}`}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-full h-11 sm:h-12 rounded-lg border border-gray-200 bg-white text-center text-[15px] sm:text-[16px] font-semibold text-[#111827] focus:outline-none focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/15 transition"
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <p className="mt-3 text-[11px] sm:text-[12px] text-red-600 text-center">
                {error}
              </p>
            )}

            {/* Resend / Update Status Message */}
            {statusMsg && !error && (
              <p className="mt-3 text-[11px] sm:text-[12px] text-[#D96B0F] text-center">
                {statusMsg}
              </p>
            )}

            {/* Primary Verify Button */}
            <button
              type="submit"
              className="w-full h-10 sm:h-11 rounded-lg bg-[#F58220] hover:bg-[#e27314] active:scale-[0.99] text-white text-[13px] sm:text-[14px] font-semibold shadow-sm transition cursor-pointer mt-5"
            >
              Verify
            </button>

            {/* Secondary Use a different Email Button */}
            <button
              type="button"
              onClick={handleUseDifferentEmail}
              className="w-full h-10 sm:h-11 rounded-lg bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-gray-200/80 text-[#374151] text-[12px] sm:text-[13px] font-medium transition cursor-pointer mt-2.5"
            >
              Use a different Email
            </button>
          </form>

          {/* Resend Helper Line */}
          <p className="text-[10px] sm:text-[11px] text-[#9CA3AF] text-center mt-4 leading-relaxed">
            Did not receive a code? Check your spam folder or{' '}
            <button
              type="button"
              onClick={handleResendCode}
              disabled={resendCooldown > 0}
              className="font-semibold text-[#F58220] hover:underline disabled:opacity-60 disabled:no-underline cursor-pointer"
            >
              {resendCooldown > 0 ? `Resend (${resendCooldown}s)` : 'Resend'}
            </button>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}