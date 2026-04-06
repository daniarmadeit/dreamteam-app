export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-neutral-100">
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-neutral-300 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-neutral-900">管理面板</h1>
          <nav className="flex gap-4">
            <a href="/admin/listings" className="text-sm font-medium text-neutral-700 hover:text-primary-400">
              房源管理
            </a>
            <a href="/admin/services" className="text-sm font-medium text-neutral-700 hover:text-primary-400">
              服务管理
            </a>
          </nav>
        </div>
      </header>
      <main className="pt-16">
        {children}
      </main>
    </div>
  )
}
