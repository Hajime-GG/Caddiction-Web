
import Hero from "../sections/Hero";
import About from "../sections/About";
import Arsenal from "../sections/Arsenal";
import Creations from "../sections/Creations";

export default function Home() {
  return (
    <div className="page page-home relative isolate">

      
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="
            absolute inset-0
            h-full w-full
            object-cover
            opacity-[0.50]
          "
        >
          <source src="/videos/bg.mp4" type="video/mp4" />
        </video>

        
        <div className="absolute inset-0 bg-black/55" />

        
        <div className="
          absolute inset-0
          bg-gradient-to-b
          from-transparent
          via-transparent
          to-[var(--page-bg)]
        " />
      </div>


      <div className="relative z-10">
        <Hero />
        <About />
        <Arsenal />
        <Creations />
      </div>

    </div>
  );
}
