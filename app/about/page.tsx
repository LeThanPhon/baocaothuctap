'use client'

import { motion } from 'framer-motion'
import { Shield, Target, Users, TrendingUp, Award, Anchor, Heart, Menu, X, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import {AnimatePresence } from 'framer-motion'

export default function AboutPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const milestones = [
    { year: '2021', event: 'Thành lập công ty với 10 nhân viên' },
    { year: '2024', event: 'Mở rộng xưởng, đạt chứng nhận ISO 9001' },
    { year: '2024', event: 'Hợp tác với các hãng tàu quốc tế' },
    { year: '2025', event: 'Đầu tư dock khô 15,000 DWT' },
    { year: '2025', event: 'Đạt chứng nhận ABS, DNV GL' },
    { year: '2025', event: 'Sửa chữa tàu thứ 500' },
    { year: '2025', event: 'Mở rộng dịch vụ toàn cầu' },
  ]

  const values = [
    {
      icon: Shield,
      title: 'An toàn tuyệt đối',
      description: 'An toàn của nhân viên và tàu là ưu tiên hàng đầu. Tuân thủ nghiêm ngặt các quy định an toàn quốc tế.',
    },
    {
      icon: Target,
      title: 'Chất lượng cao',
      description: 'Cam kết cung cấp dịch vụ chất lượng cao nhất với công nghệ tiên tiến và đội ngũ chuyên nghiệp.',
    },
    {
      icon: Heart,
      title: 'Tận tâm khách hàng',
      description: 'Lắng nghe và thấu hiểu nhu cầu của khách hàng để mang lại giải pháp tối ưu nhất.',
    },
    {
      icon: TrendingUp,
      title: 'Cải tiến liên tục',
      description: 'Không ngừng học hỏi, đầu tư công nghệ mới để nâng cao năng lực và hiệu quả.',
    },
  ]

  const team = [
    { role: 'Kỹ sư Tàu biển', count: '50+' },
    { role: 'Thợ hàn Quốc tế', count: '50+' },
    { role: 'Kỹ thuật viên Điện', count: '20+' },
    { role: 'Quản lý Dự án', count: '10+' },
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
      
      {/* Hero Section */}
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
              <Anchor className="w-4 h-4" />
              <span className="font-semibold text-sm">Về chúng tôi</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">
              Hành trình 5 năm
              <span className="block text-technical mt-2">Xây dựng Uy tín</span>
            </h1>
            <p className="text-xl text-gray-200">
              Từ một xưởng nhỏ đến đơn vị sửa chữa tàu biển hàng đầu Việt Nam
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-heading font-black text-navy mb-6">
                Câu chuyện của
                <span className="block text-cyan">Thuận Phong</span>
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                Thuận Phong được thành lập vào năm 2021 bởi một nhóm các kỹ sư tàu biển giàu kinh nghiệm 
                  với niềm đam mê và khát vọng xây dựng một đơn vị sửa chữa tàu biển hàng đầu tại Việt Nam.
                </p>
                <p>
                  Từ những ngày đầu khiêm tốn với chỉ 10 nhân viên và một xưởng nhỏ, chúng tôi đã không ngừng 
                  phát triển và mở rộng. Năm 2024, chúng tôi đạt được chứng nhận ISO 9001:2015, đánh dấu bước 
                  tiến quan trọng trong việc nâng cao chất lượng dịch vụ.
                </p>
                <p>
                  Đến năm 2025, với sự đầu tư mạnh mẽ vào cơ sở hạ tầng, chúng tôi đã xây dựng dock khô 15,000 DWT 
                  hiện đại, cho phép tiếp nhận và sửa chữa các loại tàu lớn. Việc đạt được chứng nhận từ ABS và 
                  DNV GL vào năm 2025 đã khẳng định vị thế của chúng tôi trên trường quốc tế.
                </p>
                <p>
                  Ngày nay, với hơn 100 nhân viên chuyên nghiệp và hơn 500 tàu đã được sửa chữa, Thuận Phong 
                  tự hào là đối tác tin cậy của nhiều hãng tàu quốc tế uy tín.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="aspect-[4/3] bg-gradient-to-br from-navy to-cyan rounded-2xl shadow-2xl"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Anchor className="w-32 h-32 text-white/30" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-heading font-black text-navy mb-4">
              Các Mốc Quan Trọng
            </h2>
            <p className="text-lg text-gray-700">Hành trình phát triển của chúng tôi qua các năm</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-6 mb-8"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-bold text-cyan">{milestone.year}</span>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-4 h-4 bg-technical rounded-full border-4 border-white shadow-lg"></div>
                </div>
                <div className="flex-1 bg-white rounded-lg p-4 shadow-md">
                  <p className="text-gray-700">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-heading font-black text-navy mb-4">
              Giá Trị Cốt Lõi
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Những giá trị mà chúng tôi cam kết theo đuổi trong mọi hoạt động
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-cyan to-navy rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg hover:scale-110 transition-transform">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{value.title}</h3>
                <p className="text-gray-700 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-heading font-black mb-4">
              Đội Ngũ Chuyên Nghiệp
            </h2>
            <p className="text-xl text-gray-300">Hơn 100 chuyên gia hàng đầu trong ngành</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {team.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <Users className="w-12 h-12 text-cyan mx-auto mb-4" />
                <div className="text-4xl font-bold text-technical mb-2">{item.count}</div>
                <div className="text-gray-300">{item.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-heading font-black text-navy mb-4">
              Chứng Nhận & Đạt Chuẩn
            </h2>
            <p className="text-lg text-gray-700">
              Đáp ứng các tiêu chuẩn quốc tế khắt khe
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'ABS', full: 'American Bureau of Shipping' },
              { name: 'DNV GL', full: 'Det Norske Veritas' },
              { name: 'Vietnam Register', full: 'VR Classification' },
              { name: 'ISO 9001:2015', full: 'Quality Management System' },
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg text-center card-hover"
              >
                <Award className="w-16 h-16 text-technical mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-navy mb-2">{cert.name}</h3>
                <p className="text-gray-600">{cert.full}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
