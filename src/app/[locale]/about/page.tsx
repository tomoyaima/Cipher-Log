import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { SidebarLayout } from '@/components/layout/SidebarLayout'
import { Shield, BookOpen, Award } from 'lucide-react'

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })
  return { title: t('profile') }
}

const certifications = [
  { nameJa: 'Associate of ISC2',                                  nameEn: 'Associate of ISC2',                                  org: 'ISC2',      issued: '2026年4月', expires: '2027年4月' },
  { nameJa: 'マイクロソフト認定: Azure 開発者アソシエイト',          nameEn: 'Microsoft Certified: Azure Developer Associate',      org: 'Microsoft', issued: '2025年7月', expires: '2026年7月' },
  { nameJa: '情報処理安全確保支援士',                               nameEn: 'Registered Information Security Specialist',          org: 'IPA',       issued: '2024年12月', expires: null },
  { nameJa: 'AWS Certified Developer – Associate',                 nameEn: 'AWS Certified Developer – Associate',                 org: 'AWS',       issued: '2024年8月', expires: '2027年8月' },
  { nameJa: 'AWS Certified Solutions Architect – Associate',       nameEn: 'AWS Certified Solutions Architect – Associate',       org: 'AWS',       issued: '2023年12月', expires: '2026年12月' },
  { nameJa: 'Microsoft Certified: Azure Solutions Architect Expert', nameEn: 'Microsoft Certified: Azure Solutions Architect Expert', org: 'Microsoft', issued: '2023年8月', expires: '2025年8月' },
  { nameJa: 'Microsoft Certified: Azure Administrator Associate',  nameEn: 'Microsoft Certified: Azure Administrator Associate',  org: 'Microsoft', issued: '2023年6月', expires: '2025年6月' },
  { nameJa: 'Microsoft Certified: Azure Fundamentals',            nameEn: 'Microsoft Certified: Azure Fundamentals',            org: 'Microsoft', issued: '2023年6月', expires: '2025年6月' },
  { nameJa: '応用情報技術者試験',                                   nameEn: 'Applied Information Technology Engineer',            org: 'IPA',       issued: '2023年1月', expires: null },
  { nameJa: 'AWS Certified Cloud Practitioner',                   nameEn: 'AWS Certified Cloud Practitioner',                   org: 'AWS',       issued: '2022年12月', expires: '2026年12月' },
  { nameJa: 'TOEIC 公開テスト 665点',                              nameEn: 'TOEIC 665',                                          org: 'ETS',       issued: '2019年4月', expires: null },
  { nameJa: '基本情報技術者',                                       nameEn: 'Fundamental Information Technology Engineer',        org: 'IPA',       issued: '2018年11月', expires: null },
]

const publications = [
  {
    title: 'A New Algorithm for Displaying Images With High Resolution Using a Directional Volumetric Display With Threads and a Projector',
    venue: 'IEEE Access',
    date: '2022年2月',
  },
  {
    title: 'Development of A Directional Volumetric Display for High Resolution Using Water Drops',
    venue: 'The 27th International Display Workshops (IDW\'20)',
    date: '2020年12月',
  },
  {
    title: 'Development of a multilingual digital signage system using a directional volumetric display and language identification',
    venue: 'OSA Continuum',
    date: '2020年11月',
  },
  {
    title: '水滴を用いた指向性ボリュームディスプレイの開発',
    venue: 'FIT2020 第19回情報科学技術フォーラム',
    date: '2020年9月',
  },
]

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
