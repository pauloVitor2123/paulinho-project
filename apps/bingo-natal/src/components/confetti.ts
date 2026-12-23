import confetti from "canvas-confetti";

const colors = ["#c8102e", "#ffd166", "#15803d", "#ffffff"];

export function burst(): void {
  void confetti({ particleCount: 90, spread: 100, startVelocity: 45, origin: { y: 0.45 }, colors });
}

/** Explosão do BINGO: canhões dos dois lados por alguns segundos. */
export function celebrate(): () => void {
  const fire = () => {
    void confetti({
      particleCount: 60,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
      colors,
      zIndex: 100,
    });
    void confetti({
      particleCount: 60,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
      colors,
      zIndex: 100,
    });
  };
  fire();
  const interval = setInterval(fire, 350);
  const timeout = setTimeout(() => clearInterval(interval), 5000);

  return () => {
    clearInterval(interval);
    clearTimeout(timeout);
    confetti.reset();
  };
}
