import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-5xl font-black text-teal-700">404</p>
        <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The page you are looking for may have moved or is no longer available. Explore our personal loan guides or calculate your EMI below.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
          >
            Go to Home
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors"
          >
            Browse Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
