import heroPoster from "../../assets/hero.png";
import heroVideo from "../../assets/getty-watch.mp4";

const CheckIcon = () => (
  <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#C8F55B]/20">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="11"
      height="8"
      viewBox="0 0 11 8"
      fill="none"
    >
      <path
        d="M4.81661 7.25605L10.2491 1.92144C10.5836 1.5959 10.5836 1.0697 10.2491 0.744158C9.91446 0.418614 9.37363 0.418614 9.03904 0.744158L4.2116 5.49012L1.96096 3.28807C1.62636 2.96253 1.08554 2.96253 0.750945 3.28807C0.416352 3.61362 0.416352 4.13982 0.750945 4.46536L3.6066 7.25605C3.77347 7.41841 3.99253 7.5 4.2116 7.5C4.43067 7.5 4.64974 7.41841 4.81661 7.25605Z"
        fill="white"
      />
    </svg>
  </span>
);

const highlights = [
  "Automated time tracking",
  "In-depth productivity reports",
  "Effortless project management",
];

export default function Hero() {
  return (
    <section className="relative pt-3  lg:pt-4">
  <div className="relative min-h-[900px] overflow-hidden rounded-3xl bg-[#0B1016]">

    <video
      className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-[72%_center]"
      autoPlay
      muted
      loop
      playsInline
      poster={heroPoster}
    >
      <source src={heroVideo} type="video/mp4" />
    </video>

    <div className="absolute inset-0 bg-black/55" />

    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />

    <div className="relative z-10 mx-auto flex min-h-[900px] max-w-[1320px] items-center px-6 sm:px-10 lg:px-16 xl:px-20">

     <div
  className="
    mx-auto
    max-w-[620px]
    text-center
    lg:mx-0
    lg:max-w-[620px]
    lg:text-left
  "
>
  {/* Badge */}
  <div className="flex justify-center lg:justify-start">
    <span
      className="
        inline-flex
        items-center
        rounded-full
        bg-white/10
        px-5
        py-2
        text-[13px]
        font-medium
        text-[#D7F46B]
        backdrop-blur-xl
        sm:text-[14px]
      "
    >
      Keep an eye on your finances
    </span>
  </div>

  {/* Heading */}
  <h1
    className="
      hero-text-gradient hero-text-color-2
      mt-8
      font-thin
      leading-[1.12]
      tracking-[-0.03em]

      text-[2.6rem]
      sm:text-[3.2rem]
      md:text-[3.6rem]
      lg:text-[3.7rem]
      xl:text-[3.2rem]
      2xl:text-[3.8rem]

      text-center
      lg:text-left
    "
  >
    Enhance productivity
    <br />
    with quick time
    <br />
    tracking.
  </h1>

  {/* Paragraph */}
  <p
    className="
      mx-auto
      mt-7
      max-w-[560px]

      text-[16px]
      leading-8
      text-white/65

      sm:text-[17px]
      lg:mx-0
      lg:max-w-[540px]
      lg:text-left
    "
  >
    Stay focused and make every minute count with our intuitive
    time tracking solution. Whether you're managing a team or
    working solo, quick time tracking helps you identify where
    your time goes, eliminate distractions, and get more done
    every day.
  </p>

  {/* Features */}
  <div className="mt-10 flex justify-center lg:justify-start">
    <ul
      className="
        flex
        flex-col
        gap-4

        sm:grid
        sm:grid-cols-2
        sm:gap-x-8
        sm:gap-y-4
      "
    >
      {highlights.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-left"
        >
          <CheckIcon />
          <span className="text-[15px] text-white/70">
            {item}
          </span>
        </li>
      ))}
    </ul>
  </div>

  {/* Buttons */}
  <div
    className="
      mt-12
      flex
      flex-col
      gap-4

      sm:mx-auto
      sm:max-w-[540px]

      lg:mx-0
      lg:max-w-none
      lg:flex-row
    "
  >
    <a
      href="#"
      className="
        flex
        h-[60px]
        items-center
        justify-center
        rounded-full
        bg-[#C8F55B]
        px-10
        text-[17px]
        font-semibold
        text-black
        transition
        duration-300
        hover:scale-105

        lg:w-auto
      "
    >
      Try it free
    </a>

    <a
      href="#"
      className="
        flex
        h-[60px]
        items-center
        justify-center
        rounded-full
        border
        border-white/20
        bg-white/10
        px-10
        text-[17px]
        font-medium
        text-white
        backdrop-blur-xl
        transition
        duration-300
        hover:bg-white/20

        lg:w-auto
      "
    >
      Watch now
    </a>
  </div>
</div>

    </div>
  </div>
</section>
  );
}
