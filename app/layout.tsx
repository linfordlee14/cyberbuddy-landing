import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CyberBuddy - Your Personal Cybersecurity Mentor',
  description: 'Build, track, and maintain your Personal Security Plan with daily guidance, gamified learning, and real-time breach alerts.',
  keywords: 'cybersecurity, personal security, password manager, breach monitoring, security education',
  authors: [{ name: 'Linford Musiyambodza', url: 'https://linford-musiyambodza.vercel.app' }],
  openGraph: {
    title: 'CyberBuddy - Your Personal Cybersecurity Mentor',
    description: 'Your personal cybersecurity mentor in your pocket',
    siteName: 'CyberBuddy',
    locale: 'en_ZA',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
