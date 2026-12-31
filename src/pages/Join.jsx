import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Join() {
  return (
    <main className="min-h-screen bg-[var(--page-bg)] px-5 pb-16 pt-32 text-[var(--text-main)] sm:px-8 lg:px-12 lg:pt-36">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center">

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full text-center"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#fdb700]">
            CADDiction · Join Us
          </p>

          <h1 className="mt-4 text-[clamp(3.5rem,9vw,7rem)] font-black leading-[0.85] tracking-[-0.07em]">
            JOIN
            <span className="block text-[#fdb700]">
              US.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-md text-sm leading-6 text-[var(--text-muted)] sm:text-base">
            Stay connected with CADDiction, get updates about upcoming
            events, workshops and activities, and be part of the community.
          </p>

          {/* QR CARD */}
          <div className="mx-auto mt-10 w-fit rounded-[2rem] border border-[var(--border-soft)] bg-[var(--page-surface)] shadow-2xl backdrop-blur-2xl sm:p-5">
            <div className="overflow-hidden rounded-[1.35rem] ">
              <img
                src="/whatsapp-qr.jpeg"
                alt="CADDiction WhatsApp group QR code"
                className="h-56 w-56 object-contain sm:h-64 sm:w-64"
              />
            </div>

            <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Scan to join
            </p>
          </div>

          {/* WHATSAPP BUTTON */}
          <a
            href="https://chat.whatsapp.com/KGnuiTJNfCGD3MKSy5Bx1y"
            target="_blank"
            rel="noreferrer"
            className="
              mx-auto
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#fdb700]
              px-6
              py-3.5
              text-xs
              font-semibold
              text-black
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#ffc52b]
              hover:shadow-[0_10px_35px_rgba(253,183,0,0.18)]
            "
          >
            Join WhatsApp
            <ArrowUpRight size={15} />
          </a>

          {/* BACK */}
          <div className="mt-8">
            <Link
              to="/"
              className="
                inline-flex
                items-center
                gap-2
                font-mono
                text-[8px]
                uppercase
                tracking-[0.15em]
                text-[var(--text-soft)]
                transition-colors
                hover:text-[#fdb700]
              "
            >
              <ArrowLeft size={13} />
              Back to CADDiction
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}