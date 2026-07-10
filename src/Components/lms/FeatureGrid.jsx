import img275 from "../../assets/ns-img-275.png";
import img276 from "../../assets/ns-img-276.png";
import img277 from "../../assets/ns-img-277.png";
import img278 from "../../assets/ns-img-278.png";
import img279 from "../../assets/ns-img-279.png";
import img185d from "../../assets/ns-img-dark-185.png";
import img186d from "../../assets/ns-img-dark-186.png";
import img187d from "../../assets/ns-img-dark-187.png";
import img188d from "../../assets/ns-img-dark-188.png";
import img189d from "../../assets/ns-img-dark-189.png";

const features = [
  {
    title: "Live activity tracking",
    desc: "Live activity tracking allows you to stay connected in real-time with every movement and update that matters.",
    light: img275,
    dark: img185d,
  },
  {
    title: "Team collaboration tools",
    desc: "In today's fast-paced digital workspace, effective communication and seamless collaboration are essential.",
    light: img276,
    dark: img186d,
  },
  {
    title: "Automated timesheets",
    desc: "Say goodbye to manual entries and time-consuming spreadsheets. Our automated timesheet system streamlines your workflow.",
    light: img277,
    dark: img187d,
  },
  {
    title: "Seamless integrations",
    desc: "Easily connect with the tools and platforms you already use. Our system is designed to integrate effortlessly.",
    light: img278,
    dark: img188d,
  },
  {
    title: "Customizable workflows",
    desc: "Tailor every step of your process to match your team's unique needs. With customizable workflows, efficiency is at your fingertips.",
    light: img279,
    dark: img189d,
  },
];

export default function FeatureGrid() {
  return (
    <section className="bg-background-3 py-20 lg:py-[100px] dark:bg-background-6 xl:py-[200px]">
      <div className="main-container">
        <div className="mx-auto mb-10 max-w-[570px] space-y-5 text-center md:mb-[72px]">
          <span className="badge badge-green-v2">Features</span>
          <h2 className="text-heading-4 text-secondary dark:text-accent">Powerful features to elevate your business</h2>
        </div>
        <div className="grid grid-cols-12 gap-y-14 md:gap-x-8">
          {features.map((f, i) => (
            <article
              key={f.title}
              className={`col-span-12 space-y-3 md:col-span-6 lg:col-span-4 ${
                i === 3 ? "lg:col-start-3" : i === 4 ? "lg:col-start-7" : ""
              }`}
            >
              <figure className="max-w-full overflow-hidden rounded-[12px] lg:max-w-[408px]">
                <img src={f.light} alt={f.title} className="block h-full w-full object-cover dark:hidden" />
                <img src={f.dark} alt={f.title} className="hidden h-full w-full object-cover dark:block" />
              </figure>
              <div className="max-md:space-y-0.5">
                <h3 className="text-heading-6 text-secondary dark:text-accent md:text-heading-5">{f.title}</h3>
                <p className="text-secondary/70 dark:text-accent/60">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
