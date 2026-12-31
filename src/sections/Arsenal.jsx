import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import { tools } from "../data/content";

export default function Arsenal() {
  return (
    <section
      id="arsenal"
      className="px-4 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="flex items-end justify-between gap-8">
          <SectionHeading
            eyebrow="02 — THE ARSENAL"
            title="Tools are just the start."
            text="From drafting and parametric modelling to structural analysis and fabrication, we learn the workflows behind the software."
          />

          <span
            className="
              hidden shrink-0
              pb-2
              font-mono text-[9px]
              tracking-[0.14em]
              text-white/25
              sm:block
            "
          >
            {String(tools.length).padStart(2, "0")} TOOLS
          </span>
        </div>

        
{/* Tool grid */}
<div
  className="
    mt-9 grid grid-cols-2 gap-3
    sm:mt-14
    lg:grid-cols-3
  "
>
  {tools.map((tool, index) => (
    <SpotlightCard
      key={tool.name}
      className="
        group relative
        flex min-h-[180px] flex-col
        rounded-[1.25rem]
        border border-white/[0.08]
        bg-white/[0.025]
        p-4
        backdrop-blur-xl
        transition-all duration-300
        hover:-translate-y-1
        hover:border-white/[0.14]
        hover:bg-white/[0.045]
        hover:shadow-[0_20px_60px_rgba(0,0,0,.16)]
        sm:min-h-[210px] sm:rounded-[1.5rem] sm:p-6
      "
    >
      {/* Top */}
      <div className="flex items-start justify-between">
        <div
          className="
            flex h-8 w-8 items-center justify-center
            rounded-lg
            border border-white/[0.08]
            bg-white/[0.04]
            text-[#fdb700]
            transition-transform duration-300
            group-hover:scale-105
            sm:h-10 sm:w-10 sm:rounded-xl
          "
        >
          <span className="text-xs sm:text-sm">
            {tool.icon}
          </span>
        </div>

        <ArrowUpRight
          size={15}
          className="
            text-white/20
            transition-all duration-300
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            group-hover:text-[#fdb700]
          "
        />
      </div>

      {/* Logo */}
      <div className="flex h-[76px] items-center justify-center sm:h-[90px]">
        <img
          src={tool.image}
          alt={tool.name}
          loading="lazy"
          decoding="async"
          className="
            block
            max-h-[55px] max-w-[68%]
            object-contain
            sm:max-h-[65px] sm:max-w-[72%]
          "
        />
      </div>

      {/* Content */}
      <div className="mt-auto pt-3">
        <p
          className="
            mb-1.5 font-mono
            text-[8px] uppercase tracking-[0.13em]
            text-white/30
            sm:text-[9px]
          "
        >
          {tool.short}
        </p>

        <h3
          className="
            m-0 text-lg font-semibold
            tracking-[-0.03em] text-white
            sm:text-2xl
          "
        >
          {tool.name}
        </h3>
      </div>

      {/* Number */}
      <span
        className="
          absolute bottom-4 right-4
          font-mono text-[8px]
          tracking-wider text-white/15
          sm:bottom-5 sm:right-6 sm:text-[9px]
        "
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </SpotlightCard>
  ))}
</div>


      </div>
    </section>

    
  );
}