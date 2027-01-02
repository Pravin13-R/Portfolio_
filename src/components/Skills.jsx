import { m as motion } from "framer-motion";
import {
  siBootstrap,
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siNodedotjs,
  siPostman,
  siReact,
  siSwagger,
  siTailwindcss,
} from "simple-icons";
import {
  revealFadeVariants,
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

const WIDE_SPAN = "col-span-1 min-[481px]:col-span-2";
const DESKTOP_WIDE_SPAN =
  "col-span-1 min-[481px]:col-span-2 min-[701px]:col-span-1 min-[1001px]:col-span-2";
const STANDARD_SPAN = "col-span-1";

const skills = [
  {
    name: "React.js",
    category: "Frontend Library",
    icon: siReact,
    spanClass: WIDE_SPAN,
    iconClass: "bg-[#e4f5ff] text-[#149eca]",
    description:
      "Reusable components, Hooks, Context API, and React Router SPAs.",
  },
  {
    name: "Node.js",
    category: "Runtime Environment",
    icon: siNodedotjs,
    spanClass: DESKTOP_WIDE_SPAN,
    iconClass: "bg-[#e9f7e8] text-[#3c873a]",
    description:
      "Server-side JavaScript powering REST APIs and backend logic.",
  },
  {
    name: "JavaScript",
    category: "Programming Language",
    icon: siJavascript,
    spanClass: WIDE_SPAN,
    iconClass: "bg-[#fff7d6] text-[#a88700]",
    description:
      "Modern ES6+, async/await, and clean client- and server-side logic.",
  },
  {
    name: "MongoDB",
    category: "NoSQL Database",
    icon: siMongodb,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#e6f7ec] text-[#007b42]",
    description:
      "Document modeling with Mongoose, aggregation pipelines, and transactions.",
  },
  {
    name: "Express.js",
    category: "Backend Framework",
    icon: siExpress,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#eef0f4] text-[#222938]",
    description:
      "REST routes, middleware pipelines, auth guards, and Zod validation.",
  },
  {
    name: "HTML5",
    category: "Markup",
    icon: siHtml5,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#fff0e8] text-[#e45b2c]",
    description:
      "Semantic, accessible markup structured for usability and SEO.",
  },
  {
    name: "CSS3",
    category: "Styling",
    icon: siCss,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#e9f0ff] text-blue",
    description:
      "Responsive layouts, Flexbox/Grid, and smooth reduced-motion animations.",
  },
  {
    name: "Tailwind CSS",
    category: "CSS Framework",
    icon: siTailwindcss,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#e0f7fa] text-[#06b6d4]",
    description:
      "Consistent, responsive UI styling built quickly with utility classes.",
  },
  {
    name: "Bootstrap",
    category: "CSS Framework",
    icon: siBootstrap,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#f0eaff] text-[#7952c8]",
    description: "Building responsive layouts with UI components.",
  },
  {
    name: "REST APIs",
    category: "API Integration",
    icon: siSwagger,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#e6fff5] text-[#0b9c72]",
    description:
      "Designing, integrating, and securing JSON APIs with JWT and RBAC.",
  },
  {
    name: "Postman",
    category: "API Testing Tool",
    icon: siPostman,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#fff0e8] text-[#e85d2a]",
    description:
      "Testing, debugging, and validating API endpoints and auth flows.",
  },
  {
    name: "Git",
    category: "Version Control",
    icon: siGit,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#fff0e9] text-[#e65b35]",
    description:
      "Clean branching, commit history, and collaborative version control.",
  },
  {
    name: "GitHub",
    category: "Code Hosting",
    icon: siGithub,
    spanClass: STANDARD_SPAN,
    iconClass: "bg-[#edf0f5] text-ink",
    description:
      "Hosting repositories, tracking issues, and shipping project updates.",
  },
];

export default function Skills() {
  const sectionReveal = useScrollReveal();

  return (
    <motion.section
      className="relative overflow-hidden bg-transparent px-[5%] py-[55px] min-[701px]:px-[7%] min-[701px]:py-[70px]"
      id="skills"
      {...sectionReveal}
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          className="mb-[35px] max-w-[650px]"
          variants={revealItemsVariants}
        >
          <span className="mb-3 inline-block text-[12px] font-bold tracking-[2px] text-blue">
            MY TOOLKIT
          </span>

          <h2 className="m-0 mb-[15px] text-[34px] font-bold tracking-[-1.5px] text-ink min-[481px]:text-[clamp(32px,4vw,48px)]">
            Skills & <span className="text-blue">Technologies</span>
          </h2>

          <p className="max-w-[520px] text-[16px] leading-[1.7] text-[#64718b]">
            The core stack and everyday tools I rely on to ship full-stack MERN
            applications.
          </p>
        </motion.div>

        <motion.div
          className="grid auto-rows-[minmax(190px,auto)] grid-cols-1 gap-3 min-[481px]:grid-cols-2 min-[701px]:auto-rows-[minmax(175px,auto)] min-[701px]:grid-cols-3 min-[701px]:gap-[14px] min-[1001px]:grid-cols-4"
          variants={staggerItemsVariants}
        >
          {skills.map((skill, index) => (
            <motion.article
              className={`relative flex min-h-[190px] flex-col justify-start overflow-hidden rounded-[18px] border border-line bg-surface p-[18px] shadow-[0_6px_20px_rgba(26,50,100,0.04)] transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-[5px] hover:border-[#c8d6ff] hover:shadow-[0_14px_28px_rgba(36,91,250,0.11)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 min-[481px]:min-h-0 ${skill.spanClass}`}
              key={skill.name}
              variants={revealFadeVariants}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`grid h-11 w-11 place-items-center rounded-[13px] ${skill.iconClass}`}
                >
                  <svg
                    className="h-[22px] w-[22px] fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={skill.icon.path} />
                  </svg>
                </div>

                <span className="text-[12px] font-bold text-[#a0abc0]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-3">
                <span className="mb-1.5 block text-[11px] font-bold tracking-[1px] text-[#7b88a2] uppercase">
                  {skill.category}
                </span>

                <h3 className="m-0 mb-1.5 text-[20px] font-bold text-ink">
                  {skill.name}
                </h3>

                <p className="m-0 text-[13px] leading-[1.6] text-[#64718b]">
                  {skill.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
