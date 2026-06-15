type Project = {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
};

const projects: Project[] = [
  {
    title: "Healthcare E-Commerce Platform",
    description:
      "A full-featured medical e-commerce application with product catalog, cart, and checkout flows built for multiple user roles.",
    highlights: [
      "Implemented Role-Based Access Control (RBAC) to manage permissions for admins, doctors, and patients.",
      "Used RTK Query for efficient server-state management and caching of product and order data.",
      "Designed a fully responsive UI with Tailwind CSS, including accessible form flows validated with Formik & Yup.",
    ],
    tags: ["React.js", "RTK Query", "Tailwind CSS", "RBAC", "Formik", "Yup"],
  },
  {
    title: "Hotel Booking System",
    description:
      "An end-to-end hotel reservation platform with room browsing, availability management, and secure online payments.",
    highlights: [
      "Built the backend with Django, exposing REST APIs consumed by a vanilla JavaScript frontend.",
      "Integrated Razorpay payment gateway for seamless and secure booking transactions.",
      "Developed admin dashboard for managing room inventory, reservations, and guest records.",
    ],
    tags: ["Django", "JavaScript", "REST APIs", "Razorpay"],
  },
  {
    title: "Real Estate Management Platform",
    description:
      "A multi-portal real estate solution serving buyers, sellers, and admins through dedicated role-based dashboards.",
    highlights: [
      "Built separate portals for buyers, sellers, and admins using React.js with role-based routing and access control.",
      "Managed complex UI state across property listings, filters, and user profiles with Redux.",
      "Designed rich, data-dense interfaces using Material UI components, including tables, modals, and data grids.",
    ],
    tags: ["React.js", "Material UI", "Redux", "REST APIs", "RBAC"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Projects
        </h2>
        <div className="w-12 h-1 bg-indigo-600 mb-10" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <h3 className="text-base font-semibold text-gray-900 dark:text-white leading-snug">
                {project.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-1.5 flex-1">
                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed"
                  >
                    <span className="text-indigo-400 mt-0.5 shrink-0">▸</span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-700">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-full border border-indigo-100 dark:border-indigo-900"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
