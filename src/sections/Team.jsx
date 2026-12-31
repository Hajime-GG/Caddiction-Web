import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ScrollFloat from "../components/reactbits/ScrollFloat";
import Photo from "../components/Photo";
import { currentTeam, generations } from "../data/team";

export default function Team() {
  return (
    <section className="section team" id="team">
      <div className="container">
        <div className="team__intro">
          <SectionHeading
            eyebrow="04 — THE PEOPLE"
            title={<>Meet the people<br /><em>behind the models.</em></>}
            text="CADDiction has been passed from one student generation to the next. This is the third generation — 2026—27 — building on what the first two started."
          />
          <div className="generation-badge glass-surface">
            <span>GEN</span>
            <strong>03</strong>
            <small>2026—27</small>
          </div>
        </div>

        <ScrollFloat className="team__current-heading">
          <span className="eyebrow">CURRENT TEAM · SESSION 2026—27</span>
          <span className="team__heading-note">THE PEOPLE YOU'LL FIND AT THE NEXT WORKSHOP</span>
        </ScrollFloat>

        <div className="team-member-carousel">
  {currentTeam.map((member, index) => (
    <article
      className={`member-card team-member-slide ${
        index === 0 ? "member-card--large" : ""
      }`}
      key={member.role}
    >
      <Photo
        src={member.photo}
        alt={`${member.name} — ${member.role}`}
      />

      <div className="member-card__caption">
        <div>
          <span>{member.role}</span>
          <h3>{member.name}</h3>
        </div>
        <ArrowUpRight size={18} />
      </div>
    </article>
  ))}
</div>

        <div className="history-head">
          <div>
            <span className="eyebrow">THE HANDOVER</span>
            <h3>Three generations. One club.</h3>
          </div>
          <p>We don't reset every year. We inherit the lessons, the events, the weird prototypes and the responsibility to make the club a little better.</p>
        </div>

        <div className="generation-list">
          {generations.map((gen, i) => (
            <article className={`generation-row ${i === 2 ? "generation-row--current" : ""}`} key={gen.year}>
              <div className="generation-row__year">{gen.year}</div>
              <Photo src={gen.photo} alt={gen.label} className="generation-row__photo" />
              <div className="generation-row__copy">
                <span>{gen.label}</span>
                <h4>{gen.title}</h4>
                <p>{gen.text}</p>
              </div>
              <ArrowUpRight className="generation-row__arrow" size={19} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
