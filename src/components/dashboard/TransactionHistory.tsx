export default function TransactionHistory() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Transaction History
          </h3>
          <a
            href="/dashboard/transactions"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            View All
          </a>
        </div>
        <div className="space-y-4">
          {/* Transaction Item 1 */}
          <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m2 0a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </div>
            <div className="flex-1 ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Research Grant Disbursement
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                May 20, 2026 • REF-2026-0892
              </p>
            </div>
            <div className="text-right text-sm font-medium text-green-600 dark:text-green-400">
              +$2,500.00
            </div>
          </div>

          {/* Transaction Item 2 */}
          <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
              </svg>
            </div>
            <div className="flex-1 ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Patient Referral Payment
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                May 18, 2026 • REF-2026-0875
              </p>
            </div>
            <div className="text-right text-sm font-medium text-green-600 dark:text-green-400">
              +$150.00
            </div>
          </div>

          {/* Transaction Item 3 */}
          <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center dark:bg-indigo-900 dark:text-indigo-200">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9v2a2 2 0 002 2h2" />
              </svg>
            </div>
            <div className="flex-1 ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Subscription Fee
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                May 15, 2026 • SUB-2026-0451
              </p>
            </div>
            <div className="text-right text-sm font-medium text-red-600 dark:text-red-400">
              -$99.00
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}