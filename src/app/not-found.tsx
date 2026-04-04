import { Shield, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <html lang="ja">
      <body>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '2rem',
            textAlign: 'center',
            fontFamily: 'system-ui, sans-serif',
            backgroundColor: '#ffffff',
            color: '#1a1a1a',
          }}
        >
          <div
            style={{
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '5rem',
              height: '5rem',
              borderRadius: '9999px',
              backgroundColor: '#e6f7f2',
            }}
          >
            <Shield style={{ width: '2.5rem', height: '2.5rem', color: '#1D9E75' }} />
          </div>

          <p style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.1em', color: '#1D9E75', marginBottom: '0.5rem' }}>
            404
          </p>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            ページが見つかりません
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '2rem', maxWidth: '24rem' }}>
            お探しのページは存在しないか、移動した可能性があります。
          </p>

          <Link
            href="/ja"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#1D9E75',
              color: '#ffffff',
              padding: '0.625rem 1.25rem',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            ← ホームに戻る
          </Link>
        </div>
      </body>
    </html>
  )
}
