import { useState } from "react";
import { m as motion } from "framer-motion";
import {
  revealFadeVariants,
  revealItemsVariants,
  staggerItemsVariants,
  useScrollReveal,
} from "./scrollReveal";

const INPUT_CLASS =
  "block min-h-[49px] w-full min-w-0 rounded-[10px] border border-[#dfe6f2] bg-[#f9faff] px-4 py-[15px] text-[13px] text-[#111b35] outline-none transition-[border-color,box-shadow,background-color] duration-250 placeholder:text-[#9aa4b8] focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(40,93,255,0.09)]";

const Contact = () => {
  const sectionReveal = useScrollReveal();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "rameshpravin1@gmail.com";
    const subject = encodeURIComponent(
      formData.subject || `Portfolio enquiry from ${formData.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`,
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <motion.section
      className="contact-section relative overflow-hidden bg-transparent px-5 pt-[50px] pb-0 text-[#111b35] min-[561px]:px-[5%] min-[561px]:pt-[65px] min-[901px]:px-[7%] min-[901px]:pt-[70px]"
      id="contact"
      {...sectionReveal}
    >
      <div className="relative z-1 mx-auto w-full max-w-[1240px]">
        {/* Section heading */}
        <motion.div
          className="mb-[45px] max-w-[760px]"
          variants={revealItemsVariants}
        >
          <span className="mb-[25px] inline-flex items-center gap-2.5 text-[12px] font-extrabold tracking-[2.5px] text-accent">
            <span className="h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_0_5px_rgba(40,93,255,0.1)]"></span>
            GET IN TOUCH
          </span>

          <h2 className="m-0 text-[44px] leading-[1.08] font-extrabold tracking-[-1.8px] text-[#111b35] min-[561px]:text-[clamp(44px,6vw,76px)] min-[561px]:tracking-[-3px]">
            Have a project
            <br />
            <span className="text-accent">in mind?</span>
          </h2>

          <p className="mt-6 max-w-[600px] text-[15px] leading-[1.8] text-[#64708a] min-[561px]:text-[17px] min-[561px]:leading-[1.9]">
            I'm always open to discussing new opportunities, creative ideas, and
            ways to build something meaningful together. Let's turn your ideas
            into reality.
          </p>
        </motion.div>

        {/* Contact content */}
        <motion.div
          className="grid grid-cols-1 items-stretch gap-10 min-[901px]:grid-cols-[0.85fr_1.15fr] min-[901px]:gap-[45px]"
          variants={staggerItemsVariants}
        >
          {/* Left side */}
          <motion.div
            className="flex max-w-[650px] flex-col items-start py-3 min-[901px]:max-w-none"
            variants={revealItemsVariants}
          >
            <motion.div variants={revealItemsVariants}>
              <span className="text-[11px] font-extrabold tracking-[1.8px] text-accent">
                CONTACT DETAILS
              </span>
              <h3 className="mt-4 mb-3 text-[23px] leading-[1.35] font-bold tracking-[-0.7px] text-[#111b35] min-[561px]:text-[27px]">
                Let's start a conversation.
              </h3>
              <p className="m-0 text-[14px] leading-[1.8] text-[#64708a]">
                Looking for a MERN Stack Developer or have an exciting
                opportunity? Feel free to reach out.
              </p>
            </motion.div>

            <motion.a
              variants={revealFadeVariants}
              className="group mt-[35px] flex w-full items-center gap-3 rounded-[16px] border border-[#e2e8f5] bg-white px-3 py-4 text-inherit no-underline shadow-[0_10px_35px_rgba(17,27,53,0.035)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_16px_35px_rgba(40,93,255,0.1)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent/45 min-[561px]:gap-4 min-[561px]:px-[18px] min-[561px]:py-[22px]"
              href="mailto:rameshpravin1@gmail.com"
            >
              <div className="flex h-[42px] w-[42px] shrink-0 translate-x-1 items-center justify-center rounded-[13px] bg-[#edf2ff] text-accent min-[561px]:h-12 min-[561px]:w-12">
                <svg
                  className="h-[22px] w-[22px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
                <span className="text-[12px] text-[#7b859b]">Email me at</span>
                <strong className="wrap-anywhere text-[12px] font-bold text-[#111b35] min-[561px]:text-[14px]">
                  rameshpravin1@gmail.com
                </strong>
              </div>

              <span className="text-[22px] text-accent transition-transform duration-300 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
                ↗
              </span>
            </motion.a>

            <motion.div
              className="mt-[18px] flex w-full items-center gap-4 rounded-[16px] border border-[#e2e8f5] bg-white/70 p-[18px]"
              variants={revealItemsVariants}
            >
              <div className="flex h-[42px] w-[42px] shrink-0 translate-x-1 items-center justify-center rounded-[13px] bg-[#edf2ff] text-accent min-[561px]:h-12 min-[561px]:w-12">
                <svg
                  className="h-[22px] w-[22px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="3" y="7" width="18" height="14" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
                </svg>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
                <span className="text-[12px] text-[#7b859b]">Open to</span>
                <strong className="wrap-anywhere text-[12px] font-bold text-[#111b35] min-[561px]:text-[14px]">
                  MERN Stack Developer Roles
                </strong>
                <small className="text-[12px] text-[#7b859b]">
                  Remote opportunities welcome
                </small>
              </div>
            </motion.div>

            <motion.div
              className="mt-[38px] w-full"
              variants={revealItemsVariants}
            >
              <span className="text-[11px] font-extrabold tracking-[1.8px] text-accent">
                FIND ME ONLINE
              </span>

              <div className="mt-[18px] flex flex-wrap gap-3">
                <a
                  href="https://github.com/Pravin13-R"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-[15px] rounded-[10px] border border-[#dfe6f4] bg-white px-[18px] py-[13px] text-[13px] font-bold text-[#111b35] no-underline transition-[border-color,color,transform] duration-250 hover:-translate-y-[3px] hover:border-accent hover:text-accent focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent/45"
                >
                  GitHub <span className="text-[17px] text-accent">↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/pravin-r-dev"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-[15px] rounded-[10px] border border-[#dfe6f4] bg-white px-[18px] py-[13px] text-[13px] font-bold text-[#111b35] no-underline transition-[border-color,color,transform] duration-250 hover:-translate-y-[3px] hover:border-accent hover:text-accent focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent/45"
                >
                  LinkedIn <span className="text-[17px] text-accent">↗</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side: form */}
          <motion.div
            className="rounded-[18px] border border-[#dee6f5]/90 bg-white px-[17px] py-[23px] shadow-[0_24px_70px_rgba(17,27,53,0.065)] min-[561px]:rounded-[24px] min-[561px]:p-[30px] min-[901px]:p-[38px]"
            variants={revealItemsVariants}
          >
            <motion.div className="mb-7" variants={revealItemsVariants}>
              <span className="text-[11px] font-extrabold tracking-[1.8px] text-accent">
                SEND A MESSAGE
              </span>
              <h3 className="mt-4 mb-3 text-[23px] leading-[1.35] font-bold tracking-[-0.7px] text-[#111b35] min-[561px]:text-[25px]">
                Tell me about your idea.
              </h3>
              <p className="m-0 text-[14px] leading-[1.8] text-[#64708a]">
                Fill out the form and let's connect.
              </p>
            </motion.div>

            <form className="flex flex-col gap-[22px]" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-[22px] min-[561px]:grid-cols-2 min-[561px]:gap-[18px]">
                <div className="flex min-w-0 flex-col gap-2.5">
                  <label
                    htmlFor="contact-name"
                    className="text-[13px] font-bold text-[#111b35]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-2.5">
                  <label
                    htmlFor="contact-email"
                    className="text-[13px] font-bold text-[#111b35]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-2.5">
                <label
                  htmlFor="contact-subject"
                  className="text-[13px] font-bold text-[#111b35]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Job opportunity, project, collaboration..."
                  value={formData.subject}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="flex min-w-0 flex-col gap-2.5">
                <label
                  htmlFor="contact-message"
                  className="text-[13px] font-bold text-[#111b35]"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me a little about what you have in mind..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`${INPUT_CLASS} min-h-[135px] resize-y leading-[1.7]`}
                />
              </div>

              <button
                className="group flex min-h-[55px] w-full cursor-pointer items-center justify-between gap-4 rounded-[11px] border-none bg-[linear-gradient(110deg,#285dff,#6555f5)] px-5 py-[15px] text-[14px] font-bold text-white shadow-[6px_6px_12px_rgba(30,66,190,0.24),-5px_-5px_10px_rgba(255,255,255,0.75)] transition-[transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[8px_8px_16px_rgba(30,66,190,0.28),-6px_-6px_12px_rgba(255,255,255,0.85)] active:translate-y-0 active:shadow-[inset_4px_4px_8px_rgba(17,27,53,0.24),inset_-3px_-3px_7px_rgba(255,255,255,0.2)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent/45"
                type="submit"
              >
                Send Message
                <span className="text-[20px] transition-transform duration-250 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
                  ↗
                </span>
              </button>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-[50px] flex flex-col items-start justify-between gap-5 border-t border-[#dfe6f2] pt-[25px] min-[561px]:mt-[75px] min-[561px]:flex-row min-[561px]:items-center"
          variants={revealItemsVariants}
        >
          <span className="text-[10px] font-extrabold tracking-[1.6px] text-[#7b859b] min-[561px]:text-[11px]">
            GOOD THINGS START WITH A HELLO.
          </span>
          <a
            href="mailto:rameshpravin1@gmail.com"
            className="group inline-flex items-center gap-2.5 text-[14px] font-extrabold text-accent no-underline"
          >
            Say hello{" "}
            <span className="text-[19px] transition-transform duration-250 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
              ↗
            </span>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
