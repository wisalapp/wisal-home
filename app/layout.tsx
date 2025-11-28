import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Wisal - Your Healthcare, Always Connected',
    template: '%s | Wisal',
  },
  description: 'Wisal is a WhatsApp AI receptionist for clinics in Oman. Automate patient communication, reduce no-shows by 40%, and recover lost revenue.',
  keywords: ['clinic management', 'WhatsApp AI', 'patient communication', 'appointment booking', 'Oman healthcare'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://wisal.ai',
    siteName: 'Wisal',
    title: 'Wisal - Your Healthcare, Always Connected',
    description: 'WhatsApp AI receptionist for clinics in Oman',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Wisal - Healthcare AI Receptionist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wisal - Your Healthcare, Always Connected',
    description: 'WhatsApp AI receptionist for clinics in Oman',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Wisal',
              url: 'https://wisal.ai',
              logo: 'https://wisal.ai/images/logo.png',
              description: 'WhatsApp AI receptionist for clinics in Oman',
              sameAs: [
                'https://linkedin.com/company/wisal',
                'https://twitter.com/wisal',
                'https://instagram.com/wisal',
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
