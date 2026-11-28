
export default function Hero() {
  return (
    <section
      id="home"
      className="relative px-5 pb-16 pt-16 text-center sm:pt-20"
    >
      {/* Decorative Code Icon */}
      <div className="absolute right-[8%] top-0 hidden text-5xl font-light text-blue-300 md:block">
        {"</>"}
      </div>

      {/* Small Badge */}
      <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 px-5 py-2 text-sm text-white shadow-md">
        <span>Innovative IT Solutions</span>

        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-xs text-blue-600">
          ✓
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
        Transforming{" "}
        <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
          Digital
        </span>
        <br />
        Experiences
      </h1>

      {/* Description */}
      <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-gray-700 sm:text-xl">
        We deliver cutting-edge digital solutions for startups, enterprises,
        and businesses worldwide. Our expertise drives innovation and growth.
      </p>

      {/* Buttons */}
      <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
        <a
          href="#contact"
          className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-10 py-4 text-lg text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
        >
          Get Started
        </a>

        <a
          href="#portfolio"
          className="rounded-xl border border-blue-200 bg-white px-10 py-4 text-lg text-blue-600 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
          View Our Work
        </a>
      </div>
    </section>
  );
}
