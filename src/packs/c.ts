import { oneOf, type Pack, type Puzzle } from "../puzzles";

const ELF_FIELDS = String.raw`(const )?char(\*name| name\[\d+\]);(int|unsigned( int)?) age;?`;
const ELF_STRUCT = new RegExp(String.raw`^(struct Elf\{${ELF_FIELDS}\}|typedef struct( Elf)?\{${ELF_FIELDS}\}Elf)$`);
const SIZEOF_INT = String.raw`sizeof(\(int\)|\(\*days\)|\*days)`;
const MALLOC_24 = new RegExp(
  String.raw`^(\(int\*\))?(malloc\((24\*${SIZEOF_INT}|${SIZEOF_INT}\*24)\)|calloc\(24,${SIZEOF_INT}\))$`,
);

const puzzles: Puzzle[] = [
  {
    id: 1,
    title: "Shrinking Sack",
    decoration: "bauble-red",
    kind: "choice",
    question: "Warm-up, on a typical 64-bit machine. What does this print?",
    code: `void wrap(int gifts[10]) {
    printf("%zu\\n", sizeof(gifts));
}`,
    choices: ["40", "10", "8", "Compilation error"],
    correct: 2,
    hint: "An array parameter isn't really an array. What does it decay into?",
    explanation:
      "int gifts[10] in a parameter list means int *gifts, so sizeof gives the size of a pointer: 8 bytes on 64-bit. Pass the length separately, like a civilised elf.",
  },
  {
    id: 2,
    title: "Negative Elves",
    decoration: "candy",
    kind: "choice",
    question: "What does this print?",
    code: `int elves = -1;
unsigned presents = 1;
printf("%s\\n", elves < presents ? "fewer" : "more");`,
    choices: ["fewer", "more", "Compilation error", "Undefined behaviour"],
    correct: 1,
    hint: "When int meets unsigned int, the usual arithmetic conversions pick a side. Not yours.",
    explanation:
      "elves is converted to unsigned, and -1 becomes UINT_MAX (4294967295), which is not less than 1. -Wsign-compare would have warned you.",
  },
  {
    id: 3,
    title: "Counting Santa",
    decoration: "bauble-gold",
    kind: "input",
    question: "What does this print?",
    code: `char name[] = "Santa";
printf("%zu\\n", sizeof name);`,
    placeholder: "a number",
    solution: "6",
    accepts: oneOf("6"),
    hint: "Five letters, plus something invisible at the end.",
    explanation: 'The array holds S, a, n, t, a and the terminating \'\\0\': 6 bytes. strlen(name) would say 5.',
  },
  {
    id: 4,
    title: "How Long Is the List?",
    decoration: "bell",
    kind: "input",
    question: "Write an expression that gives the length of the string pointed to by char *wish, not counting the '\\0'.",
    placeholder: "an expression",
    solution: "strlen(wish)",
    accepts: oneOf("strlen(wish)"),
    hint: "It lives in <string.h> and walks until it finds a zero byte.",
    explanation: "strlen(wish) counts chars up to the '\\0'. sizeof wish would only give you the size of the pointer.",
  },
  {
    id: 5,
    title: "Cookie Remainders",
    decoration: "cookie",
    kind: "input",
    question: "Seven cookies in debt, shared by three reindeer. What does this print?",
    code: `printf("%d\\n", -7 % 3);`,
    placeholder: "a number",
    solution: "-1",
    accepts: oneOf("-1"),
    hint: "Since C99, integer division truncates toward zero, and % has to agree with it.",
    explanation: "-7 / 3 is -2 (truncated toward zero), so -7 % 3 = -7 - (-2 × 3) = -1. Python would say 2.",
  },
  {
    id: 6,
    title: "Letter to Santa",
    decoration: "bauble-blue",
    kind: "choice",
    question: "What does this print?",
    code: `char c = 'A' + 2;
printf("%c\\n", c);`,
    choices: ["A2", "C", "67", "Compilation error"],
    correct: 1,
    hint: "A char is just a small integer wearing a festive hat.",
    explanation: "'A' is 65, plus 2 is 67, and %c prints the character with that code: C.",
  },
  {
    id: 7,
    title: "Turning Coal into Gold",
    decoration: "coffee",
    kind: "choice",
    question: "What happens?",
    code: `char *gift = "coal";
gift[0] = 'g';
printf("%s\\n", gift);`,
    choices: ['Prints "goal"', 'Prints "coal"', "Undefined behaviour", "Compilation error"],
    correct: 2,
    hint: "Where does a string literal live, and are you allowed to write there?",
    explanation:
      'Modifying a string literal is undefined behaviour. It usually crashes, because literals sit in read-only memory. Use char gift[] = "coal"; to get a writable copy.',
  },
  {
    id: 8,
    title: "Reindeer Index",
    decoration: "sock",
    kind: "choice",
    question: "What does this print?",
    code: `int reindeer[] = {10, 20, 30};
printf("%d\\n", 2[reindeer]);`,
    choices: ["20", "30", "Undefined behaviour", "Compilation error"],
    correct: 1,
    hint: "a[i] is defined as *(a + i). Addition commutes.",
    explanation:
      "2[reindeer] is *(2 + reindeer), the same as reindeer[2]: 30. Perfectly legal. Please never do it in code review.",
  },
  {
    id: 9,
    title: "Size of a Snowflake",
    decoration: "bauble-silver",
    kind: "choice",
    question: "In C (not C++), on a typical machine with 4-byte ints, what does this print?",
    code: `printf("%zu\\n", sizeof('a'));`,
    choices: ["1", "4", "2", "Compilation error"],
    correct: 1,
    hint: "In C, what type does a character constant like 'a' have?",
    explanation: "In C, 'a' is an int, so sizeof('a') is sizeof(int): 4. In C++ it is a char, and you'd get 1.",
  },
  {
    id: 10,
    title: "Sleigh Pointer",
    decoration: "bow",
    kind: "choice",
    question: "What does this print?",
    code: `int sleigh[] = {1, 2, 3, 4};
int *p = sleigh + 1;
printf("%d\\n", p[2]);`,
    choices: ["2", "3", "4", "Undefined behaviour"],
    correct: 2,
    hint: "p already points at the second element. Count two more from there.",
    explanation: "p points at sleigh[1], so p[2] is sleigh[3]: 4. Pointer arithmetic counts elements, not bytes.",
  },
  {
    id: 11,
    title: "Advent Octal",
    decoration: "bauble-red",
    kind: "choice",
    question: "What does this print?",
    code: `int day = 024;
printf("%d\\n", day);`,
    choices: ["24", "20", "4", "Compilation error"],
    correct: 1,
    hint: "A leading zero changes the base.",
    explanation: "024 is an octal literal: 2 × 8 + 4 = 20. Christmas comes early in base 8.",
  },
  {
    id: 12,
    title: "Falling Through the Chimney",
    decoration: "candy",
    kind: "choice",
    question: "What does this print?",
    code: `switch (24) {
    case 24: printf("Eve ");
    case 25: printf("Christmas ");
    default: printf("Boxing");
}`,
    choices: ["Eve", "Eve Christmas", "Eve Christmas Boxing", "Boxing"],
    correct: 2,
    hint: "Nothing stops the switch once it starts. Where are the breaks?",
    explanation:
      "Without break, execution falls through every following case: Eve Christmas Boxing. -Wimplicit-fallthrough exists for a reason.",
  },
  {
    id: 13,
    title: "Elf Struct",
    decoration: "bell",
    kind: "input",
    question: "Declare a struct named Elf with a field name of type char * and a field age of type int, in one line.",
    placeholder: "struct Elf { … };",
    solution: "struct Elf { char *name; int age; };",
    accepts: (n) => ELF_STRUCT.test(n),
    hint: "struct Name { type field; type field; }; and don't forget the semicolons inside.",
    explanation:
      "struct Elf { char *name; int age; }; In C you then write struct Elf e; every time, unless you typedef it.",
  },
  {
    id: 14,
    title: "Naughty or Nice",
    decoration: "cookie",
    kind: "choice",
    question: "What does this print?",
    code: `int naughty = 0;
if (naughty = 1)
    printf("coal\\n");
else
    printf("gift\\n");`,
    choices: ["gift", "coal", "Compilation error", "Nothing"],
    correct: 1,
    hint: "Count the equals signs.",
    explanation:
      "naughty = 1 is an assignment, and its value 1 is true. Everyone gets coal. That's why some people write 1 == naughty.",
  },
  {
    id: 15,
    title: "Floating Cookie",
    decoration: "bauble-gold",
    kind: "choice",
    question: "What does this print?",
    code: `float cookie = 0.1f;
printf("%d\\n", cookie == 0.1);`,
    choices: ["1", "0", "0.1", "Compilation error"],
    correct: 1,
    hint: "0.1 without the f is a double. Which one is closer to the real 0.1?",
    explanation:
      "cookie is promoted to double, but the float 0.1f was rounded to 24 bits and the double 0.1 to 53. They differ, so the result is 0.",
  },
  {
    id: 16,
    title: "No Room for the Terminator",
    decoration: "coffee",
    kind: "choice",
    question: "What is true about this line in C?",
    code: `char star[4] = "STAR";`,
    choices: [
      "Compilation error: initializer too long",
      "Legal: the array holds S, T, A, R and no '\\0'",
      "The compiler quietly makes the array 5 bytes",
      "Undefined behaviour right at the declaration",
    ],
    correct: 1,
    hint: "C has a special rule for a string literal that exactly fills the array.",
    explanation:
      "C allows it and simply drops the '\\0'. Passing star to printf(\"%s\") or strlen is then undefined behaviour. C++ rejects the same line.",
  },
  {
    id: 17,
    title: "Elf Arithmetic",
    decoration: "sock",
    kind: "choice",
    question: "What is the value of j?",
    code: `int i = 1;
int j = i++ + ++i;`,
    choices: ["3", "4", "5", "Undefined behaviour"],
    correct: 3,
    hint: "Two unsequenced modifications of the same variable in one expression.",
    explanation:
      "i is modified twice without a sequence point between them, which is undefined behaviour. Whatever your compiler printed, it was lying to you.",
  },
  {
    id: 18,
    title: "Format the Gift Count",
    decoration: "bauble-blue",
    kind: "input",
    question: 'Fill in the correct format for a size_t:\nprintf("___\\n", sizeof gifts);',
    placeholder: "%…",
    solution: "%zu",
    accepts: (n) => /^"?%zu(\\n)?"?$/.test(n),
    hint: "z is the length modifier for size_t, and it's unsigned.",
    explanation: "%zu (since C99). %d or %lu might happen to work on your machine and break on another.",
  },
  {
    id: 19,
    title: "Precedence of the Lights",
    decoration: "bow",
    kind: "choice",
    question: "lights is even, so the author expected 1. What does this print?",
    code: `int lights = 2;
printf("%d\\n", lights & 1 == 0);`,
    choices: ["1", "0", "2", "Compilation error"],
    correct: 1,
    hint: "Does & bind tighter than ==? Dennis Ritchie later said it should have.",
    explanation:
      "== binds tighter than &, so it's lights & (1 == 0), which is 2 & 0 = 0. Write (lights & 1) == 0.",
  },
  {
    id: 20,
    title: "Comma Presents",
    decoration: "bauble-silver",
    kind: "choice",
    question: "What does this print?",
    code: `int gifts = (1, 2, 3);
printf("%d\\n", gifts);`,
    choices: ["1", "3", "6", "Compilation error"],
    correct: 1,
    hint: "Inside the parentheses, the commas are operators, not separators.",
    explanation: "The comma operator evaluates left to right and yields the last value: 3. The 1 and 2 are thrown away.",
  },
  {
    id: 21,
    title: "One More Present",
    decoration: "candy",
    kind: "choice",
    question: "What happens?",
    code: `int presents = INT_MAX;
presents = presents + 1;`,
    choices: ["presents becomes INT_MIN", "presents becomes 0", "Undefined behaviour", "Compilation error"],
    correct: 2,
    hint: "Unsigned overflow wraps. Signed overflow is a different story.",
    explanation:
      "Signed integer overflow is undefined behaviour. It often wraps to INT_MIN in practice, but the optimizer is allowed to assume it never happens.",
  },
  {
    id: 22,
    title: "Macro Magic",
    decoration: "bauble-red",
    kind: "input",
    question: "What does this print?",
    code: `#define SQUARE(x) x * x
printf("%d\\n", SQUARE(1 + 2));`,
    placeholder: "a number",
    solution: "5",
    accepts: oneOf("5"),
    hint: "The preprocessor pastes text. Expand it by hand.",
    explanation:
      "It expands to 1 + 2 * 1 + 2, which is 5, not 9. Wrap everything: #define SQUARE(x) ((x) * (x)).",
  },
  {
    id: 23,
    title: "Room for the Calendar",
    decoration: "bell",
    kind: "input",
    question: "Allocate room for 24 ints on the heap:\nint *days = ___;",
    placeholder: "malloc(…)",
    solution: "malloc(24 * sizeof(int))",
    accepts: (n) => MALLOC_24.test(n),
    hint: "malloc takes bytes, not elements.",
    explanation:
      "malloc(24 * sizeof(int)), or malloc(24 * sizeof *days) so it survives a type change. No cast needed in C, and remember to free(days).",
  },
  {
    id: 24,
    title: "Light the Star",
    decoration: "star",
    kind: "input",
    question: 'The grand finale. Write one C statement that prints "Merry Christmas" to the console.',
    placeholder: "printf…",
    solution: 'printf("Merry Christmas\\n");',
    accepts: (n) => /^(printf|puts)\("Merry Christmas[!.]?(\\n)?"\)$/i.test(n),
    hint: "The most famous function in <stdio.h>. Don't forget the newline.",
    explanation: 'printf("Merry Christmas\\n"); Exit code 0, no segfault. The star is lit! ⭐',
  },
];

const dim = (s: string) => `<span class="info">${s}</span>`;
const ok = (s: string) => `<span class="ok">${s}</span>`;

export const c: Pack = {
  id: "c",
  label: "🔧 C",
  title: "Pointer Christmas Tree · 24 C puzzles",
  headline: `<span class="brand">int</span> main<span class="paren">(</span><span class="brand">void</span><span class="paren">)</span> <span class="paren">{</span> <span class="brand">return</span> JOY; <span class="paren">}</span>`,
  treeName: "the pointer tree",
  keywords:
    "auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|restrict|return|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|while|bool|true|false|NULL",
  wrong: [
    "Segmentation fault (core dumped)",
    "warning: comparison of integers of different signs. And of answers.",
    "error: expected ';' before 'answer'",
    "That's undefined behaviour. Demons are flying out of your nose. 👃",
    "free(): double free detected in tcache 2",
    "*** stack smashing detected ***: terminated",
    "Your answer dereferenced NULL.",
    "warning: implicit declaration of function 'correct_answer'",
    "Off by one. The '\\0' sends its regards.",
    "Bus error. The sleigh bus, specifically.",
  ],
  right: [
    "Exit code 0!",
    "No warnings with -Wall -Wextra. Respect.",
    "Valgrind found no leaks in that answer.",
    "K&R would approve.",
    "Correct, and you didn't even need a cast.",
    "Pointer arithmetic: mastered.",
    "Compiled with -O3 and still correct!",
    "Dennis Ritchie smiles down on you.",
  ],
  finaleTitle: "🎄 make: Nothing to be done for 'christmas'",
  lockedStar: "Segmentation fault: tried to dereference the star before the tree was allocated",
  finale: ({ wrong, assists, time, year }) =>
    [
      `$ make tree`,
      `cc -std=c17 -Wall -Wextra -O2 -c ornaments.c -o ornaments.o`,
      `cc -std=c17 -Wall -Wextra -O2 -c lights.c -o lights.o`,
      `cc -o tree tree.c ornaments.o lights.o -DYEAR=${year}`,
      `$ ./tree`,
      `decorations ... ${ok("ok")} (23/23)`,
      `lights ........ ${ok("ok")} (100%)`,
      `star .......... ${ok("ok")} (shining)`,
      "",
      `real    ${time}`,
      `${wrong} segfault${wrong === 1 ? "" : "s"} along the way${wrong === 0 ? " (suspiciously perfect 🤨)" : ""}; ${assists} elf assists`,
      dim("==1224== All heap blocks were freed -- no leaks are possible"),
      "",
      "Merry Christmas and a leak-free New Year! 🎅",
    ].join("\n"),
  shareLine: "🇨 I lit up the Pointer Christmas tree!",
  puzzles,
};
