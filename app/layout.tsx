import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Confirmation Letter Generator',
  description: 'Generate confirmation letters from Excel data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
