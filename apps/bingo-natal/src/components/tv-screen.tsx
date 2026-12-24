"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { drawNumber, randomFraction, TOTAL_NUMBERS } from "@/lib/bingo";
import { ding, drumroll, setMuted } from "@/lib/sounds";
import { DRAWN_KEY, parseNumbers, readStorage, writeStorage } from "@/lib/storage";
import { Ball } from "./ball";
import { burst } from "./confetti";
import { DrawStage, type Phase } from "./draw-stage";
import { JoinQr } from "./join-qr";
import { Modal } from "./modal";
import { NumberBoard } from "./number-board";
import { Snow } from "./snow";
import { VerifyDialog } from "./verify-dialog";

const SPIN_MS = 3000;
const REVEAL_MS = 2000;
const FLIGHT_MS = 800;

type Dialog = "verify" | "qr" | "reset" | null;
type Flight = { value: number; from: DOMRect; to: DOMRect };

function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen();
}

export function TvScreen() {
  const [drawn, setDrawn] = useState<number[] | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [flight, setFlight] = useState<Flight | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [sound, setSound] = useState(true);
  const ballRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const busy = useRef(false);

  useEffect(() => {
    // localStorage só existe no navegador: ler depois de montar evita erro de hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDrawn(parseNumbers(readStorage(DRAWN_KEY)));
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const current = drawn?.at(-1) ?? null;
  // Enquanto a bola não chega ao painel, o número novo fica escondido.
  const visible = drawn ? (phase === "idle" ? drawn : drawn.slice(0, -1)) : [];
  const finished = drawn?.length === TOTAL_NUMBERS;

  const draw = useCallback(() => {
    if (!drawn || busy.current) return;
    const value = drawNumber(drawn, randomFraction);
    if (value === null) return;

    busy.current = true;
    const next = [...drawn, value];
    // Salva já no início: recarregar no meio da animação não perde o número.
    writeStorage(DRAWN_KEY, JSON.stringify(next));
    setDrawn(next);
    setPhase("spinning");
    drumroll(SPIN_MS / 1000);

    const later = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));

    later(SPIN_MS, () => {
      setPhase("reveal");
      ding();
      burst();
    });
    later(SPIN_MS + REVEAL_MS, () => {
      const from = ballRef.current?.getBoundingClientRect();
      const to = document.querySelector(`[data-number="${value}"]`)?.getBoundingClientRect();
      if (from && to) setFlight({ value, from, to });
    });
    later(SPIN_MS + REVEAL_MS + FLIGHT_MS, () => {
      setFlight(null);
      setPhase("idle");
      busy.current = false;
    });
  }, [drawn]);

  const toggleSound = useCallback(() => {
    setMuted(sound);
    setSound(!sound);
  }, [sound]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Escape") return setDialog(null);
      // Com um diálogo aberto o teclado é dele.
      if (dialog === "verify" || dialog === "reset") return;

      const key = event.key.toLowerCase();
      if (key === " " || key === "enter") {
        event.preventDefault();
        if (!event.repeat && !dialog) draw();
      } else if (key === "f") toggleFullscreen();
      else if (key === "m") toggleSound();
      else if (key === "q") setDialog(dialog === "qr" ? null : "qr");
      else if (phase !== "idle") return;
      else if (key === "c") {
        event.preventDefault();
        setDialog("verify");
      } else if (key === "n") setDialog("reset");
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, phase, draw, toggleSound]);

  function reset() {
    writeStorage(DRAWN_KEY, "[]");
    setDrawn([]);
    setDialog(null);
  }

  const history = visible.slice(-6, phase === "idle" ? -1 : undefined).reverse();
  const action = "rounded-full bg-white/10 px-[1.5vw] py-[0.6vh] hover:bg-white/20";

  return (
    <main className="relative flex h-dvh flex-col gap-[1.5vh] overflow-hidden px-[2vw] pb-[1.5vh] pt-[3vh]">
      <Snow />

      <header className="relative z-10 flex items-center justify-between">
        <h1 className="text-[5vh] font-black text-gold drop-shadow-[0_0_2vh_#ffd16666]">
          🎅 Bingo de Natal
        </h1>
        <p className="text-[3vh] font-bold" data-testid="counter">
          {visible.length} / {TOTAL_NUMBERS}
        </p>
      </header>

      <section className="relative z-10 grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr] items-center">
        <div>
          <p className="mb-[1vh] text-[2vh] uppercase tracking-widest text-snow/60">Anteriores</p>
          <div className="flex max-w-[24vw] flex-wrap gap-[1.2vh]">
            {history.map((value) => (
              <motion.div key={value} layout initial={{ scale: 0 }} animate={{ scale: 1 }}>
                <Ball value={value} size="10vh" />
              </motion.div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={draw}
          disabled={phase !== "idle" || finished}
          aria-label="Sortear número"
          className="cursor-pointer disabled:cursor-default"
        >
          <DrawStage phase={phase} value={current} ballRef={ballRef} />
        </button>

        <div className="justify-self-end">
          <JoinQr size="24vh" />
        </div>
      </section>

      <div className="relative z-10">
        <NumberBoard drawn={visible} last={phase === "idle" ? current : null} />
      </div>

      <footer className="relative z-10 flex flex-wrap items-center justify-center gap-[1vw] text-[1.8vh]">
        <button
          type="button"
          onClick={draw}
          disabled={phase !== "idle" || finished}
          className={action}
        >
          {finished ? "Todos os números saíram" : "Sortear (Espaço)"}
        </button>
        <button
          type="button"
          onClick={() => setDialog("verify")}
          disabled={phase !== "idle"}
          className={action}
        >
          Conferir (C)
        </button>
        <button type="button" onClick={() => setDialog("qr")} className={action}>
          QR grande (Q)
        </button>
        <button type="button" onClick={toggleFullscreen} className={action}>
          Tela cheia (F)
        </button>
        <button type="button" onClick={toggleSound} className={action}>
          {sound ? "🔊 Som (M)" : "🔇 Mudo (M)"}
        </button>
        <button
          type="button"
          onClick={() => setDialog("reset")}
          disabled={phase !== "idle"}
          className={action}
        >
          Nova rodada (N)
        </button>
        <a href="/imprimir" target="_blank" className={action}>
          Imprimir cartelas
        </a>
      </footer>

      {flight && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed z-30"
          style={{ left: flight.from.left, top: flight.from.top }}
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={{
            x: flight.to.left + flight.to.width / 2 - (flight.from.left + flight.from.width / 2),
            y: flight.to.top + flight.to.height / 2 - (flight.from.top + flight.from.height / 2),
            scale: flight.to.height / flight.from.height,
            rotate: 360,
          }}
          transition={{ duration: FLIGHT_MS / 1000, ease: "easeIn" }}
        >
          <Ball value={flight.value} size={`${flight.from.width}px`} />
        </motion.div>
      )}

      <AnimatePresence>
        {dialog === "verify" && <VerifyDialog drawn={visible} onClose={() => setDialog(null)} />}
        {dialog === "qr" && (
          <Modal label="QR code das cartelas">
            <JoinQr size="min(60vh, 80vw)" />
            <button type="button" onClick={() => setDialog(null)} className="text-lg underline">
              Fechar (Q ou Esc)
            </button>
          </Modal>
        )}
        {dialog === "reset" && (
          <Modal label="Nova rodada">
            <h2 className="text-3xl font-black text-gold">Começar nova rodada?</h2>
            <p>Os {visible.length} números sorteados serão apagados.</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={reset}
                className="rounded-lg bg-berry px-5 py-2 font-bold"
              >
                Sim, apagar
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => setDialog(null)}
                className="rounded-lg bg-white/15 px-5 py-2 font-bold"
              >
                Cancelar
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </main>
  );
}
