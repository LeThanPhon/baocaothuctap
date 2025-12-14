'use client'

import { motion } from 'framer-motion'
import DashboardLayout from '@/components/DashboardLayout'
import StatCard from '@/components/StatCard'
import StatusBadge from '@/components/StatusBadge'
import PriorityBadge from '@/components/PriorityBadge'
import { 
  FileText, 
  Wrench, 
  Calendar, 
  Package, 
  Clock,
  Ship,
  ArrowRight} from 'lucide-react'
import Link from 'next/link'
import { 
  mockUserDashboardStats, 
  mockRepairRequests, 
  mockMaintenanceSchedules,
  mockMaterialSupplies 
} from '@/lib/data/mockData'

export default function UserDashboard() {
  // Get user's active requests
  const activeRequests = mockRepairRequests.filter(r => 
    r.status === 'in-progress' || r.status === 'approved'
  ).slice(0, 3)

  // Get upcoming maintenance
  const upcomingMaintenance = mockMaintenanceSchedules.filter(m => 
    m.status === 'scheduled'
  ).slice(0, 3)

  // Get recent supplies
  const recentSupplies = mockMaterialSupplies.slice(0, 3)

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
        >
          <h1 className="text-3xl md:text-4xl font-heading font-black text-navy mb-2">
            Chào mừng trở lại! 👋
          </h1>
          <p className="text-gray-600">
            Đây là tổng quan về các yêu cầu và dự án của bạn
          </p>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={FileText}
          label="Yêu cầu chờ xử lý"
          value={mockUserDashboardStats.pendingRequests}
          color="cyan"
          delay={0}
        />
        <StatCard
          icon={Wrench}
          label="Dự án đang thực hiện"
          value={mockUserDashboardStats.activeProjects}
          color="purple"
          delay={0.1}
        />
        <StatCard
          icon={Calendar}
          label="Lịch bảo trì sắp tới"
          value={mockUserDashboardStats.upcomingMaintenance}
          color="technical"
          delay={0.2}
        />
        <StatCard
          icon={Package}
          label="Vật tư đã nhận"
          value={mockUserDashboardStats.materialsReceived}
          color="green"
          delay={0.3}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Requests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy flex items-center gap-2">
              <Wrench className="w-6 h-6 text-cyan" />
              Yêu cầu đang thực hiện
            </h2>
            <Link 
              href="/user/requests"
              className="text-cyan hover:text-cyan-dark text-sm font-semibold flex items-center gap-1"
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {activeRequests.length > 0 ? (
              activeRequests.map((request, index) => (
                <div 
                  key={request.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Ship className="w-4 h-4 text-gray-400" />
                        <h3 className="font-semibold text-navy">{request.shipName}</h3>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {request.description}
                      </p>
                    </div>
                    <StatusBadge status={request.status} type="request" />
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      {request.preferredDate}
                    </div>
                    <PriorityBadge priority={request.priority} />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Không có yêu cầu đang thực hiện</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Upcoming Maintenance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-navy flex items-center gap-2">
              <Calendar className="w-6 h-6 text-technical" />
              Lịch bảo trì sắp tới
            </h2>
            <Link 
              href="/user/maintenance"
              className="text-cyan hover:text-cyan-dark text-sm font-semibold flex items-center gap-1"
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {upcomingMaintenance.length > 0 ? (
              upcomingMaintenance.map((schedule) => (
                <div 
                  key={schedule.id}
                  className="border-l-4 border-technical bg-technical/5 rounded-r-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-navy">{schedule.serviceType}</h3>
                    <StatusBadge status={schedule.status} type="maintenance" />
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{schedule.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Ship className="w-3.5 h-3.5" />
                      {schedule.shipName}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {schedule.scheduledDate}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Không có lịch bảo trì sắp tới</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Supplies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-navy flex items-center gap-2">
            <Package className="w-6 h-6 text-green-600" />
            Vật tư đã nhận gần đây
          </h2>
          <Link 
            href="/user/supplies"
            className="text-cyan hover:text-cyan-dark text-sm font-semibold flex items-center gap-1"
          >
            Xem tất cả
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tàu</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Vật tư</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Ngày cấp</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentSupplies.map((supply) => (
                <tr key={supply.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Ship className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-navy">{supply.shipName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-sm">
                      {supply.materials.map((m, i) => (
                        <div key={i} className="text-gray-600">
                          {m.materialName} ({m.quantity} {m.unit})
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {supply.issuedDate}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={supply.status} type="supply" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-6 bg-gradient-to-r from-cyan to-cyan-dark rounded-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Cần sửa chữa tàu?</h3>
            <p className="text-cyan-100 mb-4">
              Gửi yêu cầu ngay để được hỗ trợ nhanh chóng
            </p>
          </div>
          <Link 
            href="/user/requests/new"
            className="bg-white text-cyan px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            Tạo yêu cầu mới
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </motion.div>
    </DashboardLayout>
  )
}