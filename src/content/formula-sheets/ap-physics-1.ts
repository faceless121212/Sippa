import type { FormulaSheet } from "./types";

export const apPhysics1: FormulaSheet = {
  slug: "ap-physics-1-formula-sheet",
  title: "AP Physics 1 Formula Sheet (Free PDF, Every Equation Explained)",
  seoTitle: "AP Physics 1 Formula Sheet: Free PDF + Explanations",
  description:
    "Every AP Physics 1 equation for the current course, fluids included, in one free PDF: what each symbol means, when to use it, and what to memorize.",
  exam: "AP Physics 1",
  board: "College Board · United States",
  keyword: "ap physics 1 formula sheet",
  keywords: [
    "ap physics 1 equation sheet",
    "ap physics 1 equations",
    "ap physics 1 reference sheet",
    "ap physics 1 formulas",
  ],
  updated: "2026-12-26",
  dek: "Kinematics, forces, energy, momentum, rotation, oscillations and fluids: the equations for the redesigned algebra-based course, explained one by one.",
  tutor: { id: "isaac-newton", name: "Isaac Newton" },
  sections: [
    {
      title: "Kinematics",
      formulas: [
        {
          name: "Velocity (constant acceleration)",
          tex: String.raw`v_x = v_{x0} + a_x t`,
          use: "Velocity after time t with constant acceleration.",
          given: true,
        },
        {
          name: "Position (constant acceleration)",
          tex: String.raw`x = x_0 + v_{x0} t + \tfrac12 a_x t^2`,
          use: "Position after time t; projectile motion per axis.",
          given: true,
        },
        {
          name: "Velocity–position",
          tex: String.raw`v_x^2 = v_{x0}^2 + 2 a_x (x - x_0)`,
          use: "When time isn't given or asked for.",
          given: true,
        },
        {
          name: "Average velocity",
          tex: String.raw`\bar v = \frac{\Delta x}{\Delta t}`,
          use: "Slope of a position–time graph.",
          given: false,
        },
        {
          name: "Projectile motion",
          tex: String.raw`a_x = 0,\qquad a_y = -g`,
          vars: "g ≈ 9.8 m/s²",
          use: "Treat horizontal and vertical motion separately.",
          given: false,
        },
      ],
    },
    {
      title: "Forces and dynamics",
      formulas: [
        {
          name: "Newton's second law",
          tex: String.raw`\vec a_{sys} = \frac{\sum \vec F}{m_{sys}}`,
          use: "Acceleration of a system from the net external force.",
          given: true,
        },
        {
          name: "Weight",
          tex: String.raw`F_g = m g`,
          use: "Gravitational force near Earth's surface.",
          given: true,
        },
        {
          name: "Kinetic friction",
          tex: String.raw`F_{f,k} = \mu_k F_N`,
          use: "Sliding surfaces.",
          given: true,
        },
        {
          name: "Static friction (maximum)",
          tex: String.raw`F_{f,s} \le \mu_s F_N`,
          use: "Static friction adjusts up to this limit.",
          given: true,
        },
        {
          name: "Spring force (Hooke's law)",
          tex: String.raw`F_s = -k\,\Delta x`,
          use: "Restoring force of an ideal spring.",
          given: true,
        },
        {
          name: "Centripetal acceleration",
          tex: String.raw`a_c = \frac{v^2}{r}`,
          use: "Circular motion: net inward force = m v²/r.",
          given: true,
        },
        {
          name: "Universal gravitation",
          tex: String.raw`F_g = \frac{G m_1 m_2}{r^2}`,
          vars: "G = 6.67 × 10⁻¹¹ N m²/kg²",
          use: "Orbits and gravity between masses.",
          given: true,
        },
        {
          name: "Gravitational field",
          tex: String.raw`g = \frac{G M}{r^2}`,
          use: "Field strength at distance r from a planet's center.",
          given: true,
        },
        {
          name: "Center of mass",
          tex: String.raw`x_{cm} = \frac{\sum m_i x_i}{\sum m_i}`,
          use: "Where a system's mass is balanced.",
          given: true,
        },
      ],
    },
    {
      title: "Work, energy and power",
      formulas: [
        {
          name: "Kinetic energy",
          tex: String.raw`K = \tfrac12 m v^2`,
          use: "Energy of motion.",
          given: true,
        },
        {
          name: "Work",
          tex: String.raw`W = F_{\parallel}\, d = F d \cos\theta`,
          use: "Energy transferred by a force over a displacement.",
          given: true,
        },
        {
          name: "Work–energy theorem",
          tex: String.raw`\Delta K = \sum W`,
          use: "Net work changes kinetic energy.",
          given: false,
        },
        {
          name: "Gravitational potential energy (near Earth)",
          tex: String.raw`\Delta U_g = m g \Delta y`,
          use: "Height changes near the surface.",
          given: true,
        },
        {
          name: "Gravitational potential energy (general)",
          tex: String.raw`U_G = -\frac{G m_1 m_2}{r}`,
          use: "Orbits and escape speed.",
          given: true,
        },
        {
          name: "Spring potential energy",
          tex: String.raw`U_s = \tfrac12 k (\Delta x)^2`,
          use: "Energy stored in a spring.",
          given: true,
        },
        {
          name: "Power",
          tex: String.raw`P_{avg} = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t},\qquad P = F v \cos\theta`,
          use: "Rate of energy transfer.",
          given: true,
        },
      ],
    },
    {
      title: "Momentum",
      formulas: [
        {
          name: "Momentum",
          tex: String.raw`\vec p = m \vec v`,
          use: "Collisions: total momentum is conserved with no net external force.",
          given: true,
        },
        {
          name: "Impulse",
          tex: String.raw`\vec J = \vec F_{avg}\,\Delta t = \Delta \vec p`,
          use: "Force over time changes momentum; area under F–t graph.",
          given: true,
        },
        {
          name: "Velocity of the center of mass",
          tex: String.raw`\vec v_{cm} = \frac{\sum \vec p_i}{\sum m_i}`,
          use: "Motion of a system as a whole.",
          given: true,
        },
      ],
    },
    {
      title: "Rotation",
      formulas: [
        {
          name: "Rotational kinematics",
          tex: String.raw`\begin{gathered} \omega = \omega_0 + \alpha t,\qquad \theta = \theta_0 + \omega_0 t + \tfrac12\alpha t^2 \\ \omega^2 = \omega_0^2 + 2\alpha(\theta-\theta_0) \end{gathered}`,
          use: "Constant angular acceleration, same shape as linear kinematics.",
          given: true,
        },
        {
          name: "Linear–angular link",
          tex: String.raw`v = r\omega,\qquad a_T = r\alpha`,
          use: "Rolling without slipping; points on a rotating object.",
          given: true,
        },
        {
          name: "Torque",
          tex: String.raw`\tau = r_\perp F = r F \sin\theta`,
          use: "Turning effect of a force about an axis.",
          given: true,
        },
        {
          name: "Rotational second law",
          tex: String.raw`\alpha_{sys} = \frac{\sum \tau}{I_{sys}}`,
          use: "Angular acceleration from net torque.",
          given: true,
        },
        {
          name: "Rotational inertia",
          tex: String.raw`I = \sum m_i r_i^2,\qquad I' = I_{cm} + M d^2`,
          vars: "Second form = parallel-axis theorem",
          use: "How hard it is to spin something about an axis.",
          given: true,
        },
        {
          name: "Rotational kinetic energy",
          tex: String.raw`K = \tfrac12 I \omega^2`,
          use: "Energy of spinning; rolling objects have both kinds.",
          given: true,
        },
        {
          name: "Angular momentum",
          tex: String.raw`L = I\omega,\qquad L = r m v \sin\theta`,
          use: "Conserved when net external torque is zero (spinning skater).",
          given: true,
        },
        {
          name: "Angular impulse",
          tex: String.raw`\Delta L = \tau\,\Delta t`,
          use: "Torque over time changes angular momentum.",
          given: true,
        },
      ],
    },
    {
      title: "Oscillations",
      formulas: [
        {
          name: "Period and frequency",
          tex: String.raw`T = \frac{1}{f} = \frac{2\pi}{\omega}`,
          use: "Any periodic motion.",
          given: true,
        },
        {
          name: "Mass on a spring",
          tex: String.raw`T_s = 2\pi\sqrt{\frac{m}{k}}`,
          use: "Period of a mass–spring oscillator (independent of amplitude).",
          given: true,
        },
        {
          name: "Simple pendulum",
          tex: String.raw`T_p = 2\pi\sqrt{\frac{\ell}{g}}`,
          use: "Period for small swings.",
          given: true,
        },
        {
          name: "Position in simple harmonic motion",
          tex: String.raw`x = A\cos(2\pi f t)`,
          use: "Displacement over time starting at maximum.",
          given: true,
        },
      ],
    },
    {
      title: "Fluids",
      formulas: [
        { name: "Density", tex: String.raw`\rho = \frac{m}{V}`, use: "Mass per volume.", given: true },
        { name: "Pressure", tex: String.raw`P = \frac{F_\perp}{A}`, use: "Force per area.", given: true },
        {
          name: "Pressure at depth",
          tex: String.raw`P = P_0 + \rho g h`,
          vars: "P₀ = pressure at the surface",
          use: "Absolute pressure under a fluid surface; gauge pressure is ρgh.",
          given: true,
        },
        {
          name: "Buoyant force (Archimedes)",
          tex: String.raw`F_b = \rho V g`,
          vars: "ρ = fluid density, V = displaced volume",
          use: "Floating and sinking.",
          given: true,
        },
        {
          name: "Continuity",
          tex: String.raw`A_1 v_1 = A_2 v_2`,
          use: "Incompressible flow speeds up where the pipe narrows.",
          given: true,
        },
        {
          name: "Bernoulli's equation",
          tex: String.raw`\begin{gathered} P_1 + \rho g y_1 + \tfrac12 \rho v_1^2 \\ = P_2 + \rho g y_2 + \tfrac12 \rho v_2^2 \end{gathered}`,
          use: "Energy conservation along a streamline.",
          given: true,
        },
      ],
    },
  ],
  tips: [
    "The course is algebra-based: expect to derive symbolic answers and justify with words, not only plug in numbers.",
    "Draw a free-body diagram before writing ΣF = ma; the exam often asks for one explicitly.",
    "Use g = 9.8 m/s² (or 10 m/s² where the exam allows it) and keep track of signs for direction.",
    "Energy and momentum questions: say which system you chose and whether it is closed.",
  ],
  faq: [
    {
      q: "Does AP Physics 1 give you a formula sheet?",
      a: "Yes. The College Board provides a table of information and equations for both sections of the exam. It lists the equations with symbols but doesn't tell you when each one applies.",
    },
    {
      q: "Are fluids on AP Physics 1 now?",
      a: "Yes. In the course redesign that took effect for the 2025 exam, fluids (density, pressure, buoyancy, continuity and Bernoulli) moved into AP Physics 1 as its own unit.",
    },
    {
      q: "Which AP Physics 1 equations should I memorize?",
      a: "The sheet covers most of them. Learn the reasoning ones: average velocity from a graph, the work–energy theorem, and that projectiles have no horizontal acceleration. These are marked 'Memorize' on this page.",
    },
    {
      q: "Is this the official AP Physics 1 equation sheet?",
      a: "No. It's our own compilation of the same equations with explanations. Always check the College Board's current course page for the official sheet.",
    },
    {
      q: "Can I use a calculator on AP Physics 1?",
      a: "Yes, a scientific or graphing calculator is allowed on the whole exam.",
    },
  ],
  relatedGuides: [
    "physics-formulas",
    "free-body-diagrams",
    "projectile-motion",
    "what-is-momentum",
    "what-is-torque",
    "simple-harmonic-motion",
    "archimedes-principle",
  ],
};
