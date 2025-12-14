'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Mail, 
  ArrowLeft, 
  Send, 
  CheckCircle,
  Anchor,
  Key,
  AlertCircle
} from 'lucide-react'

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<'email' | 'success'>('email')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccessToast, setShowSuccessToast] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!email) {
      setError('Vui lòng nhập địa chỉ email')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Địa chỉ email không hợp lệ')
      return
    }

    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setStep('success')
      setShowSuccessToast(true)
      
      // Auto hide toast after 5 seconds
      setTimeout(() => {
        setShowSuccessToast(false)
      }, 5000)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy via-navy-dark to-cyan p-4">
      {/* Background decoration - GIỐNG LOGIN */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-technical/10 rounded-full blur-3xl"></div>
      </div>

      {/* Success Toast Notification - Top Right */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, x: 400, scale: 0.3 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 400, scale: 0.5 }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 400,
              mass: 0.8
            }}
            className="fixed top-20 right-6 z-50 bg-white rounded-lg shadow-2xl border-l-4 border-green-500 p-4 max-w-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">Thành công!</h4>
                <p className="text-sm text-gray-600">
                  Email đặt lại mật khẩu đã được gửi
                </p>
              </div>
              <button
                onClick={() => setShowSuccessToast(false)}
                className="flex-shrink-0 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8"
      >
        {/* Logo - GIỐNG LOGIN */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan to-cyan-dark rounded-full mb-4">
            <Anchor className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-heading font-black text-navy mb-2">
            THUẬN PHONG
          </h1>
          <p className="text-gray-600">Professional Ship Repair Services</p>
        </div>

        {step === 'email' ? (
          <>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan/10 rounded-full mb-4">
                <Key className="w-8 h-8 text-cyan" />
              </div>
              <h2 className="text-2xl font-bold text-navy mb-2">Quên mật khẩu?</h2>
              <p className="text-gray-600">
                Nhập địa chỉ email của bạn và chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-2"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Địa chỉ Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    placeholder="example@email.com"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Submit Button - GIỐNG LOGIN */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan to-cyan-dark text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Đang gửi...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Gửi liên kết đặt lại</span>
                  </>
                )}
              </button>

              {/* Back to Login */}
              <div className="text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-gray-600 hover:text-cyan transition-colors text-sm font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Quay lại đăng nhập
                </Link>
              </div>
            </form>
          </>
        ) : (
          <>
            {/* Success State */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6"
              >
                <CheckCircle className="w-12 h-12 text-green-600" />
              </motion.div>

              <h2 className="text-2xl font-bold text-navy mb-3">Email đã được gửi!</h2>
              <p className="text-gray-600 mb-2">
                Chúng tôi đã gửi hướng dẫn đặt lại mật khẩu đến:
              </p>
              <p className="text-cyan font-semibold mb-6">{email}</p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-700">
                  <strong>Lưu ý:</strong> Vui lòng kiểm tra cả thư mục spam nếu bạn không thấy email trong hộp thư đến.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => router.push('/login')}
                  className="w-full bg-gradient-to-r from-cyan to-cyan-dark text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300"
                >
                  Về trang đăng nhập
                </button>

                <button
                  onClick={() => {
                    setStep('email')
                    setEmail('')
                  }}
                  className="w-full py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Gửi lại email
                </button>
              </div>

              {/* Help */}
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-gray-600 mb-2">Vẫn gặp vấn đề?</p>
                <Link
                  href="/contact"
                  className="text-cyan hover:text-cyan-dark font-medium text-sm"
                >
                  Liên hệ bộ phận hỗ trợ
                </Link>
              </div>
            </div>
          </>
        )}

        {/* Register Link - GIỐNG LOGIN */}
        {step === 'email' && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Chưa có tài khoản?{' '}
              <Link href="/register" className="text-cyan font-semibold hover:text-cyan-dark">
                Đăng ký ngay
              </Link>
            </p>
          </div>
        )}

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
            ← Về trang chủ
          </Link>
        </div>
      </motion.div>
    </div>
  )
}