import type { FormulaSheet } from "./types";

export const aLevelMaths: FormulaSheet = {
  slug: "a-level-maths-formula-booklet",
  title: "A-Level Maths Formula Booklet (Free PDF, Explained)",
  seoTitle: "A-Level Maths Formula Booklet: Free PDF, Explained",
  description:
    "The A-level Maths formulas in one free PDF, explained: pure, statistics and mechanics, plus the formulas the booklet leaves out that you must learn.",
  exam: "A-level Maths",
  board: "Edexcel, AQA, OCR · England and Wales",
  keyword: "a level maths formula booklet",
  keywords: [
    "a level maths formula sheet",
    "a level maths formulas",
    "edexcel a level maths formula booklet",
    "a level maths formulae",
  ],
  updated: "2026-12-26",
  dek: "Pure maths, statistics and mechanics for A-level Mathematics: the formulas your board's booklet gives you, explained, and the ones it expects you to know by heart.",
  tutor: { id: "leonhard-euler", name: "Leonhard Euler" },
  sections: [
    {
      title: "Algebra and functions",
      formulas: [
        {
          name: "Quadratic formula",
          tex: String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
          use: "Solving ax² + bx + c = 0.",
          given: false,
        },
        {
          name: "Discriminant",
          tex: String.raw`b^2 - 4ac`,
          vars: "> 0 two roots, = 0 one repeated root, < 0 no real roots",
          use: "How many real roots a quadratic has.",
          given: false,
        },
        {
          name: "Laws of logarithms",
          tex: String.raw`\begin{gathered} \log_a xy = \log_a x + \log_a y,\qquad \log_a \tfrac{x}{y} = \log_a x - \log_a y \\ \log_a x^k = k\log_a x \end{gathered}`,
          use: "Solving exponential equations; linearising data.",
          given: false,
        },
        {
          name: "Change of base",
          tex: String.raw`\log_a x = \frac{\log_b x}{\log_b a}`,
          use: "Evaluating logs in any base.",
          given: false,
        },
        {
          name: "Binomial expansion (positive integer n)",
          tex: String.raw`(a+b)^n = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \cdots + b^n`,
          use: "Expanding powers of brackets.",
          given: true,
        },
        {
          name: "Binomial expansion (any rational n)",
          tex: String.raw`(1+x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \cdots,\quad |x| < 1`,
          use: "Approximations with fractional or negative powers.",
          given: true,
        },
      ],
    },
    {
      title: "Sequences and series",
      formulas: [
        {
          name: "Arithmetic series",
          tex: String.raw`u_n = a + (n-1)d,\qquad S_n = \tfrac12 n\,(2a + (n-1)d) = \tfrac12 n(a + l)`,
          vars: "a = first term, d = common difference, l = last term",
          use: "Sums of evenly spaced terms.",
          given: true,
        },
        {
          name: "Geometric series",
          tex: String.raw`u_n = a r^{n-1},\qquad S_n = \frac{a(1 - r^n)}{1 - r}`,
          use: "Sums with a common ratio r.",
          given: true,
        },
        {
          name: "Sum to infinity",
          tex: String.raw`S_\infty = \frac{a}{1 - r},\quad |r| < 1`,
          use: "A convergent geometric series.",
          given: true,
        },
      ],
    },
    {
      title: "Trigonometry",
      formulas: [
        {
          name: "Pythagorean identities",
          tex: String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta,\qquad 1 + \cot^2\theta = \operatorname{cosec}^2\theta \end{gathered}`,
          use: "Proving identities; solving trig equations.",
          given: false,
        },
        {
          name: "Addition formulae",
          tex: String.raw`\begin{gathered} \sin(A \pm B) = \sin A\cos B \pm \cos A\sin B \\ \cos(A \pm B) = \cos A\cos B \mp \sin A\sin B \end{gathered}`,
          use: "Expanding compound angles.",
          given: true,
        },
        {
          name: "Tangent addition",
          tex: String.raw`\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}`,
          use: "Compound angles with tangent.",
          given: true,
        },
        {
          name: "Double angle formulae",
          tex: String.raw`\begin{gathered} \sin 2A = 2\sin A\cos A \\ \cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A \end{gathered}`,
          use: "Integrating sin² and cos²; solving equations.",
          given: false,
        },
        {
          name: "Sine and cosine rules",
          tex: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C},\qquad a^2 = b^2 + c^2 - 2bc\cos A`,
          use: "Non-right-angled triangles.",
          given: false,
        },
        {
          name: "Area of a triangle",
          tex: String.raw`\text{Area} = \tfrac12 ab\sin C`,
          use: "Two sides and the included angle.",
          given: false,
        },
        {
          name: "Arc length and sector area (radians)",
          tex: String.raw`s = r\theta,\qquad A = \tfrac12 r^2\theta`,
          use: "Circles with angles in radians.",
          given: false,
        },
        {
          name: "Small-angle approximations",
          tex: String.raw`\sin\theta \approx \theta,\quad \tan\theta \approx \theta,\quad \cos\theta \approx 1 - \tfrac{\theta^2}{2}`,
          vars: "θ in radians",
          use: "Approximating trig functions near zero.",
          given: false,
        },
      ],
    },
    {
      title: "Differentiation",
      formulas: [
        {
          name: "Differentiating powers",
          tex: String.raw`\frac{d}{dx}x^n = nx^{n-1}`,
          use: "The basic rule.",
          given: false,
        },
        {
          name: "Standard derivatives",
          tex: String.raw`\begin{gathered} \frac{d}{dx}e^{kx} = ke^{kx},\qquad \frac{d}{dx}\ln x = \frac{1}{x} \\ \frac{d}{dx}\sin kx = k\cos kx,\qquad \frac{d}{dx}\cos kx = -k\sin kx \end{gathered}`,
          use: "Exponentials, logs and trig.",
          given: false,
        },
        {
          name: "Derivative of tan",
          tex: String.raw`\frac{d}{dx}\tan kx = k\sec^2 kx`,
          use: "Derivative of tan.",
          given: true,
        },
        {
          name: "Chain rule",
          tex: String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}`,
          use: "A function inside a function.",
          given: false,
        },
        {
          name: "Product rule",
          tex: String.raw`\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}`,
          use: "Two functions multiplied together.",
          given: false,
        },
        {
          name: "Quotient rule",
          tex: String.raw`\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}`,
          use: "One function divided by another.",
          given: true,
        },
        {
          name: "Parametric differentiation",
          tex: String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
          use: "Curves given as x(t), y(t).",
          given: false,
        },
      ],
    },
    {
      title: "Integration and numerical methods",
      formulas: [
        {
          name: "Integrating powers",
          tex: String.raw`\int x^n\,dx = \frac{x^{n+1}}{n+1} + c,\quad n \ne -1`,
          use: "The basic rule.",
          given: false,
        },
        {
          name: "Standard integrals",
          tex: String.raw`\int \frac{1}{x}\,dx = \ln|x| + c,\quad \int e^{kx}\,dx = \tfrac1k e^{kx} + c`,
          use: "Logs and exponentials.",
          given: false,
        },
        {
          name: "Reverse chain rule for logs",
          tex: String.raw`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c`,
          use: "Top is the derivative of the bottom.",
          given: false,
        },
        {
          name: "Integration by parts",
          tex: String.raw`\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx`,
          use: "Products like x eˣ or x sin x.",
          given: true,
        },
        {
          name: "Trapezium rule",
          tex: String.raw`\int_a^b y\,dx \approx \tfrac12 h\left\{(y_0 + y_n) + 2(y_1 + \cdots + y_{n-1})\right\}`,
          vars: "h = (b − a)/n, the strip width",
          use: "Estimating an area from strips.",
          given: true,
        },
        {
          name: "Newton–Raphson",
          tex: String.raw`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`,
          use: "Iterating to a root of f(x) = 0.",
          given: true,
        },
      ],
    },
    {
      title: "Statistics",
      formulas: [
        {
          name: "Conditional probability",
          tex: String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`,
          use: "Probability of A given B.",
          given: true,
        },
        {
          name: "Binomial distribution",
          tex: String.raw`P(X = r) = \binom{n}{r}p^r(1-p)^{n-r}`,
          vars: "X ~ B(n, p)",
          use: "Fixed number of independent trials with success probability p.",
          given: false,
        },
        {
          name: "Binomial mean and variance",
          tex: String.raw`E(X) = np,\qquad \text{Var}(X) = np(1-p)`,
          use: "Center and spread of a binomial.",
          given: false,
        },
        {
          name: "Standardising a Normal variable",
          tex: String.raw`Z = \frac{X - \mu}{\sigma}`,
          vars: "X ~ N(μ, σ²)",
          use: "Using the standard Normal table or calculator.",
          given: false,
        },
        {
          name: "Normal approximation to a sample mean",
          tex: String.raw`\bar X \sim N\!\left(\mu, \frac{\sigma^2}{n}\right)`,
          use: "Hypothesis tests for a population mean.",
          given: false,
        },
      ],
    },
    {
      title: "Mechanics",
      formulas: [
        {
          name: "Constant acceleration (suvat)",
          tex: String.raw`\begin{gathered} v = u + at,\qquad s = ut + \tfrac12 at^2,\qquad s = vt - \tfrac12 at^2 \\ v^2 = u^2 + 2as,\qquad s = \tfrac12(u+v)t \end{gathered}`,
          use: "Straight-line motion with constant acceleration.",
          given: true,
        },
        {
          name: "Newton's second law",
          tex: String.raw`F = ma`,
          use: "Resultant force on a particle or connected particles.",
          given: false,
        },
        {
          name: "Weight and friction",
          tex: String.raw`W = mg,\qquad F \le \mu R`,
          vars: "R = normal reaction; F = μR when sliding or about to slide (limiting)",
          use: "Particles on rough surfaces and slopes.",
          given: false,
        },
        {
          name: "Moments",
          tex: String.raw`\text{moment} = F \times d`,
          vars: "d = perpendicular distance from the pivot",
          use: "Rigid bodies in equilibrium: clockwise = anticlockwise.",
          given: false,
        },
        {
          name: "Variable acceleration",
          tex: String.raw`v = \frac{dr}{dt},\qquad a = \frac{dv}{dt} = \frac{d^2r}{dt^2}`,
          use: "Motion described by a function of time.",
          given: false,
        },
      ],
    },
  ],
  tips: [
    "Booklets differ by board: check what yours includes, but learn the chain, product rules and standard derivatives regardless.",
    "Radians by default in calculus and small-angle work; set your calculator before the paper.",
    "Show the formula with values substituted: method marks are awarded even if arithmetic slips.",
    "In mechanics, draw a force diagram for every particle before resolving.",
  ],
  faq: [
    {
      q: "Do you get a formula booklet in A-level Maths?",
      a: "Yes. Every board (Edexcel, AQA, OCR) gives a formulae booklet in A-level Mathematics exams. It does not include everything: basics like the quadratic formula, log laws, standard derivatives and integrals, and the chain and product rules must be learned.",
    },
    {
      q: "Which A-level Maths formulas do you need to memorize?",
      a: "The ones marked 'Memorize' on this page: quadratic formula, log laws, Pythagorean and double angle identities, sine and cosine rules, radian arc and sector formulas, standard derivatives and integrals, chain and product rules, and the binomial distribution.",
    },
    {
      q: "Is this the Edexcel formula booklet?",
      a: "No. It is our own compilation of A-level Maths formulas with explanations. The 'given' labels follow what boards typically include, but booklets differ, so always check your board's current booklet.",
    },
    {
      q: "Does the booklet include suvat equations?",
      a: "Most current A-level Maths booklets list the constant acceleration formulae, but learning them is still worth it because you need to choose the right one quickly.",
    },
    {
      q: "How do I use the formula booklet well in the exam?",
      a: "Practise past papers with the booklet beside you so you know where each formula sits, and don't waste time looking up things you use every day.",
    },
  ],
  relatedGuides: [
    "chain-rule-explained",
    "what-is-a-derivative",
    "what-is-an-integral",
    "what-is-a-logarithm",
    "unit-circle-explained",
    "how-to-solve-quadratic-equations",
    "is-calculus-hard",
  ],
};
