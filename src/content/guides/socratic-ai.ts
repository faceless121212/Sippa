import type { Guide } from "./types";

export const socraticAi: Guide = {
  slug: "socratic-ai",
  kind: "howto",
  title: "Socratic AI: How to Learn With an AI That Asks Instead of Tells",
  seoTitle: "Socratic AI: Learn With AI Tutors That Ask Questions",
  description:
    "What Socratic AI means, what happened to the Socratic by Google app, and how to make any AI tutor teach you with questions instead of answers.",
  keyword: "socratic ai",
  keywords: [
    "socratic ai",
    "socratic method ai",
    "socratic ai tutor",
    "socratic by google",
    "socratic app",
    "ai socratic questioning",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "An AI that just gives you the answer makes homework faster and learning slower. A Socratic AI asks the questions that lead you to the answer yourself, and that's what actually sticks.",
  body: String.raw`
## What is Socratic AI?

"Socratic AI" means an AI tutor that teaches with the **Socratic method**: instead of handing you the answer, it asks a sequence of guiding questions so you reason your way there. The phrase is also searched by people looking for **Socratic by Google**, a popular homework-help app. This guide covers both.

The Socratic method is named after the Greek philosopher Socrates, who, as Plato's dialogues portray him, questioned people until they examined their own assumptions. In teaching, it means the tutor's main tool is the question, not the lecture.

## What happened to Socratic by Google?

Socratic was a free homework app: you photographed a question and it showed explanations, videos and step-by-step help for maths, science and other subjects. Google acquired it in the late 2010s (the deal became public in 2019). Despite the name, it was mostly an answer-and-explanation tool rather than a Socratic tutor.

Google has since folded that functionality into **Google Lens** and its other AI features, and the standalone Socratic app has been wound down. If you search for it in app stores you may not find it, or you may be pointed to Google Lens. Check Google's current help pages for the latest status, as these products change often.

## Why the Socratic method works for STEM

- **You do the thinking.** Learning happens when you retrieve, reason and make connections, not when you read a correct solution.
- **It exposes misconceptions.** A good question reveals what you actually believe, which is often not what you'd write on a test.
- **It builds transferable skill.** You learn how to approach a problem, not just the answer to one.
- **It keeps you honest.** You can't nod along when someone asks you to predict the next step.

The trade-off is speed. A Socratic session takes longer than reading an answer, which is exactly why answer-first apps are so tempting the night before a deadline.

## What a Socratic AI session looks like

Say you are stuck on: *A car accelerates from rest at 3 m/s² for 4 s. How far does it travel?*

An answer-first AI writes out \(s = \tfrac{1}{2}at^2 = \tfrac{1}{2}\times 3 \times 4^2 = 24\) m. Done, and you've learned little.

A Socratic AI might go:

1. "What do you know about the car's speed at the start?" (*It's zero.*)
2. "Is the speed constant, or changing? So can you just use distance = speed × time?" (*It's changing, so no.*)
3. "What's its speed after 4 seconds?" (*12 m/s.*)
4. "If the speed rises steadily from 0 to 12, what's the average speed?" (*6 m/s.*)
5. "So how far does it go in 4 seconds?" (*24 m.*)

You reach the same 24 m, but you now understand why the half appears in \(s = \tfrac{1}{2}at^2\). For more on this kind of problem, see [projectile motion](/guides/projectile-motion) and [free-body diagrams](/guides/free-body-diagrams).

## How to turn any AI into a Socratic tutor

Most general chatbots default to giving answers. You can change that with a clear instruction at the start of the conversation:

> "Act as a Socratic tutor. Don't give me the answer or the next step. Ask me one question at a time to guide me. If I'm stuck twice in a row, give a small hint. Only confirm the answer once I've reached it."

> "Here's my attempt at this problem: [paste]. Don't correct it directly. Ask me questions that help me find my own mistake."

> "I think I understand [concept]. Ask me five increasingly hard questions to check, one at a time."

Some tools have Socratic modes built in. ChatGPT has a study mode and Khan Academy's Khanmigo is designed around guiding questions. See our guide to [ChatGPT for studying](/guides/chatgpt-for-studying) for tips on keeping a general chatbot from doing the work for you.

## Socratic AI tutors compared

- **General chatbots (ChatGPT, Claude, Gemini):** very capable, but you need to set the Socratic rules yourself and stick to them.
- **Khanmigo:** built by Khan Academy to guide rather than tell, and linked to Khan's school-curriculum content.
- **Photo-solvers (Google Lens, Photomath and similar):** fast answers and worked steps, good for checking work, weak for learning if used first.
- **Sippa:** AI portrayals of scientists that teach Socratically by default. You can work through geometry with an AI Euclid or logic with an AI Boole. See the [Math tutors](/app/explore?tag=Mathematics).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

## Tips for getting the most out of it

- **Attempt first.** Write down what you know and your first idea before asking. The AI can then question your reasoning, not start from zero.
- **Resist the "just tell me" urge.** Ask for a hint, not the answer.
- **Summarise at the end.** Explain the solution back in your own words. That's the [Feynman technique](/guides/feynman-technique) in action.
- **Check facts.** AI tutors can make mistakes, especially with arithmetic. Verify key numbers yourself.

## Common mistakes with Socratic AI

- **Asking for Socratic help, then demanding the answer.** If you break the rules every time you're stuck, the tutor turns back into an answer machine. Ask for a smaller hint instead.
- **Giving one-word replies.** The more of your reasoning you type, the better the next question. "I think it's 12 because the speed goes up by 3 each second" gives the tutor far more to work with than "12".
- **Running marathon sessions.** Socratic dialogue is tiring. Twenty to thirty focused minutes on one or two problems is usually enough.
- **Never trying the problem alone.** The real test comes afterwards: solve a similar problem with no help. If you can't, go back to the step where you got lost.

## A ready-made practice routine

1. Pick one problem from your homework or textbook.
2. Write down your attempt, even if it's incomplete.
3. Start the session with the Socratic prompt above and paste your attempt.
4. Answer each question in full sentences.
5. Once you reach the answer, explain the whole solution back in your own words.
6. The next day, try a similar problem with no help at all.

## When an answer is fine

Socratic learning isn't always the right tool. If you are checking a solution you already worked out, looking up a definition, or reviewing a topic you know well, a direct answer saves time. The rule of thumb: use questions while learning something new, answers while checking.
`,
  methodology:
    "Written from descriptions of the Socratic method in teaching, Google's public announcements about the Socratic app and Google Lens, and our own use of general chatbots with Socratic prompts. Product availability changes often; check official pages for current status.",
  faq: [
    {
      q: "What is Socratic AI?",
      a: "An AI tutor that teaches with the Socratic method: it asks guiding questions so you reason your way to the answer instead of being told. The name is also used for Socratic by Google, a homework-help app.",
    },
    {
      q: "Is Socratic by Google still available?",
      a: "Google has folded Socratic's homework-help features into Google Lens and its other AI tools, and the standalone app has been wound down. Check Google's help pages for the current status.",
    },
    {
      q: "What replaced the Socratic app?",
      a: "Google points users to Google Lens for photo-based homework help. For genuinely Socratic tutoring, you can use an AI tutor set up to ask guiding questions, such as Khanmigo, ChatGPT's study mode or Sippa.",
    },
    {
      q: "How do I make ChatGPT teach Socratically?",
      a: "Tell it at the start: act as a Socratic tutor, ask one question at a time, never give the answer or next step, and only offer a small hint if I'm stuck twice.",
    },
    {
      q: "Is the Socratic method good for math?",
      a: "Yes. Guiding questions help you understand why each step works, which makes it easier to solve new problems. It is slower than reading a solution, so use it when learning and use direct answers when checking.",
    },
  ],
  sources: [
    { label: "Socratic method (Britannica)", url: "https://www.britannica.com/topic/Socratic-method" },
    { label: "Google Lens", url: "https://lens.google" },
    { label: "Khanmigo by Khan Academy", url: "https://www.khanmigo.ai" },
  ],
  related: ["chatgpt-for-studying", "ai-for-learning", "feynman-technique"],
};
