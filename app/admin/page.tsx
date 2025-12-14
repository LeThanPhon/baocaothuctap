'use client'

import { motion } from 'framer-motion'
import AdminLayout from '@/components/AdminLayout'
import StatCard from '@/components/StatCard'
import StatusBadge from '@/components/StatusBadge'
import { 
  Wrench, 
  Package, 
  AlertTriangle,
  Users,
  DollarSign,
  TrendingUp,
  FileText,
  Ship,
  Clock} from 'lucide-react'
import { 
  mockAdminDashboardStats,
  mockRepairRequests,
  mockMaterials,
  mockProjects
} from '@/lib/data/mockData'

export default function AdminDashboard() {
  // Get low stock materials
  const lowStockMaterials = mockMaterials.filter(m => m.status === 'low' || m.status === 'out-of-stock').slice(0, 5)
  
  // Get pending requests
  const pendingRequests = mockRepairRequests.filter(r => r.status === 'pending').slice(0, 5)
  
  // Get active projects
  const activeProjects = mockProjects.filter(p => p.status === 'in-progress').slice(0, 3)

  // Chart data (simplified for demo)
  const projectStatusData = [
    { status: 'Hoàn thành', count: 5, color: 'bg-green-500' },
    { status: 'Đang thực hiện', count: 3, color: 'bg-purple-500' },
    { status: 'Lên kế hoạch', count: 2, color: 'bg-blue-500' },
    { status: 'Tạm dừng', count: 2, color: 'bg-orange-500' },
  ]

  return (
    <AdminLayout 
      userName="Admin"
      userEmail="admin@admin.com"
    >
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-heading font-black text-navy mb-2">
            Dashboard Admin
          </h1>
          <p className="text-gray-600">
            Tổng quan hệ thống quản lý sửa chữa tàu biển
          </p>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Wrench}
          label="Tổng số dự án"
          value={mockAdminDashboardStats.totalProjects}
          trend={{ value: 12, isPositive: true }}
          color="cyan"
          delay={0}
        />
        <StatCard
          icon={Package}
          label="Tổng vật tư"
          value={mockAdminDashboardStats.totalMaterials}
          color="green"
          delay={0.1}
        />
        <StatCard
          icon={AlertTriangle}
          label="Vật tư sắp hết"
          value={mockAdminDashboardStats.lowStockItems}
          color="red"
          delay={0.2}
        />
        <StatCard
          icon={Users}
          label="Tổng người dùng"
          value={mockAdminDashboardStats.totalUsers}
          trend={{ value: 8, isPositive: true }}
          color="purple"
          delay={0.3}
        />
      </div>

      {/* Second Row Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          icon={FileText}
          label="Yêu cầu chờ duyệt"
          value={mockAdminDashboardStats.pendingRequests}
          color="technical"
          delay={0.4}
        />
        <StatCard
          icon={TrendingUp}
          label="Giao dịch hôm nay"
          value={mockAdminDashboardStats.todayTransactions}
          color="navy"
          delay={0.5}
        />
        <StatCard
          icon={DollarSign}
          label="Doanh thu tháng"
          value={`${(mockAdminDashboardStats.totalRevenue / 1000000).toFixed(0)}M`}
          trend={{ value: 15, isPositive: true }}
          color="green"
          delay={0.6}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Project Status Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h2 className="text-xl font-bold text-navy mb-6">Trạng thái dự án</h2>
          
          <div className="space-y-4">
            {projectStatusData.map((item, index) => {
              const total = projectStatusData.reduce((acc, curr) => acc + curr.count, 0)
              const percentage = Math.round((item.count / total) * 100)
              
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">{item.status}</span>
                    <span className="text-sm font-bold text-navy">{item.count} ({percentage}%)</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className={`h-full ${item.color} rounded-full`}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Low Stock Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              Cảnh báo tồn kho
            </h2>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-bold">
              {lowStockMaterials.length} vật tư
            </span>
          </div>

          <div className="space-y-3">
            {lowStockMaterials.map((material, index) => (
              <div 
                key={material.id}
                className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-navy text-sm">{material.name}</h4>
                  <p className="text-xs text-gray-600">Mã: {material.code}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-red-600">
                    {material.quantity} {material.unit}
                  </div>
                  <StatusBadge status={material.status} type="material" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Pending Requests & Active Projects */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Requests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy flex items-center gap-2">
              <FileText className="w-6 h-6 text-yellow-600" />
              Yêu cầu chờ duyệt
            </h2>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-bold">
              {pendingRequests.length}
            </span>
          </div>

          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <div 
                key={request.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Ship className="w-4 h-4 text-gray-400" />
                    <h4 className="font-semibold text-navy">{request.shipName}</h4>
                  </div>
                  <StatusBadge status={request.status} type="request" />
                </div>
                <p className="text-sm text-gray-600 line-clamp-1 mb-2">{request.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {request.createdAt}
                  </span>
                  <button className="text-cyan hover:text-cyan-dark font-semibold">
                    Xem chi tiết →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Active Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy flex items-center gap-2">
              <Wrench className="w-6 h-6 text-purple-600" />
              Dự án đang thực hiện
            </h2>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-bold">
              {activeProjects.length}
            </span>
          </div>

          <div className="space-y-4">
            {activeProjects.map((project) => (
              <div 
                key={project.id}
                className="border-l-4 border-purple-500 bg-purple-50 rounded-r-lg p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-navy mb-1">{project.name}</h4>
                    <p className="text-xs text-gray-600">{project.client}</p>
                  </div>
                  <StatusBadge status={project.status} type="project" />
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-gray-600">Tiến độ:</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-purple-600">{project.progress}%</span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Deadline: {project.endDate}</span>
                  <span className="text-cyan font-semibold cursor-pointer hover:text-cyan-dark">
                    Chi tiết →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Thêm người dùng', icon: Users, href: '/admin/users', color: 'from-blue-500 to-blue-600' },
          { label: 'Tạo dự án mới', icon: Wrench, href: '/admin/projects', color: 'from-purple-500 to-purple-600' },
          { label: 'Nhập vật tư', icon: Package, href: '/admin/transactions', color: 'from-green-500 to-green-600' },
          { label: 'Cấp vật tư', icon: FileText, href: '/admin/supplies', color: 'from-orange-500 to-orange-600' },
        ].map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              className={`bg-gradient-to-br ${action.color} text-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
            >
              <Icon className="w-8 h-8 mb-2" />
              <p className="font-semibold text-sm">{action.label}</p>
            </button>
          )
        })}
      </motion.div>
    </AdminLayout>
  )
}