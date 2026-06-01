import { Link } from 'next/link';

export default function AdminAnalytics() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Platform Analytics
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Monitor key metrics and platform performance
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Daily Active Users
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                1,245
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Transaction Volume (24h)
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                $124,500
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m2 0a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Referral Conversion Rate
              </h3>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                68%
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                System Uptime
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

      {/* Charts Section */}
      <div className="grid gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            User Growth (Last 30 Days)
          </h3>
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg">
            {/* Chart would go here (using a charting library like Chart.js or Recharts) */}
            <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
              Chart Placeholder
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Transaction Types Distribution
          </h3>
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg">
            {/* Chart would go here */}
            <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
              Chart Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}