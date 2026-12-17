import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="py-20 sm:py-28 bg-[#F8F9FB]">
      <div className="max-w-lg mx-auto px-4 text-center space-y-5">
        <p className="font-mono text-sm font-medium text-[#2F5BEA]">404</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1F26]">
          Page Not Found
        </h1>
        <p className="text-base text-[#6B7280] leading-relaxed">
          The page you are looking for may have moved or been updated. Use one of the links below to continue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="px-5 py-2.5 rounded-lg border border-[#D5DAE3] bg-white hover:bg-[#EDF0F5] text-sm font-medium text-[#1C1F26] transition-colors"
          >
            View Services
          </Link>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-lg border border-[#D5DAE3] bg-white hover:bg-[#EDF0F5] text-sm font-medium text-[#1C1F26] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
