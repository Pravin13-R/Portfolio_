import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m as motion,
  useReducedMotion,
} from "framer-motion";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact.jsx";
import { Github, Linkedin, Mail } from "lucide-react";
import {
  revealItemsVariants,
  useScrollReveal,
} from "./components/scrollReveal";

const projects = [
  {
    title: "HireFlow",
    image: "/images/HireFlow%20Recruitment.webp",
    category: "Recruitment Management System",
    description:
      "A secure MERN recruitment platform with role-based access, Kanban candidate tracking, conflict-free interviews, resume management, and live hiring analytics.",

    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],

    github: "https://github.com/Pravin13-R/Hire_Flow",
    demo: "https://hireflowcrm.netlify.app/",
  },

  {
    title: "Smart ERP Management System",
    image: "/images/SmartERP.svg",
    category: "Electrical Shop Management",
    description:
      "A role-protected MERN ERP for electrical retail shops with atomic stock and billing, purchase workflows, printable invoices, analytics, and read-only Gemini insights.",

    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini"],

    github: "https://github.com/Pravin13-R/smart-erp-electrical-shop",
  },

  {
    title: "CustomOrder",
    image: "/images/CustomOrder.svg",
    category: "Food Ordering Application",
    description:
      "A responsive food-ordering app with meal customization, dynamic pricing, persistent cart state via Zustand, and 19 passing Vitest tests.",

    tech: ["React", "Vite", "React Router", "Zustand"],

    github: "https://github.com/Pravin13-R/CustomOrder",
    demo: "https://custom-order-seven.vercel.app/",
  },
];

function useProjectLayout() {
  const [layout, setLayout] = useState(
    () =>
      typeof window === "undefined"
        ? { isMobile: false, rotation: 2 }
        : {
            isMobile: window.matchMedia("(max-width: 600px)").matches,
            rotation: 2,
          },
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 600px)");
    const tabletQuery = window.matchMedia("(max-width: 1024px)");
    const section = document.getElementById("projects");
    const updateLayout = () => {
      const rotationValue = section
        ? Number.parseFloat(
            window
              .getComputedStyle(section)
              .getPropertyValue("--card-rotate"),
          )
        : 2;

      setLayout({
        isMobile: mobileQuery.matches,
        rotation: Number.isFinite(rotationValue) ? rotationValue : 2,
      });
    };

    mobileQuery.addEventListener("change", updateLayout);
    tabletQuery.addEventListener("change", updateLayout);
    updateLayout();

    return () => {
      mobileQuery.removeEventListener("change", updateLayout);
      tabletQuery.removeEventListener("change", updateLayout);
    };
  }, []);

  return layout;
}

const projectGridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const projectCardVariants = {
  hidden: ({ isMobile, reduceMotion, rotation, zIndex }) => ({
    opacity: 0,
    y: reduceMotion ? 0 : 24,
    rotate: reduceMotion || isMobile ? 0 : rotation * 1.75,
    scale: reduceMotion ? 1 : 0.985,
    zIndex,
  }),
  visible: ({
    hasActiveCard,
    isActive,
    isMobile,
    reduceMotion,
    rotation,
    zIndex,
  }) => ({
    opacity: hasActiveCard && !isActive ? 0.96 : 1,
    y: 0,
    rotate: reduceMotion || isMobile || isActive ? 0 : rotation,
    scale: reduceMotion ? 1 : isActive ? 1 : hasActiveCard ? 0.985 : 1,
    zIndex: isActive ? 20 : zIndex,
    transition: {
      duration: reduceMotion ? 0.2 : 0.3,
      ease: "easeOut",
    },
  }),
};

function ProjectActions({ project, number }) {
  const justifyClass =
    number === 2
      ? "justify-start min-[1025px]:justify-center"
      : number === 3
        ? "justify-start min-[1025px]:justify-end"
        : "justify-start";

  return (
    <div className="grid gap-2">
      <div className={`flex flex-wrap gap-2 ${justifyClass}`}>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          className="inline-flex min-h-[38px] items-center rounded-[9px] border border-line bg-surface px-3 py-2 text-[12px] font-bold text-ink transition-[border-color,background-color,color] duration-200 hover:border-blue/45 hover:bg-blue/5 hover:text-blue focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue motion-reduce:transition-none"
        >
          GitHub ↗
        </a>

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} project`}
            className="inline-flex min-h-[38px] items-center rounded-[9px] border border-blue bg-blue px-3 py-2 text-[12px] font-bold text-surface transition-[border-color,background-color,color] duration-200 hover:border-[color-mix(in_srgb,var(--color-blue)_80%,var(--color-ink))] hover:bg-[color-mix(in_srgb,var(--color-blue)_80%,var(--color-ink))] hover:text-surface focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue motion-reduce:transition-none"
          >
            View Project ↗
          </a>
        )}
      </div>
    </div>
  );
}

const HERO_NAME_LETTERS = Array.from("Pravin R");

const REDUCED_TAP_TARGET = { zIndex: 20 };
const MOBILE_TAP_TARGET = {
  zIndex: 20,
  y: 0,
  rotate: 0,
  scale: 1,
  transition: { duration: 0.35, ease: "easeOut" },
};
const DESKTOP_TAP_TARGET = {
  zIndex: 20,
  y: -4,
  rotate: 0,
  scale: 1,
  transition: { duration: 0.35, ease: "easeOut" },
};

const ProjectCard = memo(function ProjectCard({
  active,
  hasActiveCard,
  isMobile,
  onActivate,
  onDeactivate,
  project,
  reduceMotion,
  rotation,
  number,
}) {
  const cardRef = useRef(null);
  const projectNumber = String(number).padStart(2, "0");
  const cardLayout = {
    hasActiveCard,
    isActive: active,
    isMobile,
    reduceMotion,
    rotation:
      number === 1
        ? -rotation * 2.2
        : number === 3
          ? rotation * 2.2
          : 0,
    zIndex: number === 2 ? 4 : 2,
  };
  const interactionTarget = reduceMotion
    ? REDUCED_TAP_TARGET
    : isMobile
      ? MOBILE_TAP_TARGET
      : DESKTOP_TAP_TARGET;

  return (
    <motion.article
      ref={cardRef}
      className={`project-card isolate relative flex min-h-0 min-w-0 cursor-pointer flex-col gap-3.5 rounded-[14px] border border-[color-mix(in_srgb,var(--color-ink)_12%,var(--color-line))] bg-surface p-5 text-ink transition-[border-color,box-shadow] duration-350 motion-reduce:transition-none min-[601px]:min-h-[475px] min-[601px]:p-4${
        active ? " is-active" : ""
      }`}
      aria-label={`Project ${projectNumber}: ${project.title}`}
      custom={cardLayout}
      variants={projectCardVariants}
      whileTap={interactionTarget}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) {
          onActivate(number);
        }
      }}
      onBlur={(event) => {
        const card = cardRef.current;
        const nextTarget = event.relatedTarget;
        if (
          !card?.contains(nextTarget) ||
          !nextTarget?.matches(":focus-visible")
        ) {
          onDeactivate(number);
        }
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-bold tracking-[1.2px] text-blue">
        <span>PROJECT {projectNumber}</span>
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--color-blue),var(--color-purple))]"
          aria-hidden="true"
        ></span>
      </div>

      <div className="aspect-video w-full shrink-0 overflow-hidden rounded-[14px] border border-line bg-bg">
        <img
          src={project.image}
          alt={`${project.title} screenshot: ${project.category}`}
          width="900"
          height="507"
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-top"
        />
      </div>

      <div className="grid gap-1.5">
        <p className="m-0 text-[11px] font-bold tracking-[0.8px] text-blue uppercase">
          {project.category}
        </p>
        <h3 className="m-0 text-[clamp(20px,2vw,24px)] tracking-[-0.4px] text-ink">
          {project.title}
        </h3>
        <p className="m-0 text-[13px] leading-[1.55] text-muted">
          {project.description}
        </p>
      </div>

      <div
        className="flex flex-wrap gap-1.5"
        aria-label={`${project.title} technologies`}
      >
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-[20px] border border-line bg-blue/5 px-2 py-[5px] text-[11px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto">
        <ProjectActions project={project} number={number} />
      </div>
    </motion.article>
  );
});

function ProjectsSection({ reveal }) {
  const [activeCard, setActiveCard] = useState(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { isMobile, rotation } = useProjectLayout();

  const activateCard = useCallback((number) => setActiveCard(number), []);
  const deactivateCard = useCallback((number) => {
    setActiveCard((current) => (current === number ? null : current));
  }, []);

  const sectionViewport = useMemo(
    () => ({ ...reveal.viewport, amount: 0.08 }),
    [reveal.viewport],
  );

  return (
    <motion.section
      id="projects"
      className="relative mx-[3%] my-6 overflow-hidden rounded-[22px] bg-transparent px-[22px] py-[38px] shadow-none min-[601px]:mx-[4%] min-[601px]:my-[clamp(24px,4vw,48px)] min-[601px]:rounded-[28px] min-[601px]:p-[clamp(38px,5vw,64px)]"
      {...reveal}
      viewport={sectionViewport}
    >
      <motion.p
        className="text-[12px] font-bold tracking-[2px] text-blue"
        variants={revealItemsVariants}
      >
        SELECTED WORK
      </motion.p>
      <motion.h2
        className="mt-2.5 mb-[30px] text-[clamp(30px,3.8vw,42px)] text-ink"
        variants={revealItemsVariants}
      >
        Projects I've Built
      </motion.h2>

      <motion.p
        className="-mt-[15px] mb-[30px] text-muted"
        variants={revealItemsVariants}
      >
        Real applications covering role-based auth, database transactions,
        analytics, and automated testing.
      </motion.p>

      <motion.div
        className="relative mx-auto grid w-full grid-cols-1 items-stretch justify-center gap-8 py-0 min-[601px]:max-w-[1020px] min-[601px]:grid-cols-2 min-[601px]:gap-x-12 min-[601px]:gap-y-8 min-[601px]:py-[var(--card-offset-y)] min-[1025px]:grid-cols-[repeat(3,minmax(260px,320px))] min-[1025px]:gap-[var(--card-gap)]"
        variants={projectGridVariants}
      >
        {projects.map((project, index) => {
          const number = index + 1;

          return (
            <ProjectCard
              key={project.title}
              active={activeCard === number}
              hasActiveCard={activeCard !== null}
              isMobile={isMobile}
              onActivate={activateCard}
              onDeactivate={deactivateCard}
              project={project}
              reduceMotion={reduceMotion}
              rotation={rotation}
              number={number}
            />
          );
        })}
      </motion.div>
    </motion.section>
  );
}

const BUTTON_BASE =
  "inline-block rounded-[10px] px-[18px] py-3 text-[14px] font-bold transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:shadow-[inset_3px_3px_6px_rgba(17,27,53,0.2),inset_-3px_-3px_6px_rgba(255,255,255,0.25)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue/45";

const BUTTON_PRIMARY =
  "bg-gradient-to-r from-blue to-[#6d55ed] text-white shadow-[5px_5px_12px_rgba(49,93,245,0.22),-5px_-5px_12px_rgba(255,255,255,0.85)] hover:shadow-[7px_7px_16px_rgba(49,93,245,0.28),-6px_-6px_14px_rgba(255,255,255,0.95)]";

const BUTTON_SECONDARY =
  "border border-blue bg-white text-blue shadow-[5px_5px_10px_rgba(34,52,94,0.12),-5px_-5px_10px_rgba(255,255,255,0.9)] hover:shadow-[7px_7px_14px_rgba(34,52,94,0.16),-6px_-6px_12px_rgba(255,255,255,1)]";

const NAV_LINK =
  "nav-link relative px-1 py-2 text-[14px] font-semibold text-muted transition-colors duration-200 hover:text-blue";

export default function App() {
  const heroRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const projectsReveal = useScrollReveal();
  const footerReveal = useScrollReveal();
  const footerViewport = useMemo(
    () => ({ ...footerReveal.viewport, amount: 0.01 }),
    [footerReveal.viewport],
  );

  useEffect(() => {
    const node = heroRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <>
          <header className="sticky top-2 z-10 mx-[3%] flex flex-wrap items-center justify-between gap-[15px] rounded-[18px] border border-white/80 bg-white/88 px-[5%] py-[15px] shadow-[0_8px_22px_rgba(21,38,78,0.07)] backdrop-blur-[8px] min-[601px]:mx-[4%] min-[601px]:flex-nowrap min-[601px]:px-[4%] min-[601px]:py-[14px]">
            <a
              href="#home"
              className="font-head text-[25px] font-bold text-ink"
            >
              Pravin<span className="text-blue"></span>
            </a>

            <nav className="order-3 flex w-full justify-between gap-3 min-[601px]:order-none min-[601px]:w-auto min-[601px]:justify-normal min-[901px]:gap-[25px]">
              <a href="#home" className={NAV_LINK}>
                Home
              </a>
              <a href="#about" className={NAV_LINK}>
                About
              </a>
              <a href="#projects" className={NAV_LINK}>
                Projects
              </a>
              <a href="#skills" className={NAV_LINK}>
                Skills
              </a>
              <a href="#contact" className={NAV_LINK}>
                Contact
              </a>
            </nav>

            <a href="#contact" className={`${BUTTON_BASE} ${BUTTON_PRIMARY}`}>
              Let's Connect ↗
            </a>
          </header>

          <main id="main-content">
            {/* HERO */}
            <section
              ref={heroRef}
              data-hero-visible={heroVisible}
              className="grid min-h-[540px] grid-cols-1 items-center gap-[60px] px-[5%] py-[50px] min-[601px]:px-[7%] min-[601px]:py-[60px] min-[901px]:grid-cols-[1.1fr_0.9fr]"
              id="home"
            >
              <div>
                <p className="text-[12px] font-bold tracking-[2px] text-blue">
                  MERN STACK DEVELOPER
                </p>

                <h1 className="my-[15px] text-[clamp(52px,9vw,96px)] leading-[1.02] font-extrabold tracking-[-0.02em] text-[#111b35]">
                  Hi, I'm
                  <br />
                  <span className="hero-name whitespace-nowrap text-blue">
                    {HERO_NAME_LETTERS.map((character, index) => (
                      <span
                        className="hero-name-letter"
                        key={`${character}-${index}`}
                        style={{ animationDelay: `${0.15 + index * 0.075}s` }}
                      >
                        {character === " " ? "\u00a0" : character}
                      </span>
                    ))}
                  </span>
                </h1>

                <p className="max-w-[550px] text-[16px]">
                  I build full-stack MERN applications—from inventory ERPs and
                  hiring pipelines to custom ordering flows—focused on secure
                  REST APIs, clean React UIs, and dependable data.
                </p>

                <div className="hero-open-chip mt-1.5 inline-flex items-center gap-[9px] rounded-full border border-[#dce8df] bg-white/88 px-3.5 py-[9px] text-[13px] font-bold text-[#33466c] shadow-[0_8px_24px_rgba(17,27,53,0.06)]">
                  <span
                    className="h-2 w-2 rounded-full bg-[#22a06b] shadow-[0_0_0_4px_rgba(34,160,107,0.12)]"
                    aria-hidden="true"
                  ></span>
                  Available for opportunities
                </div>

                <div className="mt-[25px] flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className={`${BUTTON_BASE} ${BUTTON_PRIMARY}`}
                  >
                    Explore Projects ↗
                  </a>

                  <a
                    href="/Pravin_R_Full_Stack_Resume_.pdf"
                    download
                    className={`${BUTTON_BASE} ${BUTTON_SECONDARY}`}
                  >
                    Download Resume ↓
                  </a>
                </div>

                <div
                  className="mt-6 flex gap-3"
                  aria-label="Social profiles"
                >
                  <a
                    href="https://github.com/Pravin13-R"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="grid h-[42px] w-[42px] place-items-center rounded-full border border-line bg-surface text-muted transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:border-blue hover:text-blue hover:shadow-[0_8px_20px_rgba(36,91,250,0.12)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue"
                  >
                    <Github size={20} aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pravin-r-dev"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="grid h-[42px] w-[42px] place-items-center rounded-full border border-line bg-surface text-muted transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:border-blue hover:text-blue hover:shadow-[0_8px_20px_rgba(36,91,250,0.12)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue"
                  >
                    <Linkedin size={20} aria-hidden="true" />
                  </a>
                  <a
                    href="mailto:rameshpravin1@gmail.com"
                    aria-label="Email Pravin"
                    className="grid h-[42px] w-[42px] place-items-center rounded-full border border-line bg-surface text-muted transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:border-blue hover:text-blue hover:shadow-[0_8px_20px_rgba(36,91,250,0.12)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue"
                  >
                    <Mail size={20} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid min-h-[280px] place-items-center min-[601px]:min-h-[350px]">
                <div className="hero-image-wrapper group isolate relative flex items-center justify-center">
                  <div
                    className="hero-image-glow absolute -z-1 aspect-square w-[125%] rounded-full"
                    aria-hidden="true"
                  ></div>
                  <div className="relative aspect-square w-[min(300px,72vw)] rounded-full bg-[linear-gradient(135deg,#ffffff,#dce5ff)] p-2 shadow-[0_25px_65px_rgba(40,93,255,0.14)] transition-[transform,box-shadow] duration-[450ms] group-hover:scale-[1.035] group-hover:shadow-[0_30px_80px_rgba(40,93,255,0.23)] motion-reduce:transition-none min-[601px]:w-[min(390px,75vw)]">
                    <img
                      src="/images/pravin1.webp"
                      alt="Pravin R - MERN Stack Developer"
                      width="800"
                      height="1000"
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                      className="block h-full w-full rounded-full object-cover object-[center_22%] transition-transform duration-600 group-hover:scale-[1.035] motion-reduce:transition-none"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ABOUT */}
            <About />

            {/* PROJECTS */}
            <ProjectsSection reveal={projectsReveal} />

            {/* SKILLS */}
            <Skills />

            {/* CONTACT */}
            <Contact />
          </main>

          <motion.footer
            className="border-t border-line px-[7%] py-[25px] text-[13px] text-muted"
            {...footerReveal}
            viewport={footerViewport}
          >
            <div className="flex flex-wrap items-center justify-between gap-5 min-[601px]:flex-nowrap">
              <span>© {new Date().getFullYear()} Pravin R · Built with React &amp; Tailwind CSS</span>
              <div
                className="flex items-center gap-3"
                aria-label="Social profiles"
              >
                <a
                  href="https://github.com/Pravin13-R"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-blue hover:text-blue focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue"
                >
                  <Github size={18} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/pravin-r-dev"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-blue hover:text-blue focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue"
                >
                  <Linkedin size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.footer>
        </>
      </MotionConfig>
    </LazyMotion>
  );
}
