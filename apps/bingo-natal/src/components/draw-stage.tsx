"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type Ref } from "react";
import { BALL_COLORS, Ball } from "./ball";

export type Phase = "idle" | "spinning" | "reveal";

const SIZE = "min(46vh, 34vw)";
const COLORS = Object.values(BALL_COLORS);

function Globe() {
  const [flicker, setFlicker] = useState(1);

  useEffect(() => {
    const id = setInterval(() => setFlicker(1 + Math.floor(Math.random() * 75)), 80);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="relative overflow-hidden rounded-full border-[0.6vh] border-gold/80 bg-white/10"
      style={{ width: SIZE, height: SIZE, boxShadow: "0 0 6vh #ffd16688, inset 0 0 6vh #fff5" }}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, rotate: [0, -4, 4, -4, 4, 0] }}
      exit={{ scale: 0.2, opacity: 0 }}
      transition={{ rotate: { repeat: Infinity, duration: 0.4 } }}
    >
      {Array.from({ length: 24 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute size-[16%] rounded-full"
          style={{
            left: "42%",
            top: "42%",
            background: `radial-gradient(circle at 30% 30%, #fff, ${COLORS[i % COLORS.length]} 55%)`,
          }}
          animate={{
            x: [0, 1, -0.6, -1, 0.7, 0].map((v) => `${v * 240 * Math.cos(i)}%`),
            y: [0, -0.8, 1, -0.5, 0.9, 0].map((v) => `${v * 240 * Math.sin(i * 1.7)}%`),
          }}
          transition={{ repeat: Infinity, duration: 0.6 + (i % 5) * 0.12, ease: "linear" }}
        />
      ))}
      <div className="absolute inset-0 grid place-items-center text-[14vh] font-black tabular-nums drop-shadow-[0_0_2vh_#000]">
        {flicker}
      </div>
    </motion.div>
  );
}

export function DrawStage({
  phase,
  value,
  ballRef,
}: {
  phase: Phase;
  value: number | null;
  ballRef: Ref<HTMLDivElement>;
}) {
  return (
    <div className="grid place-items-center" style={{ width: SIZE, height: SIZE }}>
      <AnimatePresence mode="popLayout">
        {phase === "spinning" ? (
          <Globe key="globe" />
        ) : value === null ? (
          <motion.div
            key="empty"
            className="text-center text-[5vh] font-black text-gold"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="text-[16vh]">🎄</div>
            Vai começar!
          </motion.div>
        ) : (
          <motion.div
            key={value}
            className="relative"
            initial={{ scale: 0, rotate: -540 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 13 }}
          >
            {phase === "reveal" && (
              <motion.div
                aria-hidden
                className="absolute -inset-[20%] rounded-full"
                style={{
                  background:
                    "repeating-conic-gradient(#ffd16699 0deg 10deg, transparent 10deg 24deg)",
                  maskImage: "radial-gradient(circle, #000 35%, transparent 70%)",
                }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              />
            )}
            <div ref={ballRef} className="relative" data-testid="current-ball">
              <Ball value={value} size={SIZE} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
