const FLAKES = Array.from({ length: 70 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + (i % 5),
  duration: 8 + (i % 9),
  delay: -((i * 1.7) % 17),
  opacity: 0.25 + (i % 4) * 0.15,
}));

const LIGHT_COLORS = ["#ff3b3b", "#ffd166", "#3ddc84", "#4cc9f0"];

export function Snow() {
  return (
    <div aria-hidden className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
      <div className="absolute inset-x-0 top-0 flex justify-between px-2">
        {Array.from({ length: 32 }, (_, i) => {
          const color = LIGHT_COLORS[i % LIGHT_COLORS.length];
          return (
            <span
              key={i}
              className="light size-3 rounded-full"
              style={{
                background: color,
                boxShadow: `0 0 12px 4px ${color}`,
                animationDelay: `${(i % 4) * 0.35}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
