import github from "../assets/github.svg";
import gmail from "../assets/gmail.svg";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040812]/90 px-4 py-10 text-slate-200 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Footer Main */}
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          {/* Logo and Description */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 font-mono-tech text-xs font-bold text-cyan-300">
                RK
              </span>
              <span>
                Renish<span className="text-cyan-400">.</span>
              </span>
            </a>

            <p className="mt-2.5 text-sm text-slate-400">
              Building modern, scalable full-stack web apps with the MERN stack.
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium"
          >
            <a href="#home" className="text-slate-300 transition hover:text-cyan-300">
              Home
            </a>
            <a href="#about" className="text-slate-300 transition hover:text-cyan-300">
              About
            </a>
            <a href="#skills" className="text-slate-300 transition hover:text-cyan-300">
              Skills
            </a>
            <a href="#projects" className="text-slate-300 transition hover:text-cyan-300">
              Projects
            </a>
            <a href="#contact" className="text-slate-300 transition hover:text-cyan-300">
              Contact
            </a>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/renishkorat"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              <img src={github} alt="GitHub" width="22" height="22" className="invert" />
            </a>

            <a
              href="mailto:koratrenish350@gmail.com"
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              <img src={gmail} alt="Email" width="22" height="22" className="invert" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-7 border-t border-white/10" />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Renish Korat. All rights reserved.</p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/70 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
