import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Users,
  ChevronDown,
  Plus,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import AnimatedContent from "../components/reactbits/AnimatedContent";
import Member from "./Member";
import { generations } from "../data/team";
import {getGenerationNumber} from "../data/team";
import { handleImageError } from "../utils/handleImageError";


// REUSABLE MEMBER CAROUSEL


function MemberCarousel({
  members,
  generation,
  openMember,
  dragHandlers,
}) {
  if (!members.length) return null;

  return (
    <div
      className="member-carousel"
      onPointerDown={dragHandlers.onPointerDown}
      onPointerMove={dragHandlers.onPointerMove}
      onPointerUp={dragHandlers.onPointerUp}
      onPointerCancel={dragHandlers.onPointerUp}
      onClickCapture={dragHandlers.onClickCapture}
    >
      {members.map((member, memberIndex) => (
        <div className="member-carousel__item" key={member.id}>
          <AnimatedContent delay={memberIndex * 0.04}>
            <button
              type="button"
              onClick={() => openMember(member, generation)}
              className="group block h-full w-full text-left"
              aria-label={`View ${member.name}'s profile`}
            >
              <motion.article
                whileHover={{ y: -5 }}
                transition={{
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  relative flex h-full flex-col overflow-hidden
                  rounded-[1.5rem]
                  border border-[var(--border-soft)]
                  bg-[var(--page-surface)]
                  p-2.5 backdrop-blur-2xl
                  transition-colors duration-300
                  group-hover:border-white/[0.16]
                "
              >
                {/* Photo */}
                <div
                  className="
                    relative aspect-[4/4.5] overflow-hidden
                    rounded-[1.15rem]
                    bg-[var(--page-surface-hover)]
                  "
                >
                  <img
            src={member.image || "/team/nopic.png"}
            alt={member.name}
            onError={handleImageError}
            className="
              h-full w-full object-cover grayscale
              transition-all duration-700
              group-hover:scale-[1.035]
              group-hover:grayscale-0
            "
          />

                  <div
                    className="
                      absolute inset-0 bg-gradient-to-t
                      from-black/65 via-black/5 to-transparent
                    "
                  />

                  <span
                    className="
                      absolute left-3 top-3 font-mono
                      text-[8px] tracking-[0.15em] text-white/50
                    "
                  >
                    {String(memberIndex + 1).padStart(2, "0")}
                  </span>

                  {member.website && (
                    <span
                      className="
                        absolute right-2 top-2 rounded-full
                        border border-[#fdb700]/30 bg-black/40
                        px-2 py-1.5 font-mono text-[7px]
                        uppercase tracking-[0.12em]
                        text-[#fdb700] backdrop-blur-xl
                      "
                    >
                      Website · Builder
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 right-3">
                    <p
                      className="
                        font-mono text-[7px] uppercase
                        tracking-[0.15em] text-[#fdb700]
                      "
                    >
                      {member.role}
                    </p>

                    <h3
                      className="
                        mt-1 text-lg font-semibold
                        tracking-tight text-white
                      "
                    >
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Card footer */}
                <div
                  className="
                    mt-auto flex items-center justify-between
                    px-1.5 pb-1 pt-3
                  "
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <CalendarDays
                      size={12}
                      strokeWidth={1.5}
                      className="shrink-0 text-[var(--text-soft)]"
                    />

                    <span
                      className="
                        truncate font-mono text-[7px]
                        uppercase tracking-[0.1em]
                        text-[var(--text-soft)]
                      "
                    >
                      {generation.session}
                    </span>
                  </div>

                  <span
                    className="
                      flex h-7 w-7 shrink-0 items-center justify-center
                      rounded-full border border-[var(--border-soft)]
                      text-[var(--text-soft)] transition-all duration-300
                      group-hover:border-[#fdb700]/40
                      group-hover:bg-[#fdb700]
                      group-hover:text-black
                    "
                  >
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </motion.article>
            </button>
          </AnimatedContent>
        </div>
      ))}
    </div>
  );
}


// MAIN TEAM PAGE


export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedGeneration, setSelectedGeneration] = useState(null);

  const selectedTeamPanelRef = useRef(null);


  const [expandedTeams, setExpandedTeams] = useState({});


  const [selectedTeams, setSelectedTeams] = useState({});


  const dragState = useRef({
    dragging: false,
    startX: 0,
    scrollLeft: 0,
    element: null,
    moved: false,
  });

  // CAROUSEL DRAG HANDLERS


  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const carousel = e.currentTarget;

    dragState.current = {
      dragging: true,
      startX: e.clientX,
      scrollLeft: carousel.scrollLeft,
      element: carousel,
      moved: false,
    };

    carousel.classList.add("is-dragging");
  };

  const handlePointerMove = (e) => {
    const state = dragState.current;

    if (!state.dragging || !state.element) return;

    const distance = e.clientX - state.startX;

    if (Math.abs(distance) > 6) {
      state.moved = true;
    }

    if (state.moved) {
      state.element.scrollLeft = state.scrollLeft - distance;
    }
  };

  const handlePointerUp = () => {
    const state = dragState.current;

    state.element?.classList.remove("is-dragging");
    state.dragging = false;
    state.element = null;
  };

  const handleClickCapture = (e) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  const dragHandlers = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onClickCapture: handleClickCapture,
  };


  // MEMBER MODAL


  const openMember = (member, generation) => {
    setSelectedMember(member);
    setSelectedGeneration(generation);
  };

  const closeMember = () => {
    setSelectedMember(null);
    setSelectedGeneration(null);
  };

  useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMember]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMember();
      }
    };

    if (selectedMember) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMember]);


  // TEAM GRID CONTROLS


  const toggleTeams = (generationId) => {
    const isExpanded = Boolean(expandedTeams[generationId]);

    setExpandedTeams((previous) => ({
      ...previous,
      [generationId]: !isExpanded,
    }));


    if (isExpanded) {
      setSelectedTeams((previous) => ({
        ...previous,
        [generationId]: null,
      }));
    }
  };

  const toggleTeamSelection = (generationId, teamId) => {
    setSelectedTeams((previous) => ({
      ...previous,
      [generationId]:
        previous[generationId] === teamId ? null : teamId,
    }));
  };

  useEffect(() => {
  const hasSelectedTeam = Object.values(selectedTeams).some(Boolean);

  if (!hasSelectedTeam || !selectedTeamPanelRef.current) return;

  selectedTeamPanelRef.current.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, [selectedTeams]);

  const getMembersByIds = (generation, ids = []) => {
    return ids
      .map((id) => generation.members.find((member) => member.id === id))
      .filter(Boolean);
  };


  // PAGE


  return (
    <main className="min-h-screen bg-[var(--page-bg)] text-[var(--text-main)]">

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-28 lg:pt-40">

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -left-40 top-20
            h-[450px] w-[450px] rounded-full
            bg-[#fdb700]/[0.055] blur-[130px]
          "
        />

        <div className="relative mx-auto max-w-[1400px]">

          <AnimatedContent>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#fdb700]" />

              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-soft)]">
                Design Society of JEC · People
              </p>
            </div>
          </AnimatedContent>

          <AnimatedContent delay={0.08}>
            <h1
              className="
                max-w-5xl text-[clamp(4rem,10vw,9rem)]
                font-black leading-[0.82] tracking-[-0.075em]
              "
            >
              MEET THE
              <span className="block text-[#fdb700]">
                PEOPLE.
              </span>
            </h1>
          </AnimatedContent>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.55fr]">

            <AnimatedContent delay={0.15}>
              <p
                className="
                  max-w-2xl text-base leading-7
                  text-[var(--text-muted)] sm:text-lg sm:leading-8
                "
              >
                Three generations. One society. A community built around
                designing, modelling, making and sharing what we learn.
              </p>
            </AnimatedContent>

            <AnimatedContent delay={0.22}>
              <div className="flex lg:justify-end">
                <div
                  className="
                    flex items-center gap-4 rounded-2xl
                    border border-[var(--border-soft)]
                    bg-[var(--page-surface)] px-5 py-4
                    backdrop-blur-2xl
                  "
                >
                  <Users
                    size={18}
                    strokeWidth={1.5}
                    className="text-[#fdb700]"
                  />

                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-soft)]">
                      Since
                    </p>
                    <p className="mt-1 text-xl font-semibold">2024</p>
                  </div>

                  <div className="mx-1 h-8 w-px bg-[var(--border-soft)]" />

                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--text-soft)]">
                      Generations
                    </p>
                    <p className="mt-1 text-xl font-semibold">{getGenerationNumber()}</p>
                  </div>
                </div>
              </div>
            </AnimatedContent>

          </div>
        </div>
      </section>

      {/* =====================================================
          GENERATIONS
      ===================================================== */}

      <section className="px-5 pb-32 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1400px]">

          {generations.map((generation) => {
            const leadershipMembers = getMembersByIds(
              generation,
              generation.leadershipMemberIds ?? generation.members.map(
                (member) => member.id
              )
            );

            const isTeamsExpanded = Boolean(
              expandedTeams[generation.id]
            );

            const selectedTeamId = selectedTeams[generation.id];

            const selectedTeam = generation.teams?.find(
              (team) => team.id === selectedTeamId
            );

            const teamLeads = selectedTeam
              ? getMembersByIds(generation, selectedTeam.leadIds)
              : [];

            const teamMembers = selectedTeam
              ? getMembersByIds(generation, selectedTeam.memberIds)
              : [];

            return (
              <section
                key={generation.id}
                className="mb-24 last:mb-0"
              >

                {/* =====================================================
                    GENERATION HEADING
                ===================================================== */}

                <AnimatedContent>
                  <div className="mb-8 border-b border-[var(--border-soft)] pb-5">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                      <div>
                        <div className="flex items-center gap-3">

                          <span className="font-mono text-[10px] tracking-[0.15em] text-[#fdb700]">
                            {generation.label}
                          </span>

                          {generation.current && (
                            <span
                              className="
                                rounded-full border border-[#fdb700]/20
                                bg-[#fdb700]/[0.07] px-2 py-1
                                font-mono text-[9px] uppercase
                                tracking-[0.12em] text-[#fdb700]
                              "
                            >
                              Current
                            </span>
                          )}

                        </div>

                        <h2
                          className="
                            mt-2 text-3xl font-bold
                            tracking-[-0.04em] sm:text-4xl
                          "
                        >
                          {generation.session}
                        </h2>
                      </div>

                      <div className="max-w-md">
                        <p className="text-sm leading-6 text-[var(--text-muted)]">
                          {generation.description}
                        </p>
                      </div>

                    </div>
                  </div>
                </AnimatedContent>

                {/* =====================================================
                    SOCIETY LEADERSHIP CAROUSEL
                ===================================================== */}

                <div className="mb-12">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#fdb700]">
                        {generation.current
                          ? "The people leading the society"
                          : "The people that lead the society"}
                      </p>

                      <h3 className="mt-1 text-xl font-semibold tracking-tight">
                        Society Leadership
                      </h3>
                    </div>

                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--text-soft)]">
                      {leadershipMembers.length} Members
                    </span>
                  </div>

                  <MemberCarousel
                    members={leadershipMembers}
                    generation={generation}
                    openMember={openMember}
                    dragHandlers={dragHandlers}
                  />
                </div>

                {/* =====================================================
                    TEAMS & DEPARTMENTS
                ===================================================== */}

                {generation.teams?.length > 0 && (
                  <div className="mt-14">

                    {/* Collapsible heading */}

                    <button
                      type="button"
                      onClick={() => toggleTeams(generation.id)}
                      aria-expanded={isTeamsExpanded}
                      className="
                        group flex w-full items-center justify-between
                        border-b border-[var(--border-soft)]
                        pb-5 text-left
                      "
                    >
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#fdb700]">
                          How we're organised
                        </p>

                        <h3 className="mt-1 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                          Teams & Departments
                        </h3>

                        <p className="mt-2 text-xs text-[var(--text-muted)]">
                          Explore the teams that make up CADDiction.
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--text-soft)] sm:block">
                          {isTeamsExpanded ? "Collapse" : "Explore teams"}
                        </span>

                        <span
                          className={`
                            flex h-10 w-10 items-center justify-center
                            rounded-full border border-[var(--border-soft)]
                            text-[var(--text-muted)]
                            transition-all duration-300
                            group-hover:border-[#fdb700]/40
                            group-hover:text-[#fdb700]
                            ${isTeamsExpanded ? "rotate-180" : ""}
                          `}
                        >
                          <ChevronDown size={18} />
                        </span>
                      </div>
                    </button>

                    {/* Collapsible team grid */}

                    <AnimatePresence initial={false}>
                      {isTeamsExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.35,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.2 },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pt-7">

                            {/* Team cards */}

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">

                              {generation.teams.map((team, index) => {
                                const isSelected =
                                  selectedTeamId === team.id;

                                const totalMembers = new Set([
                                  ...(team.leadIds ?? []),
                                  ...(team.memberIds ?? []),
                                ]).size;

                                return (
                                  <motion.button
                                    key={team.id}
                                    type="button"
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.985 }}
                                    onClick={() =>
                                      toggleTeamSelection(
                                        generation.id,
                                        team.id
                                      )
                                    }
                                    aria-expanded={isSelected}
                                    className={`
                                      group relative flex min-h-[120px]
                                      flex-col justify-between overflow-hidden
                                      rounded-2xl border p-4 text-left
                                      transition-all duration-300
                                      sm:min-h-[145px] sm:p-5
                                      ${
                                        isSelected
                                          ? "border-[#fdb700]/50 bg-[#fdb700]/[0.07]"
                                          : "border-[var(--border-soft)] bg-[var(--page-surface)] hover:border-white/[0.18]"
                                      }
                                    `}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span
                                        className={`
                                          font-mono text-[8px] tracking-[0.15em]
                                          ${
                                            isSelected
                                              ? "text-[#fdb700]"
                                              : "text-[var(--text-soft)]"
                                          }
                                        `}
                                      >
                                        {String(index + 1).padStart(2, "0")}
                                      </span>

                                      <span
                                        className={`
                                          flex h-7 w-7 items-center justify-center
                                          rounded-full border transition-all duration-300
                                          ${
                                            isSelected
                                              ? "border-[#fdb700]/40 bg-[#fdb700] text-black"
                                              : "border-[var(--border-soft)] text-[var(--text-soft)] group-hover:border-[#fdb700]/40 group-hover:text-[#fdb700]"
                                          }
                                        `}
                                      >
                                        {isSelected ? (
                                          <ChevronDown size={13} />
                                        ) : (
                                          <Plus size={13} />
                                        )}
                                      </span>
                                    </div>

                                    <div className="mt-5">
                                      <h4 className="text-sm font-semibold tracking-tight sm:text-base">
                                        {team.name}
                                      </h4>

                                      <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-[var(--text-soft)]">
                                        {totalMembers}{" "}
                                        {totalMembers === 1 ? "Member" : "Members"}
                                      </p>
                                    </div>

                                    {isSelected && (
                                      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-[#fdb700]" />
                                    )}
                                  </motion.button>
                                );
                              })}

                            </div>

                            {/* Selected team details */}

                            <AnimatePresence mode="wait">
                              {selectedTeam && (
                                <motion.div
                                  ref={selectedTeamPanelRef}
                                  key={selectedTeam.id}
                                  initial={{ opacity: 0, y: 12 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -8 }}
                                  transition={{ duration: 0.22 }}
                                  className="
                                    mt-8 scroll-mt-28 sm:scroll-mt-32
                                    overflow-hidden rounded-[1.5rem]
                                    border border-[var(--border-soft)]
                                    bg-[var(--page-surface)]
                                    p-5 sm:p-7
                                  "
                                >

                                  {/* Team heading */}

                                  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                                    <div>
                                      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#fdb700]">
                                        Selected department
                                      </p>

                                      <h4 className="mt-2 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                                        {selectedTeam.name}
                                      </h4>

                                      <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
                                        {selectedTeam.description}
                                      </p>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        toggleTeamSelection(
                                          generation.id,
                                          selectedTeam.id
                                        )
                                      }
                                      className="
                                        flex shrink-0 items-center gap-2
                                        self-start rounded-full
                                        border border-[var(--border-soft)]
                                        px-3 py-2 font-mono text-[8px]
                                        uppercase tracking-[0.1em]
                                        text-[var(--text-soft)]
                                        transition-colors
                                        hover:border-[#fdb700]/40
                                        hover:text-[#fdb700]
                                        sm:self-auto
                                      "
                                    >
                                      Close team
                                      <ChevronDown size={13} />
                                    </button>

                                  </div>

                                  {/* Team leads */}

                                  <div>
                                    <div className="mb-5 flex items-center justify-between">
                                      <div>
                                        <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-[#fdb700]">
                                          Leadership
                                        </p>

                                        <h5 className="mt-1 text-lg font-semibold">
                                          Team Leads
                                        </h5>
                                      </div>

                                      <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--text-soft)]">
                                        {teamLeads.length}{" "}
                                        {teamLeads.length === 1 ? "Lead" : "Leads"}
                                      </span>
                                    </div>

                                    {teamLeads.length > 0 ? (
                                      <MemberCarousel
                                        members={teamLeads}
                                        generation={generation}
                                        openMember={openMember}
                                        dragHandlers={dragHandlers}
                                      />
                                    ) : (
                                      <p className="rounded-xl border border-dashed border-[var(--border-soft)] px-4 py-5 text-xs text-[var(--text-soft)]">
                                        Team leads will be added here.
                                      </p>
                                    )}
                                  </div>

                                  {/* Core members */}

                                  <div className="mt-10">
                                    <div className="mb-5 flex items-center justify-between">
                                      <div>
                                        <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-[#fdb700]">
                                          The team
                                        </p>

                                        <h5 className="mt-1 text-lg font-semibold">
                                          Team Members
                                        </h5>
                                      </div>

                                      <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--text-soft)]">
                                        {teamMembers.length} Members
                                      </span>
                                    </div>

                                    {teamMembers.length > 0 ? (
                                      <MemberCarousel
                                        members={teamMembers}
                                        generation={generation}
                                        openMember={openMember}
                                        dragHandlers={dragHandlers}
                                      />
                                    ) : (
                                      <p className="rounded-xl border border-dashed border-[var(--border-soft)] px-4 py-5 text-xs text-[var(--text-soft)]">
                                        Core members will be added here.
                                      </p>
                                    )}
                                  </div>

                                </motion.div>
                              )}
                            </AnimatePresence>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                )}

              </section>
            );
          })}

        </div>
      </section>

      {/* =====================================================
          MEMBER MODAL
      ===================================================== */}

      <Member
        member={selectedMember}
        generation={selectedGeneration}
        onClose={closeMember}
      />

    </main>
  );
}