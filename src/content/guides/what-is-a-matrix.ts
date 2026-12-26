import type { Guide } from "./types";

export const whatIsAMatrix: Guide = {
  slug: "what-is-a-matrix",
  kind: "explainer",
  title: "What Is a Matrix in Math? A Beginner's Guide",
  seoTitle: "What Is a Matrix in Math? Explained With Examples",
  description:
    "What a matrix is in math, how to add and multiply matrices, determinants and inverses, and why matrices matter in graphics, AI and physics. Worked examples.",
  keyword: "what is a matrix in math",
  keywords: [
    "what is a matrix in math",
    "what is a matrix",
    "matrix multiplication",
    "determinant of a matrix",
    "inverse matrix",
    "matrices explained",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A matrix is a grid of numbers, but it's also a machine that transforms space. That double life is why matrices run everything from video games to neural networks.",
  body: String.raw`
## What is a matrix?

A **matrix** is a rectangular array of numbers arranged in rows and columns. A matrix with \(m\) rows and \(n\) columns is called an \(m \times n\) matrix ("m by n"). For example, this is a \(2 \times 3\) matrix:

\[ A = \begin{pmatrix} 1 & 4 & -2 \\ 0 & 3 & 5 \end{pmatrix} \]

Each number is an **entry**, written \(a_{ij}\) for the entry in row \(i\) and column \(j\). Here, \(a_{13} = -2\).

## The intuition: a table and a transformation

At the simplest level, a matrix is a table: rows could be shops and columns could be products, with prices in each cell. But the deeper idea is that a square matrix describes a **transformation**: a rule that moves every point in space. A \(2 \times 2\) matrix can rotate, stretch, shear or flip the plane. Multiplying a point's coordinates by the matrix tells you where that point goes.

That's why matrices are central to **linear algebra** (see [is linear algebra hard?](/guides/is-linear-algebra-hard)).

## Adding and scaling matrices

Matrices of the **same size** are added entry by entry:

\[ \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} + \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} = \begin{pmatrix} 6 & 8 \\ 10 & 12 \end{pmatrix} \]

Multiplying by a single number (a **scalar**) multiplies every entry: \(2\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}\).

## Matrix multiplication, step by step

Matrix multiplication is *not* entry by entry. Each entry of the product is a **row of the first matrix times a column of the second**: multiply matching entries and add them up.

**Example.** Compute \(AB\) where \(A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\) and \(B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}\).

1. **Top-left:** row 1 of \(A\) times column 1 of \(B\): \(1 \cdot 5 + 2 \cdot 7 = 19\).
2. **Top-right:** row 1 times column 2: \(1 \cdot 6 + 2 \cdot 8 = 22\).
3. **Bottom-left:** row 2 times column 1: \(3 \cdot 5 + 4 \cdot 7 = 43\).
4. **Bottom-right:** row 2 times column 2: \(3 \cdot 6 + 4 \cdot 8 = 50\).

\[ AB = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix} \]

Two rules to remember:

- You can only multiply an \(m \times n\) matrix by an \(n \times p\) matrix: the inner numbers must match. The result is \(m \times p\).
- Order matters: in general \(AB \neq BA\). Try computing \(BA\) above and you'll get a different matrix.

## The determinant

The **determinant** of a square matrix is a single number that tells you how the transformation scales area (or volume). For a \(2 \times 2\) matrix:

\[ \det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc \]

For \(A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\): \(\det A = 1 \cdot 4 - 2 \cdot 3 = -2\). The size, 2, means areas double; the negative sign means the transformation flips orientation, like a mirror.

If the determinant is **zero**, the transformation squashes space into a line or a point, and it can't be undone.

## The identity and the inverse

The **identity matrix** \(I\) has 1s on the diagonal and 0s elsewhere. It's the matrix version of the number 1: \(AI = IA = A\).

The **inverse** \(A^{-1}\) undoes \(A\), so \(AA^{-1} = I\). For a \(2 \times 2\) matrix with nonzero determinant:

\[ \begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \]

Inverses let you solve systems of equations in one move: if \(A\mathbf{x} = \mathbf{b}\), then \(\mathbf{x} = A^{-1}\mathbf{b}\). See [how to solve a system of equations](/guides/how-to-solve-systems-of-equations).

## What are matrices used for?

- **Computer graphics and games:** every rotation, zoom and camera move is a matrix multiplication.
- **Machine learning and AI:** neural networks are, at heart, long chains of matrix multiplications.
- **Physics and engineering:** quantum mechanics, stress analysis, circuits and rotations of rigid bodies.
- **Data and statistics:** spreadsheets of data are matrices; regression is solved with matrix algebra.
- **Search and networks:** link-analysis algorithms like Google's original PageRank use matrices.

## Common mistakes

- **Multiplying entry by entry.** That's a different operation (the Hadamard product), not standard matrix multiplication.
- **Assuming \(AB = BA\).** Matrix multiplication isn't commutative.
- **Multiplying incompatible sizes.** Check that the columns of the first match the rows of the second.
- **Inverting a matrix with determinant zero.** It has no inverse.

## A short history

Arrays of numbers for solving equations go back to ancient China's *Nine Chapters on the Mathematical Art*. Determinants were studied by **Gottfried Wilhelm Leibniz** in the late 1600s, and by Seki Takakazu in Japan around the same time. The word "matrix" was coined by **James Joseph Sylvester** in 1850, and **Arthur Cayley** developed matrix algebra, including multiplication and inverses, in 1858. Leibniz and Gauss are among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me two 2×2 matrices and ask me to multiply them. Check each entry and tell me where I went wrong."

> "Show me the matrix that rotates the plane by 90°. Ask me to apply it to the point (1, 0) and explain what happens."

> "Explain the determinant as an area-scaling factor. Let me test it with my own examples."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard linear algebra references (OpenStax, MathWorld) and checked by recomputing every product and determinant.",
  faq: [
    {
      q: "What is a matrix in simple terms?",
      a: "A matrix is a rectangular grid of numbers in rows and columns. It can store data or describe a transformation of space.",
    },
    {
      q: "How do you multiply two matrices?",
      a: "Each entry of the product is a row of the first matrix multiplied by a column of the second, entry by entry, then summed.",
    },
    {
      q: "Why is matrix multiplication not commutative?",
      a: "A matrix represents a transformation, and doing transformations in a different order usually gives a different result.",
    },
    {
      q: "What does the determinant tell you?",
      a: "How much the matrix scales area or volume, and whether it flips orientation. A determinant of zero means the matrix has no inverse.",
    },
    {
      q: "What are matrices used for in real life?",
      a: "Computer graphics, machine learning, physics, engineering, statistics and search algorithms all depend on matrices.",
    },
    {
      q: "What is an identity matrix?",
      a: "A square matrix with 1s on the main diagonal and 0s elsewhere. Multiplying by it leaves any matrix unchanged.",
    },
  ],
  sources: [
    { label: "Wolfram MathWorld: Matrix", url: "https://mathworld.wolfram.com/Matrix.html" },
    {
      label: "Britannica: Matrix (mathematics)",
      url: "https://www.britannica.com/science/matrix-mathematics",
    },
    {
      label: "OpenStax: Algebra and Trigonometry",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
  ],
  related: ["how-to-solve-systems-of-equations", "is-linear-algebra-hard", "what-is-a-vector"],
};
