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
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-4 py-1 text-xs font-semibold text-[#047857]">
            Reasons to select us
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Why choose our POS system
          </h2>
          <p className="mt-4 text-slate-500">
            Nexsas helps businesses manage customer relationships, automate
            workflows, and close deals faster—all in one seamless platform.
          </p>

          <ul className="mt-8 space-y-4">
            {REASONS.map((reason) => (
              <li key={reason} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <Check className="h-3.5 w-3.5 text-slate-700" />
                </span>
                <span className="text-slate-700">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto max-w-sm">
          <div className="aspect-square w-full rounded-[28px] bg-gradient-to-br from-[#d7f46b] via-[#eafce0] to-white" />

          <div className="absolute right-4 top-4 w-40 rounded-2xl bg-[#12161f] p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400">Transaction statistics</p>
              <span className="rounded-full bg-[#d7f46b] px-1.5 py-0.5 text-[9px] font-bold text-slate-950">20%</span>
            </div>
            <p className="mt-1 text-sm font-bold text-white">$ 41,379</p>
            <div className="mt-2 flex items-end gap-1">
              {[10, 18, 8, 22, 14, 26, 20].map((h, i) => (
                <span key={i} className="w-2 rounded-t-sm bg-[#d7f46b]" style={{ height: `${h}px` }} />
              ))}
            </div>
          </div>

          <div className="absolute -bottom-6 left-4 w-44 rounded-2xl bg-white p-4 shadow-lg">
            <p className="text-lg font-bold text-slate-950">85.4%</p>
            <p className="text-[10px] text-slate-500">Profit</p>
            <div className="mt-2 flex -space-x-2">
              {["bg-rose-300", "bg-sky-300", "bg-amber-300"].map((c, i) => (
                <span key={i} className={`h-6 w-6 rounded-full border-2 border-white ${c}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
