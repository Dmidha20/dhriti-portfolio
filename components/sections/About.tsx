export default function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 px-6 max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        About Me
      </h2>
      <div className="w-12 h-1 bg-indigo-600 mb-10" />

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I&apos;m a frontend-focused developer with 2+ years of experience
            building production-grade web applications using React and Next.js.
          </p>
          <p>
            I care deeply about performance, clean architecture, and developer
            experience. I enjoy turning complex problems into simple, elegant,
            and intuitive interfaces.
          </p>
          <p>
           My work mainly focuses on building responsive interfaces, integrating REST APIs, managing complex frontend state, and improving user experience across business-critical applications.
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 space-y-3 text-sm">
          {[
            ["Name", "Dhriti Midha"],
            ["Experience", "2+ Years"],
            ["Location", "India"],
            ["Availability", "Open to Opportunities"],
            ["Email", "dhritimidha98@gmail.com"],
          ].map(([label, value]) => (
            <div key={label} className="flex gap-2 min-w-0">
              <span className="font-semibold text-gray-700 dark:text-gray-300 shrink-0 min-w-[110px]">
                {label}:
              </span>
              <span className="text-gray-600 dark:text-gray-400 break-all min-w-0">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
