const STATS = [
  { value: "100+", label: "Countries" },
  { value: "200%", label: "Faster transactions" },
  { value: "50M+", label: "Orders processed" },
  { value: "99%", label: "Uptime" },
];

export default function TrustStats() {
  return (
    <section className="bg-gray-950 pb-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-gray-400">
          Powering the most successful businesses
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-400">
          Deliver fast, seamless interactions with our AI-powered messaging
          platform—instant support, automated responses, and reduced wait times
          for meaningful engagement.
        </p>

        <dl className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl font-bold sm:text-4xl">{stat.value}</dd>
              <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
