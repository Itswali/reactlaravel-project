export default function CTASection() {
  return (
    <section className="bg-gray-950 py-20 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <span className="text-sm font-semibold uppercase tracking-wide text-indigo-400">
          Get started
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Start Selling Smarter Today
        </h2>
        <p className="mt-4 text-gray-400">
          Start your free trial today and experience the power of Nexsas—where
          efficiency meets innovation.
        </p>

        <a
          href="/signup"
          className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-200"
        >
          Get started
        </a>

        <div className="mt-6 flex justify-center gap-6 text-sm text-gray-400">
          <span>No credit card required</span>
          <span>14-Day free trial</span>
        </div>
      </div>
    </section>
  );
}
