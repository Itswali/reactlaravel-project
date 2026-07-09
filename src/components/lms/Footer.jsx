import darkLogo from "../../assets/dark-logo.svg";
import facebookIcon from "../../assets/facebook.svg";
import instagramIcon from "../../assets/instagram.svg";
import youtubeIcon from "../../assets/youtube.svg";
import linkedinIcon from "../../assets/linkedin.svg";
import dribbbleIcon from "../../assets/dribbble.svg";
import behanceIcon from "../../assets/behance.svg";

const columns = [
  {
    title: "Company",
    links: ["About Us", "Career", "Case Studies", "Contact us"],
  },
  {
    title: "Support",
    links: ["FAQ", "Documentation", "Tutorial", "Support"],
  },
  {
    title: "Legal Policies",
    links: ["Terms & Conditions", "Privacy Policy", "Refund Policy", "GDPR Compliance"],
  },
];

const socials = [
  { name: "Facebook", icon: facebookIcon },
  { name: "Instagram", icon: instagramIcon },
  { name: "Youtube", icon: youtubeIcon },
  { name: "LinkedIn", icon: linkedinIcon },
  { name: "Dribbble", icon: dribbbleIcon },
  { name: "Behance", icon: behanceIcon },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-secondary dark:bg-background-8">
      <div
        className="pointer-events-none absolute top-[-25%] right-[-20%] size-[550px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(198,245,111,0.5), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-[-30%] left-[-20%] size-[600px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(131,231,238,0.5), transparent 70%)" }}
      />

      <div className="main-container relative px-5">
        <div className="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-16 pb-12 xl:pt-[90px]">
          <div className="col-span-12 xl:col-span-4">
            <div className="max-w-[306px]">
              <img src={darkLogo} alt="Nexsas" className="h-6" />
              <p className="text-tagline-1 mt-4 mb-7 font-normal text-accent/60">
                Turpis tortor nunc sed amet et faucibus vitae morbi congue sed id mauris.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {socials.map((s) => (
                  <a key={s.name} href="#" className="footer-social-link">
                    <span className="sr-only">{s.name}</span>
                    <img src={s.icon} alt={s.name} className="size-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 xl:col-span-8">
            {columns.map((col) => (
              <div key={col.title} className="col-span-12 md:col-span-4">
                <div className="space-y-8">
                  <p className="text-tagline-1 font-normal text-primary-50 sm:text-heading-6">{col.title}</p>
                  <ul className="space-y-3 sm:space-y-5">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-tagline-1 text-accent/60 hover:text-accent">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative pt-[26px] pb-[60px] text-center">
          <div className="absolute top-0 right-0 left-0 mx-auto h-px w-full bg-accent/10 dark:bg-stroke-4/10" />
          <p className="text-tagline-1 font-normal text-primary-50">
            Copyright ©Nexsas – smart application for modern business
          </p>
        </div>
      </div>
    </footer>
  );
}
