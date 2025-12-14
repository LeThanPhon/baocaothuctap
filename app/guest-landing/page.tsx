'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Anchor, 
  LogIn, 
  UserPlus, 
  Shield, 
  Award, 
  Users,
  Ship,
  Wrench,
  Calendar,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Star
} from 'lucide-react'

export default function GuestLandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar - Login/Register */}
      <aside className="w-72 bg-gradient-to-b from-navy to-navy-dark text-white fixed left-0 top-0 h-screen shadow-xl">
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Anchor className="w-8 h-8 text-cyan" />
              <div>
                <h1 className="font-heading font-bold text-lg">THUẬN PHONG</h1>
                <p className="text-xs text-cyan">Professional Ship Repair Services</p>
              </div>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="p-6 border-b border-white/10">
            <h2 className="font-bold text-lg mb-2">Chào mừng bạn!</h2>
            <p className="text-sm text-gray-300">
              Đăng nhập để quản lý yêu cầu sửa chữa và theo dõi tiến độ
            </p>
          </div>

          {/* Login/Register Buttons */}
          <div className="p-6 space-y-3">
            <Link
              href="/login"
              className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-cyan text-white rounded-lg hover:bg-cyan-dark transition-all duration-200 font-semibold shadow-lg"
            >
              <LogIn className="w-5 h-5" />
              <span>Đăng nhập</span>
            </Link>

            <Link
              href="/register"
              className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-200 font-semibold border border-white/20"
            >
              <UserPlus className="w-5 h-5" />
              <span>Đăng ký</span>
            </Link>
          </div>

          {/* Features List */}
          <div className="flex-1 p-6 overflow-y-auto">
            <h3 className="text-sm font-semibold text-gray-400 uppercase mb-4">
              Tính năng nổi bật
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Quản lý yêu cầu sửa chữa trực tuyến</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Theo dõi tiến độ real-time</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Quản lý vật tư và lịch bảo trì</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Nhận thông báo tức thời</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="p-6 border-t border-white/10 bg-white/5">
            <p className="text-xs text-gray-400 mb-2">Cần hỗ trợ?</p>
            <p className="text-sm font-semibold">Hotline: 1900-xxxx</p>
            <p className="text-xs text-gray-400 mt-1">Email: support@thuanphong.vn</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-72 flex-1 p-8">
        {/* Hero Section */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan/10 text-cyan rounded-full text-sm font-semibold mb-6">
              <Award className="w-4 h-4" />
              ISO 9001:2015 Certified | 5+ Years Excellence
            </div>

            <h1 className="text-5xl font-heading font-bold text-navy mb-6 leading-tight">
              DỊCH VỤ SỬA CHỮA
              <br />
              <span className="text-cyan">TÀU BIỂN CHUYÊN NGHIỆP</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Đơn vị hàng đầu cung cấp dịch vụ sửa chữa, bảo dưỡng tàu biển với
              <br />
              công nghệ tiên tiến và đội ngũ kỹ sư chuyên nghiệp. Chứng nhận quốc tế ABS, DNV, VR.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan to-cyan-dark text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Yêu cầu Báo giá Ngay
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-bold rounded-lg border-2 border-navy hover:bg-navy hover:text-white transition-all duration-300"
              >
                Đăng nhập Hệ thống
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-cyan/10 rounded-lg">
                <Ship className="w-8 h-8 text-cyan" />
              </div>
              <div>
                <div className="text-3xl font-bold text-navy">500+</div>
                <div className="text-sm text-gray-600">Tàu đã sửa chữa</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>Tăng 25% năm nay</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-cyan/10 rounded-lg">
                <Award className="w-8 h-8 text-cyan" />
              </div>
              <div>
                <div className="text-3xl font-bold text-navy">5+</div>
                <div className="text-sm text-gray-600">Năm kinh nghiệm</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-gray-600 font-semibold">5.0 Rating</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-cyan/10 rounded-lg">
                <Users className="w-8 h-8 text-cyan" />
              </div>
              <div>
                <div className="text-3xl font-bold text-navy">100+</div>
                <div className="text-sm text-gray-600">Kỹ sư chuyên môn</div>
              </div>
            </div>
            <div className="text-sm text-gray-600 font-semibold">
              Đội ngũ được đào tạo quốc tế
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-navy mb-6 text-center">
            Dịch vụ của chúng tôi
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: 'Sửa chữa thân tàu',
                description: 'Hàn, gia công, thay thế vỏ tàu và kết cấu',
                color: 'cyan'
              },
              {
                icon: Ship,
                title: 'Bảo trì máy chính',
                description: 'Đại tu, sửa chữa động cơ và hệ thống truyền động',
                color: 'navy'
              },
              {
                icon: Calendar,
                title: 'Bảo dưỡng định kỳ',
                description: 'Lịch bảo trì, kiểm tra an toàn định kỳ',
                color: 'technical'
              },
              {
                icon: Shield,
                title: 'Hệ thống điện',
                description: 'Sửa chữa, lắp đặt thiết bị điện và tự động hóa',
                color: 'cyan'
              },
              {
                icon: Ship,
                title: 'Sơn và chống hà',
                description: 'Làm sạch, sơn chống hà và bảo vệ bề mặt',
                color: 'navy'
              },
              {
                icon: Wrench,
                title: 'Cung cấp vật tư',
                description: 'Phụ tùng, vật liệu chính hãng, giao hàng nhanh',
                color: 'technical'
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-cyan cursor-pointer group"
              >
                <div className={`p-3 bg-${service.color}/10 rounded-lg inline-flex mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`w-6 h-6 text-${service.color}`} />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-navy to-navy-dark rounded-2xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-3xl font-bold mb-4">
            Sẵn sàng bắt đầu với dịch vụ của chúng tôi?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Đăng ký ngay để quản lý yêu cầu sửa chữa, theo dõi tiến độ và nhận báo giá nhanh chóng
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cyan text-white font-bold rounded-lg hover:bg-cyan-dark transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Đăng ký miễn phí
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300"
            >
              Đã có tài khoản
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  )
}