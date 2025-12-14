# 🚢 Marine Shipyard - Website Sửa Chữa Tàu Biển

Website chuyên nghiệp cho dịch vụ sửa chữa, bảo dưỡng tàu biển với giao diện hiện đại, animation mượt mà và UX tối ưu.

## ✨ Tính Năng

### 🎨 Giao Diện & Design
- **Hiện đại & Chuyên nghiệp**: Phong cách công nghiệp mạnh mẽ phù hợp với ngành hàng hải
- **Responsive 100%**: Hoạt động hoàn hảo trên mobile, tablet, desktop
- **Animation Mượt**: Framer Motion cho hiệu ứng chuyển cảnh mượt mà
- **UI/UX Chuẩn**: Trải nghiệm người dùng được tối ưu hóa

### 📄 Trang & Module

#### 1. **Trang Chủ** (`/`)
- Hero section với parallax effect
- Thống kê nổi bật (Stats)
- Giới thiệu công ty
- Dịch vụ chính
- Năng lực & Thiết bị
- Dự án nổi bật
- Đối tác & Chứng nhận
- CTA section

#### 2. **Giới Thiệu** (`/about`)
- Lịch sử hình thành
- Timeline phát triển
- Giá trị cốt lõi
- Đội ngũ chuyên môn
- Chứng nhận quốc tế

#### 3. **Dịch Vụ** (`/services`)
- 6 dịch vụ chính:
  - Sửa chữa thân tàu
  - Sửa chữa máy chính & phụ
  - Hệ thống điện - Điều khiển
  - Sơn & Làm sạch đáy tàu
  - Tàu vào Dock & Lên triền
  - Cứu hộ - Cứu nạn
- Chi tiết từng dịch vụ
- Quy trình thực hiện

#### 4. **Dự Án** (`/projects`)
- Gallery dự án với filter
- Chi tiết dự án đã hoàn thành
- Kết quả đạt được
- Khách hàng & đối tác

#### 5. **Tin Tức** (`/news`)
- Blog tin tức
- Tin nổi bật
- Phân loại theo chủ đề
- Newsletter đăng ký

#### 6. **Liên Hệ** (`/contact`)
- Form liên hệ
- Thông tin văn phòng
- Bản đồ
- Hotline khẩn cấp 24/7

#### 7. **Yêu Cầu Báo Giá** (`/quote`)
- Form chi tiết
- Upload tài liệu
- Thông tin tàu
- Yêu cầu dịch vụ

### 🎨 Color Palette

```css
/* Primary Colors */
--navy: #003a63          /* Xanh biển đậm - Chính */
--cyan: #1cb5e0          /* Xanh cyan - Accent */
--technical: #f5b400     /* Vàng kỹ thuật */
--steel: #5f6973         /* Xám thép */
```

### 🛠️ Công Nghệ Sử Dụng

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Font**: Montserrat (Heading) + Inter (Body)

## 🚀 Cài Đặt & Chạy

### Yêu Cầu
- Node.js 18+ 
- npm hoặc yarn

### Cài Đặt Dependencies

```bash
npm install
# hoặc
yarn install
```

### Chạy Development Server

```bash
npm run dev
# hoặc
yarn dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem website.

### Build Production

```bash
npm run build
npm start
# hoặc
yarn build
yarn start
```

## 📁 Cấu Trúc Thư Mục

```
ship-repair-website/
├── app/
│   ├── about/              # Trang Giới thiệu
│   ├── services/           # Trang Dịch vụ
│   ├── projects/           # Trang Dự án
│   ├── news/              # Trang Tin tức
│   ├── contact/           # Trang Liên hệ
│   ├── quote/             # Trang Yêu cầu báo giá
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Trang chủ
│   └── globals.css        # Global styles
├── components/
│   ├── home/              # Components trang chủ
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── CapabilitiesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── PartnersSection.tsx
│   │   └── CTASection.tsx
│   ├── Header.tsx         # Header component
│   └── Footer.tsx         # Footer component
├── public/
│   └── images/            # Hình ảnh
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## 🎯 Tính Năng Nổi Bật

### 1. **Animations & Effects**
- Parallax scrolling
- Fade-in on scroll
- Card hover effects với shadow và lift
- Smooth page transitions
- Loading animations
- Ripple button effects

### 2. **UX Optimization**
- Sticky header với scroll detection
- Mobile-friendly navigation
- Smooth scrolling
- Form validation
- Loading states
- Success feedback

### 3. **Performance**
- Lazy loading images
- Optimized animations
- Code splitting
- SSR với Next.js
- Optimized CSS

### 4. **SEO Ready**
- Semantic HTML
- Meta tags
- Open Graph tags
- Structured data
- Sitemap ready

## 🎨 Customization

### Thay Đổi Màu Sắc

Chỉnh sửa trong `tailwind.config.js`:

```javascript
colors: {
  navy: {
    DEFAULT: '#003a63',
    dark: '#002542',
    light: '#005a8c',
  },
  cyan: {
    DEFAULT: '#1cb5e0',
    // ...
  },
  // ...
}
```

### Thay Đổi Font

Chỉnh sửa trong `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
```

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

## 🔧 Tối Ưu

### Core Web Vitals
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

### Best Practices
- Semantic HTML5
- Accessibility (ARIA labels)
- Image optimization
- Lazy loading
- Minified CSS/JS

## 📞 Liên Hệ & Hỗ Trợ

- **Email**: info@marineshipyard.com
- **Phone**: +84 123 456 789
- **Website**: www.marineshipyard.com

## 📄 License

© 2024 Marine Shipyard. All rights reserved.

---

**Developed with ❤️ for the maritime industry**
