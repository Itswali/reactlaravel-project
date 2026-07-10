const FEATURES = [
  {
    icon: "/images/ns-img-237.png",
    title: "Billing & invoicing",
    description:
      "Create comprehensive receipts that include itemized purchases, taxes, and discounts.",
  },
  {
    icon: "/images/ns-img-238.png",
    title: "Supplier management",
    description:
      "Monitor your suppliers, manage purchase orders seamlessly, and keep an eye on your stock.",
  },
  {
    icon: "/images/ns-img-239.png",
    title: "Cloud-based accessibility",
    description:
      "Easily view your POS dashboard from any device, allowing you to manage sales on the go.",
  },
];

export default function KeyFeatures() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            More Features
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Key Features
          </h2>
          <p className="mt-4 text-gray-600">
            Our platform is designed with a focus on performance, usability, and
            innovation, delivering a seamless experience tailored to modern needs.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-100 p-6 shadow-sm"
            >
              <img src={feature.icon} alt="" className="h-12 w-12" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
