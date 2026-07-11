import { useState } from "react";

const CheckDot = () => (
  <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-secondary dark:bg-accent">
    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="7" viewBox="0 0 10 7" fill="none" className="shrink-0 fill-white dark:fill-secondary">
      <path d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z" />
    </svg>
  </span>
);

export default function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section aria-label="Use Case Overview" className="bg-white py-16 md:py-20 dark:bg-background-6 lg:py-28">
      <div className="main-container">
        <div className="flex flex-col items-center justify-between lg:flex-row">
          <div className="w-full space-y-5 text-center lg:max-w-[476px] lg:text-left xl:max-w-[650px]">
            <span className="btn btn-md btn-green h-7 w-full max-[376px]:w-[97%] md:w-[28%] lg:w-auto">
          Get started
        </span>
            <div className="space-y-3">
              <h2 className="text-heading-5 text-secondary sm:text-heading-4 dark:text-accent lg:text-heading-2">
                Start tracking smarter today
              </h2>
              <p className="text-secondary/70 dark:text-accent/60">
                Start your free trial today and experience the power of Nexsas—where efficiency
                meets innovation.
              </p>
            </div>
          </div>

          <div className="w-[85%] space-y-6 pt-[40px] md:w-[95%] lg:basis-[466px] lg:pt-[67px] xl:ml-[100px]">
            <form onSubmit={handleSubmit} className="flex flex-col items-center justify-start gap-5 md:flex-row lg:gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="h-12 w-full rounded-full border border-stroke-1 px-[18px] py-3 font-normal placeholder:font-normal placeholder:text-secondary/50 focus:border-primary-600 focus:outline-none dark:border-stroke-7 dark:placeholder:text-accent/60 md:w-[71%] lg:max-w-[340px]"
              />
              <button type="submit" className="btn btn-md btn-green h-12 w-full max-[376px]:w-[97%] md:w-[28%] lg:w-auto">
                <span>Get started</span>
              </button>
            </form>
            {submitted && (
              <p className="text-tagline-2 text-primary-600">Thanks! We'll be in touch at {email}.</p>
            )}

            <ul className="flex flex-col items-center justify-center gap-4 gap-y-5 md:flex-row md:justify-start md:gap-[42px]">
              <li className="flex items-center justify-center gap-2">
                <CheckDot />
                <p className="text-tagline-3 text-secondary dark:text-accent sm:text-tagline-2">No credit card required</p>
              </li>
              <li className="flex items-center justify-center gap-2">
                <CheckDot />
                <p className="text-tagline-3 text-secondary dark:text-accent sm:text-tagline-2">14-Day free trial</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
