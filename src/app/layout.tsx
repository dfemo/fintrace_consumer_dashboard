import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import { AppShell } from '@/components/AppShell'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })

export const metadata: Metadata = {
  title: 'FinTrace Dashboard',
  description: 'Financial and risk intelligence for UK online sellers',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
