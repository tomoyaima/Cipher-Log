import { FileText, LayoutGrid, Tag } from 'lucide-react'

interface StatsBarProps {
  articleCount: number
  domainCount: number
  tagCount: number
}

export function StatsBar({ articleCount, domainCount, tagCount }: StatsBarProps) {
  return (
    <div className="inline-flex gap-6 rounded-xl border border-surface-overlay bg-surface-subtle px-6 py-4">
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-accent" />
        <div>
          <p className="text-lg font-bold text-ink leading-none">{articleCount}</p>
          <p className="text-xs text-ink-tertiary mt-0.5">記事</p>
        </div>
      </div>
      <div className="w-px bg-surface-overlay" />
      <div className="flex items-center gap-2">
        <LayoutGrid className="h-4 w-4 text-accent" />
        <div>
          <p className="text-lg font-bold text-ink leading-none">{domainCount}</p>
          <p className="text-xs text-ink-tertiary mt-0.5">ドメイン</p>
        </div>
      </div>
      <div className="w-px bg-surface-overlay" />
      <div className="flex items-center gap-2">
        <Tag className="h-4 w-4 text-accent" />
        <div>
          <p className="text-lg font-bold text-ink leading-none">{tagCount}</p>
          <p className="text-xs text-ink-tertiary mt-0.5">タグ</p>
        </div>
      </div>
    </div>
  )
}
