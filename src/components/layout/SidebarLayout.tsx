import { Sidebar } from './Sidebar'

interface SidebarLayoutProps {
  children: React.ReactNode
}

export function SidebarLayout({ children }: SidebarLayoutProps) {
  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 sm:px-6">
      <main className="min-w-0 flex-1">{children}</main>
      <div className="hidden lg:block">
        <Sidebar />
      </div>
    </div>
  )
}
