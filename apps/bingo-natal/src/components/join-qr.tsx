"use client";

import QRCode from "react-qr-code";
import { useOrigin } from "./use-origin";

export function JoinQr({ size }: { size: string }) {
  const origin = useOrigin();
  if (!origin) return null;

  const local = /\/\/(localhost|127\.0\.0\.1)/.test(origin);

  return (
    <div className="flex flex-col items-center gap-[1vh] text-center" style={{ width: size }}>
      <div className="w-full rounded-[1.5vh] bg-white p-[1.2vh]">
        <QRCode value={`${origin}/cartela`} style={{ width: "100%", height: "auto" }} />
      </div>
      <p className="text-[2.2vh] font-bold text-gold">Pegue sua cartela 📱</p>
      {local && (
        <p className="text-[1.6vh] text-red-300">
          Em localhost o celular não abre. Use o link da Vercel ou o IP do notebook.
        </p>
      )}
    </div>
  );
}
