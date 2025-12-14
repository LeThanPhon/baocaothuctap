'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AdminLayout from '@/components/AdminLayout'
import StatusBadge from '@/components/StatusBadge'
import { 
  Plus, 
  Ship,
  Calendar,
  Package,
  Download,
  X
} from 'lucide-react'
import { mockMaterialSupplies, mockMaterials, mockProjects } from '@/lib/data/mockData'

export default function SuppliesManagementPage() {
  const [supplies, setSupplies] = useState(mockMaterialSupplies)
  const [showModal, setShowModal] = useState(false)
  
  const [formData, setFormData] = useState({
    shipName: '',
    projectId: '',
    materials: [{ materialId: '', quantity: 0 }],
    issuedTo: '',
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Get material details
    const materialsWithDetails = formData.materials.map(m => {
      const material = mockMaterials.find(mat => mat.id === m.materialId)
      return {
        materialId: m.materialId,
        materialName: material?.name || '',
        quantity: m.quantity,
        unit: material?.unit || '',
      }
    })

    const newSupply = {
      id: `SUP${(supplies.length + 1).toString().padStart(3, '0')}`,
      projectId: formData.projectId,
      shipName: formData.shipName,
      materials: materialsWithDetails,
      issuedBy: 'Admin',
      issuedTo: formData.issuedTo,
      issuedDate: new Date().toISOString().split('T')[0],
      status: 'issued' as const,
      notes: formData.notes,
    }

    setSupplies([newSupply, ...supplies])
    setShowModal(false)
    resetForm()
    alert('Phiếu cấp vật tư đã được tạo thành công!')
  }

  const resetForm = () => {
    setFormData({
      shipName: '',
      projectId: '',
      materials: [{ materialId: '', quantity: 0 }],
      issuedTo: '',
      notes: '',
    })
  }

  const addMaterialRow = () => {
    setFormData({
      ...formData,
      materials: [...formData.materials, { materialId: '', quantity: 0 }]
    })
  }

  const removeMaterialRow = (index: number) => {
    setFormData({
      ...formData,
      materials: formData.materials.filter((_, i) => i !== index)
    })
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
              Phiếu cấp vật tư
            </h1>
            <p className="text-gray-600">
              Quản lý và tạo phiếu cấp vật tư cho các dự án
            </p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-cyan text-white px-6 py-3 rounded-lg font-bold hover:bg-cyan-dark transition-colors flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Tạo phiếu cấp
          </button>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="text-3xl font-bold text-navy mb-1">{supplies.length}</div>
          <div className="text-sm text-gray-600">Tổng phiếu cấp</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="text-3xl font-bold text-blue-600 mb-1">
            {supplies.filter(s => s.status === 'issued').length}
          </div>
          <div className="text-sm text-gray-600">Đã cấp</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="text-3xl font-bold text-green-600 mb-1">
            {supplies.filter(s => s.status === 'received').length}
          </div>
          <div className="text-sm text-gray-600">Đã nhận</div>
        </motion.div>
      </div>

      {/* Supplies List */}
      <div className="space-y-6">
        {supplies.map((supply, index) => (
          <motion.div
            key={supply.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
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
                    <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Ship className="w-4 h-4" />
                        {supply.shipName}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {supply.issuedDate}
                      </div>
                      <div>
                        Người nhận: <span className="font-semibold">{supply.issuedTo}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="bg-cyan text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-dark transition-colors flex items-center gap-2 shadow-md">
                  <Download className="w-5 h-5" />
                  Tải PDF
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
                      <tr key={i} className="border-b border-gray-100">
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

      {/* Modal Create Supply */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 my-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-navy">Tạo phiếu cấp vật tư</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Project & Ship Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tên tàu *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.shipName}
                    onChange={(e) => setFormData({ ...formData, shipName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Dự án *
                  </label>
                  <select
                    required
                    value={formData.projectId}
                    onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  >
                    <option value="">Chọn dự án</option>
                    {mockProjects.map(project => (
                      <option key={project.id} value={project.id}>{project.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Người nhận *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.issuedTo}
                    onChange={(e) => setFormData({ ...formData, issuedTo: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>
              </div>

              {/* Materials */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-semibold text-gray-700">
                    Vật tư cấp *
                  </label>
                  <button
                    type="button"
                    onClick={addMaterialRow}
                    className="text-cyan hover:text-cyan-dark font-semibold text-sm flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    Thêm vật tư
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.materials.map((material, index) => (
                    <div key={index} className="flex gap-3">
                      <select
                        required
                        value={material.materialId}
                        onChange={(e) => {
                          const newMaterials = [...formData.materials]
                          newMaterials[index].materialId = e.target.value
                          setFormData({ ...formData, materials: newMaterials })
                        }}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      >
                        <option value="">Chọn vật tư</option>
                        {mockMaterials.filter(m => m.status !== 'out-of-stock').map(mat => (
                          <option key={mat.id} value={mat.id}>
                            {mat.name} (Tồn: {mat.quantity} {mat.unit})
                          </option>
                        ))}
                      </select>

                      <input
                        type="number"
                        required
                        min="1"
                        value={material.quantity}
                        onChange={(e) => {
                          const newMaterials = [...formData.materials]
                          newMaterials[index].quantity = parseFloat(e.target.value)
                          setFormData({ ...formData, materials: newMaterials })
                        }}
                        placeholder="Số lượng"
                        className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                      />

                      {formData.materials.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMaterialRow(index)}
                          className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ghi chú
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  placeholder="Ghi chú thêm về phiếu cấp vật tư..."
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-cyan text-white rounded-lg font-bold hover:bg-cyan-dark transition-colors"
                >
                  Tạo phiếu cấp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  )
}