export default function CTASection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <span className="inline-flex items-center rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-4 py-1 text-xs font-semibold text-[#047857]">
              Get started
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Start Selling Smarter Today
            </h2>
            <p className="mt-3 text-slate-500">
              Start your free trial today and experience the power of
              Nexsas—where efficiency meets innovation.
            </p>
          </div>

          <div className="w-full max-w-sm shrink-0">
            <div className="flex items-center rounded-full border border-slate-200 bg-white p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-4 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button className="whitespace-nowrap rounded-full bg-[#6366f1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600">
                Get started
              </button>
            </div>
            <div className="mt-3 flex justify-center gap-6 text-xs text-slate-500 sm:justify-start">
              <span className="flex items-center gap-1.5">✓ No credit card required</span>
              <span className="flex items-center gap-1.5">✓ 14-Day free trial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
