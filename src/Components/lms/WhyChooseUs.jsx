import decorativeImg from "../../assets/ns-img-503.png";
import featureImg from "../../assets/ns-img-206.png";

const iconStroke = "#6D5EF8";

const CubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M3 7l9 5 9-5M12 12v10" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const GemIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M6 3h12l4 6-10 12L2 9l4-6Z" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M2 9h20M9 3l3 6-3 12M15 3l-3 6 3 12" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const CloudIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M6.5 19a4.5 4.5 0 0 1-.5-8.98A6 6 0 0 1 17.6 8.03 4.5 4.5 0 0 1 17 19H6.5Z"
      stroke={iconStroke}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const BoltIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const LayersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 2 2 7l10 5 10-5-10-5Z" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M2 12l10 5 10-5M2 17l10 5 10-5" stroke={iconStroke} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const GiftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="8" width="18" height="13" rx="1" stroke={iconStroke} strokeWidth="1.5" />
    <path d="M3 12h18M12 8v13" stroke={iconStroke} strokeWidth="1.5" />
    <path
      d="M12 8H7.5a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8ZM12 8h4.5a2.5 2.5 0 0 0 0-5C14 3 12 8 12 8Z"
      stroke={iconStroke}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const leftFeatures = [
  { title: "Flexible & user-friendly", desc: "Designed for freelancers, startups, and large enterprises alike.", icon: <CubeIcon /> },
  { title: "AI-Powered insights", desc: "Our specialists guide you every step of the way, tailored to your needs.", icon: <GemIcon /> },
  { title: "Cloud-based & secure", desc: "Get access to fair rates with zero hidden fees or surprises.", icon: <CloudIcon /> },
];

const rightFeatures = [
  { title: "Fast pre-approvals", desc: "Know where you stand quickly—get pre-approved in hours, not days.", icon: <BoltIcon /> },
  { title: "Simple process", desc: "Apply in minutes from any device—no paperwork, no hassle.", icon: <LayersIcon /> },
  { title: "Free 3-month trial", desc: "Try our service risk-free before you commit! Enjoy a trial period with no credit card.", icon: <GiftIcon /> },
];

function FeatureBlock({ title, desc, icon }) {
  return (
    <div className="max-lg:max-w-[200px] space-y-2 md:space-y-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-primary-50 dark:bg-background-7">
        {icon}
      </div>
      <div>
        <h3 className="text-tagline-1 font-medium text-secondary dark:text-accent">{title}</h3>
        <p className="text-tagline-2 text-secondary/60 dark:text-accent/60">{desc}</p>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="bg-background-4 py-16 md:py-20 lg:py-[100px] dark:bg-background-6 xl:py-[200px]">
      <div className="main-container">
        <div className="relative overflow-hidden rounded-4xl bg-white px-6 pt-[100px] dark:bg-background-8 lg:px-14">
          <figure className="pointer-events-none absolute -top-[20%] -right-[20%] -z-0 w-[60%] rotate-[-113deg] opacity-70 select-none md:-top-[40%] md:-right-[30%]">
            <img src={decorativeImg} alt="" className="w-full" />
          </figure>
          <div className="relative z-10 space-y-[70px] pb-[70px]">
            <div className="space-y-3 md:w-full">
              <span className="badge badge-green-v2 mb-5">Why choose Nexsas?</span>
              <h2 className="max-w-[571px] text-heading-4 text-secondary dark:text-accent">Why our software is the smart choice</h2>
              <p className="max-w-[448px] text-secondary/70 md:w-full dark:text-accent/60">
                Discover a platform designed to simplify your financial journey while maximizing
                long-term growth.
              </p>
            </div>

            <div className="mx-auto flex max-w-[1178px] flex-col items-center gap-10 lg:flex-row lg:gap-0">
              <div className="order-first mt-4 flex w-full flex-col gap-8 px-2 sm:mt-0 sm:px-0 md:flex-row md:pb-10 lg:max-w-[300px] lg:flex-col">
                {leftFeatures.map((f) => (
                  <FeatureBlock key={f.title} {...f} />
                ))}
              </div>

              <figure className="order-last w-full max-w-[590px] md:-mb-[70px] lg:order-none lg:mt-10 xl:mt-0 xl:-mb-0">
                <img src={featureImg} alt="Product interface" className="size-full rounded-3xl object-cover" />
              </figure>

              <div className="flex w-full flex-col gap-8 px-2 sm:px-0 md:mb-10 md:flex-row lg:ml-4 lg:flex-col xl:ml-0 xl:max-w-[300px]">
                {rightFeatures.map((f) => (
                  <FeatureBlock key={f.title} {...f} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
