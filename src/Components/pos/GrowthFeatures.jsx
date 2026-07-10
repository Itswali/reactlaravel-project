const ITEMS = [
  {
    title: "Real-time sales tracking",
    description:
      "Easily monitor your transactions and revenue from anywhere, ensuring you stay updated on your financial performance while on the move.",
  },
  {
    title: "Smart inventory management",
    description:
      "Effortlessly track your stock levels and leverage AI-driven insights to automate the reordering process, keeping your inventory optimized.",
  },
  {
    title: "Integrated payment processing",
    description:
      "Securely accept a variety of payment methods, making transactions smooth and hassle-free for your customers.",
  },
  {
    title: "Cloud-based reporting",
    description:
      "Gain access to comprehensive reports at any time and from any location, empowering you to make informed decisions.",
  },
  {
    title: "Multi-location support",
    description:
      "Enjoy seamless management of operations across multiple locations, ensuring consistency and efficiency in your business.",
  },
];

export default function GrowthFeatures() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Empowering your next leap with smart
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Designed for Growth-Oriented Businesses
          </h2>
          <p className="mt-4 text-gray-600">
            Your Complete Retail Management System.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Get a Free Demo
          </a>
        </div>

        <ul className="space-y-6">
          {ITEMS.map((item) => (
            <li key={item.title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
