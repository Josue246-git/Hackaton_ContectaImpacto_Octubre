import './globals.css'
import { Inter } from 'next/font/google'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Hackathon ConectaImpacto',
  description: 'Proyecto desarrollado para el hackathon ConectaImpacto',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <main className="min-h-screen bg-gray-50">
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  )
}