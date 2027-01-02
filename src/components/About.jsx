import { useCallback, useState } from "react";
import { m } from "framer-motion";
import {
  Bot,
  ChevronDown,
  Coffee,
  Heart,
  Rocket,
  TrendingUp,
} from "lucide-react";
import {
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

const STORY_CARDS = [
  {
    id: "journey",
    icon: Rocket,
    iconWrapClass: "bg-[#e9f0ff] text-blue ring-1 ring-blue/10",
    triggerClass: "text-blue hover:text-[#1746d4]",
    openRingClass: "border-[#b8ccff] ring-1 ring-blue/15 shadow-[0_22px_50px_rgba(36,91,250,0.1)]",
    borderHoverClass: "hover:border-[#c8d6ff]",
    title: "From engineering to code",
    summary:
      "A B.E. in Mechanical Engineering trained me to think in systems and debug methodically—skills that carried straight into software.",
    trigger: "What happened?",
    detail:
      "Graduated in 2026 from Mahendra Engineering College (CGPA 8.27) in Tamil Nadu. Completed the 30-day Full Stack MasterClass at NoviTech R&D (Jun–Jul 2026) and MERN Stack Development training at Livewire Institute (Jul–Dec 2026).",
  },
  {
    id: "projects",
    icon: TrendingUp,
    iconWrapClass: "bg-[#e6fff5] text-[#0b9c72] ring-1 ring-[#0b9c72]/15",
    triggerClass: "text-[#0b9c72] hover:text-[#087a59]",
    openRingClass: "border-[#9de4cb] ring-1 ring-[#0b9c72]/20 shadow-[0_22px_50px_rgba(11,156,114,0.1)]",
    borderHoverClass: "hover:border-[#b7ebd8]",
    title: "Shipped real web apps",
    summary:
      "Instead of stopping at tutorials, I built end-to-end apps tackling real business workflows, auth, state, and testing.",
    trigger: "How did you build them?",
    detail:
      "Built Smart ERP (inventory, supplier orders, invoices, MongoDB transactions & Gemini AI), HireFlow (7-stage recruitment pipeline, RBAC, rate limiting & aggregation analytics), and CustomOrder (React, Zustand & 19 passing Vitest tests).",
  },
  {
    id: "future",
    icon: Bot,
    iconWrapClass: "bg-[#f3eaff] text-purple ring-1 ring-purple/15",
    triggerClass: "text-purple hover:text-[#5f3cd6]",
    openRingClass: "border-[#d1bcff] ring-1 ring-purple/15 shadow-[0_22px_50px_rgba(120,85,247,0.1)]",
    borderHoverClass: "hover:border-[#d9c8ff]",
    title: "Ready for the next team",
    summary:
      "I want to join a team shipping real products—contributing across React, Node.js, MongoDB, and AI-assisted workflows.",
    trigger: "What's next?",
    detail:
      "Comfortable with JWT (HttpOnly cookies), RBAC, Zod validation, bcrypt, REST APIs, Git, and automated testing with Vitest and Supertest. Open to full-time MERN stack roles, internships, and remote work.",
  },
];

export default function About() {
  const sectionReveal = useScrollReveal();
  const [openCards, setOpenCards] = useState({});

  const toggleCard = useCallback((id) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <m.section
      className="bg-transparent px-[5%] py-[70px] min-[851px]:px-[7%] min-[851px]:py-[95px]"
      id="about"
      {...sectionReveal}
    >
      <div className="mx-auto max-w-[1040px] text-center">
        {/* Greeting + Headline */}
        <m.div variants={revealItemsVariants}>
          <p className="mb-3 inline-flex items-center gap-2 text-[14px] font-medium text-muted">
            <span aria-hidden="true">👋</span>
            <span>Hey there!</span>
          </p>

          <h2 className="m-0 font-head text-[clamp(32px,5vw,54px)] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink">
            I'm <span className="text-blue">Pravin</span>, and I build software
            that just works
          </h2>

          <p className="mx-auto mt-5 max-w-[650px] text-[15px] leading-[1.75] text-muted min-[601px]:text-[17px]">
            I moved from mechanical engineering into full-stack development
            because I enjoy solving practical problems with clean code. With the
            MERN stack, I build web apps that handle real workflows—secure
            authentication, reliable databases, and fast interfaces.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#64718b]">
            <span className="inline-flex items-center gap-1.5">
              <Coffee size={15} className="text-[#7b88a2]" aria-hidden="true" />
              Problem solver at heart
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart size={15} className="text-[#7b88a2]" aria-hidden="true" />
              Detail-focused UI &amp; APIs
            </span>
          </div>
        </m.div>

        {/* 3 Story Cards */}
        <m.div
          className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 items-start gap-5 md:grid-cols-3 md:gap-6"
          variants={staggerItemsVariants}
        >
          {STORY_CARDS.map((card) => {
            const Icon = card.icon;
            const isOpen = Boolean(openCards[card.id]);
            const panelId = `about-card-panel-${card.id}`;

            return (
              <m.article
                key={card.id}
                variants={revealItemsVariants}
                className={`flex flex-col rounded-2xl border bg-surface px-6 py-7 text-center transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(36,91,250,0.09)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[258px] ${
                  isOpen
                    ? card.openRingClass
                    : `border-line/80 shadow-[0_14px_40px_rgba(17,27,53,0.055)] ${card.borderHoverClass}`
                }`}
              >
                <div
                  className={`mx-auto mb-4 grid h-11 w-11 place-items-center rounded-xl ${card.iconWrapClass}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <h3 className="m-0 font-head text-[18px] font-bold tracking-[-0.015em] text-ink">
                  {card.title}
                </h3>

                <p className="mt-2.5 mb-0 text-[14px] leading-[1.65] text-muted">
                  {card.summary}
                </p>

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-4">
                      <p className="m-0 border-t border-line pt-3.5 text-left text-[13px] leading-[1.65] text-[#4b5873]">
                        {card.detail}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md px-2 py-1 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue/45 ${card.triggerClass}`}
                  >
                    <span>{isOpen ? "Show less" : card.trigger}</span>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className={`transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </m.article>
            );
          })}
        </m.div>

        {/* Bottom CTA */}
        <m.div className="mt-14" variants={revealItemsVariants}>
          <p className="m-0 text-[17px] font-semibold text-ink">
            Hiring a MERN Stack Developer or building something new?
          </p>
          <p className="mt-1.5 mb-0 text-[14px] text-muted">
            Based in Tamil Nadu, India · Open to full-time roles, internships
            &amp; remote work
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-[10px] bg-gradient-to-r from-blue to-[#6d55ed] px-6 py-3 text-[14px] font-bold text-white shadow-[5px_5px_12px_rgba(49,93,245,0.22),-4px_-4px_10px_rgba(255,255,255,0.85)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_16px_rgba(49,93,245,0.28),-5px_-5px_12px_rgba(255,255,255,0.95)] active:translate-y-0 active:shadow-[inset_3px_3px_6px_rgba(17,27,53,0.2),inset_-3px_-3px_6px_rgba(255,255,255,0.25)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue/45"
            >
              See what I've built
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-line bg-surface px-6 py-3 text-[14px] font-bold text-ink shadow-[5px_5px_12px_rgba(34,52,94,0.08),-4px_-4px_10px_rgba(255,255,255,0.9)] transition-[transform,box-shadow,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-blue/45 hover:text-blue hover:shadow-[7px_7px_16px_rgba(34,52,94,0.12),-5px_-5px_12px_rgba(255,255,255,1)] active:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue/45"
            >
              <span>Let's connect</span>
              <Coffee size={15} aria-hidden="true" />
            </a>
          </div>

          <a
            href="/Pravin_R_Full_Stack_Resume_.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block text-[13px] font-semibold text-blue hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue"
          >
            View Resume ↗
          </a>
        </m.div>
      </div>
    </m.section>
  );
}
