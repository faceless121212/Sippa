import type { Guide } from "./types";

export const whoInventedCalculus: Guide = {
  slug: "who-invented-calculus",
  kind: "explainer",
  title: "Who Invented Calculus? Newton vs Leibniz, and the People Before Them",
  seoTitle: "Who Invented Calculus? Newton vs Leibniz Explained",
  description:
    "Newton and Leibniz both invented calculus, independently, in the 1660s–1680s. Here's the timeline, the bitter priority dispute and who came before them.",
  keyword: "who invented calculus",
  keywords: [
    "who invented calculus",
    "newton vs leibniz",
    "newton leibniz calculus controversy",
    "who discovered calculus",
    "history of calculus",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The short answer is Isaac Newton and Gottfried Wilhelm Leibniz, working independently. The long answer involves Archimedes, Indian astronomers, a Royal Society report secretly written by Newton himself, and a feud that split European mathematics for a century.",
  body: String.raw`
## Who invented calculus?

**Calculus was invented independently by Isaac Newton in England and Gottfried Wilhelm Leibniz in Germany in the second half of the 17th century.** Newton developed his version first, in 1665–1666, but kept it largely private. Leibniz developed his in the 1670s and published first, in 1684. Historians today credit both men.

Neither started from nothing. They unified and generalised techniques that mathematicians had been developing for nearly 2,000 years.

## Before Newton and Leibniz

- **Archimedes (c. 287–212 BC)** found the area of a parabolic segment and the volume of a sphere by slicing shapes into thinner and thinner pieces, the "method of exhaustion". It's the ancestor of the integral.
- **The Kerala school (14th–16th centuries)**, starting with Madhava of Sangamagrama in southern India, found infinite series for sine, cosine and \(\pi\), results Europe would only rediscover centuries later.
- **17th-century Europe:** Cavalieri summed "indivisibles", Fermat found maxima and tangent lines, Descartes linked algebra to geometry, and Isaac Barrow, Newton's teacher at Cambridge, studied the relationship between tangents and areas.

What was missing was a general method: rules that work for any curve, and the insight that finding slopes and finding areas are inverse operations.

## Newton's version: fluxions (1665–1666)

As a young graduate, Newton spent the plague years of 1665–1666 largely at his family home in Lincolnshire. There he developed what he called the **method of fluxions**. He imagined quantities as flowing in time. A "fluent" was a changing quantity and its "fluxion" was its rate of flow, written with a dot: \(\dot{x}\).

Newton used his method to solve problems in motion and gravity, but he was reluctant to publish. He circulated a manuscript, *De analysi*, among a few mathematicians in 1669. His great book, the *Principia* (1687), was written mostly in classical geometry. His full *Method of Fluxions* was only published in 1736, nine years after his death.

## Leibniz's version: differentials (1670s)

Leibniz, a diplomat, philosopher and lawyer, taught himself advanced mathematics in Paris in the early 1670s. By 1675 he had his own calculus, built on **infinitesimal differences**. He introduced the notation we still use:

\[ \frac{dy}{dx} \qquad \text{and} \qquad \int y \, dx \]

The \(\int\) is an elongated S for *summa* (sum). Leibniz published his differential calculus in 1684 in the journal *Acta Eruditorum*, and his integral calculus in 1686.

His notation proved far easier to use than Newton's dots. The chain rule, for example, looks almost like cancelling fractions:

\[ \frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} \]

## Newton vs Leibniz: the priority dispute

At first relations were polite. The two men even exchanged letters in 1676 via Henry Oldenburg, secretary of the Royal Society, although Newton hid his key method in an anagram.

Around 1699–1700, supporters of Newton began suggesting that Leibniz had borrowed his ideas after seeing Newton's unpublished work during a visit to London. Leibniz appealed to the Royal Society in 1711. The Society set up a committee, which in 1712 published a report, the *Commercium Epistolicum*, ruling in Newton's favour. Newton was president of the Royal Society at the time and, historians have shown, wrote much of the report himself and an anonymous review of it.

Leibniz died in 1716 without the matter settled. The feud had lasting effects: British mathematicians loyally stuck to Newton's clumsier notation for much of the 18th century, while continental mathematicians like the Bernoullis and **Leonhard Euler** used Leibniz's notation and made faster progress.

## The verdict historians give

Modern historians agree on three points:

1. **Newton was first**, by roughly a decade.
2. **Leibniz invented his calculus independently.** The evidence that he copied Newton is weak, and his approach and notation are genuinely different.
3. **Leibniz published first** and created the notation that won.

So the fair answer to "who invented calculus?" is *both*.

## Timeline at a glance

| Year | Event |
|---|---|
| c. 250 BC | Archimedes finds areas and volumes by the method of exhaustion |
| c. 1400 | Madhava of Sangamagrama (Kerala) finds infinite series for sine and cosine |
| 1665–1666 | Newton develops his method of fluxions |
| 1669 | Newton circulates *De analysi* privately |
| 1675 | Leibniz develops his calculus and first writes the \(\int\) sign |
| 1676 | Newton and Leibniz exchange letters via the Royal Society |
| 1684 | Leibniz publishes his differential calculus |
| 1687 | Newton publishes the *Principia* |
| 1712 | The Royal Society report sides with Newton |
| 1716 | Leibniz dies |
| 1727 | Newton dies |
| 1736 | Newton's *Method of Fluxions* is published |

## After the inventors

Calculus worked brilliantly but rested on shaky foundations: what exactly is an "infinitely small" quantity? Bishop George Berkeley mocked infinitesimals in 1734 as "ghosts of departed quantities". The fix came in the 19th century, when Cauchy and Weierstrass defined [limits](/guides/what-is-a-limit-in-calculus) rigorously. That's the version taught in classrooms today, with Leibniz's notation on top.

## Practise it with an AI tutor

Sippa has AI portrayals of both rivals, and of Euler and Archimedes. Find them among the [Math tutors](/app/explore?tag=Mathematics).

> "Newton, explain what a fluxion is using a falling apple, then ask me to find one myself."

> "Leibniz, show me why your dy/dx notation makes the chain rule easy, with an example I solve."

> "Give me both sides of the Newton–Leibniz dispute and ask me which evidence I find most convincing."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard histories of mathematics (Encyclopaedia Britannica; the MacTutor History of Mathematics archive) and checked for accuracy. Contested points are labelled as such.",
  faq: [
    {
      q: "Who invented calculus first, Newton or Leibniz?",
      a: "Newton developed his method of fluxions first, around 1665–1666, but didn't publish it. Leibniz developed calculus independently in the 1670s and published first, in 1684.",
    },
    {
      q: "Did Leibniz steal calculus from Newton?",
      a: "Historians conclude he did not. Leibniz's methods and notation were different, and the evidence of copying is weak. The 1712 Royal Society report against him was largely written by Newton himself.",
    },
    {
      q: "Why do we use Leibniz's notation?",
      a: "Notation like dy/dx and the integral sign makes calculations, such as the chain rule and substitution, easier to see and carry out. Continental mathematicians who used it advanced faster in the 18th century.",
    },
    {
      q: "Did Archimedes invent calculus?",
      a: "Not as a general method, but his method of exhaustion found areas and volumes in a way that anticipates integration by nearly 2,000 years.",
    },
    {
      q: "Did Indian mathematicians discover calculus?",
      a: "Mathematicians of the Kerala school, from Madhava in the 14th century onward, found infinite series for sine, cosine and pi, key ideas of calculus, centuries before Europe. They didn't develop the full general system with the fundamental theorem.",
    },
    {
      q: "When was calculus invented?",
      a: "Between about 1665 and 1686: Newton's private work in 1665–1666, Leibniz's in 1675, and Leibniz's publications in 1684 and 1686.",
    },
  ],
  sources: [
    { label: "MacTutor: Isaac Newton", url: "https://mathshistory.st-andrews.ac.uk/Biographies/Newton/" },
    {
      label: "MacTutor: Gottfried Leibniz",
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Leibniz/",
    },
    {
      label: "Calculus (Encyclopaedia Britannica)",
      url: "https://www.britannica.com/science/calculus-mathematics",
    },
  ],
  related: ["what-is-calculus", "famous-mathematicians", "what-is-a-derivative"],
};
