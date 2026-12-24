import { useState } from "react";
import {
  FaBootstrap,
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {
  SiC,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

const SKILLS = [
  {
    id: "html5",
    name: "HTML5",
    category: "Markup",
    description: "Semantic structure, accessible landmarks and SEO-ready layouts.",
    tag: "Semantic Web",
    icon: FaHtml5,
    spotlight: "rgba(251, 146, 60, 0.16)",
    accent: "border-orange-400/30 bg-orange-400/10 text-orange-300",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Styling",
    description: "Responsive Flexbox/Grid systems, animations and modern UI polish.",
    tag: "Responsive UI",
    icon: FaCss3Alt,
    spotlight: "rgba(56, 189, 248, 0.16)",
    accent: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Programming",
    description: "Async workflows, ES6+ logic, DOM control and clean app state.",
    tag: "ES6+ Core",
    icon: FaJs,
    spotlight: "rgba(251, 191, 36, 0.16)",
    accent: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Type-Safe JS",
    description: "Strongly typed interfaces and safer scalable frontend code.",
    tag: "Type Safety",
    icon: SiTypescript,
    spotlight: "rgba(96, 165, 250, 0.16)",
    accent: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  },
  {
    id: "react",
    name: "React.js",
    category: "Frontend Library",
    description: "Reusable hooks, component architecture and dynamic SPAs.",
    tag: "MERN Frontend",
    icon: FaReact,
    spotlight: "rgba(34, 211, 238, 0.18)",
    accent: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend Framework",
    description: "App Router, fast routing, SSR/SSG and full-stack web apps.",
    tag: "Production SSR",
    icon: SiNextdotjs,
    spotlight: "rgba(226, 232, 240, 0.14)",
    accent: "border-slate-300/30 bg-slate-200/10 text-slate-100",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Utility CSS",
    description: "Rapid design systems, custom themes and clean responsive utilities.",
    tag: "Design System",
    icon: SiTailwindcss,
    spotlight: "rgba(45, 212, 191, 0.16)",
    accent: "border-teal-400/30 bg-teal-400/10 text-teal-300",
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "UI Framework",
    description: "Grid-based layouts and fast mobile-first UI prototyping.",
    tag: "UI Components",
    icon: FaBootstrap,
    spotlight: "rgba(167, 139, 250, 0.16)",
    accent: "border-violet-400/30 bg-violet-400/10 text-violet-300",
  },
  {
    id: "c",
    name: "C Language",
    category: "Core Programming",
    description: "Memory fundamentals, pointers and algorithmic problem solving.",
    tag: "Foundations",
    icon: SiC,
    spotlight: "rgba(129, 140, 248, 0.16)",
    accent: "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Runtime Environment",
    description: "Event-driven backend services, auth flows and scalable APIs.",
    tag: "MERN Runtime",
    icon: FaNodeJs,
    spotlight: "rgba(52, 211, 153, 0.16)",
    accent: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend Framework",
    description: "Modular routing, custom middleware and secure server endpoints.",
    tag: "MERN Server",
    icon: SiExpress,
    spotlight: "rgba(148, 163, 184, 0.15)",
    accent: "border-slate-400/30 bg-slate-400/10 text-slate-200",
  },
  {
    id: "restapi",
    name: "REST API",
    category: "API Development",
    description: "Clean CRUD endpoints, status handling and JSON data contracts.",
    tag: "API Design",
    icon: TbApi,
    spotlight: "rgba(34, 211, 238, 0.16)",
    accent: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "NoSQL Database",
    description: "Flexible document models, aggregations and cloud Atlas storage.",
    tag: "MERN Database",
    icon: SiMongodb,
    spotlight: "rgba(74, 222, 128, 0.16)",
    accent: "border-green-400/30 bg-green-400/10 text-green-300",
  },
  {
    id: "mongoose",
    name: "Mongoose",
    category: "ODM",
    description: "Schema validation, model relationships and clean database queries.",
    tag: "Data Modeling",
    icon: SiMongoose,
    spotlight: "rgba(251, 113, 133, 0.16)",
    accent: "border-rose-400/30 bg-rose-400/10 text-rose-300",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Code Hosting",
    description: "Git branching, pull requests, repositories and project collaboration.",
    tag: "Version Control",
    icon: FaGithub,
    spotlight: "rgba(129, 140, 248, 0.16)",
    accent: "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
  },
];

function SpotlightCard({ skill, index }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = skill.icon;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/75 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/45 sm:p-6"
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${skill.spotlight}, transparent 75%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        {/* Top Row: Icon + Index */}
        <div>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${skill.accent}`}
            >
              <IconComponent className="h-6 w-6" aria-hidden="true" />
            </div>

            <span className="font-mono-tech rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-slate-400 transition-colors group-hover:border-cyan-400/30 group-hover:text-cyan-300">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-400/85">
            {skill.category}
          </p>
          <h3 className="mt-1 text-lg font-bold text-white transition-colors group-hover:text-cyan-200">
            {skill.name}
          </h3>

          {/* Hover-Reveal Description */}
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-200 sm:text-sm">
            {skill.description}
          </p>
        </div>

        {/* Bottom Hover-Reveal Tag */}
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="font-mono-tech text-[11px] text-slate-400 transition-colors group-hover:text-cyan-300">
            {skill.tag}
          </span>
          <span className="font-mono-tech translate-x-0 text-xs text-cyan-400 opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
            ↗
          </span>
        </div>
      </div>
    </article>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="pointer-events-none absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="font-mono-tech mb-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
            02 / Technical Stack
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Full-stack technologies, frameworks and database tools I use to
            build fast, scalable MERN applications.
          </p>
        </div>

        {/* Interactive Spotlight Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {SKILLS.map((skill, index) => (
            <SpotlightCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
