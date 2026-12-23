import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Page Not Found | St. Mary's Church Maharagama",
};

export default function NotFound() {
  return (
    <section className="bg-white py-28 text-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Page not found</h1>
        <p className="text-lg text-gray-700 mb-10">
          This page may have moved, or the link may be mistyped.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-colors"
          >
            Go to the home page
          </Link>
          <Link
            href="/mass-schedules"
            className="border-2 border-blue-800 text-blue-800 hover:bg-blue-50 px-8 py-3.5 rounded-xl font-semibold text-sm transition-colors"
          >
            View Mass Schedules
          </Link>
        </div>
      </div>
    </section>
  );
}
