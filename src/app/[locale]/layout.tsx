import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import NextTopLoader from 'nextjs-toploader'
import { routing } from '@/i18n/routing'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import '../globals.css'

const SITE_URL = 'https://cipher-log.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | CipherLog',
    default: 'CipherLog — Security Knowledge for the Modern Defender',
  },
  description: 'In-depth security articles covering CISSP domains, AWS, and Azure security.',
  openGraph: {
    siteName: 'CipherLog',
    type: 'website',
    url: SITE_URL,
    title: 'CipherLog — Security Knowledge for the Modern Defender',
    description: 'In-depth security articles covering CISSP domains, AWS, and Azure security.',
    images: [{ url: '/api/og?title=CipherLog&description=Security+Knowledge+for+the+Modern+Defender', width: 1200, height: 630, alt: 'CipherLog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CipherLog — Security Knowledge for the Modern Defender',
    description: 'In-depth security articles covering CISSP domains, AWS, and Azure security.',
    images: ['/api/og?title=CipherLog&description=Security+Knowledge+for+the+Modern+Defender'],
  },
}

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'en' | 'ja')) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <NextTopLoader color="#1D9E75" showSpinner={false} />
          <div className="flex min-h-screen flex-col">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
