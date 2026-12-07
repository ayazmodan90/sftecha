
"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const modules = [
  "Inventory Management",
  "Sales & CRM",
  "Purchase Management",
  "Accounting & Finance",
  "HR & Payroll",
  "Manufacturing",
  "Project Management",
  "Warehouse Management",
  "Customer Management",
  "Reports & Analytics",
  "GST & Billing",
  "Other",
];

type FormData = {
  companyName: string;
  contactPerson: string;
  mobile: string;
  email: string;
  address: string;
  industry: string;
  companySize: string;
  modules: string[];
  otherModule: string;
  budget: string;
  timeline: string;
  description: string;
};

const initialForm: FormData = {
  companyName: "",
  contactPerson: "",
  mobile: "",
  email: "",
  address: "",
  industry: "",
  companySize: "",
  modules: [],
  otherModule: "",
  budget: "",
  timeline: "",
  description: "",
};

const benefits = [
  {
    icon: "🔒",
    title: "100% Confidential",
  },
  {
    icon: "⚡",
    title: "24h Response Time",
  },
  {
    icon: "🎯",
    title: "Custom Solution",
  },
  {
    icon: "💬",
    title: "Free Consultation",
  },
];

export default function ErpSection() {
  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const updateField = (
    e: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleModule = (module: string) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.includes(module)
        ? prev.modules.filter((item) => item !== module)
        : [...prev.modules, module],
    }));
  };

  const nextStep = () => {
    setError("");

    if (step === 1) {
      if (
        !form.companyName.trim() ||
        !form.contactPerson.trim() ||
        !form.mobile.trim()
      ) {
        setError("Please fill all required fields.");
        return;
      }

      if (!/^[0-9]{10}$/.test(form.mobile)) {
        setError("Please enter a valid 10 digit mobile number.");
        return;
      }
    }

    if (step === 2 && form.modules.length === 0) {
      setError("Please select at least one ERP module.");
      return;
    }

    setStep((prev) => Math.min(prev + 1, 3));
  };

  const previousStep = () => {
    setError("");
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.description.trim()) {
      setError("Please describe your project requirements.");
      return;
    }

    console.log("ERP Requirement Form:", form);
    setSubmitted(true);
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-gray-200 bg-white px-5 py-4 text-[15px] text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-[15px] font-medium text-gray-700";

  return (
    <section className="min-h-screen bg-[#f8f9fc] px-4 pb-20 pt-10 sm:px-6">

      {/* PAGE HEADING */}
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
          ERP Requirement Form <span>🚀</span>
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-xl">
          Tell us about your business needs and we'll create a customized ERP
          solution for you. Get a free consultation and quote within 24 hours!
        </p>
      </div>

      {/* PROGRESS STEPS */}
      <div className="mx-auto mt-14 max-w-5xl">
        <div className="relative grid grid-cols-3">

          <div className="absolute left-[16.66%] right-[16.66%] top-6 h-1 bg-gray-200" />

          <div
            className="absolute left-[16.66%] top-6 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
            style={{
              width: `${((step - 1) / 2) * 66.66}%`,
            }}
          />

          {[
            { number: 1, title: "Basic Info" },
            { number: 2, title: "Modules & Features" },
            { number: 3, title: "Project Details" },
          ].map((item) => (
            <div
              key={item.number}
              className="relative z-10 flex flex-col items-center gap-3"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold transition-all ${
                  step >= item.number
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {item.number}
              </div>

              <span className="text-center text-sm font-medium text-gray-600 sm:text-base">
                {item.title}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 h-1 bg-gray-200" />
      </div>

      {/* FORM CARD */}
      <div className="mx-auto mt-5 max-w-5xl rounded-xl bg-white p-6 shadow-[0_4px_30px_rgba(0,0,0,0.06)] sm:p-10">

        {submitted ? (
          <div className="py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
              ✓
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-800">
              Thank You!
            </h2>

            <p className="mt-3 text-gray-600">
              Your ERP requirement details have been collected successfully.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              This is a frontend demo. Connect an API to actually save your
              submission.
            </p>

            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                setStep(1);
                setSubmitted(false);
              }}
              className="mt-7 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 font-semibold text-white"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>

            {/* STEP 1 - BASIC INFORMATION */}
            {step === 1 && (
              <section>
                <div className="mb-8 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                    1
                  </span>

                  <h2 className="text-2xl font-bold text-gray-800">
                    Basic Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-x-7 gap-y-7 md:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Company Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      required
                      className={inputClass}
                      name="companyName"
                      value={form.companyName}
                      onChange={updateField}
                      placeholder="Enter company name"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Contact Person <span className="text-red-500">*</span>
                    </label>

                    <input
                      required
                      className={inputClass}
                      name="contactPerson"
                      value={form.contactPerson}
                      onChange={updateField}
                      placeholder="Full name"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Mobile Number <span className="text-red-500">*</span>
                    </label>

                    <input
                      required
                      className={inputClass}
                      name="mobile"
                      value={form.mobile}
                      onChange={updateField}
                      placeholder="10 digit mobile number"
                      inputMode="numeric"
                      maxLength={10}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email Address</label>

                    <input
                      className={inputClass}
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="email@company.com"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>Address</label>

                    <input
                      className={inputClass}
                      name="address"
                      value={form.address}
                      onChange={updateField}
                      placeholder="Full address"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Industry Type</label>

                    <select
                      className={inputClass}
                      name="industry"
                      value={form.industry}
                      onChange={updateField}
                    >
                      <option value="">Select industry</option>
                      <option>Manufacturing</option>
                      <option>Retail & E-commerce</option>
                      <option>Construction</option>
                      <option>Healthcare</option>
                      <option>Education</option>
                      <option>Wholesale & Distribution</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Company Size</label>

                    <select
                      className={inputClass}
                      name="companySize"
                      value={form.companySize}
                      onChange={updateField}
                    >
                      <option value="">Select company size</option>
                      <option>1-10 Employees</option>
                      <option>11-50 Employees</option>
                      <option>51-100 Employees</option>
                      <option>101-500 Employees</option>
                      <option>500+ Employees</option>
                    </select>
                  </div>

                </div>
              </section>
            )}

            {/* STEP 2 - MODULES */}
            {step === 2 && (
              <section>
                <div className="mb-8 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                    2
                  </span>

                  <h2 className="text-2xl font-bold text-gray-800">
                    Modules & Features
                  </h2>
                </div>

                <p className="mb-6 text-gray-600">
                  Select the ERP modules your business requires.
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {modules.map((module) => (
                    <label
                      key={module}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                        form.modules.includes(module)
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={form.modules.includes(module)}
                        onChange={() => toggleModule(module)}
                        className="h-5 w-5 accent-blue-600"
                      />

                      <span className="text-sm font-medium text-gray-700">
                        {module}
                      </span>
                    </label>
                  ))}
                </div>

                {form.modules.includes("Other") && (
                  <div className="mt-6">
                    <label className={labelClass}>
                      Other Module Details
                    </label>

                    <input
                      className={inputClass}
                      name="otherModule"
                      value={form.otherModule}
                      onChange={updateField}
                      placeholder="Tell us which other module you need"
                    />
                  </div>
                )}
              </section>
            )}

            {/* STEP 3 - PROJECT DETAILS */}
            {step === 3 && (
              <section>
                <div className="mb-8 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                    3
                  </span>

                  <h2 className="text-2xl font-bold text-gray-800">
                    Project Details
                  </h2>
                </div>

                <div className="space-y-7">

                  <div>
                    <label className={labelClass}>Estimated Budget</label>

                    <select
                      className={inputClass}
                      name="budget"
                      value={form.budget}
                      onChange={updateField}
                    >
                      <option value="">Select your budget</option>
                      <option>Below ₹50,000</option>
                      <option>₹50,000 - ₹1,00,000</option>
                      <option>₹1,00,000 - ₹3,00,000</option>
                      <option>₹3,00,000 - ₹5,00,000</option>
                      <option>Above ₹5,00,000</option>
                      <option>Not decided yet</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Expected Timeline</label>

                    <select
                      className={inputClass}
                      name="timeline"
                      value={form.timeline}
                      onChange={updateField}
                    >
                      <option value="">Select timeline</option>
                      <option>Within 1 Month</option>
                      <option>1-3 Months</option>
                      <option>3-6 Months</option>
                      <option>More than 6 Months</option>
                      <option>Not decided yet</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Describe Your Project Requirements{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      required
                      className={`${inputClass} min-h-36 resize-y`}
                      name="description"
                      value={form.description}
                      onChange={updateField}
                      placeholder="Tell us about your business process and what you expect from the ERP system..."
                    />
                  </div>

                </div>
              </section>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* NAVIGATION BUTTONS */}
            <div className="mt-10 flex flex-col-reverse justify-between gap-4 border-t border-gray-100 pt-7 sm:flex-row">

              {step > 1 ? (
                <button
                  type="button"
                  onClick={previousStep}
                  className="rounded-lg border border-gray-300 px-8 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Previous
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-9 py-3 font-semibold text-white shadow-md transition hover:opacity-90"
                >
                  Next Step →
                </button>
              ) : (
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-9 py-3 font-semibold text-white shadow-md transition hover:opacity-90"
                >
                  Submit Requirement →
                </button>
              )}

            </div>
          </form>
        )}
      </div>

      {/* BENEFITS SECTION */}
      <div className="mx-auto mt-8 max-w-6xl bg-[#f8f9fc] px-4 py-8 sm:px-6">
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-4">

          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center justify-center text-center"
            >
              <span className="mb-4 text-4xl leading-none">
                {benefit.icon}
              </span>

              <p className="text-base font-medium text-gray-700 sm:text-lg">
                {benefit.title}
              </p>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
