import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import TiltedCard from "../components/reactbits/TiltedCard";
import { events } from "../data/content";

export default function Events() {
  return (
    <section className="section events" id="events">
      <div className="container">
        <SectionHeading
          eyebrow="03 — PHOENIX"
          title="Where engineering gets competitive."
          text="Our Phoenix events turn design principles into timed challenges, prototypes and very loud celebrations."
        />

        <div className="events__grid">
          {events.map((event) => (
            <TiltedCard key={event.code} className={`event-card event-card--${event.accent}`}>
              <div className="event-card__header">
                <span>{event.code}</span>
                <span>{event.tag}</span>
              </div>
              <div className="event-card__body">
                <h3>{event.title}</h3>
                <p>{event.text}</p>
              </div>
              <div className="event-card__footer">
                <span>PHOENIX · JEC</span>
                <ArrowUpRight size={18} />
              </div>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
