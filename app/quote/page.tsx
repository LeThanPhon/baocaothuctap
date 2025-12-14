'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FileText, Upload, Send, CheckCircle, Ship, Anchor, Menu, X, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'

export default function QuotePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    shipName: '',
    shipType: '',
    shipSize: '',
    serviceType: '',
    repairScope: '',
    preferredDate: '',
    urgency: 'normal',
    additionalInfo: '',
  })

  const [files, setFiles] = useState<File[]>([])
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center p-8"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-black text-navy mb-4">
            Yêu cầu đã được gửi!
          </h2>
          <p className="text-gray-700 mb-8">
            Chúng tôi đã nhận được yêu cầu báo giá của bạn. Đội ngũ chuyên viên sẽ liên hệ lại trong vòng 24 giờ.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-navy hover:bg-navy-dark text-white px-6 py-3 rounded-lg font-semibold transition-all"
          >
            Gửi yêu cầu khác
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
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
              <FileText className="w-4 h-4" />
              <span className="font-semibold text-sm">Yêu cầu báo giá</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-black mb-4">
              Nhận Báo Giá Miễn Phí
            </h1>
            <p className="text-lg text-gray-200">
              Điền thông tin bên dưới, chúng tôi sẽ phản hồi trong vòng 24 giờ
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Info */}
                <div>
                  <h3 className="text-2xl font-bold text-navy mb-6 flex items-center gap-2">
                    <Ship className="w-6 h-6 text-cyan" />
                    Thông tin công ty
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tên công ty *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        placeholder="ABC Shipping Co."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Người liên hệ *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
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
                        placeholder="email@company.com"
                      />
                    </div>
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
                  </div>
                </div>

                {/* Ship Info */}
                <div>
                  <h3 className="text-2xl font-bold text-navy mb-6">Thông tin tàu</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tên tàu *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipName}
                        onChange={(e) => setFormData({ ...formData, shipName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        placeholder="MV Ocean Star"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Loại tàu *
                      </label>
                      <select
                        required
                        value={formData.shipType}
                        onChange={(e) => setFormData({ ...formData, shipType: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                      >
                        <option value="">Chọn loại tàu</option>
                        <option value="container">Tàu Container</option>
                        <option value="bulk">Tàu Chở Hàng Rời</option>
                        <option value="tanker">Tàu Dầu</option>
                        <option value="general">Tàu Hàng Tổng Hợp</option>
                        <option value="other">Khác</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Kích thước (DWT/GT) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipSize}
                        onChange={(e) => setFormData({ ...formData, shipSize: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        placeholder="10,000 DWT"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Loại dịch vụ *
                      </label>
                      <select
                        required
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                      >
                        <option value="">Chọn dịch vụ</option>
                        <option value="hull">Sửa chữa thân tàu</option>
                        <option value="engine">Sửa chữa máy</option>
                        <option value="electrical">Hệ thống điện</option>
                        <option value="painting">Sơn & Làm sạch</option>
                        <option value="dock">Dock & Lên triền</option>
                        <option value="emergency">Cứu hộ khẩn cấp</option>
                        <option value="welding">Dịch vụ Hàn sắt</option>
                        <option value="supplies">Cấp vật tư</option>
                        <option value="maintenance">Bảo trì định kỳ</option>
                        <option value="other">Khác</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Repair Details */}
                <div>
                  <h3 className="text-2xl font-bold text-navy mb-6">Chi tiết sửa chữa</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phạm vi sửa chữa *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.repairScope}
                        onChange={(e) => setFormData({ ...formData, repairScope: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        placeholder="Mô tả chi tiết công việc cần sửa chữa..."
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Thời gian mong muốn
                        </label>
                        <input
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Mức độ khẩn cấp
                        </label>
                        <select
                          value={formData.urgency}
                          onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        >
                          <option value="low">Không gấp</option>
                          <option value="normal">Bình thường</option>
                          <option value="high">Gấp</option>
                          <option value="urgent">Rất gấp (Khẩn cấp)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Thông tin bổ sung
                      </label>
                      <textarea
                        rows={3}
                        value={formData.additionalInfo}
                        onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent transition-all"
                        placeholder="Thêm bất kỳ thông tin nào khác..."
                      />
                    </div>
                  </div>
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Đính kèm tài liệu (PDF, hình ảnh, bản vẽ kỹ thuật)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-cyan transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.dwg"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer text-cyan hover:text-cyan-dark font-semibold"
                    >
                      Chọn tệp để tải lên
                    </label>
                    <p className="text-sm text-gray-500 mt-2">
                      PDF, JPG, PNG hoặc DWG (tối đa 10MB mỗi tệp)
                    </p>
                    {files.length > 0 && (
                      <div className="mt-4 text-left">
                        <p className="font-semibold text-sm text-gray-700 mb-2">Tệp đã chọn:</p>
                        {files.map((file, idx) => (
                          <p key={idx} className="text-sm text-gray-600">• {file.name}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-6">
                  <button
                    type="submit"
                    className="w-full bg-navy hover:bg-navy-dark text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 ripple"
                  >
                    <Send className="w-5 h-5" />
                    Gửi yêu cầu báo giá
                  </button>
                  <p className="text-sm text-gray-600 text-center mt-4">
                    * Chúng tôi cam kết bảo mật thông tin của bạn
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}