import { motion } from "motion/react";

export default function BlurText({ children, className = "", delay = 0 }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, filter: "blur(18px)", y: 18 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}
