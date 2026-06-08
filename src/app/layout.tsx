import type { Metadata } from 'next'
import './globals.css'
import NextAuthSessionProvider from '@/lib/session-provider'

export const metadata: Metadata = {
  title: 'JISA Sidemen',
  description: 'Breakfast Order System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>
        <NextAuthSessionProvider>
          {children}
        </NextAuthSessionProvider>
      </body>
    </html>
  )
}