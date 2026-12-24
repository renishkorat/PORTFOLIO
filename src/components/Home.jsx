import renish from "../assets/renish.png";

function Home() {
  const highlights = [
    { label: "Projects", value: "3+ Apps" },
    { label: "Base", value: "Ahmedabad, IN" },
  ];

  const coreBadges = ["MongoDB", "Express.js", "React", "Node.js"];

  return (
    <section
      id="home"
      className="tech-grid-bg relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* Ambient Cyan & Indigo Glows */}
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-[110px] sm:h-80 sm:w-80" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-[120px] sm:h-80 sm:w-80" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Hero Content */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            Welcome to my portfolio
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Renish Korat
            </span>
          </h1>

          <h2 className="mt-3 flex items-center justify-center gap-2.5 text-xl font-bold text-slate-200 sm:mt-4 sm:text-2xl lg:justify-start lg:text-3xl">
            <span className="font-mono-tech text-cyan-400">&lt;/&gt;</span>
            MERN Stack Developer
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base lg:mx-0">
            I&apos;m a BSc.IT student and MERN Stack Developer passionate about
            building full-stack, responsive and scalable web applications using
            MongoDB, Express.js, React, Next.js and Node.js.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
            <a
              href="Renish_Korat_Resume.pdf"
              download="Renish_Korat_Resume"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.55)] transition hover:brightness-110 sm:text-base"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-300 sm:text-base"
            >
              View Projects
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="https://github.com/renishkorat"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/5 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:border-cyan-400/60 hover:bg-cyan-400/15 sm:text-base"
            >
              GitHub ↗
            </a>
          </div>

          {/* Bento Quick Stats */}
          <div className="mx-auto mt-9 grid max-w-md grid-cols-2 gap-3 sm:gap-4 lg:mx-0">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-2xl px-3 py-3 text-center sm:px-4 sm:py-3.5 lg:text-left"
              >
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Bento Glass Profile Card */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="glass-card relative w-full max-w-[340px] rounded-3xl p-6 text-center sm:max-w-[380px] sm:p-7">
            {/* Top Subtle Window Bar */}
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              </div>
              <span className="font-mono-tech text-xs text-cyan-300/90">
                developer.tsx
              </span>
            </div>

            {/* Avatar Ring */}
            <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-cyan-300 p-[3px] shadow-[0_0_50px_-10px_rgba(34,211,238,0.45)] sm:h-60 sm:w-60">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#091124]">
                <img
                  src={renish}
                  alt="Renish Korat"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Role Summary */}
            <div className="mt-5">
              <h3 className="text-lg font-bold text-white">Renish Korat</h3>
              <p className="mt-0.5 text-xs font-medium text-cyan-300 sm:text-sm">
                MERN Stack Developer
              </p>
            </div>

            {/* Tech Pill Dock (Overflow-safe on all mobile widths) */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {coreBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-cyan-400/25 bg-slate-950/80 px-2.5 py-1 font-mono-tech text-xs font-medium text-cyan-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
