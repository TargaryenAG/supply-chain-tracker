import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Supply Chain Tracker | Command Center',
  description:
    'Real-time supply chain monitoring dashboard with KPI tracking, alerts, and performance metrics.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        style={{
          backgroundColor: '#0f172a',
          color: '#f1f5f9',
          minHeight: '100vh',
        }}
      >
        {children}
      </body>
    </html>
  )
}
