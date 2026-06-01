export default function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          What Our Users Say
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="mb-4 text-gray-600 dark:text-gray-400 italic">
              "NCI has revolutionized how we manage research funds. The platform is secure, intuitive, and has saved us countless hours in administrative work."
            </p>
            <div className="flex items-center">
              <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                DR
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Dr. Sarah Chen</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Lead Oncologist, Memorial Hospital</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="mb-4 text-gray-600 dark:text-gray-400 italic">
              "The referral tracking system is exceptional. We've increased our successful referrals by 40% since implementing NCI."
            </p>
            <div className="flex items-center">
              <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                JS
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">James Wilson</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Research Coordinator, Cancer Institute</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="mb-4 text-gray-600 dark:text-gray-400 italic">
              "As a patient, the financial transparency and ease of use have made a difficult journey much more manageable."
            </p>
            <div className="flex items-center">
              <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                MG
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Maria Garcia</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Patient Advocate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}