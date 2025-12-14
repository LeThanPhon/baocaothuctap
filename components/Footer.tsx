'use client'

import Link from 'next/link'
import { Anchor, Phone, Mail, MapPin, Facebook, Linkedin, Youtube, Clock, Award } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const services = [
    { name: 'Sửa chữa máy chính và phụ', href: '/services#sua-chua-may-chinh-phu' },
    { name: 'Hệ thống điện - Điều khiển', href: '/services#he-thong-dien-dieu-khien' },
    { name: 'Xử lý sự cố khẩn cấp', href: '/services#xu-ly-su-co-khan-cap' },
    { name: 'Bảo trì – bảo dưỡng định kỳ', href: '/services#bao-tri-bao-duong-dinh-ky' },
    { name: 'Dịch vụ hàn sắt – cơ khí', href: '/services#dich-vu-han-sat-co-khi' },
    { name: 'Cung cấp vật tư', href: '/services#cung-cap-vat-tu' },
  ]

  const quickLinks = [
    { label: 'Giới thiệu', href: '/about' },
    { label: 'Dịch vụ', href: '/services' },
    { label: 'Dự án', href: '/projects' },
    { label: 'Tin tức', href: '/news' },
    { label: 'Liên hệ', href: '/contact' },
    { label: 'Tuyển dụng', href: '/careers' },
  ]

  return (
    <footer className="bg-gradient-steel text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Anchor className="w-10 h-10 text-cyan" />
              <div>
                <h3 className="text-xl font-heading font-bold">THUẬN PHONG</h3>
                <p className="text-xs text-cyan">Since 2021</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Đơn vị hàng đầu cung cấp dịch vụ sửa chữa, bảo dưỡng tàu biển với hơn 5 năm kinh nghiệm. 
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-cyan/10 hover:bg-cyan rounded-lg flex items-center justify-center transition-all hover:scale-110">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-cyan/10 hover:bg-cyan rounded-lg flex items-center justify-center transition-all hover:scale-110">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-cyan/10 hover:bg-cyan rounded-lg flex items-center justify-center transition-all hover:scale-110">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6 text-cyan">Dịch vụ</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    href={service.href} 
                    className="text-gray-300 hover:text-cyan transition-colors flex items-start gap-2 group"
                  >
                    <span className="text-cyan mt-1 group-hover:translate-x-1 transition-transform">›</span>
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6 text-cyan">Liên kết nhanh</h4>
            <ul className="space-y-3 mb-8">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-gray-300 hover:text-cyan transition-colors flex items-start gap-2 group"
                  >
                    <span className="text-cyan mt-1 group-hover:translate-x-1 transition-transform">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6 text-cyan">Liên hệ</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-cyan mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-gray-300">
                    88/89/4 Nguyễn Văn Quỳ<br />
                    Phường Phú Thuận, Quận 7, TP.HCM
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-cyan flex-shrink-0 group-hover:rotate-12 transition-transform" />
                <a href="tel:+84123456789" className="text-gray-300 hover:text-cyan transition-colors">
                  +84 123 456 789
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-cyan flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:info@thuanphong.com" className="text-gray-300 hover:text-cyan transition-colors">
                  info@thuanphong.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-technical mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-technical mb-1">Giờ làm việc</p>
                  <p className="text-sm text-gray-300">T2 - T6: 7:00 - 18:00</p>
                  <p className="text-sm text-gray-300">T7: 7:00 - 12:00</p>
                  <p className="text-sm text-gray-300">CN: Nghỉ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Thuận Phong. All rights reserved. 
              <span className="text-cyan ml-2">Designed with precision</span>
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-cyan transition-colors">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-cyan transition-colors">
                Điều khoản sử dụng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}