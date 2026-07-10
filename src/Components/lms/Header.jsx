import { useState, useRef, useEffect } from "react";
import {
  companyLinks,
  platformLinks,
  resourcesLinks,
  plansSupportLinks,
  mobileMenu,
} from "../../data/navData";
import darkLogo from "../../assets/dark-logo.svg";
import logoLight from "../../assets/logo.svg";
import logoDark from "../../assets/logo-dark.svg";
import whatsNewImg from "../../assets/ns-img-419.jpg";

const ChevronDown = ({ className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-4 ${className}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
  </svg>
);

const desktopNavItems = [
  { key: "company", label: "Company" },
  { key: "platform", label: "Platform" },
  { key: "resources", label: "Resources" },
  { key: "plans-support", label: "Plans & Support" },
];

function DotIcon() {
  return (
    <span className="border-stroke-1 relative z-10 mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg border p-1 dark:border-white/10">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" className="stroke-secondary dark:stroke-accent" />
      </svg>
    </span>
  );
}

export default function Header({ dark, onToggleTheme }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const toggleMenu = (key) => setOpenMenu((prev) => (prev === key ? null : key));
  const toggleSubmenu = (key) => setOpenSubmenu((prev) => (prev === key ? null : key));

  return (
    <header ref={headerRef}>
      <div className="fixed top-2 left-1/2 z-50 mx-auto flex w-full max-w-[350px] -translate-x-1/2 items-center justify-between rounded-full bg-background-7 px-2.5 py-2.5 backdrop-blur-[25px] min-[425px]:max-w-[380px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] md:top-6 lg:max-w-[960px] xl:max-w-[1140px] xl:top-6 xl:py-0">
        {/* Logo */}
        <a href="#" className="pl-3">
          <span className="sr-only">Home</span>
          <img src={darkLogo} alt="Nexsas" className="hidden h-6 lg:block" />
          <img src={darkLogo} alt="Nexsas" className="block h-7 w-auto lg:hidden" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center xl:flex">
          <ul className="flex items-center">
            {desktopNavItems.map((item) => (
              <li key={item.key} className="nav-item relative cursor-pointer py-2.5">
                <button
                  onClick={() => toggleMenu(item.key)}
                  className="hover:text-accent hover:border-accent dark:hover:border-stroke-7 text-tagline-1 text-accent/60 group flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200"
                >
                  <span>{item.label}</span>
                  <ChevronDown className={`stroke-accent/60 group-hover:stroke-accent transition-transform duration-300 ${openMenu === item.key ? "rotate-180" : ""}`} />
                </button>

                {openMenu === item.key && (
                  <div className="absolute top-full left-1/2 z-50 mt-3 w-[320px] -translate-x-1/2 rounded-[20px] border border-stroke-1 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-background-6 md:w-[520px]">
                    {item.key === "company" && (
                      <ul className="grid grid-cols-1 gap-1 md:grid-cols-2">
                        {companyLinks.map((link) => (
                          <li key={link.title}>
                            <a href="#" className="group relative flex items-start gap-2 rounded-[10px] p-3 hover:bg-background-3 dark:hover:bg-background-7">
                              <DotIcon />
                              <span>
                                <p className="text-tagline-1 font-normal text-secondary dark:text-accent">{link.title}</p>
                                <p className="text-tagline-2 font-normal text-secondary/60 dark:text-accent/60">{link.desc}</p>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.key === "platform" && (
                      <ul className="grid grid-cols-1 gap-1 md:grid-cols-2">
                        {platformLinks.map((label) => (
                          <li key={label}>
                            <a href="#" className="group relative flex items-center gap-2 rounded-[10px] p-3 hover:bg-background-3 dark:hover:bg-background-7">
                              <DotIcon />
                              <span className="text-tagline-1 font-normal text-secondary dark:text-accent">{label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.key === "resources" && (
                      <ul className="space-y-1">
                        {resourcesLinks.map((label) => (
                          <li key={label}>
                            <a href="#" className="group relative flex items-center gap-2 rounded-[10px] p-3 hover:bg-background-3 dark:hover:bg-background-7">
                              <DotIcon />
                              <span className="text-tagline-1 font-normal text-secondary dark:text-accent">{label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.key === "plans-support" && (
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_200px]">
                        <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                          {plansSupportLinks.map((link) => (
                            <li key={link.title}>
                              <a href="#" className="group relative flex items-start gap-2 rounded-[10px] p-3 hover:bg-background-3 dark:hover:bg-background-7">
                                <DotIcon />
                                <span>
                                  <p className="text-tagline-1 font-normal text-secondary dark:text-accent">{link.title}</p>
                                  <p className="text-tagline-2 font-normal text-secondary/60 dark:text-accent/60">{link.desc}</p>
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                        <a href="#" className="group relative block overflow-hidden rounded-[14px]">
                          <img src={whatsNewImg} alt="What's New" className="h-full min-h-[200px] w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105" />
                          <div className="absolute top-4 left-4 space-y-1">
                            <p className="text-tagline-1 font-medium text-white">Time Tracking Changelog</p>
                            <p className="max-w-[160px] text-tagline-3 text-white/70">
                              See what's new in the latest release.
                            </p>
                          </div>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}
            <li className="nav-item relative cursor-pointer py-2.5">
              <a href="#" className="hover:text-accent hover:border-accent dark:hover:border-stroke-7 text-tagline-1 text-accent/60 group flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                <span>Pricing</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background-6 text-accent"
          >
            {dark ? "🌙" : "☀️"}
          </button>
          <div className="hidden items-center justify-center xl:flex">
            <a href="#" className="btn btn-md btn-white-dark">
              <span>Get started</span>
            </a>
          </div>
          <div className="block xl:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              className="flex size-12 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-background-6"
            >
              <span className="sr-only">Menu</span>
              <span className="block h-0.5 w-6 bg-accent" />
              <span className="block h-0.5 w-6 bg-accent" />
              <span className="block h-0.5 w-6 bg-accent" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <aside
        className={`scroll-bar fixed top-0 right-0 z-[9999] h-screen w-full overflow-y-auto rounded-l-3xl bg-white transition-transform duration-300 dark:bg-background-8 sm:w-1/2 xl:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-4 p-5 sm:p-8">
          <div className="flex items-center justify-between">
            <span>
              <img src={logoLight} alt="Nexsas" className="block h-6 w-auto dark:hidden" />
              <img src={logoDark} alt="Nexsas" className="hidden h-6 w-auto dark:block" />
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="relative flex size-10 cursor-pointer items-center justify-center rounded-full bg-background-4 dark:bg-background-9"
            >
              <span className="sr-only">Close Menu</span>
              <span className="absolute block h-0.5 w-4 rotate-45 bg-stroke-9/60 dark:bg-stroke-1" />
              <span className="absolute block h-0.5 w-4 -rotate-45 bg-stroke-9/60 dark:bg-stroke-1" />
            </button>
          </div>

          <div className="mt-6 space-y-2">
            <p className="text-tagline-1 mb-2 font-normal text-secondary dark:text-accent">Menu</p>
            <ul className="space-y-2">
              {mobileMenu.map((menu) => (
                <li key={menu.key} className="space-y-2">
                  <button
                    onClick={() => toggleSubmenu(menu.key)}
                    className="flex w-full cursor-pointer items-center justify-between py-2.5"
                  >
                    <span className="text-tagline-1 block font-normal text-secondary/60 dark:text-accent/60">
                      {menu.label}
                    </span>
                    <ChevronDown className={`transition-transform duration-300 stroke-secondary/60 dark:stroke-accent/60 ${openSubmenu === menu.key ? "rotate-180" : ""}`} />
                  </button>
                  {openSubmenu === menu.key && (
                    <ul>
                      {menu.items.map((label) => (
                        <li key={label}>
                          <a href="#" className="text-tagline-1 ml-4 block py-2.5 text-left font-normal text-secondary dark:text-accent">
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a href="#" className="text-tagline-1 block py-2.5 font-normal text-secondary dark:text-accent">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
        </div>
      </aside>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[9998] bg-black/40 xl:hidden"
        />
      )}
    </header>
  );
}
