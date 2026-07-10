export const companyLinks = [
  { title: "About Us", desc: "See how others are using Nexsas" },
  { title: "Our Team", desc: "Dynamic content solutions" },
  { title: "Career", desc: "Join our team" },
  { title: "Why Choose Us", desc: "Our unique selling points and competitive advantages" },
  { title: "Our Manifesto", desc: "Our values and principles" },
  { title: "Customers", desc: "Success stories and testimonials" },
  { title: "Testimonials", desc: "What our customers say about us" },
  { title: "Case Studies", desc: "Real-world examples of our solutions" },
  { title: "Services", desc: "Our services and offerings" },
  { title: "Use Cases", desc: "Real-world examples of our solutions" },
];

export const platformLinks = [
  "Features & Capabilities",
  "Process & Workflow",
  "Security & Compliance",
  "Our Brandkit",
  "Download App",
  "Pricing",
  "HR & Payroll",
  "Customer Support",
  "Analytics & Reporting",
  "Whitepaper & Reports",
  "Explore All Integrations",
];

export const resourcesLinks = [
  "Blog",
  "Tutorial",
  "FAQ",
  "Glossary",
  "Support",
  "Contact",
  "Success Stories",
];

export const plansSupportLinks = [
  { title: "Login", desc: "Access your account" },
  { title: "Create Account", desc: "Start your free trial" },
  { title: "Referral Program", desc: "Invite friends, earn rewards" },
  { title: "Affiliate Program", desc: "Partner with Nexsas" },
  { title: "Affiliate Policy", desc: "Read our affiliate terms" },
  { title: "Terms & Conditions", desc: "Review our terms of service" },
  { title: "Privacy Policy", desc: "Learn how we protect your data" },
  { title: "Refund Policy", desc: "Understand our refund process" },
  { title: "GDPR", desc: "Learn about GDPR compliance" },
  { title: "Legal", desc: "Access legal documents" },
];

export const mobileMenu = [
  { key: "company", label: "Company", items: companyLinks.map((c) => c.title) },
  { key: "platform", label: "Platform", items: platformLinks },
  { key: "resources", label: "Resources", items: resourcesLinks },
  { key: "plans-support", label: "Plans & Support", items: plansSupportLinks.map((c) => c.title) },
];
