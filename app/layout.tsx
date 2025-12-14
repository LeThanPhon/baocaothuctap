import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/contexts/ToastContext'
import ConditionalLayout from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: 'Thuận Phong - Dịch vụ Sửa chữa Tàu biển Chuyên nghiệp',
  description: 'Chuyên cung cấp dịch vụ sửa chữa, bảo dưỡng tàu biển với đội ngũ kỹ sư chuyên nghiệp và trang thiết bị hiện đại. Chứng nhận quốc tế ABS, DNV, VR.',
  keywords: 'sửa chữa tàu biển, bảo dưỡng tàu, dock tàu, shipyard, marine repair',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
  <body>
    <AuthProvider>
      <ToastProvider>
        <ConditionalLayout>
          {children}
        </ConditionalLayout>
      </ToastProvider>
    </AuthProvider>
  </body>
</html>
  )
}
