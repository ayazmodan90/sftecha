
"use client";

import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

export default function CareerSection() {
  const [expanded, setExpanded] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const [application, setApplication] = useState({
    name: "",
    mobile: "",
    email: "",
    experience: "",
    ctc: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setApplication((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Career Application:", {
      ...application,
      position: "BDE For IT – Empowering Digital Innovation",
    });

    setSubmitted(true);
  };

  const inputClass =
    "h-[60px] w-full min-w-0 rounded-xl border border-gray-200 bg-transparent px-5 text-base text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const benefits = [
    {
      icon: "🏆",
      title: "Competitive Benefits",
      description: "flexible hours, remote options",
    },
    {
      icon: "🚀",
      title: "Growth Opportunities",
      description: "Continuous learning and career advancement",
    },
    {
      icon: "👥",
      title: "Great Culture",
      description: "Collaborative environment and team events",
    },
  ];

  return (
    <section className="min-h-screen bg-[#fbfcff] px-5 pb-16 pt-10 sm:px-8">

      {/* PAGE HEADING */}
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="flex flex-wrap items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl">
          Join Our Team

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16"
            fill="url(#rocketGradient)"
          >
            <defs>
              <linearGradient
                id="rocketGradient"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#4f2bd8" />
              </linearGradient>
            </defs>

            <path d="M56.7 3.2C42.4 3.6 28.5 10.1 19.8 20.9l-4.4 5.5 9.8 9.8 5.5-4.4C41.5 23.1 48 9.2 48.4 3.2c2.8-.1 5.5-.1 8.3 0Z" />
            <path d="M17.5 28.3 8.1 30.2l-5.5 8.2 12.8.9 2.1-11Z" />
            <path d="m26.8 37.6-1.9 9.4-8.2 5.5-.9-12.8 11-2.1Z" />
            <path d="M13.7 49.8c-3.4 2.4-5.4 6.3-5.5 10.4 4.1-.1 8-2.1 10.4-5.5l-4.9-4.9Z" />
            <circle cx="42.2" cy="15.8" r="5.2" fill="#fbfcff" />
          </svg>
        </h1>

        <p className="mx-auto mt-5 max-w-5xl text-base leading-8 text-gray-600 sm:text-xl">
          We're looking for passionate individuals to help us build the future
          of technology. Explore our open positions and apply today!
        </p>
      </div>

      {/* CAREER CARD */}
      <div className="mx-auto mt-16 max-w-[1835px]">
        <div className="w-full max-w-[515px] rounded-[22px] border border-gray-100 bg-white p-6 shadow-[0_10px_25px_rgba(0,0,0,0.09)] sm:p-7">

          {/* JOB TITLE */}
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="flex w-full items-start justify-between gap-4 text-left"
          >
            <h2 className="text-xl font-bold leading-8 text-gray-800 sm:text-[25px]">
              BDE For IT – Empowering Digital Innovation
            </h2>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`mt-1 h-6 w-6 shrink-0 text-gray-800 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m6 9 6 6 6-6"
              />
            </svg>
          </button>

          {/* JOB BADGES */}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
              Technology
            </span>

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-600">
              Full-time
            </span>
          </div>

          {/* SHORT DESCRIPTION */}
          <p className="mt-8 line-clamp-2 text-base leading-[1.8] text-gray-600 sm:text-lg">
            BDE For IT is a technology-driven company focused on delivering
            innovative digital solutions to empower businesses and help them
            achieve digital success.
          </p>

          {/* JOB INFORMATION */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 text-sm text-gray-500 sm:text-base">
            <div className="flex flex-wrap items-center gap-4">

              {/* LOCATION */}
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <span>Remote</span>
              </div>

              {/* EXPERIENCE */}
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 7v5l3 2"
                  />
                </svg>

                <span>0-2 years</span>
              </div>
            </div>

            <span className="font-semibold text-blue-600">
              Competitive
            </span>
          </div>

          {/* EXPANDED JOB DETAILS */}
          {expanded && (
            <div className="mt-6 border-t border-gray-100 pt-5">
              <h3 className="text-lg font-bold text-gray-700">
                Job Description
              </h3>

              <p className="mt-3 text-base leading-[1.8] text-gray-600 sm:text-lg">
                BDE For IT provides smart, reliable, and innovative IT
                solutions to power your digital success.
              </p>

              {/* APPLICATION FORM */}
              <div className="mt-7 rounded-xl bg-[#f8f9fc] p-4 sm:p-5">
                <h3 className="mb-5 text-lg font-bold text-gray-700">
                  Apply for this position
                </h3>

                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
                      ✓
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-gray-800">
                      Application Submitted!
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      Thank you for your interest in joining our team.
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Connect an API to receive and store actual applications.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setApplication({
                          name: "",
                          mobile: "",
                          email: "",
                          experience: "",
                          ctc: "",
                        });
                        setSubmitted(false);
                      }}
                      className="mt-5 font-semibold text-blue-600 hover:underline"
                    >
                      Submit another application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                      {/* FULL NAME */}
                      <input
                        required
                        type="text"
                        name="name"
                        value={application.name}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className={inputClass}
                      />

                      {/* MOBILE */}
                      <input
                        required
                        type="tel"
                        name="mobile"
                        value={application.mobile}
                        onChange={handleChange}
                        placeholder="Mobile Number *"
                        className={inputClass}
                      />

                      {/* EMAIL */}
                      <input
                        required
                        type="email"
                        name="email"
                        value={application.email}
                        onChange={handleChange}
                        placeholder="Email Address *"
                        className={inputClass}
                      />

                      {/* EXPERIENCE */}
                      <input
                        required
                        type="number"
                        min="0"
                        name="experience"
                        value={application.experience}
                        onChange={handleChange}
                        placeholder="Years of Experience"
                        className={inputClass}
                      />

                      {/* CTC */}
                      <input
                        type="text"
                        name="ctc"
                        value={application.ctc}
                        onChange={handleChange}
                        placeholder="Last CTC (Optional)"
                        className={`${inputClass} sm:col-span-2`}
                      />
                    </div>

                    {/* APPLY BUTTON */}
                    <button
                      type="submit"
                      className="mt-5 h-[58px] w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 text-lg font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      Apply Now
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* WHY JOIN SAF TECH SECTION */}
      <div className="mx-auto mt-14 max-w-[1538px] rounded-[20px] border border-[#dce7f8] bg-gradient-to-r from-[#eff6ff] to-[#f0f2ff] px-5 py-9 sm:px-10 sm:py-10">

        <h2 className="text-center text-2xl font-bold text-gray-800 sm:text-[30px]">
          Why Join SAF TECH?
        </h2>

        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-9 md:grid-cols-3 md:gap-8">

          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center text-center"
            >
              <span className="text-3xl leading-none sm:text-4xl">
                {benefit.icon}
              </span>

              <h3 className="mt-4 text-lg font-bold text-gray-700 sm:text-xl">
                {benefit.title}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-6 text-gray-600 sm:text-base">
                {benefit.description}
              </p>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
