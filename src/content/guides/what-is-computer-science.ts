import type { Guide } from "./types";

export const whatIsComputerScience: Guide = {
  slug: "what-is-computer-science",
  kind: "explainer",
  title: "What Is Computer Science? A Clear Guide to the Field, Topics and Careers",
  seoTitle: "What Is Computer Science? Topics, Skills and Careers",
  description:
    "What is computer science? A plain-English guide to what CS studies, its main areas, how it differs from coding and IT, and how to start learning it.",
  keyword: "what is computer science",
  keywords: [
    "what is computer science",
    "computer science definition",
    "computer science vs programming",
    "what do computer scientists do",
    "computer science topics",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Computer science isn't really about computers, and it's much more than coding. It's the study of problem-solving with information, and it shapes almost everything you use.",
  body: String.raw`
## What is computer science?

**Computer science is the study of computation: how information can be represented and processed, which problems can be solved step by step, and how to design efficient algorithms, software and systems that solve them.** It combines mathematics, engineering and a great deal of practical problem-solving.

A saying often attributed to the computer scientist Edsger Dijkstra puts it well: computer science is no more about computers than astronomy is about telescopes. Computers are the tool; computation is the subject.

## An everyday way to see it

Imagine looking up a word in a paper dictionary. You don't start at page one; you open somewhere in the middle, see whether your word comes before or after, and repeat with the right half. That's an [algorithm](/guides/what-is-an-algorithm) called binary search, and noticing *why* it's fast is computer science.

Computer scientists ask questions like these:

- What's the best step-by-step method for this problem?
- How much time and memory will it need as the problem grows?
- Can this problem be solved by a computer at all?
- How do we build systems that are correct, secure and usable?

## Worked example: why algorithms matter

Suppose you need to find one name in a sorted list of 1,000,000 names.

- **Linear search** checks names one by one. In the worst case that's **1,000,000 comparisons**.
- **Binary search** halves the list each time. The number of halvings needed is about \(\log_2 1{,}000{,}000 \approx 19.9\), so at most **20 comparisons**.

Same computer, same data: one method is 50,000 times faster in the worst case. Describing that kind of difference precisely is the job of [Big O notation](/guides/big-o-notation): linear search is \(O(n)\), binary search is \(O(\log n)\).

## The main areas of computer science

- **Algorithms and data structures:** methods for solving problems efficiently, and ways to organise data (lists, trees, hash tables, graphs).
- **Theory of computation:** what can be computed at all, using models like the [Turing machine](/guides/what-is-a-turing-machine), and which problems are inherently hard.
- **Programming languages:** how languages are designed and how code is translated into machine instructions.
- **Computer architecture and systems:** processors, memory, operating systems and networks. See [how computers work](/guides/how-do-computers-work).
- **Artificial intelligence and machine learning:** systems that learn patterns from data, understand language or make decisions.
- **Databases and data science:** storing, querying and analysing large amounts of data.
- **Security and cryptography:** protecting information and systems from attack.
- **Human–computer interaction:** designing technology that people can actually use.
- **Software engineering:** building large, reliable programs in teams.
- **Graphics, robotics, computational biology** and many more applied fields.

## Computer science vs coding vs IT

These are related but different:

| | Focus | Example question |
|---|---|---|
| **Computer science** | Theory and design of computation | "What's the fastest possible way to sort a list?" |
| **Programming / software development** | Writing and maintaining code | "How do I build this feature in Python?" |
| **Information technology (IT)** | Running and supporting systems | "Why can't this laptop connect to the network?" |

Programming is the main *tool* of computer science, the way lab work is for chemistry. You can learn to code without studying CS theory, and many great developers do; CS gives you the deeper understanding behind it.

## What math does computer science need?

Less calculus than many people fear, and more **discrete mathematics**: logic, sets, counting, graphs and proof. [Boolean algebra](/guides/boolean-algebra) and [binary](/guides/binary-explained) are early essentials. Machine learning and graphics lean on linear algebra, statistics and probability. Most degree programmes include calculus too.

## Common misconceptions

- **"It's just programming."** Coding is central, but CS also covers theory, design and analysis.
- **"You need to be a maths genius."** You need comfort with logical, step-by-step thinking, which is a skill that grows with practice.
- **"It's all solitary screen time."** Most real software is built by teams, and many CS problems are about people.
- **"AI will make it pointless."** AI tools write code, but someone still has to understand problems, judge solutions and design systems.

## A short history

The ideas came before the machines. **George Boole** created an algebra of logic in the 1840s and 1850s. **Charles Babbage** designed his Analytical Engine in the 1830s, and **Ada Lovelace** wrote about it in 1843, recognising that it could manipulate symbols beyond numbers. **Herman Hollerith**'s punched-card machines processed the 1890 US census. In 1936 **Alan Turing** defined computation mathematically. Universities began founding computer science departments in the 1960s; Purdue's, from 1962, is often cited as the first in the US.

You can meet AI portrayals of Boole, Babbage, Lovelace, Hollerith and Turing among Sippa's [Computer Science tutors](/app/explore?tag=Computer%20Science).

## How to start learning computer science

1. **Learn to program** in a beginner-friendly language. Python is the usual choice: see [how to learn programming](/guides/how-to-learn-programming).
2. **Study algorithms and data structures** once you can write small programs.
3. **Pick up discrete maths** alongside, a little at a time.
4. **Build projects** that interest you, then read about the theory behind what you built.

## Practise it with an AI tutor

> "I'm new to computer science. Give me a one-week plan that mixes a little Python with one CS idea per day, and quiz me at the end of each day."
>
> "Explain binary search to me with a real-world example, then ask me to trace it on a list of 16 numbers."
>
> "What's the difference between an algorithm and a program? Test my understanding with three examples."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the ACM curriculum guidelines and standard introductory texts; the search-comparison figures were checked in Python.",
  faq: [
    {
      q: "What is computer science in simple terms?",
      a: "The study of how to solve problems with step-by-step methods (algorithms) and how computers store and process information.",
    },
    {
      q: "Is computer science just coding?",
      a: "No. Coding is a key tool, but computer science also studies algorithms, theory, systems, AI, security and how people use technology.",
    },
    {
      q: "Is computer science hard?",
      a: "It's challenging, mainly because it needs precise, logical thinking and steady practice. Most people find it gets easier with regular coding.",
    },
    {
      q: "What jobs can you get with computer science?",
      a: "Software developer, data scientist, security analyst, machine-learning engineer, systems engineer and researcher are common paths.",
    },
    {
      q: "Do you need math for computer science?",
      a: "Yes, mostly discrete maths (logic, sets, graphs, counting). Some areas, like machine learning, also need linear algebra and statistics.",
    },
    {
      q: "What is the difference between computer science and IT?",
      a: "Computer science studies how computation works and designs new software; IT focuses on running and supporting existing systems.",
    },
  ],
  sources: [
    { label: "Computer science (Britannica)", url: "https://www.britannica.com/science/computer-science" },
    {
      label: "ACM Curricula Recommendations",
      url: "https://www.acm.org/education/curricula-recommendations",
    },
    {
      label: "Computer science (Khan Academy)",
      url: "https://www.khanacademy.org/computing/computer-science",
    },
  ],
  related: ["what-is-an-algorithm", "how-to-learn-programming", "how-do-computers-work"],
};
