'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  Briefcase,
  Wrench,
  Package,
  Settings,
  LogOut,
  Menu,
  X,
  Anchor,
  ClipboardList,
  ArrowDownUp,
  Newspaper
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface AdminSidebarProps {
  userName?: string
  userEmail?: string
}

export default function AdminSidebar({ userName = 'Admin', userEmail = 'admin@example.com' }: AdminSidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  
  const adminMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
    { icon: Users, label: 'Người dùng', href: '/admin/users' },
    { icon: Briefcase, label: 'Dịch vụ', href: '/admin/services' },
    { icon: Wrench, label: 'Dự án', href: '/admin/projects' },
    { icon: Package, label: 'Kho vật tư', href: '/admin/materials' },
    { icon: ClipboardList, label: 'Phiếu cấp VT', href: '/admin/supplies' },
    { icon: ArrowDownUp, label: 'Nhập - Xuất', href: '/admin/transactions' },
    { icon: Newspaper, label: 'Tin tức', href: '/admin/news' },
    { icon: Settings, label: 'Cài đặt', href: '/admin/settings' },
  ]

  const isActive = (href: string) => pathname === href

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-gradient-to-b from-navy to-navy-dark text-white">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-3">
          <Anchor className="w-8 h-8 text-technical" />
          <div>
            <h1 className="font-heading font-bold text-lg">THUẬN PHONG</h1>
            <p className="text-xs text-technical">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-technical/20 flex items-center justify-center text-technical font-bold text-lg">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold truncate">{userName}</p>
            <p className="text-xs text-gray-400 truncate">{userEmail}</p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-technical/20 text-technical text-xs font-semibold rounded">
              Administrator
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {adminMenuItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    active
                      ? 'bg-technical text-navy shadow-lg font-bold'
                      : 'hover:bg-white/10 text-gray-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={() => {
            if (typeof window !== 'undefined') {
              localStorage.removeItem('currentUser')
              window.location.href = '/login'
            }
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Đăng xuất</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-24 left-4 z-50 p-2 bg-navy text-white rounded-lg shadow-lg"
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 h-screen fixed left-0 top-0 shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />
            
            {/* Sidebar */}
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'tween' }}
              className="lg:hidden fixed left-0 top-0 w-72 h-screen shadow-xl z-50"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}