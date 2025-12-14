'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Anchor, Menu, X, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'

export default function ContactPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Địa chỉ',
      details: ['88/89/4 Đường Nguyễn Văn Quỳ', 'Phú Thuận, Quận 7, TP.HCM', 'Việt Nam'],
    },
    {
      icon: Phone,
      title: 'Điện thoại',
      details: ['Hotline: +84 123 456 789', 'Office: +84 28 1234 5678', 'Fax: +84 28 1234 5679'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@thuanphong.com', 'sales@thuanphong.com', 'support@thuanphong.com'],
    },
    {
      icon: Clock,
      title: 'Giờ làm việc',
      details: ['Thứ 2 - Thứ 6: 7:00 - 18:00', 'Thứ 7: 7:00 - 12:00', 'Chủ nhật: Nghỉ'],
    },
  ]

  return (
    <div className="pt-20">
{/* Floating Hamburger Button */}
<button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-32 left-4 z-40 p-3 bg-cyan text-white rounded-full shadow-2xl hover:bg-cyan-dark transition-all duration-300 hover:scale-110"
        aria-label="Open sidebar"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            />
            
            <motion.aside
              initial={{ x: -400 }}
              animate={{ x: 0 }}
              exit={{ x: -400 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 w-96 h-screen bg-gradient-to-b from-navy to-navy-dark text-white shadow-2xl z-50 overflow-y-auto"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-8 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <Anchor className="w-10 h-10 text-cyan" />
                  <div>
                    <h1 className="font-heading font-bold text-2xl">THUẬN PHONG</h1>
                    <p className="text-sm text-cyan">Professional Ship Repair Services</p>
                  </div>
                </div>
              </div>

              <div className="p-8 border-b border-white/10">
                <h2 className="font-bold text-xl mb-3">Chào mừng bạn!</h2>
                <p className="text-gray-300 leading-relaxed">
                  Đăng nhập để quản lý yêu cầu sửa chữa và theo dõi tiến độ dự án của bạn
                </p>
              </div>

              <div className="p-8 space-y-4">
                <Link
                  href="/login"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-cyan text-white rounded-lg hover:bg-cyan-dark transition-all duration-200 font-semibold shadow-lg text-lg"
                >
                  <LogIn className="w-6 h-6" />
                  <span>Đăng nhập</span>
                </Link>

                <Link
                  href="/register"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-200 font-semibold border-2 border-white/20 text-lg"
                >
                  <UserPlus className="w-6 h-6" />
                  <span>Đăng ký</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="bg-gradient-ocean text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Mail className="w-4 h-4" />
              <span className="font-semibold text-sm">Liên hệ</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-black mb-4">
              Liên Hệ Với Chúng Tôi
            </h1>
            <p className="text-lg text-gray-200">
              Chúng tôi sẵn sàng lắng nghe và hỗ trợ bạn 24/7
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-32 relative z-10">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 card-hover"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyan to-navy rounded-xl flex items-center justify-center mb-4">
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-700 text-sm">{detail}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-black text-navy mb-6">
                Gửi tin nhắn cho chúng tôi
              </h2>
              <p className="text-gray-700 mb-8">
                Điền form bên dưới và chúng tôi sẽ phản hồi sớm nhất có thể
              </p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <p className="text-green-700">Tin nhắn đã được gửi thành công!</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                      placeholder="Nguyễn Văn A"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                      placeholder="+84 123 456 789"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Chủ đề
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                    >
                      <option value="">Chọn chủ đề</option>
                      <option value="quote">Yêu cầu báo giá</option>
                      <option value="service">Tư vấn dịch vụ</option>
                      <option value="partnership">Hợp tác</option>
                      <option value="support">Hỗ trợ kỹ thuật</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nội dung tin nhắn *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                    placeholder="Nhập nội dung tin nhắn của bạn..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy hover:bg-navy-dark text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 ripple"
                >
                  <Send className="w-5 h-5" />
                  Gửi tin nhắn
                </button>
              </form>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="aspect-[4/3] bg-gradient-to-br from-navy to-cyan relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <MapPin className="w-16 h-16 mx-auto mb-4 opacity-80" />
                      <p className="text-lg font-semibold">Bản đồ vị trí</p>
                      <p className="text-sm text-gray-200 mt-2">88/89/4 Đường Nguyễn Văn Quỳ, Quận 7, TP.HCM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Hotline Khẩn Cấp 24/7
                </h3>
                <p className="text-red-600 mb-4">
                  Dịch vụ sửa chữa khẩn cấp trên biển
                </p>
                <a
                  href="tel:+84123456789"
                  className="block text-center bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition-all"
                >
                  +84 123 456 789
                </a>
              </div>

              {/* Office Hours */}
              <div className="bg-cyan-50 border-2 border-cyan-200 rounded-xl p-6">
                <h3 className="text-xl font-bold text-cyan-700 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Giờ Làm Việc
                </h3>
                <div className="space-y-2 text-gray-700">
                  <div className="flex justify-between">
                    <span>Thứ 2 - Thứ 6:</span>
                    <span className="font-semibold">7:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thứ 7:</span>
                    <span className="font-semibold">7:00 - 12:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Chủ nhật:</span>
                    <span className="font-semibold text-red-600">Nghỉ</span>
                  </div>
                  <div className="pt-3 mt-3 border-t border-cyan-200">
                    <p className="text-sm text-cyan-700">
                      * Hỗ trợ khẩn cấp: 24/7
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
