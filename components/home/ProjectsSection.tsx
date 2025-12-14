'use client'

import { motion } from 'framer-motion'
import { Ship, Calendar, MapPin, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all')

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
      status: 'Hoàn thành',
      description: 'Sửa chữa thân tàu, thay thế hệ thống động cơ chính',
      image: 'container',
    },
    {
      id: 2,
      category: 'tanker',
      title: 'MT Pacific Star',
      type: 'Tàu Dầu 45,000 DWT',
      location: 'Vũng Tàu',
      date: 'Tháng 10/2024',
      status: 'Hoàn thành',
      description: 'Đại tu động cơ, sơn đáy tàu, kiểm tra két nước',
      image: 'tanker',
    },
    {
      id: 3,
      category: 'bulk',
      title: 'MV Cargo Master',
      type: 'Tàu Chở Hàng 32,000 DWT',
      location: 'Đà Nẵng',
      date: 'Tháng 9/2024',
      status: 'Hoàn thành',
      description: 'Sửa chữa hệ thống điện, thay thế thiết bị điều hướng',
      image: 'bulk',
    },
    {
      id: 4,
      category: 'naval',
      title: 'Naval Vessel 445',
      type: 'Tàu Tuần tra',
      location: 'Hải Phòng',
      date: 'Tháng 8/2024',
      status: 'Hoàn thành',
      description: 'Bảo dưỡng định kỳ, nâng cấp hệ thống vũ khí',
      image: 'naval',
    },
    {
      id: 5,
      category: 'container',
      title: 'MV Global Trader',
      type: 'Tàu Container 12,000 TEU',
      location: 'TP. Hồ Chí Minh',
      date: 'Tháng 7/2024',
      status: 'Hoàn thành',
      description: 'Thay thế hệ thống làm lạnh, sửa chữa boong',
      image: 'container',
    },
    {
      id: 6,
      category: 'tanker',
      title: 'MT Energy Voyager',
      type: 'Tàu Chở Hoá Chất',
      location: 'Vũng Tàu',
      date: 'Tháng 6/2024',
      status: 'Hoàn thành',
      description: 'Thay thế két chứa, kiểm tra hệ thống an toàn',
      image: 'tanker',
    },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  const getGradientByType = (category: string) => {
    const gradients: { [key: string]: string } = {
      container: 'from-cyan to-cyan-dark',
      tanker: 'from-navy to-navy-light',
      bulk: 'from-steel to-steel-dark',
      naval: 'from-technical to-technical-dark',
    }
    return gradients[category] || 'from-cyan to-navy'
  }

  return (
    <section className="py-24 bg-white relative overflow-hidden fade-in-section">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-cyan/10 text-cyan px-4 py-2 rounded-full mb-6">
              <Ship className="w-4 h-4" />
              <span className="font-semibold text-sm">Dự án nổi bật</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-navy mb-6">
              Những dự án chúng tôi
              <span className="block text-gradient mt-2">Đã hoàn thành xuất sắc</span>
            </h2>
            <p className="text-lg text-gray-700">
              Hơn 500 tàu biển đã tin tưởng và sử dụng dịch vụ của chúng tôi
            </p>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === category.id
                  ? 'bg-navy text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover border border-gray-100">
                {/* Image */}
                <div className={`relative h-56 bg-gradient-to-br ${getGradientByType(project.category)} overflow-hidden image-zoom-container`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Ship className="w-20 h-20 text-white/30 image-zoom" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-navy mb-2 group-hover:text-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-cyan font-semibold mb-3">{project.type}</p>
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>

                  {/* Meta Info */}
                  <div className="space-y-2 mb-4 pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-cyan" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-cyan" />
                      <span>{project.date}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-2 text-cyan hover:text-navy font-semibold group/link text-sm"
                  >
                    Xem chi tiết dự án
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:shadow-lg ripple"
          >
            Xem tất cả dự án
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
