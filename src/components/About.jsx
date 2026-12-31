import { m } from "framer-motion";
import {
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

const INFO_ITEMS = [
  ["Education", "B.E. 2026,  Mahendra Engineering College"],
  ["Based in", "Tamil Nadu, India"],
  ["Open to", "MERN stack roles, internships, remote work"],
  ["Course completed", "MERN Stack at LiveWire Institute"],
];

const TAGS = ["MERN Stack Development", "UI Design", "Problem Solving"];

export default function About() {
  const sectionReveal = useScrollReveal();

  return (
    <m.section
      className="bg-transparent px-[5%] py-[50px] min-[481px]:py-[60px] min-[851px]:px-[7%] min-[851px]:py-[70px]"
      id="about"
      {...sectionReveal}
    >
      <div className="mx-auto max-w-[1150px]">
        <m.div className="mb-[30px]" variants={revealItemsVariants}>
          <span className="text-[12px] font-bold tracking-[2px] text-blue">
            GET TO KNOW ME
          </span>
          <h2 className="mt-3 mb-0 text-[clamp(34px,4vw,48px)] tracking-[-1.5px] text-ink">
            About <span className="text-blue">Me</span>
          </h2>
        </m.div>

        <m.div
          className="grid grid-cols-1 items-start gap-[30px] min-[851px]:grid-cols-[1.2fr_0.8fr] min-[851px]:gap-[55px]"
          variants={staggerItemsVariants}
        >
          <m.div variants={revealItemsVariants}>
            <m.h3
              className="m-0 mb-5 text-[27px] leading-[1.35] text-ink min-[481px]:text-[clamp(25px,3vw,34px)]"
              variants={revealItemsVariants}
            >
              Passionate about building
              <span className="text-blue"> modern web experiences.</span>
            </m.h3>

            <m.p
              className="mb-[18px] text-[14px] leading-[1.85] text-[#64718b] min-[481px]:text-[15px]"
              variants={revealItemsVariants}
            >
              I'm Pravin R, a B.E. Mechanical Engineering graduate with a strong
              interest in MERN stack development. I enjoy creating clean,
              responsive, and user-friendly web applications using React.js and
              modern web technologies.
            </m.p>

            <m.p
              className="mb-[18px] text-[14px] leading-[1.85] text-[#64718b] min-[481px]:text-[15px]"
              variants={revealItemsVariants}
            >
              I'm continuously improving my development skills through hands-on
              projects, exploring new technologies, and solving real-world
              problems. My goal is to contribute to meaningful projects while
              growing as a developer.
            </m.p>

            <m.div
              className="mt-[25px] flex flex-wrap gap-2.5"
              variants={revealItemsVariants}
            >
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#e1e8f7] bg-[#f5f8ff] px-3.5 py-[9px] text-[13px] font-semibold text-[#33466c] transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-[3px] hover:border-blue hover:bg-blue hover:text-white"
                >
                  {tag}
                </span>
              ))}
            </m.div>

            <m.a
              variants={revealItemsVariants}
              href="/Pravin_R_Full_Stack_Resume_.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block font-bold text-blue hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue"
            >
              View Resume ↗
            </m.a>
          </m.div>

          <m.div
            className="rounded-[18px] border border-[#e5eaf5] bg-[#f8faff] p-5 min-[481px]:p-[25px]"
            variants={revealItemsVariants}
          >
            {INFO_ITEMS.map(([label, value], index) => (
              <m.div
                className={`flex flex-col gap-[5px] ${
                  index === 0 ? "pt-0" : "pt-[15px]"
                } ${
                  index === INFO_ITEMS.length - 1
                    ? "border-b-0 pb-0"
                    : "border-b border-[#e5eaf5] pb-[15px]"
                }`}
                key={label}
                variants={revealItemsVariants}
              >
                <span className="text-[12px] font-semibold tracking-[1px] text-[#7b88a2] uppercase">
                  {label}
                </span>
                <span className="text-[14px] font-semibold text-ink">
                  {value}
                </span>
              </m.div>
            ))}
          </m.div>
        </m.div>
      </div>
    </m.section>
  );
}
