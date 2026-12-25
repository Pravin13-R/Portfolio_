
import React from "react";
import { m } from "framer-motion";
import "./About.css";
import {
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

export default function About() {
  const sectionReveal = useScrollReveal();

  return (
    <m.section className="about-section" id="about" {...sectionReveal}>
      <div className="about-container">
        <m.div className="about-heading" variants={revealItemsVariants}>
          <span className="about-eyebrow">GET TO KNOW ME</span>
          <h2>
            About <span>Me</span>
          </h2>
        </m.div>

        <m.div className="about-content" variants={staggerItemsVariants}>
          <m.div className="about-text" variants={revealItemsVariants}>
            <m.h3 variants={revealItemsVariants}>
              Passionate about building
              <span> modern web experiences.</span>
            </m.h3>

            <m.p variants={revealItemsVariants}>
              I'm Pravin R, a B.E. Mechanical Engineering graduate
              with a strong interest in MERN stack development.
              I enjoy creating clean, responsive, and user-friendly
              web applications using React.js and modern web technologies.
            </m.p>

            <m.p variants={revealItemsVariants}>
              I'm continuously improving my development skills through
              hands-on projects, exploring new technologies, and
              solving real-world problems. My goal is to contribute
              to meaningful projects while growing as a developer.
            </m.p>

            <m.div className="about-tags" variants={revealItemsVariants}>
              <span>MERN Stack Development</span>
              <span>UI Design</span>
              <span>Problem Solving</span>
            </m.div>

            <m.a
              variants={revealItemsVariants}
              href="/Pravin_R_Frontend_Developer_Resume_.pdf"
              target="_blank"
              rel="noreferrer"
              className="about-resume-link"
            >
              View Resume ↗
            </m.a>
          </m.div>

          <m.div className="about-info" variants={revealItemsVariants}>
            {[
              ["Education", "B.E. 2026,  Mahendra Engineering College"],
              ["Based in",  "Tamil Nadu, India"],
              ["Open to",  "MERN stack roles, internships, remote work"],
              ["Learning now",  "MERN stack at LiveWire Institute"],
            ].map(([label, value]) => (
              <m.div
                className="info-item"
                key={label}
                variants={revealItemsVariants}
              >
                <span className="info-label">{label}</span>
                <span className="info-value">{value}</span>
              </m.div>
            ))}
          </m.div>
        </m.div>
      </div>
    </m.section>
  );
}
