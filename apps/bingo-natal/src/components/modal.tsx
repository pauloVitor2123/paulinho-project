import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Modal({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-40 grid place-items-center bg-black/80 p-4"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex max-h-full flex-col items-center gap-4 overflow-auto rounded-3xl border-2 border-gold bg-pine p-6 text-center"
      >
        {children}
      </motion.div>
    </div>
  );
}
