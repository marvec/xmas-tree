/**
 * A tiny melody-only "music box" built on Web Audio.
 * All carols here are traditional or were published before 1900, so they are in the public domain.
 * Notation: "NOTE:beats", e.g. "E4:1 G4:0.5 R:1" (R = rest).
 */

interface Carol {
  title: string;
  bpm: number;
  notes: string;
}

export const CAROLS: Carol[] = [
  {
    title: "Jingle Bells (J. L. Pierpont, 1857)",
    bpm: 180,
    notes: `E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4
      F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2
      E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4
      F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 G4:1 G4:1 F4:1 D4:1 C4:4`,
  },
  {
    title: "We Wish You a Merry Christmas (traditional)",
    bpm: 160,
    notes: `D4:1 G4:1 G4:0.5 A4:0.5 G4:0.5 F#4:0.5 E4:1 E4:1 E4:1
      A4:1 A4:0.5 B4:0.5 A4:0.5 G4:0.5 F#4:1 D4:1 D4:1
      B4:1 B4:0.5 C5:0.5 B4:0.5 A4:0.5 G4:1 E4:1 D4:0.5 D4:0.5 E4:1 A4:1 F#4:1 G4:2 R:1
      D4:1 G4:1 G4:1 G4:1 F#4:2 F#4:1 G4:1 F#4:1 E4:1 D4:2 A4:1
      B4:1 A4:1 G4:1 D5:1 D4:1 D4:0.5 D4:0.5 E4:1 A4:1 F#4:1 G4:3`,
  },
  {
    title: "Deck the Halls (traditional Welsh)",
    bpm: 150,
    notes: `G4:1.5 F4:0.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1
      D4:0.5 E4:0.5 F4:0.5 D4:0.5 E4:1.5 D4:0.5 C4:1 B3:1 C4:2
      G4:1.5 F4:0.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1
      D4:0.5 E4:0.5 F4:0.5 D4:0.5 E4:1.5 D4:0.5 C4:1 B3:1 C4:2
      D4:1.5 E4:0.5 F4:1 D4:1 E4:1.5 F4:0.5 G4:1 D4:1
      E4:0.5 F#4:0.5 G4:1 A4:0.5 B4:0.5 C5:1 B4:1 A4:1 G4:2
      G4:1.5 F4:0.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1
      A4:0.5 A4:0.5 A4:0.5 A4:0.5 G4:1.5 F4:0.5 E4:1 D4:1 C4:2`,
  },
  {
    title: "Silent Night (F. X. Gruber, 1818)",
    bpm: 110,
    notes: `G4:1.5 A4:0.5 G4:1 E4:3 G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3 C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1 G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1 G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1 C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1 C4:6`,
  },
  {
    title: "Joy to the World (arr. L. Mason, 1839)",
    bpm: 130,
    notes: `C5:2 B4:1.5 A4:0.5 G4:3 F4:1 E4:2 D4:2 C4:3
      G4:1 A4:3 A4:1 B4:3 B4:1 C5:4
      C5:1 C5:1 B4:1 A4:1 G4:1 G4:1.5 F4:0.5 E4:1
      C5:1 C5:1 B4:1 A4:1 G4:1 G4:1.5 F4:0.5 E4:1
      E4:1 E4:1 E4:1 E4:1 E4:0.5 F4:0.5 G4:3 F4:0.5 E4:0.5
      D4:1 D4:1 D4:1 D4:0.5 E4:0.5 F4:3 E4:0.5 D4:0.5
      C4:1 C5:2 A4:1 G4:1.5 F4:0.5 E4:1 F4:1 E4:2 D4:2 C4:4`,
  },
  {
    title: "God Rest Ye Merry, Gentlemen (traditional)",
    bpm: 150,
    notes: `E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3
      E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3
      B4:1 C5:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 E4:1 F#4:1 G4:1 A4:2
      G4:1 A4:1 B4:2 C5:1 B4:1 A4:1 G4:1 F#4:1 E4:2
      G4:1 F#4:1 E4:1 A4:2 G4:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 F#4:1 E4:4`,
  },
];

const NOTE_INDEX: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function noteToFreq(note: string): number | null {
  if (note === "R") return null;
  const m = /^([A-G])([#b]?)(\d)$/.exec(note);
  if (!m) throw new Error(`Bad note: ${note}`);
  const [, letter, accidental, octave] = m;
  const midi =
    12 * (Number(octave) + 1) + NOTE_INDEX[letter!]! + (accidental === "#" ? 1 : accidental === "b" ? -1 : 0);
  return 440 * 2 ** ((midi - 69) / 12);
}

export function parse(notes: string): { freq: number | null; beats: number }[] {
  return notes
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const [n, b] = tok.split(":");
      return { freq: noteToFreq(n!), beats: Number(b) };
    });
}

export class MusicBox {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | undefined;
  private carol = 0;
  private step = 0;
  private nextTime = 0;
  playing = false;
  onCarolChange: (title: string) => void = () => {};

  private ensure(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.12;
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  start() {
    const ctx = this.ensure();
    void ctx.resume();
    if (this.playing) return;
    this.playing = true;
    this.nextTime = ctx.currentTime + 0.1;
    this.onCarolChange(CAROLS[this.carol]!.title);
    this.timer = window.setInterval(() => this.schedule(), 50);
  }

  stop() {
    this.playing = false;
    window.clearInterval(this.timer);
    void this.ctx?.suspend();
  }

  /** Look-ahead scheduler: queue notes ~200 ms ahead so timing stays tight. */
  private schedule() {
    const ctx = this.ctx!;
    while (this.nextTime < ctx.currentTime + 0.2) {
      const carol = CAROLS[this.carol]!;
      const notes = parse(carol.notes);
      const beat = 60 / carol.bpm;
      if (this.step >= notes.length) {
        this.step = 0;
        this.carol = (this.carol + 1) % CAROLS.length;
        this.nextTime += beat * 3; // a breath between carols
        this.onCarolChange(CAROLS[this.carol]!.title);
        continue;
      }
      const { freq, beats } = notes[this.step++]!;
      const dur = beats * beat;
      if (freq) this.tone(freq, this.nextTime, dur * 0.9);
      this.nextTime += dur;
    }
  }

  private tone(freq: number, at: number, dur: number, type: OscillatorType = "triangle", vol = 1) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(vol, at + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, at + Math.max(dur, 0.08));
    osc.connect(env).connect(this.master!);
    osc.start(at);
    osc.stop(at + dur + 0.05);
  }

  /** Short jingles for right/wrong answers; only when sound is on. */
  sfx(kind: "win" | "lose" | "fanfare") {
    if (!this.playing || !this.ctx) return;
    const t = this.ctx.currentTime;
    const seqs = {
      win: ["C6", "E6", "G6", "C7"],
      lose: ["E4", "Eb4", "D4", "Db4"],
      fanfare: ["C5", "E5", "G5", "C6", "G5", "C6", "E6", "G6"],
    } as const;
    seqs[kind].forEach((n, i) =>
      this.tone(noteToFreq(n)!, t + i * 0.09, 0.15, kind === "lose" ? "sawtooth" : "square", 0.4),
    );
  }
}
