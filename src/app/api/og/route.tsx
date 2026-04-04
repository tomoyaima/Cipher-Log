import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const title = searchParams.get('title') ?? 'CipherLog'
  const description = searchParams.get('description') ?? 'Security Knowledge for the Modern Defender'
  const domain = searchParams.get('domain') ?? ''

  const domainLabel = domain
    ? domain
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : null

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f8f9fa',
          padding: '60px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              background: '#1D9E75',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
          <span style={{ fontSize: '24px', fontWeight: 700, color: '#1D9E75' }}>CipherLog</span>
          {domainLabel && (
            <span
              style={{
                marginLeft: '12px',
                background: '#e6f7f1',
                color: '#1D9E75',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '16px',
                fontWeight: 600,
              }}
            >
              {domainLabel}
            </span>
          )}
        </div>

        {/* Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: title.length > 40 ? '40px' : '52px',
              fontWeight: 800,
              color: '#1a1a2e',
              lineHeight: 1.2,
              maxWidth: '1000px',
            }}
          >
            {title}
          </div>
          {description && (
            <div
              style={{
                fontSize: '24px',
                color: '#555',
                lineHeight: 1.5,
                maxWidth: '900px',
              }}
            >
              {description.length > 100 ? description.slice(0, 100) + '…' : description}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '18px', color: '#888' }}>cipher-log.vercel.app</span>
          <span
            style={{
              background: '#1D9E75',
              color: '#fff',
              padding: '8px 20px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            Read Article →
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
