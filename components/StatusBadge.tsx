'use client'

interface StatusBadgeProps {
  status: string
  type?: 'request' | 'project' | 'material' | 'supply' | 'maintenance'
}

export default function StatusBadge({ status, type = 'request' }: StatusBadgeProps) {
  const getStatusConfig = () => {
    const configs: Record<string, { bg: string; text: string; label: string }> = {
      // Repair Request Statuses
      'pending': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Chờ duyệt' },
      'approved': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Đã duyệt' },
      'in-progress': { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Đang sửa' },
      'completed': { bg: 'bg-green-100', text: 'text-green-800', label: 'Hoàn thành' },
      'rejected': { bg: 'bg-red-100', text: 'text-red-800', label: 'Từ chối' },
      
      // Project Statuses
      'planning': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Lên kế hoạch' },
      'on-hold': { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Tạm dừng' },
      'cancelled': { bg: 'bg-red-100', text: 'text-red-800', label: 'Đã hủy' },
      
      // Material Statuses
      'available': { bg: 'bg-green-100', text: 'text-green-800', label: 'Còn hàng' },
      'low': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Sắp hết' },
      'out-of-stock': { bg: 'bg-red-100', text: 'text-red-800', label: 'Hết hàng' },
      'damaged': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Hư hỏng' },
      
      // Supply Statuses
      'issued': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Đã cấp' },
      'received': { bg: 'bg-green-100', text: 'text-green-800', label: 'Đã nhận' },
      
      // Maintenance Statuses
      'scheduled': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Đã lên lịch' },
    }
    
    return configs[status] || { bg: 'bg-gray-100', text: 'text-gray-800', label: status }
  }

  const config = getStatusConfig()

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  )
}