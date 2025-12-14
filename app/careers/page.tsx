'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Briefcase, MapPin, Clock, DollarSign, Users, Award, Send, CheckCircle, ArrowRight, Anchor, Menu, X, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'

export default function CareersPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const departments = [
    { id: 'all', name: 'Tất cả vị trí' },
    { id: 'technical', name: 'Kỹ thuật' },
    { id: 'management', name: 'Quản lý' },
    { id: 'support', name: 'Hỗ trợ' },
  ]

  const jobs = [
    {
      id: 1,
      title: 'Kỹ sư Sửa chữa Tàu biển',
      department: 'technical',
      location: 'TP.HCM',
      type: 'Toàn thời gian',
      salary: '15-25 triệu',
      experience: '2-5 năm',
      positions: 3,
      description: 'Chịu trách nhiệm kiểm tra, đánh giá và sửa chữa các hệ thống máy móc trên tàu biển.',
      requirements: [
        'Tốt nghiệp Đại học chuyên ngành Cơ khí, Đóng tàu hoặc tương đương',
        'Có kinh nghiệm 2-5 năm trong lĩnh vực sửa chữa tàu biển',
        'Hiểu biết về các tiêu chuẩn quốc tế ABS, DNV, VR',
        'Kỹ năng đọc bản vẽ kỹ thuật tốt',
        'Có chứng chỉ hàn (ưu tiên)',
      ],
      benefits: [
        'Lương cạnh tranh + thưởng theo dự án',
        'Bảo hiểm đầy đủ theo luật',
        'Đào tạo chuyên môn định kỳ',
        'Cơ hội thăng tiến rõ ràng',
      ],
    },
    {
      id: 2,
      title: 'Thợ Hàn chuyên nghiệp',
      department: 'technical',
      location: 'TP.HCM',
      type: 'Toàn thời gian',
      salary: '12-20 triệu',
      experience: '3+ năm',
      positions: 5,
      description: 'Thực hiện các công việc hàn sắt, thép trên thân tàu và các kết cấu kim loại.',
      requirements: [
        'Có chứng chỉ hàn quốc tế (6G, 6GR)',
        'Kinh nghiệm 3 năm trở lên trong hàn công nghiệp',
        'Thành thạo các phương pháp hàn: MIG, TIG, Stick',
        'Đọc hiểu bản vẽ kỹ thuật',
        'Sức khỏe tốt, không sợ độ cao',
      ],
      benefits: [
        'Lương theo năng lực + thưởng dự án',
        'Phụ cấp độc hại, phụ cấp ca đêm',
        'Trang bị đầy đủ bảo hộ lao động',
        'Khám sức khỏe định kỳ',
      ],
    },
    {
      id: 3,
      title: 'Kỹ sư Điện - Tự động hóa',
      department: 'technical',
      location: 'TP.HCM',
      type: 'Toàn thời gian',
      salary: '15-28 triệu',
      experience: '2-5 năm',
      positions: 2,
      description: 'Bảo trì, sửa chữa hệ thống điện, điện tử và tự động hóa trên tàu biển.',
      requirements: [
        'Tốt nghiệp Đại học chuyên ngành Điện, Điện tử, Tự động hóa',
        'Kinh nghiệm 2-5 năm trong lĩnh vực hàng hải',
        'Am hiểu về PLC, SCADA, HMI',
        'Đọc hiểu sơ đồ mạch điện',
        'Tiếng Anh chuyên ngành tốt',
      ],
      benefits: [
        'Lương theo thỏa thuận + bonus',
        'Bảo hiểm cao cấp',
        'Đào tạo công nghệ mới',
        'Làm việc với thiết bị hiện đại',
      ],
    },
    {
      id: 4,
      title: 'Quản đốc Dự án',
      department: 'management',
      location: 'TP.HCM',
      type: 'Toàn thời gian',
      salary: '25-40 triệu',
      experience: '5+ năm',
      positions: 2,
      description: 'Quản lý và điều phối các dự án sửa chữa tàu biển, đảm bảo tiến độ và chất lượng.',
      requirements: [
        'Tốt nghiệp Đại học kỹ thuật hoặc Quản lý dự án',
        'Kinh nghiệm 5 năm trở lên quản lý dự án công nghiệp',
        'Kỹ năng lãnh đạo, giao tiếp tốt',
        'Thành thạo MS Project, Primavera',
        'Tiếng Anh giao tiếp và viết tốt',
      ],
      benefits: [
        'Lương hấp dẫn + KPI cao',
        'Thưởng hoàn thành dự án',
        'Xe công ty + điện thoại',
        'Du lịch công ty hàng năm',
      ],
    },
    {
      id: 5,
      title: 'Nhân viên Kế toán',
      department: 'support',
      location: 'TP.HCM',
      type: 'Toàn thời gian',
      salary: '10-15 triệu',
      experience: '1-3 năm',
      positions: 1,
      description: 'Thực hiện công việc kế toán tổng hợp, thanh toán, lập báo cáo tài chính.',
      requirements: [
        'Tốt nghiệp Đại học chuyên ngành Kế toán',
        'Có chứng chỉ kế toán trưởng (ưu tiên)',
        'Kinh nghiệm 1-3 năm vị trí tương đương',
        'Thành thạo Excel, phần mềm kế toán',
        'Tỉ mỉ, cẩn thận, trung thực',
      ],
      benefits: [
        'Lương ổn định + thưởng tháng 13',
        'Bảo hiểm đầy đủ',
        'Giờ giấc hành chính',
        'Môi trường văn phòng chuyên nghiệp',
      ],
    },
    {
      id: 6,
      title: 'Nhân viên Kinh doanh',
      department: 'support',
      location: 'TP.HCM / Hải Phòng',
      type: 'Toàn thời gian',
      salary: '12-25 triệu',
      experience: '1+ năm',
      positions: 3,
      description: 'Tìm kiếm khách hàng, tư vấn dịch vụ sửa chữa tàu biển, chăm sóc khách hàng.',
      requirements: [
        'Tốt nghiệp Cao đẳng trở lên',
        'Kỹ năng giao tiếp, đàm phán tốt',
        'Nhiệt tình, năng động, chịu được áp lực',
        'Có kinh nghiệm ngành hàng hải (ưu tiên)',
        'Sẵn sàng đi công tác',
      ],
      benefits: [
        'Lương cơ bản + hoa hồng hấp dẫn',
        'Thưởng theo doanh số',
        'Hỗ trợ xăng xe, điện thoại',
        'Đào tạo sales kỹ năng',
      ],
    },
  ]

  const filteredJobs = selectedDepartment === 'all' 
    ? jobs 
    : jobs.filter(job => job.department === selectedDepartment)

  const benefits = [
    {
      icon: DollarSign,
      title: 'Lương thưởng hấp dẫn',
      description: 'Mức lương cạnh tranh theo năng lực + thưởng dự án + tăng lương định kỳ',
    },
    {
      icon: Award,
      title: 'Đào tạo & Phát triển',
      description: 'Chương trình đào tạo chuyên môn thường xuyên, cơ hội học hỏi công nghệ mới',
    },
    {
      icon: Users,
      title: 'Môi trường chuyên nghiệp',
      description: 'Làm việc với đội ngũ chuyên gia giàu kinh nghiệm, văn hóa doanh nghiệp tích cực',
    },
    {
      icon: CheckCircle,
      title: 'Phúc lợi đầy đủ',
      description: 'BHXH, BHYT đầy đủ + Bảo hiểm tai nạn + Khám sức khỏe định kỳ + Du lịch hàng năm',
    },
  ]

  return (
    
      <div className="pt-20">
        {/* Floating Hamburger Button */}
<button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-32 left-4 z-40 p-3 bg-cyan text-white rounded-full shadow-2xl hover:bg-cyan-dark transition-all duration-300 hover:scale-110"
        aria-label="Open sidebar"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            />
            
            <motion.aside
              initial={{ x: -400 }}
              animate={{ x: 0 }}
              exit={{ x: -400 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 w-96 h-screen bg-gradient-to-b from-navy to-navy-dark text-white shadow-2xl z-50 overflow-y-auto"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-8 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <Anchor className="w-10 h-10 text-cyan" />
                  <div>
                    <h1 className="font-heading font-bold text-2xl">THUẬN PHONG</h1>
                    <p className="text-sm text-cyan">Professional Ship Repair Services</p>
                  </div>
                </div>
              </div>

              <div className="p-8 border-b border-white/10">
                <h2 className="font-bold text-xl mb-3">Chào mừng bạn!</h2>
                <p className="text-gray-300 leading-relaxed">
                  Đăng nhập để quản lý yêu cầu sửa chữa và theo dõi tiến độ dự án của bạn
                </p>
              </div>

              <div className="p-8 space-y-4">
                <Link
                  href="/login"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-cyan text-white rounded-lg hover:bg-cyan-dark transition-all duration-200 font-semibold shadow-lg text-lg"
                >
                  <LogIn className="w-6 h-6" />
                  <span>Đăng nhập</span>
                </Link>

                <Link
                  href="/register"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-200 font-semibold border-2 border-white/20 text-lg"
                >
                  <UserPlus className="w-6 h-6" />
                  <span>Đăng ký</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
        {/* Hero Section */}
        <section className="bg-gradient-ocean text-white py-24 relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <Briefcase className="w-4 h-4" />
                <span className="font-semibold text-sm">Cơ hội nghề nghiệp</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">
                Tuyển dụng
                <span className="block text-technical mt-2">Gia nhập đội ngũ</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Tìm kiếm nhân tài trong lĩnh vực sửa chữa tàu biển. Cơ hội phát triển sự nghiệp 
                cùng đội ngũ chuyên nghiệp và môi trường làm việc hiện đại.
              </p>
              <div className="flex flex-wrap gap-4 justify-center text-sm">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                  <Users className="w-4 h-4 text-cyan" />
                  <span>200+ nhân viên</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                  <Award className="w-4 h-4 text-technical" />
                  <span>25 năm kinh nghiệm</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                  <Briefcase className="w-4 h-4 text-cyan" />
                  <span>{jobs.reduce((sum, job) => sum + job.positions, 0)} vị trí đang tuyển</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-navy mb-4">
                Tại sao chọn Thuận Phong?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Phúc lợi và cơ hội phát triển dành cho bạn
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 card-hover"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan to-cyan-dark rounded-xl flex items-center justify-center mb-6 mx-auto">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-navy mb-3 text-center">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-center leading-relaxed">
                      {benefit.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Jobs Listing */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-navy mb-4">
                Vị trí đang tuyển
              </h2>
              <p className="text-xl text-gray-600">
                Tìm kiếm cơ hội phù hợp với bạn
              </p>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept.id)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    selectedDepartment === dept.id
                      ? 'bg-cyan text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {dept.name}
                </button>
              ))}
            </div>

            {/* Job Cards */}
            <div className="space-y-6 max-w-5xl mx-auto">
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                >
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan to-cyan-dark rounded-lg flex items-center justify-center flex-shrink-0">
                            <Briefcase className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-navy mb-2">
                              {job.title}
                            </h3>
                            <p className="text-gray-600">{job.description}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 mb-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            <MapPin className="w-4 h-4 text-cyan" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            <Clock className="w-4 h-4 text-cyan" />
                            {job.type}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            <DollarSign className="w-4 h-4 text-green-600" />
                            {job.salary}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            <Users className="w-4 h-4 text-cyan" />
                            {job.positions} vị trí
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/careers/${job.id}`}
                        className="bg-cyan hover:bg-cyan-dark text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:shadow-glow flex items-center gap-2 justify-center lg:justify-start whitespace-nowrap"
                      >
                        <Send className="w-5 h-5" />
                        Ứng tuyển ngay
                      </Link>
                    </div>

                    {/* Expandable Details */}
                    <details className="group">
                      <summary className="cursor-pointer text-cyan hover:text-cyan-dark font-semibold flex items-center gap-2 mb-4">
                        <ArrowRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
                        Xem chi tiết
                      </summary>
                      
                      <div className="pl-6 space-y-4 border-l-2 border-cyan/30">
                        <div>
                          <h4 className="font-bold text-navy mb-2">Yêu cầu:</h4>
                          <ul className="space-y-2">
                            {job.requirements.map((req, i) => (
                              <li key={i} className="flex items-start gap-2 text-gray-600">
                                <CheckCircle className="w-4 h-4 text-cyan flex-shrink-0 mt-0.5" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-bold text-navy mb-2">Quyền lợi:</h4>
                          <ul className="space-y-2">
                            {job.benefits.map((benefit, i) => (
                              <li key={i} className="flex items-start gap-2 text-gray-600">
                                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </details>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-gray-500">
                  Không tìm thấy vị trí phù hợp
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-ocean text-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Không tìm thấy vị trí phù hợp?
              </h2>
              <p className="text-xl text-gray-200 mb-8">
                Gửi CV của bạn cho chúng tôi. Chúng tôi luôn chào đón những tài năng mới!
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-technical hover:bg-technical-dark text-navy px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-glow"
              >
                <Send className="w-5 h-5" />
                Gửi CV tự do
              </Link>
            </motion.div>
          </div>
        </section>
      </div>

  )
}