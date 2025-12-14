'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Calendar,
  User,
  Tag,
  Clock,
  ArrowRight,
  Search,
  TrendingUp,
  Newspaper,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HamburgerMenu from '@/components/HamburgerMenu'

interface NewsArticle {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  featured: boolean
  tags: string[]
}

export default function NewsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const articlesPerPage = 6

  // 20+ bài viết tin tức mẫu
  const allNews: NewsArticle[] = [
    {
      id: 'news-001',
      title: 'Thuận Phong hoàn thành dự án sửa chữa tàu container 50,000 DWT',
      excerpt: 'Công ty đã thành công trong việc hoàn thành đại tu động cơ chính và hệ thống điện cho tàu container MV Ocean Star.',
      content: 'Chi tiết đầy đủ về dự án...',
      category: 'Dự án',
      author: 'Nguyễn Văn A',
      date: '14/12/2024',
      readTime: '5 phút',
      image: '/images/news/project-1.jpg',
      featured: true,
      tags: ['Container', 'Động cơ chính', 'Hoàn thành']
    },
    {
      id: 'news-002',
      title: 'Ký kết hợp đồng bảo trì dài hạn với hãng tàu Maersk',
      excerpt: 'Thuận Phong vinh dự được Maersk tin tưởng ký hợp đồng bảo trì 3 năm cho đội tàu tại Việt Nam.',
      content: 'Nội dung chi tiết...',
      category: 'Hợp tác',
      author: 'Trần Thị B',
      date: '12/12/2024',
      readTime: '4 phút',
      image: '/images/news/partnership-1.jpg',
      featured: true,
      tags: ['Maersk', 'Hợp đồng', 'Bảo trì']
    },
    {
      id: 'news-003',
      title: 'Đầu tư trang thiết bị kiểm tra NDT hiện đại trị giá 5 tỷ đồng',
      excerpt: 'Công ty đầu tư hệ thống kiểm tra không phá hủy (NDT) mới nhất từ Đức, nâng cao chất lượng dịch vụ.',
      content: 'Chi tiết đầu tư...',
      category: 'Công nghệ',
      author: 'Lê Văn C',
      date: '10/12/2024',
      readTime: '6 phút',
      image: '/images/news/technology-1.jpg',
      featured: false,
      tags: ['NDT', 'Đầu tư', 'Công nghệ']
    },
    {
      id: 'news-004',
      title: 'Chứng nhận ISO 9001:2015 và ISO 14001:2015 được gia hạn',
      excerpt: 'Thuận Phong tiếp tục duy trì các chứng nhận chất lượng quốc tế, khẳng định uy tín.',
      content: 'Thông tin chứng nhận...',
      category: 'Chứng nhận',
      author: 'Phạm Văn D',
      date: '08/12/2024',
      readTime: '3 phút',
      image: '/images/news/certification-1.jpg',
      featured: false,
      tags: ['ISO', 'Chứng nhận', 'Chất lượng']
    },
    {
      id: 'news-005',
      title: 'Tuyển dụng 20 kỹ sư cơ khí tàu biển năm 2025',
      excerpt: 'Mở rộng quy mô hoạt động, công ty tuyển dụng kỹ sư có kinh nghiệm với mức lương hấp dẫn.',
      content: 'Thông tin tuyển dụng...',
      category: 'Tuyển dụng',
      author: 'Hoàng Thị E',
      date: '05/12/2024',
      readTime: '4 phút',
      image: '/images/news/recruitment-1.jpg',
      featured: false,
      tags: ['Tuyển dụng', 'Kỹ sư', '2025']
    },
    {
      id: 'news-006',
      title: 'Hội thảo kỹ thuật: "Xu hướng tàu xanh và tiết kiệm nhiên liệu"',
      excerpt: 'Thuận Phong tổ chức hội thảo với sự tham gia của 200+ chuyên gia ngành hàng hải.',
      content: 'Nội dung hội thảo...',
      category: 'Sự kiện',
      author: 'Nguyễn Văn F',
      date: '01/12/2024',
      readTime: '7 phút',
      image: '/images/news/seminar-1.jpg',
      featured: false,
      tags: ['Hội thảo', 'Green Ship', 'Nhiên liệu']
    },
    {
      id: 'news-007',
      title: 'Khai trương chi nhánh tại Hải Phòng',
      excerpt: 'Mở rộng mạng lưới dịch vụ ra miền Bắc, phục vụ tốt hơn khách hàng.',
      content: 'Chi tiết khai trương...',
      category: 'Công ty',
      author: 'Trần Văn G',
      date: '28/11/2024',
      readTime: '5 phút',
      image: '/images/news/branch-1.jpg',
      featured: false,
      tags: ['Chi nhánh', 'Hải Phòng', 'Mở rộng']
    },
    {
      id: 'news-008',
      title: 'Sửa chữa khẩn cấp tàu chở dầu trong 48 giờ',
      excerpt: 'Đội ngũ kỹ thuật làm việc xuyên đêm để hoàn thành sửa chữa khẩn cấp cho tàu MT Pacific.',
      content: 'Câu chuyện sửa chữa...',
      category: 'Dự án',
      author: 'Lê Thị H',
      date: '25/11/2024',
      readTime: '6 phút',
      image: '/images/news/emergency-1.jpg',
      featured: false,
      tags: ['Khẩn cấp', 'Tàu chở dầu', '48h']
    },
    {
      id: 'news-009',
      title: 'Đạt doanh thu 500 tỷ đồng trong năm 2024',
      excerpt: 'Kết quả kinh doanh vượt kế hoạch 20%, tăng trưởng mạnh mẽ so với năm trước.',
      content: 'Báo cáo tài chính...',
      category: 'Công ty',
      author: 'Phạm Văn I',
      date: '20/11/2024',
      readTime: '5 phút',
      image: '/images/news/revenue-1.jpg',
      featured: true,
      tags: ['Doanh thu', '2024', 'Tăng trưởng']
    },
    {
      id: 'news-010',
      title: 'Hợp tác với trường Đại học Hàng hải đào tạo sinh viên',
      excerpt: 'Ký kết chương trình thực tập và đào tạo nguồn nhân lực chất lượng cao.',
      content: 'Thông tin hợp tác...',
      category: 'Hợp tác',
      author: 'Hoàng Văn K',
      date: '15/11/2024',
      readTime: '4 phút',
      image: '/images/news/education-1.jpg',
      featured: false,
      tags: ['Đào tạo', 'Đại học', 'Sinh viên']
    },
    {
      id: 'news-011',
      title: 'Giải pháp tiết kiệm 30% chi phí nhiên liệu cho tàu',
      excerpt: 'Ứng dụng công nghệ AI để tối ưu hóa vận hành động cơ, giảm tiêu thụ nhiên liệu.',
      content: 'Chi tiết công nghệ...',
      category: 'Công nghệ',
      author: 'Nguyễn Thị L',
      date: '10/11/2024',
      readTime: '8 phút',
      image: '/images/news/fuel-saving.jpg',
      featured: false,
      tags: ['AI', 'Nhiên liệu', 'Tiết kiệm']
    },
    {
      id: 'news-012',
      title: 'Tham gia Triển lãm Hàng hải Quốc tế 2024',
      excerpt: 'Thuận Phong trưng bày các giải pháp sửa chữa hiện đại tại gian hàng 200m².',
      content: 'Thông tin triển lãm...',
      category: 'Sự kiện',
      author: 'Trần Văn M',
      date: '05/11/2024',
      readTime: '5 phút',
      image: '/images/news/exhibition-1.jpg',
      featured: false,
      tags: ['Triển lãm', 'Quốc tế', '2024']
    },
    {
      id: 'news-013',
      title: 'Hoàn thành 100 dự án sửa chữa trong năm 2024',
      excerpt: 'Cột mốc quan trọng đánh dấu sự phát triển vững mạnh của công ty.',
      content: 'Thống kê dự án...',
      category: 'Dự án',
      author: 'Lê Văn N',
      date: '01/11/2024',
      readTime: '6 phút',
      image: '/images/news/milestone-100.jpg',
      featured: true,
      tags: ['100 dự án', 'Cột mốc', '2024']
    },
    {
      id: 'news-014',
      title: 'Đầu tư hệ thống quản lý dự án ERP',
      excerpt: 'Ứng dụng công nghệ số hóa toàn bộ quy trình quản lý và vận hành.',
      content: 'Chi tiết ERP...',
      category: 'Công nghệ',
      author: 'Phạm Thị O',
      date: '25/10/2024',
      readTime: '5 phút',
      image: '/images/news/erp-system.jpg',
      featured: false,
      tags: ['ERP', 'Số hóa', 'Quản lý']
    },
    {
      id: 'news-015',
      title: 'Chương trình khuyến mãi dịch vụ bảo trì cuối năm',
      excerpt: 'Giảm giá 20% cho gói bảo trì định kỳ, áp dụng từ 01/12 đến 31/12/2024.',
      content: 'Chi tiết khuyến mãi...',
      category: 'Khuyến mãi',
      author: 'Hoàng Văn P',
      date: '20/10/2024',
      readTime: '3 phút',
      image: '/images/news/promotion-1.jpg',
      featured: false,
      tags: ['Khuyến mãi', 'Bảo trì', 'Giảm giá']
    },
    {
      id: 'news-016',
      title: 'An toàn lao động: Không tai nạn trong 365 ngày',
      excerpt: 'Thành tích đáng tự hào về an toàn lao động tại xưởng sửa chữa.',
      content: 'Báo cáo an toàn...',
      category: 'Công ty',
      author: 'Nguyễn Văn Q',
      date: '15/10/2024',
      readTime: '4 phút',
      image: '/images/news/safety-record.jpg',
      featured: false,
      tags: ['An toàn', 'Lao động', 'Thành tích']
    },
    {
      id: 'news-017',
      title: 'Cung cấp phụ tùng chính hãng MAN B&W',
      excerpt: 'Trở thành đối tác phân phối chính thức của MAN Energy Solutions tại Việt Nam.',
      content: 'Thông tin đối tác...',
      category: 'Hợp tác',
      author: 'Trần Thị R',
      date: '10/10/2024',
      readTime: '5 phút',
      image: '/images/news/man-partnership.jpg',
      featured: false,
      tags: ['MAN', 'Phụ tùng', 'Chính hãng']
    },
    {
      id: 'news-018',
      title: 'Đào tạo kỹ năng hàn cho 50 thợ hàn',
      excerpt: 'Chương trình đào tạo nâng cao tay nghề, đạt chứng chỉ quốc tế.',
      content: 'Thông tin đào tạo...',
      category: 'Đào tạo',
      author: 'Lê Văn S',
      date: '05/10/2024',
      readTime: '4 phút',
      image: '/images/news/welding-training.jpg',
      featured: false,
      tags: ['Đào tạo', 'Hàn', 'Chứng chỉ']
    },
    {
      id: 'news-019',
      title: 'Mở rộng xưởng sửa chữa lên 10,000m²',
      excerpt: 'Đầu tư 50 tỷ đồng xây dựng xưởng mới, tăng gấp đôi công suất.',
      content: 'Kế hoạch mở rộng...',
      category: 'Công ty',
      author: 'Phạm Văn T',
      date: '01/10/2024',
      readTime: '6 phút',
      image: '/images/news/expansion.jpg',
      featured: false,
      tags: ['Mở rộng', 'Đầu tư', 'Xưởng']
    },
    {
      id: 'news-020',
      title: 'Giải thưởng "Doanh nghiệp tiêu biểu ngành Hàng hải 2024"',
      excerpt: 'Vinh dự nhận giải thưởng của Bộ Giao thông Vận tải.',
      content: 'Chi tiết giải thưởng...',
      category: 'Giải thưởng',
      author: 'Hoàng Thị U',
      date: '25/09/2024',
      readTime: '5 phút',
      image: '/images/news/award-2024.jpg',
      featured: true,
      tags: ['Giải thưởng', '2024', 'Tiêu biểu']
    }
  ]

  // Categories
  const categories = [
    'all',
    'Dự án',
    'Hợp tác',
    'Công nghệ',
    'Chứng nhận',
    'Tuyển dụng',
    'Sự kiện',
    'Công ty',
    'Khuyến mãi',
    'Đào tạo',
    'Giải thưởng'
  ]

  // Filter news
  const filteredNews = allNews.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || article.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  // Pagination
  const totalPages = Math.ceil(filteredNews.length / articlesPerPage)
  const startIndex = (currentPage - 1) * articlesPerPage
  const endIndex = startIndex + articlesPerPage
  const currentArticles = filteredNews.slice(startIndex, endIndex)

  // Featured news (top 3)
  const featuredNews = allNews.filter(article => article.featured).slice(0, 3)

  const handleFilterChange = () => {
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HamburgerMenu />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-navy via-navy-dark to-navy py-20 mt-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-cyan/20 px-4 py-2 rounded-full mb-6">
              <Newspaper className="w-5 h-5 text-cyan" />
              <span className="text-cyan font-semibold">Tin tức & Sự kiện</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Tin tức Thuận Phong
            </h1>
            <p className="text-xl text-gray-200">
              Cập nhật các tin tức mới nhất về dự án, công nghệ và hoạt động của công ty
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-6 h-6 text-cyan" />
            <h2 className="text-2xl font-bold text-navy">Tin nổi bật</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {featuredNews.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg overflow-hidden border-2 border-cyan/30 hover:border-cyan transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-cyan to-cyan-dark"></div>
                <div className="p-6">
                  <span className="px-3 py-1 bg-cyan text-white text-xs font-bold rounded-full">
                    {article.category}
                  </span>
                  <h3 className="font-bold text-navy mt-3 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    <span>{article.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="py-8 bg-gray-100 sticky top-16 z-30 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm tin tức..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  handleFilterChange()
                }}
                className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setCategoryFilter(category)
                    handleFilterChange()
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    categoryFilter === category
                      ? 'bg-cyan text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border'
                  }`}
                >
                  {category === 'all' ? 'Tất cả' : category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Page Info */}
          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Hiển thị <span className="font-semibold">{startIndex + 1}</span> - <span className="font-semibold">{Math.min(endIndex, filteredNews.length)}</span> trong tổng số <span className="font-semibold">{filteredNews.length}</span> tin tức
            </p>
          </div>

          {currentArticles.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Không tìm thấy tin tức nào</p>
              <p className="text-gray-400 text-sm mt-2">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden group"
                >
                  {/* Image */}
                  <div className="h-48 bg-gradient-to-br from-navy to-navy-dark overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-cyan/20 to-navy-dark/20 group-hover:scale-110 transition-transform duration-500"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Category Badge */}
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-3">
                      {article.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-navy mb-3 line-clamp-2 group-hover:text-cyan transition-colors">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Author */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-cyan to-cyan-dark rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {article.author.charAt(0)}
                        </div>
                        <span className="text-sm text-gray-700">{article.author}</span>
                      </div>
                      <Link
                        href={`/news/${article.id}`}
                        className="flex items-center gap-1 text-cyan hover:text-cyan-dark font-medium text-sm group/link"
                      >
                        Đọc thêm
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {/* Previous Button */}
              <button
                onClick={() => {
                  setCurrentPage(prev => Math.max(prev - 1, 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                disabled={currentPage === 1}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Trước</span>
              </button>

              {/* Page Numbers */}
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  // Smart pagination: show first, last, current, and adjacent pages
                  const showPage = 
                    page === 1 || 
                    page === totalPages || 
                    (page >= currentPage - 1 && page <= currentPage + 1)

                  if (!showPage) {
                    if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="px-3 py-2">...</span>
                    }
                    return null
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => {
                        setCurrentPage(page)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      className={`px-4 py-2 rounded-lg transition-all ${
                        currentPage === page
                          ? 'bg-cyan text-white font-bold shadow-md'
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
                onClick={() => {
                  setCurrentPage(prev => Math.min(prev + 1, totalPages))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <span className="hidden sm:inline">Tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}