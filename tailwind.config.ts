import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './src/**/*.{ts,tsx,mdx}',
    './content/**/*.mdx',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#1D9E75',
          light:   '#25C493',
          dark:    '#157A5A',
          muted:   '#E6F7F2',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle:  '#F7F7F5',
          muted:   '#EFEFED',
          overlay: '#E9E9E6',
        },
        ink: {
          DEFAULT:   '#1A1A1A',
          secondary: '#4D4D4D',
          tertiary:  '#999999',
          disabled:  '#CCCCCC',
        },
        domain: {
          risk:     '#E05252',
          asset:    '#E09A52',
          arch:     '#7B61FF',
          network:  '#2563EB',
          iam:      '#DB2777',
          testing:  '#059669',
          ops:      '#D97706',
          software: '#0891B2',
        },
      },
      fontFamily: {
        sans: [
          'ui-sans-serif', '-apple-system', 'BlinkMacSystemFont',
          '"Segoe UI"', '"Hiragino Sans"', '"Hiragino Kaku Gothic ProN"',
          '"Noto Sans JP"', 'Meiryo', 'sans-serif',
        ],
        mono: [
          'ui-monospace', '"JetBrains Mono"', '"Fira Code"',
          'Menlo', 'monospace',
        ],
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        cipher: {
          css: {
            '--tw-prose-body':          theme('colors.ink.DEFAULT'),
            '--tw-prose-headings':      theme('colors.ink.DEFAULT'),
            '--tw-prose-links':         theme('colors.accent.DEFAULT'),
            '--tw-prose-code':          theme('colors.accent.dark'),
            '--tw-prose-pre-bg':        '#0D1117',
            '--tw-prose-hr':            theme('colors.surface.overlay'),
            '--tw-prose-quote-borders': theme('colors.accent.DEFAULT'),
          },
        },
      }),
      maxWidth: {
        article: '72ch',
      },
    },
  },
  plugins: [typography],
}

export default config
