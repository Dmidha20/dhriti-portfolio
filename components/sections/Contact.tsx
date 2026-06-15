export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 px-6 max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Get In Touch
      </h2>
      <div className="w-12 h-1 bg-indigo-600 mx-auto mb-6" />
      <p className="text-gray-600 dark:text-gray-400 mb-10">
        I&apos;m currently open to new opportunities. Whether you have a
        question, a project idea, or just want to say hi — my inbox is always
        open.
      </p>

      <form className="text-left space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Tell me about your project..."
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Send Message
        </button>
      </form>

      <div className="mt-12 flex justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
        <a href="https://github.com" className="hover:text-indigo-500 transition-colors">
          GitHub
        </a>
        <a href="https://linkedin.com" className="hover:text-indigo-500 transition-colors">
          LinkedIn
        </a>
        <a href="mailto:dhritimidha98@gmail.com" className="hover:text-indigo-500 transition-colors">
          Email
        </a>
      </div>
    </section>
  );
}
