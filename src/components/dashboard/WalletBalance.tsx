import { Link } from 'next/link';

export default function WalletBalance() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Total Balance */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Total Balance
            </h3>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              $12,450.00
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Available Balance */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Available Balance
            </h3>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              $10,200.00
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" data-svg-origin="12 12" d="M3.236 12l9.064-6.928a2 2 0 013.072 0l9.064 6.928" />
            </svg>
          </div>
        </div>
      </div>

      {/* Pending Transactions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Pending Transactions
            </h3>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              3
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.623 5.176-1.332 9-6.032 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Recent Activity
            </h3>
            <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
              Last updated 2h ago
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center bg-indigo-100 text-indigo-600 rounded-full dark:bg-indigo-900 dark:text-indigo-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Withdraw Button */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-center">
        <Link
          href="/dashboard/withdraw"
          className="w-full flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Withdraw Funds
        </Link>
      </div>

      {/* Deposit Button */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-center">
        <Link
          href="/dashboard/deposit"
          className="w-full flex items-center justify-center px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50"
        >
          Deposit Funds
        </Link>
      </div>
    </div>
  );
}