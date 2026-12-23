"use client";

import { useEffect, useState } from "react";
import { createCard } from "@/lib/bingo";
import { CODE_KEY, marksKey, parseNumbers, readStorage, writeStorage } from "@/lib/storage";
import { BingoCard } from "./bingo-card";
import { Snow } from "./snow";

export function PhoneCard({ code }: { code: string }) {
  const [marks, setMarks] = useState<number[]>([]);

  useEffect(() => {
    writeStorage(CODE_KEY, code);
    // localStorage só existe no navegador: ler depois de montar evita erro de hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMarks(parseNumbers(readStorage(marksKey(code))));
  }, [code]);

  function save(next: number[]) {
    setMarks(next);
    writeStorage(marksKey(code), JSON.stringify(next));
  }

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 p-3">
      <Snow />
      <div className="relative z-10 flex flex-col gap-4">
        <h1 className="text-center text-3xl font-black text-gold">🎄 Sua cartela</h1>
        <BingoCard
          card={createCard(code)}
          marked={new Set(marks)}
          onToggle={(value) =>
            save(marks.includes(value) ? marks.filter((m) => m !== value) : [...marks, value])
          }
        />
        <p className="text-center text-lg">
          Fez bingo? Fale o código:{" "}
          <strong className="text-2xl tracking-widest text-gold">{code}</strong>
        </p>
        <button type="button" onClick={() => save([])} className="self-center underline">
          Limpar marcações (nova rodada)
        </button>
      </div>
    </main>
  );
}
