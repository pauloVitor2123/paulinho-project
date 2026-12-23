// Sons sintetizados com Web Audio: sem arquivos para carregar no dia.
let context: AudioContext | null = null;
let muted = false;

export function setMuted(value: boolean): void {
  muted = value;
}

function audio(): AudioContext | null {
  if (muted || typeof AudioContext === "undefined") return null;
  context ??= new AudioContext();
  void context.resume();
  return context;
}

function tone(
  frequency: number,
  delay: number,
  duration: number,
  type: OscillatorType,
  volume = 0.2,
) {
  const ctx = audio();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

/** Rufar de tambor que acelera e cresce. */
export function drumroll(seconds: number): void {
  let time = 0;
  while (time < seconds) {
    const progress = time / seconds;
    tone(90 + Math.random() * 40, time, 0.07, "triangle", 0.08 + progress * 0.3);
    time += 0.09 - progress * 0.05;
  }
}

/** Sino na revelação da bola. */
export function ding(): void {
  tone(1318.5, 0, 1.2, "sine", 0.35);
  tone(1975.5, 0.02, 0.9, "sine", 0.15);
}

export function fanfare(): void {
  const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  melody.forEach((note, i) => {
    const length = i === melody.length - 1 ? 1 : 0.22;
    tone(note, i * 0.16, length, "square", 0.12);
    tone(note / 2, i * 0.16, length, "triangle", 0.18);
  });
}
