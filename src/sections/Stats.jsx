import { Trophy, Users, Cuboid, Printer } from "lucide-react";
import CountUp from "../components/reactbits/CountUp";
import AnimatedContent from "../components/reactbits/AnimatedContent";

export default function Stats() {
  const stats = [
    ["01", 3, "", "generations of CADDiction", Cuboid],
    ["02", 2024, "", "club founded", Trophy],
    ["03", 4, "", "Phoenix / signature events", Printer],
    ["04", 6, "+", "tools in the arsenal", Users],
  ];

  return (
    <section className="stats-band">
      <div className="container stats-grid">
        {stats.map(([n, value, suffix, label, Icon], i) => (
          <AnimatedContent key={n} delay={i * 0.08} className="stat">
            <span className="stat__num">{n}</span>
            <Icon size={20} />
            <strong><CountUp value={value} suffix={suffix} /></strong>
            <p>{label}</p>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
