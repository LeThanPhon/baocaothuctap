'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Ship, Calendar, MapPin, CheckCircle, Filter, Anchor, Menu, X, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'
import {AnimatePresence } from 'framer-motion'

export default function ProjectsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'container', label: 'Tàu Container' },
    { id: 'tanker', label: 'Tàu Dầu' },
    { id: 'bulk', label: 'Tàu Chở Hàng' },
  ]

  const projects = [
    {
      id: 1,
      category: 'container',
      title: 'MV Ocean Express',
      type: 'Tàu Container 8,500 TEU',
      location: 'TP. Hồ Chí Minh',
      date: 'Tháng 11/2024',
      duration: '45 ngày',
      client: 'Maersk Line',
      services: ['Sửa chữa thân tàu', 'Thay động cơ chính', 'Sơn đáy tàu'],
      description: 'Dự án sửa chữa toàn diện bao gồm thay thế động cơ chính, sửa chữa thân tàu và sơn lại toàn bộ đáy tàu. Dự án hoàn thành đúng tiến độ với chất lượng cao.',
      results: ['Giảm 15% nhiên liệu', 'Tăng 20% hiệu suất động cơ', 'Tuổi thọ sơn 5 năm'],
      color: 'from-cyan to-cyan-dark',
    },
    {
      id: 2,
      category: 'tanker',
      title: 'MT Pacific Star',
      type: 'Tàu Dầu 45,000 DWT',
      location: 'Vũng Tàu',
      date: 'Tháng 10/2024',
      duration: '60 ngày',
      client: 'Shell Maritime',
      services: ['Đại tu động cơ', 'Sửa hệ thống két', 'Sơn chống ăn mòn'],
      description: 'Đại tu động cơ chính, sửa chữa hệ thống két chứa dầu, thay thế đường ống và sơn chống ăn mòn cho toàn bộ tàu.',
      results: ['100% an toàn', 'Chứng nhận DNV GL', 'Tiết kiệm 10% chi phí dự kiến'],
      color: 'from-navy to-navy-light',
    },
    {
      id: 3,
      category: 'bulk',
      title: 'MV Cargo Master',
      type: 'Tàu Chở Hàng Rời 32,000 DWT',
      location: 'Đà Nẵng',
      date: 'Tháng 9/2024',
      duration: '30 ngày',
      client: 'COSCO Shipping',
      services: ['Sửa hệ thống điện', 'Thay thiết bị điều hướng', 'Bảo dưỡng máy'],
      description: 'Nâng cấp toàn bộ hệ thống điện và thiết bị điều hướng, bảo dưỡng máy chính và phụ.',
      results: ['Hệ thống điện hiện đại', 'Tăng độ chính xác điều hướng', 'Hoàn thành sớm 5 ngày'],
      color: 'from-steel to-steel-dark',
    },
    {
      id: 4,
      category: 'passenger',
      title: 'MS Luxury Cruise',
      type: 'Tàu Du Lịch 5 Sao',
      location: 'TP. Hồ Chí Minh',
      date: 'Tháng 8/2024',
      duration: '90 ngày',
      client: 'Royal Caribbean',
      services: ['Nâng cấp nội thất', 'Sửa hệ thống giải trí', 'Bảo dưỡng tổng thể'],
      description: 'Nâng cấp toàn diện nội thất, hệ thống giải trí và bảo dưỡng kỹ thuật cho tàu du lịch cao cấp.',
      results: ['Nội thất sang trọng', 'Hệ thống giải trí hiện đại', 'Khách hàng hài lòng 100%'],
      color: 'from-technical to-technical-dark',
    },
    {
      id: 5,
      category: 'naval',
      title: 'Tàu Chở Dầu 445',
      type: 'Tàu Chở Dầu / Tàu Dầu',
      location: 'Hải Phòng',
      date: 'Tháng 7/2024',
      duration: '120 ngày',
      client: 'Công Ty Vận Tải Việt Thuận',
      services: [
        'Đại tu toàn diện',
        'Nâng cấp hệ thống bơm dầu',
        'Hiện đại hóa hệ thống điều khiển'
      ],
      description: 'Thực hiện đại tu toàn diện, nâng cấp hệ thống bơm, đường ống và hệ thống điều khiển nhằm đảm bảo an toàn và hiệu quả khai thác cho tàu chở dầu.',
      results: [
        'Đạt tiêu chuẩn đăng kiểm',
        'Tăng độ an toàn vận hành',
        'Nâng cao hiệu suất khai thác'
      ],
      color: 'from-amber-600 to-orange-800',
    },
    {
      id: 6,
      category: 'container',
      title: 'MV Global Trader',
      type: 'Tàu Container 12,000 TEU',
      location: 'TP. Hồ Chí Minh',
      date: 'Tháng 6/2024',
      duration: '50 ngày',
      client: 'MSC',
      services: ['Thay hệ thống làm lạnh', 'Sửa boong', 'Nâng cấp điện'],
      description: 'Thay thế toàn bộ hệ thống làm lạnh container, sửa chữa boong và nâng cấp hệ thống điện.',
      results: ['Tiết kiệm 25% điện năng', 'Tăng dung lượng container lạnh', 'Chứng nhận ABS'],
      color: 'from-cyan to-navy',
    },
    {
      id: 7,
      category: 'tanker',
      title: 'MT Energy Voyager',
      type: 'Tàu Chở Hoá Chất',
      location: 'Vũng Tàu',
      date: 'Tháng 5/2024',
      duration: '70 ngày',
      client: 'Stolt-Nielsen',
      services: ['Thay két chứa', 'Kiểm tra an toàn', 'Sơn chuyên dụng'],
      description: 'Thay thế két chứa hoá chất, kiểm tra toàn bộ hệ thống an toàn và sơn chuyên dụng chống hoá chất.',
      results: ['100% an toàn hoá chất', 'Chứng nhận đặc biệt', 'Không phát sinh'],
      color: 'from-navy-dark to-cyan',
    },
    {
      id: 8,
      category: 'bulk',
      title: 'MV Iron Carrier',
      type: 'Tàu Chở Quặng 55,000 DWT',
      location: 'Đà Nẵng',
      date: 'Tháng 4/2024',
      duration: '40 ngày',
      client: 'Vale International',
      services: ['Sửa khoang hàng', 'Thay cần cẩu', 'Bảo dưỡng máy'],
      description: 'Sửa chữa khoang hàng, thay thế cần cẩu và bảo dưỡng máy móc cho tàu chở quặng.',
      results: ['Tăng dung tích khoang', 'Cần cẩu hiện đại', 'Hiệu suất tối ưu'],
      color: 'from-steel-dark to-navy',
    },
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter)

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
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Ship className="w-4 h-4" />
              <span className="font-semibold text-sm">Dự án</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">
              Dự Án Tiêu Biểu
              <span className="block text-technical mt-2">Đã Hoàn Thành</span>
            </h1>
            <p className="text-xl text-gray-200">
              Hơn 1,000 tàu biển đã được sửa chữa với chất lượng xuất sắc
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { value: '500+', label: 'Dự án hoàn thành' },
              { value: '99%', label: 'Khách hàng hài lòng' },
              { value: '100%', label: 'Đúng tiến độ' },
              { value: '10+', label: 'Đối tác quốc tế' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-gray-50 rounded-xl"
              >
                <div className="text-4xl font-bold text-cyan mb-2">{stat.value}</div>
                <div className="text-gray-700">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Projects */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-cyan" />
              <h3 className="text-lg font-semibold text-navy">Lọc theo loại tàu</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeFilter === category.id
                      ? 'bg-navy text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                layout
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover"
              >
                {/* Header */}
                <div className={`bg-gradient-to-br ${project.color} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-heading font-bold mb-1">{project.title}</h3>
                      <p className="text-gray-100">{project.type}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{project.date}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-semibold">Khách hàng:</span> {project.client}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Thời gian:</span> {project.duration}
                    </p>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-navy mb-2">Dịch vụ đã thực hiện:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service, idx) => (
                        <span key={idx} className="bg-cyan/10 text-cyan px-3 py-1 rounded-full text-xs font-semibold">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-navy mb-2">Kết quả đạt được:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
