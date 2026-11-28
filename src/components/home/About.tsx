
export default function About() {
  return (
    <section id="about" className="px-5 py-24 lg:px-16">
      <div className="mx-auto max-w-[1500px]">

        {/* Section Label */}
        <div className="mb-5 w-fit rounded-full bg-blue-100 px-5 py-2 text-sm font-medium text-blue-600">
          WHO WE ARE
        </div>

        {/* Section Heading */}
        <h2 className="mb-12 text-5xl font-bold tracking-tight sm:text-6xl">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About SAF TECH
          </span>
        </h2>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* Left Side */}
          <div>
            <p className="text-lg leading-9 text-gray-700">
              Founded in 2025, SAF TECH has established itself as a premier
              software development and IT consulting firm. We specialize in
              creating innovative digital solutions that drive business
              transformation and growth.
            </p>

            <p className="mt-8 text-lg leading-9 text-gray-700">
              Our team of{" "}
              <span className="font-bold text-blue-600">
                50+ certified developers
              </span>
              , designers, and IT consultants have delivered over{" "}
              <span className="font-bold text-purple-600">
                100 successful projects
              </span>
              {" "}to clients across 15 countries. We combine technical
              expertise with industry insights to deliver measurable results.
            </p>

            {/* Mission and Vision */}
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">

              {/* Mission */}
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-2xl text-white shadow-md">
                  ⚡
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Our Mission
                  </h3>

                  <p className="mt-3 leading-8 text-gray-600">
                    Empower businesses through innovative technology
                    solutions that solve real-world challenges
                  </p>
                </div>
              </div>

              {/* Vision */}
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 text-2xl text-white shadow-md">
                  👁
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Our Vision
                  </h3>

                  <p className="mt-3 leading-8 text-gray-600">
                    Become the most trusted technology partner for
                    businesses worldwide
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="relative mx-auto w-full max-w-[650px] py-12 lg:py-16">

            {/* Main Card */}
            <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 px-8 py-16 text-center text-white shadow-2xl sm:px-12">

              {/* Globe Icon */}
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-5xl">
                🌐
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Our Global Team
              </h3>

              <p className="mx-auto mt-4 max-w-sm text-lg leading-8 text-white/80">
                A diverse team of experts working together to deliver
                exceptional solutions
              </p>

            </div>

            {/* Countries Card */}
            <div className="absolute -right-2 -top-2 flex items-center gap-5 rounded-2xl bg-white px-6 py-6 shadow-xl sm:-right-5 sm:top-0">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
                🌍
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">
                  15+
                </h3>

                <p className="mt-1 text-lg text-gray-600">
                  Countries Served
                </p>
              </div>
            </div>

            {/* Projects Card */}
            <div className="absolute -bottom-5 -left-3 flex items-center gap-5 rounded-2xl bg-white px-6 py-6 shadow-xl sm:-left-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                📊
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">
                  300+
                </h3>

                <p className="mt-1 text-lg text-gray-600">
                  Projects Delivered
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

      
{/* Core Values Section */}
<div className="mt-28 pb-12">

  {/* Heading */}
  <div className="mb-14 text-center">
    <h2 className="text-3xl font-semibold tracking-wide text-[#202124] sm:text-4xl">
      Our Core Values
    </h2>

    <p className="mt-4 text-base text-gray-600 sm:text-lg">
      These principles guide our work and define our company culture
    </p>
  </div>

  {/* Cards */}
  <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

    {/* Innovation */}
    <div className="min-h-[280px] rounded-[20px] border border-gray-200 bg-white px-7 py-7 shadow-[0_8px_16px_rgba(0,0,0,0.07)] transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-blue-50 to-purple-50">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#202124]"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1.5 1.5-1.5 2.5h-4c0-1-.7-1.9-1.5-2.5Z" />
          <path d="M12 2v2" />
          <path d="M4.9 4.9 6.3 6.3" />
          <path d="M2 12h2" />
          <path d="m17.7 6.3 1.4-1.4" />
          <path d="M20 12h2" />
        </svg>
      </div>

      <h3 className="mt-6 text-[22px] font-semibold text-[#242424]">
        Innovation
      </h3>

      <p className="mt-3 text-[17px] leading-7 text-[#4b5563]">
        We embrace emerging technologies to deliver cutting-edge solutions
      </p>
    </div>

    {/* Integrity */}
    <div className="min-h-[280px] rounded-[20px] border border-gray-200 bg-white px-7 py-7 shadow-[0_8px_16px_rgba(0,0,0,0.07)] transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-blue-50 to-purple-50">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#202124]"
        >
          <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>

      <h3 className="mt-6 text-[22px] font-semibold text-[#242424]">
        Integrity
      </h3>

      <p className="mt-3 text-[17px] leading-7 text-[#4b5563]">
        Honest communication and ethical practices guide our work
      </p>
    </div>

    {/* Collaboration */}
    <div className="min-h-[280px] rounded-[20px] border border-gray-200 bg-white px-7 py-7 shadow-[0_8px_16px_rgba(0,0,0,0.07)] transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-blue-50 to-purple-50">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#202124]"
        >
          <circle cx="12" cy="7" r="3" />
          <circle cx="5" cy="9" r="2.5" />
          <circle cx="19" cy="9" r="2.5" />
          <path d="M7 20v-2a5 5 0 0 1 10 0v2Z" />
          <path d="M1.5 18v-1a3.5 3.5 0 0 1 5-3.2" />
          <path d="M22.5 18v-1a3.5 3.5 0 0 0-5-3.2" />
        </svg>
      </div>

      <h3 className="mt-6 text-[22px] font-semibold text-[#242424]">
        Collaboration
      </h3>

      <p className="mt-3 text-[17px] leading-7 text-[#4b5563]">
        We partner with clients to achieve shared success
      </p>
    </div>

    {/* Excellence */}
    <div className="min-h-[280px] rounded-[20px] border border-gray-200 bg-white px-7 py-7 shadow-[0_8px_16px_rgba(0,0,0,0.07)] transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-blue-50 to-purple-50">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#202124]"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m8.5 12 2.3 2.3 4.7-4.8" />
        </svg>
      </div>

      <h3 className="mt-6 text-[22px] font-semibold text-[#242424]">
        Excellence
      </h3>

      <p className="mt-3 text-[17px] leading-7 text-[#4b5563]">
        Quality is at the core of everything we deliver
      </p>
    </div>

  </div>
</div>

    </section>
  );
}
