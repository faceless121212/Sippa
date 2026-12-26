import type { Guide } from "./types";

export const quantumPhysicsForBeginners: Guide = {
  slug: "quantum-physics-for-beginners",
  kind: "explainer",
  title: "Quantum Physics for Beginners: The Key Ideas Without the Hype",
  seoTitle: "Quantum Physics for Beginners: Key Ideas Explained",
  description:
    "Quantum physics for beginners: quanta, photons, wave-particle duality, uncertainty and superposition explained simply, with a worked photon-energy example.",
  keyword: "quantum physics for beginners",
  keywords: [
    "quantum physics for beginners",
    "quantum physics explained",
    "quantum mechanics for beginners",
    "wave-particle duality",
    "heisenberg uncertainty principle",
    "superposition",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Quantum physics has a reputation for being impossible. The core ideas fit on one page, and you can calculate with them using school maths. Here's where to start.",
  body: String.raw`
## What is quantum physics?

**Quantum physics is the science of the very small: it describes how atoms, electrons and light behave, and it says energy comes in tiny fixed packets called quanta.**

At everyday scales, energy seems to vary smoothly: a ball can roll at any speed. Zoom down to atoms, and that breaks. An electron in an atom can only have certain energies, and light is absorbed and emitted in lumps. Quantum physics is the set of rules for that world. It is also the most precisely tested theory in science, and the reason lasers, LEDs, MRI scanners, solar panels and the chips in your phone work.

## The intuition: a staircase, not a ramp

Picture a ramp and a staircase. On a ramp you can stand at any height. On a staircase you can only stand on the steps. In classical physics, energy is a ramp. In quantum physics, energy inside an atom is a staircase. An electron can jump between steps, but it can't sit between them.

When an electron drops down a step, the energy it loses leaves as one particle of light, a **photon**. A bigger drop means a more energetic photon and a bluer colour. That's why each element glows with its own set of colours: neon signs are red because of neon's particular steps.

## Five key ideas

**1. Energy comes in quanta.** Max Planck proposed in 1900 that light energy is emitted in packets of size

\[ E = hf \]

where \(f\) is the frequency and \(h\) is [Planck's constant](/guides/plancks-constant), exactly \(6.62607015 \times 10^{-34}\ \text{J·s}\).

**2. Light is made of photons.** In 1905 Albert Einstein used Planck's idea to explain the photoelectric effect: shining light on metal knocks out electrons only if each photon has enough energy. Dim blue light can do it; bright red light can't. That only makes sense if light comes in particles.

**3. Wave-particle duality.** Light also behaves as a [wave](/guides/what-is-a-wave): it diffracts and interferes. Louis de Broglie suggested in 1924 that matter does the same, and experiments soon showed electrons forming interference patterns. Every particle has a wavelength \(\lambda = h/p\), where \(p\) is its [momentum](/guides/what-is-momentum).

**4. The uncertainty principle.** Werner Heisenberg showed in 1927 that you can't know both a particle's position and its momentum perfectly at the same time:

\[ \Delta x\,\Delta p \geq \frac{\hbar}{2} \]

This isn't about clumsy instruments. It's built into nature.

**5. Superposition and probability.** Before it is measured, a quantum system can be in a combination of states. Erwin Schrödinger's equation tells you how that combination evolves, and the theory gives *probabilities* for what a measurement will find, not certainties.

## Worked example: the energy of a photon

What is the energy of a photon of green light with wavelength 540 nm?

1. Convert wavelength to frequency using \(c = f\lambda\), so \(E = hf = \dfrac{hc}{\lambda}\).
2. \(E = \dfrac{(6.626 \times 10^{-34})(2.998 \times 10^{8})}{540 \times 10^{-9}} \approx 3.68 \times 10^{-19}\ \text{J}\).
3. In electronvolts (divide by \(1.602 \times 10^{-19}\)): about **2.30 eV**.

A second example: in hydrogen, an electron falling from the second energy level to the first releases \(13.6 \times (1 - \tfrac{1}{4}) = 10.2\ \text{eV}\). That photon has a wavelength of about 122 nm, in the ultraviolet.

## Common misconceptions

- **"Observation means a human looking."** Any interaction that records information, such as a detector or a stray air molecule, counts as a measurement.
- **"Quantum means anything is possible."** Quantum physics is strict. It makes precise predictions, confirmed to many decimal places.
- **"Electrons orbit like little planets."** The neat orbit picture (the Bohr model) is a useful stepping stone, but electrons really occupy fuzzy probability clouds called orbitals.
- **"Entanglement lets you send messages faster than light."** Entangled particles show linked results, but you can't use them to send information faster than light.

## A short history

Planck introduced quanta in 1900 to explain the colours of hot objects. Einstein explained the photoelectric effect in 1905 (it earned him the 1921 Nobel Prize). Ernest Rutherford found the atomic nucleus in 1911, and Niels Bohr built his quantum model of the atom on it in 1913. Heisenberg, Schrödinger, Dirac and Born turned all this into full quantum mechanics between 1925 and 1928.

On Sippa you can ask Max Planck himself why he called his quanta "an act of desperation", or have Rutherford explain the nucleus: both are among the [Physics tutors](/app/explore?tag=Physics).

## How to start learning it

Get comfortable with [energy](/guides/what-is-energy), waves and basic algebra first. Then learn photon energy, energy levels and the photoelectric effect. Only after that move on to wavefunctions and the Schrödinger equation, which need calculus and some [linear algebra](/guides/is-linear-algebra-hard).

## Quantum physics in everyday technology

Quantum physics can sound remote, but much of modern technology depends on it:

- **Transistors and computer chips.** Every processor is built from semiconductors, and how electrons behave in them is a quantum effect described by energy bands.
- **LEDs and lasers.** An LED emits light when electrons drop between energy levels, and the colour is set by the size of that step. Lasers add stimulated emission, an idea Einstein worked out in 1917.
- **Solar panels.** They work by the photoelectric effect: each photon above a threshold energy can free an electron.
- **MRI scanners.** They detect the quantum spin of hydrogen nuclei in your body.
- **Atomic clocks and GPS.** GPS satellites carry atomic clocks that keep time using the precise frequency of an atomic transition.

## Practice problems

Use \(h = 6.626 \times 10^{-34}\ \text{J·s}\) and \(c = 2.998 \times 10^8\ \text{m/s}\).

1. What is the energy of a blue photon with wavelength 450 nm?
   **Answer:** \(E = hc/\lambda \approx 4.41 \times 10^{-19}\ \text{J}\), about 2.76 eV.
2. What is the de Broglie wavelength of an electron (mass \(9.11 \times 10^{-31}\) kg) moving at \(1.0 \times 10^6\) m/s?
   **Answer:** \(\lambda = h/(mv) \approx 7.3 \times 10^{-10}\ \text{m}\), about 0.73 nm, which is comparable to the spacing of atoms in a crystal. That is why electrons diffract.
3. What is the de Broglie wavelength of a 0.145 kg baseball thrown at 40 m/s?
   **Answer:** \(\lambda = h/(mv) \approx 1.1 \times 10^{-34}\ \text{m}\), far too small to ever detect. That is why baseballs don't diffract.
4. In the Bohr model of hydrogen, \(E_n = -13.6\ \text{eV}/n^2\). What is the energy of the \(n = 2\) level?
   **Answer:** \(-13.6/4 = -3.4\ \text{eV}\).

## Practise it with an AI tutor

> "Explain wave-particle duality using the double-slit experiment, one step at a time, and stop to ask me what I'd predict."
>
> "Give me four photon energy problems (E = hf and E = hc/λ) in joules and eV, and check my working."
>
> "I'm a complete beginner. Build me a 4-week plan to understand quantum physics, starting from what I know about waves."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from OpenStax University Physics Vol. 3 (modern physics) and Britannica, with constants from NIST CODATA. The photon and hydrogen calculations were checked with Python.",
  faq: [
    {
      q: "What is quantum physics in simple terms?",
      a: "It's the physics of very small things like atoms and light. Its key idea is that energy comes in tiny fixed packets called quanta.",
    },
    {
      q: "Can a beginner learn quantum physics?",
      a: "Yes. The core ideas (quanta, photons, energy levels, uncertainty) need only algebra. The full mathematics needs calculus and linear algebra later.",
    },
    {
      q: "What is the difference between quantum physics and quantum mechanics?",
      a: "They're often used interchangeably. Quantum mechanics is the specific mathematical theory; quantum physics is the broader field built on it.",
    },
    {
      q: "Who is the father of quantum physics?",
      a: "Max Planck is usually called the father of quantum theory, for introducing energy quanta in 1900. Einstein, Bohr, Heisenberg and Schrödinger also founded it.",
    },
    {
      q: "What is the uncertainty principle?",
      a: "You can't know both a particle's exact position and exact momentum at once: Δx·Δp ≥ ħ/2. It's a property of nature, not of measuring tools.",
    },
    {
      q: "What is quantum physics used for?",
      a: "Lasers, LEDs, transistors and computer chips, solar panels, MRI scanners, atomic clocks and emerging quantum computers all rely on it.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 3: Quantum mechanics",
      url: "https://openstax.org/details/books/university-physics-volume-3",
    },
    {
      label: "NIST CODATA: Planck constant",
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?h",
    },
    {
      label: "Britannica: Quantum mechanics",
      url: "https://www.britannica.com/science/quantum-mechanics-physics",
    },
    {
      label: "Nobel Prize: Albert Einstein, 1921",
      url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
    },
  ],
  related: ["plancks-constant", "theory-of-relativity-explained", "what-is-an-atom"],
};
