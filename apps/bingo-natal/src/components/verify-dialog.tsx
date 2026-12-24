"use client";

import { useEffect, useState, type FormEvent } from "react";
import { checkCard, createCard, normalizeCode } from "@/lib/bingo";
import { fanfare } from "@/lib/sounds";
import { BingoCard } from "./bingo-card";
import { celebrate } from "./confetti";
import { Modal } from "./modal";

export function VerifyDialog({
  drawn,
  onClose,
}: {
  drawn: readonly number[];
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const card = code ? createCard(code) : null;
  const result = card ? checkCard(card, drawn) : null;
  const winner = (result?.wins.length ?? 0) > 0;

  useEffect(() => {
    if (!winner) return;
    fanfare();
    return celebrate();
  }, [winner, code]);

  function submit(event: FormEvent) {
    event.preventDefault();
    // Enter com o campo vazio fecha: Esc também tiraria o navegador da tela cheia.
    if (!input.trim()) return onClose();
    setInput("");
    const next = normalizeCode(input);
    setCode(next);
    setError(next === null);
  }

  return (
    <Modal label="Conferir cartela">
      <h2 className="text-3xl font-black text-gold">Conferir cartela</h2>
      <form onSubmit={submit} className="flex gap-2">
        <input
          autoFocus
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Código"
          aria-label="Código da cartela"
          className="w-48 rounded-lg bg-white px-3 py-2 text-center text-2xl font-bold uppercase text-neutral-900"
        />
        <button type="submit" className="rounded-lg bg-gold px-4 text-xl font-bold text-night">
          Conferir
        </button>
      </form>
      {error && <p className="text-red-300">Código inválido: são 6 letras ou números.</p>}
      {card && result && (
        <>
          <p className="text-4xl font-black" data-testid="verdict">
            {result.full
              ? "🏆 CARTELA CHEIA!"
              : winner
                ? `🎉 BINGO! ${result.wins.join(" + ")}`
                : "Ainda não bateu"}
          </p>
          <p className="text-lg text-snow/80">
            {result.full
              ? `Código ${code}`
              : winner
                ? `Código ${code} · faltam ${result.missingForFull} para encher`
                : `Código ${code} · faltam ${result.missingForLine} para uma linha e ${result.missingForFull} para encher`}
          </p>
          <div className="w-[min(42vh,80vw)]">
            <BingoCard card={card} marked={new Set(drawn)} />
          </div>
        </>
      )}
      <button type="button" onClick={onClose} className="text-lg underline">
        Fechar (Enter)
      </button>
    </Modal>
  );
}
