import { Shield } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-surface-overlay bg-surface-subtle">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2 text-ink-secondary">
            <Shield className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">CipherLog</span>
          </div>
          <p className="text-xs text-ink-tertiary">
            &copy; {new Date().getFullYear()} CipherLog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
