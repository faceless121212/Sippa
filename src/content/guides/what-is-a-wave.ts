import type { Guide } from "./types";

export const whatIsAWave: Guide = {
  slug: "what-is-a-wave",
  kind: "explainer",
  title: "What Is a Wave? Types, Parts and the Wave Equation",
  seoTitle: "What Is a Wave? Types, Parts and v = fλ Explained",
  description:
    "What is a wave in physics? Transverse vs longitudinal waves, wavelength, frequency, amplitude and the wave equation v = fλ, with worked examples.",
  keyword: "what is a wave",
  keywords: [
    "what is a wave",
    "wave physics",
    "transverse and longitudinal waves",
    "wave equation",
    "wavelength and frequency",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Sound, light, ocean swells and earthquakes are all waves. Learn what they have in common, the words used to describe them, and the one equation that links them.",
  body: String.raw`
## What is a wave?

Drop a stone in a pond and rings spread outward. A cork floating nearby bobs up and down as the ripples pass, but it doesn't travel across the pond. Something moved outward, but it wasn't the water.

**A wave is a disturbance that transfers energy from one place to another without transferring matter.** The material a wave travels through, if any, just oscillates around its resting position.

## The intuition: a stadium wave

At a sports match, fans stand up and sit down one after another, and a "wave" races around the stadium. No fan leaves their seat. Each person moves only up and down, but the pattern travels the whole way round.

Physical waves work the same way. In a sound wave, air molecules jostle back and forth slightly while the sound itself crosses the room. In an ocean wave, water mostly moves in small circles while the swell can cross an entire ocean.

## Types of waves

### Transverse and longitudinal

- **Transverse waves** make particles move at right angles to the direction the wave travels. Shake one end of a rope up and down and a transverse wave runs along it. Light and other electromagnetic waves are transverse.
- **Longitudinal waves** make particles move back and forth along the direction of travel, creating regions of squashing (**compressions**) and stretching (**rarefactions**). Push and pull one end of a Slinky and you'll see one. Sound is longitudinal.

Some waves are both. Ocean waves and seismic surface waves mix the two motions.

### Mechanical and electromagnetic

- **Mechanical waves** need a medium: sound needs air, water or a solid. That's why there's no sound in space.
- **Electromagnetic waves** (radio, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays) need no medium and all travel at the speed of light in a vacuum, about \(3.00 \times 10^8\ \text{m/s}\).

## The parts of a wave

- **Amplitude**: the maximum displacement from the resting position. Bigger amplitude means more energy: a louder sound or a brighter light.
- **Wavelength** \(\lambda\) (lambda): the distance between two matching points, such as crest to crest, in metres.
- **Frequency** \(f\): how many complete waves pass a point each second, in hertz (Hz).
- **Period** \(T\): the time for one complete wave, in seconds. Period and frequency are reciprocals: \(T = \dfrac{1}{f}\).
- **Wave speed** \(v\): how fast the disturbance travels.

Frequency sets the pitch of a sound and the colour of light. Repeating, back-and-forth motion like this is closely related to [simple harmonic motion](/guides/simple-harmonic-motion).

## The wave equation: v = fλ

Every wave obeys the same relationship:

\[ v = f\lambda \]

In one second, \(f\) waves pass a point, and each is \(\lambda\) long, so the wave travels \(f\lambda\) metres per second.

### Worked example 1: a musical note

The note A above middle C has a frequency of 440 Hz. Sound travels at about 343 m/s in air at 20 °C. What is its wavelength?

1. Rearrange: \(\lambda = \dfrac{v}{f}\).
2. Substitute: \(\lambda = \dfrac{343}{440} \approx 0.78\ \text{m}\).

The sound wave is nearly 80 cm long. Its period is \(\dfrac{1}{440} \approx 0.0023\ \text{s}\).

### Worked example 2: an FM radio station

An FM station broadcasts at 100 MHz (\(1.00 \times 10^8\) Hz). Radio waves travel at the speed of light. What is the wavelength?

\[ \lambda = \frac{3.00 \times 10^8}{1.00 \times 10^8} = 3.0\ \text{m} \]

Going the other way, green light with a wavelength of 500 nm has frequency \(f = \dfrac{3.00 \times 10^8}{500 \times 10^{-9}} = 6.0 \times 10^{14}\ \text{Hz}\).

## What waves do

All waves share a set of behaviours:

- **Reflection**: bouncing off a surface, giving echoes and mirror images.
- **Refraction**: changing speed and direction when entering a new medium, which is why a straw looks bent in water.
- **Diffraction**: spreading out through gaps or around obstacles, which is why you can hear someone round a corner.
- **Interference**: overlapping waves add up, reinforcing each other (constructive) or cancelling out (destructive). Noise-cancelling headphones use destructive interference.

The apparent change in frequency when a wave source moves is the [Doppler effect](/guides/doppler-effect).

## Common mistakes

- **Thinking waves carry matter.** They carry energy; the medium only oscillates in place.
- **Mixing up amplitude and wavelength.** Amplitude is height; wavelength is length along the wave.
- **Thinking frequency changes when a wave enters a new medium.** Frequency stays the same; speed and wavelength change.
- **Forgetting unit prefixes.** Convert MHz, kHz and nm to base units before using \(v = f\lambda\).

## A short history of waves

Christiaan Huygens argued in his *Treatise on Light* (written in 1678, published in 1690) that light is a wave, against [Isaac Newton](/app/c/isaac-newton)'s particle view. Thomas Young's double-slit experiments in the early 1800s showed light interfering like a wave. In the 1860s [James Clerk Maxwell](/app/c/james-clerk-maxwell) predicted that light is an electromagnetic wave, and Heinrich Hertz produced radio waves in the lab in 1887. In the 20th century, quantum physics revealed that light behaves as both a wave and a particle; see [quantum physics for beginners](/guides/quantum-physics-for-beginners).

Ask AI portrayals of Newton and Maxwell to debate the nature of light in our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Give me five v = fλ problems that mix sound and light, with unit prefixes like kHz, MHz and nm. One at a time, please."
>
> "Ask me to classify ten waves as transverse or longitudinal, and explain any I get wrong."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the waves chapters of OpenStax College Physics. Both worked examples were checked numerically, and the history follows Britannica's accounts of Huygens, Young, Maxwell and Hertz.",
  faq: [
    {
      q: "What is a wave in simple terms?",
      a: "A wave is a moving disturbance that carries energy from place to place without carrying matter along with it.",
    },
    {
      q: "What are the two main types of waves?",
      a: "Transverse waves, where particles move at right angles to the wave's direction (like light), and longitudinal waves, where they move along it (like sound).",
    },
    {
      q: "What is the wave equation?",
      a: "v = fλ: wave speed equals frequency times wavelength. It applies to every type of wave.",
    },
    {
      q: "What is the difference between frequency and wavelength?",
      a: "Frequency is how many waves pass a point per second (Hz). Wavelength is the distance between two crests (m). For a fixed speed, higher frequency means shorter wavelength.",
    },
    {
      q: "Is light a wave?",
      a: "Light behaves as an electromagnetic wave in many experiments, but quantum physics shows it also comes in particles called photons.",
    },
    {
      q: "Why can't sound travel in space?",
      a: "Sound is a mechanical wave and needs a medium to travel through. Space is a near-vacuum, so there's nothing to carry the vibrations.",
    },
  ],
  sources: [
    {
      label: "OpenStax College Physics 2e: Oscillatory motion and waves",
      url: "https://openstax.org/details/books/college-physics-2e",
    },
    { label: "Britannica: Wave", url: "https://www.britannica.com/science/wave-physics" },
    {
      label: "Khan Academy: Mechanical waves and sound",
      url: "https://www.khanacademy.org/science/physics/mechanical-waves-and-sound",
    },
  ],
  related: ["doppler-effect", "simple-harmonic-motion", "physics-formulas"],
};
