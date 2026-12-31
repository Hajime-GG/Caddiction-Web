import { ArrowUpRight, Box, Hammer, Layers3, Trophy } from "lucide-react";
import { useState } from "react";
import EventGalleryModal from "../components/EventGalleryModal";
import { motion } from "motion/react";

import AnimatedContent from "../components/reactbits/AnimatedContent";
import SpotlightCard from "../components/reactbits/SpotlightCard";

import { events, workshops } from "../data/content";

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);
    const eventIcons = {
    CADX: Box,
    CADENCE: Layers3,
    "TOOTHPICK TOWER": Trophy,
    "ICE-CREAM STICK BRIDGE": Hammer,
  };

  return (
    <main className="min-h-screen bg-[var(--page-bg)] text-[var(--text-main)]">
      
      {/* =====================================================
          INTRO
          ===================================================== */}

      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-28 lg:pt-40">

        {/* Ambient light */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-40
            top-20
            h-[450px]
            w-[450px]
            rounded-full
            bg-[#fdb700]/[0.07]
            blur-[130px]
          "
        />

        <div className="relative mx-auto max-w-[1400px]">

          <AnimatedContent>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#fdb700]" />

              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-soft)]">
                Phoenix · JEC
              </p>
            </div>
          </AnimatedContent>

          <AnimatedContent delay={0.08}>
            <h1
              className="
                max-w-5xl
                text-[clamp(4rem,10vw,9rem)]
                font-black
                leading-[0.82]
                tracking-[-0.075em]
              "
            >
              WE DON'T JUST
              <span className="block text-[#fdb700]">
                DESIGN.
              </span>
            </h1>
          </AnimatedContent>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.55fr]">

            <AnimatedContent delay={0.15}>
              <p
                className="
                  max-w-2xl
                  text-base
                  leading-7
                  text-[var(--text-muted)]
                  sm:text-lg
                  sm:leading-8
                "
              >
                From CAD competitions to structures made from nothing but
                toothpicks and ice-cream sticks, our events turn ideas into
                something you can actually hold.
              </p>
            </AnimatedContent>

            <AnimatedContent delay={0.22}>
              <div className="flex items-end lg:justify-end">
                <div
                  className="
                    rounded-2xl
                    border
                    border-[var(--border-soft)]
                    bg-[var(--page-surface)]
                    px-5
                    py-4
                    backdrop-blur-2xl
                  "
                >
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--text-soft)]">
                    Annual college fest
                  </p>

                  <p className="mt-1 text-xl font-semibold">
                    PHOENIX
                  </p>

                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-[#fdb700]/70">
                    Build · Compete · Create
                  </p>
                </div>
              </div>
            </AnimatedContent>

          </div>
        </div>
      </section>

      {/* =====================================================
          EVENTS
          ===================================================== */}

      <section className="px-5 pb-28 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-[1400px]">

          {/* Section heading */}
          <div className="mb-8 flex items-end justify-between gap-6 border-b border-[var(--border-soft)] pb-4">

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-[#fdb700]/75">
                01 — OUR EVENTS
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Things we make people build.
              </h2>
            </div>

            <span className="hidden font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-soft)] sm:block">
              04 EVENTS
            </span>

          </div>

          {/* Event cards */}
          {/* Event cards */}
<div className="grid gap-4 lg:grid-cols-2">

  {events.map((event, index) => {
    const Icon = event.icon;

    return (
      <AnimatedContent
        key={event.name}
        delay={index * 0.07}
      >
        <SpotlightCard
          onClick={() => setSelectedEvent(event)}
          className="
            group
            relative
            min-h-[380px]
            cursor-pointer
            rounded-[2rem]
            border
            border-[var(--border-soft)]
            bg-[var(--page-surface)]
            p-6
            backdrop-blur-2xl
            transition-all
            duration-500
            hover:border-white/[0.16]
            sm:p-8
          "
        >

          {/* Top */}
          <div className="relative z-10 flex items-start justify-between">

            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                border-[var(--border-soft)]
                bg-[var(--page-surface-hover)]
              "
            >
              <Icon
                size={19}
                strokeWidth={1.5}
                className="text-[#fdb700]"
              />
            </div>

            <span className="font-mono text-[9px] tracking-[0.15em] text-[var(--text-soft)]">
              {event.number}
            </span>

          </div>

          {/* Content */}
          <div className="relative z-10 mt-20">

            <p className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#fdb700]/70">
              {event.category}
            </p>

            <h3
              className="
                mt-2
                max-w-xl
                text-3xl
                font-bold
                uppercase
                leading-none
                tracking-[-0.045em]
                sm:text-4xl
              "
            >
              {event.name}
            </h3>

            <p
              className="
                mt-5
                max-w-lg
                text-sm
                leading-6
                text-[var(--text-muted)]
              "
            >
              {event.description}
            </p>

          </div>

          {/* Bottom */}
          <div
            className="
              absolute
              bottom-6
              left-6
              right-6
              z-10
              flex
              items-end
              justify-between
              sm:bottom-8
              sm:left-8
              sm:right-8
            "
          >

            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="
                    rounded-full
                    border
                    border-[var(--border-soft)]
                    bg-[var(--page-surface-hover)]
                    px-2.5
                    py-1.5
                    font-mono
                    text-[7px]
                    uppercase
                    tracking-[0.12em]
                    text-[var(--text-soft)]
                  "
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-[var(--border-soft)]
                bg-[var(--page-surface-hover)]
                transition-all
                duration-300
                group-hover:border-[#fdb700]/40
                group-hover:bg-[#fdb700]
                group-hover:text-black
              "
            >
              <ArrowUpRight size={15} />
            </div>

          </div>

        </SpotlightCard>
      </AnimatedContent>
    );
  })}

</div>
        </div>
      </section>

            {/* =====================================================
          EVENTS
          ===================================================== */}

      <section className="px-5 pb-28 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-[1400px]">

          {/* Section heading */}
          <div className="mb-8 flex items-end justify-between gap-6 border-b border-[var(--border-soft)] pb-4">

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-[#fdb700]/75">
                02 — WORKSHOPS
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Learn it. Design it. Build it.
              </h2>
            </div>

            <span className="hidden font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-soft)] sm:block">
              04 WORKSHOPS
            </span>

          </div>

<div className="grid gap-4 lg:grid-cols-2">

  {workshops.map((event, index) => {
    const Icon = event.icon;

    return (
      <AnimatedContent
        key={event.name}
        delay={index * 0.07}
      >
        <SpotlightCard
          onClick={() => setSelectedEvent(event)}
          className="
            group
            relative
            min-h-[380px]
            cursor-pointer
            rounded-[2rem]
            border
            border-[var(--border-soft)]
            bg-[var(--page-surface)]
            p-6
            backdrop-blur-2xl
            transition-all
            duration-500
            hover:border-white/[0.16]
            sm:p-8
          "
        >

          {/* Top */}
          <div className="relative z-10 flex items-start justify-between">

            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                border-[var(--border-soft)]
                bg-[var(--page-surface-hover)]
              "
            >
              <Icon
                size={19}
                strokeWidth={1.5}
                className="text-[#fdb700]"
              />
            </div>

            <span className="font-mono text-[9px] tracking-[0.15em] text-[var(--text-soft)]">
              {event.number}
            </span>

          </div>

          {/* Content */}
          <div className="relative z-10 mt-20">

            <p className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#fdb700]/70">
              {event.category}
            </p>

            <h3
              className="
                mt-2
                max-w-xl
                text-3xl
                font-bold
                uppercase
                leading-none
                tracking-[-0.045em]
                sm:text-4xl
              "
            >
              {event.name}
            </h3>

            <p
              className="
                mt-5
                max-w-lg
                text-sm
                leading-6
                text-[var(--text-muted)]
              "
            >
              {event.description}
            </p>

          </div>

          {/* Bottom */}
          <div
            className="
              absolute
              bottom-6
              left-6
              right-6
              z-10
              flex
              items-end
              justify-between
              sm:bottom-8
              sm:left-8
              sm:right-8
            "
          >

            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="
                    rounded-full
                    border
                    border-[var(--border-soft)]
                    bg-[var(--page-surface-hover)]
                    px-2.5
                    py-1.5
                    font-mono
                    text-[7px]
                    uppercase
                    tracking-[0.12em]
                    text-[var(--text-soft)]
                  "
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-[var(--border-soft)]
                bg-[var(--page-surface-hover)]
                transition-all
                duration-300
                group-hover:border-[#fdb700]/40
                group-hover:bg-[#fdb700]
                group-hover:text-black
              "
            >
              <ArrowUpRight size={15} />
            </div>

          </div>

        </SpotlightCard>
      </AnimatedContent>
    );
  })}

</div>
        </div>
        </section>
      

      {/* =====================================================
          PHOENIX STATEMENT
          ===================================================== */}

      <section className="px-5 pb-28 sm:px-8 lg:px-12">

        <AnimatedContent>
          <div
            className="
              relative
              mx-auto
              max-w-[1400px]
              overflow-hidden
              rounded-[2.5rem]
              border
              border-[var(--border-soft)]
              bg-[#fdb700]
              p-7
              text-black
              sm:p-10
              lg:p-14
            "
          >

            <div
              aria-hidden="true"
              className="
                absolute
                -right-24
                -top-24
                h-72
                w-72
                rounded-full
                border-[35px]
                border-black/[0.06]
              "
            />

            <div className="relative max-w-4xl">

              <p className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-60">
                PHOENIX · CADDiction
              </p>

              <h2
                className="
                  mt-5
                  text-[clamp(3rem,7vw,7rem)]
                  font-black
                  uppercase
                  leading-[0.85]
                  tracking-[-0.065em]
                "
              >
                Built to be
                <br />
                tested.
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-6 opacity-70 sm:text-base">
                Our most popular Phoenix events aren't about having the
                fanciest equipment. They're about taking a simple set of
                materials, a difficult problem and seeing what you can make
                happen.
              </p>

            </div>

          </div>
        </AnimatedContent>

      </section>
        {selectedEvent && (
  <EventGalleryModal
    event={selectedEvent}
    onClose={() => setSelectedEvent(null)}
  />
)}
    </main>
  );
}