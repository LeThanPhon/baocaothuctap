'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AdminLayout from '@/components/AdminLayout'
import StatusBadge from '@/components/StatusBadge'
import { 
  Plus, 
  Search, 
  Edit,
  Trash2,
  X} from 'lucide-react'
import { mockMaterials } from '@/lib/data/mockData'

export default function MaterialsManagementPage() {
  const [materials, setMaterials] = useState(mockMaterials)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editingMaterial, setEditingMaterial] = useState<any>(null)

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    category: 'steel' as 'steel' | 'welding' | 'electrical' | 'paint' | 'parts' | 'other',
    unit: '',
    quantity: 0,
    minQuantity: 0,
    price: 0,
    supplier: '',
    location: '',
  })

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || material.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const categoryCounts = {
    all: materials.length,
    steel: materials.filter(m => m.category === 'steel').length,
    welding: materials.filter(m => m.category === 'welding').length,
    electrical: materials.filter(m => m.category === 'electrical').length,
    paint: materials.filter(m => m.category === 'paint').length,
    parts: materials.filter(m => m.category === 'parts').length,
  }

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      steel: 'Thép',
      welding: 'Hàn',
      electrical: 'Điện',
      paint: 'Sơn',
      parts: 'Phụ tùng',
      other: 'Khác',
    }
    return labels[category] || category
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Determine status based on quantity
    let status: 'available' | 'low' | 'out-of-stock' = 'available'
    if (formData.quantity === 0) status = 'out-of-stock'
    else if (formData.quantity <= formData.minQuantity) status = 'low'

    if (editingMaterial) {
      setMaterials(materials.map(m => m.id === editingMaterial.id ? { 
        ...m, 
        ...formData,
        status,
        updatedAt: new Date().toISOString().split('T')[0]
      } : m))
    } else {
      const newMaterial = {
        id: `MAT${(materials.length + 1).toString().padStart(3, '0')}`,
        ...formData,
        status,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      }
      setMaterials([...materials, newMaterial])
    }
    setShowModal(false)
    setEditingMaterial(null)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      category: 'steel',
      unit: '',
      quantity: 0,
      minQuantity: 0,
      price: 0,
      supplier: '',
      location: '',
    })
  }

  const handleEdit = (material: any) => {
    setEditingMaterial(material)
    setFormData({
      name: material.name,
      code: material.code,
      category: material.category,
      unit: material.unit,
      quantity: material.quantity,
      minQuantity: material.minQuantity,
      price: material.price,
      supplier: material.supplier,
      location: material.location || '',
    })
    setShowModal(true)
  }

  const handleDelete = (materialId: string) => {
    if (confirm('Bạn có chắc muốn xóa vật tư này?')) {
      setMaterials(materials.filter(m => m.id !== materialId))
    }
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
              Quản lý kho vật tư
            </h1>
            <p className="text-gray-600">
              Quản lý danh mục vật tư, theo dõi tồn kho
            </p>
          </div>
          <button 
            onClick={() => {
              setEditingMaterial(null)
              resetForm()
              setShowModal(true)
            }}
            className="bg-cyan text-white px-6 py-3 rounded-lg font-bold hover:bg-cyan-dark transition-colors flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Thêm vật tư
          </button>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-navy mb-1">{materials.length}</div>
          <div className="text-sm text-gray-600">Tổng vật tư</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-green-600 mb-1">
            {materials.filter(m => m.status === 'available').length}
          </div>
          <div className="text-sm text-gray-600">Còn hàng</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-yellow-600 mb-1">
            {materials.filter(m => m.status === 'low').length}
          </div>
          <div className="text-sm text-gray-600">Sắp hết</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-3xl font-bold text-red-600 mb-1">
            {materials.filter(m => m.status === 'out-of-stock').length}
          </div>
          <div className="text-sm text-gray-600">Hết hàng</div>
        </div>
      </div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="flex flex-wrap gap-2">
          {Object.entries(categoryCounts).map(([key, count]) => (
            <button
              key={key}
              onClick={() => setCategoryFilter(key)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                categoryFilter === key
                  ? 'bg-cyan text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {getCategoryLabel(key)} ({count})
            </button>
          ))}
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên hoặc mã vật tư..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
          />
        </div>
      </motion.div>

      {/* Materials Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Mã VT</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Tên vật tư</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Danh mục</th>
                <th className="text-right py-4 px-6 text-sm font-bold text-gray-700">Tồn kho</th>
                <th className="text-right py-4 px-6 text-sm font-bold text-gray-700">Tối thiểu</th>
                <th className="text-right py-4 px-6 text-sm font-bold text-gray-700">Giá</th>
                <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Trạng thái</th>
                <th className="text-right py-4 px-6 text-sm font-bold text-gray-700">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredMaterials.map((material, index) => (
                <tr
                  key={material.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-semibold text-navy">{material.code}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-semibold text-navy">{material.name}</p>
                      <p className="text-xs text-gray-500">{material.supplier}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                      {getCategoryLabel(material.category)}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className={`font-bold ${
                      material.quantity === 0 ? 'text-red-600' :
                      material.quantity <= material.minQuantity ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {material.quantity.toLocaleString()} {material.unit}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right text-sm text-gray-600">
                    {material.minQuantity} {material.unit}
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-navy">
                    {material.price.toLocaleString()} đ
                  </td>
                  <td className="py-4 px-6">
                    <StatusBadge status={material.status} type="material" />
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(material)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Chỉnh sửa"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(material.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 my-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-navy">
                {editingMaterial ? 'Chỉnh sửa vật tư' : 'Thêm vật tư mới'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tên vật tư *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mã vật tư *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Danh mục *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  >
                    <option value="steel">Thép</option>
                    <option value="welding">Hàn</option>
                    <option value="electrical">Điện</option>
                    <option value="paint">Sơn</option>
                    <option value="parts">Phụ tùng</option>
                    <option value="other">Khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Đơn vị tính *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                    placeholder="kg, lít, cái..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Số lượng tồn kho *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseFloat(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tồn kho tối thiểu *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.minQuantity}
                    onChange={(e) => setFormData({ ...formData, minQuantity: parseFloat(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Giá (VNĐ) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nhà cung cấp *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Vị trí trong kho
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
                  placeholder="Kho A - Kệ 1"
                />
              </div>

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
                  {editingMaterial ? 'Cập nhật' : 'Thêm mới'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  )
}