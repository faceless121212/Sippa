import type { Guide } from "./types";

export const binaryExplained: Guide = {
  slug: "binary-explained",
  kind: "explainer",
  title: "Binary Code Explained: How Computers Count in 0s and 1s",
  seoTitle: "Binary Code Explained: How 0s and 1s Work",
  description:
    "Binary code explained simply: place values, converting decimal to binary and back, binary addition, bytes and how text becomes 0s and 1s.",
  keyword: "binary code",
  keywords: ["binary code", "binary explained", "how binary works", "decimal to binary", "binary numbers"],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Every photo, song and message on your phone is stored as a long string of 0s and 1s. Here's how that works, and how to read binary yourself in ten minutes.",
  body: String.raw`
## What is binary code?

**Binary code is a way of writing numbers, text and instructions using only two digits, 0 and 1, which computers store as off and on electrical signals.** Each 0 or 1 is called a **bit** (short for binary digit), and a group of eight bits is a **byte**.

We normally count in base 10, using ten digits. Binary is base 2: the same idea, with only two digits.

## Why computers use binary

A computer is built from billions of tiny switches called transistors. A switch is easiest to build, and most reliable, when it only has to tell two states apart: current flowing or not, high voltage or low. Trying to distinguish ten voltage levels would be far more error-prone.

So computers encode everything in two states. Numbers, letters, colours and program instructions all become patterns of bits. To see how those switches combine into logic, read [what Boolean algebra is](/guides/boolean-algebra) and [how computers work](/guides/how-do-computers-work).

## Place value: the key idea

In decimal, each place is worth ten times the place to its right: ones, tens, hundreds, thousands. The number 345 means \(3 \times 100 + 4 \times 10 + 5 \times 1\).

In binary, each place is worth **twice** the place to its right:

| Place | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Power of 2 | \(2^7\) | \(2^6\) | \(2^5\) | \(2^4\) | \(2^3\) | \(2^2\) | \(2^1\) | \(2^0\) |

A 1 in a place means "include this value"; a 0 means "skip it".

## Worked example: binary to decimal

Convert 101101 to decimal. Write the place values under the digits, from the right:

| Digit | 1 | 0 | 1 | 1 | 0 | 1 |
|---|---|---|---|---|---|---|
| Value | 32 | 16 | 8 | 4 | 2 | 1 |

Add the values wherever there's a 1:

\[ 32 + 8 + 4 + 1 = 45 \]

So binary 101101 is decimal 45.

## Worked example: decimal to binary

Convert 13 to binary by repeatedly dividing by 2 and keeping the remainders:

1. \(13 \div 2 = 6\) remainder **1**
2. \(6 \div 2 = 3\) remainder **0**
3. \(3 \div 2 = 1\) remainder **1**
4. \(1 \div 2 = 0\) remainder **1**

Read the remainders from bottom to top: **1101**. Check it: \(8 + 4 + 0 + 1 = 13\). ✓

## Binary addition

Binary addition works like column addition, with a carry whenever a column reaches 2:

- 0 + 0 = 0
- 0 + 1 = 1
- 1 + 1 = 10 (write 0, carry 1)
- 1 + 1 + 1 = 11 (write 1, carry 1)

Add 1101 (13) and 1011 (11):

    carry   1 1 1 1
            1 1 0 1
          + 1 0 1 1
          ---------
          1 1 0 0 0

The answer 11000 is \(16 + 8 = 24\), and \(13 + 11 = 24\). ✓

## Bits, bytes and how big numbers get

With \(n\) bits you can write \(2^n\) different patterns:

- 1 bit: 2 values (0 or 1)
- 8 bits (one byte): \(2^8 = 256\) values, from 0 to 255
- 16 bits: 65,536 values
- 32 bits: about 4.3 billion values

That's why a colour channel on screen often runs from 0 to 255: it's stored in one byte.

## How text becomes binary

Computers store letters as numbers using an agreed table. In ASCII (and in Unicode, which extends it), capital H is 72 and lower-case i is 105. So the word "Hi" is stored as:

    H = 72  = 01001000
    i = 105 = 01101001

Emoji and non-Latin scripts use Unicode, usually encoded as UTF-8, which uses one to four bytes per character.

## Binary and hexadecimal

Long binary numbers are hard for people to read, so programmers often use **hexadecimal** (base 16) as shorthand. Each hex digit stands for exactly four bits, using 0–9 and then A–F for 10 to 15.

| Binary | Hex | Decimal |
|---|---|---|
| 0000 | 0 | 0 |
| 1001 | 9 | 9 |
| 1010 | A | 10 |
| 1111 | F | 15 |
| 1111 1111 | FF | 255 |

So the byte 0010 1111 splits into 0010 and 1111, which is 2F in hex, or \(2 \times 16 + 15 = 47\) in decimal. You will see hex in colour codes on the web (#FF0000 is pure red), in memory addresses and in error messages.

## Practice problems

1. Convert 101101 to decimal.
2. Convert 200 to binary.
3. Add 1010 and 0111 in binary.
4. What decimal number does the hex value FF represent?

**Answers**

1. \(32 + 8 + 4 + 1 = 45\).
2. 11001000, because \(128 + 64 + 8 = 200\).
3. 10001 (that is, \(10 + 7 = 17\)).
4. 255, the largest value one byte can hold.

## Common mistakes

- **Reading place values from the left.** The rightmost bit is always worth 1. Start there.
- **Reading remainders top to bottom.** When converting from decimal, the last remainder is the leftmost bit.
- **Forgetting carries.** 1 + 1 is 10 in binary, not 2.
- **Confusing bits and bytes.** Internet speeds are usually in megabits per second, file sizes in megabytes. One byte is eight bits.

## A short history

The German mathematician **Gottfried Wilhelm Leibniz** described binary arithmetic in detail in a paper published in 1703, and noticed its elegance: every number from just 0 and 1. In 1854 **George Boole** published an algebra of true and false that later mapped perfectly onto binary switches, and in 1937 Claude Shannon showed how electrical circuits could carry out that logic. Modern digital computers followed.

You can ask an AI portrayal of Leibniz why he loved binary, or of Boole how true and false become arithmetic. Find them among Sippa's [Math tutors](/app/explore?tag=Mathematics) and [Computer Science tutors](/app/explore?tag=Computer%20Science).

## Practise it with an AI tutor

> "Give me ten numbers to convert between decimal and binary, mixed in both directions. Check each answer and show me where I went wrong."
>
> "Explain why 8 bits give 256 values, using a counting argument rather than a formula."
>
> "Quiz me on binary addition with carries. Start easy and get harder."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard computer-science teaching material; every conversion and sum was checked in Python, and character codes against the ASCII table.",
  faq: [
    {
      q: "What is binary code in simple terms?",
      a: "A way of writing information with only 0s and 1s. Computers use it because their switches have two states, on and off.",
    },
    {
      q: "How do you convert decimal to binary?",
      a: "Divide by 2 repeatedly, write down each remainder, then read the remainders from the last to the first. For example, 13 becomes 1101.",
    },
    {
      q: "How do you read binary numbers?",
      a: "Give each digit a place value doubling from the right (1, 2, 4, 8, 16…) and add the values where there's a 1. 101101 is 32 + 8 + 4 + 1 = 45.",
    },
    {
      q: "How many bits are in a byte?",
      a: "Eight. One byte can represent 256 different values, 0 to 255.",
    },
    {
      q: "What does 1 + 1 equal in binary?",
      a: "10, which is the binary way of writing two: write 0 and carry 1.",
    },
    {
      q: "Who invented binary?",
      a: "Binary ideas appear in several older traditions, but Gottfried Wilhelm Leibniz described modern binary arithmetic in a paper published in 1703.",
    },
  ],
  sources: [
    { label: "Binary number (Wikipedia)", url: "https://en.wikipedia.org/wiki/Binary_number" },
    { label: "Binary (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Binary.html" },
    { label: "ASCII (Britannica)", url: "https://www.britannica.com/topic/ASCII" },
  ],
  related: ["boolean-algebra", "how-do-computers-work", "what-is-computer-science"],
};
