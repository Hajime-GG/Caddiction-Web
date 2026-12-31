
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import emailjs from "@emailjs/browser";
import {
  X,
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const EMAIL = "caddiction2024@gmail.com";

export default function ContactModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });


  const [sending, setSending] = useState(false);
const [submitStatus, setSubmitStatus] = useState({
  type: "",
  message: "",
});

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  if (sending) return;

  setSending(true);
  setSubmitStatus({ type: "", message: "" });

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.name.trim(),
        reply_to: form.email.trim(),
        subject: form.subject.trim() || "Website enquiry",
        message: form.message.trim(),
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    setSubmitStatus({
      type: "success",
      message: "Your message has been sent successfully. Thank you for reaching out!",
    });

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    console.error("EmailJS error:", error);

    setSubmitStatus({
      type: "error",
      message: "Something went wrong while sending your message. Please try again or email us directly.",
    });
  } finally {
    setSending(false);
  }
};


  const inputClass = `
    w-full rounded-xl
    border border-white/[0.09]
    bg-white/[0.035]
    px-4 py-3.5
    text-sm text-white
    placeholder:text-white/25
    outline-none
    transition-colors duration-200
    focus:border-[#fdb700]/50
    focus:bg-white/[0.05]
  `;

  return (
    <>
      <motion.div
className="
  fixed inset-0 z-[200]
  flex items-start justify-center
  overflow-y-auto overscroll-contain
  bg-black/80 px-3 py-4
  backdrop-blur-md
  sm:items-center sm:px-6 sm:py-6
"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
className="
  contact-modal-scroll
  relative my-0 sm:my-auto
  w-full max-w-[310px] sm:max-w-[1000px]
  max-h-[calc(100dvh-2rem)]
  overflow-y-auto overscroll-contain
  rounded-[1.25rem] sm:rounded-[2rem]
  border border-white/[0.12]
  bg-[#111111]
  shadow-[0_30px_100px_rgba(0,0,0,.55)]
"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.985 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onMouseDown={(event) => event.stopPropagation()}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="
              absolute right-4 top-4 z-20
              flex h-10 w-10 items-center justify-center
              rounded-full border border-white/[0.12]
              bg-black/40 text-white/65
              transition-colors
              hover:border-[#fdb700]/40 hover:text-[#fdb700]
              cursor-pointer
            "
          >
            <X size={18} />
          </button>

          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

            {/* Left: Contact information */}
            <div
              className="
              hidden lg:block
                relative flex flex-col justify-between
                border-b border-white/[0.08]
                bg-[radial-gradient(circle_at_15%_10%,rgba(253,183,0,0.09),transparent_45%)]
                p-6 sm:p-9 lg:border-b-0 lg:border-r lg:p-10
              "
            >
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#fdb700]">
                  Get in touch
                </p>

                <h2
                  id="contact-title"
                  className="
                    mt-4 max-w-md
                    text-3xl font-bold leading-[1.05]
                    tracking-[-0.055em] text-white
                    sm:text-4xl
                  "
                >
                  Have an idea?
                  <span className="block text-white/45">
                    Let's talk.
                  </span>
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                  Have a question, collaboration idea, or want to know more
                  about CADDiction? We'd be happy to hear from you.
                </p>

                <div className="mt-9 space-y-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="
                      group flex items-center gap-4 rounded-2xl
                      border border-white/[0.09] bg-white/[0.025]
                      p-4 transition-colors
                      hover:border-[#fdb700]/30 hover:bg-white/[0.045]
                    "
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#fdb700]/20 bg-[#fdb700]/[0.07] text-[#fdb700]">
                      <Mail size={18} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[8px] uppercase tracking-[0.15em] text-white/35">
                        Email us directly
                      </span>
                      <span className="mt-1 block break-all text-sm text-white">
                        {EMAIL}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-white/30 transition-colors group-hover:text-[#fdb700]"
                    />
                  </a>

                  <div className="flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#fdb700]/20 bg-[#fdb700]/[0.07] text-[#fdb700]">
                      <MapPin size={18} />
                    </span>

                    <span>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.15em] text-white/35">
                        Find us
                      </span>
                      <span className="mt-1 block text-sm leading-5 text-white">
                        Jorhat Engineering College
                        <span className="block text-white/45">
                          Jorhat, Assam
                        </span>
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-9 border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/30">
                  Connect with us
                </p>

                <div className="mt-4 flex gap-3">
                  <a
                    href="https://www.instagram.com/caddiction_jec/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="CADDiction on Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] text-white/60 transition-colors hover:border-[#fdb700]/40 hover:text-[#fdb700]"
                  >
                    <FaInstagram size={17} />
                  </a>

                  <a
                    href="https://www.linkedin.com/company/caddictionjec/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="CADDiction on LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] text-white/60 transition-colors hover:border-[#fdb700]/40 hover:text-[#fdb700]"
                  >
                    <FaLinkedin size={17} />
                  </a>
                </div>

                <p className="mt-7 font-mono text-[8px] uppercase tracking-[0.14em] text-[#fdb700]/60">
                  Creatio ex machina.
                </p>
              </div>
            </div>

            {/* Right: Message form */}
            <div className="p-4 sm:p-9 lg:p-10">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#fdb700]">
                Send a message
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
                Let's start a conversation.
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/40">
                Tell us a little about what you have in mind.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 sm:mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[8px] uppercase tracking-[0.13em] text-white/40"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={updateField}
                    required
                    maxLength={100}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[8px] uppercase tracking-[0.13em] text-white/40"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={updateField}
                    required
                    maxLength={150}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-[8px] uppercase tracking-[0.13em] text-white/40"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What is this regarding?"
                    value={form.subject}
                    onChange={updateField}
                    maxLength={150}
                    className={inputClass}
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[8px] uppercase tracking-[0.13em] text-white/40"
                    >
                      Your message
                    </label>
                    <span className="font-mono text-[8px] text-white/25">
                      {form.message.length}/1000
                    </span>
                  </div>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={updateField}
                    required
                    minLength={10}
                    maxLength={1000}
                    className={`${inputClass} min-h-[130px] resize-y`}
                  />
                </div>

                <button
  type="submit"
  disabled={sending}
  className="
    group flex w-full items-center justify-center gap-3
    rounded-full bg-[#fdb700] px-6 py-4
    text-sm font-semibold text-black
    transition-all duration-300
    hover:bg-[#ffca36]
    hover:shadow-[0_8px_35px_rgba(253,183,0,.16)]
    disabled:cursor-not-allowed disabled:opacity-60
    cursor-pointer
  "
>
  {sending ? (
    <>
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
      Sending message...
    </>
  ) : (
    <>
      Send Message
      <Send
        size={15}
        className="transition-transform group-hover:translate-x-1"
      />
    </>
  )}
</button>

{submitStatus.message && (
  <p
    role="status"
    aria-live="polite"
    className={`rounded-xl border p-3 text-center text-xs leading-5 ${
      submitStatus.type === "success"
        ? "border-green-500/20 bg-green-500/[0.07] text-green-400"
        : "border-red-500/20 bg-red-500/[0.07] text-red-400"
    }`}
  >
    {submitStatus.message}
  </p>
)}

                <p className="text-center text-[10px] leading-5 text-white/25">
  Your message will be delivered directly to the CADDiction team.
</p>
              </form>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
