import { CircleCheckBig, User, ThumbsUp } from "lucide-react";

const STATS = [
  { value: "100+", label: "Countries", icon: CircleCheckBig, bg: "bg-amber-400" },
  { value: "200%", label: "Faster transactions", icon: User, bg: "bg-sky-400" },
  { value: "50M+", label: "Orders processed", icon: ThumbsUp, bg: "bg-orange-300" },
  { value: "99%", label: "Uptime", icon: ThumbsUp, bg: "bg-lime-400" },
];

export default function TrustStats() {
  return (
    <section className="bg-[#f7f8fa] py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Powering the most
          <br className="hidden sm:block" /> successful businesses
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Deliver fast, seamless interactions with our AI-powered messaging
          platform—instant support, automated responses, and reduced wait times
          for meaningful engagement.
        </p>

        <div className="mt-12 flex flex-col gap-4 rounded-[28px] bg-[#12161f] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:p-3">
          {STATS.map(({ value, label, icon: Icon, bg }) => (
            <div
              key={label}
              className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 text-left"
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${bg}`}>
                <Icon className="h-4.5 w-4.5 text-slate-950" />
              </span>
              <span className="text-sm font-medium text-white">
                <span className="font-bold">{value}</span> {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
