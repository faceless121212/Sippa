import type { Guide } from "./types";

export const simpleHarmonicMotion: Guide = {
  slug: "simple-harmonic-motion",
  kind: "explainer",
  title: "Simple Harmonic Motion Explained: Springs, Pendulums and Formulas",
  seoTitle: "Simple Harmonic Motion Explained (Formulas + Examples)",
  description:
    "Simple harmonic motion explained clearly: what makes motion 'harmonic', the key equations for springs and pendulums, and a fully worked example.",
  keyword: "simple harmonic motion",
  keywords: [
    "simple harmonic motion",
    "simple harmonic motion formula",
    "shm physics",
    "period of a pendulum",
    "mass spring system",
    "what is simple harmonic motion",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "From a swinging pendulum to a vibrating guitar string, simple harmonic motion is the pattern behind almost every oscillation in nature. Here's how it works and how to calculate it.",
  body: String.raw`
## What is simple harmonic motion?

**Simple harmonic motion (SHM) is a back-and-forth motion in which the restoring force is proportional to the displacement from equilibrium and points back toward it.** In symbols:

\[ F = -kx \]

The minus sign says the force always pulls back toward the middle. The further you pull something away, the harder it is pulled back. That one rule produces a smooth, repeating, sine-wave motion.

## The intuition: why things oscillate

Hang a mass on a spring and pull it down. Let go, and the spring pulls it up. As it passes the middle (the equilibrium position) it's moving fastest, so it overshoots. Now the spring pushes it back down, it overshoots again, and the cycle repeats.

At the ends of the motion the mass stops for an instant, and the force and acceleration are largest. At the middle the force is zero but the speed is greatest. Energy swaps back and forth between elastic potential energy at the ends and kinetic energy in the middle.

Many systems behave this way, at least for small movements: pendulums, springs, atoms in a crystal, the air in an organ pipe, even tall buildings swaying in the wind.

## The key equations

Displacement over time follows a cosine (or sine) wave:

\[ x(t) = A\cos(\omega t + \phi) \]

Here \(A\) is the amplitude (the maximum displacement), \(\omega\) the angular frequency in rad/s, and \(\phi\) the phase, which depends on where the motion starts.

The defining property is that acceleration is proportional to displacement and opposite in sign:

\[ a = -\omega^2 x \]

Period, frequency and angular frequency are linked by:

\[ T = \frac{2\pi}{\omega} = \frac{1}{f} \]

The maximum speed and acceleration are:

\[ v_{\max} = A\omega \qquad a_{\max} = A\omega^2 \]

### Mass on a spring

For a mass \(m\) on a spring with stiffness \(k\):

\[ \omega = \sqrt{\frac{k}{m}} \qquad T = 2\pi\sqrt{\frac{m}{k}} \]

### Simple pendulum

For a pendulum of length \(L\), at small angles (below about 15°):

\[ T = 2\pi\sqrt{\frac{L}{g}} \]

The period of a pendulum doesn't depend on its mass or, for small swings, on its amplitude. According to a famous story, Galileo noticed that a swinging cathedral lamp kept the same rhythm whether it swung widely or narrowly. Christiaan Huygens later used this to build the first accurate pendulum clocks in 1656.

## Worked example: a mass on a spring

A 0.5 kg mass hangs on a spring with \(k = 200\) N/m. It is pulled 5 cm below equilibrium and released. Find the period, the frequency, the maximum speed and the maximum acceleration.

1. Angular frequency: \(\omega = \sqrt{k/m} = \sqrt{200/0.5} = \sqrt{400} = 20\ \text{rad/s}\).
2. Period: \(T = 2\pi/\omega = 2\pi/20 \approx 0.314\ \text{s}\).
3. Frequency: \(f = 1/T \approx 3.18\ \text{Hz}\), so just over three bounces a second.
4. Maximum speed (at equilibrium): \(v_{\max} = A\omega = 0.05 \times 20 = 1.0\ \text{m/s}\).
5. Maximum acceleration (at the ends): \(a_{\max} = A\omega^2 = 0.05 \times 400 = 20\ \text{m/s}^2\), about twice \(g\).

**Pendulum check:** a 1 m pendulum has \(T = 2\pi\sqrt{1/9.81} \approx 2.01\ \text{s}\). That's why a "seconds pendulum", which takes one second per swing in each direction, is almost exactly a metre long.

## Energy in SHM

With no friction, the total energy stays constant:

\[ E = \tfrac{1}{2}kA^2 = \tfrac{1}{2}mv^2 + \tfrac{1}{2}kx^2 \]

In the example above, \(E = \tfrac{1}{2}(200)(0.05^2) = 0.25\ \text{J}\). At the middle, all 0.25 J is kinetic: \(\tfrac{1}{2}(0.5)(1.0^2) = 0.25\ \text{J}\), which agrees. In the real world friction slowly drains this energy, and the oscillation is **damped**.

## Common mistakes

- **Thinking a heavier pendulum swings slower.** It doesn't: the period depends only on \(L\) and \(g\).
- **Using the pendulum formula for big swings.** It's only accurate for small angles. Large swings take slightly longer.
- **Mixing up \(f\) and \(\omega\).** \(\omega = 2\pi f\). Using one where the other belongs puts you off by a factor of about 6.28.
- **Getting the extremes backwards.** Speed is maximum at equilibrium; acceleration is maximum at the turning points.
- **Calculator in degrees** when evaluating \(\cos(\omega t)\), which needs radians.

## A short history

Galileo studied pendulums in the early 1600s. Robert Hooke described the spring law \(F = -kx\) in 1678 (as the Latin anagram "ut tensio, sic vis", "as the extension, so the force"), and Huygens worked out the mathematics of pendulum clocks. Newton's laws made it possible to derive SHM from first principles. The same equation now underpins everything from quartz watches to quantum harmonic oscillators.

Work through oscillations with AI portrayals of Galileo or Newton in our [Physics tutors](/app/explore?tag=Physics).

## Practice problems

1. A 0.5 kg mass hangs on a spring with \(k = 200\ \text{N/m}\). What are its angular frequency and period?
   **Answer:** \(\omega = \sqrt{k/m} = \sqrt{400} = 20\ \text{rad/s}\), and \(T = 2\pi/\omega \approx 0.314\ \text{s}\).
2. What is the period of a simple pendulum 1.0 m long?
   **Answer:** \(T = 2\pi\sqrt{L/g} = 2\pi\sqrt{1.0/9.81} \approx 2.01\ \text{s}\). A "seconds pendulum", which ticks once per second each way, is about 1 m long for exactly this reason.
3. The spring in problem 1 is pulled 0.05 m from equilibrium and released. What are the maximum speed and the maximum acceleration?
   **Answer:** \(v_{max} = A\omega = 0.05 \times 20 = 1\ \text{m/s}\), and \(a_{max} = A\omega^2 = 0.05 \times 400 = 20\ \text{m/s}^2\).
4. If you make the mass on a spring four times heavier, what happens to the period?
   **Answer:** \(T \propto \sqrt{m}\), so the period doubles.

## Where you see SHM

Simple harmonic motion is a model, but it describes a surprising amount of the world:

- **Clocks.** Pendulum clocks and the quartz crystal in a watch both rely on an oscillation whose period does not depend on the amplitude.
- **Music.** A guitar string, a tuning fork and the air in a flute all vibrate in close to simple harmonic motion, which is why they produce clean, steady pitches.
- **Buildings and cars.** Engineers model skyscrapers swaying in the wind and car suspensions as springs with damping, then tune them so oscillations die away quickly.
- **Atoms and molecules.** Chemical bonds behave like tiny springs, and their vibration frequencies are what infrared spectroscopy measures.

Any system pulled back towards equilibrium by a force proportional to its displacement will behave this way, at least for small swings.

## Practise it with an AI tutor

> "Give me an SHM problem about a mass on a spring. Ask me to predict where the speed and acceleration are largest before I calculate anything."
>
> "Explain why the period of a pendulum doesn't depend on its mass, then quiz me to check I really got it."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard derivations in OpenStax University Physics (oscillations chapter). The worked example values were checked numerically.",
  faq: [
    {
      q: "What is simple harmonic motion in simple terms?",
      a: "A repeating back-and-forth motion where the pull back toward the middle grows in proportion to how far the object is from the middle, like a mass bouncing on a spring.",
    },
    {
      q: "What is the formula for simple harmonic motion?",
      a: "x(t) = A cos(ωt + φ), with acceleration a = −ω²x. For a spring ω = √(k/m); for a pendulum the period is T = 2π√(L/g).",
    },
    {
      q: "Does the mass of a pendulum affect its period?",
      a: "No. For small swings the period depends only on the length of the pendulum and the gravitational field strength g.",
    },
    {
      q: "Where is velocity maximum in SHM?",
      a: "At the equilibrium (middle) position. Velocity is zero at the turning points, where acceleration is largest.",
    },
    {
      q: "What are examples of simple harmonic motion?",
      a: "A mass on a spring, a pendulum at small angles, a vibrating tuning fork, a guitar string, and atoms vibrating in a solid are all close to SHM.",
    },
    {
      q: "What is the difference between SHM and damped oscillation?",
      a: "Ideal SHM keeps the same amplitude forever. In damped oscillation, friction or air resistance removes energy so the amplitude shrinks over time.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Oscillations",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    {
      label: "Britannica: Simple harmonic motion",
      url: "https://www.britannica.com/science/simple-harmonic-motion",
    },
    {
      label: "Khan Academy: Simple harmonic motion",
      url: "https://www.khanacademy.org/science/physics/mechanical-waves-and-sound",
    },
  ],
  related: ["physics-formulas", "what-is-energy", "how-to-study-physics"],
};
