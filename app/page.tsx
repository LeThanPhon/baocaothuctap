'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Award, 
  Users,
  ArrowRight,
  CheckCircle2,
  Ship,
  Wrench,
  Zap,
  Cog,
  LifeBuoy,
  Package,
  Flame
} from 'lucide-react'
import HamburgerMenu from '../components/HamburgerMenu'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HamburgerMenu />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-navy via-navy-dark to-navy-dark text-white pt-32 pb-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-cyan/20 text-cyan rounded-full text-sm font-bold mb-8 border border-cyan/30">
              <Award className="w-5 h-5" />
              ISO 9001:2015 Certified | 5+ Years Excellence
            </div>

            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 leading-tight">
              DỊCH VỤ SỬA CHỮA
              <br />
              <span className="text-cyan">TÀU BIỂN CHUYÊN NGHIỆP</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
              Đơn vị hàng đầu cung cấp dịch vụ sửa chữa, bảo dưỡng tàu biển với công nghệ tiên tiến và đội ngũ kỹ sư chuyên nghiệp. Chứng nhận quốc tế ABS, DNV, VR.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan to-cyan-dark text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 text-lg"
              >
                Yêu cầu Báo giá Ngay
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300 text-lg backdrop-blur-sm"
              >
                Đăng nhập Hệ thống
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CON SỐ ẤN TƯỢNG - LIGHT BLUE BACKGROUND */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Con số ấn tượng</h2>
            <p className="text-xl text-gray-600">Niềm tin từ hàng trăm khách hàng trong suốt nhiều năm qua</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-cyan/10 rounded-full mb-4">
                <Ship className="w-10 h-10 text-cyan" />
              </div>
              <div className="text-4xl font-bold text-navy mb-2">500+</div>
              <div className="text-gray-600">Tàu đã sửa chữa</div>
              <div className="text-sm text-green-600 font-semibold mt-2">↑ Tăng 25% năm nay</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-cyan/10 rounded-full mb-4">
                <Award className="w-10 h-10 text-cyan" />
              </div>
              <div className="text-4xl font-bold text-navy mb-2">5+</div>
              <div className="text-gray-600">Năm kinh nghiệm</div>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
                <span className="text-sm text-gray-600 ml-2 font-semibold">5.0 Rating</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-cyan/10 rounded-full mb-4">
                <Users className="w-10 h-10 text-cyan" />
              </div>
              <div className="text-4xl font-bold text-navy mb-2">100+</div>
              <div className="text-gray-600">Kỹ sư chuyên môn</div>
              <div className="text-sm text-gray-600 font-semibold mt-2">Đội ngũ được đào tạo quốc tế</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. DỊCH VỤ CỦA CHÚNG TÔI - WHITE BACKGROUND */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">Dịch vụ của chúng tôi</h2>
            <p className="text-xl text-gray-600">Giải pháp toàn diện cho mọi nhu cầu sửa chữa tàu biển</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {[
              { 
                icon: Cog, 
                title: 'Sửa chữa máy chính và phụ', 
                description: 'Đại tu, sửa chữa động cơ và hệ thống truyền động',
                href: '/services#sua-chua-may-chinh-phu'
              },
              { 
                icon: Zap, 
                title: 'Hệ thống điện - Điều khiển', 
                description: 'Sửa chữa, lắp đặt thiết bị điện và tự động hóa',
                href: '/services#he-thong-dien-dieu-khien'
              },
              { 
                icon: LifeBuoy, 
                title: 'Xử lý sự cố khẩn cấp', 
                description: 'Hỗ trợ khẩn cấp tàu biển 24/7',
                href: '/services#xu-ly-su-co-khan-cap'
              },
              { 
                icon: Wrench, 
                title: 'Bảo trì – bảo dưỡng định kỳ', 
                description: 'Lịch bảo trì, kiểm tra an toàn định kỳ',
                href: '/services#bao-tri-bao-duong-dinh-ky'
              },
              { 
                icon: Flame, 
                title: 'Dịch vụ hàn sắt – cơ khí', 
                description: 'Hàn sửa chữa, gia công kết cấu thép',
                href: '/services#dich-vu-han-sat-co-khi'
              },
              { 
                icon: Package, 
                title: 'Cung cấp vật tư', 
                description: 'Phụ tùng, vật liệu chính hãng, giao hàng nhanh',
                href: '/services#cung-cap-vat-tu'
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Link
                  href={service.href}
                  className="block bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-cyan group cursor-pointer h-full"
                >
                  <div className="inline-flex p-4 bg-cyan/10 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-cyan" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-cyan transition-colors">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* XEM THÊM BUTTON */}
          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-navy hover:bg-navy-dark text-white rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Xem thêm dịch vụ
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. TẠI SAO CHỌN CHÚNG TÔI - LIGHT BLUE BACKGROUND */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-navy mb-4">Tại sao chọn chúng tôi?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Đội ngũ kỹ sư giàu kinh nghiệm',
                'Công nghệ hiện đại, tiên tiến',
                'Cam kết chất lượng và tiến độ',
                'Giá cả cạnh tranh, minh bạch',
                'Hỗ trợ 24/7',
                'Chứng nhận quốc tế ABS, DNV, VR'
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="flex items-center gap-3 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-blue-100"
                >
                  <CheckCircle2 className="w-6 h-6 text-cyan flex-shrink-0" />
                  <span className="text-lg text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA CUỐI TRANG - Sau khi đã thuyết phục đủ */}
      <section className="py-20 bg-gradient-to-r from-navy to-navy-dark text-white border-t border-navy-light">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">
              Sẵn sàng bắt đầu với dịch vụ của chúng tôi?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Đăng ký ngay để quản lý yêu cầu sửa chữa, theo dõi tiến độ và nhận báo giá nhanh chóng
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-cyan text-white font-bold rounded-lg hover:bg-cyan-dark transition-all duration-300 hover:scale-105 shadow-xl text-lg"
              >
                Đăng ký miễn phí
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300 text-lg backdrop-blur-sm"
              >
                Đã có tài khoản
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}