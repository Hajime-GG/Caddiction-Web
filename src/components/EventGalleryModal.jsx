
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";

export default function EventGalleryModal({ event, onClose }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    duration: 22,
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);


  useEffect(() => {
    setSelectedIndex(0);
    emblaApi?.scrollTo(0, true);
  }, [event, emblaApi]);


  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);


  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();

      if (event.key === "ArrowLeft") {
        emblaApi?.scrollPrev();
      }

      if (event.key === "ArrowRight") {
        emblaApi?.scrollNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [emblaApi, onClose]);


  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="
          fixed inset-0 z-[100]
          flex items-center justify-center
          bg-black/75
          px-4 py-8
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          className="
            relative w-full max-w-[1050px]
            overflow-hidden rounded-[2rem]
            border border-white/[0.12]
            bg-[var(--page-surface)]
            shadow-[0_30px_100px_rgba(0,0,0,.45)]
          "
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{
            duration: 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event gallery"
            className="
              absolute right-4 top-4 z-20
              flex h-10 w-10 items-center justify-center
              rounded-full border border-white/[0.12]
              bg-black/40 text-white/70
              transition-colors duration-200
              hover:bg-[#fdb700] hover:text-black
            "
          >
            <X size={17} />
          </button>

          {/* Gallery */}
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex touch-pan-y">
                {event.images.map((image, index) => (
                  <div
                    key={`${event.title}-${index}`}
                    className="
                      min-w-0 flex-[0_0_100%]
                      select-none
                    "
                  >
                    <div className="relative aspect-[16/9] bg-black">
                      <img
                        src={image}
                        alt={`${event.title} ${index + 1}`}
                        loading={
                          Math.abs(index - selectedIndex) <= 1
                            ? "eager"
                            : "lazy"
                        }
                        decoding="async"
                        fetchPriority={index === selectedIndex ? "high" : "auto"}
                        className="h-full w-full object-cover"
                        draggable="false"
                      />

                      <div
                        className="
                          pointer-events-none absolute inset-0
                          bg-gradient-to-t from-black/50
                          via-transparent to-transparent
                        "
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Previous */}
            {selectedIndex > 0 && (
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous image"
                className="
                  absolute left-4 top-1/2
                  flex h-10 w-10 -translate-y-1/2
                  items-center justify-center
                  rounded-full border border-white/[0.15]
                  bg-black/45 text-white
                  transition-colors duration-200
                  hover:bg-[#fdb700] hover:text-black
                "
              >
                <ArrowLeft size={16} />
              </button>
            )}

            {/* Next */}
            {selectedIndex < event.images.length - 1 && (
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next image"
                className="
                  absolute right-4 top-1/2
                  flex h-10 w-10 -translate-y-1/2
                  items-center justify-center
                  rounded-full border border-white/[0.15]
                  bg-black/45 text-white
                  transition-colors duration-200
                  hover:bg-[#fdb700] hover:text-black
                "
              >
                <ArrowRight size={16} />
              </button>
            )}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 pt-4">
            {event.images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`
                  h-1.5 rounded-full transition-all duration-200
                  ${
                    selectedIndex === index
                      ? "w-5 bg-[#fdb700]"
                      : "w-1.5 bg-white/25 hover:bg-white/45"
                  }
                `}
              />
            ))}
          </div>

          {/* Information */}
          <div className="p-6 sm:p-8">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#fdb700]">
              {event.tag}
            </p>

            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                className="
                  text-3xl font-black uppercase
                  leading-none tracking-[-0.05em] sm:text-5xl
                "
              >
                {event.title}
              </h2>

              <span className="font-mono text-[8px] tracking-[0.15em] text-[var(--text-soft)]">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(event.images.length).padStart(2, "0")}
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
              {event.text}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
