import { Link } from 'next/link';

export default function ReferralStats() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Referral Statistics
        </h3>
        <Link
          href="/dashboard/referrals"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
        >
          View All
        </Link>
      </div>
      <div className="grid gap-4">
        {/* Successful Referrals */}
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Successful Referrals
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              24
            </p>
          </div>
        </div>
        {/* Pending Referrals */}
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 text-indigo-600 rounded-flex items-center justify-center dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Pending Referrals
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              8
            </p>
          </div>
        </div>
        {/* Referral Earnings */}
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Referral Earnings
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              $480.00
            </p>
          </div>
        </div>
        {/* Referral Link */}
        <div className="pt-4">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Your Referral Link
          </p>
          <div className="flex items-center">
            <input
              type="text"
              value="https://nci-platform.com/ref/ABC123"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              readOnly
            />
            <button
              className="ml-2 px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus-ring-offset-2 focus:ring-indigo-500"
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}