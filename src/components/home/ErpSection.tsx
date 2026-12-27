"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const steps = ["Basic Info", "Modules & Features", "Project Details"];

const modules = [
  { icon: "👥", name: "HR & Payroll" },
  { icon: "📦", name: "Inventory Management" },
  { icon: "🤝", name: "CRM" },
  { icon: "💰", name: "Accounting" },
  { icon: "🏭", name: "Production Planning" },
  { icon: "🛒", name: "Purchase Management" },
  { icon: "📊", name: "Sales Management" },
  { icon: "💻", name: "Asset Management" },
  { icon: "💳", name: "Point of Sale" },
  { icon: "🏬", name: "Warehouse Management" },
  { icon: "📋", name: "Project Management" },
];

const features = [
  { icon: "📈", name: "Reports & Analytics" },
  { icon: "📱", name: "Mobile App" },
  { icon: "📷", name: "QR Code / Barcode" },
  { icon: "🔐", name: "Biometric Integration" },
  { icon: "📑", name: "GST Compliance" },
  { icon: "🛍️", name: "E-commerce Integration" },
  { icon: "💬", name: "WhatsApp Integration" },
  { icon: "🤖", name: "AI-Powered Insights" },
  { icon: "📧", name: "Email Integration" },
  { icon: "📱", name: "SMS Integration" },
  { icon: "📊", name: "Custom Dashboard" },
  { icon: "🔌", name: "API Access" },
];

const benefits = [
  { icon: "🔒", title: "100% Confidential" },
  { icon: "⚡", title: "24h Response Time" },
  { icon: "🎯", title: "Custom Solution" },
  { icon: "💬", title: "Free Consultation" },
];

const initialForm = {
  companyName: "",
  contactPerson: "",
  mobile: "",
  email: "",
  address: "",
  industry: "",
  companySize: "",
  employees: "",
  branches: "",
  currentSoftware: "",
  modules: [] as string[],
  features: [] as string[],
  launchDate: "",
  budget: "",
  description: "",
  additionalNotes: "",
};

type FormData = typeof initialForm;
type TextField = Exclude<keyof FormData, "modules" | "features">;

export default function ErpSection() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (name: TextField, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const toggleSelection = (
    type: "modules" | "features",
    name: string
  ) => {
    setForm((prev) => {
      const selected = prev[type] ?? [];

      return {
        ...prev,
        [type]: selected.includes(name)
          ? selected.filter((item) => item !== name)
          : [...selected, name],
      };
    });

    setError("");
  };

  const scrollToProgress = () => {
    requestAnimationFrame(() => {
      document.getElementById("erp-progress")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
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

      if (!/^\d{10}$/.test(form.mobile)) {
        setError("Please enter a valid 10 digit mobile number.");
        return;
      }

      if (
        form.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      ) {
        setError("Please enter a valid email address.");
        return;
      }
    }

    if (step === 2 && form.modules.length === 0) {
      setError("Please select at least one required module.");
      return;
    }

    setStep((prev) => Math.min(prev + 1, 3));
    scrollToProgress();
  };

  const previousStep = () => {
    if (submitting) return;

    setError("");
    setStep((prev) => Math.max(prev - 1, 1));
    scrollToProgress();
  };

  // FIREBASE API SUBMISSION
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    if (step < 3) {
      nextStep();
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/erp-requirements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Submission failed. Please try again."
        );
      }

      setSubmitted(true);
      scrollToProgress();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 block h-[53px] w-full rounded-[8px] border border-[#dedede] bg-transparent px-4 text-[16px] font-normal text-[#263238] outline-none placeholder:text-[#929292] focus:border-[#2563eb] focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "block text-[15px] font-normal text-[#253244]";

  const primaryButton =
    "inline-flex items-center justify-center gap-3 rounded-[9px] bg-gradient-to-r from-[#155bff] to-[#4228df] px-8 py-3.5 text-[16px] font-medium text-white transition hover:brightness-110";

  const renderOptions = (
    items: { icon: string; name: string }[],
    type: "modules" | "features"
  ) => (
    <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 md:grid-cols-3">
      {items.map((item) => {
        const selected = (form[type] ?? []).includes(item.name);

        return (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected}
            onClick={() => toggleSelection(type, item.name)}
            className={`flex min-h-[72px] items-center gap-[16px] rounded-[9px] border-2 px-[20px] py-[16px] text-left transition-colors ${
              selected
                ? "border-[#2563eb] bg-[#eaf1ff]"
                : "border-[#e1e1e1] bg-transparent hover:border-[#9bb8ff]"
            }`}
          >
            <span className="shrink-0 text-[23px] leading-none">
              {item.icon}
            </span>

            <span className="text-[16px] leading-[1.4] text-[#253244]">
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="min-h-screen bg-[#f7f8fa] px-4 pb-10 pt-8 sm:px-6">

      {/* PAGE HEADING */}
      <div className="mx-auto max-w-[960px] text-center">
        <h1 className="text-[36px] font-bold leading-tight text-[#3045ef] sm:text-[56px]">
          ERP Requirement Form 🚀
        </h1>

        <p className="mx-auto mt-4 max-w-[900px] text-[18px] leading-[1.6] text-[#475569] sm:text-[21px]">
          Tell us about your business needs and we&apos;ll create a
          customized ERP solution for you. Get a free consultation
          and quote within 24 hours!
        </p>
      </div>

      {/* STEP PROGRESS */}
      <div
        id="erp-progress"
        className="mx-auto mt-12 w-full max-w-[955px] scroll-mt-[90px]"
      >
        <div className="grid grid-cols-3">
          {steps.map((title, index) => (
            <div
              key={title}
              className="flex flex-col items-center gap-2"
            >
              <div
                className={`flex h-[44px] w-[44px] items-center justify-center rounded-full text-[18px] font-semibold ${
                  step >= index + 1
                    ? "bg-gradient-to-br from-[#155bff] to-[#4228df] text-white"
                    : "bg-[#e5e7eb] text-[#475569]"
                }`}
              >
                {index + 1}
              </div>

              <span className="text-center text-[13px] text-[#475569] sm:text-[15px]">
                {title}
              </span>
            </div>
          ))}
        </div>

        <div
          className="mt-[22px] h-[5px] w-full overflow-hidden rounded-full bg-[#e1e3e5]"
          role="progressbar"
          aria-label="Form progress"
          aria-valuemin={0}
          aria-valuemax={3}
          aria-valuenow={step}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#155bff] to-[#4228df] transition-[width] duration-300"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          />
        </div>
      </div>

      {/* MAIN FORM CARD */}
      <div className="mx-auto mt-4 max-w-[955px] rounded-[16px] bg-[#fafafa] p-5 shadow-[0_5px_25px_rgba(0,0,0,0.08)] sm:p-[35px]">

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
              ✓
            </div>

            <h2 className="text-2xl font-bold text-[#1e293b]">
              Requirement Submitted Successfully!
            </h2>

            <p className="mt-3 text-gray-600">
              Your ERP requirement has been saved successfully.
              Our team will contact you soon.
            </p>

            <button
              type="button"
              className={`${primaryButton} mt-6`}
              onClick={() => {
                setForm(initialForm);
                setStep(1);
                setSubmitted(false);
                setError("");
                setSubmitting(false);
                scrollToProgress();
              }}
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>

            {/* STEP 1: BASIC INFORMATION */}
            {step === 1 && (
              <>
                <div className="mb-7 flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[23px] font-bold text-[#2563eb]">
                    1
                  </span>

                  <h2 className="text-[25px] font-bold text-[#1e293b]">
                    Basic Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">

                  <label className={labelClass}>
                    Company Name <span className="text-red-500">*</span>
                    <input
                      className={inputClass}
                      placeholder="Enter company name"
                      value={form.companyName}
                      onChange={(e) =>
                        update("companyName", e.target.value)
                      }
                    />
                  </label>

                  <label className={labelClass}>
                    Contact Person <span className="text-red-500">*</span>
                    <input
                      className={inputClass}
                      placeholder="Full name"
                      value={form.contactPerson}
                      onChange={(e) =>
                        update("contactPerson", e.target.value)
                      }
                    />
                  </label>

                  <label className={labelClass}>
                    Mobile Number <span className="text-red-500">*</span>
                    <input
                      className={inputClass}
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10 digit mobile number"
                      value={form.mobile}
                      onChange={(e) =>
                        update("mobile", e.target.value.replace(/\D/g, ""))
                      }
                    />
                  </label>

                  <label className={labelClass}>
                    Email Address
                    <input
                      className={inputClass}
                      type="email"
                      placeholder="email@company.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </label>

                  <label className={`${labelClass} md:col-span-2`}>
                    Address
                    <input
                      className={inputClass}
                      placeholder="Full address"
                      value={form.address}
                      onChange={(e) => update("address", e.target.value)}
                    />
                  </label>

                  <label className={labelClass}>
                    Industry Type
                    <select
                      className={inputClass}
                      value={form.industry}
                      onChange={(e) => update("industry", e.target.value)}
                    >
                      <option value="">Select industry</option>
                      <option>Manufacturing</option>
                      <option>Retail &amp; E-commerce</option>
                      <option>Construction</option>
                      <option>Healthcare</option>
                      <option>Education</option>
                      <option>Wholesale &amp; Distribution</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label className={labelClass}>
                    Company Size
                    <select
                      className={inputClass}
                      value={form.companySize}
                      onChange={(e) => update("companySize", e.target.value)}
                    >
                      <option value="">Select company size</option>
                      <option>1-10 Employees</option>
                      <option>11-50 Employees</option>
                      <option>51-100 Employees</option>
                      <option>101-500 Employees</option>
                      <option>500+ Employees</option>
                    </select>
                  </label>
                </div>
              </>
            )}

            {/* STEP 2: MODULES & FEATURES */}
            {step === 2 && (
              <>
                <div className="mb-[25px] flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#dbeafe] text-[24px] font-bold text-[#2563eb]">
                    2
                  </span>

                  <h2 className="text-[24px] font-bold leading-tight text-[#1e293b] sm:text-[27px]">
                    Required Modules &amp; Features
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-x-[26px] gap-y-[24px] md:grid-cols-2">

                  <label className={labelClass}>
                    Number of Employees
                    <input
                      type="number"
                      min="0"
                      className={inputClass}
                      placeholder="e.g., 50"
                      value={form.employees}
                      onChange={(e) => update("employees", e.target.value)}
                    />
                  </label>

                  <label className={labelClass}>
                    Number of Branches
                    <input
                      type="number"
                      min="0"
                      className={inputClass}
                      placeholder="e.g., 3"
                      value={form.branches}
                      onChange={(e) => update("branches", e.target.value)}
                    />
                  </label>

                  <label className={`${labelClass} md:col-span-2`}>
                    Current Software (if any)
                    <input
                      className={inputClass}
                      placeholder="e.g., Tally, SAP, Custom software"
                      value={form.currentSoftware}
                      onChange={(e) =>
                        update("currentSoftware", e.target.value)
                      }
                    />
                  </label>
                </div>

                <div className="mt-[36px]">
                  <h3 className="mb-[20px] flex items-center gap-[12px] text-[20px] font-bold text-[#1e293b]">
                    <span className="text-[23px]">📦</span>
                    Required Modules
                  </h3>

                  {renderOptions(modules, "modules")}
                </div>

                <div className="mt-[36px]">
                  <h3 className="mb-[20px] flex items-center gap-[12px] text-[20px] font-bold text-[#1e293b]">
                    <span className="text-[23px]">⚡</span>
                    Required Features
                  </h3>

                  {renderOptions(features, "features")}
                </div>
              </>
            )}

            {/* STEP 3: PROJECT DETAILS */}
            {step === 3 && (
              <>
                <div className="mb-[25px] flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#dbeafe] text-[23px] font-bold text-[#2563eb]">
                    3
                  </span>

                  <h2 className="text-[27px] font-bold leading-tight text-[#1e293b]">
                    Project Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-x-[26px] gap-y-[26px] md:grid-cols-2">

                  <label className={labelClass}>
                    Expected Launch Date
                    <input
                      type="date"
                      className={inputClass}
                      value={form.launchDate}
                      onChange={(e) =>
                        update("launchDate", e.target.value)
                      }
                    />
                  </label>

                  <label className={labelClass}>
                    Budget Range
                    <select
                      className={inputClass}
                      value={form.budget}
                      onChange={(e) => update("budget", e.target.value)}
                    >
                      <option value="">Select budget range</option>
                      <option>Below ₹50,000</option>
                      <option>₹50,000 - ₹1,00,000</option>
                      <option>₹1,00,000 - ₹3,00,000</option>
                      <option>₹3,00,000 - ₹5,00,000</option>
                      <option>Above ₹5,00,000</option>
                      <option>Not decided yet</option>
                    </select>
                  </label>

                  <label className={`${labelClass} md:col-span-2`}>
                    Special Requirements
                    <textarea
                      className={`${inputClass} h-[130px] resize-y py-4`}
                      placeholder="Describe your specific requirements, pain points, or any special features you need..."
                      value={form.description}
                      onChange={(e) =>
                        update("description", e.target.value)
                      }
                    />
                  </label>

                  <label className={`${labelClass} md:col-span-2`}>
                    Additional Notes
                    <textarea
                      className={`${inputClass} h-[105px] resize-y py-4`}
                      placeholder="Any other information you'd like to share..."
                      value={form.additionalNotes}
                      onChange={(e) =>
                        update("additionalNotes", e.target.value)
                      }
                    />
                  </label>
                </div>

                {/* COMPLETE PROJECT SUMMARY */}
                <div className="mt-[40px] rounded-[14px] border border-[#d4e4f4] bg-gradient-to-r from-[#eaf4fc] to-[#e8ecf8] p-[26px]">

                  <h3 className="mb-[22px] flex items-center gap-[12px] text-[20px] font-bold text-[#1e293b]">
                    <span className="text-[25px]">📋</span>
                    Complete Project Summary
                  </h3>

                  <div className="grid grid-cols-1 gap-x-[24px] gap-y-[14px] text-[15px] leading-[1.4] text-[#334155] md:grid-cols-2">

                    <div>
                      <p>Company Details:</p>
                      <p>🏢 {form.companyName || "Not specified"}</p>
                      <p>👤 {form.contactPerson || "Not specified"}</p>
                      <p>📱 {form.mobile || "Not specified"}</p>
                      {form.email && <p>📧 {form.email}</p>}
                      {form.address && <p>📍 {form.address}</p>}
                    </div>

                    <div>
                      <p>Business Info:</p>
                      <p>🏭 {form.industry || "Not specified"}</p>
                      <p>👥 Employees: {form.employees || "Not specified"}</p>
                      <p>🏛️ Branches: {form.branches || "Not specified"}</p>
                      {form.companySize && <p>{form.companySize}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <p>Current Software:</p>
                      <p>🖥️ {form.currentSoftware || "Not specified"}</p>
                    </div>

                    <div className="md:col-span-2">
                      <p>Selected Modules ({form.modules.length}):</p>
                      <p className="break-words">
                        {form.modules.join(", ") || "None selected"}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <p>Selected Features ({form.features.length}):</p>
                      <p className="break-words">
                        {form.features.join(", ") || "None selected"}
                      </p>
                    </div>

                    <div>
                      <p>Launch Date:</p>
                      <p>
                        🗓️{" "}
                        {form.launchDate
                          ? form.launchDate.split("-").reverse().join("/")
                          : "Not specified"}
                      </p>
                    </div>

                    <div>
                      <p>Budget:</p>
                      <p>💰 {form.budget || "Not specified"}</p>
                    </div>

                    {form.description && (
                      <div className="md:col-span-2">
                        <p>Special Requirements:</p>
                        <p className="whitespace-pre-wrap break-words">
                          {form.description}
                        </p>
                      </div>
                    )}

                    {form.additionalNotes && (
                      <div className="md:col-span-2">
                        <p>Additional Notes:</p>
                        <p className="whitespace-pre-wrap break-words">
                          {form.additionalNotes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p
                role="alert"
                className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* THIRD STEP BUTTONS */}
            {step === 3 ? (
              <div className="mt-[34px] flex flex-wrap items-center justify-between gap-4 border-t border-[#e1e1e1] pt-[25px]">

                <button
                  type="button"
                  disabled={submitting}
                  onClick={previousStep}
                  className="inline-flex items-center gap-3 rounded-[9px] bg-[#eef0f2] px-[26px] py-[14px] text-[16px] text-[#334155] transition hover:bg-[#e2e5e9] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                  Previous
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-3 rounded-[9px] bg-gradient-to-r from-[#00b53d] to-[#00865f] px-[34px] py-[15px] text-[16px] font-medium text-white shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting
                    ? "Submitting..."
                    : "Submit Requirement with All Details"}

                  {!submitting && (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  )}
                </button>
              </div>
            ) : (
              <>
                {/* NEXT BUTTON */}
                <div className="mt-[34px] flex justify-end">
                  <button
                    type="button"
                    className={primaryButton}
                    onClick={nextStep}
                  >
                    {step === 1
                      ? "Next: Modules & Features"
                      : "Next: Project Details"}

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>

                {/* PREVIOUS BUTTON */}
                {step > 1 && (
                  <div className="mt-[34px] border-t border-[#e1e1e1] pt-[25px]">
                    <button
                      type="button"
                      onClick={previousStep}
                      className="inline-flex items-center gap-3 rounded-[9px] bg-[#eef0f2] px-[26px] py-[14px] text-[16px] text-[#334155] transition hover:bg-[#e2e5e9]"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                      Previous
                    </button>
                  </div>
                )}
              </>
            )}
          </form>
        )}
      </div>

      {/* BENEFITS BELOW FORM */}
      <div className="mx-auto mt-8 max-w-[1200px] bg-[#f7f8fa] px-4 py-8">
        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center text-center"
            >
              <span className="mb-3 text-[36px]">
                {benefit.icon}
              </span>

              <p className="text-[17px] text-[#334155]">
                {benefit.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}