'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '@/components/DashboardLayout'
import StatusBadge from '@/components/StatusBadge'
import PriorityBadge from '@/components/PriorityBadge'
import { 
  FileText, 
  Plus, 
  Search, 
  Ship,
  Clock,
  DollarSign,
  User,
  Eye
} from 'lucide-react'
import Link from 'next/link'
import { mockRepairRequests } from '@/lib/data/mockData'

export default function UserRequestsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredRequests = mockRepairRequests.filter(request => {
    const matchesSearch = request.shipName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statusCounts = {
    all: mockRepairRequests.length,
    pending: mockRepairRequests.filter(r => r.status === 'pending').length,
    'in-progress': mockRepairRequests.filter(r => r.status === 'in-progress').length,
    completed: mockRepairRequests.filter(r => r.status === 'completed').length,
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
              Yêu cầu sửa chữa
            </h1>
            <p className="text-gray-600">
              Quản lý và theo dõi tất cả yêu cầu sửa chữa của bạn
            </p>
          </div>
          <Link 
            href="/user/requests/new"
            className="bg-cyan text-white px-6 py-3 rounded-lg font-bold hover:bg-cyan-dark transition-colors flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Tạo yêu cầu mới
          </Link>
        </motion.div>
      </div>

      {/* Stats Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { key: 'all', label: 'Tất cả', count: statusCounts.all, color: 'text-gray-700' },
            { key: 'pending', label: 'Chờ duyệt', count: statusCounts.pending, color: 'text-yellow-600' },
            { key: 'in-progress', label: 'Đang sửa', count: statusCounts['in-progress'], color: 'text-purple-600' },
            { key: 'completed', label: 'Hoàn thành', count: statusCounts.completed, color: 'text-green-600' },
          ].map((stat) => (
            <button
              key={stat.key}
              onClick={() => setStatusFilter(stat.key)}
              className={`p-4 rounded-lg border-2 transition-all ${
                statusFilter === stat.key
                  ? 'border-cyan bg-cyan/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`text-2xl font-bold mb-1 ${stat.color}`}>
                {stat.count}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên tàu hoặc mô tả..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
            />
          </div>
        </div>
      </motion.div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left Section */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-cyan/10 rounded-lg">
                      <Ship className="w-6 h-6 text-cyan" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-navy">{request.shipName}</h3>
                        <span className="text-sm text-gray-500">#{request.id}</span>
                      </div>
                      <p className="text-gray-600 mb-3">{request.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Ship className="w-4 h-4" />
                          {request.shipType}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Ngày mong muốn: {request.preferredDate}
                        </div>
                        {request.estimatedCost && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {request.estimatedCost.toLocaleString('vi-VN')} VNĐ
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section */}
                <div className="flex flex-col items-end gap-3">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={request.status} type="request" />
                    <PriorityBadge priority={request.priority} />
                  </div>
                  
                  <div className="text-sm text-gray-500">
                    Tạo: {request.createdAt}
                  </div>
                  
                  <button className="text-cyan hover:text-cyan-dark font-semibold flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    Xem chi tiết
                  </button>
                </div>
              </div>

              {/* Timeline Preview */}
              {request.status === 'in-progress' && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-sm font-semibold text-gray-700">Tiến độ:</div>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan to-cyan-dark rounded-full"
                        style={{ width: '65%' }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-cyan">65%</span>
                  </div>
                  {request.assignedTo && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      Được giao cho: Lê Văn Cường
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center"
          >
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Không tìm thấy yêu cầu</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm ? 'Thử tìm kiếm với từ khóa khác' : 'Bạn chưa có yêu cầu nào'}
            </p>
            <Link 
              href="/user/requests/new"
              className="inline-flex items-center gap-2 bg-cyan text-white px-6 py-3 rounded-lg font-bold hover:bg-cyan-dark transition-colors"
            >
              <Plus className="w-5 h-5" />
              Tạo yêu cầu mới
            </Link>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}