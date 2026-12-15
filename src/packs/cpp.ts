import { oneOf, type Pack, type Puzzle } from "../puzzles";

const MERRY = String.raw`"Merry Christmas[!.]?(\\n)?"`;
const STAR = new RegExp(
  String.raw`^((std::)?cout<<${MERRY}(<<((std::)?endl|'\\n'|"\\n"))?|(std::)?(println|print|printf|puts)\(${MERRY}\))$`,
  "i",
);

const puzzles: Puzzle[] = [
  {
    id: 1,
    title: "Flushing the Chimney",
    decoration: "bauble-red",
    kind: "choice",
    question: "Warm-up. What does std::endl do that '\\n' doesn't?",
    code: `std::cout << "Ho" << std::endl;
std::cout << "Ho" << '\\n';`,
    choices: [
      "Nothing, they are identical",
      "It also flushes the stream",
      "It writes \\r\\n on every platform",
      "It is faster",
    ],
    correct: 1,
    hint: "One of them does extra work every single time.",
    explanation:
      "std::endl writes '\\n' and then flushes. In a loop that's a lot of needless flushing, so prefer '\\n' unless you really need the flush.",
  },
  {
    id: 2,
    title: "The Most Vexing Sleigh",
    decoration: "candy",
    kind: "choice",
    question: "Sleigh has a default constructor and a fly() method. What happens?",
    code: `Sleigh sleigh();
sleigh.fly();`,
    choices: [
      "A Sleigh is default-constructed and flies",
      "Compilation error",
      "Undefined behaviour",
      "It flies, but sleigh is uninitialized",
    ],
    correct: 1,
    hint: "Could the first line be read as something other than a variable?",
    explanation:
      "The most vexing parse: Sleigh sleigh(); declares a function returning Sleigh. Calling .fly() on a function doesn't compile. Use Sleigh sleigh; or Sleigh sleigh{};",
  },
  {
    id: 3,
    title: "Gift by Reference",
    decoration: "bauble-gold",
    kind: "choice",
    question: "What does this print?",
    code: `int gifts = 3;
int& ref = gifts;
ref = 10;
std::cout << gifts;`,
    choices: ["3", "10", "Compilation error", "Undefined behaviour"],
    correct: 1,
    hint: "A reference is another name for the same object.",
    explanation: "ref is an alias for gifts, so assigning through it changes gifts to 10. A reference can't be reseated afterwards.",
  },
  {
    id: 4,
    title: "Doubling the Cookies",
    decoration: "cookie",
    kind: "choice",
    question: "What does this print?",
    code: `std::vector<int> cookies{1, 2, 3};
for (auto c : cookies) c *= 2;
std::cout << cookies[0];`,
    choices: ["1", "2", "Compilation error", "Undefined behaviour"],
    correct: 0,
    hint: "What exactly is c in each iteration?",
    explanation: "auto c is a copy of each element, so the vector is untouched: 1. Write for (auto& c : cookies) to double them in place.",
  },
  {
    id: 5,
    title: "The Grinch Moves In",
    decoration: "bell",
    kind: "choice",
    question: "After this, what does the standard guarantee about gift?",
    code: `std::string gift = "PS5";
std::string stolen = std::move(gift);`,
    choices: [
      "It is empty, guaranteed",
      "It is in a valid but unspecified state",
      "It is dangling, and any use is undefined behaviour",
      'It still holds "PS5", because std::move only casts',
    ],
    correct: 1,
    hint: "std::move is only a cast, but the move constructor did run here.",
    explanation:
      "A moved-from std::string is valid but unspecified. You can assign to it or destroy it, but don't rely on its contents. In practice it is usually empty.",
  },
  {
    id: 6,
    title: "Unpacking the Elf",
    decoration: "bauble-blue",
    kind: "input",
    question:
      "elf is a std::pair<std::string, int>. Unpack it into variables name and age with one structured binding declaration.",
    placeholder: "auto […] = elf;",
    solution: "auto [name, age] = elf;",
    accepts: (n) => /^(const )?auto(&&?)?\[name,age\](=elf|\{elf\}|\(elf\))$/.test(n),
    hint: "C++17 lets auto unpack pairs, tuples and structs with square brackets.",
    explanation: "auto [name, age] = elf; copies the pair. const auto& [name, age] = elf; avoids the copy.",
  },
  {
    id: 7,
    title: "Mutable Cookies",
    decoration: "coffee",
    kind: "choice",
    question: "What does this print?",
    code: `int cookies = 1;
auto eat = [cookies]() mutable { return ++cookies; };
eat();
eat();
std::cout << cookies;`,
    choices: ["1", "2", "3", "Compilation error"],
    correct: 0,
    hint: "The lambda captured cookies by value. Whose cookies is it eating?",
    explanation:
      "[cookies] copies the variable into the lambda. mutable lets the lambda change its own copy (it returns 2, then 3), but the outer cookies stays 1.",
  },
  {
    id: 8,
    title: "Regifting a unique_ptr",
    decoration: "sock",
    kind: "choice",
    question: "What happens?",
    code: `auto gift = std::make_unique<Gift>();
auto regift = gift;`,
    choices: [
      "Both point to the same Gift",
      "The Gift is deep-copied",
      "Compilation error",
      "gift becomes nullptr",
    ],
    correct: 2,
    hint: "The name says unique.",
    explanation:
      "unique_ptr's copy constructor is deleted. Use auto regift = std::move(gift); to hand it over, after which gift is nullptr.",
  },
  {
    id: 9,
    title: "Hire an Elf",
    decoration: "bauble-silver",
    kind: "input",
    question: "Write an expression that creates a std::unique_ptr<Elf> owning a new default-constructed Elf, without writing new.",
    placeholder: "std::make_…",
    solution: "std::make_unique<Elf>()",
    accepts: (n) => /^(std::)?make_unique<Elf>(\(\)|\{\})$/.test(n),
    hint: "There's a factory function for it since C++14.",
    explanation: "std::make_unique<Elf>(). No naked new, no leaks, and the Elf is deleted when the pointer goes away.",
  },
  {
    id: 10,
    title: "Reserved Seats",
    decoration: "bow",
    kind: "choice",
    question: "What does this print?",
    code: `std::vector<int> presents;
presents.reserve(24);
std::cout << presents.size();`,
    choices: ["0", "24", "1", "Undefined behaviour"],
    correct: 0,
    hint: "reserve and resize are not the same thing.",
    explanation:
      "reserve only allocates capacity (capacity() is now at least 24). size() is still 0, and presents[0] would be undefined behaviour.",
  },
  {
    id: 11,
    title: "Parentheses or Braces",
    decoration: "bauble-red",
    kind: "input",
    question: "What does this print?",
    code: `std::vector<int> a(3, 24);
std::vector<int> b{3, 24};
std::cout << a.size() << b.size();`,
    placeholder: "output",
    solution: "32",
    accepts: oneOf("32"),
    hint: "Braces prefer the initializer_list constructor.",
    explanation: "a(3, 24) is three copies of 24, so size 3. b{3, 24} is a list of two elements: 3 and 24. Output: 32.",
  },
  {
    id: 12,
    title: "Const Correct Presents",
    decoration: "candy",
    kind: "choice",
    question: "Which line does NOT compile?",
    code: `int presents = 3, coal = 0;
const int* p = &presents;
int* const q = &presents;`,
    choices: ["*q = 4;", "p = &coal;", "*p = 4;", "int x = *p;"],
    correct: 2,
    hint: "Read the declarations right to left.",
    explanation:
      "const int* p is a pointer to const int: you can re-point it but not write through it. int* const q is a const pointer: you can write through it but not re-point it.",
  },
  {
    id: 13,
    title: "Auto-Wrapped",
    decoration: "cookie",
    kind: "choice",
    question: "What is the type of days?",
    code: `auto days = {1, 2, 3};`,
    choices: ["int[3]", "std::vector<int>", "std::initializer_list<int>", "std::array<int, 3>"],
    correct: 2,
    hint: "auto with = and braces has a special rule.",
    explanation:
      "auto x = { ... } deduces std::initializer_list<int>. auto x{1} (direct-init, single element) gives int since C++17.",
  },
  {
    id: 14,
    title: "Santa Plus Two",
    decoration: "bell",
    kind: "input",
    question: "What does this print?",
    code: `std::cout << "Santa" + 2;`,
    placeholder: "output",
    solution: "nta",
    accepts: (n) => n === "nta" || n === '"nta"',
    hint: '"Santa" is not a std::string. It is a const char array that decays to a pointer.',
    explanation:
      'The literal decays to const char*, and + 2 skips two chars: "nta". Want concatenation? Use std::string("Santa") + "2" or "Santa"s.',
  },
  {
    id: 15,
    title: "RAII Elves",
    decoration: "bauble-gold",
    kind: "input",
    question: "What does this print?",
    code: `struct Elf { char n; ~Elf() { std::cout << n; } };
int main() {
    Elf a{'A'};
    Elf b{'B'};
    Elf c{'C'};
}`,
    placeholder: "output",
    solution: "CBA",
    accepts: (n) => n === "CBA" || n === '"CBA"',
    hint: "Local objects are destroyed when the scope ends, but in which order?",
    explanation: "Destructors run in reverse order of construction: C, B, A. That's what makes RAII cleanup safe.",
  },
  {
    id: 16,
    title: "A Lump of Coal",
    decoration: "coffee",
    kind: "choice",
    question: "What does this print?",
    code: `struct Coal {};
std::cout << sizeof(Coal);`,
    choices: ["0", "1", "8", "Compilation error"],
    correct: 1,
    hint: "Two different objects must have different addresses.",
    explanation:
      "An empty class still has size 1 so every object gets a unique address. As a base class it can shrink to 0 (empty base optimization).",
  },
  {
    id: 17,
    title: "Which Present Opens?",
    decoration: "sock",
    kind: "choice",
    question: "What does this print?",
    code: `struct Gift { void open() { std::cout << "socks"; } };
struct PS5 : Gift { void open() { std::cout << "PS5"; } };
Gift* g = new PS5;
g->open();`,
    choices: ["PS5", "socks", "socksPS5", "Compilation error"],
    correct: 1,
    hint: "Without one particular keyword, the static type decides.",
    explanation:
      "open() isn't virtual, so the call is resolved by the static type Gift*: socks. Mark it virtual (and override in PS5) to get the PS5.",
  },
  {
    id: 18,
    title: "Checking on the Grinch",
    decoration: "bauble-blue",
    kind: "choice",
    question: "What does this print?",
    code: `std::map<std::string, int> gifts;
if (gifts["Grinch"] == 0) { /* no gifts for him */ }
std::cout << gifts.size();`,
    choices: ["0", "1", "It throws std::out_of_range", "Undefined behaviour"],
    correct: 1,
    hint: "operator[] on a map has a side effect when the key is missing.",
    explanation:
      "map::operator[] inserts a value-initialized entry when the key is missing, so the Grinch now has a 0. Use find, contains or at() to look without touching.",
  },
  {
    id: 19,
    title: "Is Rudolph on the List?",
    decoration: "bow",
    kind: "input",
    question: 'Write a condition that is true when the std::map gifts has the key "Rudolph", without inserting anything (C++20 welcome).',
    placeholder: "gifts.…",
    solution: 'gifts.contains("Rudolph")',
    accepts: (n) =>
      /^gifts\.contains\("Rudolph"\)$/.test(n) ||
      /^gifts\.count\("Rudolph"\)(>0|!=0|==1|>=1)?$/.test(n) ||
      /^gifts\.find\("Rudolph"\)!=gifts\.(c?end)\(\)$/.test(n),
    hint: "C++20 finally added the method everybody had been writing by hand.",
    explanation:
      'gifts.contains("Rudolph") since C++20. Before that: gifts.count("Rudolph") or gifts.find("Rudolph") != gifts.end().',
  },
  {
    id: 20,
    title: "Narrow Chimney",
    decoration: "bauble-silver",
    kind: "choice",
    question: "What happens?",
    code: `int cookies{2.5};`,
    choices: ["cookies is 2", "cookies is 3", "Compilation error", "Undefined behaviour"],
    correct: 2,
    hint: "Brace initialization is stricter than = or ().",
    explanation:
      "Braces forbid narrowing conversions, so double → int is an error. int cookies = 2.5; would quietly truncate to 2.",
  },
  {
    id: 21,
    title: "True Elf",
    decoration: "candy",
    kind: "choice",
    question: "What does this print?",
    code: `std::string elf = "elf";
std::cout << (elf == "elf");`,
    choices: ["true", "1", "0", "Compilation error"],
    correct: 1,
    hint: "std::string compares contents. But how does cout print a bool?",
    explanation: "The comparison is true, but cout prints bools as 1 and 0 unless you add std::boolalpha.",
  },
  {
    id: 22,
    title: "Double the Joy",
    decoration: "bauble-red",
    kind: "input",
    question: "Write a lambda that takes an int n and returns it doubled.",
    placeholder: "[](…) { … }",
    solution: "[](int n) { return n * 2; }",
    accepts: (n) =>
      /^\[[=&]?\]\(((const )?(int|auto)&{0,2}) ?n\)(->int)?\{return (n\*2|2\*n|n\+n);?\}$/.test(n),
    hint: "Capture list, parameters, body.",
    explanation: "[](int n) { return n * 2; } The return type is deduced. In C++14 and later, (auto n) makes it generic.",
  },
  {
    id: 23,
    title: "The Odd One on the Tree",
    decoration: "cookie",
    kind: "choice",
    question: "What does flags[0] return here?",
    code: `std::vector<bool> flags{true, false};
auto f = flags[0];`,
    choices: ["bool&", "bool", "const bool&", "A proxy object, std::vector<bool>::reference"],
    correct: 3,
    hint: "vector<bool> packs its values into bits. You can't have a reference to a bit.",
    explanation:
      "std::vector<bool> is a space-optimized specialization, so operator[] returns a proxy. That's why auto& f = flags[0]; doesn't compile.",
  },
  {
    id: 24,
    title: "Light the Star",
    decoration: "star",
    kind: "input",
    question: 'The grand finale. Write one C++ statement that prints "Merry Christmas" to the console.',
    placeholder: "std::cout << …",
    solution: 'std::cout << "Merry Christmas" << std::endl;',
    accepts: (n) => STAR.test(n),
    hint: "Shift it into the standard output stream.",
    explanation: 'std::cout << "Merry Christmas" << std::endl; (or std::println in C++23). The star is lit! ⭐',
  },
];

const dim = (s: string) => `<span class="info">${s}</span>`;
const ok = (s: string) => `<span class="ok">${s}</span>`;

export const cpp: Pack = {
  id: "cpp",
  label: "➕ C++",
  title: "Templated Christmas Tree · 24 C++ puzzles",
  headline: `<span class="brand">template</span><span class="paren">&lt;</span><span class="brand">typename</span> Joy<span class="paren">&gt;</span> <span class="brand">auto</span> christmas<span class="paren">()</span>`,
  treeName: "the template tree",
  keywords:
    "alignas|alignof|auto|bool|break|case|catch|char|class|concept|const|consteval|constexpr|const_cast|continue|co_await|co_return|co_yield|decltype|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|false|final|float|for|friend|goto|if|inline|int|long|mutable|namespace|new|noexcept|nullptr|operator|override|private|protected|public|reinterpret_cast|requires|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|throw|true|try|typedef|typename|union|unsigned|using|virtual|void|volatile|while",
  wrong: [
    "error: no matching function for call to 'correct(answer)'\nnote: candidate template ignored: 47 pages of reasons follow",
    "terminate called after throwing an instance of 'std::wrong_answer'",
    "Segmentation fault. Someone used a moved-from answer.",
    "error: use of deleted function 'Answer::Answer(const Answer&)'",
    "That answer invoked undefined behaviour. The compiler deleted it.",
    "error: 'answer' was not declared in this scope. Did you mean 'std::answer'?",
    "pure virtual method called\nterminate called without an active exception",
    "Bjarne is disappointed.",
    "error: expected unqualified-id before 'wrong'",
    "Your answer dangles like a reference to a temporary.",
  ],
  right: [
    "Zero-overhead correctness!",
    "Resource acquired, decoration initialized. RAII!",
    "Compiled. With templates. On the first try.",
    "constexpr correct: proven at compile time.",
    "Bjarne approves.",
    "No undefined behaviour detected. Probably.",
    "std::move(decoration) to the tree. Done.",
    "AddressSanitizer: no issues found.",
  ],
  finaleTitle: "🎄 [100%] Built target christmas-tree",
  lockedStar: "error: static assertion failed: the star requires all 23 decorations to be constructed first",
  finale: ({ wrong, assists, time, year }) =>
    [
      `$ cmake --build build --target christmas-tree`,
      `[ 33%] Building CXX object CMakeFiles/tree.dir/ornaments.cpp.o`,
      `[ 66%] Building CXX object CMakeFiles/tree.dir/lights.cpp.o`,
      `[100%] Linking CXX executable christmas-tree`,
      `[100%] ${ok("Built target christmas-tree")}`,
      `$ ctest --test-dir build`,
      `decorations ... ${ok("Passed")} (23/23)`,
      `lights ........ ${ok("Passed")} (100%)`,
      `star .......... ${ok("Passed")} (shining)`,
      "",
      `${ok("100% tests passed")}, 0 tests failed out of 24`,
      `Total Test time (real) = ${time}`,
      `${wrong} template error${wrong === 1 ? "" : "s"} survived along the way${wrong === 0 ? " (suspiciously perfect 🤨)" : ""}; ${assists} elf assists`,
      dim(`-- C++ standard: ${year >= 2026 ? "C++26" : "C++23"} (festive extensions enabled)`),
      "",
      "Merry Christmas and a UB-free New Year! 🎅",
    ].join("\n"),
  shareLine: "➕ I lit up the Templated Christmas tree!",
  puzzles,
};
