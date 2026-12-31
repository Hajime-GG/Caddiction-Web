import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Photo from "../components/Photo";

const photos = [
  { src: "/events/toothpick-tower-01.jpg", label: "Toothpick Tower", note: "PHOENIX · BUILD" },
  { src: "/events/ice-cream-bridge-01.jpg", label: "Ice-Cream Stick Bridge", note: "PHOENIX · STRUCTURES" },
  { src: "/events/cadx-01.jpg", label: "CADX", note: "MODELLING · 2D + 3D" },
  { src: "/events/cadence-01.jpg", label: "CADENCE", note: "AUTOCAD · DRAFTING" },
  { src: "/events/toothpick-tower-02.jpg", label: "Built under pressure", note: "PHOENIX" },
  { src: "/events/ice-cream-bridge-02.jpg", label: "Load test", note: "PHOENIX" }
];

export default function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="gallery__head">
          <SectionHeading
            eyebrow="05 — FIELD NOTES"
            title={<>Things we've<br /><em>actually built.</em></>}
            text="A living archive of Phoenix, CADX, CADENCE and the little moments around them. Drop the club's real photographs into public/events/ and they will appear here."
          />
          <div className="gallery__side-note">NO STOCK PHOTOS.<br />JUST CADDiction.</div>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <figure className={`gallery-card gallery-card--${index + 1}`} key={photo.src}>
              <Photo src={photo.src} alt={photo.label} />
              <figcaption>
                <div><span>{photo.note}</span><h3>{photo.label}</h3></div>
                <ArrowUpRight size={18} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
