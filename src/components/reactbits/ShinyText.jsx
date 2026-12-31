import { motion } from "motion/react";

export default function ShinyText({ children, className = "" }) {
  return (
    <motion.span
      className={`shiny-text ${className}`}
      initial={{ backgroundPosition: "160% center" }}
      animate={{ backgroundPosition: ["160% center", "-20% center"] }}
      transition={{ duration: 2.0, repeat: Infinity, repeatDelay: 0.5, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}
