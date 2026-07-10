export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white text-slate-900 py-20 lg:py-28">
      {/* Top-right vibrant gradient blob */}
      <div
        className="absolute top-0 right-0 -translate-y-16 translate-x-16 w-[450px] h-[450px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(251,146,60,0.6) 0%, rgba(253,224,71,0.3) 50%, transparent 100%)"
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Top Feature Tag */}
        <span className="inline-flex items-center rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-4 py-1 text-xs font-semibold text-[#047857]">
          Fast transactions
        </span>

        {/* Main Heading */}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl max-w-3xl mx-auto leading-[1.15]">
          Smart, fast &amp; reliable POS for your business
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-500 leading-relaxed">
          The all-in-one Point of Sale (POS) solution to streamline sales, manage
          inventory, and grow your business effortlessly.
        </p>

        {/* Email CTA Form Capsule */}
        <div className="mt-8 flex max-w-md mx-auto items-center rounded-full bg-white border border-slate-200 p-1.5 shadow-md focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full bg-transparent pl-4 pr-2 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
          <button className="rounded-full bg-[#6366f1] px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors whitespace-nowrap shadow-sm">
            Get Started
          </button>
        </div>

        {/* QR Code and App Download Container with Concentric Rings */}
        <div className="relative mt-16 flex flex-col items-center justify-center">

          {/* Subtle concentric rings radiating from behind the QR card */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[260px] h-[260px] border border-indigo-100 rounded-full absolute animate-pulse" />
            <div className="w-[380px] h-[380px] border border-indigo-50/70 rounded-full absolute" />
            <div className="w-[500px] h-[500px] border border-indigo-50/40 rounded-full absolute" />
          </div>

          {/* Download Card */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 bg-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(99,102,241,0.08)] border border-slate-100">
            {/* QR Wrapper */}
            <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-inner">
              <img src="/images/ns-img-241.svg" alt="QR code" className="h-24 w-24 object-contain" />
            </div>

            {/* Store Buttons */}
            <div className="flex flex-col gap-2.5 w-full sm:w-44">
              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-3 rounded-xl bg-black px-4 py-2 text-white hover:bg-slate-900 transition-colors group"
              >
                <svg className="w-5 h-5 fill-white group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94 1.07.08 2.16-.52 2.82-1.33z"/>
                </svg>
                <div className="text-left">
                  <p className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">Download on the</p>
                  <p className="text-ce text-sm font-semibold leading-tight mt-0.5">App Store</p>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-3 rounded-xl bg-black px-4 py-2 text-white hover:bg-slate-900 transition-colors group"
              >
                <svg className="w-5 h-5 fill-white group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path d="M5.25 3.06a1.5 1.5 0 0 0-.25 1V20a1.5 1.5 0 0 0 .25 1l9.16-9.16Zm10.57 7.72L13 8.13l-1.41 1.41ZM3.5 1.94A1.5 1.5 0 0 1 5 1.5h11.25a1.5 1.5 0 0 1 1.16.55L13 6.5ZM13 17.5l4.41 4.41a1.5 1.5 0 0 1-1.16.59H5a1.5 1.5 0 0 1-1.5-.44Z"/>
                </svg>
                <div className="text-left">
                  <p className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">GET IT ON</p>
                  <p className="text-sm font-semibold leading-tight mt-0.5">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
