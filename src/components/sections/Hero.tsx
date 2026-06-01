import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-indigo-600 to-purple-600 py-20 md:py-24">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center md:text-left">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Empowering Healthcare Innovation
          </h1>
          <p className="mb-6 max-w-2xl text-xl text-indigo-100 lg:text-2xl">
            Connecting researchers, patients, and Institutions through secure,
            compliant financial solutions for cancer research and treatment.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link href="/register" className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 font-medium rounded-lg shadow-md hover:bg-indigo-50 transition-colors">
              Get Started Free
            </Link>
            <Link href="/login" className="inline-flex items-center px-6 py-3 border border-white text-white font-medium rounded-lg shadow-md hover:bg-white/20 transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </div>
      {/* Optional: Add some decorative elements or illustrations */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -bottom-16 left-0 w-full h-32 bg-gradient-to-t from-indigo-600/20 to-transparent"></div>
      </div>
    </section>
  );
}