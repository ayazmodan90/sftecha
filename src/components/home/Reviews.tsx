
const reviews = [
  {
    name: "Saf Perfumes",
    location: "Dhandhuka, Ahmedabad, Gujarat, India",
    rating: 5,
  },
  {
    name: "EKLAVYA STORE",
    location: "Delhi, India",
    rating: 4,
  },
  {
    name: "Solar Field",
    location: "Dhandhuka, Ahmedabad, Gujarat, India",
    rating: 5,
  },
  {
    name: "Mayur Travels",
    location: "Bhavnagar, Gujarat, India",
    rating: 5,
  },
  {
    name: "Emaar One Percent",
    location: "Dubai",
    rating: 5,
  },
  {
    name: "COLOUR WORLD",
    location: "Dhandhuka, Ahmedabad, Gujarat, India",
    rating: 5,
  },
  {
    name: "SIRI COOLING SYSTEMS",
    location: "Hyderabad, Telangana, India",
    rating: 5,
  },
  {
    name: "Honest Realty",
    location: "Ahmedabad, Gujarat, India",
    rating: 5,
  },
  {
    name: "DUBAI ONE PERCENTAGE",
    location: "Dubai",
    rating: 4,
  },
  {
    name: "Apni Property",
    location: "Ahmedabad",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-[#f8fafc] px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-[1550px]">

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent sm:text-6xl">
            What Our Clients Say
          </h2>

          <p className="mt-5 text-lg text-gray-600 sm:text-xl">
            Real experiences from people who trusted our services.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="mt-20 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white px-5 py-7 text-center shadow-[0_8px_15px_rgba(0,0,0,0.10)]"
            >
              {/* Client Name */}
              <h3 className="text-lg font-semibold text-gray-900">
                {review.name}
              </h3>

              {/* Location */}
              <p className="mt-3 min-h-[48px] text-base leading-6 text-gray-600">
                {review.location}
              </p>

              {/* Star Rating */}
              <div className="mt-3 flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span
                    key={index}
                    className={`text-[23px] ${
                      index < review.rating
                        ? "text-[#fbbf24]"
                        : "text-gray-300"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

        {/* Featured Review */}
        <div className="mt-16 rounded-[30px] bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-16 text-white shadow-[0_20px_40px_rgba(0,0,0,0.15)] sm:px-12 sm:py-20 lg:px-20">

          <div className="mx-auto flex max-w-[1200px] flex-col items-center text-center">

            {/* Quote Icon */}
            <div className="text-7xl font-bold leading-none text-white/25">
              &ldquo;
            </div>

            {/* Review Text */}
            <p className="mt-12 max-w-[1100px] text-xl font-medium italic leading-relaxed sm:text-2xl lg:text-[30px]">
              &ldquo;Thanks to SAF TECH, our travel website now looks stylish,
              responsive, and customer-focused!&rdquo;
            </p>

            {/* Client Details */}
            <div className="mt-20 flex flex-col items-center justify-center gap-5 sm:flex-row sm:items-center sm:gap-8">

              {/* Simple Client Logo */}
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-white/40 bg-white text-xl font-bold text-blue-700 shadow-md">
                MT
              </div>

              {/* Name and Location */}
              <div className="text-center sm:text-left">

                <h3 className="text-xl font-bold sm:text-2xl">
                  Mayur Travels
                </h3>

                <p className="mt-2 text-base text-blue-100 sm:text-lg">
                  Bhavnagar, Gujarat, India · 05 Nov 2025
                </p>

                {/* Stars */}
                <div className="mt-3 flex justify-center gap-1 sm:justify-start">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className="text-2xl text-yellow-400"
                    >
                      ★
                    </span>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
