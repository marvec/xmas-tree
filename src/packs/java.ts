import { oneOf, type Pack, type Puzzle } from "../puzzles";

const puzzles: Puzzle[] = [
  {
    id: 1,
    title: "Floating Snowflakes",
    decoration: "bauble-red",
    kind: "choice",
    question: "Warm-up. What does this print?",
    code: `System.out.println(0.1 + 0.2 == 0.3);`,
    choices: ["true", "false", "0.3", "Compilation error"],
    correct: 1,
    hint: "Snowflakes and doubles: no two are exactly alike.",
    explanation:
      "0.1 + 0.2 is 0.30000000000000004 in IEEE 754. Use BigDecimal or compare with an epsilon.",
  },
  {
    id: 2,
    title: "The Integer Cache Grinch",
    decoration: "candy",
    kind: "choice",
    question: "What does this print?",
    code: `Integer elves = 128, reindeer = 128;
System.out.println(elves == reindeer);`,
    choices: ["true", "false", "It depends on the weather at the North Pole", "NullPointerException"],
    correct: 1,
    hint: "The cache only covers -128..127 by default.",
    explanation:
      "Autoboxing uses Integer.valueOf, which caches -128..127. 128 creates two distinct objects, so == compares references. Use equals().",
  },
  {
    id: 3,
    title: "Ho Ho Huh?",
    decoration: "bauble-gold",
    kind: "choice",
    question: "Santa tries to laugh in Java. What does this print?",
    code: `System.out.println('H' + 'o' + "Ho");`,
    choices: ["HoHo", "183Ho", "H o Ho", "Compilation error"],
    correct: 1,
    hint: "Evaluation is left to right, and chars are just small numbers.",
    explanation:
      "'H' + 'o' is int addition: 72 + 111 = 183. Only then does the String join in, giving \"183Ho\".",
  },
  {
    id: 4,
    title: "Laugh Like You Mean It",
    decoration: "bell",
    kind: "input",
    question:
      'Write a single expression that produces "HoHoHo" from the literal "Ho". (Java 11+, no loops.)',
    placeholder: '"Ho"…',
    solution: '"Ho".repeat(3)',
    accepts: oneOf('"Ho".repeat(3)', 'String.join("", Collections.nCopies(3, "Ho"))'),
    hint: "String got a handy method in Java 11 that does exactly this.",
    explanation: 'String.repeat(int) arrived in Java 11. "Ho".repeat(3) → "HoHoHo".',
  },
  {
    id: 5,
    title: "Absolutely Negative",
    decoration: "bauble-blue",
    kind: "choice",
    question: "What does this print?",
    code: `System.out.println(Math.abs(Integer.MIN_VALUE));`,
    choices: ["2147483648", "-2147483648", "2147483647", "ArithmeticException"],
    correct: 1,
    hint: "There's no positive int big enough to hold the answer.",
    explanation:
      "|MIN_VALUE| doesn't fit in an int, so it overflows back to MIN_VALUE. Math.absExact throws instead.",
  },
  {
    id: 6,
    title: "The Immutable Wishlist",
    decoration: "cookie",
    kind: "choice",
    question: "What happens here?",
    code: `List<String> wishlist = List.of("PS5", "Socks");
wishlist.add("A faster Maven build");`,
    choices: [
      "The list now has 3 items",
      "UnsupportedOperationException",
      "Compilation error",
      "Santa ignores it silently",
    ],
    correct: 1,
    hint: "List.of(...) is not an ArrayList.",
    explanation:
      "List.of returns an unmodifiable list. It compiles fine, then add() throws UnsupportedOperationException. Santa is strict.",
  },
  {
    id: 7,
    title: "Finally, Presents",
    decoration: "bauble-silver",
    kind: "input",
    question: "What does gifts() return? (just the value)",
    code: `static int gifts() {
    try {
        return 1;
    } finally {
        return 2;
    }
}`,
    placeholder: "a number",
    solution: "2",
    accepts: oneOf("2"),
    hint: "The finally block always gets the last word.",
    explanation:
      "A return in finally overrides the one in try. It compiles (with a warning) and is a great way to swallow exceptions. Don't.",
  },
  {
    id: 8,
    title: "Elf Records",
    decoration: "sock",
    kind: "input",
    question:
      "Declare an immutable data carrier type named Elf with a String name and an int age, in one line. (Java 16+)",
    placeholder: "… Elf(…) {}",
    solution: "record Elf(String name, int age) {}",
    accepts: (n) => /^(public )?record Elf\(String \w+,int \w+\)\{\}$/.test(n),
    hint: "Not a class. Not Lombok. A ___.",
    explanation:
      "Records give you the constructor, accessors, equals, hashCode and toString for free. Lombok gets a day off.",
  },
  {
    id: 9,
    title: "Secret Santa",
    decoration: "bauble-red",
    kind: "input",
    question: "What exactly does this print?",
    code: `String secret = null;
System.out.println(secret + "Claus");`,
    placeholder: "output",
    solution: "nullClaus",
    accepts: (n) => n === "nullClaus" || n === '"nullClaus"',
    hint: "String concatenation is surprisingly null-tolerant.",
    explanation:
      'String concatenation turns null into the text "null". No NPE, just "nullClaus", Santa\'s distant cousin.',
  },
  {
    id: 10,
    title: "How Long Is a Tree?",
    decoration: "coffee",
    kind: "choice",
    question: "What does this print?",
    code: `System.out.println("🎄".length());`,
    choices: ["1", "2", "4", "Compilation error"],
    correct: 1,
    hint: "length() counts UTF-16 code units, not what your eyes see.",
    explanation:
      "🎄 is U+1F384, outside the BMP, so it takes a surrogate pair: 2 chars. Use codePointCount() for 1.",
  },
  {
    id: 11,
    title: "Char-ming Increment",
    decoration: "bauble-gold",
    kind: "choice",
    question: "Which of these lines compile?",
    code: `char c = 'A';
c = c + 1;   // (1)
c += 1;      // (2)`,
    choices: ["Both", "Only (1)", "Only (2)", "Neither"],
    correct: 2,
    hint: "One of them has an invisible cast.",
    explanation:
      "c + 1 is an int, and you can't assign int to char without a cast. Compound assignment c += 1 hides an implicit (char) cast.",
  },
  {
    id: 12,
    title: "To Infinity and Beyond",
    decoration: "candy",
    kind: "choice",
    question: "What does this print?",
    code: `System.out.println(1.0 / 0);`,
    choices: ["0", "Infinity", "NaN", "ArithmeticException"],
    correct: 1,
    hint: "Integer division by zero throws. Is this integer division?",
    explanation:
      "With a double involved, IEEE 754 rules apply: 1.0 / 0 is Infinity. Only int/long division by zero throws.",
  },
  {
    id: 13,
    title: "The Empty Stocking Check",
    decoration: "bow",
    kind: "input",
    question:
      "Complete it with a method reference or lambda that is true for empty strings:\nPredicate<String> emptyStocking = ___;",
    placeholder: "String::…",
    solution: "String::isEmpty",
    accepts: (n) =>
      n === "String::isEmpty" ||
      n === "String::isBlank" ||
      /^\(?(\w+)\)?->\1\.(isEmpty|isBlank)\(\)$/.test(n) ||
      /^\(?(\w+)\)?->\1\.length\(\)==0$/.test(n),
    hint: "Method reference syntax: Type::method.",
    explanation: "String::isEmpty (or s -> s.isEmpty()). Method references keep things tidy.",
  },
  {
    id: 14,
    title: "Part of Santa",
    decoration: "bauble-blue",
    kind: "input",
    question: "What does this print?",
    code: `System.out.println("santa".substring(1, 3));`,
    placeholder: "output",
    solution: "an",
    accepts: (n) => n === "an" || n === '"an"',
    hint: "Begin index is inclusive, end index is exclusive.",
    explanation: 'Characters at index 1 and 2: "an". The end index is exclusive.',
  },
  {
    id: 15,
    title: "Stream of Presents",
    decoration: "bell",
    kind: "input",
    question: "What does this print?",
    code: `int total = Stream.of(1, 2, 3, 4)
    .filter(n -> n % 2 == 0)
    .map(n -> n * n)
    .reduce(0, Integer::sum);
System.out.println(total);`,
    placeholder: "a number",
    solution: "20",
    accepts: oneOf("20"),
    hint: "Keep the evens, square them, add them up.",
    explanation: "Evens are 2 and 4, squared 4 and 16, summed 20.",
  },
  {
    id: 16,
    title: "Duplicate Reindeer",
    decoration: "cookie",
    kind: "choice",
    question: "What happens?",
    code: `Set<String> team = Set.of("Rudolph", "Dasher", "Rudolph");
System.out.println(team.size());`,
    choices: ["2", "3", "IllegalArgumentException", "Compilation error"],
    correct: 2,
    hint: "Set.of is stricter than new HashSet<>(...).",
    explanation:
      "Set.of rejects duplicate elements with IllegalArgumentException at runtime. A HashSet would quietly give you 2.",
  },
  {
    id: 17,
    title: "The Lazy Elf",
    decoration: "bauble-silver",
    kind: "input",
    question: "What does this print?",
    code: `int presents = 0;
presents = presents++;
System.out.println(presents);`,
    placeholder: "a number",
    solution: "0",
    accepts: oneOf("0"),
    hint: "Post-increment returns the old value, and the assignment happens last.",
    explanation:
      "presents++ evaluates to 0, increments to 1, then the assignment writes 0 back. The elf did nothing.",
  },
  {
    id: 18,
    title: "Coal as a Fallback",
    decoration: "sock",
    kind: "input",
    question:
      'Fill the method name so you get "coal" when gift is null:\nString box = Optional.ofNullable(gift).___("coal");',
    placeholder: "method name",
    solution: "orElse",
    accepts: (n) => ["orElse", ".orElse", "orElse(\"coal\")", ".orElse(\"coal\")"].includes(n),
    hint: "Or else…",
    explanation:
      'orElse("coal"). Use orElseGet(() -> ...) when the fallback is expensive to compute.',
  },
  {
    id: 19,
    title: "Byte-Sized Gifts",
    decoration: "bauble-red",
    kind: "input",
    question: "What does this print?",
    code: `byte gifts = (byte) 200;
System.out.println(gifts);`,
    placeholder: "a number",
    solution: "-56",
    accepts: oneOf("-56"),
    hint: "byte is signed: -128..127.",
    explanation: "200 doesn't fit in a signed byte, so it wraps: 200 - 256 = -56.",
  },
  {
    id: 20,
    title: "Elf Identity Crisis",
    decoration: "coffee",
    kind: "choice",
    question: "What does this print?",
    code: `String a = "elf";
String b = "e" + "lf";
System.out.println(a == b);`,
    choices: ["true", "false", "Depends on the JVM", "Compilation error"],
    correct: 0,
    hint: "When is \"e\" + \"lf\" computed: at compile time or at runtime?",
    explanation:
      "Two literals are concatenated at compile time into the constant \"elf\", which is interned. Same object, so true. (Still: use equals!)",
  },
  {
    id: 21,
    title: "Var-y Merry",
    decoration: "bow",
    kind: "choice",
    question: "Which line does NOT compile?",
    choices: [
      "var gifts = new ArrayList<String>();",
      "var count = 24;",
      "var nothing;",
      "for (var day : List.of(1, 2, 3)) {}",
    ],
    correct: 2,
    hint: "The compiler needs something to infer from.",
    explanation: "var needs an initializer to infer the type. `var nothing;` leaves the compiler empty-handed.",
  },
  {
    id: 22,
    title: "Unwrapping Loop",
    decoration: "candy",
    kind: "input",
    question:
      "Write the header of an enhanced for loop that walks through List<String> gifts, one gift at a time:",
    placeholder: "for (…) {",
    solution: "for (String gift : gifts) {",
    accepts: (n) => /^for\((final )?(String|var) \w+:gifts\)\{?$/.test(n),
    hint: "for (Type name : collection)",
    explanation: "for (String gift : gifts) { ... }. Or use var if you're feeling modern.",
  },
  {
    id: 23,
    title: "Precise Pricing",
    decoration: "bauble-gold",
    kind: "choice",
    question: "What does this print?",
    code: `BigDecimal a = new BigDecimal("1.0");
BigDecimal b = new BigDecimal("1.00");
System.out.println(a.equals(b));`,
    choices: ["true", "false", "1.0", "ArithmeticException"],
    correct: 1,
    hint: "BigDecimal.equals cares about more than the numeric value.",
    explanation:
      "equals() also compares scale (1 vs 2), so it's false. a.compareTo(b) == 0 is what you usually want.",
  },
  {
    id: 24,
    title: "Light the Star",
    decoration: "star",
    kind: "input",
    question: 'The grand finale. Write one Java statement that prints "Merry Christmas" to the console.',
    placeholder: "System.out…",
    solution: 'System.out.println("Merry Christmas");',
    accepts: (n) =>
      /^(System\.out\.println|System\.out\.print|IO\.println|IO\.print)\("Merry Christmas[!.]?"\)$/i.test(n),
    hint: "You've written it a thousand times. Hello World's festive cousin.",
    explanation: "System.out.println(\"Merry Christmas\"); or IO.println(...) on Java 25. The star is lit! ⭐",
  },
];

const info = (s: string) => `<span class="info">[INFO]</span> ${s}`;
const ok = (s: string) => `<span class="ok">${s}</span>`;

export const java: Pack = {
  id: "java",
  label: "☕ Java",
  title: "JVM Christmas Tree · 24 Java puzzles",
  headline: `<span class="brand">public static void</span> christmas<span class="paren">()</span>`,
  treeName: "the JVM tree",
  keywords:
    "abstract|boolean|break|byte|case|catch|char|class|default|double|else|enum|false|final|finally|float|for|if|import|int|long|new|null|private|public|record|return|short|static|switch|throw|true|try|var|void|while",
  wrong: [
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
  ],
  right: [
    "BUILD SUCCESS. A decoration lands on the tree!",
    "Santa approved your PR. 🎅 LGTM!",
    "Green build! Just like the tree.",
    "JIT-compiled straight into holiday joy.",
    "The elves applaud. One of them dropped a cookie. 🍪",
    "No exceptions thrown, only tinsel.",
    "Tests pass. Lights on. Hot cocoa deployed. ☕",
    "Ho ho ho-tspot approved!",
  ],
  finaleTitle: "🎄 BUILD SUCCESSFUL 🎄",
  lockedStar: "IllegalStateException: star.light() called before tree.isDecorated()",
  finale: ({ wrong, assists, time, year }) =>
    [
      info(`Reactor Summary for christmas-tree ${year}:`),
      info(`decorations ............... ${ok("SUCCESS")} [23/23]`),
      info(`lights .................... ${ok("SUCCESS")} [100%]`),
      info(`star ...................... ${ok("SUCCESS")} [shining]`),
      info("------------------------------------------------"),
      info(`Exceptions thrown: ${wrong}${wrong === 0 ? " (suspiciously perfect 🤨)" : ""}`),
      info(`Elf assists: ${assists}`),
      info(`Total time: ${time}`),
      info("Finished at: Christmas, probably"),
      info("------------------------------------------------"),
      "Merry Christmas and a bug-free New Year! 🎅",
    ].join("\n"),
  shareLine: "🎄 I lit up the JVM Christmas tree!",
  puzzles,
};
