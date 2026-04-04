import { Shield } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-muted">
        <Shield className="h-10 w-10 text-accent" />
      </div>

      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">404</p>
      <h1 className="mb-3 text-3xl font-bold text-ink">ページが見つかりません</h1>
      <p className="mb-8 max-w-sm text-ink-secondary">
        お探しのページは存在しないか、移動した可能性があります。
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        ← ホームに戻る
      </Link>
    </div>
  )
}
