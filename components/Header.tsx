'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Anchor, Phone, Mail } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Giới thiệu', href: '/about' },
    { label: 'Dịch vụ', href: '/services' },
    { label: 'Dự án', href: '/projects' },
    { label: 'Tin tức', href: '/news' },
    { label: 'Liên hệ', href: '/contact' },
    { label: 'Tuyển dụng', href: '/careers' },
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-navy shadow-lg py-3' 
          : 'bg-navy/95 backdrop-blur-md py-5'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Anchor className="w-10 h-10 text-cyan group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute inset-0 bg-cyan/20 blur-xl group-hover:bg-cyan/40 transition-all duration-300"></div>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-heading font-bold text-white">
                THUẬN PHONG
              </h1>
              <p className="text-xs text-cyan hidden md:block">Professional Ship Repair Services</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-white hover:text-cyan transition-colors duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
            <Link
              href="/quote"
              className="bg-technical hover:bg-technical-dark text-navy px-6 py-3 rounded-md font-bold transition-all duration-300 hover:shadow-glow ripple"
            >
              Yêu cầu Báo giá
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white hover:text-cyan transition-colors p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <nav className="flex flex-col gap-4 py-6 border-t border-cyan/20 mt-4">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white hover:text-cyan transition-colors duration-300 font-medium py-2"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/quote"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-technical hover:bg-technical-dark text-navy px-6 py-3 rounded-md font-bold transition-all duration-300 text-center mt-2"
                >
                  Yêu cầu Báo giá
                </Link>
                <div className="flex flex-col gap-3 pt-4 border-t border-cyan/20 mt-2">
                  <a href="tel:+84123456789" className="flex items-center gap-2 text-white hover:text-cyan">
                    <Phone size={18} />
                    <span>+84 123 456 789</span>
                  </a>
                  <a href="mailto:info@marineshipyard.com" className="flex items-center gap-2 text-white hover:text-cyan">
                    <Mail size={18} />
                    <span>info@marineshipyard.com</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}