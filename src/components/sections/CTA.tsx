export default function CTA() {
  return (
    <section className="py-20 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="mb-6 text-3xl font-bold text-white">
          Ready to Transform Your Research Funding?
        </h2>
        <p className="mb-8 max-w-2xl mx-auto text-indigo-100 lg:text-xl">
          Join thousands of researchers and institutions who trust NCI for secure,
          compliant financial management and referral tracking.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="/register" className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 font-medium rounded-lg shadow-md hover:bg-indigo-50 transition-colors">
            Get Started Free
          </a>
          <a href="/login" className="inline-flex items-center px-8 py-4 border border-white text-white font-medium rounded-lg shadow-md hover:bg-white/20 transition-colors">
            Sign In
          </a>
        </div>
      </div>
    </section>
  );
}