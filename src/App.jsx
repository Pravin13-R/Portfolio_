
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
      "A recruitment management application designed to simplify candidate management and organize the hiring process through a clean, user-friendly interface.",

    tech: ["React.js", "JavaScript", "Bootstrap", "CSS"],

    github: "https://github.com/Pravin13-R/Hire_Flow",
    demo: "https://hireflowcrm.netlify.app/",
  },

  {
    title: "Smart ERP Management System",
    image: "/images/SmartERP.svg",
    category: "Electrical Shop Management",
    description:
      "Electrical shop staff can track stock, print invoices, and manage supplier orders. An AI assistant explains sales trends and suggests when to reorder.",

    tech: ["React", "Node.js", "Express", "MongoDB"],

    github: "https://github.com/Pravin13-R/smart-erp-electrical-shop",
  },

  {
    title: "CustomOrder",
    image: "/images/CustomOrder.svg",
    category: "Food Ordering Application",
    description:
      "A food-ordering app where customers can browse menu items, customize meals, manage a cart, and save and track orders in the browser.",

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
  return (
    <div className={`project-card-actions project-actions-card-${number}`}>
      <div className="project-links">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} on GitHub`}
        >
          GitHub ↗
        </a>

        {project.demo && (
          <a
            className="view-project"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} project`}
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
      className={`project-card${active ? " is-active" : ""}${
        hasActiveCard && !active ? " is-deemphasized" : ""
      }${reduceMotion ? " motion-reduced" : ""}`}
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
      <div className="project-card-meta">
        <span>PROJECT {projectNumber}</span>
        <span className="project-meta-dot" aria-hidden="true"></span>
      </div>

      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} screenshot: ${project.category}`}
          width="900"
          height="507"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="project-copy">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.description}</p>
      </div>

      <div className="tech-list" aria-label={`${project.title} technologies`}>
        {project.tech.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <div className="project-card-footer">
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
      className="section"
      {...reveal}
      viewport={sectionViewport}
    >
      <motion.p className="eyebrow" variants={revealItemsVariants}>
        SELECTED WORK
      </motion.p>
      <motion.h2 variants={revealItemsVariants}>Projects I've Built</motion.h2>

      <motion.p className="section-description" variants={revealItemsVariants}>
        A selection of projects showcasing my MERN stack development work.
      </motion.p>

      <motion.div
        className="projects-grid"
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

export default function App() {
  const projectsReveal = useScrollReveal();
  const footerReveal = useScrollReveal();
  const footerViewport = useMemo(
    () => ({ ...footerReveal.viewport, amount: 0.01 }),
    [footerReveal.viewport],
  );

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
      <>
      <header className="navbar">
        <a href="#home" className="logo">
          Pravin<span></span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Connect ↗
        </a>
      </header>

      <main id="main-content">
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">MERN STACK DEVELOPER</p>

            <h1 className="hero-title">
              Hi, I'm
              <br />
              <span className="hero-name">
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

            <p className="hero-description">
              I build dashboards, recruitment workflows, and food-ordering
              experiences with React and JavaScript. My engineering background
              shapes how I debug problems and design interfaces.
            </p>

            <div className="hero-open-chip">
              <span aria-hidden="true"></span>
              Available for opportunities
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="button primary">
                Explore Projects ↗
              </a>

              <a
                href="/Pravin_R_Frontend_Developer_Resume_.pdf"
                download
                className="button secondary"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="hero-social-links" aria-label="Social profiles">
              <a
                href="https://github.com/Pravin13-R"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <Github size={20} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/pravin-r-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
              <a
                href="mailto:rameshpravin1@gmail.com"
                aria-label="Email Pravin"
              >
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-wrapper">
              <div className="hero-image-glow" aria-hidden="true"></div>
              <div className="hero-image">
                <img
                  src="/images/pravin.jpeg.webp"
                  alt="Pravin R - MERN Stack Developer"
                  width="700"
                  height="536"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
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
        {...footerReveal}
        viewport={footerViewport}
      >
        <div className="footer-content">
          <span>© 2026 Pravin R · Built with React</span>
          <div className="footer-social-links" aria-label="Social profiles">
            <a
              href="https://github.com/Pravin13-R"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/pravin-r-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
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
