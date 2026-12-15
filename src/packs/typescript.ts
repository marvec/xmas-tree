import { type Pack, type Puzzle } from "../puzzles";

/** Accepts a union of string literals in any order, with either quote style. */
const unionOf =
  (...members: string[]) =>
  (n: string) => {
    const parts = n.replace(/^\|/, "").split("|");
    if (parts.length !== members.length) return false;
    const names = parts.map((p) => /^(["'])(\w+)\1$/.exec(p)?.[2]);
    return members.every((m) => names.includes(m));
  };

const puzzles: Puzzle[] = [
  {
    id: 1,
    title: "Type Annotations for Santa",
    decoration: "bauble-red",
    kind: "choice",
    question: "Warm-up. What does tsc say?",
    code: `let wish = "socks";
wish = 42;`,
    choices: [
      "Nothing, wish is any",
      "Type 'number' is not assignable to type 'string'",
      "Cannot redeclare block-scoped variable 'wish'",
      "It compiles, then throws at runtime",
    ],
    correct: 1,
    hint: "No annotation doesn't mean no type. TypeScript infers it from the initializer.",
    explanation: 'wish is inferred as string from "socks". Assigning 42 is error TS2322. Socks it is.',
  },
  {
    id: 2,
    title: "The Exact Gift",
    decoration: "candy",
    kind: "choice",
    question: "What type does TypeScript infer for wish?",
    code: `const wish = "PS5";`,
    choices: ["string", '"PS5"', "String", "any"],
    correct: 1,
    hint: "A const can never change, so TypeScript can be very specific.",
    explanation: 'A const string gets the literal type "PS5". With let wish = "PS5" it would widen to string.',
  },
  {
    id: 3,
    title: "Frozen Reindeer",
    decoration: "bauble-gold",
    kind: "input",
    question: "Write the type TypeScript infers for reindeer.",
    code: `const reindeer = ["Dasher", "Dancer"] as const;`,
    placeholder: "readonly […]",
    solution: 'readonly ["Dasher", "Dancer"]',
    accepts: (n) => /^readonly\[(["'])Dasher\1,(["'])Dancer\2\]$/.test(n),
    hint: "as const makes everything as narrow and immutable as possible: a fixed-length tuple of literals.",
    explanation:
      'readonly ["Dasher", "Dancer"]. Without as const it would be string[]. Add (typeof reindeer)[number] to get "Dasher" | "Dancer".',
  },
  {
    id: 4,
    title: "Mystery Box",
    decoration: "bell",
    kind: "choice",
    question: "What does tsc say?",
    code: `let gift: unknown = "socks";
gift.toUpperCase();`,
    choices: [
      "Nothing, it compiles",
      "'gift' is of type 'unknown'",
      "Property 'toUpperCase' does not exist on type 'string'",
      "Nothing, but it throws at runtime",
    ],
    correct: 1,
    hint: "unknown is the type-safe any. You have to open the box before you use what's inside.",
    explanation:
      "error TS18046. unknown forces you to narrow first: if (typeof gift === \"string\") gift.toUpperCase(). With any, anything goes.",
  },
  {
    id: 5,
    title: "Is It an Elf?",
    decoration: "bauble-blue",
    kind: "choice",
    question: "Which line does NOT compile?",
    code: `interface Elf { name: string }
class Reindeer { name = "Rudolph"; nose = "red"; }
const rudolph = { name: "Rudolph", nose: "red" };`,
    choices: [
      "const a: Elf = new Reindeer();",
      'const b: Elf = { name: "Rudolph", nose: "red" };',
      "const c: Elf = rudolph;",
      "They all compile",
    ],
    correct: 1,
    hint: "Typing is structural, but fresh object literals get an extra check.",
    explanation:
      "Excess property check: an object literal may only specify known properties, and 'nose' is not in Elf. The class and the variable pass because they have a name: string, and that's all an Elf needs.",
  },
  {
    id: 6,
    title: "Narrowing the Chimney",
    decoration: "cookie",
    kind: "input",
    question: "Fill in the operator that narrows gift to string inside the if:\nif (___ gift === \"string\") { gift.toUpperCase(); }",
    placeholder: "operator",
    solution: "typeof",
    accepts: (n) => n === "typeof" || /^typeof gift===(["'])string\1$/.test(n),
    hint: "It's a JavaScript operator that returns the name of the runtime type.",
    explanation: "typeof gift === \"string\" is a type guard. Inside the block TypeScript knows gift is a string.",
  },
  {
    id: 7,
    title: "Reindeer Roll Call",
    decoration: "bauble-silver",
    kind: "choice",
    question: "What does this print?",
    code: `enum Reindeer { Dasher, Dancer, Prancer }
console.log(Reindeer[1]);`,
    choices: ["1", '"Dancer"', "undefined", "Compilation error"],
    correct: 1,
    hint: "Numeric enums compile to an object that maps both ways.",
    explanation: "Numeric enums get a reverse mapping: Reindeer[1] is \"Dancer\" and Reindeer.Dancer is 1. String enums don't get one.",
  },
  {
    id: 8,
    title: "Naughty or Nice",
    decoration: "sock",
    kind: "input",
    question: 'Declare a type alias Gift that allows only the strings "toy" and "coal".',
    placeholder: "type Gift = …",
    solution: 'type Gift = "toy" | "coal";',
    accepts: (n) => {
      const m = /^(?:export )?type Gift=(.*)$/.exec(n);
      return !!m && unionOf("toy", "coal")(m[1]!);
    },
    hint: "A union of two string literal types.",
    explanation: 'type Gift = "toy" | "coal". Assign "PS5" and tsc tells you exactly which two options you have.',
  },
  {
    id: 9,
    title: "The Grinch Is Unhandled",
    decoration: "bow",
    kind: "choice",
    question: '"grinch" was just added to Guest. What happens?',
    code: `type Guest = "elf" | "reindeer" | "grinch";
function greet(g: Guest) {
  switch (g) {
    case "elf": return "Hi!";
    case "reindeer": return "Carrot?";
    default: const check: never = g;
  }
}`,
    choices: [
      "It compiles; greet returns undefined for the Grinch",
      "Type '\"grinch\"' is not assignable to type 'never'",
      "It throws at runtime",
      "Unreachable code detected",
    ],
    correct: 1,
    hint: "In the default branch, g is whatever is left over after the cases.",
    explanation:
      "The leftover type is \"grinch\", which isn't never, so tsc fails the build. That's exhaustiveness checking: no Grinch sneaks through.",
  },
  {
    id: 10,
    title: "Satisfied Elves",
    decoration: "coffee",
    kind: "input",
    question:
      "Fill in the operator that checks the object against Config but keeps the inferred type, so cfg.elves is a number, not number | string.",
    code: `type Config = { elves: number | string };
const cfg = { elves: 3 } ___ Config;`,
    placeholder: "operator",
    solution: "satisfies",
    accepts: (n) => n === "satisfies",
    hint: "Added in TypeScript 4.9. Not as, not a type annotation.",
    explanation:
      "satisfies validates without widening. An annotation (const cfg: Config) would make cfg.elves number | string, and as would skip the check.",
  },
  {
    id: 11,
    title: "Bells Optional",
    decoration: "bauble-red",
    kind: "choice",
    question: "With strict on, what does tsc say?",
    code: `type Sleigh = { bells?: number };
function ring(s: Sleigh) {
  return s.bells.toFixed();
}`,
    choices: [
      "Nothing, it compiles",
      "'s.bells' is possibly 'undefined'",
      "Property 'bells' does not exist on type 'Sleigh'",
      "Property 'toFixed' does not exist on type 'number'",
    ],
    correct: 1,
    hint: "The ? means the property may be missing.",
    explanation: "error TS18048. An optional property is number | undefined. Use s.bells?.toFixed() or provide a default.",
  },
  {
    id: 12,
    title: "Keys to the Workshop",
    decoration: "candy",
    kind: "input",
    question: "Write the type Keys as a union of string literals.",
    code: `type Keys = keyof { name: string; age: number };`,
    placeholder: '"…" | "…"',
    solution: '"name" | "age"',
    accepts: unionOf("name", "age"),
    hint: "keyof gives you the property names, as literal types.",
    explanation: 'keyof produces "name" | "age". Combine with indexed access, T[K], for type-safe getters.',
  },
  {
    id: 13,
    title: "Type Erasure",
    decoration: "bell",
    kind: "choice",
    question: "What does tsc say?",
    code: `type Elf = { name: string };
declare const gift: object;
if (gift instanceof Elf) { /* … */ }`,
    choices: [
      "Nothing, it compiles",
      "'Elf' only refers to a type, but is being used as a value here",
      "It compiles, and instanceof always returns false",
      "It compiles, then throws: Elf is not a constructor",
    ],
    correct: 1,
    hint: "Types are erased when TypeScript compiles to JavaScript. What's left for instanceof to check?",
    explanation:
      "error TS2693. A type alias doesn't exist at runtime. Use a class, or write a type guard: function isElf(x: unknown): x is Elf.",
  },
  {
    id: 14,
    title: "Optional Elf",
    decoration: "bauble-gold",
    kind: "input",
    question: "Write the built-in utility type that makes every property of Elf optional.",
    placeholder: "…<Elf>",
    solution: "Partial<Elf>",
    accepts: (n) => n === "Partial<Elf>" || n === "Partial",
    hint: "It's the opposite of Required<Elf>.",
    explanation: "Partial<Elf> turns { name: string } into { name?: string }. Handy for update functions.",
  },
  {
    id: 15,
    title: "Read-Only Wishlist",
    decoration: "cookie",
    kind: "choice",
    question: "What does tsc say?",
    code: `const gifts: readonly string[] = ["socks"];
gifts.push("coal");`,
    choices: [
      "Nothing, const only protects the binding",
      "Property 'push' does not exist on type 'readonly string[]'",
      "Cannot assign to 'gifts' because it is a constant",
      "It compiles, then throws TypeError: object is not extensible",
    ],
    correct: 1,
    hint: "readonly arrays simply don't have the mutating methods in their type.",
    explanation: "readonly string[] (aka ReadonlyArray<string>) has no push, pop or splice. Erased at runtime, but no coal gets in.",
  },
  {
    id: 16,
    title: "Jolly by Name",
    decoration: "bauble-blue",
    kind: "choice",
    question: "What does tsc say?",
    code: `enum Mood { Jolly = "JOLLY", Grumpy = "GRUMPY" }
const santa: Mood = "JOLLY";`,
    choices: [
      "Nothing, the values match",
      "Type '\"JOLLY\"' is not assignable to type 'Mood'",
      "Enum member must have an initializer",
      "It compiles, but santa is undefined",
    ],
    correct: 1,
    hint: "String enums are nominal: only the enum member itself will do.",
    explanation:
      "error TS2322. You must write Mood.Jolly. That's why many teams use a union of literals (\"JOLLY\" | \"GRUMPY\") instead.",
  },
  {
    id: 17,
    title: "Lying to the Compiler",
    decoration: "bauble-silver",
    kind: "choice",
    question: "It compiles. What does it print?",
    code: `const day = "24" as unknown as number;
console.log(day + 1);`,
    choices: ["25", "241", "NaN", "TypeError"],
    correct: 1,
    hint: "Type assertions are erased. At runtime, day is still a string.",
    explanation:
      "Assertions don't convert anything; they just tell tsc to trust you. The string \"24\" + 1 concatenates to \"241\". Use Number(\"24\") instead.",
  },
  {
    id: 18,
    title: "Elf Registry",
    decoration: "sock",
    kind: "input",
    question: "Using a built-in utility type, write the type of an object that maps elf names (string) to ages (number).",
    placeholder: "…<…>",
    solution: "Record<string, number>",
    accepts: (n) => n === "Record<string,number>" || /^\{\[\w+:string\]:number;?\}$/.test(n),
    hint: "Its type parameters are the keys and the values.",
    explanation: "Record<string, number>, equivalent to { [name: string]: number }. Use Record<\"buddy\" | \"jovie\", number> to pin the keys.",
  },
  {
    id: 19,
    title: "Template Carols",
    decoration: "bow",
    kind: "choice",
    question: "What is the type Greeting?",
    code: "type Greeting = `Ho${\"!\" | \"?\"}`;",
    choices: ['"Ho!" | "Ho?"', "string", '"Ho!?"', "Compilation error"],
    correct: 0,
    hint: "Template literal types distribute over unions.",
    explanation: 'Template literal types expand each union member: "Ho!" | "Ho?". Great for event names like `on${Capitalize<E>}`.',
  },
  {
    id: 20,
    title: "Any Is Contagious",
    decoration: "coffee",
    kind: "choice",
    question: "What happens?",
    code: `const gift: any = 5;
const label: string = gift;
console.log(typeof label);`,
    choices: [
      "Compilation error",
      'It compiles and prints "number"',
      'It compiles and prints "string"',
      "It throws TypeError",
    ],
    correct: 1,
    hint: "any switches type checking off, in both directions.",
    explanation: "any is assignable to everything, so tsc says nothing, and at runtime label holds the number 5. Prefer unknown.",
  },
  {
    id: 21,
    title: "What's Left in the Sack",
    decoration: "bauble-red",
    kind: "input",
    question: "What is the type of g in the final return g?",
    code: `function wrap(g: string | number) {
  if (typeof g === "string") {
    return g.toUpperCase();
  }
  return g;
}`,
    placeholder: "a type",
    solution: "number",
    accepts: (n) => n === "number",
    hint: "Control flow analysis knows the string case already returned.",
    explanation: "After the early return, TypeScript narrows g to number. No casts needed.",
  },
  {
    id: 22,
    title: "Sleigh Speed",
    decoration: "candy",
    kind: "choice",
    question: "What type does TypeScript infer for speed?",
    code: `const santa: { sleigh?: { speed: number } } = {};
const speed = santa.sleigh?.speed ?? 0;`,
    choices: ["number", "number | undefined", "0", "any"],
    correct: 0,
    hint: "?. may produce undefined, and ?? replaces exactly that.",
    explanation: "santa.sleigh?.speed is number | undefined, and ?? 0 removes the undefined. The result is number.",
  },
  {
    id: 23,
    title: "Mixed Stocking",
    decoration: "bauble-gold",
    kind: "choice",
    question: "What type does TypeScript infer for stocking?",
    code: `const stocking = [24, "Dec"];`,
    choices: ["[number, string]", "(string | number)[]", "any[]", 'readonly [24, "Dec"]'],
    correct: 1,
    hint: "Array literals are inferred as arrays, not tuples, unless you ask otherwise.",
    explanation: "It's (string | number)[]. Write as const or annotate [number, string] if you want a tuple.",
  },
  {
    id: 24,
    title: "Light the Star",
    decoration: "star",
    kind: "input",
    question: 'The grand finale. Write one TypeScript statement that prints "Merry Christmas" to the console.',
    placeholder: "console…",
    solution: 'console.log("Merry Christmas");',
    accepts: (n) => /^console\.(log|info)\((["'`])Merry Christmas[!.]?\2\)$/i.test(n),
    hint: "Valid JavaScript is valid TypeScript.",
    explanation: 'console.log("Merry Christmas"); Type-checked, erased and shipped as plain JavaScript. The star is lit! ⭐',
  },
];

const dim = (s: string) => `<span class="info">${s}</span>`;
const ok = (s: string) => `<span class="ok">${s}</span>`;

export const typescript: Pack = {
  id: "typescript",
  label: "🔷 TypeScript",
  title: "Strictly Typed Christmas Tree · 24 TypeScript puzzles",
  headline: `<span class="brand">type</span> Christmas <span class="brand">=</span> Joy <span class="brand">&amp;</span> <span class="paren">{</span> presents: Gift[] <span class="paren">}</span>`,
  treeName: "the type tree",
  keywords:
    "abstract|any|as|async|await|boolean|break|case|catch|class|const|continue|declare|default|else|enum|export|extends|false|for|function|if|implements|import|in|infer|instanceof|interface|keyof|let|never|new|null|number|of|private|public|readonly|return|satisfies|string|switch|this|throw|true|try|type|typeof|undefined|unknown|var|void|while",
  wrong: [
    "error TS2322: Type 'YourAnswer' is not assignable to type 'CorrectAnswer'.",
    "error TS2339: Property 'correct' does not exist on type 'Answer'.",
    "error TS18048: 'answer' is possibly 'undefined'.",
    "Type instantiation is excessively deep and possibly infinite. Unlike your answer.",
    "// @ts-ignore won't save you here.",
    "error TS2367: This comparison appears to be unintentional.",
    "Your answer was inferred as 'never'.",
    "as any? Nice try.",
    "error TS7006: Parameter 'answer' implicitly has an 'any' type.",
    "Found 1 error in north-pole.ts:24",
  ],
  right: [
    "Type-checked and correct!",
    "0 errors. Strict mode and all.",
    "Narrowed to: correct.",
    "satisfies Christmas ✓",
    "Inferred perfectly. Anders would be proud.",
    "No any was used in this answer.",
    "tsc --noEmit: clean.",
    "Your answer is assignable to 'Decoration'.",
  ],
  finaleTitle: "🎄 tsc && npm start: done ✨",
  lockedStar: "error TS2454: Variable 'star' is used before being assigned. Finish the other decorations first.",
  finale: ({ wrong, assists, time, year }) =>
    [
      dim(`> christmas-tree@${year}.12.24 build`),
      dim("> tsc --strict && node dist/tree.js"),
      "",
      `${ok("✓")} Type-checked 24 files in ${time}`,
      `${ok("✓")} decorations: Decoration[] ${dim("(23/23)")}`,
      `${ok("✓")} lights: 100%`,
      `${ok("✓")} star: "shining" ${dim("(literal type)")}`,
      "",
      `Found ${ok("0 errors")}. ${wrong} wrong guess${wrong === 1 ? "" : "es"} along the way${wrong === 0 ? " (suspiciously perfect 🤨)" : ""}; ${assists} elf assists`,
      dim("warning: 'coal' is declared but its value is never read."),
      "",
      "Merry Christmas and a type-safe New Year! 🎅",
    ].join("\n"),
  shareLine: "🔷 I lit up the Strictly Typed Christmas tree!",
  puzzles,
};
