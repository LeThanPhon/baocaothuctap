'use client'

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high' | 'urgent'
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = {
    low: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Thấp', border: 'border-gray-300' },
    medium: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Trung bình', border: 'border-blue-300' },
    high: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Cao', border: 'border-orange-300' },
    urgent: { bg: 'bg-red-100', text: 'text-red-700', label: 'Khẩn cấp', border: 'border-red-300' },
  }

  const { bg, text, label, border } = config[priority]

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${bg} ${text} ${border}`}>
      {label}
    </span>
  )
}