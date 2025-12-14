'use client'

import { motion } from 'framer-motion'
import { Shield, Target, Award, Users, Anchor, Zap } from 'lucide-react'
import Link from 'next/link'

export default function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: 'An toàn tuyệt đối',
      description: 'Tuân thủ nghiêm ngặt các tiêu chuẩn an toàn quốc tế',
    },
    {
      icon: Target,
      title: 'Chất lượng hàng đầu',
      description: 'Cam kết chất lượng cao trong mọi dự án',
    },
    {
      icon: Zap,
      title: 'Hiệu quả tối ưu',
      description: 'Tiết kiệm thời gian và chi phí cho khách hàng',
    },
    {
      icon: Users,
      title: 'Đội ngũ chuyên nghiệp',
      description: 'Kỹ sư giàu kinh nghiệm và tận tâm',
    },
  ]

  return (
    <section className="py-24 bg-white relative overflow-hidden fade-in-section">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-5"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-cyan/10 text-cyan px-4 py-2 rounded-full mb-6">
              <Anchor className="w-4 h-4" />
              <span className="font-semibold text-sm">Về chúng tôi</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-heading font-black text-navy mb-6 leading-tight">
              Hơn 5 Năm Kinh Nghiệm
              <span className="block text-cyan mt-2">Sửa Chữa Tàu Biển</span>
            </h2>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Thuận Phong được thành lập từ năm 2021, là một trong những đơn vị hàng đầu 
              tại Việt Nam trong lĩnh vực sửa chữa, bảo dưỡng tàu.
            </p>

            <p className="text-gray-700 mb-8 leading-relaxed">
              Với đội ngũ hơn 100 kỹ sư và công nhân lành nghề, trang thiết bị hiện đại 
              cùng các chứng nhận quốc tế uy tín như ABS, DNV GL, Vietnam Register, chúng tôi 
              tự hào cung cấp dịch vụ chất lượng cao cho các loại tàu chở hàng, tàu dầu, 
              tàu container.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-cyan/5 transition-colors"
                >
                  <value.icon className="w-6 h-6 text-cyan flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-navy mb-1">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg group"
            >
              Tìm hiểu thêm
              <Anchor className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Link>
          </motion.div>

          {/* Right: Image & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl image-zoom-container">
              <div className="aspect-[4/3] bg-gradient-to-br from-navy to-cyan"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <Anchor className="w-24 h-24 mx-auto mb-4 opacity-80" />
                  <p className="text-xl font-semibold">Ship Repair Excellence</p>
                </div>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -top-6 -right-6 bg-cyan text-white rounded-xl shadow-2xl p-6"
            >
              <div className="text-4xl font-bold mb-1">5+</div>
              <div className="text-sm">Năm kinh nghiệm</div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 bg-gradient-to-r from-navy to-navy-light rounded-xl p-6 text-white"
            >
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Chứng nhận quốc tế
              </h4>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                {['ABS', 'DNV GL', 'Vietnam Register', 'ISO 9001:2015'].map((cert, index) => (
                  <span
                    key={index}
                    className="bg-white/20 backdrop-blur-sm px-3 py-2 rounded-full text-xs sm:text-sm font-semibold text-center break-words"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}