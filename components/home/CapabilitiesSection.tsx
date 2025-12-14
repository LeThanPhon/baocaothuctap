'use client'

import { motion } from 'framer-motion'
import { Wrench, HardHat, TrendingUp, Clock } from 'lucide-react'

export default function CapabilitiesSection() {
  const capabilities = [
    {
      icon: Wrench,
      title: 'Trang thiết bị hiện đại',
      items: [
        'Dock khô 15,000 DWT',
        'Cẩu nổi 100 tấn',
        'Máy hàn tự động',
        'Thiết bị kiểm tra NDT',
      ],
    },
    {
      icon: HardHat,
      title: 'Đội ngũ chuyên môn',
      items: [
        '50+ Kỹ sư tàu biển',
        '50+ Thợ hàn cấp quốc tế',
        'Chuyên gia nước ngoài',
        'Đào tạo liên tục',
        'Kinh nghiệm 5+ năm',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Năng lực sửa chữa',
      items: [
        'Tàu chở hàng đến 50,000 DWT',
        'Tàu dầu & hoá chất',
        'Tàu container',
      ],
    },
    {
      icon: Clock,
      title: 'Quy trình chuẩn',
      items: [
        'Khảo sát miễn phí',
        'Báo giá trong 24h',
        'Kế hoạch chi tiết',
        'Giám sát chặt chẽ',
        'Bàn giao đúng hạn',
      ],
    },
  ]

  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden fade-in-section">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 grid-pattern"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-technical/10 rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-cyan/20 text-cyan px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Wrench className="w-4 h-4" />
              <span className="font-semibold text-sm">Năng lực của chúng tôi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-6">
              Trang bị đầy đủ
              <span className="block text-technical mt-2">Để phục vụ mọi nhu cầu</span>
            </h2>
            <p className="text-xl text-gray-300">
              Với cơ sở vật chất hiện đại và đội ngũ chuyên môn cao, chúng tôi sẵn sàng 
              đáp ứng mọi yêu cầu sửa chữa tàu biển
            </p>
          </motion.div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 h-full">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan to-cyan-dark rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <capability.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-heading font-bold mb-4 text-cyan">
                  {capability.title}
                </h3>

                {/* Items */}
                <ul className="space-y-3">
                  {capability.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-technical mt-1 text-sm">▸</span>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {[
            { value: '15,000', unit: 'DWT', label: 'Dock khô' },
            { value: '100', unit: 'Tấn', label: 'Cẩu nổi' },
            { value: '100+', unit: '', label: 'Nhân sự' },
            { value: '24/7', unit: '', label: 'Hỗ trợ' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all"
            >
              <div className="text-4xl font-bold text-technical mb-1">
                {stat.value}
                {stat.unit && <span className="text-2xl ml-1">{stat.unit}</span>}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
