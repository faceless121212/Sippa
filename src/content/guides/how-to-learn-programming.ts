import type { Guide } from "./types";

export const howToLearnProgramming: Guide = {
  slug: "how-to-learn-programming",
  kind: "howto",
  title: "How to Learn Programming: A Realistic Step-by-Step Plan",
  seoTitle: "How to Learn Programming: A Step-by-Step Plan",
  description:
    "How to learn programming from zero: which language to pick, a month-by-month plan, free resources, and how to use AI without letting it think for you.",
  keyword: "how to learn programming",
  keywords: [
    "how to learn programming",
    "how to learn programming for beginners",
    "how to start learning programming",
    "how long does it take to learn programming",
    "how to learn coding",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Most people who quit programming don't fail because it's too hard. They quit because they spend months watching tutorials and never build anything. Here's a plan that avoids that.",
  pros: [
    "Free, high-quality courses exist for every step",
    "AI tutors can explain any error message instantly",
    "Skills compound: your second language takes a fraction of the time",
  ],
  cons: [
    "Easy to get stuck in tutorial hell without building projects",
    "AI can write code for you and quietly stop you learning",
    "The first few weeks feel slow and frustrating for almost everyone",
  ],
  body: String.raw`
## The honest answer first

You learn programming by **writing programs**, a lot of small ones, getting stuck, and getting unstuck. Courses, books and AI help, but only as support for that loop. If you code for 30–60 minutes most days, most people can write useful small programs within about three months, and feel comfortable building their own projects in six to twelve.

## Step 1: Pick one language (and stop agonising)

For most beginners, pick **Python**. It reads almost like English, it's used in data science, automation, AI and back-end web development, and it has a huge beginner community. Read [is Python hard to learn?](/guides/is-python-hard-to-learn) if you're nervous.

Choose differently only if your goal is specific:

- **Websites you can see:** JavaScript, with HTML and CSS.
- **iPhone apps:** Swift.
- **Android apps:** Kotlin.
- **Games:** C# (Unity).

The concepts transfer. Variables, loops, functions and data structures look similar in every language.

## Step 2: Learn the core concepts, in order

Work through one structured free course. Good options: Harvard's **CS50** (a rigorous introduction, free online), **freeCodeCamp**, or the **official Python tutorial**. Cover these topics in roughly this order:

1. Variables and data types (numbers, text, true/false)
2. Conditions (if/else)
3. Loops (for, while)
4. Functions
5. Lists and dictionaries
6. Reading and writing files
7. Debugging: reading error messages calmly

Then go a level deeper: [what is an algorithm](/guides/what-is-an-algorithm), [recursion](/guides/what-is-recursion) and [Big O notation](/guides/big-o-notation).

## Step 3: Build tiny projects immediately

Don't wait until you "know enough". After every few lessons, build something small without following a tutorial:

- A tip calculator
- A number-guessing game
- A to-do list that saves to a file
- A script that renames all the photos in a folder
- A quiz that asks you questions from a list and keeps score

The moment you build something on your own, with nobody telling you the next line, is when real learning happens.

## Step 4: Practise deliberately

Use exercise sites such as **Exercism** (free, with mentor feedback) to drill small problems. Aim for a few a week. Read other people's solutions afterwards: it's one of the fastest ways to pick up good habits.

## Step 5: Make a project you care about

By month three or four, pick one project you genuinely want to exist: a budget tracker, a Discord bot, a website for a hobby. It will force you to learn things no course planned for you, like using libraries, reading documentation and organising code across files. Put it on GitHub.

## Step 6: Learn to read code, not just write it

Professional programmers spend more time reading code than writing it. Start early:

- Read the source of small open-source projects on GitHub and try to explain what each function does.
- When a library behaves strangely, open its documentation before searching for a fix.
- Revisit your own code from a month ago. If it's hard to follow, rewrite it with clearer names and smaller functions.

Reading code builds the mental library of patterns that makes writing code feel easy.

## How long does it take to learn programming?

Rough milestones at about an hour a day:

- **Weeks 1–4:** basics; small scripts with lots of help.
- **Months 2–3:** comfortable with loops, functions and lists; first independent projects.
- **Months 4–6:** larger projects; using libraries and APIs.
- **Months 6–12:** job-relevant skills in one area (web, data, automation) if you keep building.

Everyone's pace differs. Consistency beats intensity: 45 minutes daily beats a 6-hour Sunday.

## How to use AI without sabotaging yourself

AI chatbots are brilliant programming tutors and terrible crutches. The rule: **ask AI to teach you, not to do it for you.**

- Paste an error message and ask *why* it happens, not for fixed code.
- Write your own solution first, then ask for a review.
- Ask for hints in steps: "Give me the smallest hint first."
- Ask it to quiz you on code you wrote last week.

If AI writes every line, you'll feel productive and learn almost nothing. Our guide to the [best AI for learning to code](/guides/best-ai-for-learning-to-code) compares tools built for teaching.

You can also learn from history: Sippa has AI portrayals of Ada Lovelace, Charles Babbage and Alan Turing among its [Computer Science tutors](/app/explore?tag=Computer%20Science). They ask you questions rather than handing over code.

## Common mistakes

- **Tutorial hell:** finishing course after course without building alone.
- **Language hopping:** switching languages every few weeks. Pick one for six months.
- **Copy-pasting without understanding:** type code out and change it to see what breaks.
- **Hiding from errors:** error messages are clues, not insults. Read the last line first.
- **Comparing yourself to experts:** everyone's first programs are clumsy.

## A weekly routine that works

Consistency matters more than long sessions. A realistic week for someone with a job might be:

| Day | Activity | Time |
|---|---|---|
| Mon–Thu | One lesson or concept, then write code using it | 45 minutes |
| Fri | Solve two or three small practice problems | 30 minutes |
| Sat | Work on your own project | 1–2 hours |
| Sun | Review the week: reread your code and note what confused you | 20 minutes |

That adds up to roughly five to six hours a week. Over six months it is well over 100 hours of focused practice, which is enough to build several small projects and be comfortable in one language.

## How to know you're actually learning

Watch for these signs rather than counting finished tutorials:

- You can write a short program from a blank file without copying.
- You can read an error message and usually guess the cause.
- You can explain your own code line by line to someone else.
- You can look at someone else's short program and predict what it does.
- You start having ideas for programs you want to build.

If none of these are true after a few months, switch from watching to building. It is the most common fix.

## Practise it with an AI tutor

> "I'm learning Python from scratch. Give me one tiny exercise at a time, wait for my code, and review it like a kind but strict teacher."
>
> "Here is an error message I don't understand: [paste]. Explain what it means and give me a hint, not the fix."
>
> "Suggest five beginner projects that match my interests in [your hobby], ordered from easiest to hardest."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Based on widely used free curricula (CS50, freeCodeCamp, the official Python tutorial, Exercism) and established learning principles such as deliberate practice and retrieval. Time estimates are rough ranges, not guarantees.",
  faq: [
    {
      q: "What is the best way to learn programming?",
      a: "Pick one language, follow one structured free course, and build small projects on your own from the first weeks. Building, not watching, is what makes it stick.",
    },
    {
      q: "Which programming language should I learn first?",
      a: "Python for most beginners. Choose JavaScript if you mainly want to build websites, or Swift or Kotlin for mobile apps.",
    },
    {
      q: "How long does it take to learn programming?",
      a: "At about an hour a day, most people write useful small programs within three months and build their own projects in six to twelve months.",
    },
    {
      q: "Can I learn programming for free?",
      a: "Yes. CS50, freeCodeCamp, Exercism and official language tutorials are all free and high quality.",
    },
    {
      q: "Can I learn programming with ChatGPT?",
      a: "Yes, if you use it as a tutor: ask for explanations, hints and code reviews rather than finished code.",
    },
    {
      q: "Do I need to be good at math to learn programming?",
      a: "Not for most programming. Logical thinking matters more; areas like graphics, machine learning and data science need more maths.",
    },
  ],
  sources: [
    { label: "CS50 (Harvard)", url: "https://cs50.harvard.edu/" },
    { label: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
    { label: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/" },
    { label: "Exercism", url: "https://exercism.org/" },
  ],
  related: ["is-python-hard-to-learn", "best-ai-for-learning-to-code", "what-is-an-algorithm"],
};
