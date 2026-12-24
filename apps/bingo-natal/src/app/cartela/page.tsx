"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createCode, normalizeCode, randomFraction } from "@/lib/bingo";
import { CODE_KEY, readStorage, writeStorage } from "@/lib/storage";

/** Destino do QR: cada aparelho ganha uma cartela e volta sempre para ela. */
export default function NewCardPage() {
  const router = useRouter();

  useEffect(() => {
    const code = normalizeCode(readStorage(CODE_KEY) ?? "") ?? createCode(randomFraction);
    writeStorage(CODE_KEY, code);
    router.replace(`/cartela/${code}`);
  }, [router]);

  return <p className="p-8 text-center">Separando sua cartela…</p>;
}
