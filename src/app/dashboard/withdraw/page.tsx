'use client';

import { useState } from 'react';

export default function WithdrawPage() {
  const [amount, setAmount] = useState('');
  const [withdrawalMethod, setWithdrawalMethod] = useState('bank');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/transactions/withdraw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify({
          amount,
          withdrawalMethod
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Withdrawal failed');
      }

      setMessage(data.message || 'Withdrawal successful!');
      // Optionally, clear the form
      setAmount('');
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Withdraw Funds
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Transfer funds from your NCI wallet to your bank account
        </p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-800 rounded-md dark:bg-red-900 dark:text-red-200">
          {error}
        </div>
      )}

      {message && (
        <div className="mb-4 p-4 bg-green-50 text-green-800 rounded-md dark:bg-green-900 dark:text-green-200">
          {message}
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Amount ($)
            </label>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="withdrawalMethod" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Withdrawal Method
            </label>
            <select
              id="withdrawalMethod"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              value={withdrawalMethod}
              onChange={(e) => setWithdrawalMethod(e.target.value)}
            >
              <option value="bank">Bank Transfer</option>
              <option value="paypal">PayPal</option>
              <option value="check">Paper Check</option>
            </select>
          </div>

          <div className="flex items-center">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              required
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-gray-900 dark:text-white">
              I agree to the
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                Terms of Service
              </a>
            </label>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Submit Withdrawal'}
            </button>
          </div>
        </form>
      </div>

      {/* Instructions or additional info */}
      <div className="mt-6 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          How it works
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          1. Enter the amount you wish to withdraw
          2. Select your preferred withdrawal method
          3. Agree to the terms and submit
          4. Funds will be transferred to your account after processing (typically 3-5 business days)
        </p>
      </div>
    </div>
  );
}