// Sonidos creados en el momento con el navegador: no se descarga ningún audio.
//  "onda"    gota de agua muy ligera con ondas que se apagan
//  "gota"    la gota sola
//  "cristal" notas tipo cristal
let style = "onda";

const KEY = "learcinet-sonido";
const NOTES = [1, 1.122, 1.26, 1.498, 1.682, 0.944, 1.189];
let context = null;
let output = null;
let enabled = false;
let last = 0;

function ready() {
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    context = new Audio();
    output = context.createGain();
    output.gain.value = 0.5;
    // Eco corto y apagado, como en un espacio con agua.
    const delay = context.createDelay(0.5);
    delay.delayTime.value = 0.13;
    const feedback = context.createGain();
    feedback.gain.value = 0.24;
    const soft = context.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 2200;
    output.connect(context.destination);
    output.connect(delay);
    delay.connect(soft).connect(feedback).connect(delay);
    soft.connect(context.destination);
  }
  if (context.state === "suspended") context.resume();
  return true;
}

function tone(from, to, { at = 0, sweep = 0.35, length = 0.35, volume = 0.05, type = "sine" } = {}) {
  const start = context.currentTime + at;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + sweep);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(output);
  oscillator.start(start);
  oscillator.stop(start + length + 0.02);
}

// Una gota es un tono que sube muy rápido y se apaga enseguida.
function drop(pitch, volume, at = 0) {
  tone(430 * pitch, 1080 * pitch, { at, sweep: 0.075, length: 0.17, volume });
}

function water(pitch, volume) {
  drop(pitch, volume);
  if (style === "onda") {
    drop(pitch * 1.18, volume * 0.36, 0.12);
    drop(pitch * 1.3, volume * 0.14, 0.25);
    tone(250 * pitch, 205 * pitch, { at: 0.02, length: 0.6, sweep: 0.6, volume: volume * 0.3 });
  }
}

function glass(kind, index) {
  const note = 523.25 * NOTES[index % NOTES.length];
  if (kind === "card") {
    tone(note, note, { volume: 0.045, length: 0.5 });
    tone(note * 2.01, note * 2.01, { volume: 0.012, length: 0.3 });
  } else if (kind === "link") {
    tone(1320, 1518, { volume: 0.014, length: 0.09, sweep: 0.09, type: "triangle" });
  } else {
    tone(392, 549, { volume: 0.05, length: 0.16, sweep: 0.16 });
    tone(784, 784, { volume: 0.04, length: 0.4, at: 0.07 });
  }
}

export function play(kind, index = 0) {
  if (!enabled || !ready()) return;
  const now = performance.now();
  if (kind !== "click" && now - last < 70) return;
  last = now;
  if (style === "cristal") glass(kind, index);
  else if (kind === "card") water(NOTES[index % NOTES.length], 0.034);
  else if (kind === "link") drop(1.45, 0.011);
  else water(0.72, 0.05);
}

export function setSoundStyle(value) {
  style = value;
}

export function setSound(value) {
  enabled = value;
  try { window.localStorage.setItem(KEY, value ? "1" : "0"); } catch { /* sin almacenamiento */ }
  if (value) play("click");
}

// El navegador exige un clic antes de sonar: si la persona ya lo había
// activado en otra visita, se reanuda con su primer clic.
export function restoreSound() {
  try { enabled = window.localStorage.getItem(KEY) === "1"; } catch { enabled = false; }
  if (enabled) window.addEventListener("pointerdown", ready, { once: true });
  return enabled;
}
