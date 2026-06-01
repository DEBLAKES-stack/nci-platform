export default function Stats() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          Trusted by Leading Institutions
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-indigo-600">10K+</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Active Researchers
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-indigo-600">2.5M+</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Patients Supported
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-indigo-600">500+</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Partner Institutions
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-indigo-600">99.9%</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Platform Uptime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}