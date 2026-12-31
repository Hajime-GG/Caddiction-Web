import { ArrowUpRight, Layers3, Printer, Ruler, ScanLine } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../components/reactbits/SpotlightCard";

export default function Make() {
  return (
    <section className="section make" id="make">
      <div className="container">
        <SectionHeading
          eyebrow="04 — FROM SCREEN TO SHOP"
          title="Don't just render it. Make it."
          text="CADDiction sits at the intersection of digital design and physical making — including our 3D-printing work as the lab evolves."
        />

        <div className="make__feature glass">
          <div className="make__visual">
            <div className="wireframe-cube">
              <span /><span /><span /><span /><span /><span />
            </div>
            <div className="make__stamp">FAB / 01</div>
          </div>
          <div className="make__copy">
            <p className="eyebrow">THE MAKER MINDSET</p>
            <h3>Model → test → fail → improve → print.</h3>
            <p>
              CAD isn't the destination. It is the language we use to describe
              what we want to build. Our workshops and projects connect that
              language to materials, machines and measurable results.
            </p>
            <div className="make__chips">
              <span><Ruler size={15} /> Dimension</span>
              <span><ScanLine size={15} /> Simulate</span>
              <span><Layers3 size={15} /> Iterate</span>
              <span><Printer size={15} /> Fabricate</span>
            </div>
          </div>
        </div>

        <div className="make__bottom">
          <SpotlightCard className="mini-card">
            <p>WORKSHOPS</p>
            <h4>Learn the workflow.</h4>
            <ArrowUpRight />
          </SpotlightCard>
          <SpotlightCard className="mini-card">
            <p>PROJECTS</p>
            <h4>Build something weird.</h4>
            <ArrowUpRight />
          </SpotlightCard>
          <SpotlightCard className="mini-card">
            <p>MENTORSHIP</p>
            <h4>Teach what you know.</h4>
            <ArrowUpRight />
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
