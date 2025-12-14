'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '@/components/DashboardLayout'
import StatusBadge from '@/components/StatusBadge'
import { 
  Calendar as CalendarIcon, 
  Clock,
  Ship,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { mockMaintenanceSchedules } from '@/lib/data/mockData'

export default function MaintenancePage() {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [] = useState(new Date())

  const filteredSchedules = mockMaintenanceSchedules.filter(schedule => 
    selectedStatus === 'all' || schedule.status === selectedStatus
  )

  const statusCounts = {
    all: mockMaintenanceSchedules.length,
    scheduled: mockMaintenanceSchedules.filter(s => s.status === 'scheduled').length,
    completed: mockMaintenanceSchedules.filter(s => s.status === 'completed').length,
  }

  // Simple calendar data (for demo)
  const daysInMonth = 31
  const firstDayOfMonth = 3 // Wednesday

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
            Lịch bảo trì
          </h1>
          <p className="text-gray-600">
            Theo dõi và quản lý lịch bảo trì định kỳ cho tàu của bạn
          </p>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="grid grid-cols-3 gap-4">
          {[
            { key: 'all', label: 'Tất cả', count: statusCounts.all, color: 'text-gray-700' },
            { key: 'scheduled', label: 'Đã lên lịch', count: statusCounts.scheduled, color: 'text-blue-600' },
            { key: 'completed', label: 'Hoàn thành', count: statusCounts.completed, color: 'text-green-600' },
          ].map((stat) => (
            <button
              key={stat.key}
              onClick={() => setSelectedStatus(stat.key)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedStatus === stat.key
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

      {/* View Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-2 mb-6"
      >
        <button
          onClick={() => setViewMode('list')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            viewMode === 'list'
              ? 'bg-cyan text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Danh sách
        </button>
        <button
          onClick={() => setViewMode('calendar')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            viewMode === 'calendar'
              ? 'bg-cyan text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Lịch tháng
        </button>
      </motion.div>

      {viewMode === 'list' ? (
        /* List View */
        <div className="space-y-4">
          {filteredSchedules.map((schedule, index) => (
            <motion.div
              key={schedule.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-technical/10 rounded-lg">
                      <CalendarIcon className="w-6 h-6 text-technical" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-navy">{schedule.serviceType}</h3>
                        <span className="text-sm text-gray-500">#{schedule.id}</span>
                      </div>
                      <p className="text-gray-600 mb-3">{schedule.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Ship className="w-4 h-4" />
                          {schedule.shipName}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {schedule.scheduledDate}
                        </div>
                        {schedule.technician && (
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {schedule.technician}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right */}
                <div className="flex flex-col items-end gap-3">
                  <StatusBadge status={schedule.status} type="maintenance" />
                  <div className="text-sm text-gray-500">
                    Tạo: {schedule.createdAt}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredSchedules.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-700 mb-2">Không có lịch bảo trì</h3>
              <p className="text-gray-500">
                Chưa có lịch bảo trì nào được lên kế hoạch
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Calendar View */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-navy">
              Tháng 12, 2024
            </h2>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day Headers */}
            {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((day) => (
              <div key={day} className="text-center font-bold text-gray-700 py-2">
                {day}
              </div>
            ))}

            {/* Empty cells for first week */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square"></div>
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const hasEvent = [15, 20, 25].includes(day)
              const isToday = day === 5

              return (
                <div
                  key={day}
                  className={`aspect-square border rounded-lg p-2 hover:bg-gray-50 transition-colors cursor-pointer ${
                    isToday ? 'border-cyan bg-cyan/5' : 'border-gray-200'
                  }`}
                >
                  <div className={`text-sm font-semibold mb-1 ${
                    isToday ? 'text-cyan' : 'text-gray-700'
                  }`}>
                    {day}
                  </div>
                  {hasEvent && (
                    <div className="w-2 h-2 bg-technical rounded-full"></div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-cyan rounded-full"></div>
              <span className="text-sm text-gray-600">Hôm nay</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-technical rounded-full"></div>
              <span className="text-sm text-gray-600">Có lịch bảo trì</span>
            </div>
          </div>
        </motion.div>
      )}
    </DashboardLayout>
  )
}