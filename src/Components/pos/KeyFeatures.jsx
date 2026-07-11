import { Fingerprint, Video } from "lucide-react";

export default function KeyFeatures() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-4 py-1 text-xs font-semibold text-[#047857]">
          More features
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Key Features
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-500">
          Our platform is designed with a focus on performance, usability, and
          innovation, delivering a seamless experience tailored to modern
          needs.
        </p>

        <div className="mt-14 grid gap-6 text-left sm:grid-cols-3">
          {/* Card 1 — Billing & invoicing */}
          <div>
            <div className="flex h-56 flex-col justify-between rounded-3xl bg-[#12161f] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <Fingerprint className="h-5 w-5 text-white" />
              </span>
              <span className="inline-flex w-fit items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-950">
                Pay by transfer
              </span>
            </div>
            <h3 className="mt-5 font-semibold text-slate-950">Billing & invoicing</h3>
            <p className="mt-1 text-sm text-slate-500">
              Create comprehensive receipts that include itemized purchases,
              taxes, and discounts.
            </p>
          </div>

          {/* Card 2 — Supplier management */}
          <div>
            <div className="relative flex h-56 flex-col justify-between rounded-3xl bg-[#9ce7ff] p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-700">Transaction statistics</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">$ 41,379</p>
                </div>
                <span className="rounded-full bg-[#fff173] px-2.5 py-1 text-xs font-bold text-slate-950">
                  20%
                </span>
              </div>
              <div className="flex items-end gap-1.5">
                {[30, 45, 25, 55, 40, 65, 50].map((h, i) => (
                  <span
                    key={i}
                    className="w-4 rounded-t-sm bg-slate-950/80"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
            <h3 className="mt-5 font-semibold text-slate-950">Supplier management</h3>
            <p className="mt-1 text-sm text-slate-500">
              Monitor your suppliers, manage purchase orders seamlessly, and
              keep an eye on your inventory.
            </p>
          </div>

          {/* Card 3 — Cloud-based accessibility */}
          <div>
            <div className="flex h-56 flex-col justify-between rounded-3xl bg-[#d7f46b] p-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-950">
                  <Video className="h-4 w-4" /> Videos
                </span>
                <span className="text-xs text-slate-700">236 file</span>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white">
                Last Modified: 16 Sep
              </span>
            </div>
            <h3 className="mt-5 font-semibold text-slate-950">Cloud-based accessibility</h3>
            <p className="mt-1 text-sm text-slate-500">
              Easily view your POS dashboard from any device, allowing you to
              manage sales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
