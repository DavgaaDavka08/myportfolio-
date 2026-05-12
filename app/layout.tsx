import type { Metadata } from 'next'
import { Space_Grotesk, Geist_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Iderbat Dagvadorj — Creative Full Stack Developer',
  description:
    'Detail-oriented and highly motivated Full Stack Developer with experience building scalable modern web applications using cutting-edge technologies.',
  keywords: [
    'Full Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'Iderbat Dagvadorj',
  ],
  authors: [{ name: 'Iderbat Dagvadorj' }],
  openGraph: {
    title: 'Iderbat Dagvadorj — Creative Full Stack Developer',
    description:
      'Building scalable, modern web applications with cutting-edge technologies.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${spaceGrotesk.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
