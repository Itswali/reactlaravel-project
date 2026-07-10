const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Career", href: "/career" },
      { label: "Case Studies", href: "/case-study" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Documentation", href: "/documentation" },
      { label: "Tutorial", href: "/tutorial" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Legal Policies",
    links: [
      { label: "Terms & Conditions", href: "/terms-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "GDPR Compliance", href: "/gdpr" },
      { label: "Affiliate Policy", href: "/affiliate-policy" },
    ],
  },
];

const SOCIAL_LINKS = ["Facebook", "Instagram", "Youtube", "LinkedIn", "Dribbble", "Behance"];

export default function Footer() {
  return (
    <footer className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <img src="/images/shared/main-logo.svg" alt="Nexsas" className="h-7 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-gray-600">
              Turpis tortor nunc sed amet et faucibus vitae morbi congue sed id
              mauris.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-500">
              {SOCIAL_LINKS.map((social) => (
                <a key={social} href="#" className="hover:text-gray-800">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-gray-900">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-100 pt-6 text-sm text-gray-500">
          Copyright © Nexsas – smart application for modern business
        </div>
      </div>
    </footer>
  );
}
