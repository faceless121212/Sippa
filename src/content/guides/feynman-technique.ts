import type { Guide } from "./types";

export const feynmanTechnique: Guide = {
  slug: "feynman-technique",
  kind: "howto",
  title: "The Feynman Technique: How to Learn Anything by Explaining It",
  seoTitle: "Feynman Technique: 4 Steps to Learn Anything Faster",
  description:
    "The Feynman technique in four steps: explain it simply, find the gaps, go back to the source, simplify. With examples and AI prompts for STEM.",
  keyword: "feynman technique",
  keywords: [
    "feynman technique",
    "feynman learning technique",
    "feynman method",
    "feynman technique steps",
    "feynman technique example",
    "how to use the feynman technique",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "If you can't explain it simply, you probably don't understand it yet. The Feynman technique turns that idea into a four-step routine that exposes exactly what you don't know.",
  body: String.raw`
## What is the Feynman technique?

The Feynman technique is a study method where you learn a topic by explaining it in plain words, as if to someone with no background, and use the places where you get stuck to find the gaps in your understanding. You then go back to the source, fill the gaps, and simplify your explanation again.

It is named after Richard Feynman, the Nobel Prize-winning physicist famous for his clear lectures and his habit of rebuilding ideas from first principles. One caveat: Feynman never published a four-step "Feynman technique". The name and the neat list of steps are a popular summary, assembled later by writers and teachers from accounts of how he studied and taught. The method is sound either way, and it fits well with what learning research says about active recall and self-explanation.

## The four steps

1. **Pick a concept and write its name at the top of a blank page.** Make it specific: "the chain rule" beats "calculus".
2. **Explain it in simple language, as if teaching a 12-year-old.** No jargon you can't define. Use an example, a picture or an analogy. Write it out or say it out loud.
3. **Find the gaps and go back to the source.** Wherever you hesitated, waved your hands, or reached for a technical word to cover a hole, you have found something you don't really understand. Reread the textbook or notes for exactly that part, then try the explanation again.
4. **Simplify and use analogies.** Cut the explanation down until it is short and clear. If it is still long or tangled, repeat step 3.

The key is step 3. Reading notes feels like understanding because the words look familiar. Explaining from a blank page removes that illusion and shows you precisely where to spend your time.

## A worked example: explaining momentum

Say you are studying physics and pick momentum.

**First attempt:** "Momentum is mass times velocity, \(p = mv\), and it is conserved in collisions."

That sounds right, but try to explain it to a child and questions appear. Why multiply mass by velocity? Conserved always, or only sometimes? What does "conserved" mean here?

**Back to the source:** you reread and find that momentum is conserved when no net external force acts on the system, that it is a vector (direction matters), and that force is the rate of change of momentum.

**Simplified version:** "Momentum is how hard something is to stop. A slow lorry and a fast tennis ball can both be hard to stop: one has a lot of mass, the other a lot of speed. When things collide and nothing outside pushes on them, the total amount of 'hard to stop', counting direction, stays the same before and after."

Now you can also handle the problem types: a 2 kg ball at 3 m/s has \(p = 2 \times 3 = 6\) kg·m/s. Our guide to [momentum](/guides/what-is-momentum) goes further.

## Why it works

- **Active recall.** Producing an explanation from memory strengthens it far more than rereading. This is one of the most reliable findings in learning science.
- **Self-explanation.** Students who explain worked examples to themselves solve new problems better than those who just read them.
- **Honest feedback.** A blank page gives you a clear signal about what you know, instead of the comfortable feeling of familiarity.
- **Connections.** Analogies force you to link a new idea to things you already understand, which makes it easier to remember and apply.

## Using the Feynman technique for maths and science

STEM subjects need one adjustment: an explanation in words is not enough. You also have to be able to *do* the problems. Add a fifth step for maths, physics and chemistry:

5. **Solve a problem you haven't seen, without notes.** If you can explain the idea but can't use it, you have found another gap.

Some good targets:

- Why the [derivative](/guides/what-is-a-derivative) of \(x^2\) is \(2x\), not just that it is.
- What a [limiting reactant](/guides/limiting-reactant) is, using a sandwich analogy, then a real stoichiometry problem.
- Why [recursion](/guides/what-is-recursion) needs a base case, explained with Russian dolls, then a short function.

## Using an AI tutor as your "12-year-old"

The hardest part of the technique is getting honest feedback: you don't always know what you have glossed over. An AI tutor is a useful listener because it can play the curious beginner and ask the follow-up questions you were avoiding.

> "I'm going to explain [topic] in simple words. Act as a curious 12-year-old. After my explanation, ask me the three questions that expose the biggest gaps. Don't give me the answers."

> "Here is my explanation of [topic]. Mark every sentence that is wrong, vague or uses jargon I haven't defined. Then give me one new problem to test whether I can apply it."

> "Quiz me on [topic] tomorrow-style: five short questions, increasing in difficulty, one at a time."

On Sippa you can do this with AI portrayals of scientists; explaining the laws of motion to an AI Newton is a memorable way to practise. Browse the [Physics tutors](/app/explore?tag=Physics) or [Math tutors](/app/explore?tag=Mathematics).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

## Common mistakes

- **Choosing topics that are too big.** "Thermodynamics" is a course; "why heat flows from hot to cold" is a Feynman-sized concept.
- **Explaining with the textbook in front of you.** That's copying, not recall. Close the book first.
- **Skipping the simplification step.** The goal is a short, clear explanation, not a long one.
- **Stopping at words.** In STEM, finish with a problem you solve unaided.
- **Doing it once.** Come back a few days later and explain it again. Spaced repetition makes it stick.

For more study methods, see [how to learn with AI](/guides/ai-for-learning) and [how to get better at math](/guides/how-to-get-better-at-math).
`,
  methodology:
    "Written from accounts of Richard Feynman's teaching and from summaries of learning research on retrieval practice and self-explanation (e.g. retrievalpractice.org and Dunlosky et al.'s review of study techniques). The physics example was checked against OpenStax University Physics.",
  faq: [
    {
      q: "What are the 4 steps of the Feynman technique?",
      a: "Pick a concept; explain it in simple words as if to a child; find the gaps in your explanation and go back to the source to fill them; then simplify and use analogies. Repeat until the explanation is short and clear.",
    },
    {
      q: "Did Richard Feynman invent the Feynman technique?",
      a: "Not as a named method. Feynman was known for explaining ideas simply and rebuilding them from first principles, but the four-step 'Feynman technique' is a later popular summary of his approach, not something he published.",
    },
    {
      q: "Does the Feynman technique actually work?",
      a: "Yes, for understanding. It combines active recall and self-explanation, two of the best-supported study strategies. For maths and science, add practice problems so you can apply the idea as well as explain it.",
    },
    {
      q: "Can you use the Feynman technique for math?",
      a: "Yes. Explain why a method works, not just the steps, then solve a new problem without notes. If you can explain it but can't use it, keep practising.",
    },
    {
      q: "How long does the Feynman technique take?",
      a: "Around 15 to 30 minutes for one well-chosen concept. Repeating the explanation a few days later makes it stick much better than one long session.",
    },
    {
      q: "Can ChatGPT or an AI tutor help with the Feynman technique?",
      a: "Yes. Ask the AI to act as a curious beginner, ask follow-up questions and point out vague or wrong parts of your explanation, without giving you the answers.",
    },
  ],
  sources: [
    { label: "Richard Feynman (Britannica)", url: "https://www.britannica.com/biography/Richard-Feynman" },
    { label: "Retrieval practice research", url: "https://www.retrievalpractice.org" },
    {
      label: "OpenStax University Physics",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
  ],
  related: ["ai-for-learning", "how-to-get-smarter", "how-to-get-better-at-math"],
};
