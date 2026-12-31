import { Link } from "react-router-dom";

export default function Logo({ compact = false }) {
  return (
    <Link
      to="/"
      aria-label="CADDiction home"
      className="
        group
        flex shrink-0 items-center
        gap-3
        rounded-xl
        outline-none
      "
    >
      <div
        className="
          relative
          flex h-10 w-10
          items-center justify-center
          overflow-hidden
          rounded-xl
          border border-white/[0.12]
          bg-white/[0.045]
          p-1.5
          shadow-[inset_0_1px_0_rgba(255,255,255,.10)]
          transition-all duration-200
          group-hover:border-white/[0.20]
          group-hover:bg-white/[0.07]
        "
      >
        <img
          src="/caddiction-logo.jpeg"
          alt="CADDiction logo"
          className="
            h-full w-full
            rounded-[9px]
            object-cover
          "
        />
      </div>

      {!compact && (
        <span className="hidden leading-none sm:block">
          <strong
            className="
              block
              text-[13px]
              font-extrabold
              tracking-[0.08em]
              text-white
            "
          >
            CADD<span className="text-[#fdb700]">I</span>CTION
          </strong>

          <small
            className="
              mt-1 block
              font-mono
              text-[7px]
              tracking-[0.16em]
              text-white/35
            "
          >
            JEC DESIGN SOCIETY
          </small>
        </span>
      )}
    </Link>
  );
}