import { PUZZLES, check, type Puzzle, type Decoration } from "./puzzles";
import { MusicBox } from "./music";

// ---------------------------------------------------------------- state

interface Solved {
  assisted: boolean;
}
interface State {
  solved: Record<number, Solved>;
  wrong: number;
  startedAt: number | null;
  finishedAt: number | null;
}

const STORE = "jvm-xmas-tree-v1";
const TOTAL = PUZZLES.length;
const STAR_ID = TOTAL;

function load(): State {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "");
    if (s && typeof s === "object" && s.solved) return s;
  } catch {}
  return { solved: {}, wrong: 0, startedAt: null, finishedAt: null };
}
let state = load();
const save = () => localStorage.setItem(STORE, JSON.stringify(state));

const solvedCount = () => Object.keys(state.solved).length;
const isSolved = (id: number) => id in state.solved;
const nextUnsolved = (after = 0): Puzzle | undefined =>
  PUZZLES.find((p) => p.id > after && !isSolved(p.id)) ?? PUZZLES.find((p) => !isSolved(p.id));
const starUnlocked = () => PUZZLES.every((p) => p.id === STAR_ID || isSolved(p.id));

// ---------------------------------------------------------------- helpers

const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector(sel) as T;
const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)]!;
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const SVG_NS = "http://www.w3.org/2000/svg";
function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  parent?: Element,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  parent?.appendChild(el);
  return el;
}

/** Tiny Java highlighter, good enough for 6-line snippets. */
const KEYWORDS =
  "abstract|boolean|break|byte|case|catch|char|class|default|double|else|enum|false|final|finally|float|for|if|import|int|long|new|null|private|public|record|return|short|static|switch|throw|true|try|var|void|while";
function highlight(code: string): string {
  const re = new RegExp(
    `(\\/\\/.*$)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|\\b(${KEYWORDS})\\b|\\b(\\d+(?:\\.\\d+)?)\\b|\\b([A-Z]\\w*)\\b`,
    "gm",
  );
  let out = "";
  let last = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(last, m.index));
    const cls = m[1] ? "com" : m[2] ? "str" : m[3] ? "kw" : m[4] ? "num" : "type";
    out += `<span class="tk-${cls}">${esc(m[0])}</span>`;
    last = m.index! + m[0].length;
  }
  return out + esc(code.slice(last));
}

const fmtTime = (ms: number) => {
  const s = Math.max(1, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min`;
};

// ---------------------------------------------------------------- funny lines

const WRONG = [
  'Exception in thread "north-pole" java.lang.WrongAnswerException',
  "Santa's code review: ❌ Changes requested.",
  "That compiles in your heart, but not in javac.",
  "BUILD FAILURE. The elves are filing a Jira ticket.",
  "Rudolph's nose just turned red. Well, redder.",
  "java.lang.NoSuchGiftException: try again",
  "Your answer has been garbage collected. 🗑️",
  "Even the Grinch is shaking his head. Gently.",
  "StackOverflowError: too much eggnog. Try again.",
  "The reindeer voted. It's a no. 🦌",
];
const RIGHT = [
  "BUILD SUCCESS. A decoration lands on the tree!",
  "Santa approved your PR. 🎅 LGTM!",
  "Green build! Just like the tree.",
  "JIT-compiled straight into holiday joy.",
  "The elves applaud. One of them dropped a cookie. 🍪",
  "No exceptions thrown, only tinsel.",
  "Tests pass. Lights on. Hot cocoa deployed. ☕",
  "Ho ho ho-tspot approved!",
];

// ---------------------------------------------------------------- tree geometry

const LAYERS = [
  { apex: 60, base: 205, half: 92 },
  { apex: 125, base: 325, half: 138 },
  { apex: 205, base: 445, half: 178 },
];
const halfWidthAt = (y: number) =>
  Math.max(0, ...LAYERS.filter((l) => y >= l.apex && y <= l.base).map((l) => ((y - l.apex) / (l.base - l.apex)) * l.half));

/** 23 hook positions on the tree, laid out in rows from top to bottom. */
function hookPositions(): { x: number; y: number }[] {
  const rows: [number, number][] = [
    [108, 1], [150, 2], [192, 3], [232, 3], [272, 3], [312, 4], [358, 3], [405, 4],
  ];
  const out: { x: number; y: number }[] = [];
  rows.forEach(([y, n], r) => {
    const span = halfWidthAt(y) * 0.72;
    for (let i = 0; i < n; i++) {
      const x = n === 1 ? 200 : 200 - span + (2 * span * i) / (n - 1);
      out.push({ x, y: y + (i % 2 ? 7 : -3) + (r % 2 ? 2 : 0) });
    }
  });
  return out;
}

/** Puzzles are scattered over the tree like an advent calendar (fixed shuffle). */
function slotOrder(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  let seed = 2412;
  for (let i = n - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

const GARLANDS = [
  "M 150 165 Q 200 200 250 172",
  "M 118 248 Q 200 292 284 252",
  "M 88 335 Q 200 385 314 338",
  "M 52 420 Q 200 470 350 424",
];
const BULBS_PER_GARLAND = 11;
const BULB_COLORS = ["#ff5d73", "#ffd166", "#4cc9f0", "#80ed99", "#c77dff"];

const BAUBLE: Partial<Record<Decoration, [string, string]>> = {
  "bauble-red": ["#ff8fa3", "#c9184a"],
  "bauble-gold": ["#fff3b0", "#e09f3e"],
  "bauble-blue": ["#a2d2ff", "#1d4ed8"],
  "bauble-silver": ["#ffffff", "#8d99ae"],
};
const EMOJI: Partial<Record<Decoration, string>> = {
  candy: "🍬", bell: "🔔", cookie: "🍪", coffee: "☕", sock: "🧦", bow: "🎀",
};

// ---------------------------------------------------------------- tree rendering

const treeEl = $<SVGSVGElement>("#tree");
const hookEls = new Map<number, SVGGElement>();
const bulbs: SVGCircleElement[] = [];
let starEl: SVGPolygonElement;
let giftLayer: SVGGElement;
let activeId: number | null = null;

function buildTree() {
  const defs = svg("defs", {}, treeEl);
  const glow = svg("filter", { id: "glow", x: "-100%", y: "-100%", width: "300%", height: "300%" }, defs);
  svg("feGaussianBlur", { stdDeviation: 2.5, result: "b" }, glow);
  const merge = svg("feMerge", {}, glow);
  svg("feMergeNode", { in: "b" }, merge);
  svg("feMergeNode", { in: "SourceGraphic" }, merge);

  const leaf = svg("linearGradient", { id: "leaf", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  svg("stop", { offset: 0, "stop-color": "#2fb36a" }, leaf);
  svg("stop", { offset: 1, "stop-color": "#0f5c32" }, leaf);
  for (const [name, [light, dark]] of Object.entries(BAUBLE)) {
    const g = svg("radialGradient", { id: `g-${name}`, cx: "35%", cy: "35%", r: "70%" }, defs);
    svg("stop", { offset: 0, "stop-color": light! }, g);
    svg("stop", { offset: 1, "stop-color": dark! }, g);
  }

  // trunk + pot
  svg("rect", { x: 182, y: 440, width: 36, height: 38, rx: 4, fill: "#6b3e26" }, treeEl);
  svg("path", { d: "M 160 470 L 240 470 L 232 505 L 168 505 Z", fill: "#b5172f", stroke: "#7d0f20", "stroke-width": 2 }, treeEl);
  svg("rect", { x: 156, y: 464, width: 88, height: 10, rx: 3, fill: "#d62839" }, treeEl);

  // layers (bottom first so upper ones overlap)
  [...LAYERS].reverse().forEach((l) => {
    const sag = 10;
    svg("path", {
      d: `M 200 ${l.apex} L ${200 + l.half} ${l.base} Q 200 ${l.base + sag * 2} ${200 - l.half} ${l.base} Z`,
      fill: "url(#leaf)",
      stroke: "#0b4a28",
      "stroke-width": 3,
      "stroke-linejoin": "round",
    }, treeEl);
    // a bit of snow on the edges
    svg("path", {
      d: `M ${200 - l.half + 6} ${l.base - 2} Q 200 ${l.base + sag * 2 - 2} ${200 + l.half - 6} ${l.base - 2}`,
      fill: "none", stroke: "rgba(255,255,255,.8)", "stroke-width": 4, "stroke-linecap": "round",
    }, treeEl);
  });

  // light garlands
  const lights = svg("g", {}, treeEl);
  GARLANDS.forEach((d, gi) => {
    const path = svg("path", { d, fill: "none", stroke: "#1b2a1f", "stroke-width": 1.5, opacity: 0.8 }, lights);
    const len = path.getTotalLength();
    for (let i = 0; i < BULBS_PER_GARLAND; i++) {
      const p = path.getPointAtLength((len * (i + 0.5)) / BULBS_PER_GARLAND);
      const c = svg("circle", { cx: p.x, cy: p.y + 3, r: 4.2, class: "bulb" }, lights);
      c.dataset.color = BULB_COLORS[(i + gi) % BULB_COLORS.length]!;
      c.style.animationDelay = `${((i * 7 + gi * 3) % 10) / 6}s`;
      bulbs.push(c);
    }
  });

  giftLayer = svg("g", {}, treeEl);

  // hooks for puzzles 1..23
  const positions = hookPositions();
  const order = slotOrder(positions.length);
  PUZZLES.filter((p) => p.id !== STAR_ID).forEach((p, i) => {
    const { x, y } = positions[order[i]!]!;
    const g = svg("g", { class: "hook", tabindex: 0, role: "button", "aria-label": `Puzzle ${p.id}: ${p.title}` }, treeEl);
    g.dataset.x = String(x);
    g.dataset.y = String(y);
    g.addEventListener("click", () => open(p.id));
    g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && open(p.id));
    hookEls.set(p.id, g);
  });

  // the star (puzzle 24)
  const star = svg("g", { class: "hook", tabindex: 0, role: "button", "aria-label": "Puzzle 24: the star" }, treeEl);
  starEl = svg("polygon", { points: starPoints(200, 44, 26, 11) }, star);
  star.addEventListener("click", () => open(STAR_ID));
  star.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && open(STAR_ID));
  hookEls.set(STAR_ID, star);
}

function starPoints(cx: number, cy: number, R: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

function drawHook(p: Puzzle, animate: boolean) {
  const g = hookEls.get(p.id)!;
  g.classList.toggle("active", activeId === p.id);
  if (p.id === STAR_ID) {
    starEl.setAttribute("class", isSolved(p.id) ? "star-on" : "star-off");
    g.querySelector("text")?.remove();
    if (!isSolved(p.id)) {
      const t = svg("text", { x: 200, y: 46 }, g);
      t.textContent = "24";
    }
    return;
  }
  const x = Number(g.dataset.x);
  const y = Number(g.dataset.y);
  g.replaceChildren();
  svg("title", {}, g).textContent = `#${p.id} ${p.title}`;
  if (!isSolved(p.id)) {
    svg("circle", { cx: x, cy: y, r: 12, class: "slot" }, g);
    svg("text", { x, y }, g).textContent = String(p.id);
    return;
  }
  const deco = svg("g", { class: `deco${animate ? "" : " no-drop"} sway` }, g);
  if (!animate) deco.style.animationDelay = `-${Math.random()}s, ${Math.random() * 2}s`;
  const colors = BAUBLE[p.decoration];
  if (colors) {
    svg("line", { x1: x, y1: y - 18, x2: x, y2: y - 12, stroke: "#ddd", "stroke-width": 1 }, deco);
    svg("rect", { x: x - 3.5, y: y - 14, width: 7, height: 4, rx: 1, fill: "#c9a227" }, deco);
    svg("circle", { cx: x, cy: y, r: 11, fill: `url(#g-${p.decoration})` }, deco);
    svg("ellipse", { cx: x - 4, cy: y - 4, rx: 3, ry: 2, fill: "rgba(255,255,255,.7)" }, deco);
  } else {
    svg("text", { x, y }, deco).textContent = EMOJI[p.decoration] ?? "✨";
  }
}

function drawLights() {
  const n = solvedCount();
  const lit = n >= TOTAL ? bulbs.length : Math.round((n / TOTAL) * bulbs.length);
  bulbs.forEach((b, i) => {
    // light bulbs in a scattered (but fixed) order, so the whole tree twinkles up gradually
    const rank = (i * 17) % bulbs.length;
    const on = rank < lit;
    b.classList.toggle("on", on);
    b.style.fill = on ? b.dataset.color! : "";
  });

  const gifts = Math.floor(n / 4);
  const spots = [
    [120, 492, 34], [282, 494, 32], [92, 500, 26], [312, 502, 26], [148, 508, 24], [258, 510, 24],
  ] as const;
  while (giftLayer.childElementCount < gifts) {
    const [x, y, size] = spots[giftLayer.childElementCount]!;
    const t = svg("text", { x, y, class: "gift", "font-size": size, "text-anchor": "middle" }, giftLayer);
    t.textContent = "🎁";
  }
  while (giftLayer.childElementCount > gifts) giftLayer.lastChild!.remove();

  $("#bar-fill").style.width = `${(n / TOTAL) * 100}%`;
  $("#progress-text").textContent = `${n} / ${TOTAL} decorations · lights ${Math.round((lit / bulbs.length) * 100)}%`;
}

function drawTree(justSolved?: number) {
  for (const p of PUZZLES) drawHook(p, p.id === justSolved);
  drawLights();
}

// ---------------------------------------------------------------- panel

const panel = $("#panel");
let attempts = 0;

function intro() {
  activeId = null;
  const n = solvedCount();
  if (n === TOTAL) {
    panel.innerHTML = `
      <div class="eyebrow">// tree.isFullyLit() == true</div>
      <h2>The JVM tree is glowing! 🎄✨</h2>
      <p class="lead">All 24 puzzles solved. Share the link with your team and see who throws the fewest exceptions.</p>
      <div class="actions"><button class="btn green" id="go">Show the celebration 🎉</button>
      <button class="btn ghost" id="review">Review puzzles</button></div>`;
    $("#go").addEventListener("click", finale);
    $("#review").addEventListener("click", () => open(1));
    drawTree();
    return;
  }
  panel.innerHTML = `
    <div class="eyebrow">// 24 tiny Java puzzles</div>
    <h2>${n ? "Welcome back, elf! 🧝" : "Help! The JVM tree is dark. 🎄"}</h2>
    <p class="lead">Every puzzle you solve hangs a decoration and switches on more lights.
Solve all 23, then light the star at the top.</p>
    <p class="lead">No IDE, no Stack Overflow, no asking ChatGPT. Santa is watching. 👀</p>
    <div class="actions"><button class="btn" id="go">${n ? "Continue ▶" : "Start ▶"}</button></div>`;
  $("#go").addEventListener("click", () => open(nextUnsolved()?.id ?? STAR_ID));
  drawTree();
}

function open(id: number) {
  const p = PUZZLES.find((q) => q.id === id)!;
  activeId = id;
  attempts = 0;
  drawTree();

  if (id === STAR_ID && !starUnlocked() && !isSolved(id)) {
    const left = TOTAL - 1 - PUZZLES.filter((q) => q.id !== STAR_ID && isSolved(q.id)).length;
    panel.innerHTML = `
      <div class="eyebrow">#24 · locked</div>
      <h2>Not so fast! ⭐</h2>
      <p class="lead">The star goes on last. Santa's orders. Hang the other ${left} decoration${left === 1 ? "" : "s"} first.</p>
      <p><code>IllegalStateException: star.light() called before tree.isDecorated()</code></p>
      <div class="actions"><button class="btn" id="next">Take me to the next puzzle ▶</button></div>`;
    $("#next").addEventListener("click", () => open(nextUnsolved()!.id));
    return;
  }

  const done = isSolved(id);
  panel.innerHTML = `
    <div class="eyebrow">#${p.id} of ${TOTAL}${done ? " · solved ✔" : ""}</div>
    <h2>${esc(p.title)}</h2>
    <p>${esc(p.question)}</p>
    ${p.code ? `<pre class="code"><code>${highlight(p.code)}</code></pre>` : ""}
    <div id="answer"></div>
    <div id="feedback" class="feedback"></div>
    <div class="actions" id="actions"></div>`;

  const answer = $("#answer");
  if (p.kind === "choice") {
    answer.innerHTML = `<div class="choices">${p.choices
      .map((c, i) => `<button class="choice" data-i="${i}">${String.fromCharCode(65 + i)}) ${esc(c)}</button>`)
      .join("")}</div>`;
    answer.querySelectorAll<HTMLButtonElement>(".choice").forEach((b) =>
      b.addEventListener("click", () => submit(p, Number(b.dataset.i), b)),
    );
  } else {
    answer.innerHTML = `<div class="answer-row">
      <input id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(p.placeholder)}" aria-label="Your answer" />
      <button class="btn" id="run">Compile &amp; run ▶</button></div>`;
    const inp = $<HTMLInputElement>("#inp");
    const go = () => inp.value.trim() && submit(p, inp.value);
    $("#run").addEventListener("click", go);
    inp.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.repeat) return;
      e.preventDefault(); // don't let this Enter also press the "Next" button we focus on success
      go();
    });
    if (!done) inp.focus({ preventScroll: true });
  }

  if (done) showSolved(p, false);
  else renderActions(p);
}

function renderActions(p: Puzzle) {
  const actions = $("#actions");
  actions.innerHTML = "";
  if (attempts >= 1) addBtn(actions, "💡 Hint", "ghost", () => feedback(`💡 ${p.hint}`, "hint"));
  if (attempts >= 2) addBtn(actions, "🧝 Ask the elves", "ghost", () => solve(p, true));
  addBtn(actions, "Skip for now ↷", "ghost", () => open(nextUnsolved(p.id)?.id ?? STAR_ID));
}

function addBtn(parent: HTMLElement, label: string, cls: string, onClick: () => void) {
  const b = document.createElement("button");
  b.className = `btn ${cls}`;
  b.textContent = label;
  b.addEventListener("click", onClick);
  parent.appendChild(b);
  return b;
}

function feedback(html: string, kind: "good" | "bad" | "hint") {
  const f = $("#feedback");
  f.className = `feedback ${kind}`;
  f.innerHTML = html;
}

function submit(p: Puzzle, answer: string | number, btn?: HTMLButtonElement) {
  state.startedAt ??= Date.now();
  if (check(p, answer)) {
    btn?.classList.add("right");
    solve(p, false);
    return;
  }
  attempts++;
  state.wrong++;
  save();
  music.sfx("lose");
  if (btn) {
    btn.classList.add("wrong");
    btn.disabled = true;
  } else {
    const inp = $<HTMLInputElement>("#inp");
    inp.classList.remove("shake");
    void inp.offsetWidth;
    inp.classList.add("shake");
    inp.select();
  }
  feedback(esc(pick(WRONG)), "bad");
  renderActions(p);
}

function solve(p: Puzzle, assisted: boolean) {
  state.startedAt ??= Date.now();
  state.solved[p.id] = { assisted };
  if (solvedCount() === TOTAL) state.finishedAt = Date.now();
  save();
  drawTree(p.id);
  showSolved(p, true, assisted);
  if (p.id === STAR_ID) {
    music.sfx("fanfare");
    setTimeout(finale, 1400);
  } else music.sfx("win");
}

function showSolved(p: Puzzle, fresh: boolean, assisted = false) {
  // lock the inputs and reveal the right answer
  panel.querySelectorAll<HTMLButtonElement>(".choice").forEach((b) => {
    b.disabled = true;
    if (p.kind === "choice" && Number(b.dataset.i) === p.correct) b.classList.add("right");
  });
  const inp = panel.querySelector<HTMLInputElement>("#inp");
  if (inp && p.kind === "input") {
    inp.value = p.solution;
    inp.disabled = true;
    $<HTMLButtonElement>("#run").disabled = true;
  }
  const head = !fresh
    ? "✔ Already on the tree."
    : assisted
      ? "🧝 The elves whisper the answer. Decoration hung anyway (they're nice like that)."
      : `✅ ${esc(pick(RIGHT))}`;
  feedback(`<strong>${head}</strong><br/>${esc(p.explanation)}`, "good");

  const actions = $("#actions");
  actions.innerHTML = "";
  const next = nextUnsolved(p.id);
  if (next) {
    const b = addBtn(actions, next.id === STAR_ID ? "Light the star ⭐" : `Next puzzle (#${next.id}) ▶`, "", () => open(next.id));
    // focus after the key that submitted the answer is released, so it can't skip the explanation
    if (fresh) setTimeout(() => b.focus({ preventScroll: true }), 400);
  } else if (!fresh) {
    addBtn(actions, "Show the celebration 🎉", "green", finale);
  }
}

// ---------------------------------------------------------------- finale

function finale() {
  const assists = Object.values(state.solved).filter((s) => s.assisted).length;
  const time = state.startedAt && state.finishedAt ? fmtTime(state.finishedAt - state.startedAt) : "who's counting";
  const url = location.href.split("#")[0];
  const share = `🎄 I lit up the JVM Christmas tree! 24/24 ⭐ · ${state.wrong} exceptions thrown · ${assists} elf assists · ${time}\n${url}`;
  const box = $("#finale");
  box.innerHTML = `
    <div class="box" role="dialog" aria-modal="true" aria-labelledby="fin-title">
      <h2 id="fin-title">🎄 BUILD SUCCESSFUL 🎄</h2>
      <pre><span class="info">[INFO]</span> Reactor Summary for christmas-tree ${new Date().getFullYear()}:
<span class="info">[INFO]</span> decorations ............... <span class="ok">SUCCESS</span> [23/23]
<span class="info">[INFO]</span> lights .................... <span class="ok">SUCCESS</span> [100%]
<span class="info">[INFO]</span> star ...................... <span class="ok">SUCCESS</span> [shining]
<span class="info">[INFO]</span> ------------------------------------------------
<span class="info">[INFO]</span> Exceptions thrown: ${state.wrong}${state.wrong === 0 ? " (suspiciously perfect 🤨)" : ""}
<span class="info">[INFO]</span> Elf assists: ${assists}
<span class="info">[INFO]</span> Total time: ${esc(time)}
<span class="info">[INFO]</span> Finished at: Christmas, probably
<span class="info">[INFO]</span> ------------------------------------------------
Merry Christmas and a bug-free New Year! 🎅</pre>
      <div class="actions">
        <button class="btn" id="copy">📋 Copy my result</button>
        <button class="btn ghost" id="admire">Admire the tree</button>
      </div>
    </div>`;
  box.hidden = false;
  snow.boost();
  $("#copy").addEventListener("click", async (e) => {
    const b = e.currentTarget as HTMLButtonElement;
    try {
      await navigator.clipboard.writeText(share);
      b.textContent = "✔ Copied! Paste it in the team chat";
    } catch {
      b.textContent = "Clipboard blocked by the Grinch 😾";
    }
  });
  $("#admire").addEventListener("click", () => (box.hidden = true));
  box.addEventListener("click", (e) => e.target === box && (box.hidden = true));
}

// ---------------------------------------------------------------- snow

const snow = (() => {
  const c = $<HTMLCanvasElement>("#snow");
  const ctx = c.getContext("2d")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flakes: { x: number; y: number; r: number; v: number; d: number }[] = [];
  const resize = () => {
    c.width = innerWidth * devicePixelRatio;
    c.height = innerHeight * devicePixelRatio;
  };
  const add = (n: number, top = false) => {
    for (let i = 0; i < n; i++)
      flakes.push({
        x: Math.random() * c.width,
        y: top ? -10 : Math.random() * c.height,
        r: (Math.random() * 2 + 0.8) * devicePixelRatio,
        v: (Math.random() * 0.6 + 0.3) * devicePixelRatio,
        d: Math.random() * Math.PI * 2,
      });
  };
  resize();
  addEventListener("resize", resize);
  if (!reduced) {
    add(90);
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(255,255,255,.8)";
      for (const f of flakes) {
        f.y += f.v;
        f.d += 0.01;
        f.x += Math.sin(f.d) * 0.4;
        if (f.y > c.height + 5) {
          f.y = -5;
          f.x = Math.random() * c.width;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
  return { boost: () => !reduced && flakes.length < 300 && add(160, true) };
})();

// ---------------------------------------------------------------- music toggle

const music = new MusicBox();
const musicBtn = $<HTMLButtonElement>("#music");
let carolTitle = "Music on";
const setMusicLabel = () => {
  musicBtn.setAttribute("aria-pressed", String(music.playing));
  musicBtn.querySelector(".icon")!.textContent = music.playing ? "🎵" : "🔇";
  musicBtn.querySelector(".label")!.textContent = music.playing ? `Now playing: ${carolTitle}` : "Music off";
};
music.onCarolChange = (t) => {
  carolTitle = t;
  setMusicLabel();
};
musicBtn.addEventListener("click", () => {
  if (music.playing) music.stop();
  else music.start();
  setMusicLabel();
});

// ---------------------------------------------------------------- boot

$("#reset").addEventListener("click", () => {
  if (!confirm("Take all the decorations down and start over?")) return;
  state = { solved: {}, wrong: 0, startedAt: null, finishedAt: null };
  save();
  location.reload();
});

buildTree();
drawTree();
// deep links: #7 opens puzzle 7 (handy for "try #7, it's evil" in team chat)
const route = () => {
  const id = Number(location.hash.slice(1));
  if (id >= 1 && id <= TOTAL) open(id);
  else if (location.hash === "#celebrate" && solvedCount() === TOTAL) finale();
  else intro();
};
addEventListener("hashchange", route);
route();
