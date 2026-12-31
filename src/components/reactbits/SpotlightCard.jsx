import { useRef } from "react";

export default function SpotlightCard({
  children,
  className = "",
  onClick,
}) {
  const ref = useRef(null);

  const onMove = (event) => {
    const el = ref.current;

    if (!el) return;

    const rect = el.getBoundingClientRect();

    el.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`
    );

    el.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onClick={onClick}
      className={`spotlight-card ${className}`}
    >
      <div className="spotlight-card__light" />
      {children}
    </div>
  );
}