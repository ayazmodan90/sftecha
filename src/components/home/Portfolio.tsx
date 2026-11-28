
"use client";

import { useState } from "react";

const categories = [
  "All",
  "Website",
  "App",
  "Digital Marketing",
  "Database",
  "Graphics",
  "Social Media",
];

const projects = [
  {
    name: "Digital Waala",
    description: "High Court advocate services and cyber cafe solutions.",
    category: "Website",
    logo: "DIGITAL WAALA",
  },
  {
    name: "DumperBook",
    description: "Online platform for managing dumpers and transport records.",
    category: "Website",
    logo: "DUMPERBOOK",
  },
  {
    name: "SAF ID Card Software",
    description: "Smart ID card creation and bulk data management system.",
    category: "Website",
    logo: "SAF ID",
  },
  {
    name: "Royal Bites",
    description: "Online restaurant website with food ordering experience.",
    category: "Website",
    logo: "ROYAL BITES",
  },
  {
    name: "Ironcore Fitness",
    description: "Modern fitness website for gym programs and memberships.",
    category: "Website",
    logo: "IRONCORE",
  },
  {
    name: "ShopEase",
    description: "Online shopping platform with product categories.",
    category: "App",
    logo: "SHOPEASE",
  },
  {
    name: "Travel Explorer",
    description: "Travel booking and destination discovery application.",
    category: "App",
    logo: "TRAVEL",
  },
  {
    name: "Food Delivery App",
    description: "Food ordering application with restaurant listings.",
    category: "App",
    logo: "FOOD APP",
  },
  {
    name: "Task Manager",
    description: "Application for managing daily tasks and productivity.",
    category: "App",
    logo: "TASK",
  },
  {
    name: "Smart Attendance",
    description: "Digital attendance management application.",
    category: "App",
    logo: "ATTENDANCE",
  },
  {
    name: "Digital Growth",
    description: "Digital marketing strategy for business growth.",
    category: "Digital Marketing",
    logo: "GROWTH",
  },
  {
    name: "Brand Boost",
    description: "Online brand promotion and marketing campaign.",
    category: "Digital Marketing",
    logo: "BRAND BOOST",
  },
  {
    name: "Market Pro",
    description: "Marketing solutions for online businesses.",
    category: "Digital Marketing",
    logo: "MARKET PRO",
  },
  {
    name: "Social Campaign",
    description: "Social advertising and campaign management.",
    category: "Digital Marketing",
    logo: "CAMPAIGN",
  },
  {
    name: "Business Connect",
    description: "Digital marketing for business visibility.",
    category: "Digital Marketing",
    logo: "CONNECT",
  },
  {
    name: "Inventory Database",
    description: "Database system for managing stock and inventory.",
    category: "Database",
    logo: "INVENTORY",
  },
  {
    name: "Student Records",
    description: "Student information and academic record management.",
    category: "Database",
    logo: "STUDENTS",
  },
  {
    name: "Customer Manager",
    description: "Customer records and business data management.",
    category: "Database",
    logo: "CUSTOMERS",
  },
  {
    name: "Hospital Records",
    description: "Structured database for hospital information.",
    category: "Database",
    logo: "HOSPITAL",
  },
  {
    name: "Employee System",
    description: "Employee records and staff management database.",
    category: "Database",
    logo: "EMPLOYEE",
  },
  {
    name: "Creative Studio",
    description: "Visual branding and graphic design solutions.",
    category: "Graphics",
    logo: "CREATIVE",
  },
  {
    name: "Business Logo Pack",
    description: "Logo designs for modern businesses and startups.",
    category: "Graphics",
    logo: "LOGO DESIGN",
  },
  {
    name: "Social Posters",
    description: "Creative posters for marketing and promotion.",
    category: "Graphics",
    logo: "POSTERS",
  },
  {
    name: "Brand Identity",
    description: "Complete brand identity and visual design.",
    category: "Graphics",
    logo: "IDENTITY",
  },
  {
    name: "Product Designs",
    description: "Product graphics and promotional creatives.",
    category: "Graphics",
    logo: "PRODUCT",
  },
  {
    name: "SAF Social",
    description: "Social media management and content planning.",
    category: "Social Media",
    logo: "SAF SOCIAL",
  },
  {
    name: "Insta Growth",
    description: "Instagram content and audience engagement strategy.",
    category: "Social Media",
    logo: "INSTA",
  },
  {
    name: "Facebook Campaign",
    description: "Facebook page promotion and campaign management.",
    category: "Social Media",
    logo: "FACEBOOK",
  },
  {
    name: "Content Creator",
    description: "Social media content planning and creation.",
    category: "Social Media",
    logo: "CONTENT",
  },
  {
    name: "Social Branding",
    description: "Social branding and visual identity management.",
    category: "Social Media",
    logo: "BRANDING",
  },
  {
    name: "Property Finder",
    description: "Website for property listings and real estate search.",
    category: "Website",
    logo: "PROPERTY",
  },
  {
    name: "EduPortal",
    description: "Educational website for courses and learning resources.",
    category: "Website",
    logo: "EDUPORTAL",
  },
  {
    name: "Finance Dashboard",
    description: "Financial dashboard for business data and reports.",
    category: "App",
    logo: "FINANCE",
  },
  {
    name: "Business CRM",
    description: "Customer relationship and business management solution.",
    category: "Database",
    logo: "CRM",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section id="portfolio" className="bg-white px-5 py-20 sm:px-8">

      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-5xl font-bold text-blue-600 sm:text-6xl">
            Our Portfolio
          </h2>

          <p className="mt-5 text-lg text-gray-600 sm:text-xl">
            Explore our work across websites, apps, marketing, design, and more.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-6 py-3 text-base font-semibold transition ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Projects Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProjects.map((project, index) => (
            <div
              key={project.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >

              {/* Project Image / Logo Area */}
              <div className="flex h-[230px] items-center justify-center border-b border-gray-100 bg-white p-8">

                <span className="text-center text-3xl font-bold tracking-wide text-blue-700">
                  {project.logo}
                </span>

              </div>

              {/* Project Information */}
              <div className="p-6">

                <h3 className="text-xl font-semibold text-gray-900">
                  {project.name}
                </h3>

                <p className="mt-3 line-clamp-2 min-h-[48px] text-base leading-6 text-gray-600">
                  {project.description}
                </p>

                {/* Category */}
                <div className="mt-5">
                  <span className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-600">
                    {project.category}
                  </span>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Project Count */}
        <p className="mt-10 text-center text-gray-500">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

      </div>

    </section>
  );
}
