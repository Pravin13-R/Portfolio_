
import React from "react";
import { m as motion } from "framer-motion";
import {
  siBootstrap,
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siReact,
  siSwagger,
} from "simple-icons";
import "./Skills.css";
import {
  revealFadeVariants,
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

const skills = [
  {
    name: "React.js",
    category: "Frontend Library",
    icon: siReact,
    className: "react",
    description: "Building reusable and interactive UI components.",
  },
  {
    name: "JavaScript",
    category: "Programming Language",
    icon: siJavascript,
    className: "javascript",
    description: "Creating dynamic and functional web experiences.",
  },
  {
    name: "HTML5",
    category: "Markup",
    icon: siHtml5,
    className: "html",
    description: "Structuring accessible web content.",
  },
  {
    name: "CSS3",
    category: "Styling",
    icon: siCss,
    className: "css",
    description: "Designing responsive and modern interfaces.",
  },
  {
    name: "Bootstrap",
    category: "CSS Framework",
    icon: siBootstrap,
    className: "bootstrap",
    description: "Building responsive layouts with UI components.",
  },
  {
    name: "Git",
    category: "Version Control",
    icon: siGit,
    className: "git",
    description: "Tracking code changes and managing versions.",
  },
  {
    name: "GitHub",
    category: "Code Hosting",
    icon: siGithub,
    className: "github",
    description: "Collaborating and hosting development projects.",
  },
  {
    name: "REST APIs",
    category: "API Integration",
    icon: siSwagger,
    className: "api",
    description: "Connecting frontend applications with APIs.",
  },
];

export default function Skills() {
  const sectionReveal = useScrollReveal();

  return (
    <motion.section className="skills-section" id="skills" {...sectionReveal}>
      <div className="skills-container">
        <motion.div className="skills-heading" variants={revealItemsVariants}>
          <span className="skills-eyebrow">MY TOOLKIT</span>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            Technologies I use to build modern, responsive
            and user-friendly web applications.
          </p>
        </motion.div>

        <motion.div className="skills-bento" variants={staggerItemsVariants}>
          {skills.map((skill, index) => (
            <motion.article
              className={`skill-bento-card ${skill.className}`}
              key={skill.name}
              variants={revealFadeVariants}
            >
              <div className="skill-card-top">
                <div className="skill-icon">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={skill.icon.path} />
                  </svg>
                </div>

                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="skill-card-content">
                <span className="skill-category">
                  {skill.category}
                </span>

                <h3>{skill.name}</h3>

                <p>{skill.description}</p>
              </div>

            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
