const experiences = [
  {
    role: "Software Engineer — Frontend Developer",
    company: "SyncGlob Pvt. Ltd.",
    period: "Mar 2024 – May 2026",
    type: "Full-time",
    description: [
      "Architected and delivered production-grade features across healthcare, hotel booking, and real estate platforms using React.js, Redux, and RTK Query.",
      "Implemented role-based access control (RBAC), multi-step form flows with Formik & Yup, and optimised data-fetching pipelines with TanStack Query.",
      "Worked closely with backend engineers to integrate REST APIs, participated in sprint planning discussions and supported junior team members during frontend tasks on React best practices and code review processes.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "SyncGlob Private Limited",
    period: "Dec 2023 – Feb 2024",
    type: "Internship",
    description: [
      "Developed responsive UI components using React.js, translating Figma designs into pixel-accurate, accessible interfaces.",
      "Integrated REST APIs and gained hands-on experience with Redux for client-side state management across multiple screens.",
      "Contributed to bug fixes and component refactoring, improving reusability and reducing duplicate code across the codebase.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Experience
      </h2>
      <div className="w-12 h-1 bg-indigo-600 mb-10" />

      <div className="relative border-l-2 border-gray-200 dark:border-gray-700 pl-6 md:pl-8 space-y-10 md:space-y-12">
        {experiences.map((exp) => (
          <div key={exp.role} className="relative">
            {/* Timeline dot */}
            <span className="absolute -left-[33px] md:-left-[41px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white dark:border-gray-950" />

            {/* Header */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {exp.role}
              </h3>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400">
                {exp.type}
              </span>
            </div>

            <p className="text-indigo-500 font-medium text-sm mb-1">{exp.company}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mb-5">
              {exp.period}
            </p>

            {/* Bullet points */}
            <ul className="space-y-2.5">
              {exp.description.map((point) => (
                <li
                  key={point}
                  className="flex gap-2.5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed"
                >
                  <span className="text-indigo-500 mt-0.5 shrink-0">▸</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
