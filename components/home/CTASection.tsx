'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, ArrowRight, Clock } from 'lucide-react'
import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-steel"></div>
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-cyan/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-technical/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-6xl font-heading font-black text-white mb-6 leading-tight">
              Sẵn sàng bắt đầu dự án
              <span className="block text-technical mt-2">Của bạn với chúng tôi?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Liên hệ ngay để nhận tư vấn miễn phí và báo giá chi tiết cho tàu của bạn. 
              Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ 24/7.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link
              href="/quote"
              className="px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-glow flex items-center justify-center gap-2"
              style={{
                backgroundColor: '#f5b400',
                color: '#003a63'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#003a63'
                e.currentTarget.style.color = '#ffffff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f5b400'
                e.currentTarget.style.color = '#003a63'
              }}
            >
              Gửi yêu cầu báo giá
              <ArrowRight className="w-5 h-5 transition-transform hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 backdrop-blur-sm border border-white/20 flex items-center justify-center gap-2"
            >
              Liên hệ Tư vấn
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Link>
          </motion.div>

          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Phone */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 text-center">
              <div className="w-14 h-14 bg-cyan rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-white font-bold mb-2">Hotline 24/7</h4>
              <a
                href="tel:+84123456789"
                className="text-technical hover:text-technical-light transition-colors text-lg font-semibold"
              >
                +84 123 456 789
              </a>
            </div>

            {/* Email */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 text-center">
              <div className="w-14 h-14 bg-technical rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-white font-bold mb-2">Email</h4>
              <a
                href="mailto:info@marineshipyard.com"
                className="text-cyan hover:text-cyan-light transition-colors text-lg font-semibold break-all"
              >
                info@marineshipyard.com
              </a>
            </div>

            {/* Hours */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300 text-center">
              <div className="w-14 h-14 bg-cyan rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-white font-bold mb-2">Giờ làm việc</h4>
              <p className="text-gray-300">
                <span className="block">T2 - T6: 7:00 - 18:00</span>
                <span className="text-technical">Hỗ trợ khẩn cấp: 24/7</span>
              </p>
            </div>
          </motion.div>

          {/* Bottom Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-gray-400 text-sm">
              * Khảo sát miễn phí | Báo giá trong 24 giờ | Cam kết chất lượng
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}