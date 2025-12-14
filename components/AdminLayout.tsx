'use client'

import { ReactNode, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  Menu, 
  X,
  Home,
  Users,
  Package,
  FileText,
  Settings,
  LogOut,
  Anchor,
  Bell,
  Search,
  ChevronDown,
  Mail,
  Phone,
  Shield
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

// interface AdminLayoutProps {
//   children: ReactNode
// }

interface AdminLayoutProps {
  children: ReactNode
  userName?: string
  userEmail?: string
}

// export default function AdminLayout({ children }: AdminLayoutProps) {
  export default function AdminLayout({
    children,
    userName = 'Admin',
    userEmail = 'admin@example.com',
  }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAuth()

  // Admin notifications
  const notifications = [
    {
      id: 1,
      type: 'warning',
      title: 'Người dùng mới đăng ký',
      message: 'Có 3 người dùng mới chờ phê duyệt',
      time: '10 phút trước',
      read: false,
    },
    {
      id: 2,
      type: 'error',
      title: 'Lỗi hệ thống',
      message: 'Database backup thất bại lúc 02:00',
      time: '2 giờ trước',
      read: false,
    },
    {
      id: 3,
      type: 'success',
      title: 'Dự án hoàn thành',
      message: 'Dự án MV Sea Star đã hoàn thành',
      time: '5 giờ trước',
      read: true,
    },
    {
      id: 4,
      type: 'info',
      title: 'Báo cáo hàng ngày',
      message: 'Báo cáo ngày 13/12 đã sẵn sàng',
      time: '1 ngày trước',
      read: true,
    },
  ]

  const unreadCount = notifications.filter(n => !n.read).length

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/admin' },
    { icon: Users, label: 'Người dùng', href: '/admin/users' },
    { icon: FileText, label: 'Dự án', href: '/admin/projects' },
    { icon: Package, label: 'Vật tư', href: '/admin/materials' },
    { icon: Settings, label: 'Cài đặt', href: '/admin/settings' },
  ]

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER - TOP */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-40">
        <div className="h-full px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors hidden lg:block"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>

            <Link href="/" className="flex items-center gap-2">
              <Anchor className="w-6 h-6 text-cyan" />
              <span className="font-heading font-bold text-navy text-lg">THUẬN PHONG</span>
              <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-bold rounded">ADMIN</span>
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* NOTIFICATION DROPDOWN */}
            <div className="relative">
              <button 
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notificationOpen && (
                  <>
                    {/* Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setNotificationOpen(false)}
                      className="fixed inset-0 z-40"
                    />
                    
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border z-50"
                    >
                      {/* Header */}
                      <div className="px-4 py-3 border-b flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Thông báo quản trị</h3>
                        {unreadCount > 0 && (
                          <span className="text-xs text-cyan font-semibold">
                            {unreadCount} chưa đọc
                          </span>
                        )}
                      </div>

                      {/* Notifications List */}
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`px-4 py-3 border-b hover:bg-gray-50 cursor-pointer transition-colors ${
                              !notification.read ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                                notification.type === 'success' ? 'bg-green-500' :
                                notification.type === 'warning' ? 'bg-yellow-500' :
                                notification.type === 'error' ? 'bg-red-500' :
                                'bg-blue-500'
                              }`}></div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 mb-1">
                                  {notification.title}
                                </p>
                                <p className="text-sm text-gray-600 mb-1">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-400">
                                  {notification.time}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="px-4 py-3 border-t bg-gray-50">
                        <Link
                          href="/admin/notifications"
                          onClick={() => setNotificationOpen(false)}
                          className="text-sm text-cyan hover:text-cyan-dark font-semibold block text-center"
                        >
                          Xem tất cả thông báo
                        </Link>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* USER DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium">Admin</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <>
                    {/* Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setUserMenuOpen(false)}
                      className="fixed inset-0 z-40"
                    />
                    
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border py-2 z-50"
                    >
                      <div className="px-4 py-3 border-b">
                        <p className="font-semibold">Admin</p>
                        <p className="text-xs text-gray-500">admin@example.com</p>
                      </div>
                      <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50" onClick={() => setUserMenuOpen(false)}>
                        <Settings className="w-4 h-4" />
                        <span className="text-sm">Cài đặt</span>
                      </Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-left">
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Đăng xuất</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white shadow-2xl z-50 lg:hidden"
            >
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Anchor className="w-6 h-6 text-cyan" />
                  <span className="font-bold">ADMIN PANEL</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="p-4">
                {menuItems.map((item) => {
                  const Icon = item.icon
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 ${
                        isActive ? 'bg-cyan text-white' : 'hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* SIDEBAR - LEFT */}
      <aside
        className={`hidden lg:block fixed left-0 top-16 bottom-16 bg-white border-r transition-all duration-300 z-30 ${
          sidebarOpen ? 'w-72' : 'w-20'
        }`}
      >
        <nav className="p-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 ${
                  isActive ? 'bg-cyan text-white' : 'hover:bg-gray-100'
                }`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className={`pt-16 pb-16 transition-all duration-300 ${sidebarOpen ? 'lg:pl-72' : 'lg:pl-20'}`}>
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* FOOTER - BOTTOM */}
      <footer className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t z-30">
        <div className={`h-full px-4 flex items-center justify-between transition-all duration-300 ${
          sidebarOpen ? 'lg:pl-72' : 'lg:pl-20'
        }`}>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <span>© 2025 Thuận Phong - Admin Panel</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href="tel:+84123456789" className="flex items-center gap-2 hover:text-cyan">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">0123 456 789</span>
            </a>
            <a href="mailto:admin@thuanphong.com" className="flex items-center gap-2 hover:text-cyan">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">admin@thuanphong.com</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}