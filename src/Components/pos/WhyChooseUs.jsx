import { Check } from "lucide-react";

const REASONS = [
  "Our platform is both flexible and scalable",
  "Enjoy the convenience of offline mode",
  "Setting up our system is a breeze",
  "We prioritize robust security measures",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Reasons to select us
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why choose our POS system
          </h2>
          <p className="mt-4 text-gray-600">
            Nexsas helps businesses manage customer relationships, automate
            workflows, and close deals faster—all in one seamless platform.
          </p>

          <ul className="mt-8 space-y-4">
            {REASONS.map((reason) => (
              <li key={reason} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                <span className="text-gray-700">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <img
            src="/images/ns-img-74.png"
            alt="Transaction statistics"
            className="w-full rounded-2xl"
          />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-lg">
            <p className="text-2xl font-bold text-gray-900">20%</p>
            <p className="text-xs text-gray-500">Growth increase</p>
          </div>
        </div>
      </div>
    </section>
  );
}
