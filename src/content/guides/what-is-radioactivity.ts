import type { Guide } from "./types";

export const whatIsRadioactivity: Guide = {
  slug: "what-is-radioactivity",
  kind: "explainer",
  title: "What Is Radioactivity? Alpha, Beta, Gamma and Half-Life Explained",
  seoTitle: "What Is Radioactivity? A Simple, Clear Explanation",
  description:
    "What radioactivity is, why some atoms are unstable, alpha, beta and gamma radiation, half-life with a worked example, and how Becquerel and Curie found it.",
  keyword: "what is radioactivity",
  keywords: [
    "what is radioactivity",
    "radioactivity definition",
    "radioactive decay",
    "alpha beta gamma radiation",
    "half life explained",
    "who discovered radioactivity",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Some atoms are unstable and spontaneously break down, giving off energy as radiation. That's radioactivity, and it powers everything from cancer treatment to dating fossils.",
  body: String.raw`
## What is radioactivity?

**Radioactivity is the spontaneous breakdown of an unstable atomic nucleus, which releases energy as radiation.** The process is called **radioactive decay**, and the atoms that do it are **radioactive isotopes** (or radioisotopes).

It happens inside the nucleus, not in the electrons. No chemical reaction, temperature or pressure you can apply in an ordinary lab changes how fast it happens.

## Why are some atoms unstable?

A nucleus is made of protons and neutrons. The protons all repel each other electrically. The **strong nuclear force** holds the nucleus together, but only at very short range.

- In most light atoms, a roughly equal number of protons and neutrons is stable.
- If a nucleus has too many neutrons, too many protons, or is simply too big (like uranium), it can be unstable.
- An unstable nucleus "relaxes" by emitting particles or energy until it reaches a stable arrangement.

Atoms of the same element with different numbers of neutrons are called isotopes. Carbon-12 is stable; carbon-14, with two extra neutrons, is radioactive. See [what is an isotope](/guides/what-is-an-isotope).

## The three main types of radiation

| Type | What it is | Charge | Stopped by | Effect on the nucleus |
|---|---|---|---|---|
| **Alpha (α)** | 2 protons + 2 neutrons (a helium nucleus) | +2 | A sheet of paper or skin | Mass number −4, atomic number −2 |
| **Beta (β⁻)** | A fast electron, made when a neutron turns into a proton | −1 | A few mm of aluminium | Atomic number +1, mass number unchanged |
| **Gamma (γ)** | High-energy electromagnetic wave | 0 | Thick lead or concrete reduces it | No change in particles, only energy |

Alpha particles are the most ionising but the least penetrating. That's why alpha emitters are relatively harmless outside the body and very dangerous if swallowed or breathed in.

A nuclear equation for alpha decay of uranium-238:

\[ ^{238}_{92}\text{U} \rightarrow\; ^{234}_{90}\text{Th} + \,^{4}_{2}\text{He} \]

Mass numbers balance (238 = 234 + 4), and so do atomic numbers (92 = 90 + 2).

## Half-life

You can't predict when one particular atom will decay; it's random. But a large sample decays at a steady statistical rate. The **half-life** is the time for half of the radioactive atoms in a sample to decay.

\[ N = N_0 \left(\tfrac{1}{2}\right)^{t / T_{1/2}} \]

where \( N_0 \) is the starting amount, \( t \) the time elapsed and \( T_{1/2} \) the half-life.

**Worked example.** Carbon-14 has a half-life of about 5,730 years. What fraction of the original carbon-14 remains in a bone after 11,460 years?

\[ \frac{t}{T_{1/2}} = \frac{11\,460}{5\,730} = 2 \qquad N = N_0 \left(\tfrac{1}{2}\right)^2 = \tfrac{1}{4} N_0 \]

One quarter remains. After three half-lives (17,190 years) it would be one eighth: a 100 g sample would be down to 12.5 g. Archaeologists run this calculation in reverse for **radiocarbon dating**.

## Is radioactivity dangerous?

It depends on the **type, dose and exposure**. We're all exposed to low background radiation from rocks, the air (radon), food and cosmic rays. High doses damage DNA and cells, which is why X-ray staff wear badges and why nuclear waste is stored so carefully. The same cell-killing power, carefully aimed, is used in **radiotherapy** to destroy tumours.

## Common misconceptions

- **"Radiation makes things radioactive."** Usually not. An X-ray or a gamma sterilisation does not make you or your food radioactive. Contamination means radioactive *material* gets on or in something.
- **"Heating speeds up decay."** No. Decay rates are essentially fixed for each isotope.
- **"After two half-lives everything's gone."** No. After two half-lives a quarter remains; it never quite reaches zero.
- **"All radiation is nuclear."** Visible light and radio waves are radiation too. Radioactivity refers specifically to emissions from unstable nuclei.

## Who discovered radioactivity?

- In **1896**, **Henri Becquerel** noticed that uranium salts fogged a photographic plate wrapped in black paper, with no sunlight needed.
- **Marie Curie** and **Pierre Curie** took up the puzzle. Marie coined the word *radioactivity*, and in 1898 they discovered two new elements, **polonium** and **radium**.
- Becquerel and the Curies shared the **1903 Nobel Prize in Physics**, and Marie Curie won the **1911 Nobel Prize in Chemistry**. She was the first person to win Nobel Prizes in two sciences.
- **Ernest Rutherford** then classified alpha and beta rays and later showed that radioactivity transforms one element into another.

You can ask AI portrayals of Marie Curie and Rutherford about their experiments in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry) and [Physics tutors](/app/explore?tag=Physics).

## Where radioactivity is used

Radioactivity isn't only a danger; it's one of the most useful discoveries in science.

- **Medical imaging.** PET scans use tracers containing fluorine-18, which has a half-life of under two hours, so it decays away quickly after the scan.
- **Cancer treatment.** Radiotherapy aims radiation at tumours, and iodine-131 is used to treat some thyroid conditions because the thyroid absorbs iodine.
- **Smoke detectors.** Many household smoke detectors contain a tiny amount of americium-241. Its alpha particles ionise the air in a chamber; smoke disrupts the current and sets off the alarm.
- **Dating.** Carbon-14 dating estimates the age of once-living material up to about 50,000 years old. Uranium-lead dating reaches billions of years and was used to date the Earth.
- **Power.** Nuclear power stations use the heat from splitting uranium nuclei (fission), a related process.
- **Sterilisation.** Gamma rays sterilise medical equipment and some foods without heating them.

## Measuring radioactivity

- **Becquerel (Bq):** one decay per second. It measures how active a source is.
- **Gray (Gy):** the energy absorbed per kilogram of tissue.
- **Sievert (Sv):** the absorbed dose weighted by how harmful the type of radiation is to the body. Doses are usually quoted in millisieverts (mSv).

## Practice problem

A sample contains 80 g of a radioactive isotope with a half-life of 5 days. How much is left after 15 days?

15 days is three half-lives, so the mass halves three times:

\[ 80 \rightarrow 40 \rightarrow 20 \rightarrow 10 \text{ g} \]

Or in one step: \( 80 \times \left(\tfrac{1}{2}\right)^{15/5} = 80 \times \tfrac{1}{8} = 10 \) g. For more examples, see [half-life explained](/guides/half-life-explained).

## Practise it with an AI tutor

> "Give me three nuclear equations with one particle missing and let me fill in the gap, then explain alpha versus beta in your own words."

> "Quiz me on half-life: start with whole numbers of half-lives, then one where I need the formula with a fraction."

> "Explain why alpha radiation is harmless outside the body but dangerous inside it, then ask me to explain it back."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard physics and chemistry textbook material (OpenStax College Physics and Chemistry 2e). Nobel Prize dates and history checked against NobelPrize.org. The half-life example was checked numerically.",
  faq: [
    {
      q: "What is radioactivity in simple words?",
      a: "It is when the nucleus of an unstable atom breaks down by itself and gives off energy as radiation.",
    },
    {
      q: "What are the three types of radiation?",
      a: "Alpha (helium nuclei, stopped by paper), beta (fast electrons, stopped by thin aluminium) and gamma (high-energy electromagnetic waves, reduced by thick lead or concrete).",
    },
    {
      q: "Who discovered radioactivity?",
      a: "Henri Becquerel discovered it in 1896. Marie and Pierre Curie investigated it further, Marie coined the term, and in 1898 they discovered polonium and radium.",
    },
    {
      q: "What is half-life?",
      a: "The time it takes for half of the radioactive atoms in a sample to decay. Carbon-14's half-life is about 5,730 years.",
    },
    {
      q: "Can you stop radioactive decay?",
      a: "No. Decay is a nuclear process, and ordinary changes in temperature, pressure or chemistry do not meaningfully change its rate.",
    },
    {
      q: "Does an X-ray make you radioactive?",
      a: "No. Being exposed to radiation does not make you radioactive; that only happens if radioactive material gets on or inside you.",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org: Marie Curie facts",
      url: "https://www.nobelprize.org/prizes/physics/1903/marie-curie/facts/",
    },
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: Radioactivity", url: "https://www.britannica.com/science/radioactivity" },
  ],
  related: ["what-is-an-isotope", "rutherford-gold-foil-experiment", "famous-scientists"],
};
