export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-surface">
      {/* Admin Sidebar */}
      <aside className="w-64 shrink-0 bg-brand-navy">
        {/* Sidebar component will be added by the team */}
      </aside>

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Admin Navbar will be added by the team */}

        <main className="flex-1 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}