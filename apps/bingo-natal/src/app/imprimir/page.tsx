"use client";

import { useState } from "react";
import QRCode from "react-qr-code";
import { BingoCard } from "@/components/bingo-card";
import { useOrigin } from "@/components/use-origin";
import { createCard, createCode, randomFraction } from "@/lib/bingo";

const MAX_CARDS = 60;

export default function PrintPage() {
  const origin = useOrigin();
  const [amount, setAmount] = useState(8);
  const [codes, setCodes] = useState<string[]>([]);

  function generate() {
    const total = Math.min(Math.max(Math.trunc(amount) || 1, 1), MAX_CARDS);
    setCodes(Array.from({ length: total }, () => createCode(randomFraction)));
  }

  return (
    <main className="mx-auto max-w-3xl p-4 print:max-w-none print:p-0">
      <div className="no-print mb-6 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2">
          Quantas cartelas?
          <input
            type="number"
            min={1}
            max={MAX_CARDS}
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
            className="w-20 rounded bg-white px-2 py-1 text-neutral-900"
          />
        </label>
        <button
          type="button"
          onClick={generate}
          className="rounded bg-gold px-4 py-1 font-bold text-night"
        >
          Gerar
        </button>
        {codes.length > 0 && (
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded bg-berry px-4 py-1 font-bold"
          >
            Imprimir
          </button>
        )}
      </div>

      {/\/\/(localhost|127\.0\.0\.1)/.test(origin) && (
        <p className="no-print mb-4 text-red-300">
          Atenção: em localhost o QR impresso não abre no celular. Abra o link da Vercel antes de
          imprimir.
        </p>
      )}

      <div className="grid gap-6 print:gap-0">
        {codes.map((code) => (
          <section
            key={code}
            className="print-card flex flex-col items-center gap-2 print:h-[138mm] print:justify-center"
          >
            <h2 className="text-2xl font-black">🎄 Bingo de Natal 🎄</h2>
            <div className="w-full max-w-[90mm] rounded-xl border-2 border-neutral-800">
              <BingoCard card={createCard(code)} />
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white p-1">
                <QRCode value={`${origin}/cartela/${code}`} size={72} />
              </div>
              <p>
                Código: <strong className="text-2xl tracking-widest">{code}</strong>
              </p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
