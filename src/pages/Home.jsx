import Hero from "../sections/Hero";
import About from "../sections/About";
import Arsenal from "../sections/Arsenal";
import Creations from "../sections/Creations";

export default function Home() {
  return (
    <div className="page page-home">
      <Hero />
      <About />
      <Arsenal />
      <Creations />
    </div>
    
  );
}