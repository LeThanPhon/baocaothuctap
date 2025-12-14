'use client'

import { motion } from 'framer-motion'
import DashboardLayout from '@/components/DashboardLayout'
import StatusBadge from '@/components/StatusBadge'
import { 
  Package, 
  Download,
  Ship,
  Calendar,
  User,
  FileText
} from 'lucide-react'
import { mockMaterialSupplies } from '@/lib/data/mockData'

export default function SuppliesPage() {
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
            Vật tư đã nhận
          </h1>
          <p className="text-gray-600">
            Theo dõi lịch sử vật tư đã được cấp cho các tàu của bạn
          </p>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Package className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <div className="text-3xl font-bold text-navy">
                {mockMaterialSupplies.length}
              </div>
              <div className="text-sm text-gray-600">Tổng phiếu cấp</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Ship className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <div className="text-3xl font-bold text-navy">
                {new Set(mockMaterialSupplies.map(s => s.shipName)).size}
              </div>
              <div className="text-sm text-gray-600">Tàu đã nhận vật tư</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <div className="text-3xl font-bold text-navy">
                {mockMaterialSupplies.reduce((acc, s) => acc + s.materials.length, 0)}
              </div>
              <div className="text-sm text-gray-600">Loại vật tư</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Supplies List */}
      <div className="space-y-6">
        {mockMaterialSupplies.map((supply, index) => (
          <motion.div
            key={supply.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200 p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-500 text-white rounded-lg">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-navy">Phiếu cấp #{supply.id}</h3>
                      <StatusBadge status={supply.status} type="supply" />
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Ship className="w-4 h-4" />
                        {supply.shipName}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {supply.issuedDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        Người cấp: {supply.issuedBy}
                      </div>
                    </div>
                  </div>
                </div>

                <button className="bg-cyan text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-dark transition-colors flex items-center gap-2 shadow-md">
                  <Download className="w-5 h-5" />
                  Tải biên bản PDF
                </button>
              </div>
            </div>

            {/* Materials List */}
            <div className="p-6">
              <h4 className="font-bold text-navy mb-4">Danh sách vật tư:</h4>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">STT</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tên vật tư</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Số lượng</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Đơn vị</th>
                    </tr>
                  </thead>
                  <tbody>
                    {supply.materials.map((material, i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-600">{i + 1}</td>
                        <td className="py-3 px-4 font-medium text-navy">{material.materialName}</td>
                        <td className="py-3 px-4 text-right font-bold text-cyan">
                          {material.quantity.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right text-gray-600">{material.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {supply.notes && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Ghi chú:</span> {supply.notes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {mockMaterialSupplies.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center"
        >
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">Chưa có vật tư được cấp</h3>
          <p className="text-gray-500">
            Vật tư sẽ xuất hiện ở đây khi được cấp cho các dự án của bạn
          </p>
        </motion.div>
      )}
    </DashboardLayout>
  )
}