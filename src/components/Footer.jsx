import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Mail, MapPin } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import ContactModal from "./ContactModal";

export default function Footer() {

  const navigate = useNavigate();
  const [contactOpen, setContactOpen] = useState(false);

const goHome = () => {
  navigate("/");
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
};

  return (
    <footer className="px-3 pb-3 pt-12 sm:px-6 sm:pb-6 sm:pt-16 lg:px-12 lg:pt-20">
      <div
        className="
          mx-auto max-w-[1400px]
          overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]
          border border-[var(--border-soft)]
          bg-[var(--page-surface)]
          backdrop-blur-2xl
        "
      >
        {/* Main */}
        <div
          className="
            grid grid-cols-1 gap-9
            p-6
            sm:gap-12 sm:p-10
            lg:grid-cols-[1.4fr_0.6fr_0.6fr]
            lg:gap-14 lg:p-12
          "
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div
                className="
                  flex h-11 w-11 shrink-0 items-center justify-center
                  overflow-hidden rounded-xl
                  border border-[var(--border-soft)]
                  bg-[var(--page-surface-hover)]
                "
              >
                <img
                  src="/caddiction-logo.jpeg"
                  alt="CADDiction"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-sm font-bold tracking-tight text-[var(--text-main)]">
                  CADDICTION
                </p>
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                  Design Society · JEC
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-[13px] leading-6 text-[var(--text-muted)] sm:mt-7 sm:text-sm">
              A student-led design society at Jorhat Engineering College,
              built around CAD, engineering, fabrication and the people who
              love making things.
            </p>

            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-[#fdb700]/70 sm:mt-5">
              Creatio ex machina.
            </p>
          </div>

          {/* Explore + Contact */}
          <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:contents">
            {/* Explore */}
            <div>
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-soft)] sm:mb-5">
                Explore
              </p>

              <div className="flex flex-col items-start gap-3">
                <button
  type="button"
  onClick={goHome}
  className="text-left text-white text-[13px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] sm:text-sm"
>
  Home
</button>

                <Link
                  to="/events"
                  className="cursor-pointer text-[13px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] sm:text-sm"
                >
                  Events
                </Link>

                <Link
                  to="/team"
                  className="text-[13px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] sm:text-sm"
                >
                  Team
                </Link>

                <a
                  href="/#about"
                  className="text-[13px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] sm:text-sm"
                >
                  About
                </a>

                <a
                  href="/#arsenal"
                  className="text-[13px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] sm:text-sm"
                >
                  Arsenal
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-soft)] sm:mb-5">
                Connect
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-[#fdb700]"
                  />
                  <p className="text-[13px] leading-5 text-[var(--text-main)] sm:text-sm">
                    Jorhat Engineering College
                    <br />
                    Jorhat, Assam
                  </p>
                </div>

                <button
  type="button"
  onClick={() => setContactOpen(true)}
  className="
    flex cursor-pointer items-center gap-2.5
    text-left text-[13px] text-[var(--text-main)]
    transition-colors hover:text-[#fdb700] sm:text-sm
  "
>
  <Mail size={15} className="shrink-0 text-[#fdb700]" />
  Contact us
</button>

                <a
                  href="https://www.instagram.com/caddiction_jec/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[13px] text-[var(--text-main)] transition-colors hover:text-[#fdb700] sm:text-sm"
                >
                  <FaInstagram size={15} className="shrink-0 text-[#fdb700]" />
                  Instagram
                </a>

                <a
                  href="https://www.linkedin.com/company/caddictionjec/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[13px] text-[var(--text-main)] transition-colors hover:text-[#fdb700] sm:text-sm"
                >
                  <FaLinkedin size={15} className="shrink-0 text-[#fdb700]" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            flex flex-col gap-3
            border-t border-[var(--border-soft)]
            px-6 py-5
            sm:flex-row sm:items-center sm:justify-between
            sm:px-10
            lg:px-12
          "
        >
          <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--text-hard)]">
            © 2026 CADDiction · Design Society of JEC
          </p>

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#fdb700]" />
            <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--text-hard)]">
              Website developed by Nahid
            </p>
          </div>
        </div>
      </div>
      <AnimatePresence>
  {contactOpen && (
    <ContactModal onClose={() => setContactOpen(false)} />
  )}
</AnimatePresence>
    </footer>
  );
}
