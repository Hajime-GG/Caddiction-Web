
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

const links = [
  { label: "Home", to: "/#", hash: true },
  { label: "About", to: "/#about", hash: true },
  { label: "Arsenal", to: "/#arsenal", hash: true },
  { label: "Events", to: "/events" },
  { label: "Team", to: "/team" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const linkClass = ({ isActive }) =>
    `block rounded-2xl px-4 py-3 text-[15px] transition-colors ${
      isActive
        ? "bg-white/[0.09] text-white"
        : "text-white/65 hover:bg-white/[0.06] hover:text-white"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        className="
          mx-auto flex h-[58px] w-fit max-w-full items-center
          rounded-full border border-white/[0.12]
          bg-black/55 px-2
          shadow-[0_12px_45px_rgba(0,0,0,.22)]
          backdrop-blur-2xl backdrop-saturate-150
          sm:h-[66px] sm:px-2.5
        "
      >
        <div className="shrink-0 origin-left scale-100 sm:scale-[1.08]">
          <Logo />
        </div>

        <div className="mx-3 hidden items-center gap-1 md:flex lg:mx-5">
          {links.map((link) =>
            link.hash ? (
              <a
                key={link.label}
                href={link.to}
                className="
                  whitespace-nowrap rounded-full px-3 py-2.5
                  text-[13px] font-medium tracking-wide
                  text-white/55 transition-all duration-200
                  hover:bg-white/[0.07] hover:text-white
                  lg:px-3.5
                "
              >
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3 py-2.5 text-[13px]
                  font-medium tracking-wide transition-all duration-200 lg:px-3.5
                  ${
                    isActive
                      ? "bg-white/[0.09] text-white"
                      : "text-white/55 hover:bg-white/[0.07] hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
        </div>

        {/* <div className="ml-1 mr-1 shrink-0 sm:mr-3">
          <ThemeToggle />
        </div> */}

        <Link
          to="/events"
          className="
            mr-0.5 hidden shrink-0 items-center gap-1.5
            rounded-full bg-[#fdb700] px-4 py-2.5
            text-[12px] font-bold tracking-wide text-black
            transition-all duration-200 hover:bg-[#ffc52c]
            hover:shadow-[0_0_22px_rgba(253,183,0,.18)]
            lg:flex align-center lg:gap-2 lg:px-4.5 lg:py-3 lg:text-[13px]
          "
        >
          Explore <ArrowUpRight size={15} />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          className="
            ml-0.5 flex h-10 w-10 shrink-0 items-center justify-center
            rounded-full text-white/70 transition
            hover:bg-white/[0.07] hover:text-white
            md:hidden
          "
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        className={`
          mx-auto mt-2 w-[min(360px,calc(100vw-1.5rem))]
          overflow-hidden rounded-[1.6rem]
          border border-white/[0.12] bg-[#101010]/95
          shadow-[0_18px_60px_rgba(0,0,0,.4)]
          backdrop-blur-2xl
          transition-all duration-300 ease-out
          md:hidden
          ${
            open
              ? "visible max-h-[420px] translate-y-0 opacity-100"
              : "invisible pointer-events-none max-h-0 -translate-y-2 opacity-0"
          }
        `}
      >
        <div className="p-2">
          {links.map((link) =>
            link.hash ? (
              <a
                key={link.label}
                href={link.to}
                onClick={closeMenu}
                className="
                  block rounded-2xl px-4 py-3
                  text-[15px] text-white/65 transition
                  hover:bg-white/[0.06] hover:text-white
                "
              >
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.label}
                to={link.to}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            )
          )}

          <div className="my-2 h-px bg-white/[0.08]" />

          <Link
            to="/events"
            onClick={closeMenu}
            className="
              flex items-center justify-between rounded-2xl
              bg-[#fdb700] px-4 py-3
              text-[14px] font-bold text-black
            "
          >
            Explore the society <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
