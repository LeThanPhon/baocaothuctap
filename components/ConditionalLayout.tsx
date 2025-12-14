'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const hiddenPaths = ['/user', '/admin', '/login', '/register']
  const shouldHideHeaderFooter = hiddenPaths.some(path => pathname.startsWith(path))

  return (
    <>
      {!shouldHideHeaderFooter && <Header />}
      {children}
      {!shouldHideHeaderFooter && <Footer />}
    </>
  )
}