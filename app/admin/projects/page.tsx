'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AdminLayout from '@/components/AdminLayout'
import StatusBadge from '@/components/StatusBadge'
import { 
  Plus, 
  Search, 
  Edit,
  Eye,
  Ship,
  Calendar,
  DollarSign,
  Users} from 'lucide-react'
import { mockProjects } from '@/lib/data/mockData'

export default function ProjectsManagementPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.shipName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statusCounts = {
    all: mockProjects.length,
    'planning': mockProjects.filter(p => p.status === 'planning').length,
    'in-progress': mockProjects.filter(p => p.status === 'in-progress').length,
    'completed': mockProjects.filter(p => p.status === 'completed').length,
    'on-hold': mockProjects.filter(p => p.status === 'on-hold').length,
  }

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
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-heading font-black text-navy mb-2">
              Quản lý dự án
            </h1>
            <p className="text-gray-600">
              Theo dõi và quản lý các dự án sửa chữa tàu
            </p>
          </div>
          <button 
            className="bg-cyan text-white px-6 py-3 rounded-lg font-bold hover:bg-cyan-dark transition-colors flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Tạo dự án mới
          </button>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Tổng dự án', value: statusCounts.all, color: 'text-navy' },
          { label: 'Đang thực hiện', value: statusCounts['in-progress'], color: 'text-purple-600' },
          { label: 'Hoàn thành', value: statusCounts.completed, color: 'text-green-600' },
          { label: 'Lên kế hoạch', value: statusCounts.planning, color: 'text-blue-600' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className={`text-3xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Status Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'Tất cả' },
            { key: 'planning', label: 'Lên kế hoạch' },
            { key: 'in-progress', label: 'Đang thực hiện' },
            { key: 'completed', label: 'Hoàn thành' },
            { key: 'on-hold', label: 'Tạm dừng' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                statusFilter === key
                  ? 'bg-cyan text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label} ({statusCounts[key as keyof typeof statusCounts] || 0})
            </button>
          ))}
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên dự án hoặc tên tàu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
          />
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan/10 to-cyan-dark/10 border-b border-gray-200 p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-navy">{project.name}</h3>
                    <span className="text-sm text-gray-500">#{project.id}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Ship className="w-4 h-4" />
                    <span>{project.shipName} - {project.shipType}</span>
                  </div>
                </div>
                <StatusBadge status={project.status} type="project" />
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Tiến độ</span>
                  <span className="text-sm font-bold text-cyan">{project.progress}%</span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan to-cyan-dark rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">Bắt đầu</div>
                    <div className="font-semibold text-navy">{project.startDate}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">Kết thúc</div>
                    <div className="font-semibold text-navy">{project.endDate}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">Dự toán</div>
                    <div className="font-semibold text-navy">
                      {(project.estimatedCost / 1000000).toFixed(0)}M VNĐ
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-xs text-gray-500">Đội ngũ</div>
                    <div className="font-semibold text-navy">{project.assignedTeam.length} người</div>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 mb-2">Dịch vụ:</div>
                <div className="flex flex-wrap gap-2">
                  {project.serviceTypes.slice(0, 3).map((service, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-semibold">
                      {service}
                    </span>
                  ))}
                  {project.serviceTypes.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-semibold">
                      +{project.serviceTypes.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <button className="flex-1 px-4 py-2 bg-cyan text-white rounded-lg font-semibold hover:bg-cyan-dark transition-colors flex items-center justify-center gap-2">
                  <Edit className="w-4 h-4" />
                  Cập nhật
                </button>
                <button className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" />
                  Chi tiết
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </AdminLayout>
  )
}