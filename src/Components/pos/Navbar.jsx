import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { label: "Company", href: "#" },
  { label: "Platform", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Plans & Support", href: "#" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <img src="/images/shared/main-logo.svg" alt="Nexsas" className="h-7 w-auto" />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                {link.label}
                <ChevronDown className="h-4 w-4" />
              </a>
            </li>
          ))}
          <li>
            <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Pricing
            </a>
          </li>
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a href="/login" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Login
          </a>
          <a
            href="/signup"
            className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Get started
          </a>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-gray-100 px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm font-medium text-gray-700">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#pricing" className="text-sm font-medium text-gray-700">
                Pricing
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a href="/login" className="text-sm font-medium text-gray-700">
              Login
            </a>
            <a
              href="/signup"
              className="rounded-full bg-gray-900 px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
