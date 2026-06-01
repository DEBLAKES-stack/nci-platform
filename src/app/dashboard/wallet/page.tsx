import WalletBalance from '@/components/dashboard/WalletBalance';
import ReferralStats from '@/components/dashboard/ReferralStats';
import TransactionHistory from '@/components/dashboard/TransactionHistory';

export default function WalletPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Wallet
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Manage your funds and transactions
        </p>
      </div>

      <div className="grid gap-6 mb-6">
        <WalletBalance />
        <ReferralStats />
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Transaction History
        </h2>
        <div className="space-x-4">
          <a
            href="/dashboard/withdraw"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Withdraw Funds
          </a>
          <a
            href="/dashboard/deposit"
            className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50"
          >
            Deposit Funds
          </a>
        </div>
      </div>

      <TransactionHistory />
    </div>
  );
}