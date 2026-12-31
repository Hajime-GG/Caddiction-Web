import { ArrowUpRight, Mail, Send } from "lucide-react";
import { motion } from "motion/react";
import SectionHeading from "../components/SectionHeading";

export default function Join() {
  return (
    <section className="section join" id="join">
      <div className="container">
        <div className="join__panel">
          <div className="join__glow" />
       <SectionHeading
            eyebrow="05 — JOIN THE MACHINE"
            title={<>Got an idea?<br /><em>Draw it.</em></>}
            text="Whether you're already fluent in CAD or you've never opened a modelling tool, there's a place to start."
          />
  <div className="join__actions">
    <a className="button button--primary" href="mailto:caddiction@jec.ac.in">
      <Mail size={17} /> Contact the club <ArrowUpRight size={17} />
    </a>
  <a className="button button--ghost" href="#top">
    Back to top <Send size={16} />
  </a>
  </div>
</div>

        <footer className="footer">
          <div>
            <strong>CADD<span>I</span>CTION</strong>
            <p>Design Club · Jorhat Engineering College</p>
          </div>
          <div className="footer__motto">CREATIO EX MACHINA</div>
<a className="footer__social" href="#" aria-label="Instagram">
  <span className="instagram-mark">◎</span>
</a>
        </footer>
      </div>
    </section>
  );
}
