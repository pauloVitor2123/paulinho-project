import { letterFor } from "@/lib/bingo";

export const BALL_COLORS = {
  B: "#2563eb",
  I: "#c8102e",
  N: "#7c3aed",
  G: "#15803d",
  O: "#d97706",
} as const;

/** `size` é qualquer comprimento CSS; o texto acompanha. */
export function Ball({ value, size }: { value: number; size: string }) {
  const letter = letterFor(value);
  const color = BALL_COLORS[letter];

  return (
    <div
      className="grid shrink-0 place-items-center rounded-full"
      style={{
        width: size,
        height: size,
        fontSize: `calc(${size} * 0.3)`,
        background: `radial-gradient(circle at 32% 28%, #ffffffaa, ${color} 32%, ${color} 60%, #00000099 130%)`,
        boxShadow: `0 0.15em 0.5em #0008`,
      }}
    >
      <div className="grid size-[68%] place-items-center rounded-full bg-white text-center font-black text-neutral-900">
        <div className="leading-none">
          <div className="text-[0.55em]" style={{ color }}>
            {letter}
          </div>
          <div className="tabular-nums">{value}</div>
        </div>
      </div>
    </div>
  );
}
