import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/layout/SidebarLayout'
import { Shield, BookOpen, Award } from 'lucide-react'
import certifications from '@/data/certifications.json'
import publications from '@/data/publications.json'

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })
  return { title: t('profile') }
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params
  return (
    <SidebarLayout>
      <AboutContent locale={locale} />
    </SidebarLayout>
  )
}

function AboutContent({ locale }: { locale: string }) {
  const t = useTranslations('about')

  return (
    <div className="max-w-2xl space-y-12">
      {/* Profile */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <Shield className="h-5 w-5 text-accent" />
          <h1 className="text-2xl font-bold text-ink">{t('profile')}</h1>
        </div>
        <div className="rounded-xl border border-surface-overlay p-6">
          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-muted text-2xl font-bold text-accent">
              CL
            </div>
            <div>
              <h2 className="font-semibold text-ink">CipherLog Author</h2>
              <p className="text-sm text-ink-secondary">{t('headline')}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary">{t('bio')}</p>
        </div>
      </section>

      {/* Certifications */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <Award className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-bold text-ink">{t('certifications')}</h2>
        </div>
        <div className="space-y-3">
          {certifications.map((cert) => (
            <div
              key={cert.nameEn}
              className="flex items-center justify-between rounded-xl border border-surface-overlay px-5 py-4"
            >
              <div>
                <span className="font-semibold text-ink">{locale === 'en' ? cert.nameEn : cert.nameJa}</span>
                <span className="ml-2 text-sm text-ink-secondary">{cert.org}</span>
              </div>
              <div className="text-right text-xs text-ink-tertiary">
                <div>{cert.issued}</div>
                {cert.expires && <div>〜 {cert.expires}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-bold text-ink">{t('publications')}</h2>
        </div>
        <div className="space-y-3">
          {publications.map((pub) => (
            <div
              key={pub.title}
              className="rounded-xl border border-surface-overlay px-5 py-4"
            >
              <h3 className="mb-1 font-medium text-ink">{pub.title}</h3>
              <p className="text-sm text-ink-secondary">{pub.venue} · {pub.date}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
