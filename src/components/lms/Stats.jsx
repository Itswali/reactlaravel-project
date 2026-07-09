import { useEffect, useRef, useState } from "react";

function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            setValue(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return [value, ref];
}

function StatItem({ icon, target, suffix, label }) {
  const [value, ref] = useCountUp(target);
  return (
    <div ref={ref} className="flex flex-1 flex-col items-center justify-center gap-6 py-[22px]">
      <div className="w-fit rounded-full bg-ns-green px-7 py-3.5">{icon}</div>
      <h6 className="flex items-center justify-center gap-0.5 text-center text-white">
        <span>{value}{suffix}</span> {label}
      </h6>
    </div>
  );
}

export default function Stats() {
  return (
    <section aria-label="Success Metrics" className="bg-background-2 pt-16 pb-20 md:pt-20 md:pb-24 lg:pt-[110px] lg:pb-[125px] dark:bg-background-5 xl:pt-[140px] xl:pb-[150px]">
      <div className="main-container">
        <div className="mb-10 max-w-[514px] space-y-3 max-lg:mx-auto md:mb-[70px]">
          <h2 className="text-heading-4 text-secondary dark:text-accent">Powering productivity for global teams</h2>
          <p className="text-secondary/70 dark:text-accent/60">
            Powering productivity for global teams is essential in today's interconnected and
            fast-paced business environment.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-y-4 rounded-[12px] bg-secondary py-6 md:flex-row md:gap-y-0 dark:bg-background-6">
          <StatItem
            target={100}
            suffix="+"
            label="Countries"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M22 11.08V12A10 10 0 1 1 5.93 3.11" stroke="#1A1A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 4L12 14.01L9 11.01" stroke="#1A1A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
          <StatItem
            target={25}
            suffix="%"
            label="Increase in productivity"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#1A1A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="7" r="4" stroke="#1A1A1C" strokeWidth="2" />
              </svg>
            }
          />
          <StatItem
            target={50}
            suffix="M+"
            label="Hours logged annually"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14Z"
                  stroke="#1A1A1C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3v11Z" stroke="#1A1A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
          <StatItem
            target={99}
            suffix="%"
            label="Uptime"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14Z"
                  stroke="#1A1A1C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3v11Z" stroke="#1A1A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}
