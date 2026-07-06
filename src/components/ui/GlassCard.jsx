import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.25 } } : undefined}
      className={`glass rounded-2xl p-5 sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
