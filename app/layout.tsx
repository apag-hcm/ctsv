import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'

export const metadata: Metadata = {
  metadataBase: new URL('https://ctsv.vercel.app'),
  title: 'Cổng Đăng Ký Thông tin Tân Sinh viên - APAG.HCM',
  description: 'Hệ thống đăng ký xét duyệt thông tin tân sinh viên trực tuyến APAG.HCM',
  icons: {
    icon: 'https://lh3.googleusercontent.com/d/19K2gGXmuRqSmKQLJXV1F5FfpQMx_Grwb',
  },
  openGraph: {
    title: 'Cổng Đăng Ký Thông tin Tân Sinh viên - APAG.HCM',
    description: 'Hệ thống đăng ký xét duyệt thông tin tân sinh viên trực tuyến APAG.HCM',
    images: ['https://lh3.googleusercontent.com/d/19K2gGXmuRqSmKQLJXV1F5FfpQMx_Grwb'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="font-sans bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased transition-colors">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
