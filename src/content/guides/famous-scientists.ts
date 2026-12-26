import type { Guide } from "./types";

export const famousScientists: Guide = {
  slug: "famous-scientists",
  kind: "explainer",
  title: "20 Famous Scientists and the Discoveries That Changed the World",
  seoTitle: "Famous Scientists: 20 Who Changed the World",
  description:
    "Twenty famous scientists, from Archimedes to Alan Turing: who they were, when they lived and the discoveries that shaped modern science.",
  keyword: "famous scientists",
  keywords: [
    "famous scientists",
    "greatest scientists of all time",
    "famous scientists and their discoveries",
    "famous women scientists",
    "most influential scientists",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Every equation in your textbook has a person behind it. These twenty scientists, in order of birth, laid the foundations of modern science.",
  body: String.raw`
## What makes a scientist "famous"?

The scientists below are famous because their ideas still shape what students learn and how the world works: from why a ship floats to how your phone computes. They're listed in order of birth, and the list mixes physics, chemistry, mathematics, biology and computing. It's not a ranking. Science is a relay, and every one of them built on others.

## The ancient world to the Scientific Revolution

**1. Archimedes (c. 287–212 BC).** A Greek mathematician and engineer from Syracuse. He discovered the principle of buoyancy, now known as [Archimedes' principle](/guides/archimedes-principle), worked out the law of the lever and estimated \(\pi\) with remarkable precision using polygons.

**2. Galileo Galilei (1564–1642).** An Italian astronomer and physicist. He improved the telescope, discovered four moons of Jupiter in 1610 and studied falling bodies and motion. His support for a Sun-centred solar system led to his trial by the Inquisition in 1633.

**3. Johannes Kepler (1571–1630).** A German astronomer. He used Tycho Brahe's observations to show that planets move in ellipses, and formulated his three laws of planetary motion.

**4. Isaac Newton (1643–1727).** An English mathematician and physicist. His *Principia* (1687) set out the laws of motion and universal gravitation. He also studied light and colour and developed calculus, independently of Leibniz. More in [who invented calculus](/guides/who-invented-calculus).

## The Enlightenment and the 19th century

**5. Leonhard Euler (1707–1783).** A Swiss mathematician, among the most prolific in history. He shaped modern notation, including \(e\), \(i\) and \(f(x)\), and gave his name to [Euler's identity](/guides/eulers-identity).

**6. Antoine Lavoisier (1743–1794).** A French chemist often called the father of modern chemistry. He established the conservation of mass in chemical reactions, explained combustion as a reaction with oxygen and helped create the modern system for naming chemicals.

**7. John Dalton (1766–1844).** An English chemist. His atomic theory, proposed in the early 1800s, said that matter is made of atoms with characteristic masses. Read more in [Dalton's atomic theory](/guides/dalton-atomic-theory).

**8. Michael Faraday (1791–1867).** An English scientist. He discovered electromagnetic induction in 1831, the principle behind electric generators and transformers, and made the first electric motor demonstrations.

**9. Charles Darwin (1809–1882).** An English naturalist. *On the Origin of Species* (1859) set out evolution by natural selection, the unifying idea of modern biology.

**10. Ada Lovelace (1815–1852).** An English mathematician. Her 1843 notes on Babbage's Analytical Engine included a method for computing Bernoulli numbers, often called the first published computer program.

**11. Louis Pasteur (1822–1895).** A French chemist and microbiologist. He supported the germ theory of disease, developed pasteurisation and created vaccines against rabies and anthrax.

**12. James Clerk Maxwell (1831–1879).** A Scottish physicist. His equations unified electricity, magnetism and light, predicting electromagnetic waves.

**13. Dmitri Mendeleev (1834–1907).** A Russian chemist. His periodic table of 1869 arranged the elements by properties and predicted elements not yet discovered. See [periodic trends](/guides/periodic-trends).

## The 20th century

**14. Nikola Tesla (1856–1943).** A Serbian-American inventor and engineer, known for alternating-current (AC) motors and power systems.

**15. Max Planck (1858–1947).** A German physicist. His 1900 idea that energy comes in discrete packets, or quanta, launched quantum theory and won the 1918 Nobel Prize in Physics. See [Planck's constant](/guides/plancks-constant).

**16. Marie Curie (1867–1934).** A Polish-French physicist and chemist. She pioneered research on [radioactivity](/guides/what-is-radioactivity) and discovered polonium and radium. She was the first person to win two Nobel Prizes (Physics 1903, Chemistry 1911), and remains the only person to win in two different sciences.

**17. Ernest Rutherford (1871–1937).** A New Zealand-born physicist. His [gold foil experiment](/guides/rutherford-gold-foil-experiment) revealed the atomic nucleus. He won the 1908 Nobel Prize in Chemistry.

**18. Albert Einstein (1879–1955).** A German-born physicist. He developed special and general [relativity](/guides/theory-of-relativity-explained) and won the 1921 Nobel Prize in Physics for explaining the photoelectric effect.

**19. Emmy Noether (1882–1935).** A German mathematician. Her theorem links symmetries in physics to conservation laws, and she transformed abstract algebra.

**20. Alan Turing (1912–1954).** A British mathematician. His 1936 Turing machine defined computation, and he helped break the Enigma cipher in the Second World War. See the [Turing test](/guides/turing-test).

## Famous women scientists

Women in science often faced closed universities and uncredited work. Besides Lovelace, Curie and Noether above, look up **Hypatia of Alexandria** (c. 350s–415), a mathematician and philosopher, and **Rosalind Franklin** (1920–1958), whose X-ray images were crucial to discovering DNA's double-helix structure.

## Common myths

- **"Newton discovered gravity when an apple hit his head."** Newton himself told a story about a falling apple inspiring his thinking, but it didn't hit him. And what he discovered was the *law* of universal gravitation, not gravity itself.
- **"Einstein failed maths."** He didn't. He excelled at mathematics from a young age.
- **"Scientists work alone."** Almost every discovery here relied on collaborators, assistants and earlier work.

See also [famous mathematicians](/guides/famous-mathematicians) and [famous physicists](/guides/famous-physicists).

## Learn from them directly

Many of these scientists are AI tutors on Sippa: Archimedes, Galileo, Kepler, Newton, Euler, Lavoisier, Dalton, Faraday, Lovelace, Pasteur, Maxwell, Mendeleev, Tesla, Planck, Curie, Rutherford, Noether and Turing. Browse the [Physics](/app/explore?tag=Physics), [Chemistry](/app/explore?tag=Chemistry), [Math](/app/explore?tag=Mathematics) and [Computer Science](/app/explore?tag=Computer%20Science) tutors.

> "Pretend you're Marie Curie. Explain what radioactivity is to a beginner, then ask me a question to check I understood."
>
> "Quiz me on these 20 scientists: give me a discovery and I'll name the scientist."
>
> "Tell me which scientist built on whose work, starting from Kepler to Newton to Einstein."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Dates and discoveries checked against encyclopaedic references (Britannica) and the official Nobel Prize records. The list aims to cover several sciences and eras rather than rank scientists.",
  faq: [
    {
      q: "Who is the most famous scientist of all time?",
      a: "There's no single answer, but Isaac Newton and Albert Einstein are most often named, with Marie Curie, Galileo and Darwin close behind.",
    },
    {
      q: "Who was the first woman to win a Nobel Prize?",
      a: "Marie Curie, who shared the 1903 Nobel Prize in Physics. She won again in Chemistry in 1911.",
    },
    {
      q: "Who is called the father of modern chemistry?",
      a: "Antoine Lavoisier, for establishing the conservation of mass and the modern understanding of combustion.",
    },
    {
      q: "Who invented the first computer program?",
      a: "Ada Lovelace's 1843 notes on Charles Babbage's Analytical Engine contain what is often called the first published computer program.",
    },
    {
      q: "Did Einstein fail math?",
      a: "No. It's a popular myth; Einstein excelled at mathematics from childhood.",
    },
    {
      q: "Who discovered the nucleus of the atom?",
      a: "Ernest Rutherford, through the gold foil experiment carried out with Hans Geiger and Ernest Marsden around 1909–1911.",
    },
  ],
  sources: [
    { label: "Britannica: Biographies of scientists", url: "https://www.britannica.com/browse/Scientists" },
    {
      label: "All Nobel Prizes (NobelPrize.org)",
      url: "https://www.nobelprize.org/prizes/lists/all-nobel-prizes/",
    },
    {
      label: "Marie Curie facts (NobelPrize.org)",
      url: "https://www.nobelprize.org/prizes/physics/1903/marie-curie/facts/",
    },
  ],
  related: ["famous-physicists", "famous-mathematicians", "turing-test"],
};
