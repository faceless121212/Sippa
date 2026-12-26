import type { Guide } from "./types";

export const physicsFormulas: Guide = {
  slug: "physics-formulas",
  kind: "explainer",
  title: "Physics Formulas: The Complete Cheat Sheet (With Examples)",
  seoTitle: "Physics Formulas Cheat Sheet: Every Key Equation",
  description:
    "Every key physics formula in one place: motion, forces, energy, waves, electricity, heat and modern physics, with what each symbol means and when to use it.",
  keyword: "physics formulas",
  keywords: [
    "physics formulas",
    "physics formula sheet",
    "physics equations",
    "basic physics formulas",
    "physics cheat sheet",
    "kinematics equations",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A clean, organised sheet of the formulas you'll actually use in school and early university physics, with every symbol explained and a note on when each one applies.",
  body: String.raw`
## How to use this physics formula sheet

Physics formulas are short sentences about how the world behaves. Each one only holds under certain conditions, and most mistakes come from using the right formula in the wrong situation. So for every group below you get the formulas, what the symbols mean, and the conditions. Units are SI throughout: metres, kilograms, seconds, newtons, joules.

One habit pays off more than memorising: **check units**. If you're solving for a speed and your answer comes out in joules, something went wrong before you got there.

## Motion (kinematics)

These four equations describe motion in a straight line **with constant acceleration**. They don't apply when acceleration changes, for example when air resistance builds up with speed.

| Formula | Use it when you don't know… |
|---|---|
| \(v = u + at\) | displacement \(s\) |
| \(s = ut + \tfrac{1}{2}at^2\) | final velocity \(v\) |
| \(v^2 = u^2 + 2as\) | time \(t\) |
| \(s = \tfrac{1}{2}(u + v)t\) | acceleration \(a\) |

Here \(u\) is the initial velocity, \(v\) the final velocity, \(a\) the acceleration, \(t\) the time and \(s\) the displacement. Average speed is simply distance over time:

\[ \bar{v} = \frac{\Delta s}{\Delta t} \]

For [projectile motion](/guides/projectile-motion), use these equations separately for the horizontal direction (\(a = 0\)) and the vertical direction (\(a = -g\), with \(g \approx 9.81\ \text{m/s}^2\)).

## Forces and Newton's laws

| Formula | Meaning |
|---|---|
| \(F = ma\) | Newton's second law: net force equals mass times acceleration |
| \(W = mg\) | weight (a force, in newtons) |
| \(f \le \mu N\) | friction is at most the coefficient times the normal force |
| \(F = -kx\) | Hooke's law for springs |
| \(F = G\dfrac{m_1 m_2}{r^2}\) | Newton's law of gravitation, \(G = 6.674\times10^{-11}\ \text{N·m}^2/\text{kg}^2\) |
| \(F_c = \dfrac{mv^2}{r}\) | centripetal force for circular motion |
| \(\tau = rF\sin\theta\) | [torque](/guides/what-is-torque) |

Remember that \(F = ma\) uses the **net** force. Drawing a [free body diagram](/guides/free-body-diagrams) first is the fastest way to get the net force right.

## Momentum and energy

| Formula | Meaning |
|---|---|
| \(p = mv\) | [momentum](/guides/what-is-momentum) |
| \(J = F\Delta t = \Delta p\) | impulse equals change in momentum |
| \(KE = \tfrac{1}{2}mv^2\) | kinetic energy |
| \(PE = mgh\) | gravitational potential energy near Earth's surface |
| \(PE = \tfrac{1}{2}kx^2\) | elastic potential energy in a spring |
| \(W = Fd\cos\theta\) | work done by a force |
| \(P = \dfrac{W}{t} = Fv\) | power |
| \(\eta = \dfrac{\text{useful output}}{\text{total input}}\) | efficiency |

Momentum is conserved in every collision when no outside force acts. Kinetic energy is only conserved in elastic collisions. Total [energy](/guides/what-is-energy) is always conserved, though some of it may turn into heat and sound.

## Waves and oscillations

| Formula | Meaning |
|---|---|
| \(v = f\lambda\) | wave speed equals frequency times wavelength |
| \(T = \dfrac{1}{f}\) | period and frequency |
| \(T = 2\pi\sqrt{\dfrac{m}{k}}\) | mass on a spring ([simple harmonic motion](/guides/simple-harmonic-motion)) |
| \(T = 2\pi\sqrt{\dfrac{L}{g}}\) | simple pendulum, small swings only |
| \(n = \dfrac{c}{v}\) | refractive index |
| \(n_1\sin\theta_1 = n_2\sin\theta_2\) | Snell's law of refraction |

## Electricity and magnetism

| Formula | Meaning |
|---|---|
| \(V = IR\) | Ohm's law |
| \(P = IV = I^2R = \dfrac{V^2}{R}\) | electrical power |
| \(Q = It\) | charge equals current times time |
| \(R = R_1 + R_2 + \dots\) | resistors in series |
| \(\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots\) | resistors in parallel |
| \(F = k\dfrac{q_1 q_2}{r^2}\) | Coulomb's law, \(k \approx 8.99\times10^9\ \text{N·m}^2/\text{C}^2\) |
| \(F = qvB\sin\theta\) | force on a moving charge in a magnetic field |
| \(F = BIL\sin\theta\) | force on a current-carrying wire |

The deeper story, that electricity, magnetism and light are one phenomenon, is told by Maxwell's equations. Faraday found electromagnetic induction experimentally, and Maxwell wrote the mathematics.

## Heat and thermodynamics

| Formula | Meaning |
|---|---|
| \(Q = mc\Delta T\) | heat needed to change temperature |
| \(Q = mL\) | heat for a change of state (latent heat) |
| \(PV = nRT\) | ideal gas law, \(R = 8.314\ \text{J/(mol·K)}\) |
| \(\Delta U = Q - W\) | first law of thermodynamics (W = work done by the system) |

Always use kelvin in the gas law: \(T(\text{K}) = T(^\circ\text{C}) + 273.15\).

## Modern physics

| Formula | Meaning |
|---|---|
| \(E = hf = \dfrac{hc}{\lambda}\) | energy of a photon ([Planck's constant](/guides/plancks-constant)) |
| \(KE_{\max} = hf - \phi\) | photoelectric effect |
| \(\lambda = \dfrac{h}{p}\) | de Broglie wavelength |
| \(E = mc^2\) | mass–energy equivalence ([relativity](/guides/theory-of-relativity-explained)) |
| \(N = N_0\left(\tfrac{1}{2}\right)^{t/t_{1/2}}\) | radioactive decay |

## A worked example

A car of mass 1,000 kg accelerates from rest at \(2\ \text{m/s}^2\) for 10 s. How fast is it going, how far has it gone, and how much kinetic energy does it have?

1. Velocity: \(v = u + at = 0 + 2 \times 10 = 20\ \text{m/s}\).
2. Distance: \(s = ut + \tfrac{1}{2}at^2 = 0 + \tfrac{1}{2}(2)(10^2) = 100\ \text{m}\).
3. Kinetic energy: \(KE = \tfrac{1}{2}(1000)(20^2) = 200{,}000\ \text{J} = 200\ \text{kJ}\).
4. Check: the net force is \(F = ma = 2{,}000\ \text{N}\), and work \(= Fs = 2{,}000 \times 100 = 200{,}000\ \text{J}\). It matches the kinetic energy, as the work–energy theorem says it should.

## Common mistakes

- Using the constant-acceleration equations when acceleration isn't constant.
- Mixing up mass (kg) and weight (N).
- Forgetting that velocity, force and momentum are [vectors](/guides/what-is-a-vector) with directions and signs.
- Using degrees in a calculator set to radians, or the other way round.
- Plugging in Celsius where a formula needs kelvin.

## Who gave us these formulas

Most of classical mechanics comes from Isaac Newton's *Principia* (1687), built on Galileo's experiments with falling bodies and Kepler's laws of planetary motion. Faraday and Maxwell gave us electromagnetism in the 1800s, and Planck and Einstein started modern physics around 1900. You can learn each of these topics from an AI portrayal of the person who discovered it with our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

Formula sheets help you recall equations. Understanding them takes practice. Try prompts like these:

> "Give me five constant-acceleration problems. Don't tell me which formula to use: ask me what I know and what I'm looking for, then let me pick."
>
> "Here's my answer to a projectile problem. Check my units at every step before you check the numbers."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Compiled from standard introductory physics references (OpenStax University Physics and College Physics). Constants are rounded CODATA values from NIST, and the worked example was checked numerically.",
  faq: [
    {
      q: "What are the most important physics formulas?",
      a: "For most courses: the constant-acceleration equations, F = ma, kinetic energy ½mv², potential energy mgh, momentum p = mv, wave speed v = fλ, Ohm's law V = IR and power P = IV.",
    },
    {
      q: "Do I need to memorise physics formulas?",
      a: "Many exams provide a formula sheet, so understanding when each formula applies matters more than memorising it. Check your exam board's data booklet.",
    },
    {
      q: "What are the four kinematic equations?",
      a: "v = u + at, s = ut + ½at², v² = u² + 2as and s = ½(u + v)t. They only apply when acceleration is constant.",
    },
    {
      q: "What is the formula for force?",
      a: "Newton's second law: net force F equals mass m times acceleration a, F = ma. Force is measured in newtons (1 N = 1 kg·m/s²).",
    },
    {
      q: "What is the formula for energy?",
      a: "It depends on the type: kinetic energy is ½mv², gravitational potential energy is mgh, photon energy is hf, and mass–energy is E = mc².",
    },
    {
      q: "How do I know which physics formula to use?",
      a: "List what you know and what you need, check the conditions (is acceleration constant? is the collision elastic?), then choose the formula that links your knowns to your unknown.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "NIST: Fundamental physical constants", url: "https://physics.nist.gov/cuu/Constants/" },
    { label: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics" },
  ],
  related: ["how-to-study-physics", "projectile-motion", "what-is-energy"],
};
