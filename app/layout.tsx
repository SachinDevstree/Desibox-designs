import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/components/cart-provider'
import { ChatHistoryProvider } from '@/components/chat-history-provider'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: 'Desibox - AI-Powered Food & Grocery Delivery',
  description: 'Order food and groceries with AI-powered meal planning, voice ordering, and photo-to-recipe features. Instant delivery from your favorite restaurants and stores.',
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#E31837',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_spaceGrotesk.variable} font-sans antialiased`}>
        <CartProvider>
          <ChatHistoryProvider>
            {children}
          </ChatHistoryProvider>
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
