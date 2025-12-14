'use client'

import { motion } from 'framer-motion'
import { Award, Globe } from 'lucide-react'

export default function PartnersSection() {
  const partners = [
    { name: 'Maersk Line', category: 'Shipping' },
    { name: 'MSC', category: 'Container' },
    { name: 'CMA CGM', category: 'Logistics' },
    { name: 'COSCO', category: 'Shipping' },
    // { name: 'Hapag-Lloyd', category: 'Container' },
    // { name: 'ONE', category: 'Alliance' },
    // { name: 'Evergreen', category: 'Marine' },
    // { name: 'Yang Ming', category: 'Shipping' },
  ]

  const certifications = [
    { name: 'ABS', description: 'American Bureau of Shipping' },
    { name: 'DNV GL', description: 'Det Norske Veritas' },
    { name: 'Vietnam Register', description: 'VR Classification' },
    { name: 'ISO 9001:2015', description: 'Quality Management' },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Partners Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-cyan/10 text-cyan px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4" />
              <span className="font-semibold text-sm">Đối tác của chúng tôi</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-navy mb-6">
              Tin cậy bởi các
              <span className="block text-gradient mt-2">Hãng tàu hàng đầu thế giới</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Chúng tôi tự hào là đối tác tin cậy của nhiều hãng tàu quốc tế uy tín
            </p>
          </motion.div>

          {/* Partners Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 card-hover text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-navy/10 to-cyan/10 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="w-8 h-8 text-cyan" />
                  </div>
                  <h4 className="font-bold text-navy mb-1 group-hover:text-cyan transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-xs text-gray-600">{partner.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy to-navy-dark rounded-3xl p-12 text-white relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 grid-pattern"></div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-technical/20 text-technical px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <Award className="w-4 h-4" />
                <span className="font-semibold text-sm">Chứng nhận & Đạt chuẩn</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-heading font-black mb-4">
                Chứng nhận Quốc tế
              </h3>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Đáp ứng đầy đủ các tiêu chuẩn quốc tế khắt khe về chất lượng và an toàn
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 md:p-6 hover:bg-white/15 transition-all duration-300 text-center min-h-[180px] flex flex-col justify-center"
                >
                  <Award className="w-10 h-10 md:w-12 md:h-12 text-technical mx-auto mb-3" />
                  <h4 className="text-base md:text-lg font-bold mb-2 break-words px-2">{cert.name}</h4>
                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed px-1">{cert.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-10 text-center">
              <p className="text-gray-300 mb-4">
                Được kiểm tra và chứng nhận định kỳ bởi các tổ chức uy tín
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {['Quality Assured', 'Safety First', 'International Standard'].map((badge, idx) => (
                  <span
                    key={idx}
                    className="bg-cyan/20 text-cyan px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}