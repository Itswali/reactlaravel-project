import { TrendingUp, Boxes, CreditCard, Cloud, MapPin } from "lucide-react";

const TOP_ITEMS = [
  { icon: TrendingUp, title: "Real-time sales tracking", description: "Easily monitor your transactions and revenue from anywhere, ensuring you stay updated on your financial performance while on the move." },
  { icon: Boxes, title: "Smart inventory management", description: "Effortlessly track your stock levels and leverage AI-driven insights to automate the reordering process, keeping your inventory optimized." },
  { icon: CreditCard, title: "Integrated payment processing", description: "Securely accept a variety of payment methods, making transactions smooth and hassle-free for your customers." },
];

const BOTTOM_ITEMS = [
  { icon: Cloud, title: "Cloud-based reporting", description: "Gain access to comprehensive reports at any time and from any location, empowering you to make informed decisions." },
  { icon: MapPin, title: "Multi-location support", description: "Enjoy seamless management of operations across multiple locations, ensuring consistency and efficiency in your business." },
];

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
        <Icon className="h-5 w-5 text-[#d7f46b]" />
      </span>
      <h3 className="mt-4 font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  );
}

export default function GrowthFeatures() {
  return (
    <section className="bg-[#f7f8fa] py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#0b0e14] px-6 py-16 sm:px-12">
          {/* glowing blue orb */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(56,189,248,0.5) 0%, rgba(56,189,248,0.15) 45%, transparent 75%)",
            }}
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#d7f46b]/10 border border-[#d7f46b]/30 px-4 py-1 text-xs font-semibold text-[#d7f46b]">
              Empowering your next leap with smart
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Designed for Growth-Oriented Businesses
            </h2>
            <p className="mt-3 text-slate-400">Your Complete Retail Management System</p>
          </div>

          <div className="relative mt-12 grid gap-5 sm:grid-cols-3">
            {TOP_ITEMS.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
          <div className="relative mx-auto mt-5 grid max-w-2xl gap-5 sm:grid-cols-2">
            {BOTTOM_ITEMS.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">

            href="/contact"
            className="rounded-full bg-[#6366f1] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-600"
          >
            Get a Free Demo
          </a>
        </div>
      </div>
    </section>
  );
}
