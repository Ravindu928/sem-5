---
module: Digital Signal Processing
module_slug: digital-signal-processing
lesson: Chapter 4_(Section-02)
lesson_slug: chapter-4-section-02
lesson_title: Introduction to z-Transform
chapter_number: 4
source: class material/Digital Signal Processing/Chapter 4_(Section-02).pdf
source_pages: 25
sub_lesson_count: 25
created: 2026-12-19
---

# Ch4 · Introduction to z-Transform

## Overview
This chapter introduces the z-transform, the main tool for studying discrete-time signals and systems. You learn its properties, the transfer function, the inverse transform, frequency response, and poles and zeros. After it, you can move between a difference equation, a transfer function and a pole-zero diagram, judge stability, and sketch a magnitude response.

The notes were prepared by Professor Eliathamby Ambikairajah (UNSW) and delivered by Dr. T. Thiruvaran.

Build notes for the web developer:
- Source page numbers are PDF page numbers. The printed page number is the PDF page number plus 81.
- Square brackets such as `x[n]` mean discrete time. Round brackets such as `x(t)` mean continuous time. Keep them exactly as written.
- `z^-1` means z to the power minus one. `z^(-n)` means z to the power minus n. Render these as real superscripts and fractions where possible.
- `θ` is digital frequency. `u[n]` is the unit step. `δ[n]` is the unit impulse (delta).
- In pole-zero diagrams, `×` is a pole and `○` is a zero. Draw the unit circle with equal scales on both axes.
- Where a typo in the PDF has been fixed, the page says so in a short "Note". Keep these notes.
- The PDF sets exercises without answers. The lab solutions for them were worked out for this planner.

## Sub-lesson map

| #   | Title                              | Type   | Min | XP | Source pages | Slug |
|-----|------------------------------------|--------|-----|----|--------------|------|
| L1  | Meet the z-Transform               | LESSON | 5   | 10 | 2            | 01-meet-the-z-transform |
| L2  | The z-Transform Sum                | LESSON | 5   | 12 | 3            | 02-the-z-transform-sum |
| L3  | Region of Convergence              | LESSON | 7   | 18 | 3–4          | 03-region-of-convergence |
| L4  | Delta and Geometric Signals        | LESSON | 6   | 15 | 4            | 04-delta-and-geometric-signals |
| L5  | Cosine and Sine                    | LESSON | 7   | 18 | 5            | 05-cosine-and-sine |
| L6  | The Delay Theorem                  | LESSON | 6   | 15 | 5–6, 9       | 06-the-delay-theorem |
| L7  | Left-Sided Signals                 | LESSON | 8   | 20 | 6, 9–10      | 07-left-sided-signals |
| L8  | Build z-Transforms                 | LAB    | 10  | 30 | 3–6, 9       | 08-build-z-transforms |
| L9  | Multiply by a Sequence             | LESSON | 7   | 18 | 6–7          | 09-multiply-by-a-sequence |
| L10 | Convolution Becomes Multiplication | LESSON | 7   | 18 | 7–8, 10      | 10-convolution-becomes-multiplication |
| L11 | The Transfer Function              | LESSON | 7   | 18 | 8            | 11-the-transfer-function |
| L12 | Convolve and Read Diagrams         | LAB    | 10  | 30 | 10–11        | 12-convolve-and-read-diagrams |
| L13 | The Transform Tables               | LESSON | 6   | 15 | 11–12        | 13-the-transform-tables |
| L14 | The Inverse z-Transform            | LESSON | 7   | 18 | 12–13        | 14-the-inverse-z-transform |
| L15 | Invert a z-Transform               | LAB    | 9   | 28 | 13           | 15-invert-a-z-transform |
| L16 | From s-Plane to z-Plane            | LESSON | 6   | 15 | 2, 13–14     | 16-from-s-plane-to-z-plane |
| L17 | Frequency Response                 | LESSON | 8   | 20 | 14–16        | 17-frequency-response |
| L18 | Find Frequency Responses           | LAB    | 10  | 30 | 15–16        | 18-find-frequency-responses |
| L19 | Poles and Zeros                    | LESSON | 8   | 20 | 16–18        | 19-poles-and-zeros |
| L20 | Poles and Stability                | LESSON | 5   | 15 | 17, 21       | 20-poles-and-stability |
| L21 | Complex Pole Pairs                 | LESSON | 8   | 20 | 18–20        | 21-complex-pole-pairs |
| L22 | Test for Stability                 | LAB    | 10  | 30 | 13, 19       | 22-test-for-stability |
| L23 | The Resonant System                | LESSON | 8   | 20 | 21–22        | 23-the-resonant-system |
| L24 | Sketch Magnitude Responses         | LESSON | 8   | 20 | 23–25        | 24-sketch-magnitude-responses |
| L25 | Sketch From Pole-Zero Maps         | LAB    | 10  | 30 | 24           | 25-sketch-from-pole-zero-maps |

---

## L1 · Meet the z-Transform

- type: LESSON
- slug: 01-meet-the-z-transform
- minutes: 5
- xp: 10
- source pages: 2
- goal: After this page you can say what the z-transform is for and how it relates to the Laplace transform.

### Intro
You already know how to describe signals in discrete time. The **z-transform** is a tool that turns a discrete-time signal into a function of a new variable, `z`. This makes systems much easier to study.

### Section: Two parallel worlds
There is an analogue (continuous-time) domain and a discrete-time domain. Sampling with `t = nT` takes you from the first to the second. `T` is the sampling period.

- In the analogue world, the **Laplace transform** turns `x(t)` into `X(s)`. Setting `s = jω` gives `X(ω)`. Here `ω` is analogue frequency.
- In the discrete world, the **z-transform** turns `x[n]` into `X(z)`. Setting `z = e^(jθ)` gives `X(e^(jθ))`. Here `θ` is digital frequency.

### Section: Digital frequency
Digital frequency links the two worlds. `fa` is the analogue frequency and `fs` is the sampling frequency.

```text
θ = ωa·T = 2π · fa / fs        -π ≤ θ ≤ π
```

### Section: What each transform is for
The main role of the **Laplace transform** in engineering is transient and stability analysis of causal **LTI** (linear time-invariant) systems described by differential equations.

The main roles of the **z-transform** are:
- studying system characteristics,
- deriving computational structures to build discrete-time systems on computers,
- solving difference equations.

Note: the PDF prints "also used solve difference equations". It means "used to solve".

### Visual (optional)
Two columns joined by an arrow labelled `t = nT`.
- left, "Analogue (continuous time)": `x(t)` → (Laplace transform) → `X(s)` → (`s = jω`) → `X(ω)`
- right, "Discrete time": `x[n]` → (z-transform) → `X(z)` → (`z = e^(jθ)`) → `X(e^(jθ))`
- below: the s-plane (axes `σ` and `jω`, left half shaded "stable region") next to the z-plane (axes `Re(z)` and `Im(z)`, the inside of the unit circle `|z| = 1` shaded "stable region", with `θ = ±π` marked on the negative real axis).
- caption: "Each analogue idea has a discrete-time partner."

### Key terms
| Term | Meaning |
|------|---------|
| z-transform | A transform that turns a sequence `x[n]` into a function `X(z)`. |
| Laplace transform | The continuous-time partner: turns `x(t)` into `X(s)`. |
| Digital frequency `θ` | `θ = 2π·fa/fs`, between `-π` and `π`. |
| LTI system | A linear time-invariant system. |

### Flash quiz
1. Which transform is used for a discrete-time signal `x[n]`?
   - A) Laplace transform
   - B) z-transform
   - C) A derivative in `t`
   - D) The `s = jω` substitution
   - answer: B
   - why: The z-transform turns `x[n]` into `X(z)`. The Laplace transform is for `x(t)`.
2. Which substitution takes `X(z)` to the digital frequency domain?
   - A) `z = jω`
   - B) `z = sT`
   - C) `z = e^(jθ)`
   - D) `z = nT`
   - answer: C
   - why: Setting `z = e^(jθ)` gives `X(e^(jθ))`.
3. How is digital frequency related to analogue frequency?
   - A) `θ = 2π·fa/fs`
   - B) `θ = 2π·fs/fa`
   - C) `θ = fa·fs`
   - D) `θ = fa/(2π·fs)`
   - answer: A
   - why: `θ = ωa·T = 2π·fa/fs`, since `T = 1/fs`.
4. Which of these is a main role of the z-transform?
   - A) Sampling an analogue voltage
   - B) Solving differential equations in `t`
   - C) Removing the sampling period from a circuit
   - D) Deriving structures to implement discrete-time systems on computers
   - answer: D
   - why: The z-transform is used to study systems, derive computational structures and solve difference equations.

---

## L2 · The z-Transform Sum

- type: LESSON
- slug: 02-the-z-transform-sum
- minutes: 5
- xp: 12
- source pages: 3
- goal: After this page you can write the z-transform sum of a sequence.

### Intro
The z-transform is a sum. Each sample `x[n]` is multiplied by `z^(-n)`, and then everything is added.

### Section: The two-sided transform
```text
         ∞
X(z) =   Σ   x[n] z^(-n)
       n=-∞
```

`z` is a **complex variable**. You can write it as `z = r·e^(jθ)`, where `r` is its size and `θ` is the digital frequency.

This sum runs over all `n`, so it is called the **two-sided** transform.

### Section: The one-sided transform
In **causal** systems, `x[n]` may be zero when `n < 0`. Then the sum can start at zero. This is the **one-sided** transform.

```text
         ∞
X(z) =   Σ   x[n] z^(-n)
        n=0
```

### Section: A small example
(added example) Take `x[n] = {2, 5, 3}` starting at `n = 0`, with zero everywhere else.

```text
X(z) = 2 + 5z^-1 + 3z^-2
```

The power of `z^-1` tells you which sample you are looking at.

### Section: The sum may not finish
The z-transform is a **power series** with an infinite number of terms. So it may not converge (reach a finite value) for every value of `z`. The next page looks at this.

### Visual (optional)
- table: columns SAMPLE | TIME n | TERM, rows `2 | 0 | 2`, `5 | 1 | 5z^-1`, `3 | 2 | 3z^-2` (added example).
- caption: "One sample, one term. The power records the time."

### Key terms
| Term | Meaning |
|------|---------|
| Complex variable | A variable with a size and an angle, `z = r·e^(jθ)`. |
| Two-sided transform | The sum over all `n` from `-∞` to `∞`. |
| One-sided transform | The sum from `n = 0` to `∞`. |
| Power series | A sum of terms in powers of a variable. |

### Flash quiz
1. What multiplies the sample `x[n]` in the z-transform?
   - A) `z^n`
   - B) `n·z`
   - C) `z^(-n)`
   - D) `e^(-n)`
   - answer: C
   - why: The definition is `X(z) = Σ x[n] z^(-n)`.
2. When can you use the one-sided transform?
   - A) When `x[n]` is zero for `n < 0`
   - B) When `x[n]` is zero for `n > 0`
   - C) When `z` is a real number
   - D) Only when `x[n]` has two samples
   - answer: A
   - why: If there is nothing before `n = 0`, the sum can start at `n = 0`.
3. (added example) What is `X(z)` for `x[n] = {4, 0, 7}` starting at `n = 0`?
   - A) `4 + 7z^-1`
   - B) `4z + 7z^3`
   - C) `4z^-1 + 7z^-3`
   - D) `4 + 7z^-2`
   - answer: D
   - why: 4 is at `n = 0` and 7 is at `n = 2`.
4. Why might `X(z)` not exist for some values of `z`?
   - A) `z` can only be an integer
   - B) The infinite series may not converge
   - C) `x[n]` is never causal
   - D) The one-sided sum has no terms
   - answer: B
   - why: An infinite power series does not converge for all values of `z`.

---

## L3 · Region of Convergence

- type: LESSON
- slug: 03-region-of-convergence
- minutes: 7
- xp: 18
- source pages: 3–4
- goal: After this page you can find the transform of the unit step and say where it converges.

### Intro
The **region of convergence (ROC)** is the set of values of `z` where the z-transform converges. Inside this region, `X(z)` is finite.

### Section: The step sequence
```text
x[n] = 1   for 0 ≤ n ≤ ∞
x[n] = 0   for n < 0
```

Its transform is:

```text
         ∞
X(z) =   Σ  1·z^(-n)  =  1 + z^-1 + z^-2 + ...
        n=0
```

### Section: Add up the series
This is a **geometric series**: each term is the one before it times the same number, the **common ratio**. Here the ratio is `z^-1`. The series converges if `|z^-1| < 1`, which means `|z| > 1`.

```text
X(z) = 1 / (1 - z^-1) = z / (z - 1)        ROC: |z| > 1
```

### Section: Try two values
```text
z = 2     X(z) = 1 + 2^-1 + 2^-2 + ... = 1 / (1 - 2^-1) = 2      converges
z = 0.5   X(z) = 1 + (1/2)^-1 + (1/2)^-2 + ... = 1 + 2 + 4 + ... diverges
```

Note: the PDF prints the last shown power for `z = 0.5` as `-1` again. It should be `-2`.

### Section: The unit circle and the pole
`|z| = 1` is a circle of radius 1 centred at the origin. It is called the **unit circle**. The step transform is valid everywhere **outside** it.

The ROC is bounded by the circle `|z| = 1`. That radius is the radius of the **pole** of `X(z) = z/(z - 1)`. A pole is a value of `z` where `X(z)` becomes infinite.

### Visual (optional)
The z-plane with axes `Re(z)` and `Im(z)`, the unit circle `|z| = 1` with its radius drawn, and everything outside the circle shaded and labelled "region of convergence". The inside is left white.
- caption: "For the step, X(z) converges only outside the unit circle."

### Key terms
| Term | Meaning |
|------|---------|
| Region of convergence (ROC) | The values of `z` for which `X(z)` converges. |
| Geometric series | A series with a fixed ratio between terms. |
| Unit circle | The circle `\|z\| = 1`. |
| Pole | A value of `z` where `X(z)` is infinite. |

### Flash quiz
1. What is the z-transform of the unit step?
   - A) `1`
   - B) `z / (z + 1)`
   - C) `1 / (z - 1)`
   - D) `z / (z - 1)`
   - answer: D
   - why: The geometric series sums to `1/(1 - z^-1) = z/(z - 1)`.
2. What is its ROC?
   - A) `|z| > 1`
   - B) `|z| < 1`
   - C) All `z`
   - D) `|z| = 1` only
   - answer: A
   - why: The series converges only if `|z^-1| < 1`.
3. What is `X(z)` for the step at `z = 2`?
   - A) `1`
   - B) `2`
   - C) `4`
   - D) It diverges
   - answer: B
   - why: `1/(1 - 0.5) = 2`.
4. What happens at `z = 0.5`?
   - A) The sum equals 2
   - B) The sum equals 0.5
   - C) The sum grows without limit
   - D) The sum is zero
   - answer: C
   - why: The terms are `1, 2, 4, ...`, so the series diverges. `z = 0.5` is outside the ROC.

---

## L4 · Delta and Geometric Signals

- type: LESSON
- slug: 04-delta-and-geometric-signals
- minutes: 6
- xp: 15
- source pages: 4
- goal: After this page you can write the transforms of `δ[n]` and `a^n`, with their ROC.

### Intro
Two more basic signals appear again and again: the delta sequence and the geometric sequence.

### Section: The delta sequence
`δ[n]` is 1 at `n = 0` and 0 everywhere else. So only one term survives.

```text
            ∞
Z{δ[n]} =   Σ  δ[n] z^(-n)  =  1
           n=0
```

`Z{ }` means "the z-transform of". The result is finite for all `z`.

### Section: The geometric sequence
Take `x[n] = a^n` for `n ≥ 0`.

```text
         ∞
X(z) =   Σ  a^n z^(-n)  =  1 / (1 - a/z)  =  z / (z - a)
        n=0

valid for |a/z| < 1,  that is  |z| > |a|
```

The common ratio is `a/z`.

### Section: The step is a special case
When `a = 1`, `x[n] = 1` for `n ≥ 0`. That is `x[n] = u[n]`, the unit step.

```text
X(z) = z / (z - 1)        ROC: |z| > 1
```

This matches the result from the last page.

### Visual (optional)
- table: columns SIGNAL | TRANSFORM | ROC, rows `δ[n] | 1 | all z`, `a^n u[n] | z/(z - a) | |z| > |a|`, `u[n] | z/(z - 1) | |z| > 1`.
- caption: "The step is the geometric sequence with a = 1."

### Key terms
| Term | Meaning |
|------|---------|
| Delta sequence `δ[n]` | 1 at `n = 0`, 0 elsewhere. |
| Geometric sequence | `x[n] = a^n`, each sample `a` times the last. |
| `Z{ }` | "The z-transform of". |

### Flash quiz
1. What is `Z{δ[n]}`?
   - A) `0`
   - B) `z`
   - C) `1`
   - D) `z/(z - 1)`
   - answer: C
   - why: The only nonzero term is at `n = 0`, and it equals 1.
2. What is the transform of `x[n] = a^n u[n]`?
   - A) `z / (z - a)`
   - B) `a / (z - 1)`
   - C) `z / (z + a)`
   - D) `1 / (z - a)`
   - answer: A
   - why: The series sums to `1/(1 - a/z) = z/(z - a)`.
3. (added example) What is the ROC for `x[n] = (0.5)^n u[n]`?
   - A) `|z| < 0.5`
   - B) `|z| > 1`
   - C) All `z`
   - D) `|z| > 0.5`
   - answer: D
   - why: The ROC is `|z| > |a|`.
4. Which value of `a` turns `a^n u[n]` into the unit step?
   - A) `0`
   - B) `1`
   - C) `-1`
   - D) `z`
   - answer: B
   - why: `1^n = 1` for all `n ≥ 0`.

---

## L5 · Cosine and Sine

- type: LESSON
- slug: 05-cosine-and-sine
- minutes: 7
- xp: 18
- source pages: 5
- goal: After this page you can use linearity to get the transforms of `cos nθ` and `sin nθ`.

### Intro
You can get two transforms for the price of one. Transform a complex exponential, then split the answer into its two parts.

### Section: Linearity
The z-transform is **linear**: you can transform each part of a sum on its own, and constants stay outside.

```text
a·x[n] + b·y[n]   ⇄   a·X(z) + b·Y(z)
```

`⇄` links a signal and its z-transform.

### Section: The complex exponential
`x[n] = e^(jnθ)` is a geometric sequence with `a = e^(jθ)`.

```text
Z{e^(jθn)} = 1 / (1 - e^(jθ)/z) = z / (z - e^(jθ))
```

To make the bottom real, multiply top and bottom by `z - e^(-jθ)`.

```text
     z (z - e^(-jθ))                z (z - e^(-jθ))
= -------------------------  =  ------------------------------
  (z - e^(jθ))(z - e^(-jθ))     z² - (e^(jθ) + e^(-jθ)) z + 1

     z (z - cos θ + j sin θ)
= ---------------------------
       z² - 2z cos θ + 1
```

### Section: Split it into two parts
`e^(jθn) = cos θn + j sin θn`. So:

```text
Z{cos θn + j sin θn} =   z (z - cos θ)              z sin θ
                       ------------------  + j ------------------
                       z² - 2z cos θ + 1       z² - 2z cos θ + 1
```

By linearity, match the real part with the cosine and the `j` part with the sine.

```text
Z{cos nθ} = z (z - cos θ) / (z² - 2z cos θ + 1)
Z{sin nθ} = z sin θ      / (z² - 2z cos θ + 1)
```

### Visual (optional)
- steps: transform `e^(jθn)` → make the bottom real → split into real and `j` parts → read off cosine and sine.
- caption: "One exponential gives both cosine and sine."

### Key terms
| Term | Meaning |
|------|---------|
| Linearity | `a·x[n] + b·y[n]` transforms to `a·X(z) + b·Y(z)`. |
| Complex exponential | `e^(jnθ) = cos nθ + j sin nθ`. |

### Flash quiz
1. What does linearity say about `3x[n] + 2y[n]`?
   - A) It transforms to `3X(z) + 2Y(z)`
   - B) It transforms to `6X(z)Y(z)`
   - C) It transforms to `X(3z) + Y(2z)`
   - D) It transforms to `X(z) + Y(z) + 5`
   - answer: A
   - why: Constants stay outside and each part is transformed on its own.
2. What is `Z{e^(jθn)}` for `n ≥ 0`?
   - A) `1 / (z - θ)`
   - B) `z / (z + e^(jθ))`
   - C) `z / (z - e^(jθ))`
   - D) `e^(jθ) / z`
   - answer: C
   - why: It is the geometric sequence result with `a = e^(jθ)`.
3. What is the bottom of both `Z{cos nθ}` and `Z{sin nθ}`?
   - A) `z² + 2z cos θ + 1`
   - B) `z² - 2z cos θ + 1`
   - C) `z² - 2z sin θ + 1`
   - D) `z - cos θ`
   - answer: B
   - why: Both come from the same fraction, so they share `z² - 2z cos θ + 1`.
4. What is the top of `Z{sin nθ}`?
   - A) `z (z - cos θ)`
   - B) `z cos θ`
   - C) `z - sin θ`
   - D) `z sin θ`
   - answer: D
   - why: The sine is the `j` part, which has `z sin θ` on top.

---

## L6 · The Delay Theorem

- type: LESSON
- slug: 06-the-delay-theorem
- minutes: 6
- xp: 15
- source pages: 5–6, 9
- goal: After this page you can transform a delayed signal.

### Intro
A very important property of the z-transform is the **delay theorem**, also called the shifting property. Delaying a signal just multiplies its transform by a power of `z^-1`.

### Section: The rule
```text
x[n - k]   ⇄   z^(-k) X(z)
```

For example:

```text
Z{x[n - 1]} = z^-1 X(z)
Z{x[n - 2]} = z^-2 X(z)
```

### Section: The unit delay box
A block that delays by one sample is called a **unit delay**. You can label it `z^-1` (working with `X(z)`) or `T` (one sample delay, working with `x[n]`). Both mean the same thing.

```text
x[n] ──▶ [ z^-1 ] ──▶ x[n-1]          x[n] ──▶ [ T ] ──▶ x[n-1]
X(z)                  z^-1 X(z)
```

### Section: Example: a short pulse
Find `X(z)` if `x[n] = u[n] - u[n - 10]`.

The signal is 1 from `n = 0` to `n = 9`, and 0 elsewhere.

```text
         9                    1 - z^-10
X(z) =   Σ  (1) z^(-n)  =    -----------
        n=0                    1 - z^-1
```

(added example) The delay theorem gives the same answer: `1/(1 - z^-1) - z^-10/(1 - z^-1)`.

### Section: The finite sum formula
The pulse uses this useful formula:

```text
S_N = 1 + z^-1 + z^-2 + ... + z^-(N-1) = (1 - z^-N) / (1 - z^-1)

If N → ∞:   S = 1 / (1 - z^-1),   for |z^-1| < 1
```

### Visual (optional)
Two block diagrams side by side, "Unit delay" and "One sample delay", as above. Below them, a stem plot of `x[n] = u[n] - u[n-10]`: value 1 for `n = 0` to `9`.

### Key terms
| Term | Meaning |
|------|---------|
| Delay theorem | `x[n - k]` transforms to `z^(-k) X(z)`. |
| Unit delay | A block that delays a signal by one sample. |

### Flash quiz
1. What is the z-transform of `x[n - 3]`?
   - A) `z^3 X(z)`
   - B) `X(z) - 3`
   - C) `X(z - 3)`
   - D) `z^-3 X(z)`
   - answer: D
   - why: A delay of `k` multiplies the transform by `z^(-k)`.
2. A block labelled `T` in a diagram means:
   - A) Multiply by `T`
   - B) A delay of one sample
   - C) Add all samples
   - D) Reverse time
   - answer: B
   - why: `T` marks a one sample delay, the same as `z^-1`.
3. How many nonzero samples does `u[n] - u[n - 10]` have?
   - A) 9
   - B) 11
   - C) 10
   - D) Infinitely many
   - answer: C
   - why: It is 1 for `n = 0` to `n = 9`.
4. (added example) What is `1 + z^-1 + z^-2 + z^-3`?
   - A) `(1 - z^-4) / (1 - z^-1)`
   - B) `(1 - z^-3) / (1 - z^-1)`
   - C) `1 / (1 - z^-4)`
   - D) `(1 - z^-1) / (1 - z^-4)`
   - answer: A
   - why: There are `N = 4` terms, so use `(1 - z^-N)/(1 - z^-1)`.

---

## L7 · Left-Sided Signals

- type: LESSON
- slug: 07-left-sided-signals
- minutes: 8
- xp: 20
- source pages: 6, 9–10
- goal: After this page you can transform signals that live at negative time and give their ROC.

### Intro
Some signals go backwards in time. Their transforms converge **inside** a circle, not outside it.

### Section: Time reversal
```text
x[-n]   ⇄   X(1/z)    also written X(z^-1)
```

### Section: Example: the reversed step
Find the transform of `x[n] = u[-n]`. Start from the step, `u[n] ⇄ z/(z - 1)`, and replace `z` with `z^-1`.

```text
u[-n]  ⇄  z^-1 / (z^-1 - 1)  =  1 / (1 - z)        ROC: |z| < 1
```

### Section: Example: a left-sided exponential
Find `Y(z)` if `y[n] = -α^n u[-n - 1]`. The step `u[-n - 1]` is 1 only for `n ≤ -1`.

```text
           -1                      ∞                     ∞
Y(z) = -   Σ  (α/z)^n     =   -    Σ  (z/α)^k   =   1 -  Σ  (z/α)^k
         n=-∞                     k=1                   k=0
```

The middle step uses `k = -n`. The sum converges if `|z/α| < 1`, that is `|z| < |α|`.

```text
Y(z) = 1 - 1/(1 - z α^-1) = z / (z - α)        ROC: |z| < |α|
```

### Section: Same formula, different region
`α^n u[n]` also gives `z/(z - α)`, but with ROC `|z| > |α|`. So the formula alone does not identify the signal. You need the ROC too.

In the z-plane, this `Y(z)` has a zero (where it is 0) at the origin and a pole at `z = α`. The ROC is the inside of the circle through the pole.

### Visual (optional)
- two step plots: `u[n + 1]` (0 before `n = -1`, 1 from `n = -1` on) and `u[-(n + 1)]` (1 up to `n = -1`, 0 after). Use stem plots.
- z-plane: a circle of radius `|α|`, inside shaded (ROC), `○` at the origin, `×` at `z = α` on the positive real axis.
- caption: "Left-sided signal: the ROC is inside the pole."

### Key terms
| Term | Meaning |
|------|---------|
| Time reversal | `x[-n]` transforms to `X(z^-1)`. |
| Left-sided signal | A signal that extends towards negative time. |
| Zero | A value of `z` where the transform is 0. |

### Flash quiz
1. What is the z-transform of `x[-n]`?
   - A) `-X(z)`
   - B) `X(-z)`
   - C) `X(z^-1)`
   - D) `z^-1 X(z)`
   - answer: C
   - why: Time reversal replaces `z` with `1/z`.
2. What is the ROC of `u[-n]`?
   - A) `|z| < 1`
   - B) `|z| > 1`
   - C) All `z`
   - D) `|z| > 0.5`
   - answer: A
   - why: Reversing time turns "outside the unit circle" into "inside".
3. What is the ROC of `-α^n u[-n - 1]`?
   - A) `|z| > |α|`
   - B) `|z| < |α|`
   - C) `|z| < 1` for any `α`
   - D) `|z| = |α|`
   - answer: B
   - why: The sum of `(z/α)^k` converges when `|z/α| < 1`.
4. `α^n u[n]` and `-α^n u[-n - 1]` have the same formula `z/(z - α)`. What tells them apart?
   - A) The position of the pole
   - B) The position of the zero
   - C) The linearity property
   - D) The region of convergence
   - answer: D
   - why: One converges outside `|α|`, the other inside.

---

## L8 · Build z-Transforms

- type: LAB
- slug: 08-build-z-transforms
- minutes: 10
- xp: 30
- source pages: 3–6, 9
- practises: L2, L3, L4, L5, L6, L7
- goal: Find z-transforms and their regions of convergence using the basic pairs and properties.

### Brief
You will build transforms from pieces you already know. Write `X(z)` and the ROC where asked, before opening the solution.

### Starter
(added example)
```text
A) x[n] = {1, -3, 0, 2}            starts at n = 0, zero elsewhere
B) x[n] = (0.8)^n u[n]
C) x[n] = 4δ[n] + 2u[n]
D) x[n] = u[n - 3]
E) x[n] = u[n] - u[n - 4]
F) x[n] = cos(nπ/2) u[n]
```

### Tasks
1. Write `X(z)` for A by using the definition.
2. Write `X(z)` and the ROC for B, C and D.
3. Write `X(z)` for E as a single fraction, and list its samples.
4. Write `X(z)` for F and simplify it.

### Expected result
Six transforms. B, C and D each have a ROC.

### Hints
1. C uses linearity. D uses the delay theorem.
2. For F, `cos(π/2) = 0`, so the middle term of the bottom disappears.

### Solution
```text
A) X(z) = 1 - 3z^-1 + 2z^-3

B) X(z) = z / (z - 0.8)                      ROC: |z| > 0.8

C) X(z) = 4 + 2z / (z - 1)                   ROC: |z| > 1

D) X(z) = z^-3 · z/(z - 1) = z^-2 / (z - 1)  ROC: |z| > 1

E) samples {1, 1, 1, 1} at n = 0..3
   X(z) = (1 - z^-4) / (1 - z^-1)

F) X(z) = z (z - 0) / (z² - 0 + 1) = z² / (z² + 1)
```
In C, the sum converges only where both parts converge. The delta part is fine everywhere, so the step decides the ROC. In F, the samples are `1, 0, -1, 0, ...`.

---

## L9 · Multiply by a Sequence

- type: LESSON
- slug: 09-multiply-by-a-sequence
- minutes: 7
- xp: 18
- source pages: 6–7
- goal: After this page you can transform `a^n x[n]` and `n x[n]`.

### Intro
What happens if you multiply a signal by `a^n` or by `n`? Each has its own shortcut.

### Section: Multiply by an exponential
```text
a^n x[n]   ⇄   X(a^-1 z)     that is, X(z/a)
```

A special case is multiplying by `e^(jnθ)`:

```text
e^(jθn) x[n]   ⇄   X(e^(-jθ) z)
```

### Section: Multiply by n
This is called **differentiation in the z-domain**.

```text
n x[n]   ⇄   -z · d/dz X(z)
```

### Section: Example: n times a^n
Find `G(z)` if `g[n] = n a^n` for `n ≥ 0` and `0` for `n < 0`, where `a` is a constant.

Let `x[n] = a^n`, so `X(z) = z/(z - a)`. Then:

```text
dX(z)/dz = -a / (z - a)²

G(z) = -z · dX/dz = -z · ( -a / (z² (1 - a z^-1)²) )

         a z^-1
     = -------------
       (1 - a z^-1)²
```

The ROC is `|z| > |a|`, as listed in the transform table.

### Visual (optional)
- table: columns SIGNAL | TRANSFORM, rows `a^n x[n] | X(z/a)`, `e^(jθn) x[n] | X(e^(-jθ) z)`, `n x[n] | -z dX(z)/dz`.
- steps: pick `x[n]` → write `X(z)` → differentiate → multiply by `-z`.

### Key terms
| Term | Meaning |
|------|---------|
| Multiplication by exponential | `a^n x[n]` transforms to `X(z/a)`. |
| Differentiation in the z-domain | `n x[n]` transforms to `-z dX(z)/dz`. |

### Flash quiz
1. What is the transform of `a^n x[n]`?
   - A) `X(a z)`
   - B) `a X(z)`
   - C) `X(z/a)`
   - D) `z^(-a) X(z)`
   - answer: C
   - why: Multiplying by `a^n` replaces `z` with `a^-1 z`.
2. What is the transform of `n x[n]`?
   - A) `-z dX(z)/dz`
   - B) `z dX(z)/dz`
   - C) `n X(z)`
   - D) `-dX(z)/dz`
   - answer: A
   - why: This is the differentiation property. The `-z` is part of it.
3. What is the transform of `n a^n u[n]`?
   - A) `1 / (1 - a z^-1)`
   - B) `a z^-1 / (1 - a z^-1)`
   - C) `z^-1 / (1 - a z^-1)²`
   - D) `a z^-1 / (1 - a z^-1)²`
   - answer: D
   - why: Differentiating `z/(z - a)` and multiplying by `-z` gives this result.
4. What is the transform of `e^(jθn) x[n]`?
   - A) `X(e^(jθ) z)`
   - B) `X(e^(-jθ) z)`
   - C) `e^(jθ) X(z)`
   - D) `X(z - θ)`
   - answer: B
   - why: It is the exponential rule with `a = e^(jθ)`, so `a^-1 = e^(-jθ)`.

---

## L10 · Convolution Becomes Multiplication

- type: LESSON
- slug: 10-convolution-becomes-multiplication
- minutes: 7
- xp: 18
- source pages: 7–8, 10
- goal: After this page you can convolve two signals by multiplying their transforms.

### Intro
**Convolution**, written `*`, combines an input with a system to give the output. It is a long sum in time. With the z-transform it becomes a simple product.

### Section: The rule
```text
If    y[n] = x[n] * h[n]
then  Y(z) = X(z) · H(z)
```

For causal signals, convolution means:

```text
y[n] = Σ x[k] h[n - k]
        k
```

```text
x[n] ──▶ [ h[n] , H(z) ] ──▶ y[n]
X(z)                          Y(z)
```

### Section: Why it works
Both signals are causal, so write them with steps: `u[k]x[k]` and `u[n-k]h[n-k]`.

```text
              ∞    ∞
Z{x * h} =    Σ  { Σ  u[k]x[k] · u[n-k]h[n-k] } z^(-n)
             n=0  k=-∞

Swap the two sums, then let m = n - k:

         =    Σ u[k]x[k] z^(-k) · { Σ u[m]h[m] z^(-m) }
              k                      m

              ∞                     ∞
         =    Σ x[k] z^(-k)    ·    Σ h[m] z^(-m)
             k=0                   m=0

         =    X(z) · H(z)
```

### Section: Example
Convolve `x1[n] = [1, -2, 1]` with `x2[n] = 1` for `0 ≤ n ≤ 5` (0 elsewhere).

```text
X1(z) = 1 - 2z^-1 + z^-2
X2(z) = 1 + z^-1 + z^-2 + z^-3 + z^-4 + z^-5

Y(z)  = X1(z) · X2(z) = 1 - z^-1 - z^-6 + z^-7

y[n]  = [1, -1, 0, 0, 0, 0, -1, 1]
```

The last step is the **inverse z-transform**: you read each sample from its power of `z^-1`.

Note: the PDF writes `z^-1` twice in `X2(z)`. The second one should be `z^-2`.

### Visual (optional)
- block diagram: input `x[n]` / `X(z)` into a box `h[n]` / `H(z)`, output `y[n]` / `Y(z)`, with a side box "`y = x * h` in time, `Y = X · H` in z".
- three stem plots for the example: `x1`, `x2`, `y`.

### Key terms
| Term | Meaning |
|------|---------|
| Convolution `*` | The operation that gives a system's output from its input and `h[n]`. |
| Impulse response `h[n]` | The signal that describes the system. |
| Inverse z-transform | Recovering the sequence from its transform. |

### Flash quiz
1. If `y[n] = x[n] * h[n]`, what is `Y(z)`?
   - A) `X(z) + H(z)`
   - B) `X(z) * H(z)` computed as a time sum
   - C) `X(z) · H(z)`
   - D) `X(z) / H(z)`
   - answer: C
   - why: Convolution in time is multiplication in the z-domain.
2. In the example, what is `y[1]`?
   - A) `-1`
   - B) `-2`
   - C) `0`
   - D) `1`
   - answer: A
   - why: The `z^-1` term of `Y(z)` has coefficient `-1`.
3. (added example) What is `[1, 1] * [1, 1]`?
   - A) `[1, 1]`
   - B) `[1, 2, 1]`
   - C) `[2, 2]`
   - D) `[1, 0, 1]`
   - answer: B
   - why: `(1 + z^-1)² = 1 + 2z^-1 + z^-2`.
4. Which substitution is used in the proof?
   - A) `z = e^(jθ)`
   - B) `n = -k`
   - C) `k = n + m`, with `m` negative only
   - D) `m = n - k`
   - answer: D
   - why: It separates the double sum into two independent sums.

---

## L11 · The Transfer Function

- type: LESSON
- slug: 11-the-transfer-function
- minutes: 7
- xp: 18
- source pages: 8
- goal: After this page you can go between a difference equation and a transfer function.

### Intro
The **transfer function** (also called the system function) of a system is the output transform divided by the input transform: `H(z) = Y(z)/X(z)`.

### Section: From difference equation to H(z)
A **difference equation** gives the current output from current and past samples.

```text
y[n] = a0 x[n] + a1 x[n-1] + a2 x[n-2] + b1 y[n-1] + b2 y[n-2]
```

Take the z-transform of both sides, using linearity and the delay theorem:

```text
Y(z) = a0 X(z) + a1 X(z) z^-1 + a2 X(z) z^-2 + b1 Y(z) z^-1 + b2 Y(z) z^-2

Y(z) [1 - b1 z^-1 - b2 z^-2] = X(z) [a0 + a1 z^-1 + a2 z^-2]

         Y(z)     a0 + a1 z^-1 + a2 z^-2
H(z) = ------ = --------------------------
         X(z)      1 - b1 z^-1 - b2 z^-2
```

### Section: From H(z) back to the difference equation
Find the difference equation for:

```text
H(z) = (5z + 2) / (z² + 3z + 2)
```

First rewrite it in powers of `z^-1` (divide top and bottom by `z²`), then cross-multiply.

```text
Y(z)     5z^-1 + 2z^-2
---- = -------------------
X(z)    1 + 3z^-1 + 2z^-2

Y(z) + 3Y(z)z^-1 + 2Y(z)z^-2 = 5X(z)z^-1 + 2X(z)z^-2
```

Take the inverse z-transform:

```text
y[n] = 5x[n-1] + 2x[n-2] - 3y[n-1] - 2y[n-2]
```

### Section: Watch the signs
Feedback terms change sign when they move to the bottom of `H(z)`. Later pages write the bottom as `1 + b1 z^-1 + b2 z^-2`. That is only a different choice of sign for `b1` and `b2`.

### Visual (optional)
- steps: difference equation → z-transform both sides → group `Y` and `X` → divide.
- the same four steps drawn in reverse for the second example.

### Key terms
| Term | Meaning |
|------|---------|
| Transfer function `H(z)` | `Y(z)/X(z)`, also called the system function. |
| Difference equation | An equation linking current and past input and output samples. |

### Flash quiz
1. What is `H(z)`?
   - A) `X(z)/Y(z)`
   - B) `Y(z)·X(z)`
   - C) `Y(z) - X(z)`
   - D) `Y(z)/X(z)`
   - answer: D
   - why: The transfer function is output divided by input.
2. (added example) What is `H(z)` for `y[n] = x[n] + 0.5 y[n-1]`?
   - A) `1 / (1 - 0.5z^-1)`
   - B) `1 / (1 + 0.5z^-1)`
   - C) `1 - 0.5z^-1`
   - D) `0.5z^-1`
   - answer: A
   - why: `Y(1 - 0.5z^-1) = X`.
3. What is the first step before turning `H(z) = (5z + 2)/(z² + 3z + 2)` into a difference equation?
   - A) Set `z = e^(jθ)`
   - B) Rewrite it as a ratio of polynomials in `z^-1`
   - C) Differentiate it
   - D) Set `z = 0`
   - answer: B
   - why: Powers of `z^-1` map directly to delays.
4. (added example) What is the difference equation for `H(z) = 1 + 4z^-2`?
   - A) `y[n] = x[n] + 4y[n-2]`
   - B) `y[n] = x[n] + 4x[n+2]`
   - C) `y[n] = x[n] + 4x[n-2]`
   - D) `y[n] = 4x[n] + x[n-2]`
   - answer: C
   - why: `z^-2` on the top is a two sample delay of the input.

---

## L12 · Convolve and Read Diagrams

- type: LAB
- slug: 12-convolve-and-read-diagrams
- minutes: 10
- xp: 30
- source pages: 10–11
- practises: L10, L11
- goal: Convolve two sequences with z-transforms and find `H(z)` from block diagrams.

### Brief
In a block diagram, `+` adds its inputs, a triangle multiplies by the number beside it, and `T` delays by one sample. You will read two diagrams and write `H(z)` for each.

### Starter
```text
Part A (added example)
  x1[n] = [1, -1]      x2[n] = [1, 2, 1]      both start at n = 0

Part B, diagram (i)
  x[n] ──▶ (+) ──┬──▶ y[n]
            ▲    │
            │   [T]
            │    │
            └─a─◁┘
  The output is delayed by T, multiplied by a, and fed back into the adder.

Part B, diagram (ii)
  x[n] ──▶ (+1) ──┬──▶ (+2) ──▶ y[n]
                 [T]
        b1 ◁──────┼──────▷ -a1
                 [T]
        b2 ◁──────┴──────▷ a2
  The b1 and b2 branches feed back into the left adder (+1).
  The -a1 and a2 branches feed forward into the right adder (+2).
```
Build note: draw both diagrams as proper block diagrams with arrows, matching the text above.

### Tasks
1. For Part A, find `y[n] = x1[n] * x2[n]` by multiplying `X1(z)` and `X2(z)`.
2. For diagram (i), write the difference equation, then `H(z)`.
3. For diagram (ii), call the signal just after the left adder `w[n]`. Write an equation for `w[n]` and one for `y[n]`.
4. Turn both equations into the z-domain and find `H(z) = Y(z)/X(z)`.

### Expected result
One sequence for Part A, and one transfer function for each diagram.

### Hints
1. After one `T` the signal is `w[n-1]`. After two it is `w[n-2]`.
2. Find `W(z)/X(z)` and `Y(z)/W(z)`, then multiply them.

### Solution
```text
Part A
  Y(z) = (1 - z^-1)(1 + 2z^-1 + z^-2) = 1 + z^-1 - z^-2 - z^-3
  y[n] = [1, 1, -1, -1]

Diagram (i)
  y[n] = x[n] + a y[n-1]
  H(z) = 1 / (1 - a z^-1)

Diagram (ii)
  w[n] = x[n] + b1 w[n-1] + b2 w[n-2]
  y[n] = w[n] - a1 w[n-1] + a2 w[n-2]

  W/X = 1 / (1 - b1 z^-1 - b2 z^-2)
  Y/W = 1 - a1 z^-1 + a2 z^-2

          1 - a1 z^-1 + a2 z^-2
  H(z) = ------------------------
          1 - b1 z^-1 - b2 z^-2
```
Feed-forward gains appear on the top of `H(z)` with the same sign. Feedback gains appear on the bottom with the sign flipped.

---

## L13 · The Transform Tables

- type: LESSON
- slug: 13-the-transform-tables
- minutes: 6
- xp: 15
- source pages: 11–12
- goal: After this page you can look up a signal or property and use it.

### Intro
You do not need to derive a transform every time. Keep these two tables close.

### Section: Basic z-transforms

| Signal | Transform | ROC |
|--------|-----------|-----|
| `δ[n]` | `1` | all `z` |
| `u[n]` | `1 / (1 - z^-1)` | `\|z\| > 1` |
| `α^n u[n]` | `1 / (1 - α z^-1)` | `\|z\| > \|α\|` |
| `n α^n u[n]` | `α z^-1 / (1 - α z^-1)²` | `\|z\| > \|α\|` |
| `cos(nθ) u[n]` | `(1 - z^-1 cos θ) / (1 - 2 z^-1 cos θ + z^-2)` | `\|z\| > 1` |
| `sin(nθ) u[n]` | `z^-1 sin θ / (1 - 2 z^-1 cos θ + z^-2)` | `\|z\| > 1` |
| `r^n cos(nθ) u[n]` | `(1 - z^-1 r cos θ) / (1 - 2r z^-1 cos θ + r² z^-2)` | `\|z\| > r` |
| `r^n sin(nθ) u[n]` | `z^-1 r sin θ / (1 - 2r z^-1 cos θ + r² z^-2)` | `\|z\| > r` |

Note: the PDF prints the top of the last row as `1 - z^-1 r sin θ`. That is a typo. It should be `z^-1 r sin θ`, matching the `sin(nθ)` row.

### Section: Properties

| Signal | Transform |
|--------|-----------|
| `x[n]` | `X(z)` |
| `a x[n] + b y[n]` | `a X(z) + b Y(z)` |
| `x[n - k]` | `z^(-k) X(z)` |
| `a^n x[n]` | `X(z/a)` |
| `x[-n]` | `X(1/z)` |
| `x[n] * y[n]` | `X(z) · Y(z)` |
| `n x[n]` | `-z dX(z)/dz` |

### Section: The same answer in two forms
The tables use powers of `z^-1`. Earlier pages often used powers of `z`. They are equal:

```text
1 / (1 - α z^-1)  =  z / (z - α)
```

### Section: Sum formulas
```text
S_N = 1 + z^-1 + ... + z^-(N-1) = (1 - z^-N) / (1 - z^-1)
S∞  = 1 / (1 - z^-1),   |z^-1| < 1
```

### Visual (optional)
Show the two tables as the main content, styled as a reference card.

### Key terms
| Term | Meaning |
|------|---------|
| Transform pair | A signal and its matching z-transform. |

### Flash quiz
1. Which signal has transform `1 / (1 - α z^-1)` with `|z| > |α|`?
   - A) `n α^n u[n]`
   - B) `α δ[n]`
   - C) `α^n u[n]`
   - D) `u[n - α]`
   - answer: C
   - why: This is the geometric sequence pair.
2. Which signal has a transform that exists for all `z`?
   - A) `u[n]`
   - B) `δ[n]`
   - C) `cos(nθ) u[n]`
   - D) `α^n u[n]`
   - answer: B
   - why: `Z{δ[n]} = 1`, with no restriction on `z`.
3. What is the ROC of `r^n cos(nθ) u[n]`?
   - A) `|z| > r`
   - B) `|z| > 1` always
   - C) `|z| < r`
   - D) All `z`
   - answer: A
   - why: The factor `r^n` moves the edge of the ROC to radius `r`.
4. Which top belongs to `sin(nθ) u[n]`?
   - A) `1 - z^-1 cos θ`
   - B) `1 - z^-1 sin θ`
   - C) `z^-1 cos θ`
   - D) `z^-1 sin θ`
   - answer: D
   - why: The sine pair has `z^-1 sin θ` on top.

---

## L14 · The Inverse z-Transform

- type: LESSON
- slug: 14-the-inverse-z-transform
- minutes: 7
- xp: 18
- source pages: 12–13
- goal: After this page you can recover `x[n]` with the partial fraction method.

### Intro
The **inverse z-transform** gets the sequence back from its transform.

```text
x[n] = Z^-1{X(z)}
```

`Z^-1` means "inverse z-transform". `X(z)` is the z-transform of `x[n]`.

### Section: Three methods
- **Partial fraction method**: split `X(z)` into simple fractions you can look up.
- **Power series method**.
- **Residue method**: evaluating a contour integral.

The notes work through the partial fraction method only.

### Section: Worked example, factor it
```text
                    z^-1                         z                        z
X(z) = ------------------------------ = ------------------- = --------------------
        1 - 0.25z^-1 - 0.375z^-2        z² - 0.25z - 0.375     (z - 0.75)(z + 0.5)
```

### Section: Split and look up
Keep one `z` outside, then split the rest.

```text
X(z) = z [ A/(z - 0.75) + B/(z + 0.5) ]        A = 4/5,  B = -4/5

X(z) = (4/5) z/(z - 0.75)  -  (4/5) z/(z + 0.5)
```

Each piece is the pair `a^n ⇄ z/(z - a)`. So:

```text
x[n] = (4/5) [ (0.75)^n - (-0.5)^n ],   n > 0
```

This assumes a causal (right-sided) signal. At `n = 0` the formula gives 0.

### Section: How to find A and B
(added example) To get `A`, cover the factor `(z - 0.75)` and put `z = 0.75` in what is left: `1/(0.75 + 0.5) = 4/5`. Do the same with `z = -0.5` for `B`: `1/(-0.5 - 0.75) = -4/5`.

### Visual (optional)
- steps: write in powers of `z` → factor the bottom → keep `z` outside → partial fractions → look up each term.

### Key terms
| Term | Meaning |
|------|---------|
| Inverse z-transform | Recovering `x[n]` from `X(z)`. |
| Partial fractions | Splitting one fraction into a sum of simpler ones. |

### Flash quiz
1. What does the inverse z-transform give you?
   - A) The sequence `x[n]`
   - B) The poles of `H(z)`
   - C) The frequency response
   - D) The sampling period
   - answer: A
   - why: It recovers the discrete-time sequence from `X(z)`.
2. Which is NOT one of the three methods named?
   - A) Partial fractions
   - B) Power series
   - C) The delay method
   - D) Residues
   - answer: C
   - why: The three are partial fractions, power series and residues.
3. In the example, what are the factors of `z² - 0.25z - 0.375`?
   - A) `(z + 0.75)(z - 0.5)`
   - B) `(z - 0.75)(z + 0.5)`
   - C) `(z - 0.25)(z - 0.375)`
   - D) `(z - 0.75)(z - 0.5)`
   - answer: B
   - why: Their product is `z² - 0.25z - 0.375`.
4. In the example, what is `x[1]`?
   - A) `0`
   - B) `0.25`
   - C) `0.8`
   - D) `1`
   - answer: D
   - why: `(4/5)(0.75 - (-0.5)) = (4/5)(1.25) = 1`.

---

## L15 · Invert a z-Transform

- type: LAB
- slug: 15-invert-a-z-transform
- minutes: 9
- xp: 28
- source pages: 13
- practises: L14
- goal: Recover a sequence with partial fractions and check it.

### Brief
You will invert a transform that looks like the worked example. Then you will check the first samples.

### Starter
(added example)
```text
                 z^-1
X(z) = ---------------------------        causal signal
        1 - 0.25z^-1 - 0.125z^-2
```

### Tasks
1. Rewrite `X(z)` in powers of `z` and factor the bottom.
2. Split it as `z [ A/(z - p1) + B/(z - p2) ]` and find `A` and `B`.
3. Write `x[n]`.
4. Work out `x[0]`, `x[1]` and `x[2]`.

### Expected result
A formula for `x[n]` and three sample values.

### Hints
1. Multiply top and bottom by `z²`. Look for two numbers that add to `0.25` and multiply to `-0.125`.
2. The poles are `0.5` and `-0.25`.

### Solution
```text
X(z) = z / (z² - 0.25z - 0.125) = z / ((z - 0.5)(z + 0.25))

A = 1/(0.5 + 0.25) = 4/3        B = -4/3

x[n] = (4/3) [ (0.5)^n - (-0.25)^n ],   n ≥ 0

x[0] = 0
x[1] = (4/3)(0.75) = 1
x[2] = (4/3)(0.25 - 0.0625) = 0.25
```
The samples fit the difference equation `x[n] = δ[n-1] + 0.25 x[n-1] + 0.125 x[n-2]`: `x[2] = 0.25 × 1 = 0.25`.

---

## L16 · From s-Plane to z-Plane

- type: LESSON
- slug: 16-from-s-plane-to-z-plane
- minutes: 6
- xp: 15
- source pages: 2, 13–14
- goal: After this page you can say where each part of the s-plane lands in the z-plane.

### Intro
The z-transform and the Laplace transform are closely linked. One formula maps the s-plane onto the z-plane.

### Section: The mapping
Let `z = e^(sT)`, where `T` is the sampling period and `s = σ + jω`.

```text
z = e^((σ + jω)T) = e^(σT) · e^(jωT) = e^(σT) · e^(jθ)        -π ≤ θ ≤ π
```

So:

```text
|z| = e^(σT)
angle of z = ωT = 2π f/fs = θ        (the digital frequency)
```

### Section: Where things land
As `ω` varies from `-∞` to `∞`:
- The whole `jω` axis maps onto the **unit circle**.
- The **left half** of the s-plane maps **inside** the unit circle.
- The **right half** of the s-plane maps **outside** the unit circle.

The left half is the stable region in the s-plane. So the inside of the unit circle is the stable region in the z-plane.

### Section: The frequency points
For frequency response, the `jω` axis matters most. There `σ = 0`, so:

```text
z = e^(jθ)
```

- `θ = 0` is at `z = 1`.
- `θ = π/2` is at the top of the circle.
- `θ = ±π` is at `z = -1`. That is half the sampling frequency, `f = fs/2`.

### Visual (optional)
Figure 4.1, "Mapping of the s-plane to the z-plane".
- left: s-plane, axes `σ` and `jω`, left half shaded.
- right: z-plane, unit circle with inside shaded, points labelled `θ = 0`, `θ = π/2`, `θ = ±π` (half the sampling frequency), and an anticlockwise arrow along the circle from `θ = 0`.

### Key terms
| Term | Meaning |
|------|---------|
| s-plane | The complex plane of the Laplace variable `s = σ + jω`. |
| z-plane | The complex plane of `z`. |
| Stable region | Left half of the s-plane; inside the unit circle of the z-plane. |

### Flash quiz
1. Where does the `jω` axis map to?
   - A) The real axis of the z-plane
   - B) The origin
   - C) The unit circle
   - D) The outside of the circle
   - answer: C
   - why: On the axis `σ = 0`, so `|z| = 1`.
2. Where does the left half of the s-plane go?
   - A) Inside the unit circle
   - B) Outside the unit circle
   - C) To the left half of the z-plane
   - D) Onto the unit circle
   - answer: A
   - why: `σ < 0` gives `|z| = e^(σT) < 1`.
3. What frequency is at `θ = π`?
   - A) `0`
   - B) `fs/2`
   - C) `fs/4`
   - D) `2 fs`
   - answer: B
   - why: `θ = 2πf/fs`, so `θ = π` gives `f = fs/2`.
4. What is `|z|` when `z = e^(sT)`?
   - A) `ωT`
   - B) `e^(jωT)`
   - C) `σT`
   - D) `e^(σT)`
   - answer: D
   - why: The `e^(jωT)` part has size 1.

---

## L17 · Frequency Response

- type: LESSON
- slug: 17-frequency-response
- minutes: 8
- xp: 20
- source pages: 14–16
- goal: After this page you can get `H(θ)` and `|H(θ)|` from `H(z)`.

### Intro
Often you need the **frequency response** of a discrete-time system: how it treats each frequency. You get it straight from the z-transform.

### Section: Walk around the unit circle
Set `z = e^(jθ)`. Evaluating `H(z)` around the unit circle gives the Fourier transform of the system.

```text
H(θ) = H(z) at z = e^(jθ),        -π ≤ θ ≤ π
```

`|H(θ)|` is the **magnitude response**: how much each frequency is scaled.

### Section: Example 1
`H(z) = 1 / (1 - a z^-1)` with `0 < a < 1`, say `a = 0.6`.

```text
H(θ) = 1 / (1 - a e^(-jθ)) = 1 / ((1 - a cos θ) + j a sin θ)

|H(θ)| = 1 / sqrt((1 - a cos θ)² + (a sin θ)²)
       = 1 / sqrt(1 - 2a cos θ + a²)
```

The value is largest at `θ = 0`: `1/(1 - a)`. It is smallest at `θ = ±π`: `1/(1 + a)`. With `a = 0.6` these are `2.5` and `0.625` (added example values).

### Section: Example 2
`H(z) = 1 - z^-1`.

```text
H(θ) = 1 - e^(-jθ)

|H(θ)| = sqrt((1 - cos θ)² + (-sin θ)²) = sqrt(2 - 2 cos θ)
```

It is `0` at `θ = 0` and `2` at `θ = ±π`.

### Section: Back to hertz
`θ = ωT = 2πf/fs`. So the range `-π` to `π` is the range `-fs/2` to `fs/2` in analogue frequency.

### Visual (optional)
- plot 1: `|H(θ)|` for `a = 0.6`, peak `1/(1-a)` at 0, falling to `1/(1+a)` at `±π`. Add a second axis below labelled `-fs/2 | 0 | fs/2`.
- plot 2: `|H(θ)| = sqrt(2 - 2 cos θ)`, zero at 0, rising to 2 at `±π`.
- caption: "The first favours low frequencies. The second favours high ones."

### Key terms
| Term | Meaning |
|------|---------|
| Frequency response `H(θ)` | `H(z)` evaluated on the unit circle. |
| Magnitude response `\|H(θ)\|` | The size of `H(θ)` at each frequency. |

### Flash quiz
1. How do you get `H(θ)` from `H(z)`?
   - A) Set `z = θ`
   - B) Set `z = e^(jθ)`
   - C) Set `z = e^(θ)`
   - D) Differentiate `H(z)`
   - answer: B
   - why: The frequency response is `H(z)` on the unit circle.
2. For `H(z) = 1/(1 - a z^-1)`, `0 < a < 1`, what is `|H(0)|`?
   - A) `1/(1 + a)`
   - B) `1 - a`
   - C) `a`
   - D) `1/(1 - a)`
   - answer: D
   - why: At `θ = 0`, `e^(-jθ) = 1`.
3. For `H(z) = 1 - z^-1`, what is `|H(π)|`?
   - A) `2`
   - B) `0`
   - C) `1`
   - D) `sqrt(2)`
   - answer: A
   - why: `sqrt(2 - 2 cos π) = sqrt(4) = 2`.
4. Which range of `θ` covers the frequency response?
   - A) `0` to `1`
   - B) `-1` to `1`
   - C) `-π` to `π`
   - D) `-fs` to `fs`
   - answer: C
   - why: The digital frequency runs from `-π` to `π`, one full turn of the circle.

---

## L18 · Find Frequency Responses

- type: LAB
- slug: 18-find-frequency-responses
- minutes: 10
- xp: 30
- source pages: 15–16
- practises: L17
- goal: Find `H(θ)` for a system with one zero and one pole and describe its shape.

### Brief
You will evaluate a transfer function on the unit circle, then read what kind of frequencies it keeps.

### Starter
```text
         1 - a     1 + z^-1
H(z) =  ------- · ------------        where 0 < a < 1
           2       1 - a z^-1
```

### Tasks
1. Write `H(θ)`.
2. Write `|H(θ)|`.
3. Find `|H(0)|` and `|H(π)|`.
4. Sketch `|H(θ)|` from `-π` to `π` and say whether it favours low or high frequencies.

### Expected result
A formula for `H(θ)` and `|H(θ)|`, two values, and a sketch.

### Hints
1. Replace every `z^-1` with `e^(-jθ)`.
2. The size of a fraction is the size of the top over the size of the bottom. `|1 + e^(-jθ)| = sqrt(2 + 2 cos θ)`.

### Solution
```text
         1 - a     1 + e^(-jθ)
H(θ) =  ------- · --------------
           2       1 - a e^(-jθ)

           1 - a        sqrt(2 + 2 cos θ)
|H(θ)| =  ------- · ----------------------------
             2       sqrt(1 - 2a cos θ + a²)

|H(0)| = (1 - a)/2 · 2/(1 - a) = 1
|H(π)| = 0
```
The curve starts at 1 at `θ = 0` and falls smoothly to 0 at `θ = ±π`. It favours low frequencies.

---

## L19 · Poles and Zeros

- type: LESSON
- slug: 19-poles-and-zeros
- minutes: 8
- xp: 20
- source pages: 16–18
- goal: After this page you can draw a pole-zero diagram and write `H(z)` from one.

### Intro
The **zeros** of `H(z)` are the values of `z` where `H(z) = 0`. The **poles** are the values of `z` where `H(z) = ∞`.

### Section: Factor the transfer function
If `H(z)` is a rational function (one polynomial over another):

```text
         Y(z)     a0 + a1 z^-1 + ... + aM z^-M
H(z) = ------ = -------------------------------
         X(z)      1 + b1 z^-1 + ... + bL z^-L

              (z - z1)(z - z2) ... (z - zM)
       = a0 · -------------------------------
              (z - p1)(z - p2) ... (z - pL)
```

`z1, z2, ...` are the zeros and `p1, p2, ...` are the poles. They can be real or complex. So `H(z)` is completely set by its poles and zeros, except for the constant `a0`.

Note: the factored form is exact when `M = L`. Otherwise extra poles or zeros sit at the origin.

### Section: The pole-zero diagram
`×` marks a pole and `○` marks a zero. The unit circle `|z| = 1` is an important part of the diagram. From the positions you can infer the frequency response and how stable the system is.

For example: poles at `0.5 ± 0.5j` and `0.75`, and a single zero at `-1`.

### Section: From diagram to H(z)
A diagram has zeros at `±j` and poles at `0.5 ± 0.5j`. `K` is a constant the diagram cannot show.

```text
           K (z - j1)(z + j1)                    K (1 + z^-2)
H(z) = ------------------------------- = -------------------------
        (z - 0.5 - 0.5j)(z - 0.5 + 0.5j)    1 - z^-1 + 0.5 z^-2
```

Note: the PDF prints the bottom as `1 - z^-1 - 0.5z^-2`. The sign of the last term should be `+`.

### Section: From H(z) to diagram
`H(z) = z/(z - a)` has a zero at `z = 0` and a pole at `z = a`.

Now take:

```text
           z^M - a^M
H(z) = ----------------
        z^(M-1) (z - a)
```

The top has `M` zeros, spaced evenly on the circle `|z| = a`. One of them is at `z = a`. It **cancels** the pole at `z = a`. What is left has `M - 1` zeros and `M - 1` poles (all at the origin):

```text
H(z) = (z - z1)(z - z2) ... (z - z_(M-1)) / z^(M-1)
```

Note: the PDF prints the last factor as `(z - M)` and labels the origin "8 poles" for `M = 8`. After cancelling there are 7 zeros and 7 poles.

### Visual (optional)
Draw three pole-zero diagrams.
- A: unit circle, `×` at `0.5 + 0.5j`, `0.5 - 0.5j` and `0.75`; `○` at `-1`.
- B: unit circle, `○` at `j` and `-j`; `×` at `0.5 ± 0.5j`.
- C: circle `|z| = a`, `M = 8`: 7 zeros at angles 45°, 90°, 135°, 180°, 225°, 270°, 315°; no zero at `z = a`; `×` at the origin labelled "7 poles".

### Key terms
| Term | Meaning |
|------|---------|
| Zero | A value of `z` where `H(z) = 0`. |
| Pole | A value of `z` where `H(z) = ∞`. |
| Rational function | One polynomial divided by another. |
| Pole-zero cancellation | A zero and a pole at the same place remove each other. |

### Flash quiz
1. What is a pole of `H(z)`?
   - A) A value of `z` where `H(z) = 0`
   - B) A value of `z` where `H(z) = 1`
   - C) A value of `z` where `H(z) = ∞`
   - D) A point where `θ = π`
   - answer: C
   - why: Poles are where the transfer function blows up.
2. (added example) Where are the zero and pole of `H(z) = (z + 2)/(z - 0.3)`?
   - A) Zero at `-2`, pole at `0.3`
   - B) Zero at `2`, pole at `-0.3`
   - C) Zero at `0.3`, pole at `-2`
   - D) Zero at `-0.3`, pole at `2`
   - answer: A
   - why: The top is zero at `z = -2`; the bottom is zero at `z = 0.3`.
3. What does the pole-zero diagram not tell you?
   - A) Where the poles are
   - B) Where the zeros are
   - C) Whether poles are inside the unit circle
   - D) The constant gain
   - answer: D
   - why: `H(z)` is set by its poles and zeros except for the constant.
4. In `(z^M - a^M)/(z^(M-1)(z - a))`, what happens at `z = a`?
   - A) There is a double pole
   - B) The zero cancels the pole
   - C) There is a double zero
   - D) The system becomes unstable
   - answer: B
   - why: One root of the top is `a`, which removes the factor `(z - a)`.

---

## L20 · Poles and Stability

- type: LESSON
- slug: 20-poles-and-stability
- minutes: 5
- xp: 15
- source pages: 17, 21
- goal: After this page you can judge stability from a pole-zero diagram.

### Intro
One glance at the poles tells you whether a system is stable.

### Section: The rule
For a **stable** system, all the poles must lie **inside** the unit circle. Zeros may lie inside, on, or outside it.

### Section: Stable and causal
A system that is both stable and causal must have all its poles inside the unit circle.

A pole outside the circle contributes one of two things in the inverse transform:
- a right-sided **increasing** exponential, which is not stable, or
- a left-sided decaying exponential, which is not causal.

So a stable and causal system cannot have a pole outside the circle.

### Section: Zeros do not matter here
(added example) A system with a zero at `z = 3` and a pole at `z = 0.5` is stable, when causal. A system with a zero at `z = 0.5` and a pole at `z = 3` is not.

### Visual (optional)
- two z-planes side by side: "stable" with all `×` inside the circle and one `○` outside; "not stable" with one `×` outside.
- caption: "Check the crosses, not the circles."

### Key terms
| Term | Meaning |
|------|---------|
| Stable system | Here: a causal system with all poles inside the unit circle. |
| Causal | The response does not start before the input. |

### Flash quiz
1. Where must the poles of a stable, causal system be?
   - A) On the unit circle
   - B) Outside the unit circle
   - C) Inside the unit circle
   - D) On the real axis
   - answer: C
   - why: All poles must be inside the unit circle.
2. Where may zeros be in a stable system?
   - A) Inside, on, or outside the circle
   - B) Inside only
   - C) On the circle only
   - D) At the origin only
   - answer: A
   - why: The stability rule limits poles, not zeros.
3. A right-sided signal from a pole outside the circle is:
   - A) Decaying
   - B) Constant
   - C) Zero
   - D) An increasing exponential
   - answer: D
   - why: It grows without limit, so the system is not stable.
4. (added example) Which causal system is stable?
   - A) Poles at `0.9` and `1.2`
   - B) Poles at `0.9` and `-0.9`
   - C) Pole at `-1.5`
   - D) Pole at `2`, zero at `0.5`
   - answer: B
   - why: Both poles have size less than 1.

---

## L21 · Complex Pole Pairs

- type: LESSON
- slug: 21-complex-pole-pairs
- minutes: 8
- xp: 20
- source pages: 18–20
- goal: After this page you can predict the shape of an impulse response from where the poles are.

### Intro
Take a system with two **complex conjugate** poles: the same size, opposite angles. Its impulse response oscillates.

### Section: The system
```text
p1 = r e^(jθ)        p2 = r e^(-jθ)        zero: z1 = 0
```

`r` is the distance of each pole from the origin. A typical transfer function is:

```text
                        z                          [     A              B        ]
H(z) = ------------------------------------- =  z  [ ----------  +  ------------ ]
       (z - r e^(jθ)) (z - r e^(-jθ))              [ z - r e^(jθ)   z - r e^(-jθ) ]

           1        [        1                    1          ]
H(z) = ---------- · [ ----------------  -  ------------------ ]
       j 2r sin θ   [ 1 - r e^(jθ) z^-1    1 - r e^(-jθ) z^-1 ]
```

### Section: The impulse response
Invert each term:

```text
h(n) = 1/(j 2r sin θ) · [ (r e^(jθ))^n - (r e^(-jθ))^n ]
     = r^n/(j 2r sin θ) · [ e^(jθn) - e^(-jθn) ]

h(n) = (1/sin θ) · r^(n-1) · sin nθ
```

`θ` is the frequency of oscillation. `r^(n-1)` sets how the size changes. The response decays to zero when `r < 1`. So the system is stable when the poles are inside the unit circle.

### Section: Four cases

| Poles | Impulse response |
|-------|------------------|
| pair inside the circle (`r < 1`) | decaying sinewave; stable |
| pair on the circle (`r = 1`) | sinewave with constant size |
| pair outside the circle (`r > 1`) | growing sinewave |
| one real pole inside (`θ = 0`) | decaying `r^n`, no oscillation |

A pole on the circle is not inside it, so it does not meet the stability rule.

### Visual (optional)
Four rows, each a small z-plane next to a stem plot of `h(n)`.
1. `×` pair inside at `±θ`; decaying sine with dashed envelope `r^n`.
2. `×` pair on the circle; steady sine (the figure draws it between `1` and `-1`).
3. `×` pair outside; growing sine with envelope `r^n`.
4. one `×` on the positive real axis inside; smoothly decaying positive stems `r^n`.

### Key terms
| Term | Meaning |
|------|---------|
| Complex conjugate poles | A pair `r e^(jθ)` and `r e^(-jθ)`. |
| Second order system | A system with two poles. |
| Envelope | The curve that bounds the peaks of the oscillation. |

### Flash quiz
1. What sets whether the oscillation grows or decays?
   - A) The angle `θ`
   - B) The zero at the origin
   - C) The radius `r`
   - D) The sign of `n`
   - answer: C
   - why: The factor `r^(n-1)` shrinks if `r < 1` and grows if `r > 1`.
2. What does `θ` set?
   - A) The frequency of oscillation
   - B) The rate of decay
   - C) The number of poles
   - D) The sampling period
   - answer: A
   - why: The response contains `sin nθ`.
3. What do poles on the unit circle give?
   - A) A decaying sinewave
   - B) A sinewave of constant size
   - C) A growing sinewave
   - D) A single spike
   - answer: B
   - why: `r = 1`, so `r^(n-1) = 1`.
4. One real positive pole inside the circle gives:
   - A) A growing exponential
   - B) A steady sinewave
   - C) A step
   - D) A decaying exponential with no oscillation
   - answer: D
   - why: `θ = 0`, so the response is `r^n`.

---

## L22 · Test for Stability

- type: LAB
- slug: 22-test-for-stability
- minutes: 10
- xp: 30
- source pages: 13, 19
- practises: L14, L19, L20, L21
- goal: Find an impulse response, prove stability, and read a transfer function from a pole-zero map.

### Brief
You will invert one causal system and show when it is stable. Then you will write `H(z)` from a diagram.

### Starter
```text
Part A
              1            a z^-1
H(z) =  ------------  -  ------------        causal system
         1 + a z^-1       1 + a z^-1

Part B (pole-zero map)
  zeros (○) at  z = j  and  z = -j   (on the unit circle)
  poles (×) at  z = 0.5j  and  z = -0.5j
```

### Tasks
1. Find `h[n]` for Part A.
2. Show that the system in Part A is stable if `|a| < 1`.
3. Write `H(z)` for Part B in powers of `z^-1`.
4. Say whether the Part B system is stable, and why.

### Expected result
A formula for `h[n]`, a short stability argument, and a transfer function with a constant `K`.

### Hints
1. Use `b^n u[n] ⇄ 1/(1 - b z^-1)` with `b = -a`. The `a z^-1` on top is a gain and a delay.
2. For Part B, multiply `(z - j)(z + j)` for the top and `(z - 0.5j)(z + 0.5j)` for the bottom.

### Solution
```text
Part A
  h[n] = (-a)^n u[n]  -  a (-a)^(n-1) u[n-1]
       = (-a)^n u[n]  +  (-a)^n u[n-1]

  so  h[0] = 1,  and  h[n] = 2(-a)^n  for n ≥ 1

  H(z) = (1 - a z^-1)/(1 + a z^-1)   has one pole at z = -a

Part B
              z² + 1            1 + z^-2
  H(z) = K ------------  =  K -------------
            z² + 0.25          1 + 0.25 z^-2
```
Part A: the pole `z = -a` is inside the unit circle when `|a| < 1`. Then `(-a)^n` decays to zero, so the system is stable.

Part B: both poles have size 0.5, inside the unit circle, so the system is stable (taken as causal).

---

## L23 · The Resonant System

- type: LESSON
- slug: 23-the-resonant-system
- minutes: 8
- xp: 20
- source pages: 21–22
- goal: After this page you can find the resonant frequency of a second order system from its coefficients.

### Intro
A second order system with complex poles is **resonant**: it responds strongly near one frequency, `θ0`.

### Section: The system
The input goes into an adder. The output is delayed once and fed back with gain `-b1`, and delayed twice and fed back with gain `-b2`.

```text
              1                    z²
H(z) = ---------------------- = --------------       (A)
       1 + b1 z^-1 + b2 z^-2    z² + b1 z + b2
```

This is an **all-pole** system: it has only poles, not counting the zeros at the origin.

### Section: Write it using the poles
```text
p1 = r e^(jθ0) = r cos θ0 + j r sin θ0
p2 = r e^(-jθ0) = r cos θ0 - j r sin θ0

                       z²                               z²
H(z) = ---------------------------------- = --------------------------       (B)
       (z - r e^(jθ0))(z - r e^(-jθ0))       z² - 2r cos θ0 z + r²
```

### Section: Compare (A) and (B)
```text
b1 = -2r cos θ0
b2 = r²

so   cos θ0 = -b1 / (2 sqrt(b2))

and  θ0 = 2π f0 / fs
```

`θ0` is the **resonant frequency**. `f0` is the same frequency in hertz.

Note: the PDF prints `z² + b1 z^-1 + b2` in one line. It should be `z² + b1 z + b2`.

### Section: Sharper poles, sharper peak
Here are four filters with nearly the same `θ0 = π/4`. You can work out `H(θ)` and its magnitude from (A).

| Filter | b1 | b2 = r² | Peak height (about) |
|--------|----|---------|---------------------|
| I | -0.94 | 0.5 | 9 dB |
| II | -1.16 | 0.7 | 13 dB |
| III | -1.34 | 0.9 | 23 dB |
| IV | -1.41 | 0.99 | 43 dB |

As `r` gets closer to 1, the poles get closer to the unit circle. The peaks get taller and narrower.

Note: the peak heights are computed from formula (A) and agree with the PDF graph. The PDF arrow labelled IV points near 23 dB, but filter IV is the tallest curve.

### Visual (optional)
- block diagram: adder with two feedback branches, `z^-1` boxes and gains `-b1`, `-b2`.
- z-plane: two `×` at radius `r` and angles `±θ0`.
- plot: the four magnitude curves in dB against `θ` from `-π` to `π`, y from `-20` to `50`, vertical lines at `±π/4`. Compute the curves as `20·log10|1/(1 + b1 e^(-jθ) + b2 e^(-2jθ))|`.

### Key terms
| Term | Meaning |
|------|---------|
| Resonant frequency `θ0` | The angle of the pole pair, where the response peaks. |
| All-pole system | A system with poles only (apart from zeros at the origin). |
| dB | Decibels, a logarithmic scale for magnitude. |

### Flash quiz
1. What is `b2` in terms of the pole radius?
   - A) `2r`
   - B) `r cos θ0`
   - C) `r²`
   - D) `-2r cos θ0`
   - answer: C
   - why: Comparing (A) with (B) gives `b2 = r²`.
2. Which formula gives the resonant frequency?
   - A) `cos θ0 = -b1/(2 sqrt(b2))`
   - B) `cos θ0 = -b2/(2b1)`
   - C) `cos θ0 = b1/b2`
   - D) `cos θ0 = -2 b1 sqrt(b2)`
   - answer: A
   - why: From `b1 = -2r cos θ0` and `r = sqrt(b2)`.
3. What happens as `r` gets closer to 1?
   - A) The peak gets lower and wider
   - B) The peak gets taller and narrower
   - C) The peak moves to `θ = π`
   - D) The poles turn into zeros
   - answer: B
   - why: Poles close to the unit circle make a sharp, high peak.
4. (added example) A system has `b1 = 0` and `b2 = 0.81`. What is `θ0`?
   - A) `0`
   - B) `π/4`
   - C) `π`
   - D) `π/2`
   - answer: D
   - why: `cos θ0 = 0`, so `θ0 = π/2`.

---

## L24 · Sketch Magnitude Responses

- type: LESSON
- slug: 24-sketch-magnitude-responses
- minutes: 8
- xp: 20
- source pages: 23–25
- goal: After this page you can sketch an approximate magnitude response from a pole-zero diagram.

### Intro
You can sketch `|H(θ)|` without heavy algebra. Walk around the unit circle and watch how close you get to poles and zeros.

### Section: Two simple rules
- Near a **pole** close to the circle, the magnitude is **large**.
- At a **zero** on the circle, the magnitude is **zero**.

### Section: Example 1
```text
                          1 + z^-1
H(z) = ----------------------------------------------
       (1 - 0.9 e^(jπ/4) z^-1)(1 - 0.9 e^(-jπ/4) z^-1)
```

It has a zero at `z = -1` and poles at `0.9 e^(±jπ/4)`. So the magnitude is zero at `θ = π` and large at `θ0 = ±π/4`, because the poles are close to the unit circle.

### Section: Example 2
Zeros at `z = 1` and `z = -1`; poles at `±0.8j`. The response is zero at `θ = 0` and `±π`, and peaks at `±π/2`. Remember that `±π` is `±fs/2`.

### Section: Example 3
Zeros at `±j`; poles at `±0.5j`. The response is zero at `±π/2`, and high at `0` and `±π`.

Note: the PDF labels the y axis "dB" in examples 2 and 3. A true zero would be minus infinity in dB, so treat these as shape sketches of the magnitude. It also labels the left point of the circle `1`; it should be `-1`.

### Section: Chapter checklist
You should now know:
- the properties of z-transforms and how to use them,
- discrete convolution in the time and z domains,
- how to find the inverse z-transform from a transfer function,
- the difference between the z-transform and the Laplace transform, and when to use each,
- how to estimate frequency response from a transfer function,
- how to hand-calculate and plot magnitude and phase responses of simple transfer functions,
- the pole-zero description of a system,
- how to move between pole-zero diagram, transfer function and difference equation, and discuss stability,
- how to derive the resonance frequency equation for a complex pole pair.

### Visual (optional)
Three rows, each a z-plane next to its sketch over `-π` to `π`.
1. `○` at `-1`, `×` at `0.9` radius, angles `±π/4`; two humps at `±π/4`, a dip at 0, zero at `±π`.
2. `○` at `±1`, `×` at `±0.8j`; zero at 0 and `±π`, peaks at `±π/2`.
3. `○` at `±j`, `×` at `±0.5j`; high at 0 and `±π`, zero notches at `±π/2`.

### Key terms
| Term | Meaning |
|------|---------|
| Magnitude response sketch | A rough curve of `\|H(θ)\|` showing peaks and zeros. |

### Flash quiz
1. What does a zero on the unit circle at angle `θz` cause?
   - A) A sharp peak at `θz`
   - B) Zero magnitude at `θz`
   - C) An unstable system
   - D) No change
   - answer: B
   - why: At that frequency `z = e^(jθz)` is exactly the zero, so `H = 0`.
2. Poles at `0.9 e^(±jπ/4)` give a large response near:
   - A) `θ = ±π/4`
   - B) `θ = 0` only
   - C) `θ = ±π`
   - D) `θ = ±3π/4`
   - answer: A
   - why: The poles are close to the circle at those angles.
3. With zeros at `z = ±1` and poles at `±0.8j`, the response is zero at:
   - A) `±π/2`
   - B) `±π/4`
   - C) Nowhere
   - D) `0` and `±π`
   - answer: D
   - why: `z = 1` is `θ = 0` and `z = -1` is `θ = ±π`.
4. With zeros at `±j` and poles at `±0.5j`, the response is:
   - A) Zero at 0, high at `±π/2`
   - B) Flat everywhere
   - C) Zero at `±π/2`, high at 0 and `±π`
   - D) Zero at `±π`, high at `±π/4`
   - answer: C
   - why: The zeros at `±j` sit on the circle at `±π/2`.

---

## L25 · Sketch From Pole-Zero Maps

- type: LAB
- slug: 25-sketch-from-pole-zero-maps
- minutes: 10
- xp: 30
- source pages: 24
- practises: L17, L19, L24
- goal: Sketch the magnitude response of two systems.

### Brief
Use the unit circle to sketch each response. Check a few exact values to make your sketch trustworthy.

### Starter
```text
(a)            1 - a
     H(z) = ------------        0 < a < 1
             1 - a z^-1

(b) pole-zero map
    zeros (○) at  z = j  and  z = -j
    poles (×) at  z = 0.5 + 0.5j  and  z = 0.5 - 0.5j
```

### Tasks
1. For (a), find the pole and zero, and `|H(θ)|`.
2. For (a), find the values at `θ = 0` and `θ = π`, then sketch.
3. For (b), mark where the magnitude is zero and where it should be large.
4. For (b), write `H(z)` with `K = 1`, find the values at `θ = 0`, `π/4` and `π`, then sketch.

### Expected result
Two sketches from `-π` to `π`, symmetric about `θ = 0`.

### Hints
1. (a) has its pole on the positive real axis, so the peak is at `θ = 0`.
2. In (b), the zeros are at `θ = ±π/2`. The poles point towards `±π/4`.

### Solution
```text
(a) pole at z = a, zero at z = 0

    |H(θ)| = (1 - a) / sqrt(1 - 2a cos θ + a²)

    |H(0)| = 1
    |H(π)| = (1 - a)/(1 + a)

(b)          1 + z^-2
    H(z) = ---------------------
            1 - z^-1 + 0.5 z^-2

    |H(0)|   = 4
    |H(π/4)| ≈ 3.9
    |H(π/2)| = 0
    |H(π)|   = 0.8
```
(a) is a smooth hump: 1 at the centre, falling to `(1 - a)/(1 + a)` at `±π`. It favours low frequencies.

(b) stays high from 0 to about `±π/4` (largest, about 4.5, near `±0.19π`), drops to zero at `±π/2`, then rises a little to 0.8 at `±π`.
