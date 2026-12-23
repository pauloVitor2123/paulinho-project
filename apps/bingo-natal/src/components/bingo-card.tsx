import { LETTERS, type Card } from "@/lib/bingo";
import { BALL_COLORS } from "./ball";

export function BingoCard({
  card,
  marked,
  onToggle,
}: {
  card: Card;
  marked?: ReadonlySet<number>;
  onToggle?: (value: number) => void;
}) {
  return (
    <div className="grid grid-cols-5 gap-1 rounded-xl bg-white p-2 text-neutral-900">
      {LETTERS.map((letter) => (
        <div
          key={letter}
          className="rounded-md py-1 text-center text-2xl font-black text-white [print-color-adjust:exact]"
          style={{ background: BALL_COLORS[letter] }}
        >
          {letter}
        </div>
      ))}
      {card.flatMap((row, r) =>
        row.map((value, c) => {
          const on = value === null || (marked?.has(value) ?? false);
          const className = `grid aspect-square place-items-center rounded-md border border-neutral-300 text-2xl font-bold tabular-nums ${
            on ? "bg-berry text-white [print-color-adjust:exact]" : "bg-white"
          }`;

          if (value === null) {
            return (
              <div key={`${r}-${c}`} className={className} aria-label="Centro livre">
                ★
              </div>
            );
          }

          return onToggle ? (
            <button
              key={value}
              type="button"
              className={`${className} touch-manipulation active:scale-95`}
              aria-pressed={on}
              onClick={() => onToggle(value)}
            >
              {value}
            </button>
          ) : (
            <div key={value} className={className} data-marked={on}>
              {value}
            </div>
          );
        }),
      )}
    </div>
  );
}
