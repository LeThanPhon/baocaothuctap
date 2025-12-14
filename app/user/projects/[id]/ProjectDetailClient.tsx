'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft,
  Ship,
  Calendar,
  MapPin,
  User,
  Download,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Send,
  Paperclip,
  Activity,
  Edit,
  Trash2
} from 'lucide-react'
import DashboardLayout from '@/components/DashboardLayout'
import { useToast } from '@/contexts/ToastContext'

type TabType = 'overview' | 'timeline' | 'comments'

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ]
}

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToast } = useToast()
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [commentText, setCommentText] = useState('')

  // Sample project data
  const project = {
    id: params.id,
    shipName: 'MV Ocean Star',
    projectName: 'Đại tu động cơ chính',
    status: 'in-progress',
    priority: 'high',
    progress: 65,
    startDate: '01/12/2024',
    estimatedEnd: '20/12/2024',
    actualEnd: null,
    location: 'Cảng Sài Gòn',
    manager: 'Nguyễn Văn A',
    managerPhone: '+84 901 234 567',
    managerEmail: 'nguyenvana@thuanphong.com',
    description: 'Đại tu động cơ chính, thay thế piston và kiểm tra hệ thống làm mát. Dự án bao gồm tháo dỡ, kiểm tra chi tiết, thay thế các bộ phận hư hỏng và lắp ráp lại.',
    services: ['Sửa chữa máy chính', 'Bảo dưỡng định kỳ', 'Kiểm tra an toàn'],
    budget: '500,000,000 VNĐ',
    spent: '325,000,000 VNĐ',
    remaining: '175,000,000 VNĐ'
  }

  // Timeline data
  const timeline = [
    {
      id: 1,
      date: '01/12/2024',
      time: '08:00',
      title: 'Khởi động dự án',
      description: 'Dự án được khởi tạo và bắt đầu thực hiện',
      type: 'start',
      user: 'Hệ thống'
    },
    {
      id: 2,
      date: '02/12/2024',
      time: '09:30',
      title: 'Tháo dỡ động cơ',
      description: 'Hoàn thành công đoạn tháo dỡ động cơ chính',
      type: 'progress',
      user: 'Nguyễn Văn A'
    },
    {
      id: 3,
      date: '05/12/2024',
      time: '14:00',
      title: 'Kiểm tra chi tiết',
      description: 'Phát hiện 3 piston cần thay thế và vòng bi bị mòn',
      type: 'update',
      user: 'Trần Văn B'
    },
    {
      id: 4,
      date: '08/12/2024',
      time: '10:15',
      title: 'Đặt hàng phụ tùng',
      description: 'Đã đặt hàng piston và vòng bi mới từ nhà cung cấp',
      type: 'update',
      user: 'Nguyễn Văn A'
    },
    {
      id: 5,
      date: '12/12/2024',
      time: '11:00',
      title: 'Nhận phụ tùng',
      description: 'Đã nhận đầy đủ phụ tùng thay thế',
      type: 'progress',
      user: 'Lê Thị C'
    },
    {
      id: 6,
      date: '13/12/2024',
      time: '08:30',
      title: 'Bắt đầu lắp ráp',
      description: 'Tiến hành lắp ráp các bộ phận mới',
      type: 'progress',
      user: 'Nguyễn Văn A'
    }
  ]

  // Comments data
  const [comments, setComments] = useState([
    {
      id: 1,
      user: 'User',
      avatar: 'N',
      date: '13/12/2024',
      time: '14:30',
      text: 'Dự án đang tiến triển tốt. Ước tính hoàn thành đúng tiến độ.',
      attachments: []
    },
    {
      id: 2,
      user: 'Admin',
      avatar: 'A',
      date: '13/12/2024',
      time: '15:00',
      text: 'Cảm ơn bạn đã cập nhật. Vui lòng báo cáo nếu có vấn đề phát sinh.',
      attachments: []
    },
    {
      id: 3,
      user: 'User',
      avatar: 'N',
      date: '14/12/2024',
      time: '09:15',
      text: 'Đã hoàn thành 65% công việc. Đang chờ kiểm tra chất lượng.',
      attachments: ['baocao-tiendo.pdf']
    }
  ])

  const getStatusConfig = (status: string) => {
    const configs: any = {
      'pending': { label: 'Chờ xử lý', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
      'in-progress': { label: 'Đang thực hiện', color: 'bg-blue-100 text-blue-700', icon: Activity },
      'completed': { label: 'Hoàn thành', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-700', icon: AlertCircle }
    }
    return configs[status]
  }

  const getPriorityConfig = (priority: string) => {
    const configs: any = {
      'low': { label: 'Thấp', color: 'text-gray-600' },
      'medium': { label: 'Trung bình', color: 'text-blue-600' },
      'high': { label: 'Cao', color: 'text-orange-600' },
      'urgent': { label: 'Khẩn cấp', color: 'text-red-600' }
    }
    return configs[priority]
  }

  const handleExportPDF = () => {
    addToast('success', 'Đang tải xuống', 'Báo cáo PDF đang được tạo...')
    // Simulate PDF generation
    setTimeout(() => {
      addToast('success', 'Thành công!', 'Đã tải xuống báo cáo PDF')
    }, 2000)
  }

  const handleAddComment = () => {
    if (!commentText.trim()) return

    const newComment = {
      id: comments.length + 1,
      user: 'User',
      avatar: 'N',
      date: new Date().toLocaleDateString('vi-VN'),
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      text: commentText,
      attachments: []
    }

    setComments([...comments, newComment])
    setCommentText('')
    addToast('success', 'Thành công!', 'Đã thêm bình luận mới')
  }

  const statusConfig = getStatusConfig(project.status)
  const priorityConfig = getPriorityConfig(project.priority)
  const StatusIcon = statusConfig.icon

  const tabs = [
    { id: 'overview', label: 'Tổng quan', icon: FileText },
    { id: 'timeline', label: 'Lịch sử', icon: Clock },
    { id: 'comments', label: 'Bình luận', icon: MessageSquare, badge: comments.length }
  ]

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-navy mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Quay lại danh sách dự án</span>
        </button>

        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-navy">{project.projectName}</h1>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${statusConfig.color}`}>
                  <StatusIcon className="w-4 h-4" />
                  {statusConfig.label}
                </span>
                <span className={`font-semibold ${priorityConfig.color}`}>
                  {priorityConfig.label}
                </span>
              </div>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-1">
                  <Ship className="w-4 h-4" />
                  <span>{project.shipName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold">Mã:</span>
                  <span>{project.id}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleExportPDF}
              className="px-4 py-2 bg-cyan hover:bg-cyan-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Tải báo cáo PDF
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600 font-medium">Tiến độ thực hiện</span>
              <span className="font-bold text-navy">{project.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="h-3 rounded-full bg-gradient-to-r from-cyan to-cyan-dark transition-all duration-500"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Ngày bắt đầu</p>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan" />
                <span className="font-semibold text-gray-900">{project.startDate}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Dự kiến hoàn thành</p>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan" />
                <span className="font-semibold text-gray-900">{project.estimatedEnd}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Địa điểm</p>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan" />
                <span className="font-semibold text-gray-900">{project.location}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Quản lý dự án</p>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-cyan" />
                <span className="font-semibold text-gray-900">{project.manager}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b px-6">
            <div className="flex gap-8">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center gap-2 py-4 border-b-2 transition-colors relative ${
                      activeTab === tab.id
                        ? 'border-cyan text-cyan font-semibold'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className="px-2 py-0.5 bg-cyan text-white text-xs font-bold rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="p-6">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-lg font-bold text-navy mb-3">Mô tả dự án</h3>
                  <p className="text-gray-700 leading-relaxed">{project.description}</p>
                </div>

                {/* Services */}
                <div>
                  <h3 className="text-lg font-bold text-navy mb-3">Dịch vụ sử dụng</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, i) => (
                      <span key={i} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <h3 className="text-lg font-bold text-navy mb-3">Ngân sách</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                      <p className="text-sm text-blue-600 mb-1">Tổng ngân sách</p>
                      <p className="text-2xl font-bold text-blue-900">{project.budget}</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
                      <p className="text-sm text-orange-600 mb-1">Đã chi tiêu</p>
                      <p className="text-2xl font-bold text-orange-900">{project.spent}</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                      <p className="text-sm text-green-600 mb-1">Còn lại</p>
                      <p className="text-2xl font-bold text-green-900">{project.remaining}</p>
                    </div>
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <h3 className="text-lg font-bold text-navy mb-3">Thông tin liên hệ</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-gray-600" />
                      <span className="font-semibold">{project.manager}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-gray-600" />
                      <a href={`tel:${project.managerPhone}`} className="text-cyan hover:text-cyan-dark">
                        {project.managerPhone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-gray-600" />
                      <a href={`mailto:${project.managerEmail}`} className="text-cyan hover:text-cyan-dark">
                        {project.managerEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TIMELINE TAB */}
            {activeTab === 'timeline' && (
              <div>
                <h3 className="text-lg font-bold text-navy mb-6">Lịch sử hoạt động</h3>
                <div className="space-y-4">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          item.type === 'start' ? 'bg-green-100' :
                          item.type === 'progress' ? 'bg-blue-100' :
                          'bg-gray-100'
                        }`}>
                          {item.type === 'start' ? <CheckCircle className="w-5 h-5 text-green-600" /> :
                           item.type === 'progress' ? <Activity className="w-5 h-5 text-blue-600" /> :
                           <Clock className="w-5 h-5 text-gray-600" />}
                        </div>
                        {index < timeline.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 my-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-bold text-navy">{item.title}</h4>
                            <span className="text-xs text-gray-500">{item.date} {item.time}</span>
                          </div>
                          <p className="text-gray-600 mb-2">{item.description}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <User className="w-4 h-4" />
                            <span>{item.user}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* COMMENTS TAB */}
            {activeTab === 'comments' && (
              <div>
                <h3 className="text-lg font-bold text-navy mb-6">Bình luận & Ghi chú</h3>
                
                {/* Add Comment */}
                <div className="mb-6 bg-gray-50 rounded-lg p-4">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Thêm bình luận hoặc ghi chú..."
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent resize-none"
                    rows={3}
                  />
                  <div className="flex items-center justify-between mt-3">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-cyan transition-colors">
                      <Paperclip className="w-4 h-4" />
                      <span className="text-sm">Đính kèm file</span>
                    </button>
                    <button
                      onClick={handleAddComment}
                      disabled={!commentText.trim()}
                      className="px-4 py-2 bg-cyan hover:bg-cyan-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                      Gửi bình luận
                    </button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment, index) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border rounded-lg p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan to-cyan-dark rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                          {comment.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold text-navy">{comment.user}</p>
                              <p className="text-xs text-gray-500">{comment.date} lúc {comment.time}</p>
                            </div>
                            <div className="flex gap-2">
                              <button className="text-gray-400 hover:text-cyan transition-colors">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="text-gray-400 hover:text-red-600 transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-2">{comment.text}</p>
                          {comment.attachments.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {comment.attachments.map((file, i) => (
                                <a
                                  key={i}
                                  href="#"
                                  className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm hover:bg-blue-100 transition-colors"
                                >
                                  <FileText className="w-4 h-4" />
                                  <span>{file}</span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}