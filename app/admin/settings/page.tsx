'use client'

import { useState } from 'react'
import { 
  User, 
  Lock, 
  Bell, 
  Palette,
  Shield,
  Database,
  Users,
  FileText,
  Save,
  Camera,
  Eye,
  EyeOff,
  Globe,
  Mail,
  Smartphone
} from 'lucide-react'
import AdminLayout from '@/components/AdminLayout'
import { useToast } from '@/contexts/ToastContext'

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'system' | 'notifications' | 'preferences'>('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const { addToast } = useToast()

  // Profile data
  const [profileData, setProfileData] = useState({
    name: 'Admin',
    email: 'admin@example.com',
    phone: '+84 901 234 567',
    role: 'Quản trị viên',
    department: 'IT & Operations',
  })

  // Security data
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  // System settings
  const [systemSettings, setSystemSettings] = useState({
    maintenanceMode: false,
    autoBackup: true,
    userRegistration: true,
    emailVerification: true,
    maxUploadSize: '10',
    sessionTimeout: '30',
  })

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    newUserRegistration: true,
    systemErrors: true,
    dailyReports: true,
    weeklyReports: false,
  })

  // Preferences
  const [preferences, setPreferences] = useState({
    language: 'vi',
    theme: 'light',
    dateFormat: 'dd/mm/yyyy',
    timezone: 'Asia/Ho_Chi_Minh',
    itemsPerPage: '20',
  })

  const handleSave = () => {
    addToast('success', 'Thành công!', 'Đã lưu thay đổi cài đặt')
  }

  const tabs = [
    { id: 'profile', label: 'Hồ sơ', icon: User },
    { id: 'security', label: 'Bảo mật', icon: Lock },
    { id: 'system', label: 'Hệ thống', icon: Database },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'preferences', label: 'Tùy chọn', icon: Palette },
  ]

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Cài đặt quản trị</h1>
          <p className="text-gray-600">Quản lý thông tin tài khoản và cấu hình hệ thống</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-cyan text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              {/* PROFILE TAB */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Thông tin quản trị viên</h2>
                  
                  {/* Avatar */}
                  <div className="mb-8 flex items-center gap-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan to-cyan-dark rounded-full flex items-center justify-center text-white text-3xl font-bold">
                      <Shield className="w-12 h-12" />
                    </div>
                    <div>
                      <button className="px-4 py-2 bg-cyan hover:bg-cyan-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                        <Camera className="w-4 h-4" />
                        Thay đổi ảnh
                      </button>
                      <p className="text-sm text-gray-500 mt-2">JPG, PNG. Tối đa 2MB</p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Họ và tên *
                        </label>
                        <input
                          type="text"
                          value={profileData.name}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Số điện thoại *
                        </label>
                        <input
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Vai trò
                        </label>
                        <input
                          type="text"
                          value={profileData.role}
                          disabled
                          className="w-full px-4 py-3 border rounded-lg bg-gray-50 text-gray-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Phòng ban
                        </label>
                        <input
                          type="text"
                          value={profileData.department}
                          onChange={(e) => setProfileData({ ...profileData, department: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="px-6 py-3 bg-navy hover:bg-navy-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Lưu thay đổi
                    </button>
                  </div>
                </div>
              )}

              {/* SECURITY TAB */}
              {activeTab === 'security' && (
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Bảo mật</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Đổi mật khẩu</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Mật khẩu hiện tại
                          </label>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={securityData.currentPassword}
                              onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent pr-12"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Mật khẩu mới
                          </label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={securityData.newPassword}
                              onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
                              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent pr-12"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </div>
                          <p className="text-sm text-gray-500 mt-1">Tối thiểu 8 ký tự, bao gồm chữ và số</p>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Xác nhận mật khẩu mới
                          </label>
                          <input
                            type="password"
                            value={securityData.confirmPassword}
                            onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Xác thực hai yếu tố</h3>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">Kích hoạt 2FA</p>
                          <p className="text-sm text-gray-600">Bảo vệ tài khoản quản trị với xác thực 2 lớp</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="px-6 py-3 bg-navy hover:bg-navy-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Cập nhật bảo mật
                    </button>
                  </div>
                </div>
              )}

              {/* SYSTEM TAB */}
              {activeTab === 'system' && (
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Cấu hình hệ thống</h2>
                  
                  <div className="space-y-6">
                    {/* System Toggles */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Tùy chọn hệ thống</h3>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">Chế độ bảo trì</p>
                          <p className="text-sm text-gray-600">Tạm khóa hệ thống cho người dùng thường</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={systemSettings.maintenanceMode}
                            onChange={(e) => setSystemSettings({ ...systemSettings, maintenanceMode: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">Sao lưu tự động</p>
                          <p className="text-sm text-gray-600">Tự động sao lưu dữ liệu hàng ngày</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={systemSettings.autoBackup}
                            onChange={(e) => setSystemSettings({ ...systemSettings, autoBackup: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">Cho phép đăng ký</p>
                          <p className="text-sm text-gray-600">Người dùng mới có thể tự đăng ký tài khoản</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={systemSettings.userRegistration}
                            onChange={(e) => setSystemSettings({ ...systemSettings, userRegistration: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">Xác thực Email</p>
                          <p className="text-sm text-gray-600">Yêu cầu xác thực email khi đăng ký</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={systemSettings.emailVerification}
                            onChange={(e) => setSystemSettings({ ...systemSettings, emailVerification: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan"></div>
                        </label>
                      </div>
                    </div>

                    {/* System Settings */}
                    <div className="pt-6 border-t space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Giới hạn hệ thống</h3>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Kích thước tối đa upload (MB)
                          </label>
                          <select
                            value={systemSettings.maxUploadSize}
                            onChange={(e) => setSystemSettings({ ...systemSettings, maxUploadSize: e.target.value })}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                          >
                            <option value="5">5 MB</option>
                            <option value="10">10 MB</option>
                            <option value="20">20 MB</option>
                            <option value="50">50 MB</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Thời gian chờ phiên (phút)
                          </label>
                          <select
                            value={systemSettings.sessionTimeout}
                            onChange={(e) => setSystemSettings({ ...systemSettings, sessionTimeout: e.target.value })}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                          >
                            <option value="15">15 phút</option>
                            <option value="30">30 phút</option>
                            <option value="60">60 phút</option>
                            <option value="120">120 phút</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="px-6 py-3 bg-navy hover:bg-navy-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Lưu cấu hình
                    </button>
                  </div>
                </div>
              )}

              {/* NOTIFICATIONS TAB */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Tùy chọn thông báo quản trị</h2>
                  
                  <div className="space-y-4">
                    {[
                      { key: 'emailNotifications', label: 'Thông báo qua Email', desc: 'Nhận thông báo quản trị qua email' },
                      { key: 'smsNotifications', label: 'Thông báo qua SMS', desc: 'Nhận tin nhắn SMS cho cập nhật khẩn cấp' },
                      { key: 'newUserRegistration', label: 'Đăng ký người dùng mới', desc: 'Thông báo khi có người dùng mới đăng ký' },
                      { key: 'systemErrors', label: 'Lỗi hệ thống', desc: 'Thông báo ngay khi có lỗi hệ thống' },
                      { key: 'dailyReports', label: 'Báo cáo hàng ngày', desc: 'Nhận báo cáo tổng kết mỗi ngày' },
                      { key: 'weeklyReports', label: 'Báo cáo hàng tuần', desc: 'Nhận báo cáo tổng kết mỗi tuần' },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <p className="font-medium text-gray-900">{item.label}</p>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications[item.key as keyof typeof notifications]}
                            onChange={(e) => setNotifications({ ...notifications, [item.key]: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan"></div>
                        </label>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="px-6 py-3 bg-navy hover:bg-navy-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Lưu cài đặt
                    </button>
                  </div>
                </div>
              )}

              {/* PREFERENCES TAB */}
              {activeTab === 'preferences' && (
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Tùy chọn hiển thị</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Ngôn ngữ
                      </label>
                      <select
                        value={preferences.language}
                        onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      >
                        <option value="vi">Tiếng Việt</option>
                        <option value="en">English</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Giao diện
                      </label>
                      <select
                        value={preferences.theme}
                        onChange={(e) => setPreferences({ ...preferences, theme: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      >
                        <option value="light">Sáng</option>
                        <option value="dark">Tối</option>
                        <option value="auto">Tự động</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Định dạng ngày
                      </label>
                      <select
                        value={preferences.dateFormat}
                        onChange={(e) => setPreferences({ ...preferences, dateFormat: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      >
                        <option value="dd/mm/yyyy">DD/MM/YYYY</option>
                        <option value="mm/dd/yyyy">MM/DD/YYYY</option>
                        <option value="yyyy-mm-dd">YYYY-MM-DD</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Múi giờ
                      </label>
                      <select
                        value={preferences.timezone}
                        onChange={(e) => setPreferences({ ...preferences, timezone: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      >
                        <option value="Asia/Ho_Chi_Minh">GMT+7 (Hồ Chí Minh)</option>
                        <option value="Asia/Bangkok">GMT+7 (Bangkok)</option>
                        <option value="Asia/Singapore">GMT+8 (Singapore)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Số mục trên mỗi trang
                      </label>
                      <select
                        value={preferences.itemsPerPage}
                        onChange={(e) => setPreferences({ ...preferences, itemsPerPage: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      >
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="px-6 py-3 bg-navy hover:bg-navy-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Lưu tùy chọn
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}