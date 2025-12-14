'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '@/components/DashboardLayout'
import { 
  Ship, 
  FileText, 
  Upload,
  Send,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function NewRequestPage() {
  const router = useRouter()
  const [submitted, setSubmitted] = useState(false)
  
  const [formData, setFormData] = useState({
    shipName: '',
    shipType: '',
    serviceType: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    preferredDate: '',
    description: '',
    estimatedBudget: '',
  })

  const [files, setFiles] = useState<File[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true)
      setTimeout(() => {
        router.push('/user/requests')
      }, 2000)
    }, 1000)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  if (submitted) {
    return (
      <DashboardLayout 
      userRole="user"
      userName="User"
      userEmail="user@example.com"
      >
        <div className="min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-navy mb-4">
              Yêu cầu đã được gửi!
            </h2>
            <p className="text-gray-600 mb-6">
              Chúng tôi đã nhận được yêu cầu của bạn và sẽ phản hồi trong thời gian sớm nhất.
            </p>
            <div className="animate-pulse text-cyan font-semibold">
              Đang chuyển hướng...
            </div>
          </motion.div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout 
    userRole="user"
    userName="User"
    userEmail="user@example.com"
    >
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-heading font-black text-navy mb-2">
            Tạo yêu cầu sửa chữa mới
          </h1>
          <p className="text-gray-600">
            Điền thông tin chi tiết để chúng tôi hỗ trợ bạn tốt nhất
          </p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            {/* Ship Information */}
            <div>
              <h3 className="text-xl font-bold text-navy mb-4 flex items-center gap-2">
                <Ship className="w-6 h-6 text-cyan" />
                Thông tin tàu
              </h3>
              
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                    placeholder="VD: MV Ocean Star"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  >
                    <option value="">Chọn loại tàu</option>
                    <option value="Container">Tàu Container</option>
                    <option value="Bulk Carrier">Tàu Chở Hàng Rời</option>
                    <option value="Tanker">Tàu Dầu</option>
                    <option value="General Cargo">Tàu Hàng Tổng Hợp</option>
                    <option value="Other">Khác</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-xl font-bold text-navy mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-cyan" />
                Chi tiết dịch vụ
              </h3>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Loại dịch vụ *
                  </label>
                  <select
                    required
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  >
                    <option value="">Chọn dịch vụ</option>
                    <option value="hull">Sửa chữa thân tàu</option>
                    <option value="engine">Sửa chữa máy chính & phụ</option>
                    <option value="electrical">Hệ thống điện - Điều khiển</option>
                    <option value="painting">Sơn & Làm sạch đáy tàu</option>
                    <option value="dock">Tàu vào Dock & Lên triền</option>
                    <option value="emergency">Cứu hộ - Cứu nạn</option>
                    <option value="welding">Dịch vụ Hàn sắt</option>
                    <option value="supplies">Cấp vật tư</option>
                    <option value="maintenance">Bảo trì định kỳ</option>
                    <option value="other">Khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mức độ ưu tiên *
                  </label>
                  <select
                    required
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  >
                    <option value="low">Thấp</option>
                    <option value="medium">Trung bình</option>
                    <option value="high">Cao</option>
                    <option value="urgent">Khẩn cấp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ngày mong muốn *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ngân sách dự kiến (VNĐ)
                  </label>
                  <input
                    type="text"
                    value={formData.estimatedBudget}
                    onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                    placeholder="VD: 50,000,000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mô tả chi tiết *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  placeholder="Mô tả chi tiết về vấn đề cần sửa chữa, tình trạng hiện tại, yêu cầu đặc biệt..."
                />
              </div>
            </div>

            {/* File Upload */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-xl font-bold text-navy mb-4 flex items-center gap-2">
                <Upload className="w-6 h-6 text-cyan" />
                Tài liệu đính kèm
              </h3>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-cyan transition-colors">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <label className="cursor-pointer">
                  <span className="text-cyan font-semibold hover:text-cyan-dark">
                    Chọn file
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-gray-500 mt-2">
                  Hỗ trợ: Hình ảnh, PDF, Word (Tối đa 10MB)
                </p>

                {files.length > 0 && (
                  <div className="mt-4 text-left">
                    <p className="text-sm font-semibold text-gray-700 mb-2">
                      Đã chọn {files.length} file:
                    </p>
                    <ul className="space-y-1">
                      {files.map((file, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-colors"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-4 bg-cyan text-white rounded-lg font-bold hover:bg-cyan-dark transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-5 h-5" />
                Gửi yêu cầu
              </button>
            </div>
          </form>
        </motion.div>

        {/* Sidebar Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-blue-900 mb-2">Lưu ý quan trọng</h4>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• Cung cấp thông tin chi tiết để được báo giá chính xác</li>
                  <li>• Đính kèm hình ảnh giúp đánh giá tốt hơn</li>
                  <li>• Chúng tôi sẽ phản hồi trong 24h</li>
                  <li>• Hỗ trợ khẩn cấp 24/7: <span className="font-bold">1900-xxxx</span></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-br from-cyan to-cyan-dark text-white rounded-xl p-6">
            <h4 className="font-bold text-xl mb-3">Cần tư vấn?</h4>
            <p className="text-cyan-100 mb-4 text-sm">
              Đội ngũ chuyên viên sẵn sàng hỗ trợ bạn
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Hotline: 1900-xxxx</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Email: support@thuanphong.vn</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}