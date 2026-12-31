
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { creations } from "../data/creations";

import SectionHeading from "../components/SectionHeading";

export default function Creations() {
  const carouselRef = useRef(null);

  const dragState = useRef({
    dragging: false,
    startX: 0,
    scrollLeft: 0,
    element: null,
  });

  const scroll = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const amount = carousel.clientWidth * 0.8;

    carousel.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const carousel = e.currentTarget;

    dragState.current = {
      dragging: true,
      startX: e.clientX,
      scrollLeft: carousel.scrollLeft,
      element: carousel,
    };

    carousel.classList.add("is-dragging");
  };

  const handlePointerMove = (e) => {
    const state = dragState.current;

    if (!state.dragging || !state.element) return;

    const distance = e.clientX - state.startX;

    state.element.scrollLeft = state.scrollLeft - distance;
  };

  const handlePointerUp = () => {
    const state = dragState.current;

    state.element?.classList.remove("is-dragging");

    state.dragging = false;
    state.element = null;
  };

  return (
    <section className="px-4 pb-20 sm:px-8 sm:pb-28 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-[var(--text-soft)] sm:text-[11px]">
              03 — THE CREATIONS
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              A few things we've built.
            </h2>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("prev")}
              aria-label="Previous photographs"
              className="
                flex h-9 w-9 items-center justify-center
                rounded-full border border-[var(--border-soft)]
                bg-[var(--page-surface)]
                text-[var(--text-main)]
                transition-colors hover:border-[#fdb700]/50
                hover:text-[#fdb700]
                sm:h-10 sm:w-10
              "
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => scroll("next")}
              aria-label="Next photographs"
              className="
                flex h-9 w-9 items-center justify-center
                rounded-full border border-[var(--border-soft)]
                bg-[var(--page-surface)]
                text-[var(--text-main)]
                transition-colors hover:border-[#fdb700]/50
                hover:text-[#fdb700]
                sm:h-10 sm:w-10
              "
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="creations-carousel"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {creations.map((item, index) => (
            <article
              key={item.id}
              className="creations-carousel__item"
            >
              <div className="
                group relative aspect-[4/3] overflow-hidden
                rounded-[1.5rem]
                border border-[var(--border-soft)]
                bg-[var(--page-surface)]
              ">

                {/* Ambient background / fallback */}
                <div className="
                  absolute inset-0
                  bg-[radial-gradient(circle_at_50%_40%,rgba(253,183,0,0.12),transparent_55%)]
                " />

                {/* Photograph */}
                <img
                src={item.image}
                alt={`${item.title} — CADDiction`}
                loading="lazy"
                decoding="async"
                draggable="false"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className={`
                  absolute inset-0 h-full w-full
                  ${item.id === "creation-06"
                    ? "object-contain p-3"
                    : "object-cover"
                  }
                  transition-transform duration-700
                  group-hover:scale-[1.035]
                `}
              />

                {/* Caption */}
                <div className="
                  absolute inset-x-0 bottom-0
                  flex items-end justify-between gap-3
                  bg-gradient-to-t from-black/75 via-black/20 to-transparent
                  p-4 sm:p-5
                ">
                  <div>
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/50">
                      {item.category}
                    </span>

                    <p className="mt-1 text-sm font-medium text-white">
                      {item.title}
                    </p>
                  </div>

                  <span className="font-mono text-[9px] text-white/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--text-soft)]">
          And many more to come...
        </p>

      </div>
    </section>
  );
}
