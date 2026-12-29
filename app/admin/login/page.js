"use client";
import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import pic1 from '../../../assets/AdminLoginPagePic.png'
import pic2 from '../../../assets/AdminPethutLogo.png'
import mail from '../../../assets/mail.png'
import lock from '../../../assets/lock.png'
import showpassword from '../../../assets/showpassword.png'

const ADMIN_USERNAME = 'admin'
const ADMIN_PASSWORD = 'admin123'
const OTP_LENGTH = 6

// Backend integration hooks (replace with real API calls when ready)
const AUTH_ENDPOINTS = {
  login: '/api/admin/auth/login',
  forgotPassword: '/api/admin/auth/forgot-password',
  verifyOtp: '/api/admin/auth/verify-otp',
  resetPassword: '/api/admin/auth/reset-password',
}

async function requestForgotPasswordApi(email) {
  // Example:
  // const res = await fetch(AUTH_ENDPOINTS.forgotPassword, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email }),
  // })
  // if (!res.ok) throw new Error('Email not registered')
  // return res.json()
  return { ok: true, email }
}

async function verifyResetOtpApi(email, otp) {
  // Example:
  // const res = await fetch(AUTH_ENDPOINTS.verifyOtp, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, otp }),
  // })
  // if (!res.ok) throw new Error('Invalid code')
  // return res.json()
  return { ok: true, resetToken: 'demo-reset-token' }
}

async function resetPasswordApi({ email, resetToken, newPassword }) {
  // Example:
  // const res = await fetch(AUTH_ENDPOINTS.resetPassword, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, resetToken, newPassword }),
  // })
  // if (!res.ok) throw new Error('Failed to reset password')
  // return res.json()
  return { ok: true }
}

function getPasswordStrength(password) {
  if (!password) return { score: 0, label: '', colorClass: 'bg-gray-200', textClass: 'text-[#666666]' }

  let score = 0
  if (password.length >= 6) score += 1
  if (password.length >= 10) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) {
    return { score: 1, label: 'Weak', colorClass: 'bg-primary', textClass: 'text-primary' }
  }
  if (score === 2) {
    return { score: 2, label: 'Fair', colorClass: 'bg-amber-500', textClass: 'text-amber-600' }
  }
  if (score === 3) {
    return { score: 3, label: 'Good', colorClass: 'bg-lime-500', textClass: 'text-lime-600' }
  }
  return { score: 4, label: 'Strong', colorClass: 'bg-emerald-600', textClass: 'text-emerald-600' }
}

export default function Login() {
  const router = useRouter()

  // Flow steps: 'login' | 'forgot' | 'otp' | 'reset' | 'success'
  const [step, setStep] = useState('login')

  // Login state
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState({ username: '', password: '' })

  // Forgot / OTP / Reset state
  const [resetEmail, setResetEmail] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''))
  const [resendCooldown, setResendCooldown] = useState(0)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPass, setShowNewPass] = useState(false)
  const [showConfirmPass, setShowConfirmPass] = useState(false)
  const [flowError, setFlowError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const otpInputRefs = useRef([])

  useEffect(() => {
    if (resendCooldown <= 0) return
    const timer = setTimeout(() => {
      setResendCooldown((prev) => prev - 1)
    }, 1000)
    return () => clearTimeout(timer)
  }, [resendCooldown])

  const resetFlowMessages = () => {
    setFlowError('')
    setErrors({ username: '', password: '' })
  }

  const goToStep = (nextStep) => {
    resetFlowMessages()
    setStep(nextStep)
  }

  // 1) Login submit
  const handleSubmit = (e) => {
    e.preventDefault()

    const nextErrors = { username: '', password: '' }
    const normalizedUser = username.trim().toLowerCase()

    if (normalizedUser !== ADMIN_USERNAME) {
      nextErrors.username = 'The email you entered is not registered, please check again'
    }

    if (password !== ADMIN_PASSWORD) {
      nextErrors.password = 'The password you entered is incorrect. Please try again.'
    }

    setErrors(nextErrors)

    if (nextErrors.username || nextErrors.password) {
      return
    }

    if (rememberMe) {
      localStorage.setItem('adminRememberMe', 'true')
    } else {
      localStorage.removeItem('adminRememberMe')
    }

    router.push('/admin/dashboard')
  }

  // 2) Forgot Password -> Send OTP
  const handleVerifyEmail = async (e) => {
    e.preventDefault()
    setFlowError('')

    const trimmed = resetEmail.trim().toLowerCase()
    if (!trimmed) {
      setFlowError('Please enter your work email address.')
      return
    }
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
    if (!isValidEmail && trimmed !== ADMIN_USERNAME) {
      setFlowError('The email you entered is not registered, please check again')
      return
    }

    setIsSubmitting(true)
    try {
      await requestForgotPasswordApi(trimmed)
      setOtpDigits(Array(OTP_LENGTH).fill(''))
      setResendCooldown(30)
      setStep('otp')
      setTimeout(() => otpInputRefs.current[0]?.focus(), 50)
    } catch (err) {
      setFlowError(err?.message || 'Unable to send verification code.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // OTP input handlers
  const handleOtpChange = (index, value) => {
    const cleaned = value.replace(/\D/g, '')
    setFlowError('')

    if (!cleaned) {
      setOtpDigits((prev) => {
        const next = [...prev]
        next[index] = ''
        return next
      })
      return
    }

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, OTP_LENGTH).split('')
      setOtpDigits((prev) => {
        const next = [...prev]
        for (let i = 0; i < OTP_LENGTH; i += 1) {
          next[i] = pasted[i] || ''
        }
        return next
      })
      const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1)
      otpInputRefs.current[focusIdx]?.focus()
      return
    }

    setOtpDigits((prev) => {
      const next = [...prev]
      next[index] = cleaned
      return next
    })

    if (index < OTP_LENGTH - 1) {
      otpInputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus()
    }
  }

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isSubmitting) return
    setFlowError('')
    setIsSubmitting(true)
    try {
      await requestForgotPasswordApi(resetEmail.trim().toLowerCase())
      setOtpDigits(Array(OTP_LENGTH).fill(''))
      setResendCooldown(30)
      otpInputRefs.current[0]?.focus()
    } catch (err) {
      setFlowError(err?.message || 'Could not resend code.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // 3) Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    setFlowError('')

    const code = otpDigits.join('')
    if (code.length < OTP_LENGTH) {
      setFlowError(`Please enter all ${OTP_LENGTH} digits of the verification code.`)
      return
    }

    setIsSubmitting(true)
    try {
      const res = await verifyResetOtpApi(resetEmail.trim().toLowerCase(), code)
      setResetToken(res?.resetToken || '')
      setNewPassword('')
      setConfirmPassword('')
      setStep('reset')
    } catch (err) {
      setFlowError(err?.message || 'Invalid verification code.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // 4) Set New Password
  const strength = getPasswordStrength(newPassword)

  const handleSetPassword = async (e) => {
    e.preventDefault()
    setFlowError('')

    if (newPassword.length < 6) {
      setFlowError('Password must be at least 6 characters long.')
      return
    }
    if (newPassword !== confirmPassword) {
      setFlowError('Confirm password does not match.')
      return
    }

    setIsSubmitting(true)
    try {
      await resetPasswordApi({
        email: resetEmail.trim().toLowerCase(),
        resetToken,
        newPassword,
      })
      if (resetEmail.trim().toLowerCase() === ADMIN_USERNAME || resetEmail.includes('@')) {
        setUsername(resetEmail.trim())
      }
      setPassword('')
      setStep('success')
    } catch (err) {
      setFlowError(err?.message || 'Failed to update password.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Active progress bar count based on flow step
  const activeSegments =
    step === 'login' ? 0 : step === 'forgot' ? 1 : step === 'otp' ? 3 : step === 'reset' ? 5 : 6

  return (
    <div className="min-h-screen w-full bg-white grid grid-cols-1 lg:grid-cols-2">
      {/* Left Side */}
      <div className="flex flex-col justify-between px-5 sm:px-10 lg:px-12 py-6">
        {/* Top Logo + Back Button + Segmented Bar */}
        <div>
          <img
            src={pic2.src}
            alt="PetHut"
            className="h-8 sm:h-9 w-auto object-contain"
          />

          <div className="mt-4 flex items-center gap-3">
            {(step === 'otp' || step === 'reset') && (
              <button
                type="button"
                onClick={() => goToStep(step === 'reset' ? 'otp' : 'forgot')}
                aria-label="Go back"
                className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-xs text-[#666666] hover:bg-gray-50 shrink-0 cursor-pointer"
              >
                ←
              </button>
            )}

            <div className="flex-1 grid grid-cols-6 gap-2">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-[2px] rounded-full transition-colors ${
                    idx < activeSegments ? 'bg-primary' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center Form */}
        <div className="w-full max-w-[420px] mx-auto my-8">
          {/* STEP 1: LOGIN */}
          {step === 'login' && (
            <>
              <h1 className="text-center text-3xl sm:text-4xl font-bold text-sixth">
                Welcome
              </h1>
              <p className="mt-1.5 text-center text-xs sm:text-sm text-black">
                Sign in to your PetHut account
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="username"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <div
                    className={`flex items-center gap-2.5 h-11 px-3 rounded-lg border bg-white ${
                      errors.username ? 'border-red-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={mail.src}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value)
                        if (errors.username) {
                          setErrors((prev) => ({ ...prev, username: '' }))
                        }
                      }}
                      placeholder="jane@example.com"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#666666] placeholder:text-[#666666] focus:outline-none"
                    />
                  </div>
                  {errors.username && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[11px] text-red-500"
                    >
                      <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-red-500 text-[9px] font-bold leading-none shrink-0">
                        !
                      </span>
                      <span>{errors.username}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div
                    className={`flex items-center gap-2.5 h-11 px-3 rounded-lg border bg-white ${
                      errors.password ? 'border-red-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={lock.src}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <input
                      id="password"
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (errors.password) {
                          setErrors((prev) => ({ ...prev, password: '' }))
                        }
                      }}
                      placeholder="Password"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#666666] placeholder:text-[#666666] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((prev) => !prev)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="shrink-0 opacity-75 hover:opacity-100 cursor-pointer"
                    >
                      <img
                        src={showpassword.src}
                        alt=""
                        className="w-4 h-4 object-contain"
                      />
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[11px] text-red-500"
                    >
                      <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-red-500 text-[9px] font-bold leading-none shrink-0">
                        !
                      </span>
                      <span>{errors.password}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs pt-0.5">
                  <label className="inline-flex items-center gap-2 text-[#666666] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-3.5 h-3.5 accent-primary rounded border-gray-300"
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(username)
                      goToStep('forgot')
                    }}
                    className="text-primary hover:underline font-medium cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
                >
                  Log in
                </button>

                <p className="text-center text-xs text-[#666666] pt-1">
                  Don&apos;t have an account?{' '}
                  <a
                    href="#signup"
                    className="text-primary font-medium hover:underline"
                  >
                    Sign up
                  </a>
                </p>
              </form>
            </>
          )}

          {/* STEP 2: FORGOT PASSWORD */}
          {step === 'forgot' && (
            <>
              <h1 className="text-center text-3xl sm:text-4xl font-bold text-sixth">
                Forget Password
              </h1>
              <p className="mt-1.5 text-center text-xs sm:text-sm text-black">
                Sign in to your PetHut account
              </p>

              <form onSubmit={handleVerifyEmail} noValidate className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="resetEmail"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <div
                    className={`flex items-center gap-2.5 h-11 px-3 rounded-lg border bg-white ${
                      flowError ? 'border-red-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={mail.src}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <input
                      id="resetEmail"
                      type="email"
                      value={resetEmail}
                      onChange={(e) => {
                        setResetEmail(e.target.value)
                        if (flowError) setFlowError('')
                      }}
                      placeholder="jane@example.com"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#666666] placeholder:text-[#666666] focus:outline-none"
                    />
                  </div>
                  {flowError && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[11px] text-red-500"
                    >
                      <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-red-500 text-[9px] font-bold leading-none shrink-0">
                        !
                      </span>
                      <span>{flowError}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-95 transition disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Verify Email'}
                </button>

                <p className="text-center text-[11px] text-[#666666]">OR</p>

                <button
                  type="button"
                  onClick={() => goToStep('login')}
                  className="w-full h-11 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-orange-50/40 transition cursor-pointer"
                >
                  Back to Login
                </button>
              </form>
            </>
          )}

          {/* STEP 3: PASSWORD RESET (OTP) */}
          {step === 'otp' && (
            <>
              <h1 className="text-center text-3xl sm:text-4xl font-bold text-sixth">
                Password reset
              </h1>
              <p className="mt-1.5 text-center text-xs sm:text-sm text-black">
                We sent a recovery code to {resetEmail || 'your email'}.
              </p>

              <form onSubmit={handleVerifyOtp} noValidate className="mt-7 space-y-4">
                <div className="grid grid-cols-6 gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputRefs.current[idx] = el
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={OTP_LENGTH}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`OTP digit ${idx + 1}`}
                      className={`h-12 text-center text-sm font-semibold rounded-lg border bg-white text-[#666666] focus:outline-none ${
                        flowError ? 'border-red-500' : 'border-gray-200 focus:border-primary'
                      }`}
                    />
                  ))}
                </div>

                {flowError && (
                  <p
                    role="alert"
                    className="flex items-center gap-1.5 text-[11px] text-red-500"
                  >
                    <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-red-500 text-[9px] font-bold leading-none shrink-0">
                      !
                    </span>
                    <span>{flowError}</span>
                  </p>
                )}

                <p className="text-center text-xs text-[#666666]">
                  Didn&apos;t get a code?{' '}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendCooldown > 0 || isSubmitting}
                    className="text-primary font-medium hover:underline disabled:opacity-60 cursor-pointer"
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Click to Resend'}
                  </button>
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-95 transition disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? 'Verifying...' : 'Verify Email'}
                </button>

                <p className="text-center text-[11px] text-[#666666]">OR</p>

                <button
                  type="button"
                  onClick={() => goToStep('forgot')}
                  className="w-full h-11 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-orange-50/40 transition cursor-pointer"
                >
                  Change Email Address
                </button>
              </form>
            </>
          )}

          {/* STEP 4: SET NEW PASSWORD */}
          {step === 'reset' && (
            <>
              <h1 className="text-center text-3xl sm:text-4xl font-bold text-sixth">
                Set your Password
              </h1>
              <p className="mt-1.5 text-center text-xs sm:text-sm text-black">
                Enter a new password below to change your password.
              </p>

              <form onSubmit={handleSetPassword} noValidate className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="newPassword"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2.5 h-11 px-3 rounded-lg border border-gray-200 bg-white">
                    <img
                      src={lock.src}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <input
                      id="newPassword"
                      type={showNewPass ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value)
                        if (flowError) setFlowError('')
                      }}
                      placeholder="Enter new password"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#666666] placeholder:text-[#666666] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPass((prev) => !prev)}
                      aria-label={showNewPass ? 'Hide password' : 'Show password'}
                      className="shrink-0 opacity-75 hover:opacity-100 cursor-pointer"
                    >
                      <img
                        src={showpassword.src}
                        alt=""
                        className="w-4 h-4 object-contain"
                      />
                    </button>
                  </div>

                  {/* 4-segment Password Strength Meter */}
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {Array.from({ length: 4 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-[3px] rounded-full transition-colors ${
                          idx < strength.score ? strength.colorClass : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  {strength.label && (
                    <p className={`mt-1 text-[11px] font-medium ${strength.textClass}`}>
                      {strength.label}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-xs font-medium text-[#666666] mb-1.5"
                  >
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2.5 h-11 px-3 rounded-lg border border-gray-200 bg-white">
                    <img
                      src={lock.src}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <input
                      id="confirmPassword"
                      type={showConfirmPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value)
                        if (flowError) setFlowError('')
                      }}
                      placeholder="Confirm password"
                      className="w-full bg-transparent text-xs sm:text-sm text-[#666666] placeholder:text-[#666666] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass((prev) => !prev)}
                      aria-label={showConfirmPass ? 'Hide password' : 'Show password'}
                      className="shrink-0 opacity-75 hover:opacity-100 cursor-pointer"
                    >
                      <img
                        src={showpassword.src}
                        alt=""
                        className="w-4 h-4 object-contain"
                      />
                    </button>
                  </div>
                </div>

                {flowError && (
                  <p
                    role="alert"
                    className="flex items-center gap-1.5 text-[11px] text-red-500"
                  >
                    <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-red-500 text-[9px] font-bold leading-none shrink-0">
                      !
                    </span>
                    <span>{flowError}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-95 transition disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? 'Saving...' : 'Set Password'}
                </button>

                <p className="text-center text-[11px] text-[#666666]">OR</p>

                <button
                  type="button"
                  onClick={() => goToStep('forgot')}
                  className="w-full h-11 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-orange-50/40 transition cursor-pointer"
                >
                  Change Email Address
                </button>
              </form>
            </>
          )}

          {/* STEP 5: CONFIRMATION */}
          {step === 'success' && (
            <div className="text-center space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-sixth">
                Password Updated
              </h1>
              <p className="text-xs sm:text-sm text-black">
                Your password has been reset successfully. You can now sign in with your new password.
              </p>
              <button
                type="button"
                onClick={() => goToStep('login')}
                className="w-full h-11 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
              >
                Back to Login
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="w-full max-w-[420px] mx-auto flex flex-wrap items-center justify-center text-center gap-2 text-[11px] text-[#666666]">
          <span>© 2025 PetHut. All rights reserved.</span>
          <span>|</span>
          <a href="#terms" className="hover:underline">
            Term &amp; Condition
          </a>
          <span>|</span>
          <a href="#privacy" className="hover:underline">
            Privacy &amp; Policy
          </a>
        </footer>
      </div>

      {/* Right Side Image */}
      <div className="hidden lg:block p-4 pl-0">
        <img
          src={pic1.src}
          alt="PetHut Admin"
          className="w-full h-[calc(100vh-2rem)] object-cover rounded-3xl"
        />
      </div>
    </div>
  )
}
