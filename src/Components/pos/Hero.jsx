export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.35), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300">
          Fast transactions
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Smart, fast &amp; reliable POS for your business
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          The all-in-one Point of Sale (POS) solution to streamline sales, manage
          inventory, and grow your business effortlessly.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href="#quote"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-200"
          >
            Get a free quote
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <img src="/images/ns-img-241.svg" alt="QR code" className="h-24 w-24" />
          <div className="flex gap-3">
            <a
              href="#"
              className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium hover:bg-white/5"
            >
              Apple Store
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium hover:bg-white/5"
            >
              Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
