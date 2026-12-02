import type { BlogPost } from "../types";

export const funHistoryFacts: BlogPost = {
  slug: "fun-history-facts",
  title: "25 Fun History Facts About Famous People",
  description:
    "Fun, weird and surprising history facts about Cleopatra, Napoleon, Marie Curie, Lincoln, Mozart, Tesla and more, with the stories behind each one.",
  keyword: "fun history facts",
  topic: "History",
  published: "2026-12-02",
  intro:
    "History is full of people who were stranger, funnier and more human than the textbooks let on. Here are 25 fun history facts, most of them about the famous figures you can chat with on Sippa.",
  body: [
    { type: "h2", text: "Facts about ancient rulers" },
    {
      type: "ol",
      items: [
        "**Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid of Giza.** The pyramid was built around 2560 BC; Cleopatra died in 30 BC; Apollo 11 landed in 1969.",
        "**Cleopatra wasn't ethnically Egyptian.** She was from the Ptolemaic dynasty, of Macedonian Greek descent, and according to Plutarch she was the first ruler of her line to learn the Egyptian language.",
        "**Marcus Aurelius never meant anyone to read his famous book.** Meditations was a private notebook, written in Greek, and is usually known by a title that means “To Himself”.",
        "**Marcus Aurelius wrote much of it while on military campaign**, reminding himself to stay calm and fair while running an empire at war.",
      ],
    },
    {
      type: "p",
      text: "Want to hear it from them? Ask [Cleopatra](/app/c/cleopatra) what she thought of Rome, or tell [Marcus Aurelius](/app/c/marcus-aurelius) about your bad Monday.",
    },

    { type: "h2", text: "Facts about scientists and inventors" },
    {
      type: "ol",
      items: [
        "**Marie Curie is the only person to win Nobel Prizes in two different sciences**: Physics in 1903 and Chemistry in 1911. She was also the first woman to win a Nobel Prize at all.",
        "**Marie Curie's notebooks are still radioactive.** More than a century later, they're kept in lead-lined boxes, and visitors who want to read them sign a waiver and wear protective gear.",
        "**Ada Lovelace wrote what's often called the first computer program in 1843**, an algorithm for Charles Babbage's Analytical Engine, a machine that was never fully built.",
        "**Ada Lovelace imagined computers making music**, more than a century before it happened. She suggested the engine might compose “elaborate and scientific pieces of music”.",
        "**Ada Lovelace was the daughter of the poet Lord Byron**, though she never really knew him; her mother steered her towards mathematics instead of poetry.",
        "**Nikola Tesla worked for Thomas Edison** before they became famous rivals in the “war of the currents”.",
        "**Tesla spoke of loving a white pigeon** that visited him in his later years, describing it with real tenderness.",
        "**According to tradition, Copernicus was handed the first printed copy of his great book on his deathbed** in 1543, the work that put the Sun, not the Earth, at the centre.",
        "**Leonardo da Vinci wrote many of his notes in mirror writing**, from right to left, possibly because he was left-handed and it avoided smudging.",
        "**Leonardo designed flying machines, armoured vehicles and diving equipment** centuries before any of them could be built.",
      ],
    },
    {
      type: "cta",
      title: "Ask them yourself",
      text: "Chat with Marie Curie about radium, Ada Lovelace about music machines, or Leonardo about his notebooks. They answer in their own voice.",
      href: "/history",
      label: "Explore Sippa History",
    },

    { type: "h2", text: "Facts about artists, writers and composers" },
    {
      type: "ol",
      items: [
        "**Mozart wrote his first compositions at around five years old**, and toured the courts of Europe as a child performer.",
        "**Mozart's letters are famously silly**, full of wordplay and jokes that are very far from the serious genius of his symphonies.",
        "**Chopin's heart is in Warsaw, but the rest of him is in Paris.** He died in Paris in 1849; at his request his heart was taken back to Poland and is kept in the Holy Cross Church.",
        "**Van Gogh made around 860 oil paintings in roughly a decade**, most of them in the last few years of his life.",
        "**Jane Austen's novels were first published anonymously.** Sense and Sensibility was credited simply to “A Lady”.",
        "**Shakespeare is credited with the earliest recorded use of many English words**, with “lonely” among the commonly cited examples.",
        "**Oscar Wilde is said to have told US customs, “I have nothing to declare except my genius.”** There's no contemporary record of it, but it's so perfectly Wilde that it has stuck.",
      ],
    },

    { type: "h2", text: "Facts about leaders" },
    {
      type: "ol",
      items: [
        "**Napoleon wasn't short.** He was around 1.69 m (about 5 ft 7 in), roughly average for a Frenchman of his time. The myth comes partly from French inches being longer than English ones, and partly from British cartoons.",
        "**Abraham Lincoln is the only US president to hold a patent**, for a device to lift boats over shallow water (1849).",
        "**Lincoln was a skilled wrestler** in his youth and is honoured by the US National Wrestling Hall of Fame.",
        "**Queen Elizabeth I never married**, and she spoke or read several languages, including Latin, French and Italian.",
      ],
    },

    { type: "h2", text: "Why these facts stick" },
    {
      type: "p",
      text: "The facts we remember are the ones that make famous people feel human: a scientist with radioactive notebooks, a philosopher-emperor writing notes to himself, a composer telling bad jokes. That's the same reason talking to a historical figure, even an imagined one, can make history easier to learn than reading a timeline.",
    },
    {
      type: "p",
      text: "On Sippa, our Famous characters are historical figures who died more than 70 years ago, written to sound like themselves. They're written to stay broadly true to the historical record, but every character is clearly labelled as AI, so double-check anything important against a good history book.",
    },
    {
      type: "cta",
      title: "Which historical figure would you talk to?",
      text: "Take the 2-minute quiz and we'll match you with three of history's greatest minds.",
      href: "/quiz/history",
      label: "Take the history quiz",
    },
  ],
  faq: [
    {
      q: "What is a fun fact about history?",
      a: "Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid of Giza. The pyramid was built around 2560 BC, and Cleopatra died in 30 BC.",
    },
    {
      q: "What is a weird fact about Marie Curie?",
      a: "Her notebooks are still radioactive more than a century later. They're stored in lead-lined boxes, and readers wear protective gear.",
    },
    {
      q: "Was Napoleon really short?",
      a: "No. He was about 1.69 m (5 ft 7 in), around average for his time. The myth came from differences between French and English inches and from British propaganda cartoons.",
    },
  ],
};
