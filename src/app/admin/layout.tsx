import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r border-gray-200 dark:border-gray-700 md:flex flex-col">
        <div className="flex-shrink-0 flex items-center px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <span className="text-xl font-bold text-indigo-600">NCI Admin</span>
        </div>
        <nav className="flex-1 flex-col overflow-y-auto space-y-1 px-2 pt-4 pb-8">
          <Link href="/admin" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Dashboard
          </Link>
          <Link href="/admin/users" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            User Management
          </Link>
          <Link href="/admin/analytics" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Analytics
          </Link>
          <Link href="/admin/withdrawals" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Withdrawal Approval
          </Link>
          <Link href="/admin/deposits" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Deposit Management
          </Link>
          <Link href="/admin/referrals" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Referral Tracking
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 md:hidden">
          <button className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <img
              className="h-8 w-8 rounded-full"
              src="/placeholder-admin.jpg"
              alt="Admin avatar"
            />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}