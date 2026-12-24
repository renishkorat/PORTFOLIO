import github from "../assets/github.svg";
import managment from "../assets/managment-system.png";
import Ecommerce from "../assets/ecommerce.png";
import portfolio from "../assets/portfolio.png";

function Projects() {
  const projects = [
    {
      title: "Shopease E-Commerce Website",
      tag: "Web App",
      description:
        "A modern e-commerce website with a clean layout, product browsing, wishlist and shopping cart functionality.",
      image: Ecommerce,
      repository: "https://github.com/renishkorat/shopease",
    },
    {
      title: "Project Managment system",
      tag: "React App",
      description:
        "A full-stack MERN-based Project Management System designed to manage projects, assign tasks, track progress, and streamline team collaboration.",
      image: managment,
      repository: "https://github.com/renishkorat/project-managment",
    },
    {
      title: "Portfolio Website",
      tag: "Responsive UI",
      description:
        "A responsive personal portfolio showcasing my skills, projects and frontend development experience.",
      image: portfolio,
      repository: "https://github.com/renishkorat/PORTFOLIO",
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full bg-indigo-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="font-mono-tech mb-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
            03 / Selected Work
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            A showcase of responsive web applications and full-stack builds with
            source code on GitHub.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl p-4 sm:p-5"
            >
              {/* Project Preview Image */}
              <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="absolute left-3 top-3 rounded-lg border border-cyan-400/30 bg-[#060B18]/85 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-cyan-300 backdrop-blur-md">
                  {project.tag}
                </span>
                <span className="absolute right-3 top-3 rounded-lg border border-white/10 bg-[#060B18]/80 px-2 py-1 font-mono-tech text-[11px] text-slate-300 backdrop-blur-md">
                  0{index + 1}
                </span>
              </div>

              {/* Project Details */}
              <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
                {project.title}
              </h3>

              <p className="mt-2.5 flex-grow text-sm leading-7 text-slate-300">
                {project.description}
              </p>

              {/* Action Button */}
              <div className="mt-6 pt-2">
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-slate-950/70 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300 hover:bg-cyan-400/15"
                >
                  <img src={github} className="h-4 w-4 invert" alt="" aria-hidden="true" />
                  View Repository
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
