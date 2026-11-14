
import React from "react";
import { motion } from "framer-motion";
import "./About.css";
import {
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

export default function About() {
  const sectionReveal = useScrollReveal();

  return (
    <motion.section className="about-section" id="about" {...sectionReveal}>
      <div className="about-container">
        <motion.div className="about-heading" variants={revealItemsVariants}>
          <span className="about-eyebrow">GET TO KNOW ME</span>
          <h2>
            About <span>Me</span>
          </h2>
        </motion.div>

        <motion.div className="about-content" variants={staggerItemsVariants}>
          <motion.div className="about-text" variants={revealItemsVariants}>
            <motion.h3 variants={revealItemsVariants}>
              Passionate about building
              <span> modern web experiences.</span>
            </motion.h3>

            <motion.p variants={revealItemsVariants}>
              I'm Pravin R, a B.E. Mechanical Engineering graduate
              with a strong interest in frontend development.
              I enjoy creating clean, responsive, and user-friendly
              web applications using React.js and modern web technologies.
            </motion.p>

            <motion.p variants={revealItemsVariants}>
              I'm continuously improving my development skills through
              hands-on projects, exploring new technologies, and
              solving real-world problems. My goal is to contribute
              to meaningful projects while growing as a developer.
            </motion.p>

            <motion.div className="about-tags" variants={revealItemsVariants}>
              <span>Frontend Development</span>
              <span>UI Design</span>
              <span>Problem Solving</span>
            </motion.div>

            <motion.a
              variants={revealItemsVariants}
              href="/Pravin_R_Frontend_Developer_..pdf"
              target="_blank"
              rel="noreferrer"
              className="about-resume-link"
            >
              View Resume ↗
            </motion.a>
          </motion.div>

          <motion.div className="about-info" variants={revealItemsVariants}>
            {[
              ["Education", "B.E. 2026, Mahendra Engineering College"],
              ["Based in", "Tamil Nadu, India"],
              ["Open to", "Frontend roles, internships, remote work"],
              ["Learning now", "MERN stack at LiveWire Institute"],
            ].map(([label, value]) => (
              <motion.div
                className="info-item"
                key={label}
                variants={revealItemsVariants}
              >
                <span className="info-label">{label}</span>
                <span className="info-value">{value}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
