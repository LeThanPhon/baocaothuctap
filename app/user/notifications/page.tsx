'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '@/components/DashboardLayout'
import { 
  Bell, 
  Check,
  CheckCheck,
  Info,
  CheckCircle,
  AlertCircle,
  XCircle,
  Trash2
} from 'lucide-react'
import Link from 'next/link'
import { mockNotifications } from '@/lib/data/mockData'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' }
      case 'warning':
        return { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-100' }
      case 'error':
        return { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100' }
      default:
        return { icon: Info, color: 'text-blue-600', bg: 'bg-blue-100' }
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins} phút trước`
    if (diffHours < 24) return `${diffHours} giờ trước`
    if (diffDays < 7) return `${diffDays} ngày trước`
    return date.toLocaleDateString('vi-VN')
  }

  return (
    <DashboardLayout 
        userRole="user"
        userName="User"
        userEmail="user@example.com"
    >
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-heading font-black text-navy mb-2">
              Thông báo
            </h1>
            <p className="text-gray-600">
              {unreadCount > 0 ? `Bạn có ${unreadCount} thông báo chưa đọc` : 'Tất cả thông báo đã được đọc'}
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-cyan hover:text-cyan-dark font-semibold flex items-center gap-2 transition-colors"
            >
              <CheckCheck className="w-5 h-5" />
              Đánh dấu tất cả đã đọc
            </button>
          )}
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <Bell className="w-8 h-8 text-gray-400" />
            <div>
              <div className="text-2xl font-bold text-navy">{notifications.length}</div>
              <div className="text-xs text-gray-600">Tổng số</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <Bell className="w-8 h-8 text-cyan" />
            <div>
              <div className="text-2xl font-bold text-cyan">{unreadCount}</div>
              <div className="text-xs text-gray-600">Chưa đọc</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-600">
                {notifications.filter(n => n.type === 'success').length}
              </div>
              <div className="text-xs text-gray-600">Thành công</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-8 h-8 text-yellow-600" />
            <div>
              <div className="text-2xl font-bold text-yellow-600">
                {notifications.filter(n => n.type === 'warning').length}
              </div>
              <div className="text-xs text-gray-600">Cảnh báo</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notification, index) => {
            const iconConfig = getIcon(notification.type)
            const IconComponent = iconConfig.icon

            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                className={`bg-white rounded-xl shadow-sm border-2 transition-all ${
                  notification.read 
                    ? 'border-gray-200 hover:border-gray-300' 
                    : 'border-cyan bg-cyan/5 hover:border-cyan-dark'
                }`}
              >
                <div className="p-4 md:p-6">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-lg ${iconConfig.bg} flex-shrink-0`}>
                      <IconComponent className={`w-6 h-6 ${iconConfig.color}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <h3 className={`font-bold mb-1 ${
                            notification.read ? 'text-gray-700' : 'text-navy'
                          }`}>
                            {notification.title}
                          </h3>
                          <p className={`text-sm ${
                            notification.read ? 'text-gray-600' : 'text-gray-700'
                          }`}>
                            {notification.message}
                          </p>
                        </div>

                        {!notification.read && (
                          <div className="w-2 h-2 bg-cyan rounded-full flex-shrink-0 mt-2"></div>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-500">
                          {formatDate(notification.createdAt)}
                        </span>

                        <div className="flex items-center gap-2">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="text-cyan hover:text-cyan-dark text-sm font-semibold flex items-center gap-1 transition-colors"
                            >
                              <Check className="w-4 h-4" />
                              Đánh dấu đã đọc
                            </button>
                          )}

                          {notification.link && (
                            <Link
                              href={notification.link}
                              className="text-cyan hover:text-cyan-dark text-sm font-semibold transition-colors"
                            >
                              Xem chi tiết →
                            </Link>
                          )}

                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                            title="Xóa thông báo"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center"
          >
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Không có thông báo</h3>
            <p className="text-gray-500">
              Bạn chưa có thông báo nào. Thông báo mới sẽ xuất hiện ở đây.
            </p>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}