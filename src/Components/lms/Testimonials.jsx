import { useState } from "react";

import avatar1 from "../../assets/ns-avatar-1.png";
import avatar2 from "../../assets/ns-avatar-2.png";
import avatar3 from "../../assets/ns-avatar-3.png";
import avatar4 from "../../assets/ns-avatar-4.png";
import avatar7 from "../../assets/ns-avatar-7.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const reviews = [
  {
    name: "Jennifer Martinez",
    title: "CTO, Oracle",
    text: "Implementing this solution reduced our infrastructure costs by 60% while enhancing our system reliability and security measures.",
    avatar: avatar1,
  },
  {
    name: "David Thompson",
    title: "VP Engineering, Intel",
    text: "The platform's AI capabilities and automation features have revolutionized our development workflow, cutting project delivery times in half.",
    avatar: avatar2,
  },
  {
    name: "Robert Anderson",
    title: "Senior IT Director, Microsoft",
    text: "The software streamlined our operations and improved team productivity by 40%. Outstanding support and regular updates keep us ahead of the curve.",
    avatar: avatar7,
  },
  {
    name: "Michael Wilson",
    title: "Cloud Architect, Amazon AWS",
    text: "Game-changing platform that transformed our cloud infrastructure management. Exceptional scalability and performance improvements.",
    avatar: avatar3,
  },
  {
    name: "Emily Rodriguez",
    title: "Data Science Lead, Google Cloud",
    text: "The analytics capabilities provided unprecedented insights into our operations. ROI exceeded expectations within the first quarter.",
    avatar: avatar4,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="overflow-hidden bg-background-4 py-20 dark:bg-background-6 lg:py-[140px]">
      <div className="main-container">
        <div className="mx-auto mb-16 max-w-[680px] text-center">
          <span className="badge badge-green-v2 mb-5">Customer success</span>

          <h2 className="text-heading-4 text-secondary dark:text-accent">
            Real people. Real results.
          </h2>

          <p className="mx-auto mt-4 max-w-[520px] text-secondary/70 dark:text-accent/60">
            "Nexsas delivered our entire platform ahead of schedule—flawless
            execution and real partnership."
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          loop
          centeredSlides
          grabCursor
          speed={800}
          spaceBetween={30}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          breakpoints={{
            0: { slidesPerView: 1.1, centeredSlides: true },
            768: { slidesPerView: 2.2, centeredSlides: true },
            1200: { slidesPerView: 3.4, centeredSlides: true },
          }}
        >
          {reviews.map((review, i) => {
            const isActive = i === activeIndex;

            return (
              <SwiperSlide key={review.name}>
                <div
                  className={`relative h-[420px] overflow-hidden rounded-[24px] transition-colors duration-500 ${
                    isActive
                      ? "bg-secondary"
                      : "bg-background-2 dark:bg-background-8"
                  }`}
                >
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-20 -top-20 h-72 w-40 rotate-[-30deg] rounded-full opacity-80 blur-2xl"
                      style={{
                        background:
                          "linear-gradient(160deg, #e8e94f 0%, #ffcf5c 22%, #ff7fa0 50%, #b15bdb 78%, transparent 100%)",
                      }}
                    />
                  )}

                  <div className="relative z-10 flex h-full flex-col p-8">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="mb-8 h-14 w-14 rounded-full object-cover"
                    />

                    <p
                      className={`mb-10 text-lg leading-9 ${
                        isActive
                          ? "text-accent/80"
                          : "text-secondary/70 dark:text-accent/70"
                      }`}
                    >
                      "{review.text}"
                    </p>

                    <div className="mt-auto">
                      <h4
                        className={`text-xl font-medium ${
                          isActive ? "text-accent" : "text-secondary dark:text-accent"
                        }`}
                      >
                        {review.name}
                      </h4>

                      <p
                        className={`mt-2 ${
                          isActive ? "text-accent/60" : "text-secondary/60 dark:text-accent/60"
                        }`}
                      >
                        {review.title}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <div className="mt-16 flex justify-center">
          <a href="#" className="btn btn-secondary btn-xl rounded-full px-10">
            View all reviews
          </a>
        </div>
      </div>
    </section>
  );
}
