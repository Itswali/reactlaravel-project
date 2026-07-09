import satisfiedImg from "../../assets/ns-img-280.png";
import satisfiedImgDark from "../../assets/ns-img-dark-190.png";
import figmaIcon from "../../assets/figma.svg";
import dropboxIcon from "../../assets/dropbox.svg";
import slackIcon from "../../assets/slack.svg";
import asanaIcon from "../../assets/asana.svg";
import driveIcon from "../../assets/drive-google.svg";
import vectorIcon from "../../assets/vector.svg";
import vectorIconDark from "../../assets/vector-dark.svg";
import img281 from "../../assets/ns-img-281.png";
import img282 from "../../assets/ns-img-282.png";
import img283 from "../../assets/ns-img-283.png";
import img191d from "../../assets/ns-img-dark-191.png";
import img192d from "../../assets/ns-img-dark-192.png";
import img193d from "../../assets/ns-img-dark-193.png";

const integrationIcons = [
  { name: "Figma", src: figmaIcon },
  { name: "Dropbox", src: dropboxIcon },
  { name: "Slack", src: slackIcon },
  { name: "Asana", src: asanaIcon },
  { name: "Google Drive", src: driveIcon },
];

const cards = [
  {
    title: "Project-Based Tracking",
    desc: "Assign time logs to specific projects for clear billing.",
    light: img281,
    dark: img191d,
  },
  {
    title: "Invoice generation",
    desc: "Convert timesheets into invoices instantly.",
    light: img282,
    dark: img192d,
  },
  {
    title: "Seamless payroll integration",
    desc: "Sync work hours with payroll for effortless payments.",
    light: img283,
    dark: img193d,
  },
];

export default function KeyFeatures() {
  return (
    <section className="bg-background-2 pt-20 pb-20 md:pb-28 dark:bg-background-5 xl:pb-[160px]">
      <div className="main-container space-y-10 md:space-y-[70px]">
        <div className="space-y-3 text-center md:space-y-5">
          <span className="badge badge-green-v2">Features</span>
          <h2 className="text-heading-4 text-secondary dark:text-accent">Key features</h2>
        </div>

        <div className="grid grid-cols-12 gap-y-10 md:gap-x-8">
          {/* Hub card */}
          <article className="relative col-span-12 flex max-h-[420px] flex-col items-center justify-between overflow-hidden rounded-[20px] bg-white px-4 pt-8 md:max-h-[319px] md:px-8 dark:bg-background-6 lg:flex-row">
            <div>
              <h3 className="text-heading-6 text-secondary dark:text-accent mb-1 sm:text-heading-5">Time &amp; Attendance Tracking</h3>
              <p className="text-secondary/70 dark:text-accent/60">
                Monitor employee hours and overtime with accuracy.
              </p>
              <div className="mt-6 mb-8">
                <a href="#" className="btn btn-white btn-md w-[90%] md:w-auto">
                  <span>View more</span>
                </a>
              </div>
            </div>

            <div className="relative flex size-[240px] shrink-0 items-center justify-center sm:size-[300px] lg:size-[340px]">
              <div className="absolute inset-0 rounded-full border border-stroke-1 dark:border-stroke-8" />
              <div className="absolute inset-6 rounded-full border border-stroke-1 dark:border-stroke-8" />
              <div className="absolute inset-14 rounded-full border border-stroke-1 dark:border-stroke-8" />

              <figure className="absolute -top-2 -left-[25%] hidden w-full max-w-[110px] overflow-hidden rounded-[12px] sm:block">
                <img src={satisfiedImg} alt="Satisfied user testimonial card" className="size-full dark:hidden" />
                <img src={satisfiedImgDark} alt="Satisfied user testimonial card" className="hidden size-full dark:block" />
              </figure>

              <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background-4 p-3 dark:bg-background-9">
                <img src={vectorIcon} alt="" className="block dark:hidden" />
                <img src={vectorIconDark} alt="" className="hidden dark:block" />
              </span>

              {integrationIcons.map((icon, i) => {
                const angle = (i / integrationIcons.length) * 2 * Math.PI;
                const radius = 42;
                const left = 50 + radius * Math.cos(angle);
                const top = 50 + radius * Math.sin(angle);
                return (
                  <span
                    key={icon.name}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="absolute flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background-4 p-3 dark:bg-background-9"
                  >
                    <img src={icon.src} alt={icon.name} className="size-full object-contain" />
                  </span>
                );
              })}
            </div>
          </article>

          {cards.map((c) => (
            <article key={c.title} className="col-span-12 space-y-3 rounded-[20px] bg-white p-4 md:col-span-6 lg:col-span-4 dark:bg-background-6">
              <figure className="max-w-full overflow-hidden rounded-2xl md:max-w-[376px]">
                <img src={c.light} alt={c.title} className="block h-full w-full object-cover dark:hidden" />
                <img src={c.dark} alt={c.title} className="hidden h-full w-full object-cover dark:block" />
              </figure>
              <div className="space-y-1">
                <h3 className="text-heading-6 text-secondary dark:text-accent sm:text-heading-5">{c.title}</h3>
                <p className="text-secondary/70 dark:text-accent/60">{c.desc}</p>
                <div className="mt-7 mb-1">
                  <a href="#" className="btn btn-white btn-md w-[90%] md:w-auto">
                    <span>View more</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
