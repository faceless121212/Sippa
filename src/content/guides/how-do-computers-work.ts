import type { Guide } from "./types";

export const howDoComputersWork: Guide = {
  slug: "how-do-computers-work",
  kind: "explainer",
  title: "How Do Computers Work? From Transistors to Apps, Explained Simply",
  seoTitle: "How Do Computers Work? A Simple Step-by-Step Explanation",
  description:
    "How do computers work? Bits, transistors, logic gates, the CPU's fetch-decode-execute cycle, memory and storage, explained simply with examples.",
  keyword: "how do computers work",
  keywords: [
    "how do computers work",
    "how does a computer work",
    "how does a cpu work",
    "fetch decode execute cycle",
    "computer basics",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A computer is billions of tiny switches flipping billions of times a second. Here's how that adds up to video calls and video games, one layer at a time.",
  body: String.raw`
## How does a computer work, in one sentence?

**A computer works by storing information as binary 0s and 1s, and using billions of tiny electronic switches to process it: a processor fetches instructions from memory, decodes them and executes them, one after another, billions of times a second.** Everything else, from apps to the internet, is built in layers on top of that loop.

## The four jobs of any computer

Every computer, from a calculator to a data centre, does four things:

1. **Input:** takes in data (keyboard, touchscreen, microphone, network).
2. **Processing:** transforms it (the processor, or CPU).
3. **Storage:** keeps data and programs (memory and drives).
4. **Output:** shows or sends results (screen, speakers, network).

A useful analogy is a kitchen. The recipe book is storage, the counter is memory (RAM), the chef is the processor, and ingredients and dishes are input and output.

## Layer 1: bits and transistors

Computers represent everything with **bits**: 0 or 1. Numbers, letters, pixels and sounds are all patterns of bits. (See [binary code explained](/guides/binary-explained).)

Physically, a bit is a voltage that's high or low, controlled by a **transistor**: a microscopic switch with no moving parts. A modern processor chip contains billions of transistors, each far thinner than a human hair.

## Layer 2: logic gates

Wire a few transistors together and you get a **logic gate**: a circuit that computes AND, OR or NOT on its inputs, exactly as in [Boolean algebra](/guides/boolean-algebra).

### Worked example: a circuit that adds

A **half adder** adds two single bits, \(A\) and \(B\), using two gates:

- Sum \(= A \text{ XOR } B\)
- Carry \(= A \text{ AND } B\)

| A | B | Carry | Sum | Meaning |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 + 0 = 0 |
| 0 | 1 | 0 | 1 | 0 + 1 = 1 |
| 1 | 0 | 0 | 1 | 1 + 0 = 1 |
| 1 | 1 | 1 | 0 | 1 + 1 = 10 in binary (two) |

Chain these (as "full adders" that also accept a carry in) and you can add 64-bit numbers in a single step. Every calculation a computer does is built from circuits like this.

## Layer 3: the processor (CPU)

The **central processing unit** contains:

- an **arithmetic logic unit** (ALU) that adds, compares and does logic,
- **registers**, a few extremely fast storage slots,
- a **control unit** that directs everything,
- and a **clock** that ticks to keep it in step.

The CPU runs one loop, over and over, called the **fetch–decode–execute cycle**:

1. **Fetch** the next instruction from memory (its address is held in the *program counter*).
2. **Decode** it: work out what it means, such as "add register 1 to register 2".
3. **Execute** it: the ALU does the work and stores the result.
4. Move the program counter on, and repeat.

A processor running at 3 GHz ticks 3 billion times per second. Modern chips have several cores, each running its own loop, and many tricks (pipelining, caches, predicting branches) to finish more than one instruction per tick.

## Layer 4: memory and storage

- **RAM** (random-access memory) holds the programs and data in use right now. It's fast, but it forgets everything when the power goes off.
- **Storage** (an SSD or hard drive) keeps files permanently, but is much slower than RAM.
- **Cache** is a small, very fast memory inside the CPU that keeps recently used data close at hand.

When you open an app, it's copied from storage into RAM so the CPU can fetch its instructions quickly.

This design, with programs and data stored together in the same memory, is called the **von Neumann architecture**, after a 1945 report by John von Neumann. Alan Turing's "universal machine" of 1936 had anticipated the stored-program idea in theory (see [what is a Turing machine](/guides/what-is-a-turing-machine)).

## Layer 5: software

CPUs only understand **machine code**: binary instructions specific to their design. Humans write in programming languages like Python, which are translated into machine code by compilers or interpreters.

The **operating system** (Windows, macOS, Linux, Android, iOS) sits between apps and hardware. It decides which program runs on which core, hands out memory, and talks to devices through drivers. Apps ask the operating system for what they need instead of controlling hardware directly.

## Putting it together: pressing a key

When you press "A" on a keyboard:

1. The keyboard sends a code to the computer.
2. The operating system receives it and passes it to the active app.
3. The app's instructions, running on the CPU, decide to add the letter to your document in RAM.
4. Graphics hardware turns the updated text into pixels, and the screen redraws, all in a few milliseconds.

## Common misconceptions

- **"More GHz is always faster."** Cores, cache and design matter as much as clock speed.
- **"RAM and storage are the same."** RAM is short-term working space; storage is long-term.
- **"Computers think."** They follow instructions exactly. Even AI models are vast amounts of arithmetic running on the same loop.

## A short history

**Charles Babbage** designed the Analytical Engine in the 1830s, a mechanical general-purpose computer with a "mill" (processor) and "store" (memory) that was never completed. **Ada Lovelace** published notes on it in 1843, including what's often called the first program. **Joseph Marie Jacquard**'s punched-card loom (1804) inspired Babbage's input method, and **Herman Hollerith**'s punched-card tabulators processed the 1890 US census. Electronic computers arrived in the 1940s, and transistors replaced vacuum tubes from the late 1950s.

Sippa has AI portrayals of Babbage, Lovelace, Jacquard, Hollerith and Turing among its [Computer Science tutors](/app/explore?tag=Computer%20Science). Curious about the field as a whole? Read [what is computer science](/guides/what-is-computer-science).

## Practise it with an AI tutor

> "Walk me through the fetch-decode-execute cycle for a tiny program that adds two numbers. Ask me to predict each step."
>
> "Explain the difference between RAM, cache and storage with an analogy, then quiz me."
>
> "Help me draw a full adder from logic gates, one gate at a time."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard computer-architecture teaching material (fetch-decode-execute, von Neumann architecture); the half-adder truth table was checked in Python.",
  faq: [
    {
      q: "How does a computer work in simple terms?",
      a: "It stores everything as 0s and 1s and uses billions of tiny switches to process them, following instructions one after another very quickly.",
    },
    {
      q: "What does a CPU actually do?",
      a: "It repeatedly fetches an instruction from memory, decodes it, and executes it: arithmetic, comparisons, or moving data.",
    },
    {
      q: "What is the difference between RAM and storage?",
      a: "RAM is fast, temporary working memory that clears when the power is off; storage (SSD or hard drive) keeps files permanently but is slower.",
    },
    {
      q: "How do computers understand binary?",
      a: "They don't 'understand' it. Transistors are either on or off, and circuits built from them are designed so those states represent numbers and instructions.",
    },
    {
      q: "What is the fetch-decode-execute cycle?",
      a: "The loop a processor runs: get the next instruction, work out what it means, carry it out, then move to the next.",
    },
    {
      q: "Who invented the computer?",
      a: "There's no single inventor. Charles Babbage designed the first general-purpose mechanical computer in the 1830s; electronic computers were built by several teams in the 1940s.",
    },
  ],
  sources: [
    {
      label: "Computers and the Internet (Khan Academy)",
      url: "https://www.khanacademy.org/computing/computers-and-internet",
    },
    { label: "Computer (Britannica)", url: "https://www.britannica.com/technology/computer" },
    {
      label: "Von Neumann architecture (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Von_Neumann_architecture",
    },
  ],
  related: ["binary-explained", "boolean-algebra", "what-is-a-turing-machine"],
};
