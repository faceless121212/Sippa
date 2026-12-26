import type { Guide } from "./types";

export const whatIsATuringMachine: Guide = {
  slug: "what-is-a-turing-machine",
  kind: "explainer",
  title: "What Is a Turing Machine? A Simple Explanation With an Example",
  seoTitle: "What Is a Turing Machine? Simple Explanation + Example",
  description:
    "What is a Turing machine? The tape, head and rules explained simply, a worked example that adds 1 in binary, the halting problem and why it matters.",
  keyword: "what is a turing machine",
  keywords: [
    "what is a turing machine",
    "turing machine explained",
    "turing machine example",
    "universal turing machine",
    "halting problem",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Before a single electronic computer existed, a 24-year-old mathematician imagined a machine made of a tape, a pencil and a rulebook, and used it to define what computing is.",
  body: String.raw`
## What is a Turing machine?

**A Turing machine is an imaginary computer, described by Alan Turing in 1936, that reads and writes symbols on an endless tape according to a fixed table of rules.** Despite its simplicity, it can carry out any calculation that any computer can, given enough time and tape.

It isn't a real device you'd build. It's a mathematical model, used to define precisely what "computable" means and to prove what computers can never do.

## The intuition: a clerk with a rulebook

Turing pictured a human "computer", in the 1930s sense of a person who calculates, working with pencil and paper. Strip away everything unnecessary and what's left is:

- a strip of paper divided into squares,
- the ability to look at one square at a time,
- a limited set of mental "states" ("I'm carrying a 1", "I'm looking for the end"),
- and a rulebook saying what to do next.

That's a Turing machine.

## The parts

1. **Tape:** infinitely long, divided into cells. Each cell holds one symbol from a finite alphabet, such as 0, 1, or blank.
2. **Head:** sits over one cell. It can read the symbol, write a new one, and move one cell left or right.
3. **State register:** stores the machine's current state, from a finite list that includes a start state and one or more halt states.
4. **Transition table:** the program. Each rule says: *if you're in state \(q\) and reading symbol \(a\), write symbol \(b\), move left or right, and switch to state \(q'\).*

Formally, the rules form a transition function

\[ \delta : Q \times \Gamma \to Q \times \Gamma \times \{L, R\}, \]

where \(Q\) is the set of states and \(\Gamma\) the tape alphabet. The machine repeats one step at a time until it reaches a halt state, or runs forever.

## Worked example: adding 1 to a binary number

Let's build a machine that adds 1 to a [binary number](/guides/binary-explained). The tape starts as 1011 (eleven), with the head on the rightmost digit, in state **carry**.

The rules:

| State | Read | Write | Move | Next state |
|---|---|---|---|---|
| carry | 1 | 0 | Left | carry |
| carry | 0 | 1 | (stay) | halt |
| carry | blank | 1 | (stay) | halt |

It's exactly how you add 1 by hand: turn trailing 1s into 0s, and the first 0 (or blank) into a 1.

Run it on 1011:

1. Reading the last **1**: write 0, move left. Tape: 1010
2. Reading **1**: write 0, move left. Tape: 1000
3. Reading **0**: write 1, halt. Tape: **1100**

Binary 1100 is \(8 + 4 = 12\), and \(11 + 1 = 12\). ✓

Try 111 (seven): every 1 becomes 0, then the head reaches a blank and writes 1, giving 1000, which is eight. ✓

## The universal Turing machine

Turing's biggest idea was that a machine's rule table can itself be written on the tape as symbols. He then described a **universal Turing machine**: one machine that reads another machine's description from the tape and simulates it.

That's the idea of the stored-program computer, decades early. Your laptop is a universal machine: the same hardware runs a browser, a game or a spreadsheet, depending on the program in memory. See [how computers work](/guides/how-do-computers-work).

## The halting problem

Can you write a program that looks at any program and its input and decides whether it will eventually stop? Turing proved in 1936 that **no such program can exist**.

The proof sketch: suppose a halting-decider H existed. Build a program D that asks H about D itself, then does the opposite: loops forever if H says "halts", and halts if H says "loops". Either answer from H is wrong, so H can't exist.

This was the first great proof of a limit on computation, and it answered the *Entscheidungsproblem* ("decision problem") posed by David Hilbert: there's no general mechanical procedure for deciding every mathematical statement.

## The Church–Turing thesis

Around the same time, Alonzo Church reached the same conclusion with a different system, the lambda calculus. The two models turned out to compute exactly the same functions. The **Church–Turing thesis** says that anything that can be computed by a step-by-step procedure (an [algorithm](/guides/what-is-an-algorithm)) can be computed by a Turing machine. It's a thesis, not a theorem, because "step-by-step procedure" is informal, but no counterexample has ever been found.

A programming language that can simulate a Turing machine, given unlimited memory, is called **Turing complete**. Python, JavaScript and C all are, and so, surprisingly, are Excel formulas (since the LAMBDA function was added) and Conway's Game of Life.

## Common mistakes

- **Thinking it's a physical machine.** It's a thought experiment; real computers have finite memory.
- **Confusing it with the Turing test.** The [Turing test](/guides/turing-test) (1950) is about whether a machine can seem intelligent in conversation, a different idea from a different paper.
- **Thinking the halting problem is just hard.** It isn't merely difficult; it's proven impossible in general.
- **Assuming "Turing complete" means fast.** It's about what can be computed at all, not how efficiently.

## A short history

**Alan Turing** introduced the machine in "On Computable Numbers, with an Application to the Entscheidungsproblem", published in 1936–37 when he was in his mid-twenties. He went on to break German codes at Bletchley Park in the Second World War and to design early electronic computers.

You can ask an AI portrayal of Turing to explain his machine himself among Sippa's [Computer Science tutors](/app/explore?tag=Computer%20Science), where you'll also find Ada Lovelace and Charles Babbage.

## Practise it with an AI tutor

> "Help me design a Turing machine that flips every 0 to 1 and every 1 to 0. Let me write the rule table first, then trace it with me."
>
> "Explain the halting problem proof step by step, and stop after each step to check I'm following."
>
> "Give me a small Turing machine rule table and a starting tape, and ask me to predict the final tape."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from Turing's 1936 paper and standard theory-of-computation texts; the binary-increment machine was traced by hand and checked with a short Python simulation.",
  faq: [
    {
      q: "What is a Turing machine in simple terms?",
      a: "An imaginary machine that reads and writes symbols on an endless tape using a fixed rulebook. It models what any computer can compute.",
    },
    {
      q: "What is a Turing machine used for?",
      a: "Defining what computation is, proving which problems computers can or cannot solve, and measuring how hard problems are.",
    },
    {
      q: "Is a Turing machine a real computer?",
      a: "No. It's a mathematical model with an infinite tape. Real computers are equivalent to it apart from having finite memory.",
    },
    {
      q: "What is the halting problem?",
      a: "The question of whether a program will eventually stop on a given input. Turing proved that no general algorithm can answer it for every program.",
    },
    {
      q: "What does Turing complete mean?",
      a: "That a system can simulate any Turing machine, given unlimited memory and time. Most programming languages are Turing complete.",
    },
    {
      q: "What is the difference between a Turing machine and the Turing test?",
      a: "The Turing machine (1936) is a model of computation; the Turing test (1950) is a proposed test of whether a machine can imitate human conversation.",
    },
  ],
  sources: [
    {
      label: "Turing Machines (Stanford Encyclopedia of Philosophy)",
      url: "https://plato.stanford.edu/entries/turing-machine/",
    },
    { label: "Turing machine (Britannica)", url: "https://www.britannica.com/technology/Turing-machine" },
    { label: "Turing Machine (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/TuringMachine.html" },
  ],
  related: ["turing-test", "what-is-an-algorithm", "what-is-computer-science"],
};
