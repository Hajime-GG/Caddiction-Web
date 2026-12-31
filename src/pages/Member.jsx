import { X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { handleImageError } from "../utils/handleImageError";

export default function Member({
  member,
  generation,
  onClose,
}) {
  return (
    <AnimatePresence>
      {member && generation && (
        <>
          {/* Backdrop */}
          <motion.div
  className="fixed inset-0 z-[100] bg-black/70"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.18, ease: "linear" }}
  onClick={onClose}
/>

          {/* Modal */}
          <motion.div
  className="
    fixed inset-0 z-[110]
    flex items-center justify-center
    p-4 sm:p-6
  "
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: 8 }}
  transition={{
    duration: 0.22,
    ease: [0.22, 1, 0.36, 1],
  }}
>
            <div
              className="
                relative
                max-h-[90vh]
                w-full
                max-w-[900px]
                overflow-y-auto
                rounded-[2rem]
                border
                border-white/[0.12]
                bg-[#111]/95
                p-3
                shadow-[0_30px_100px_rgba(0,0,0,0.5)]
                backdrop-blur-lg
                sm:p-4
                [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              "
              onClick={(event) => event.stopPropagation()}
            >
              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close member profile"
                className="
                  absolute
                  right-6
                  top-6
                  z-20
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/[0.12]
                  bg-black/40
                  text-white/70
                  transition-all duration-300
                  hover:rotate-90
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <X size={17} />
              </button>

              <div className="grid overflow-hidden rounded-[1.5rem] bg-white/[0.025] lg:grid-cols-[0.8fr_1.2fr] ">

                {/* Image */}
                <div className="relative min-h-[360px] lg:min-h-[560px]">
                  <img
                  src={member.image || "/team/nopic.png"}
                  alt={member.name}
                  loading="eager"
                  decoding="async"
                  onError={handleImageError}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#fdb700]">
                      {generation.label} · {generation.session}
                    </p>
                  </div>
                </div>

                {/* Information */}
                <div className="flex flex-col justify-center p-7 sm:p-10">

                  <p className="font-mono text-[12px] uppercase tracking-[0.17em] pl-2 text-[#fdb700]">
                    {member.role}
                  </p>

                  <h2
                    className="
                      mt-3
                      text-[clamp(2.8rem,6vw,5.5rem)]
                      font-black
                      leading-[0.85]
                      tracking-[-0.07em]
                      text-white
                    "
                  >
                    {member.name}
                  </h2>

                  <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">
                    {member.department} · {generation.session}
                  </p>

                  <div className="my-7 h-px bg-white/[0.08]" />

                  <p className="text-sm leading-7 text-white/55 sm:text-base">
                    {member.bio}
                  </p>

                  {/* Skills */}
                  <div className="mt-8">
                    <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/30">
                      Works with
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="
                            rounded-full
                            border
                            border-white/[0.09]
                            bg-white/[0.035]
                            px-3
                            py-2
                            font-mono
                            text-[8px]
                            uppercase
                            tracking-[0.1em]
                            text-white/50
                          "
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Website builder credit */}
                  {member.website && (
                    <div
                      className="
                        mt-8
                        rounded-2xl
                        border
                        border-[#fdb700]/15
                        bg-[#fdb700]/[0.035]
                        p-4
                      "
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-[#fdb700]/70">
                            Digital · CADDiction
                          </p>

                          <p className="mt-2 text-sm text-white/55">
                            Website and digital experience by this member.
                          </p>
                        </div>

                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-[#fdb700]/70"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}