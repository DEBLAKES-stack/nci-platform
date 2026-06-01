export default function FAQ() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {/* FAQ Item 1 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <button
              className="w-full flex justify-between items-center p-6 text-left text-gray-900 dark:text-white focus:outline-none"
              aria-label="Expand first question"
            >
              <h3 className="font-medium">What is NCI and how does it work?</h3>
              <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentCount">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="hidden p-6 pt-0 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
              NCI (National Cancer Institute) platform is a secure, compliant financial and referral management system designed specifically for cancer research institutions, hospitals, and patients. It combines wallet management, referral tracking, and transaction processing with healthcare-grade security standards.
            </div>
          </div>

          {/* FAQ Item 2 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <button
              className="w-full flex justify-between items-center p-6 text-left text-gray-900 dark:text-white focus:outline-none"
              aria-label="Expand second question"
            >
              <h3 className="font-medium">How secure is the platform?</h3>
              <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="hidden p-6 pt-0 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
              Security is our top priority. We implement bank-level encryption (AES-256), SOC 2 Type II compliance, HIPAA-ready infrastructure, regular third-party audits, and multi-factor authentication. All data is encrypted in transit and at rest.
            </div>
          </div>

          {/* FAQ Item 3 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <button
              className="w-full flex justify-between items-center p-6 text-left text-gray-900 dark:text-white focus:outline-none"
              aria-label="Expand third question"
            >
              <h3 className="font-medium">What payment methods are supported?</h3>
              <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="hidden p-6 pt-0 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
              We support all major payment methods including bank transfers, credit/debit cards (Visa, MasterCard, American Express), digital wallets, and healthcare-specific payment systems. All transactions are processed through PCI DSS compliant gateways.
            </div>
          </div>

          {/* FAQ Item 4 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <button
              className="w-full flex justify-between items-center p-6 text-left text-gray-900 dark:text-white focus:outline-none"
              aria-label="Expand fourth question"
            >
              <h3 className="font-medium">How does the referral system work?</h3>
              <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="hidden p-6 pt-0 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
              Our referral system tracks patient referrals from initial consultation through treatment completion. Institutions can refer patients with secure data transfer, track referral status in real-time, and receive automated notifications at each milestone. Referrers can earn rewards or credits based on successful referrals.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}