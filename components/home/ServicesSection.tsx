'use client'

import { motion } from 'framer-motion'
import { Ship, Cog, Zap, Paintbrush, Anchor, LifeBuoy, ArrowRight, Flame, Package, Wrench } from 'lucide-react'
import Link from 'next/link'

export default function ServicesSection() {
  const services = [
    {
      icon: Ship,
      title: 'Sửa chữa thân tàu',
      description: 'Sửa chữa, thay thế các bộ phận thân tàu, hệ thống đường ống, két nước.',
      features: ['Hàn thép chuyên nghiệp', 'Thay thế vỏ tàu', 'Sửa chữa boong'],
      color: 'from-cyan to-cyan-dark',
      delay: 0,
    },
    {
      icon: Cog,
      title: 'Sửa chữa máy chính & phụ',
      description: 'Bảo dưỡng, sửa chữa động cơ chính, máy phát điện, hệ thống bơm.',
      features: ['Đại tu động cơ', 'Thay phụ tùng chính hãng', 'Kiểm tra hiệu suất'],
      color: 'from-navy to-navy-light',
      delay: 0.1,
    },
    {
      icon: Zap,
      title: 'Hệ thống điện - Điều khiển',
      description: 'Lắp đặt, sửa chữa hệ thống điện, điện tử, tự động hóa trên tàu.',
      features: ['Hệ thống điều khiển', 'Thiết bị điện tử', 'Tự động hóa'],
      color: 'from-technical to-technical-dark',
      delay: 0.2,
    },
    {
      icon: Paintbrush,
      title: 'Sơn & Làm sạch đáy tàu',
      description: 'Làm sạch, phun cát, sơn chống ăn mòn, sơn chống hà cho đáy tàu.',
      features: ['Phun cát làm sạch', 'Sơn chống ăn mòn', 'Sơn chống hà sinh học'],
      color: 'from-cyan to-technical',
      delay: 0.3,
    },
    {
      icon: Anchor,
      title: 'Tàu vào Dock & Lên triền',
      description: 'Dịch vụ đưa tàu vào dock khô, lên triền để sửa chữa và bảo dưỡng.',
      features: ['Dock khô hiện đại', 'Thiết bị lên triền', 'An toàn tuyệt đối'],
      color: 'from-navy-dark to-steel',
      delay: 0.4,
    },
    {
      icon: LifeBuoy,
      title: 'Sửa chữa khẩn cấp',
      description: 'Dịch vụ sửa chữa khẩn cấp, lai dắt tàu, cứu nạn trên biển 24/7.',
      features: ['Phản ứng nhanh 24/7', 'Đội sửa chữa chuyên nghiệp', 'Thiết bị hiện đại'],
      color: 'from-red-600 to-red-800',
      delay: 0.5,
    },
    {
      icon: Flame,
      title: 'Dịch vụ Hàn sắt',
      description: 'Hàn thép chuyên nghiệp với đội ngũ thợ hàn quốc tế, đáp ứng mọi yêu cầu kỹ thuật.',
      features: ['Hàn thép tàu biển', 'Thợ hàn chứng chỉ quốc tế', 'Hàn đặc biệt'],
      color: 'from-orange-500 to-red-600',
      delay: 0.6,
    },
    {
      icon: Package,
      title: 'Cấp vật tư',
      description: 'Cung cấp đầy đủ vật tư, phụ tùng chính hãng cho tàu biển.',
      features: ['Phụ tùng chính hãng', 'Vật tư công nghiệp', 'Giao hàng nhanh chóng'],
      color: 'from-green-600 to-emerald-700',
      delay: 0.7,
    },
    {
      icon: Wrench,
      title: 'Bảo trì định kỳ',
      description: 'Dịch vụ bảo trì, bảo dưỡng định kỳ theo tiêu chuẩn quốc tế.',
      features: ['Bảo trì theo lịch', 'Kiểm tra định kỳ', 'Báo cáo chi tiết'],
      color: 'from-blue-600 to-indigo-700',
      delay: 0.8,
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden fade-in-section">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-0 w-72 h-72 bg-cyan/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl"></div>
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
            <div className="inline-flex items-center gap-2 bg-cyan/10 text-cyan px-4 py-2 rounded-full mb-6">
              <Cog className="w-4 h-4" />
              <span className="font-semibold text-sm">Dịch vụ của chúng tôi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-navy mb-6">
              Giải pháp toàn diện
              <span className="block text-gradient mt-2">Cho mọi loại tàu biển</span>
            </h2>
            <p className="text-lg text-gray-700">
              Chúng tôi cung cấp đầy đủ các dịch vụ sửa chữa, bảo dưỡng tàu biển 
              với chất lượng quốc tế và giá cả cạnh tranh
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: service.delay }}
              className="group"
            >
              <div className="h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover border border-gray-100">
                {/* Icon Header with Gradient */}
                <div className={`bg-gradient-to-br ${service.color} p-8 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <service.icon className="w-14 h-14 text-white relative z-10" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-navy mb-3 group-hover:text-cyan transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-cyan mt-0.5">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className="inline-flex items-center gap-2 text-cyan hover:text-navy font-semibold group/link"
                  >
                    Xem chi tiết
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-700 mb-6 text-lg">
            Không tìm thấy dịch vụ bạn cần? Chúng tôi có thể tư vấn giải pháp phù hợp
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:shadow-lg ripple"
          >
            Liên hệ tư vấn
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}