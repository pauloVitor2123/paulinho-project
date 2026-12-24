import { LETTERS } from "@/lib/bingo";
import { BALL_COLORS } from "./ball";

export function NumberBoard({ drawn, last }: { drawn: readonly number[]; last: number | null }) {
  const taken = new Set(drawn);

  return (
    <div className="grid w-full gap-[0.6vh] rounded-[2vh] bg-black/35 p-[1.2vh]">
      {LETTERS.map((letter, row) => (
        <div key={letter} className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[0.5vw]">
          <div
            className="grid place-items-center rounded-[1vh] text-[3.4vh] font-black"
            style={{ background: BALL_COLORS[letter] }}
          >
            {letter}
          </div>
          {Array.from({ length: 15 }, (_, i) => {
            const value = row * 15 + i + 1;
            const on = taken.has(value);
            return (
              <div
                key={value}
                data-number={value}
                data-on={on}
                className={`grid h-[4.6vh] place-items-center rounded-[1vh] text-[2.8vh] font-bold tabular-nums transition-all duration-500 ${
                  on ? "bg-gold text-night" : "bg-white/5 text-white/30"
                } ${value === last ? "scale-110 shadow-[0_0_2.5vh_#ffd166]" : ""}`}
              >
                {value}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
