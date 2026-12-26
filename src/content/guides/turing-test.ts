import type { Guide } from "./types";

export const turingTest: Guide = {
  slug: "turing-test",
  kind: "explainer",
  title: "The Turing Test, Explained: What It Is and Whether AI Has Passed",
  seoTitle: "The Turing Test Explained: Has AI Passed It?",
  description:
    "What the Turing test is, how Alan Turing's imitation game works, why it's criticised, and whether modern chatbots have passed it.",
  keyword: "turing test",
  keywords: [
    "turing test",
    "what is the turing test",
    "imitation game",
    "has ai passed the turing test",
    "turing test explained",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: 'In 1950 Alan Turing swapped an impossible question, "Can machines think?", for a test you can actually run. Seventy-five years later, chatbots have made it more relevant than ever.',
  body: String.raw`
## What is the Turing test?

**The Turing test is a test of whether a machine can hold a text conversation so convincingly that a human judge can't reliably tell it apart from a person.** Alan Turing proposed it in his 1950 paper *Computing Machinery and Intelligence*, published in the journal *Mind*, under the name "the imitation game".

Turing thought "Can machines think?" was too vague to answer, because nobody agrees on what "think" means. So he replaced it with something observable: if a machine's answers are indistinguishable from a human's, on what grounds would we deny it intelligence?

## How the imitation game works

Turing's original set-up has three players:

1. A **human judge** (the interrogator), who can only communicate by typed messages.
2. A **human** respondent.
3. A **machine** respondent.

The judge asks both hidden players anything they like: maths, poetry, chess, small talk. After a fixed time the judge must say which one is the machine. If judges guess wrong about as often as they guess right, the machine "passes".

Typing matters. It removes voice, appearance and handwriting, so the test is about the *content* of the conversation alone.

Turing also made a prediction. He wrote that by around the year 2000, computers would play the game well enough that an average interrogator would have no more than a 70% chance of making the right identification after five minutes of questioning.

## An everyday example

Imagine you're chatting with customer support. Halfway through you wonder: is this a person or a bot? You ask something odd, like "What did you have for breakfast?" or "What's 3,847 × 29?", to see how it reacts. Without knowing it, you're running a small Turing test. You're probing for answers that are too fast, too perfect, too evasive or strangely inhuman.

## Has any AI passed the Turing test?

It depends on the rules, and that is part of the problem.

- **ELIZA (1966)**, Joseph Weizenbaum's simple pattern-matching "therapist", fooled some users even though it understood nothing. It showed how readily people project understanding onto text.
- **The Loebner Prize** ran annual Turing-style contests from 1991 to 2019. Chatbots won the "most human-like" bronze medal, but none won the gold prize for fully passing.
- **Eugene Goostman (2014)**, a chatbot playing a 13-year-old Ukrainian boy, was reported to have convinced 33% of judges in five-minute chats. Critics argued the persona excused its mistakes and the bar was low.
- **Large language models (2020s).** Modern chatbots write fluent, context-aware replies. Several studies since 2023 have found that people often can't reliably tell them from humans in short conversations. Many researchers now say the classic test, as Turing described it, no longer separates humans from AI.

So the honest answer: modern chatbots can pass *short, informal* versions of the test. Whether that proves they "think" is exactly what's disputed.

## Common criticisms of the Turing test

**It tests imitation, not understanding.** In 1980 the philosopher John Searle proposed the *Chinese Room* argument. A person who follows rules for manipulating Chinese symbols can produce fluent Chinese replies without understanding a word. A computer might do the same.

**It rewards deception.** A machine could pass by being evasive, joking or deliberately making human-like typos instead of being intelligent.

**It's human-centred.** Intelligence that doesn't resemble human conversation, like a chess engine or a protein-folding model, fails the test by design.

**The result depends on the judge.** Experts and newcomers, five minutes or an hour: different set-ups give different answers.

## Common mistakes about the Turing test

- **"Turing said passing means a machine is conscious."** He didn't. He argued the question of thinking could be replaced by a behavioural test, and he answered objections to that view.
- **"There's one official Turing test."** There isn't. Time limits, number of judges and pass thresholds vary between experiments.
- **"CAPTCHAs are unrelated."** A CAPTCHA (Completely Automated Public Turing test to tell Computers and Humans Apart) is literally a reverse Turing test. A machine judges whether *you* are human.

## Variations on the Turing test

Turing's original game inspired several related ideas:

- **The reverse Turing test.** A computer tries to tell humans from machines. CAPTCHAs, the distorted-text and image puzzles on websites, are the best-known example; the name stands for "Completely Automated Public Turing test to tell Computers and Humans Apart".
- **The total Turing test.** Proposed by the cognitive scientist Stevan Harnad, it adds perception and physical action: the machine must also see and manipulate objects in a humanlike way, not just chat.
- **The Loebner Prize.** An annual competition, held from 1991 until the late 2010s, that ran a version of the test with human judges. Critics argued that winning entries succeeded mainly through tricks such as deflecting questions, rather than through genuine understanding.

## How to think about the test today

Modern large language models can hold fluent conversations, which makes the original imitation game look less like a high bar than it did in 1950. Most researchers now treat the Turing test as a historical milestone and a useful thought experiment rather than a definitive measure of intelligence. Newer evaluations focus on specific abilities, such as reasoning, factual accuracy and solving problems the system hasn't seen before. Understanding Turing's original question, whether behaviour alone can tell us that a machine thinks, is still a good starting point for those debates.

## Who was Alan Turing?

Alan Turing (1912–1954) was a British mathematician and one of the founders of computer science. In 1936 he described the *Turing machine*, an abstract model of computation that still defines what "computable" means. In the Second World War he worked at Bletchley Park on breaking the Enigma cipher. After the war he worked on early computer designs and wrote about machine intelligence. He was prosecuted in 1952 for homosexuality and died in 1954. He received a posthumous royal pardon in 2013.

If you'd like to ask Turing what he meant by the imitation game, Sippa has an AI portrayal of him among its [Computer Science tutors](/app/explore?tag=Computer%20Science). Related reading: [what is an algorithm](/guides/what-is-an-algorithm) and [Big O notation](/guides/big-o-notation).

## Practise it with an AI tutor

> "Play the interrogator in a Turing test. Ask me five questions you think would expose a chatbot, and explain why each one works."
>
> "Explain Searle's Chinese Room argument in simple terms, then give me the strongest reply to it, and ask me which side I find more convincing."
>
> "Quiz me on the history of the Turing test, from Turing's 1950 paper to modern language models."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from Turing's 1950 paper and standard histories of artificial intelligence, and checked against encyclopaedic references. Claims about modern chatbots are described generally because results depend on how each test is run.",
  faq: [
    {
      q: "What is the Turing test in simple terms?",
      a: "A judge chats by text with a human and a machine without knowing which is which. If the judge can't reliably tell them apart, the machine passes.",
    },
    {
      q: "Has ChatGPT passed the Turing test?",
      a: "In short, informal set-ups, modern chatbots often can't be reliably told apart from humans, and some studies report pass-level results. But there's no single official test, and passing doesn't settle whether the AI understands anything.",
    },
    {
      q: "Who invented the Turing test?",
      a: "Alan Turing, in his 1950 paper Computing Machinery and Intelligence, where he called it the imitation game.",
    },
    {
      q: "Why is the Turing test criticised?",
      a: "It measures imitation rather than understanding, rewards deception, depends heavily on the judges and time limits, and ignores non-human forms of intelligence.",
    },
    {
      q: "What is a reverse Turing test?",
      a: "A test where a machine judges whether you are human. CAPTCHAs are the everyday example.",
    },
    {
      q: "What did Turing predict?",
      a: "That by about 2000, an average interrogator would have no more than a 70% chance of identifying the machine after five minutes of questioning.",
    },
  ],
  sources: [
    { label: "Turing test (Britannica)", url: "https://www.britannica.com/technology/Turing-test" },
    { label: "Alan Turing (Britannica)", url: "https://www.britannica.com/biography/Alan-Turing" },
    {
      label: "The Turing Test (Stanford Encyclopedia of Philosophy)",
      url: "https://plato.stanford.edu/entries/turing-test/",
    },
  ],
  related: ["what-is-an-algorithm", "famous-scientists", "big-o-notation"],
};
