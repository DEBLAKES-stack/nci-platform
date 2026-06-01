import { ReactNode } from 'react';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="bg-white dark:bg-gray-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 py-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-indigo-600">NCI Platform</span>
            </Link>
            <nav className="hidden md:flex space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                Home
              </Link>
              <Link href="/login" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                Login
              </Link>
              <Link href="/register" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                Register
              </Link>
            </nav>
            <div className="flex items-center space-x-2">
              <Link href="/login" className="px-3 py-1 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700">
                Sign In
              </Link>
              <Link href="/register" className="px-3 py-1 rounded-md text-sm font-medium border border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}