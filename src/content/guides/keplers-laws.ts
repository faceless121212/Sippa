import type { Guide } from "./types";

export const keplersLaws: Guide = {
  slug: "keplers-laws",
  kind: "explainer",
  title: "Kepler's Laws of Planetary Motion Explained",
  seoTitle: "Kepler's Laws of Planetary Motion, Explained Simply",
  description:
    "Kepler's three laws of planetary motion explained simply: elliptical orbits, equal areas and T² ∝ a³, with a worked Mars example and how Newton explained them.",
  keyword: "kepler's laws",
  keywords: [
    "kepler's laws",
    "kepler's laws of planetary motion",
    "kepler's third law",
    "kepler's second law",
    "law of ellipses",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Three short rules, found from years of naked-eye observations, describe how every planet moves. Here they are, with the maths and the story behind them.",
  body: String.raw`
## What are Kepler's laws?

For two thousand years, astronomers assumed planets moved in perfect circles. Johannes Kepler spent years trying to make circles fit the data for Mars. They wouldn't. What he found instead became three laws that still describe planets, moons, comets and satellites today.

**Kepler's laws of planetary motion state that (1) planets move in ellipses with the Sun at one focus, (2) a line from the Sun to a planet sweeps out equal areas in equal times, and (3) the square of a planet's orbital period is proportional to the cube of its average distance from the Sun.**

## The first law: orbits are ellipses

An ellipse is a stretched circle. Draw one by pinning a loop of string at two points, called the **foci**, and tracing around them with a pencil held taut against the string.

Kepler's first law says each planet's orbit is an ellipse with the Sun at **one focus**. The other focus is empty.

Most planetary orbits are only slightly stretched. Earth's eccentricity (a measure of stretch, from 0 for a circle towards 1 for a very long ellipse) is about 0.017. Earth is about 147 million km from the Sun at its closest, in early January, and about 152 million km at its furthest, in early July. Seasons are caused by Earth's tilt, not this small change in distance. Comets, by contrast, can have very elongated orbits.

## The second law: equal areas in equal times

Imagine a line joining the Sun to a planet. As the planet moves, the line sweeps out an area like a slice of pie. Kepler's second law says the line sweeps out **equal areas in equal times**.

The consequence: a planet moves **fastest when it's closest to the Sun** (perihelion) and slowest when it's furthest away (aphelion). Near the Sun, the slice is short and wide; far away, it's long and thin, but the areas match.

In modern terms, the second law is a consequence of conservation of angular momentum.

## The third law: T² ∝ a³

Kepler's third law links how long a planet takes to orbit, its period \(T\), with the size of its orbit, its semi-major axis \(a\) (half the longest diameter of the ellipse, roughly its average distance from the Sun):

\[ T^2 \propto a^3 \]

If you measure \(T\) in Earth years and \(a\) in astronomical units (AU, the average Earth–Sun distance), the constant is 1 for anything orbiting the Sun:

\[ T^2 = a^3 \]

Earth checks out trivially: \(1^2 = 1^3\).

## Worked example: how long is a year on Mars?

Mars orbits at an average distance of about 1.524 AU. What is its orbital period?

1. Use \(T^2 = a^3\), so \(T = a^{3/2}\).
2. Substitute: \(T = 1.524^{1.5}\).
3. \(1.524^3 \approx 3.540\), and \(\sqrt{3.540} \approx 1.881\).

So a Martian year is about **1.88 Earth years**, or roughly 687 days, which matches observations.

Try Jupiter at 5.203 AU: \(5.203^{1.5} \approx 11.86\) years. Again, it matches.

## Newton explains Kepler

Kepler described *how* planets move, but not *why*. In 1687 [Isaac Newton](/app/c/isaac-newton) showed that all three laws follow from his laws of motion and his law of universal [gravitation](/guides/what-is-gravity). An inverse-square force always produces elliptical (or other conic-section) orbits.

Newton also gave the third law its full form:

\[ T^2 = \frac{4\pi^2}{G(M + m)}\, a^3 \]

where \(M\) is the mass of the central body, \(m\) the orbiting body and \(G\) the gravitational constant. Usually \(m\) is tiny compared with \(M\) and can be ignored. This version works for any orbiting system: moons around Jupiter, satellites around Earth, or stars orbiting the black hole at the centre of the galaxy. Astronomers use it to **weigh** objects. Measure a moon's period and orbit size, and you can calculate the planet's mass.

## Common mistakes

- **Putting the Sun at the centre of the ellipse.** It sits at a focus, which is off-centre.
- **Thinking seasons come from the elliptical orbit.** They come from Earth's 23.4° axial tilt.
- **Using the wrong units in \(T^2 = a^3\).** The simple version only works with years and AU, for objects orbiting the Sun.
- **Thinking planets move at constant speed.** The second law says they speed up near the Sun.

## Who discovered Kepler's laws?

[Johannes Kepler](/app/c/johannes-kepler) was a German mathematician and astronomer who worked as assistant to the Danish astronomer Tycho Brahe in Prague. Tycho had collected the most precise naked-eye observations of the planets ever made. After Tycho's death in 1601, Kepler used his data on Mars to find the first two laws, published in *Astronomia nova* in 1609. He published the third law in *Harmonices mundi* in 1619.

Kepler's ellipses were a decisive argument for a Sun-centred system, alongside [Galileo Galilei](/app/c/galileo-galilei)'s telescope observations from 1609 onwards. You can ask AI portrayals of Kepler, Galileo and Newton about this in our [Physics tutors](/app/explore?tag=Physics).

## Practice problems

For anything orbiting the Sun, the third law becomes \(T^2 = a^3\) with \(T\) in years and \(a\) in astronomical units (AU).

1. A planet orbits the Sun at an average distance of 4 AU. How long is its year?
   **Answer:** \(T^2 = 4^3 = 64\), so \(T = 8\) years.
2. Jupiter takes 11.86 years to orbit the Sun. How far from the Sun is it?
   **Answer:** \(a = T^{2/3} = 11.86^{2/3} \approx 5.20\ \text{AU}\).
3. Halley's Comet returns about every 76 years. What is the semi-major axis of its orbit?
   **Answer:** \(a = 76^{2/3} \approx 17.9\ \text{AU}\). Its very stretched ellipse carries it from inside Venus's orbit out beyond Neptune's.
4. Is Earth moving faster in early January or early July?
   **Answer:** Early January. Earth is closest to the Sun (perihelion) then, and by the second law it moves fastest when it is closest, at about 30.3 km/s compared with about 29.3 km/s at aphelion in July.

## Kepler's laws beyond the solar system

Kepler worked out his laws for the planets, but they apply to anything in orbit around a much heavier body:

- **Satellites.** A geostationary satellite has to orbit once per day, and the third law fixes its height: about 42,000 km from Earth's centre, roughly 35,800 km above the surface.
- **Exoplanets.** When astronomers measure how often a planet passes in front of its star, the third law, in Newton's form, tells them how far the planet is from its star and whether it could be in the "habitable zone".
- **Weighing stars and black holes.** Measuring the orbits of stars near the centre of our galaxy and applying Kepler's third law showed there is about 4 million Suns' worth of mass packed into a tiny region, the black hole Sagittarius A*.

## Practise it with an AI tutor

> "Give me the orbital radius of three planets in AU and ask me to predict their periods using Kepler's third law. Check my arithmetic."
>
> "Explain Kepler's second law with a diagram described in words, then ask me where a comet moves fastest and why."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the gravitation chapter of OpenStax University Physics and OpenStax Astronomy. The Mars and Jupiter examples were checked numerically, and the history follows Britannica's account of Kepler and Tycho Brahe.",
  faq: [
    {
      q: "What are Kepler's three laws in simple terms?",
      a: "Planets orbit in ellipses with the Sun at one focus; they move faster when closer to the Sun (equal areas in equal times); and planets further out take much longer to orbit (T² ∝ a³).",
    },
    {
      q: "What is Kepler's third law formula?",
      a: "T² ∝ a³. With T in Earth years and a in astronomical units, T² = a³ for anything orbiting the Sun.",
    },
    {
      q: "What does Kepler's second law mean?",
      a: "A line from the Sun to a planet sweeps out equal areas in equal times, so the planet moves fastest at its closest point to the Sun.",
    },
    {
      q: "Why are orbits elliptical?",
      a: "Newton showed that an inverse-square gravitational force produces elliptical orbits. A circle is just a special ellipse with zero eccentricity.",
    },
    {
      q: "When did Kepler discover his laws?",
      a: "Kepler published the first two laws in Astronomia nova in 1609 and the third in Harmonices mundi in 1619, using Tycho Brahe's observations.",
    },
    {
      q: "Do Kepler's laws apply to satellites?",
      a: "Yes. They apply to any object orbiting a much more massive body, including moons and artificial satellites, with Newton's form of the third law.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Kepler's laws of planetary motion",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "OpenStax Astronomy 2e", url: "https://openstax.org/details/books/astronomy-2e" },
    {
      label: "Britannica: Kepler's laws of planetary motion",
      url: "https://www.britannica.com/science/Keplers-laws-of-planetary-motion",
    },
  ],
  related: ["what-is-gravity", "famous-physicists", "what-is-calculus"],
};
