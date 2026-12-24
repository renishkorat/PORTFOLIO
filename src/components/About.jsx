function About() {
  const services = [
    {
      title: "Frontend Development",
      description:
        "I build modern, responsive user interfaces with React.js, Next.js, TypeScript, Tailwind CSS and Bootstrap.",
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="18" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      title: "Backend & REST APIs",
      description:
        "I develop scalable server-side logic and RESTful APIs using Node.js and Express.js.",
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="7" rx="2" />
          <rect x="2" y="14" width="20" height="7" rx="2" />
          <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
          <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
        </svg>
      ),
    },
    {
      title: "Database & Architecture",
      description:
        "I design NoSQL schemas and manage application data cleanly with MongoDB, Mongoose, JavaScript and C.",
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
    },
  ];

  const profileFacts = [
    { label: "Role", value: "MERN Stack Dev" },
    { label: "Education", value: "BSc.IT Student" },
    { label: "Location", value: "Ahmedabad, Gujarat" },
    { label: "Availability", value: "Open to Projects" },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="font-mono-tech mb-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
            01 / Introduction
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </div>

        {/* Top Bento Row */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Main Bio Bento Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono-tech text-xs text-cyan-300">
              Who I Am
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              I&apos;m <span className="text-cyan-400">Renish Korat</span>
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              I&apos;m a BSc.IT student and MERN Stack Developer focused on
              building complete, responsive web applications from clean UI to
              reliable backend APIs and databases.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              I work across MongoDB, Express.js, React.js, Next.js, Node.js,
              TypeScript and Tailwind CSS to deliver smooth experiences on
              every screen size.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "MongoDB",
                "Express.js",
                "React.js",
                "Next.js",
                "Node.js",
                "TypeScript",
                "Tailwind CSS",
                "REST API",
              ].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-slate-950/70 px-3 py-1.5 font-mono-tech text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick Snapshot Bento Card */}
          <div className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono-tech text-xs text-indigo-300">
                Quick Snapshot
              </div>

              <div className="space-y-3.5">
                {profileFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3"
                  >
                    <span className="text-xs text-slate-400 sm:text-sm">
                      {fact.label}
                    </span>
                    <span className="text-right text-xs font-semibold text-cyan-300 sm:text-sm">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
            >
              Let&apos;s Connect →
            </a>
          </div>
        </div>

        {/* Services Bento Cards */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="glass-card glass-card-hover group rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:border-cyan-300/60">
                {service.icon}
              </div>

              <h3 className="text-lg font-bold text-white sm:text-xl">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-7 text-slate-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
