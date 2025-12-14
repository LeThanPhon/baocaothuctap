'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Cog, Zap, Anchor, LifeBuoy, ArrowRight, CheckCircle, Flame, Package, Wrench, Menu, X, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function ServicesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const services = [
    {
      id: 'sua-chua-may-chinh-phu',
      icon: Cog,
      title: 'Sửa chữa máy chính và máy phụ',
      description: 'Bảo dưỡng, đại tu và sửa chữa động cơ chính, máy phát điện, hệ thống bơm.',
      features: [
        'Đại tu động cơ diesel 2 kỳ, 4 kỳ',
        'Sửa chữa máy phát điện chính, phụ',
        'Bảo dưỡng turbocharger',
        'Sửa chữa hệ thống bơm (nước biển, dầu)',
        'Thay thế phụ tùng chính hãng',
        'Kiểm tra và điều chỉnh hiệu suất',
      ],
      process: [
        'Kiểm tra và chẩn đoán',
        'Tháo dỡ và làm sạch',
        'Đo kiểm chi tiết',
        'Thay thế phụ tùng hư hỏng',
        'Lắp ráp và chạy thử',
        'Bàn giao kèm báo cáo',
      ],
      color: 'from-navy to-navy-light',
    },
    {
      id: 'he-thong-dien-dieu-khien',
      icon: Zap,
      title: 'Hệ thống điện - Điều khiển',
      description: 'Lắp đặt, sửa chữa hệ thống điện, điện tử và tự động hóa trên tàu.',
      features: [
        'Sửa chữa bảng điện chính, phụ',
        'Thay thế cáp điện, thiết bị đóng cắt',
        'Sửa chữa hệ thống chiếu sáng',
        'Lắp đặt thiết bị điện tử hàng hải',
        'Sửa chữa hệ thống tự động hóa',
        'Kiểm tra và thử nghiệm an toàn điện',
      ],
      process: [
        'Khảo sát hệ thống điện',
        'Lập phương án sửa chữa',
        'Thi công theo tiêu chuẩn',
        'Kiểm tra cách điện',
        'Thử nghiệm tải',
        'Chứng nhận an toàn điện',
      ],
      color: 'from-technical to-technical-dark',
    },
    {
      id: 'xu-ly-su-co-khan-cap',
      icon: LifeBuoy,
      title: 'Xử lý sự cố khẩn cấp',
      description: 'Dịch vụ xử lý sự cố khẩn cấp trên biển 24/7.',
      features: [
        'Phản ứng nhanh 24/7',
        'Hỗ trợ khắc phục sự cố khẩn cấp trên biển',
      ],
      process: [
        'Tiếp nhận yêu cầu',
        'Đánh giá tình huống',
        'Xuất phát đi sửa sự cố',
        'Thực hiện sửa sự cố',
        'Báo cáo và bàn giao',
      ],
      color: 'from-red-600 to-red-800',
    },
    {
      id: 'bao-tri-bao-duong-dinh-ky',
      icon: Wrench,
      title: 'Bảo trì – bảo dưỡng định kỳ',
      description: 'Dịch vụ bảo trì, bảo dưỡng định kỳ theo tiêu chuẩn quốc tế, đảm bảo tàu hoạt động tốt nhất.',
      features: [
        'Bảo trì theo lịch trình định kỳ',
        'Kiểm tra tổng thể hệ thống',
        'Thay dầu, lọc, phụ tùng định kỳ',
        'Báo cáo chi tiết tình trạng tàu',
        'Lên kế hoạch bảo dưỡng dài hạn',
        'Cam kết chất lượng dịch vụ',
      ],
      process: [
        'Lập lịch bảo trì',
        'Kiểm tra và đánh giá',
        'Thực hiện bảo dưỡng',
        'Thử nghiệm hệ thống',
        'Lập báo cáo kỹ thuật',
        'Tư vấn cải tiến',
      ],
      color: 'from-blue-600 to-indigo-700',
    },
    {
      id: 'dich-vu-han-sat-co-khi',
      icon: Flame,
      title: 'Dịch vụ hàn sắt – cơ khí',
      description: 'Hàn thép chuyên nghiệp với đội ngũ thợ hàn quốc tế, đáp ứng mọi yêu cầu kỹ thuật cao.',
      features: [
        'Hàn thép tàu biển các loại',
        'Thợ hàn có chứng chỉ quốc tế (AWS, DNV)',
        'Hàn đặc biệt: TIG, MIG, MAG, SMAW',
        'Hàn inox, hợp kim đặc biệt',
        'Kiểm tra chất lượng hàn (NDT)',
        'Hàn sửa chữa khẩn cấp',
      ],
      process: [
        'Đánh giá yêu cầu hàn',
        'Lựa chọn phương pháp hàn phù hợp',
        'Chuẩn bị bề mặt hàn',
        'Thực hiện hàn theo tiêu chuẩn',
        'Kiểm tra chất lượng mối hàn',
        'Chứng nhận và bàn giao',
      ],
      color: 'from-orange-500 to-red-600',
    },
    {
      id: 'cung-cap-vat-tu',
      icon: Package,
      title: 'Cung cấp vật tư',
      description: 'Cung cấp đầy đủ vật tư, phụ tùng chính hãng cho tàu biển với giá cạnh tranh.',
      features: [
        'Phụ tùng máy chính hãng',
        'Vật tư công nghiệp chất lượng cao',
        'Thiết bị điện - điện tử hàng hải',
        'Vật liệu hàn, sơn chuyên dụng',
        'Giao hàng nhanh chóng',
        'Tư vấn lựa chọn vật tư phù hợp',
      ],
      process: [
        'Tiếp nhận yêu cầu vật tư',
        'Báo giá chi tiết',
        'Đặt hàng và nhập khẩu',
        'Kiểm tra chất lượng',
        'Giao hàng đúng hạn',
        'Hỗ trợ sau bán hàng',
      ],
      color: 'from-green-600 to-emerald-700',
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
      <section className="bg-gradient-ocean text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Cog className="w-4 h-4" />
              <span className="font-semibold text-sm">Dịch vụ</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">
              Dịch vụ Toàn diện
              <span className="block text-technical mt-2">Cho Tàu Biển</span>
            </h1>
            <p className="text-xl text-gray-200">
              Giải pháp sửa chữa và bảo dưỡng chuyên nghiệp với chất lượng quốc tế
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div 
                id={service.id}
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className={`inline-block bg-gradient-to-br ${service.color} p-4 rounded-2xl mb-6 shadow-lg`}>
                    <service.icon className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-4xl font-heading font-black text-navy mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-navy mb-4">Dịch vụ bao gồm:</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 ripple"
                  >
                    Yêu cầu Báo giá
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                {/* Process */}
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-gray-50 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-navy mb-6">Quy trình thực hiện</h3>
                    <div className="space-y-4">
                      {service.process.map((step, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: idx * 0.1 }}
                          className="flex items-start gap-4"
                        >
                          <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-cyan to-navy rounded-full flex items-center justify-center text-white font-bold">
                            {idx + 1}
                          </div>
                          <div className="flex-1 pt-2">
                            <p className="text-gray-700">{step}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">
              Cần Tư Vấn Dịch Vụ?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Liên hệ với chúng tôi để nhận tư vấn miễn phí và báo giá chi tiết
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="bg-technical hover:bg-technical-dark text-navy px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:shadow-glow"
              >
                Yêu cầu Báo giá
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 backdrop-blur-sm border border-white/20"
              >
                Liên hệ Tư vấn
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}