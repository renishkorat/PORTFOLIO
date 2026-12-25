import { useEffect, useState } from "react";

const NAV_LINKS = [
  { name: "Home", id: "home", href: "#home" },
  { name: "About", id: "about", href: "#about" },
  { name: "Skills", id: "skills", href: "#skills" },
  { name: "Projects", id: "projects", href: "#projects" },
  { name: "Contact", id: "contact", href: "#contact" },
];

function Header() {
  const [activeLink, setActiveLink] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matched = NAV_LINKS.find((item) => item.id === entry.target.id);
            if (matched) {
              setActiveLink(matched.name);
            }
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (name) => {
    setActiveLink(name);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#060B18]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick("Home")}
            className="group inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white sm:text-xl"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 font-mono-tech text-sm font-bold text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.2)] transition group-hover:border-cyan-300/60">
              RK
            </span>
            <span>
              Renish<span className="text-cyan-400">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-slate-900/70 p-1.5 backdrop-blur-md md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeLink === item.name;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item.name)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                      : "text-slate-300 hover:bg-white/5 hover:text-cyan-300"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="Renish_Korat_Resume.pdf"
              download="Renish_Korat_Resume"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300 hover:bg-cyan-400/20"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Resume
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300 md:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Side Drawer Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
        className={`fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm transition-all duration-300 md:hidden ${
          mobileMenuOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Side Drawer */}
      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={`fixed top-0 left-0 z-50 flex h-dvh w-[min(82vw,320px)] flex-col border-r border-white/10 bg-[#070D1D]/95 shadow-[18px_0_45px_rgba(2,6,23,0.75)] backdrop-blur-2xl transition-all duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "visible translate-x-0" : "invisible pointer-events-none -translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <a
            href="#home"
            onClick={() => handleNavClick("Home")}
            className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 font-mono-tech text-xs font-bold text-cyan-300">
              RK
            </span>
            <span>
              Renish<span className="text-cyan-400">.</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav
          aria-label="Mobile navigation links"
          className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-5"
        >
          {NAV_LINKS.map((item, index) => {
            const isActive = activeLink === item.name;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.name)}
                className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "border border-cyan-400/35 bg-gradient-to-r from-cyan-400/20 to-indigo-500/20 text-cyan-300"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.name}</span>
                <span className="font-mono-tech text-xs text-slate-500">
                  0{index + 1}
                </span>
              </a>
            );
          })}

          <div className="mt-auto grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
            <a
              href="Renish_Korat_Resume.pdf"
              download="Renish_Korat_Resume"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-3 py-2.5 text-sm font-semibold text-slate-950"
            >
              Resume
            </a>
            <a
              href="https://github.com/renishkorat"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2.5 text-sm font-semibold text-slate-200"
            >
              GitHub ↗
            </a>
          </div>
        </nav>
      </aside>
    </>
  );
}

export default Header;
