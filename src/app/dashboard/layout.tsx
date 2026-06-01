'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { verifyTokenSignature } from '@/lib/auth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Get token from cookies (in a real app, you'd read from cookies)
        // For simplicity, we'll check localStorage or a cookie equivalent
        // In Next.js middleware, we already check, but double-check here
        const token = typeof window !== 'undefined' ?
                      localStorage.getItem('token') :
                      null;

        if (token) {
          // Verify token signature only (client-safe)
          const decoded = verifyTokenSignature(token);
          if (decoded) {
            // In a real app, you might fetch user data from an API or context
            // For now, we'll set basic user info from token
            setUser({
              id: decoded.userId,
              email: '', // Would come from API/context in real app
              firstName: '',
              lastName: ''
            });
          } else {
            // Redirect to login if invalid token
            router.push('/login');
          }
        } else {
          // Redirect to login if no token
          router.push('/login');
        }
      } catch (error) {
        console.error('Auth check error:', error);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  // If user is not authenticated (should have been redirected above, but just in case)
  if (!user) {
    return <div className="flex h-screen items-center justify-center">Redirecting...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="hidden w-64 border-r border-gray-200 dark:border-gray-700 md:flex flex-col">
        <div className="flex-shrink-0 flex items-center px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <span className="text-xl font-bold text-indigo-600">NCI Dashboard</span>
        </div>
        <nav className="flex-1 flex-col overflow-y-auto space-y-1 px-2 pt-4 pb-8">
          <Link href="/" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Dashboard
          </Link>
          <Link href="/wallet" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Wallet
          </Link>
          <Link href="/referrals" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Referrals
          </Link>
          <Link href="/transactions" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Transactions
          </Link>
          <Link href="/profile" className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-indigo-600 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
            Profile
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
              src="/placeholder-user.jpg"
              alt="User avatar"
            />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}