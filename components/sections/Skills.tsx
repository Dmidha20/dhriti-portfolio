type SkillCategory = {
  label: string;
  color: string;
  skills: string[];
};

const categories: SkillCategory[] = [
  {
    label: "Frontend",
    color: "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    label: "State & API",
    color: "bg-violet-50 dark:bg-violet-950/40 border-violet-100 dark:border-violet-900",
    skills: ["Redux", "Redux-Saga", "RTK Query", "TanStack Query", "REST APIs"],
  },
  {
    label: "Other",
    color: "bg-sky-50 dark:bg-sky-950/40 border-sky-100 dark:border-sky-900",
    skills: ["Formik", "Yup", "Django", "Git", "Postman"],
  },
];

const badgeColor: Record<string, string> = {
  Frontend:
    "bg-white dark:bg-gray-800 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300",
  "State & API":
    "bg-white dark:bg-gray-800 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300",
  Other:
    "bg-white dark:bg-gray-800 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300",
};

const dotColor: Record<string, string> = {
  Frontend: "bg-indigo-500",
  "State & API": "bg-violet-500",
  Other: "bg-sky-500",
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Skills
        </h2>
        <div className="w-12 h-1 bg-indigo-600 mb-10" />

        <div className="grid gap-6">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className={`rounded-2xl border p-6 ${cat.color}`}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className={`w-2.5 h-2.5 rounded-full ${dotColor[cat.label]}`} />
                <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-700 dark:text-gray-300">
                  {cat.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 border rounded-full text-sm font-medium ${badgeColor[cat.label]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
