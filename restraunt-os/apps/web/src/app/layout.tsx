import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NaanStop - Restaurant Management System',
  description: 'Complete restaurant ordering and management solution',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  )
}
