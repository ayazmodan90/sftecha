
export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-5 py-16 sm:px-8"
    >
      <div className="mx-auto max-w-[770px]">

        {/* Contact Form Card */}
        <div className="rounded-2xl border border-blue-100 bg-white px-6 py-12 shadow-[0_8px_25px_rgba(0,0,0,0.04)] sm:px-12 sm:py-16">

          {/* Heading */}
          <h2 className="mb-10 text-center text-4xl font-bold text-blue-700 sm:text-5xl">
            Contact Us
          </h2>

          {/* Form */}
          <form className="space-y-7">

            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-gray-300 px-5 py-4 text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-xl border border-gray-300 px-5 py-4 text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {/* Contact Number */}
            <input
              type="tel"
              placeholder="Your Contact Number"
              className="w-full rounded-xl border border-gray-300 px-5 py-4 text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {/* Message */}
            <textarea
              placeholder="Your Message"
              rows={6}
              className="w-full resize-y rounded-xl border border-gray-300 px-5 py-4 text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 px-6 py-4 text-lg font-medium text-white transition hover:bg-blue-800"
            >
              Send Message
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}
