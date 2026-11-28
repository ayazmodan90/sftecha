
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiFigma,
} from "react-icons/si";

import {
  FaMobileAlt,
  FaPalette,
  FaUsers,
  FaAws,
} from "react-icons/fa";

export default function Technologies() {
  const technologyGroups = [
    {
      title: "Frontend Development",
      icon: SiReact,
      color: "#60a5fa",
      technologies: [
        { name: "React.js", icon: SiReact, color: "#222222" },
        { name: "Next.js", icon: SiNextdotjs, color: "#222222" },
        { name: "TypeScript", icon: SiTypescript, color: "#2563eb" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      ],
    },
    {
      title: "Backend & Databases",
      icon: SiNodedotjs,
      color: "#00b85c",
      technologies: [
        { name: "Node.js", icon: SiNodedotjs, color: "#00b85c" },
        { name: "Python", icon: SiPython, color: "#2563eb" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#6478a5" },
        { name: "MongoDB", icon: SiMongodb, color: "#16a34a" },
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: FaAws,
      color: "#f59e0b",
      technologies: [
        { name: "AWS", icon: FaAws, color: "#f59e0b" },
        { name: "Docker", icon: SiDocker, color: "#2563eb" },
        { name: "Kubernetes", icon: SiKubernetes, color: "#3b82f6" },
        { name: "Git", icon: SiGit, color: "#f05032" },
      ],
    },
    {
      title: "UI/UX Design",
      icon: SiFigma,
      color: "#a855f7",
      technologies: [
        { name: "Figma", icon: SiFigma, color: "#a855f7" },
        { name: "Responsive Design", icon: FaMobileAlt, color: "#64748b" },
        { name: "Prototyping", icon: FaPalette, color: "#f59e0b" },
        { name: "User Testing", icon: FaUsers, color: "#6b46a1" },
      ],
    },
  ];

  return (
    <>
      {/* Technologies Section */}
      <section
        id="technologies"
        className="bg-[#f8fafc] px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-[1550px]">

          {/* Section Heading */}
          <div className="text-center">

            <div className="mb-5 inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-medium text-blue-600">
              Our Tech Stack
            </div>

            <h2 className="text-4xl font-bold text-[#111827] sm:text-5xl">
              Cutting-Edge Technologies
            </h2>

            <p className="mt-5 text-lg text-gray-600 sm:text-xl">
              We leverage modern tools and frameworks to build robust, scalable solutions
            </p>

          </div>

          {/* Technology Cards */}
          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">

            {technologyGroups.map((group) => {
              const HeadingIcon = group.icon;

              return (
                <div
                  key={group.title}
                  className="min-h-[425px] rounded-2xl border border-gray-200 bg-white px-7 py-7 shadow-[0_2px_4px_rgba(0,0,0,0.10)]"
                >

                  {/* Card Heading */}
                  <div className="flex min-h-[76px] items-start gap-5">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                      <HeadingIcon
                        size={22}
                        color={group.color}
                      />
                    </div>

                    <h3 className="text-[23px] font-semibold leading-8 text-gray-900">
                      {group.title}
                    </h3>

                  </div>

                  {/* Technology List */}
                  <div className="mt-5">

                    {group.technologies.map((tech, index) => {
                      const TechIcon = tech.icon;

                      return (
                        <div
                          key={tech.name}
                          className={`flex items-center gap-4 py-5 ${
                            index !== group.technologies.length - 1
                              ? "border-b border-gray-100"
                              : ""
                          }`}
                        >

                          {/* Technology Icon */}
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100">
                            <TechIcon
                              size={20}
                              color={tech.color}
                            />
                          </div>

                          {/* Technology Name */}
                          <p className="text-lg text-gray-700">
                            {tech.name}
                          </p>

                        </div>
                      );
                    })}

                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Technology CTA Section */}
      <section className="bg-white px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-[1550px]">

          <div className="rounded-[22px] bg-gradient-to-r from-blue-600 to-purple-700 px-8 py-14 text-white sm:px-16 sm:py-16">

            <div className="mx-auto max-w-[1150px]">

              <h2 className="text-3xl font-semibold sm:text-[40px]">
                Ready to Build Something Amazing?
              </h2>

              <p className="mt-4 max-w-[800px] text-lg leading-8 text-blue-50 sm:text-[22px]">
                Our team of experts is ready to transform your vision into reality
                using the best technologies available.
              </p>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}
