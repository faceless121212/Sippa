import type { Guide } from "./types";

export const dopplerEffect: Guide = {
  slug: "doppler-effect",
  kind: "explainer",
  title: "The Doppler Effect Explained: Sirens, Formula and Redshift",
  seoTitle: "Doppler Effect Explained: Formula, Examples, Redshift",
  description:
    "What is the Doppler effect? Why a passing siren changes pitch, the Doppler formula, a worked example, redshift in astronomy and everyday uses explained.",
  keyword: "doppler effect",
  keywords: ["doppler effect", "doppler effect formula", "doppler shift", "redshift", "doppler effect sound"],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The same effect that makes an ambulance siren drop in pitch lets astronomers measure how fast galaxies are moving away. Here's how it works.",
  body: String.raw`
## What is the Doppler effect?

Stand by a road as an ambulance races past and you'll hear its siren pitch drop at the moment it passes: a high "neee" becomes a lower "oooow". The siren itself never changed. What changed was the motion between the siren and you.

**The Doppler effect is the change in the observed frequency of a wave when the source and the observer move relative to each other.** Moving closer raises the frequency; moving apart lowers it.

It happens with every kind of [wave](/guides/what-is-a-wave): sound, water ripples and light.

## The intuition: bunched-up waves

Imagine a duck paddling across a still pond, bobbing and sending out ripples. Each ripple spreads in a circle from wherever the duck was when it made it.

Because the duck is moving forward, each new ripple starts a little further ahead than the last. In front of the duck, the ripples bunch up: shorter wavelength, higher frequency. Behind it, they spread out: longer wavelength, lower frequency.

A siren does the same thing with sound. As the ambulance approaches, the sound waves reaching you are squashed together, so you hear a higher pitch. Once it has passed, they're stretched, and the pitch falls.

## The Doppler formula for sound

For sound travelling at speed \(v\) through still air, a source emitting frequency \(f\) is heard at frequency \(f'\):

\[ f' = f \, \frac{v + v_o}{v - v_s} \]

- \(v\) is the speed of sound (about 343 m/s in air at 20 °C).
- \(v_o\) is the observer's speed **towards** the source.
- \(v_s\) is the source's speed **towards** the observer.

If either one moves away instead, flip the sign of its speed. A quick check: when things approach, the fraction is greater than 1, so the frequency goes up.

## Worked example: an ambulance siren

An ambulance siren emits 700 Hz and the ambulance drives at 30 m/s (about 67 mph). You stand still at the roadside. What do you hear as it approaches, and as it leaves?

**Approaching** (\(v_o = 0\), \(v_s = +30\)):

\[ f' = 700 \times \frac{343}{343 - 30} = 700 \times \frac{343}{313} \approx 767\ \text{Hz} \]

**Moving away** (\(v_s = -30\)):

\[ f' = 700 \times \frac{343}{343 + 30} = 700 \times \frac{343}{373} \approx 644\ \text{Hz} \]

So the pitch drops by about 123 Hz as it passes. That's roughly a two-semitone fall, which is why the effect is so easy to hear.

## The Doppler effect for light: redshift and blueshift

Light is a wave too, so it shifts in the same way. Light from an object moving away is stretched towards longer, redder wavelengths: **redshift**. Light from an approaching object shifts towards blue: **blueshift**.

For speeds much less than the speed of light \(c\), the fractional shift is approximately

\[ z = \frac{\Delta\lambda}{\lambda} \approx \frac{v}{c} \]

where \(v\) is the speed away from us. (At speeds close to \(c\) you need the relativistic formula from [the theory of relativity](/guides/theory-of-relativity-explained).)

In 1929 Edwin Hubble showed that distant galaxies are redshifted, and that more distant galaxies are generally moving away faster. That observation became key evidence that the universe is expanding. Strictly, the redshift of distant galaxies is caused by the expansion of space itself rather than ordinary motion, but the Doppler picture is the usual way it's introduced.

## Where the Doppler effect is used

- **Police speed guns** bounce radio or laser pulses off a car and measure the frequency shift.
- **Weather radar** uses Doppler shifts to see wind moving inside storms.
- **Medical ultrasound** measures blood flow speed in arteries and through the heart.
- **Astronomers** detect planets around other stars from the tiny back-and-forth Doppler wobble they cause in the star's light.
- **Bats** use echoes, including frequency shifts, to track moving prey.

## Common mistakes

- **Thinking the source changes its frequency.** It doesn't; only the observed frequency changes.
- **Confusing loudness with pitch.** An approaching siren gets louder *and* higher, but the Doppler effect is about pitch.
- **Getting signs wrong.** Always ask: are they getting closer? Then the heard frequency must be higher.
- **Assuming the pitch slides steadily.** For a source passing close by, the pitch is almost constant on approach, drops quickly as it passes, then stays almost constant again.

## Who discovered the Doppler effect?

The Austrian physicist Christian Doppler proposed the effect in 1842, in a paper about the colours of double stars. In 1845 the Dutch scientist C. H. D. Buys Ballot tested it with sound: musicians played a steady note on a moving train near Utrecht, while listeners with good pitch noted the change. Hippolyte Fizeau independently worked out the effect for light in 1848, which is why it's sometimes called the Doppler–Fizeau effect in France.

You can explore the physics of waves and light with AI portrayals of [James Clerk Maxwell](/app/c/james-clerk-maxwell) and other [Physics tutors](/app/explore?tag=Physics).

## Practice problems

Take the speed of sound as 343 m/s.

1. A car with a 400 Hz horn drives towards you at 25 m/s while you stand still. What frequency do you hear?
   **Answer:** \(f' = 400 \times \dfrac{343}{343 - 25} \approx 431\ \text{Hz}\).
2. The same car drives away from you at 25 m/s. What do you hear now?
   **Answer:** The source moves away, so its speed changes sign: \(f' = 400 \times \dfrac{343}{343 + 25} \approx 373\ \text{Hz}\). The pitch drops by nearly 60 Hz as the car passes.
3. You cycle at 15 m/s towards a stationary alarm sounding at 500 Hz. What frequency reaches you?
   **Answer:** Now the observer moves: \(f' = 500 \times \dfrac{343 + 15}{343} \approx 522\ \text{Hz}\).
4. Light from a distant galaxy is redshifted by \(z = 0.01\), meaning every wavelength is stretched by 1%. Roughly how fast is it moving away?
   **Answer:** For small redshifts, \(v \approx cz = 3 \times 10^5\ \text{km/s} \times 0.01 = 3{,}000\ \text{km/s}\).

## A step-by-step method

Most Doppler problems go wrong on signs, not arithmetic. Use the same routine every time:

1. Write down \(f\), \(v\), and the speeds of the source and the observer.
2. Decide for each one: is it moving **towards** the other, or **away**?
3. Towards means its speed is added on top for the observer and subtracted underneath for the source. Away means the opposite.
4. Before calculating, predict whether the pitch should rise or fall.
5. Calculate, then check the answer matches your prediction.

If you predicted a higher pitch and got a lower one, a sign is flipped.

## Practise it with an AI tutor

> "Give me three Doppler problems: one with a moving source, one with a moving observer, one with both. Make me choose the signs before calculating."
>
> "Explain redshift as if I'm 14, then ask me why it suggests the universe is expanding."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the sound and waves chapters of OpenStax College Physics. The siren example was checked numerically, and the history follows Britannica's accounts of Christian Doppler and Buys Ballot.",
  faq: [
    {
      q: "What is the Doppler effect in simple terms?",
      a: "It's the change in pitch or frequency you notice when a wave source moves towards or away from you. Approaching sources sound higher; receding ones sound lower.",
    },
    {
      q: "Why does a siren change pitch when it passes?",
      a: "As the ambulance approaches, its sound waves are squeezed together, raising the frequency you hear. After it passes, the waves are stretched, lowering the frequency.",
    },
    {
      q: "What is the formula for the Doppler effect?",
      a: "For sound: f' = f(v + v_o)/(v − v_s), where v is the speed of sound, v_o is the observer's speed towards the source and v_s is the source's speed towards the observer.",
    },
    {
      q: "What is redshift?",
      a: "Redshift is the Doppler-like stretching of light from objects moving away from us, which shifts it towards longer, redder wavelengths.",
    },
    {
      q: "Does the Doppler effect work with light?",
      a: "Yes. Light from approaching objects is blueshifted and light from receding objects is redshifted. Astronomers use this to measure stars' and galaxies' motion.",
    },
    {
      q: "Who discovered the Doppler effect?",
      a: "Christian Doppler, an Austrian physicist, proposed it in 1842. Buys Ballot confirmed it for sound in 1845 using musicians on a train.",
    },
  ],
  sources: [
    {
      label: "OpenStax College Physics: The Doppler effect",
      url: "https://openstax.org/details/books/college-physics-2e",
    },
    { label: "Britannica: Doppler effect", url: "https://www.britannica.com/science/Doppler-effect" },
    {
      label: "Britannica: Christian Doppler",
      url: "https://www.britannica.com/biography/Christian-Doppler",
    },
  ],
  related: ["what-is-a-wave", "theory-of-relativity-explained", "physics-formulas"],
};
