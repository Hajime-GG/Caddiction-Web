import { ArrowDownRight, ArrowUpRight, Box, Cpu, PenTool } from "lucide-react";
import { motion } from "motion/react";

import BlurText from "../components/reactbits/BlurText";
import ShinyText from "../components/reactbits/ShinyText";

export default function Hero() {
  return (
    <section
      id="top"
      className="
        relative
        min-h-[auto]
        overflow-hidden
        px-4 pb-8 pt-28
        sm:min-h-[calc(100vh-1rem)]
        sm:px-8 sm:pt-32
        lg:px-12
      "
    >
      {/* Ambient yellow light */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-40
          top-20
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#fdb700]/[0.08]
          blur-[120px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-60
          bottom-0
          h-[420px]
          w-[420px]
          rounded-full
          bg-[#fdb700]/[0.035]
          blur-[100px]
        "
      />

      {/* Very subtle engineering grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.035]
          [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)]
          [background-size:64px_64px]
        "
      />

      <div
        className="
          relative
          mx-auto
          flex
          min-h-0
          sm:min-h-[calc(100vh-9rem)]
          max-w-[1400px]
          flex-col
          justify-between
        "
      >
        {/* Top metadata */}
        <div
          className="
            flex
            items-center
            justify-between
            gap-4
            border-b border-[var(--border-soft)]
            pb-4
          "
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fdb700]" />

            <ShinyText className="font-mono text-[9px] uppercase tracking-[0.16em]">
              Jorhat Engineering College · Design Society
            </ShinyText>
          </div>

          <span
            className="
              hidden
              font-mono
              text-[9px]
              uppercase
              tracking-[0.16em]
              text-[var(--text-soft)]
              sm:block
            "
          >
            Session 2026 — 2027
          </span>
        </div>

        {/* Main */}
        <div
          className="
            grid
            flex-1
            items-center
            gap-10 py-10
            sm:gap-14 sm:py-14
            lg:gap-10 lg:py-10
            lg:grid-cols-[1.15fr_0.85fr]
            lg:gap-10
            lg:py-10
          "
        >
          {/* Copy */}
          <div className="max-w-3xl">

            <p
              className="
                mb-5
                font-mono
                text-[9px]
                uppercase
                tracking-[0.18em]
                text-[#fdb700]/75
              "
            >
              01 — CADD · DESIGN · MAKE
            </p>

            <h1
              className="
                text-[clamp(4.5rem,11vw,9.5rem)]
                font-black
                leading-[0.78]
                tracking-[-0.075em]
                text-[var(--text-main)]
              "
            >
              <span className="block">
                <BlurText delay={0.05}>CREATE.</BlurText>
              </span>

              <span
                className="
                  block
                  pl-[0.08em]
                  text-transparent
                  [-webkit-text-stroke:1px_rgba(255,255,255,0.45)]
                  dark:[-webkit-text-stroke:1px_rgba(255,255,255,0.45)]
                "
              >
                <BlurText delay={0.15}>MODEL.</BlurText>
              </span>

              <span className="block">
                <BlurText delay={0.25}>MAKE.</BlurText>
              </span>
            </h1>

            <div className="mt-10 max-w-xl">
              <p
                className="
                  text-base
                  leading-7
                  text-[var(--text-muted)]
                  sm:text-lg
                  sm:leading-8
                "
              >
                CADDiction is where engineering students learn to turn ideas
                into drawings, models, simulations — and things you can
                actually hold.
              </p>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/join"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[#fdb700]
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  hover:gap-3
                  hover:shadow-[0_0_35px_rgba(253,183,0,0.20)]
                "
              >
                Become a Member 

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="/team"
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[var(--border-hover)]
                  bg-[var(--page-surface)]
                  px-5
                  py-3
                  text-sm
                  font-medium
                  text-[var(--text-main)]
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-[var(--page-surface-hover)]
                "
              >
                Meet the team
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Logo glass panel */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[520px] lg:ml-auto"
          >
            <div
              className="
                relative
                aspect-square
                overflow-hidden
                rounded-[2.75rem]
                border
                border-white/[0.13]
                bg-white/[0.035]
                p-5
                shadow-[0_30px_100px_rgba(0,0,0,0.35)]
                backdrop-blur-3xl
                sm:p-7
              "
            >
              {/* Inner glass */}
              <div
                className="
                  absolute
                  inset-5
                  rounded-[2rem]
                  border
                  border-white/[0.08]
                  bg-black/[0.12]
                  sm:inset-7
                  
                "
              />

              {/* Yellow glow behind logo */}
              <div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[55%]
                  w-[55%]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-[#fdb700]/[0.12]
                  blur-[75px]
                "
              />

              {/* Actual logo */}
              <div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  w-[65%]
                  -translate-x-1/2
                  -translate-y-1/2
                  overflow-hidden
                  rounded-[2rem]
                  shadow-[0_20px_60px_rgba(0,0,0,0.30)]
                "
              >
                <img
                  src="/caddiction-logo.jpeg"
                  alt="CADDiction — Design Society of JEC"
                  className="block aspect-square w-full object-cover"
                />
              </div>

              {/* Floating labels */}
              <div
                className="
                  absolute
                  bottom-9
                  left-9
                  right-9
                  flex
                  items-center
                  justify-between
                  sm:bottom-11
                  sm:left-11
                  sm:right-11
                "
              >
                <GlassLabel icon={<PenTool size={13} />} text="CAD" />
                <GlassLabel icon={<Box size={13} />} text="3D" />
                <GlassLabel icon={<Cpu size={13} />} text="SIM" />
              </div>

              {/* Corner metadata */}
              <span
                className="
                  absolute
                  left-10
                  top-9
                  font-mono
                  text-[8px]
                  uppercase
                  tracking-[0.15em]
                  text-white/30
                  mt-2
                  ml-2
                "
              >
                CADD / 001
              </span>

              <span
                className="
                  absolute
                  right-10
                  top-9
                  font-mono
                  text-[8px]
                  uppercase
                  tracking-[0.15em]
                  text-[#fdb700]/70
                  mt-2
                  mr-2
                "
              >
                JEC
              </span>
            </div>

            {/* Caption */}
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-soft)]">
                Design Society of JEC
              </span>

              <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-soft)]">
                Creatio ex machina
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <div
          className="
            flex
            items-center
            justify-between
            flex-wrap
            gap-3
            border-t border-[var(--border-soft)]
            pt-4
          "
        >
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {["CADD", "DESIGN", "FABRICATION"].map((item, index) => (
              <span
                key={item}
                className="
                  font-mono
                  text-[8px]
                  uppercase
                  tracking-[0.14em]
                  text-[var(--text-soft)]
                "
              >
                {String(index + 1).padStart(2, "0")} / {item}
              </span>
            ))}
          </div>

          <span className="hidden font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--text-soft)] sm:block">
            Scroll to explore ↓
          </span>
        </div>
      </div>
    </section>
  );
}

function GlassLabel({ icon, text }) {
  return (
    <div
      className="
        flex
        items-center
        gap-1.5
        rounded-full
        border
        border-white/[0.10]
        bg-white/[0.055]
        px-2.5
        py-1.5
        font-mono
        text-[8px]
        tracking-[0.12em]
        text-white/55
        backdrop-blur-xl
      "
    >
      <span className="text-[#fdb700]">
        {icon}
      </span>

      {text}
    </div>
  );
}