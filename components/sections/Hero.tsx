import { Icon } from "@iconify/react";
import Button from "@/components/ui/Button";
import StatCard from "@/components/ui/StatCard";
import SocialLinks from "@/components/ui/SocialLinks";
import DeveloperIllustration from "./DeveloperIllustration";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#0a0a0f] overflow-hidden flex flex-col"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-48 -left-48 w-[500px] h-[500px] rounded-full
                        bg-indigo-900/20 blur-[120px]"
        />
        <div
          className="absolute top-16 -right-48 w-[400px] h-[400px] rounded-full
                        bg-purple-900/18 blur-[100px]"
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-72
                        bg-indigo-900/10 blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(99,102,241,1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* ── Main two-column content ── */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-6 py-24 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center w-full">
          {/* Left – text */}
          <div className="flex flex-col order-2 lg:order-1">
            {/* Availability badge */}
            <div
              className="inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-full
                            bg-emerald-500/10 border border-emerald-500/25 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full
                                 bg-emerald-400 opacity-75"
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[11px] font-mono tracking-[0.14em] text-emerald-300 uppercase font-medium">
                Available for Frontend Roles
              </span>
            </div>

            {/* Hello */}
            <p className="text-xs font-mono text-indigo-400 tracking-[0.28em] uppercase mb-3">
              Hello, I&apos;m
            </p>

            {/* Name */}
            <h1
              className="text-5xl sm:text-6xl lg:text-[5.5rem] font-black text-white
                           leading-[0.92] mb-5 tracking-tight"
            >
              Dhriti
              <br />
              Midha
            </h1>

            {/* Sub-heading */}
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-300 mb-6">
              React &amp;{" "}
              <span
                className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400
                               bg-clip-text text-transparent"
              >
                Next.js Developer
              </span>
            </h2>

            {/* Description */}
            <p className="text-gray-400 text-base max-w-md mb-8 leading-relaxed">
              Frontend Developer with{" "}
              <span className="text-indigo-300 font-medium">2+ years</span> of
              experience building scalable, accessible web applications using{" "}
              <span className="text-white/80">React</span>,{" "}
              <span className="text-white/80">Next.js</span>, and{" "}
              <span className="text-white/80">TypeScript</span>.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button href="/dhriti_resume.pdf" download icon="lucide:download">
                Download Resume
              </Button>
              <Button href="#projects" variant="outline" iconRight="lucide:arrow-right">
                View My Work
              </Button>
            </div>

            {/* Social links */}
            <SocialLinks />
          </div>

          {/* Right – illustration */}
          <div className="order-1 lg:order-2 flex justify-center">
            <DeveloperIllustration />
          </div>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            icon={<Icon icon="lucide:clock" className="w-6 h-6" />}
            value="2+"
            label="Years of Experience"
          />
          <StatCard
            icon={<Icon icon="lucide:layers" className="w-6 h-6" />}
            value="3+"
            label="Domains Worked"
          />
          <StatCard
            icon={<Icon icon="lucide:rocket" className="w-6 h-6" />}
            value="7+"
            label="Production Features Delivered"
          />
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <a
        href="#about"
        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center
                   gap-2 text-gray-600 hover:text-gray-400 transition-colors duration-200 group"
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-mono tracking-[0.22em] uppercase">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-current flex justify-center pt-1.5">
          <div className="w-0.5 h-1.5 bg-current rounded-full scroll-wheel" />
        </div>
        <svg
          className="w-4 h-4 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </a>
    </section>
  );
}
