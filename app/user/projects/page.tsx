'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Package, 
  Search, 
  Calendar,
  Ship,
  MapPin,
  User,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Download,
  Activity
} from 'lucide-react'
import DashboardLayout from '@/components/DashboardLayout'

type ProjectStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled'
type ProjectPriority = 'low' | 'medium' | 'high' | 'urgent'

interface Project {
  id: string
  shipName: string
  projectName: string
  status: ProjectStatus
  priority: ProjectPriority
  progress: number
  startDate: string
  estimatedEnd: string
  location: string
  manager: string
  description: string
  services: string[]
  budget: string
}

export default function UserProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all')
  const [priorityFilter, setPriorityFilter] = useState<ProjectPriority | 'all'>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3

  // Sample projects data
  const projects: Project[] = [
    {
      id: 'PRJ-001',
      shipName: 'MV Ocean Star',
      projectName: 'Đại tu động cơ chính',
      status: 'in-progress',
      priority: 'high',
      progress: 65,
      startDate: '01/12/2024',
      estimatedEnd: '20/12/2024',
      location: 'Cảng Sài Gòn',
      manager: 'Nguyễn Văn A',
      description: 'Đại tu động cơ chính, thay thế piston và kiểm tra hệ thống làm mát',
      services: ['Sửa chữa máy chính', 'Bảo dưỡng định kỳ'],
      budget: '500,000,000 VNĐ'
    },
    {
      id: 'PRJ-002',
      shipName: 'MV Pacific Dawn',
      projectName: 'Sửa chữa hệ thống điện',
      status: 'in-progress',
      priority: 'medium',
      progress: 40,
      startDate: '05/12/2024',
      estimatedEnd: '25/12/2024',
      location: 'Cảng Cát Lái',
      manager: 'Trần Thị B',
      description: 'Kiểm tra và sửa chữa hệ thống điện, thay thế cáp nguồn',
      services: ['Hệ thống điện', 'Điều khiển tự động'],
      budget: '200,000,000 VNĐ'
    },
    {
      id: 'PRJ-003',
      shipName: 'MV Sea Breeze',
      projectName: 'Bảo dưỡng thường niên',
      status: 'completed',
      priority: 'low',
      progress: 100,
      startDate: '10/11/2024',
      estimatedEnd: '30/11/2024',
      location: 'Cảng Sài Gòn',
      manager: 'Lê Văn C',
      description: 'Bảo dưỡng thường niên toàn bộ tàu, kiểm tra an toàn',
      services: ['Bảo trì định kỳ', 'Kiểm tra an toàn'],
      budget: '150,000,000 VNĐ'
    },
    {
      id: 'PRJ-004',
      shipName: 'MV Atlantic Wave',
      projectName: 'Sửa chữa khẩn cấp propeller',
      status: 'pending',
      priority: 'urgent',
      progress: 0,
      startDate: '15/12/2024',
      estimatedEnd: '18/12/2024',
      location: 'Cảng Vũng Tàu',
      manager: 'Phạm Văn D',
      description: 'Sửa chữa khẩn cấp cánh quạt bị hư hỏng',
      services: ['Sửa chữa khẩn cấp', 'Hàn sắt cơ khí'],
      budget: '350,000,000 VNĐ'
    },
    {
      id: 'PRJ-005',
      shipName: 'MV Golden Horizon',
      projectName: 'Nâng cấp hệ thống navigation',
      status: 'cancelled',
      priority: 'low',
      progress: 15,
      startDate: '20/10/2024',
      estimatedEnd: '15/11/2024',
      location: 'Cảng Sài Gòn',
      manager: 'Hoàng Thị E',
      description: 'Nâng cấp hệ thống định vị và navigation (Đã hủy theo yêu cầu)',
      services: ['Hệ thống điện', 'Điều khiển tự động'],
      budget: '180,000,000 VNĐ'
    }
  ]

  const getStatusConfig = (status: ProjectStatus) => {
    const configs = {
      'pending': { 
        label: 'Chờ xử lý', 
        color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        icon: Clock,
        dotColor: 'bg-yellow-500'
      },
      'in-progress': { 
        label: 'Đang thực hiện', 
        color: 'bg-blue-100 text-blue-700 border-blue-200',
        icon: Activity,
        dotColor: 'bg-blue-500'
      },
      'completed': { 
        label: 'Hoàn thành', 
        color: 'bg-green-100 text-green-700 border-green-200',
        icon: CheckCircle,
        dotColor: 'bg-green-500'
      },
      'cancelled': { 
        label: 'Đã hủy', 
        color: 'bg-red-100 text-red-700 border-red-200',
        icon: XCircle,
        dotColor: 'bg-red-500'
      }
    }
    return configs[status]
  }

  const getPriorityConfig = (priority: ProjectPriority) => {
    const configs = {
      'low': { label: 'Thấp', color: 'text-gray-600' },
      'medium': { label: 'Trung bình', color: 'text-blue-600' },
      'high': { label: 'Cao', color: 'text-orange-600' },
      'urgent': { label: 'Khẩn cấp', color: 'text-red-600' }
    }
    return configs[priority]
  }

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.shipName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || project.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  // Pagination
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentProjects = filteredProjects.slice(startIndex, endIndex)

  // Reset to page 1 when filters change
  const handleFilterChange = () => {
    setCurrentPage(1)
  }

  // Statistics
  const stats = {
    total: projects.length,
    inProgress: projects.filter(p => p.status === 'in-progress').length,
    completed: projects.filter(p => p.status === 'completed').length,
    pending: projects.filter(p => p.status === 'pending').length
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Dự án của tôi</h1>
          <p className="text-gray-600">Theo dõi tiến độ và thông tin chi tiết các dự án sửa chữa</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow-sm border p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Tổng dự án</p>
            <p className="text-3xl font-bold text-navy">{stats.total}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow-sm border p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Đang thực hiện</p>
            <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow-sm border p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Hoàn thành</p>
            <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg shadow-sm border p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Chờ xử lý</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm tên tàu, dự án, mã..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  handleFilterChange()
                }}
                className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as any)
                  handleFilterChange()
                }}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="pending">Chờ xử lý</option>
                <option value="in-progress">Đang thực hiện</option>
                <option value="completed">Hoàn thành</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <select
                value={priorityFilter}
                onChange={(e) => {
                  setPriorityFilter(e.target.value as any)
                  handleFilterChange()
                }}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
              >
                <option value="all">Tất cả mức độ</option>
                <option value="low">Thấp</option>
                <option value="medium">Trung bình</option>
                <option value="high">Cao</option>
                <option value="urgent">Khẩn cấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {currentProjects.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Không tìm thấy dự án nào</p>
              <p className="text-gray-400 text-sm mt-2">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          ) : (
            currentProjects.map((project, index) => {
              const statusConfig = getStatusConfig(project.status)
              const priorityConfig = getPriorityConfig(project.priority)
              const StatusIcon = statusConfig.icon

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-navy">{project.projectName}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusConfig.color} flex items-center gap-1`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusConfig.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Ship className="w-4 h-4" />
                            <span>{project.shipName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="font-semibold">Mã:</span>
                            <span>{project.id}</span>
                          </div>
                          <div className={`flex items-center gap-1 font-semibold ${priorityConfig.color}`}>
                            <AlertCircle className="w-4 h-4" />
                            <span>{priorityConfig.label}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{project.description}</p>

                    {/* Progress Bar */}
                    {project.status !== 'cancelled' && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-600">Tiến độ</span>
                          <span className="font-semibold text-navy">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              project.status === 'completed' ? 'bg-green-500' : 'bg-cyan'
                            }`}
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Ngày bắt đầu</p>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                          <Calendar className="w-4 h-4" />
                          <span>{project.startDate}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Dự kiến hoàn thành</p>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                          <Calendar className="w-4 h-4" />
                          <span>{project.estimatedEnd}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Địa điểm</p>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                          <MapPin className="w-4 h-4" />
                          <span>{project.location}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Quản lý</p>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
                          <User className="w-4 h-4" />
                          <span>{project.manager}</span>
                        </div>
                      </div>
                    </div>

                    {/* Services Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.services.map((service, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                          {service}
                        </span>
                      ))}
                    </div>

                    {/* Budget */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Ngân sách</p>
                        <p className="text-lg font-bold text-navy">{project.budget}</p>
                      </div>
                      <div className="flex gap-2">
                        <Link
                          href={`/user/projects/${project.id}`}
                          className="px-4 py-2 bg-cyan hover:bg-cyan-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          Chi tiết
                        </Link>
                        <button className="px-4 py-2 border-2 border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          Tải báo cáo
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-between bg-white rounded-lg shadow-sm border p-4">
            <div className="text-sm text-gray-600">
              Hiển thị <span className="font-semibold">{startIndex + 1}</span> - <span className="font-semibold">{Math.min(endIndex, filteredProjects.length)}</span> trong tổng số <span className="font-semibold">{filteredProjects.length}</span> dự án
            </div>
            
            <div className="flex items-center gap-2">
              {/* Previous Button */}
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Trước
              </button>

              {/* Page Numbers */}
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  // Show first page, last page, current page, and pages around current
                  const showPage = 
                    page === 1 || 
                    page === totalPages || 
                    (page >= currentPage - 1 && page <= currentPage + 1)

                  if (!showPage) {
                    // Show ellipsis
                    if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="px-3 py-2">...</span>
                    }
                    return null
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-cyan text-white font-bold'
                          : 'border hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  )
                })}
              </div>

              {/* Next Button */}
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Tiếp
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}