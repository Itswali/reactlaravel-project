const TESTIMONIALS = [
  {
    quote:
      "I built a fully functional app for my business in a weekend—without a developer.",
    name: "John Smith",
    role: "Lorem Ipsum",
    avatar: "/images/ns-avatar-7.png",
  },
  {
    quote: "App Builder saved us thousands in dev costs. It's like magic.",
    name: "John Smith",
    role: "Lorem Ipsum",
    avatar: "/images/ns-avatar-1.png",
  },
  {
    quote:
      "Discover the ultimate solution designed specifically for agencies and freelancers.",
    name: "John Smith",
    role: "Lorem Ipsum",
    avatar: "/images/ns-avatar-2.png",
  },
  {
    quote:
      "The platform exceeded our expectations. Highly recommended for any business.",
    name: "Sarah Johnson",
    role: "Tech Solutions",
    avatar: "/images/ns-avatar-3.png",
  },
  {
    quote: "Incredible performance and user experience. Game changer!",
    name: "Mike Davis",
    role: "Digital Agency",
    avatar: "/images/ns-avatar-4.png",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Customer success
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Real apps. Real results.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <blockquote
              key={i}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100"
            >
              <p className="text-gray-700">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/testimonials"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
          >
            View all reviews →
          </a>
        </div>
      </div>
    </section>
  );
}
