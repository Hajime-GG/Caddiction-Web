import { motion } from "motion/react";

import SectionHeading from "../components/SectionHeading";
import AnimatedContent from "../components/reactbits/AnimatedContent";
import { principles } from "../data/content";

export default function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <SectionHeading
          eyebrow="01 — THE SOCIETY"
          title={
            <>
              Engineering, but <em>make it.</em>
            </>
          }
          text="CADDiction is JEC's design society — a student-led space for learning CAD, solving design problems, teaching each other and getting our hands dirty."
        />

        {/* Main content */}
        <div className="mt-10 grid gap-7 sm:mt-16 sm:gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">

          {/* Statement */}
          <AnimatedContent
            className="
              flex flex-col justify-between
              rounded-[2rem]
              border border-white/[0.09]
              bg-white/[0.025]
              p-6
              shadow-[0_20px_70px_rgba(0,0,0,.12)]
              backdrop-blur-xl
              sm:p-10
            "
          >
            <div>
              <p
                className="
                  m-0
                  text-[clamp(2.8rem,6vw,5.5rem)]
                  font-extrabold
                  leading-[0.9]
                  tracking-[-0.06em]
                  text-white
                "
              >
                Creatio{" "}
                <span className="text-[#fdb700]">ex</span>{" "}
                machina.
              </p>

              <p
                className="
                  mt-5
                  max-w-md
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.12em]
                  text-white/30
                "
              >
                Creation from the machine — our take on the classic phrase.
              </p>
            </div>

            <div>
              <p
                className="
                  mt-7 sm:mt-10
                  max-w-xl
                  text-base
                  leading-7
                  text-white/55
                "
              >
                CADDiction is where ideas take shape through lines, surfaces
                and simulations. We learn to turn concepts into precise
                models, explore designs through CAD, and bring what exists on
                a screen closer to reality. From the first sketch to the final
                build, we create, experiment and learn from the machine.
              </p>
            </div>

            <div className="mt-10 sm:mt-16">
              <div className="mb-7 h-px w-16 bg-[#fdb700]/60" />

              <p className="max-w-xl text-base leading-7 text-white/55">
                We believe software is only the beginning. A good model should
                explain an idea. A good drawing should survive scrutiny. And a
                good competition should make you want to try again.
              </p>
            </div>
          </AnimatedContent>

          {/* Principles */}
          <motion.div
            className="grid gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.18,
            }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {principles.map(([num, title, text]) => (
              <motion.article
                key={num}
                variants={{
                  hidden: {
                    opacity: 0,
                    scale: 0.96,
                    filter: "blur(8px)",
                  },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="
                  group
                  flex min-h-0 items-start gap-4
sm:min-h-[150px] sm:gap-5
                  rounded-[1.5rem]
                  border border-white/[0.08]
                  bg-white/[0.025]
                  p-5 sm:p-6
                  backdrop-blur-xl
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-white/[0.14]
                  hover:bg-white/[0.045]
                "
              >
                <span
                  className="
                    pt-1
                    font-mono
                    text-[10px]
                    tracking-wider
                    text-[#fdb700]/70
                  "
                >
                  {num}
                </span>

                <div>
                  <h3
                    className="
                      m-0
                      text-lg
                      font-semibold
                      tracking-tight
                      text-white
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      mt-2
                      max-w-md
                      text-sm
                      leading-6
                      text-white/45
                    "
                  >
                    {text}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}