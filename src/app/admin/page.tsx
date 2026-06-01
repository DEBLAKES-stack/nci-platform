import { Link } from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Overview of platform activity
        </p>
      </div>

      <div className="grid gap-6 mb-6">
        {/* User Count */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Users
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                1,245
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112-3v1zm0 0h6.364c1.113 0 2.19-.402 2.857-1.057A11.925 11.925 0 0021 12v-1a3 3 0 00-.656-1.842A11.944 11.944 0 0016.5 7h-.754c-1.019-.47-2.228-.28-2.821.43A11.95 11.95 0 009.5 9h-.256A11.91 11.91 0 003 11.75v1a3 3 0 00.656 1.842A11.944 11.944 0 009.5 12h.256c1.019.47 2.228.28 2.821-.43A11.95 11.95 0 0016.5 9h.754c-.546.222-1.074.52-1.464.93A11.964 11.964 0 0016.5 12z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Total Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Transactions
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                8,932
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m2 0a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pending Withdrawals */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Pending Withdrawals
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                12
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.623 5.176-1.332 9-6.032 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Platform Uptime */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Platform Uptime
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                99.9%
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/admin/users"
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Manage Users
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  View and manage user accounts
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/admin/analytics"
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  View Analytics
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Monitor platform metrics
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/admin/withdrawals"
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Approve Withdrawals
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Review withdrawal requests
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m2 0a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </div>
            </div>
          </Link>

          <Link
            href="/admin/referrals"
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Track Referrals
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Monitor referral activity
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}