---
module: Digital Signal Processing
module_slug: digital-signal-processing
lesson: Chapter 1
lesson_slug: chapter-1
lesson_title: Signals and Systems
chapter_number: 1
source: class material/Digital Signal Processing/Chapter 1.pdf
source_pages: 18
source_2: class material/Digital Signal Processing/slide_chapter_1.pdf
source_2_pages: 22
sub_lesson_count: 18
created: 2026-12-02
updated: 2026-12-04
---

# Ch1 · Signals and Systems

## Overview
This chapter introduces signals and systems, and the move from continuous time to discrete time by sampling. You meet the basic signals: the unit step, periodic signals, sinusoids, exponentials and the unit impulse. After it, you can sample a signal, find digital frequency and period, shift and sketch signals, and turn a simple circuit equation into a difference equation.

Sources: this plan merges two PDFs of the same chapter. The **notes** (`Chapter 1.pdf`, 18 pages) are the primary source. They were prepared by Professor Eliathamby Ambikairajah (UNSW), modified and delivered by Dr. T. Thiruvaran. The **slides** (`slide_chapter_1.pdf`, 22 PDF pages) are a condensed deck based on those notes. The notes' contents page lists a "Problem Sheet 1", but it is in neither PDF, so it is not planned here.

Build notes for the web developer:
- Page references read "notes X; slides Y". Both are PDF page numbers. For the slides this is not the "n / 15" number in the slide footer, because some slides repeat as build-up pages.
- This planner updates an earlier notes-only version. Slugs, titles and order are unchanged. Page references changed in every sub-lesson. Apart from page references, L13 is unchanged; every other sub-lesson has some new or reworded text, so the existing webpages need updating.
- Square brackets such as `x[n]` mean discrete time. Round brackets such as `x(t)` mean continuous time. Keep them exactly as written.
- Discrete-time plots are "stem plots": a vertical line from the axis to a dot at each integer `n`. Never join the dots with a line.
- Where a typo in a source PDF has been fixed, the page says so in a short "Note".

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages              | Slug |
|-----|--------------------------------|--------|-----|----|---------------------------|------|
| L1  | Signals and Systems            | LESSON | 5   | 10 | notes 2; slides 3–7       | 01-signals-and-systems |
| L2  | Continuous and Discrete Time   | LESSON | 5   | 12 | notes 3–4; slides 8–9     | 02-continuous-and-discrete-time |
| L3  | Sample a Signal                | LESSON | 7   | 15 | notes 4–5, 8; slides 9–10 | 03-sample-a-signal |
| L4  | The Sampling Theorem           | LESSON | 5   | 15 | notes 5–6; slides 11      | 04-the-sampling-theorem |
| L5  | Practise Sampling              | LAB    | 8   | 25 | notes 4–6, 8; slides 9–11 | 05-practise-sampling |
| L6  | The Unit Step                  | LESSON | 5   | 12 | notes 6; slides 16        | 06-the-unit-step |
| L7  | Shift a Signal                 | LESSON | 6   | 15 | notes 14; slides 17       | 07-shift-a-signal |
| L8  | Build Signals From Steps       | LESSON | 7   | 18 | notes 7; slides 16        | 08-build-signals-from-steps |
| L9  | Sketch Step Signals            | LAB    | 10  | 30 | notes 7; slides 17        | 09-sketch-step-signals |
| L10 | Periodic Signals               | LESSON | 5   | 12 | notes 9–10; slides 12     | 10-periodic-signals |
| L11 | Digital Frequency              | LESSON | 7   | 18 | notes 8, 10; slides 13    | 11-digital-frequency |
| L12 | Period of a Sinusoid           | LESSON | 8   | 20 | notes 11–12; slides 13–14 | 12-period-of-a-sinusoid |
| L13 | Find Periods and Frequencies   | LAB    | 9   | 28 | notes 10–12; slides 12–14 | 13-find-periods-and-frequencies |
| L14 | Exponential Signals            | LESSON | 5   | 12 | notes 12–13; slides 15    | 14-exponential-signals |
| L15 | The Unit Impulse               | LESSON | 6   | 15 | notes 13–14; slides 16    | 15-the-unit-impulse |
| L16 | Two Kinds of Systems           | LESSON | 5   | 12 | notes 15; slides 18       | 16-two-kinds-of-systems |
| L17 | Make a Difference Equation     | LESSON | 8   | 20 | notes 16–18; slides 18–22 | 17-make-a-difference-equation |
| L18 | Derive a High-Pass Filter      | LAB    | 10  | 30 | notes 17                  | 18-derive-a-high-pass-filter |

---

## L1 · Signals and Systems

- type: LESSON
- slug: 01-signals-and-systems
- minutes: 5
- xp: 10
- source pages: notes 2; slides 3–7
- goal: After this page you can say what a signal is, what a system is, and what system analysis tries to find.

### Intro
The words "signal" and "system" are used in many ways. This page gives you a simple way to think about both, using an electric circuit.

### Section: A system and its signals
One example of a **system** is an electric network. It is made of resistors, capacitors, inductors and energy sources.

**Signals** are the voltages and currents in that network. So signals are functions of time. They are related to each other by a set of equations.

Said more generally:
- A **signal** is a function of an **independent variable** (such as time) that represents a physical quantity.
- A **system** is a set of connected physical or mathematical parts. It processes input **excitations** to produce output **responses**.

### Section: An example circuit
Picture a loop with a voltage source, a resistor `R` and a capacitor `C`. The current in the loop is `i(t)`. The voltage across the capacitor is `vC(t)`.

- The whole circuit is the system.
- `i(t)` and `vC(t)` are signals.

### Section: What system analysis is for
The goal of **system analysis** is to find out how a system behaves, and what output response it gives, when you give it a specific input. The input is also called the **excitation**.

It is often handy to draw a system as a simple box, sometimes called a **black box**. Inputs go in. Outputs come out.

```text
 input  ──▶ ┌────────┐ ──▶ output
 input  ──▶ │ System │ ──▶ output
            └────────┘
```

### Visual (optional)
Two simple drawings side by side.
- circuit (Figure 1.1): a source on the left, resistor `R` along the top, capacitor `C` on the right, a loop arrow labelled `i(t)`, and `vC(t)` marked across the capacitor with + at the top.
- block diagram (Figure 1.2): two arrows labelled "Input" into a box labelled "System", two arrows labelled "Output" out of it.
- caption: "A system as a circuit, and a system as a box."

### Key terms
| Term | Meaning |
|------|---------|
| Signal | A function of an independent variable, such as time, that represents a physical quantity like a voltage or current. |
| System | Connected parts that process inputs to produce outputs, for example an electric network of resistors, capacitors, inductors and energy sources. |
| Excitation | A specific input given to a system. |
| Response | The output a system produces. |
| System analysis | Finding how a system behaves for a given input. |

### Flash quiz
1. In the electric network example, which of these are the signals?
   - A) The resistors and capacitors
   - B) The voltages and currents
   - C) The wires and the box drawing
   - D) The energy sources only
   - answer: B
   - why: Signals are the various voltages and currents in the network. The parts together form the system.
2. What is the objective of system analysis?
   - A) To find how the system behaves for a specific input
   - B) To count the parts in the circuit
   - C) To turn every signal into a constant
   - D) To remove the energy sources
   - answer: A
   - why: System analysis determines the behaviour of a system subjected to a specific input or excitation.
3. What is another word the notes use for the input of a system?
   - A) Response
   - B) Sample
   - C) Period
   - D) Excitation
   - answer: D
   - why: The notes speak of a specific "input or excitation".
4. How is a system often drawn in a general way?
   - A) As a graph of voltage against time
   - B) As a list of numbers
   - C) As a box with inputs and outputs
   - D) As a vertical arrow
   - answer: C
   - why: A box with input and output arrows is a convenient schematic of any system.

---

## L2 · Continuous and Discrete Time

- type: LESSON
- slug: 02-continuous-and-discrete-time
- minutes: 5
- xp: 12
- source pages: notes 3–4; slides 8–9
- goal: After this page you can tell a continuous-time signal from a discrete-time signal.

### Intro
There are two types of signals: continuous-time signals and discrete-time signals. The difference is in the time variable.

### Section: Continuous-time signals
A continuous-time signal is written `x(t)`, with round brackets. The **independent variable** `t` is the thing you choose freely, here time. It is continuous, so `x(t)` is defined for all real values of `t`.

```text
t : continuous time,  -∞ < t < ∞
```

### Section: Discrete-time signals
A discrete-time signal is defined only at separate (discrete) times. So its independent variable `n` takes only a discrete set of values: the integers. A discrete-time signal is a **sequence of numbers**. It is written `x[n]`, with square brackets.

```text
n : discrete time,  n = … -2, -1, 0, 1, 2, …
```

### Section: Examples
- A person's body temperature is a continuous-time signal.
- Stock prices printed in the daily newspaper are a discrete-time signal.
- Voltages and currents, such as those in an analogue circuit, are usually shown as continuous-time signals. They can also be discrete-time signals if they are given only at a discrete set of values of `t`.

### Visual (optional)
- table: columns | CONTINUOUS TIME | DISCRETE TIME; rows: written | `x(t)` | `x[n]`; brackets | round | square; variable | `t`, any real value | `n`, integers only; defined | for all `t` | only at integer `n`; example | body temperature | daily newspaper stock prices.

Two stacked plots (Figure 1.3), both with y from 0 to 3 and x from 0 to 20.
- top: a smooth curve `y = 2 + sin(2πt/20)`, labelled "Continuous-time signal", x axis "time (t)".
- bottom: stem plot of the same values at `n = 0, 1, …, 20`, labelled "Discrete-time signal", x axis "sample number (n)".
- caption: "Same shape. One is defined everywhere, one only at whole sample numbers."

### Key terms
| Term | Meaning |
|------|---------|
| Independent variable | The variable the signal depends on, such as `t` or `n`. |
| Continuous-time signal | A signal `x(t)` defined for all values of `t`. |
| Discrete-time signal | A signal `x[n]` defined only at discrete times; a sequence of numbers. |

### Flash quiz
1. Which statement about a continuous-time signal `x(t)` is correct?
   - A) It is defined only for whole numbers `t`
   - B) It is a list of exactly 20 numbers
   - C) It is defined for all values of `t`
   - D) It is defined only for positive `t`
   - answer: C
   - why: `t` is continuous and ranges from minus infinity to infinity, so `x(t)` is defined for all `t`.
2. Which of these is a discrete-time signal?
   - A) Stock prices printed in the daily newspaper
   - B) A person's body temperature
   - C) A smooth voltage that exists at every instant
   - D) A current known at all values of `t`
   - answer: A
   - why: The newspaper gives one value per day, so the values exist only at discrete times.
3. What values can `n` take?
   - A) Any real number
   - B) Only positive integers
   - C) Only numbers between 0 and 1
   - D) Integers such as -2, -1, 0, 1, 2
   - answer: D
   - why: `n` is discrete time and takes integer values, including negative ones.
4. When can a voltage be treated as a discrete-time signal?
   - A) Never, voltages are always continuous
   - B) When it is specified only at a discrete set of values of `t`
   - C) When it is larger than 1 volt
   - D) When it never changes
   - answer: B
   - why: If you only specify the voltage at separate times, you have a discrete-time signal.

---

## L3 · Sample a Signal

- type: LESSON
- slug: 03-sample-a-signal
- minutes: 7
- xp: 15
- source pages: notes 4–5, 8; slides 9–10
- goal: After this page you can turn a continuous-time formula `x(t)` into a discrete-time formula `x[n]`.

### Intro
A discrete-time signal is often made by **sampling** a continuous-time signal. Sampling means taking the value of `x(t)` at chosen moments.

### Section: The sampling rule
If the samples are equally spaced in time, you replace `t` with `nT`.

```text
x[n] = x(t) |t=nT = x(nT)                         (1.1)

T      : sampling interval, or sampling period (seconds)
fs=1/T : sampling frequency (Hz)
n      : sample number
```

Remember the brackets:
- Square brackets `[ ]` mean a discrete-time signal.
- Round brackets `( )` mean a continuous-time signal.

(added example) If `T = 0.1` s, then `fs = 1/0.1 = 10` Hz. Sample number `n = 3` is taken at `t = 0.3` s.

### Section: Reading a sampled sequence
Sampling the curve in the picture at `t = -T, 0, T, 2T, 3T, 4T` gives this sequence:

```text
x[n] = { 3.5,  4,  3.25,  2,  2.5,  3.0 }
n    =   -1    0    1     2    3     4
```

So `x[-1] = 3.5`, `x[0] = 4`, `x[2] = 2` and `x[4] = 3.0`.

### Section: Undefined is not zero
`x[n]` is defined only for integer values of `n`. It is wrong to think that `x[1.5]` is zero. `x[1.5]` is simply **undefined**.

### Section: Sampling formulas
To sample a formula, write `nT` wherever you see `t`.

```text
1)  x(t) = e^(at)                    x[n] = e^(anT)
2)  x(t) = 10e^(-t) - 5e^(-0.5t)     x[n] = 10e^(-nT) - 5e^(-0.5nT)
```

Note: the lecture notes print the second answer as `10^(-nT) - 5e^(-0.5nT)`. The `e` after `10` is missing. It is fixed above.

### Visual (optional)
- steps (Figure 1.4): analogue signal `x(t)` (a sine wave) → switch that closes `fs = 1/T` times per second → samples `x(nT) = x[n]` (stem plot). The figure in the notes labels the output `x(n)`; use `x[n]`.
- overlay (slides): a dashed smooth curve `x(t)` with stems on top of it at equal spacing `T`, y axis "Amplitude", x axis "t, nT". Caption: "Dashed: continuous x(t). Stems: sampled x[n] = x(nT)."
- two stacked plots (Figure 1.5): top, a smooth curve through the points `(-T, 3.5), (0, 4), (T, 3.25), (2T, 2), (3T, 2.5), (4T, 3.0)` labelled `x(t)`, "T: sampling period". Bottom, stem plot of the same values at `n = -1 … 4` labelled `x[n]`.
- caption: "Sampling keeps the values at t = nT and nothing in between."

### Key terms
| Term | Meaning |
|------|---------|
| Sampling | Forming `x[n]` by taking values of `x(t)` at chosen times. |
| Sampling period `T` | The time between two equally spaced samples. |
| Sampling frequency `fs` | `fs = 1/T`, the sampling rate. |
| Sample number `n` | The integer index of a sample. |

### Flash quiz
1. With equally spaced samples, what is `x[n]`?
   - A) `x(n + T)`
   - B) `x(nT)`
   - C) `x(T/n)`
   - D) `n·x(T)`
   - answer: B
   - why: Equation (1.1) says `x[n] = x(t)` evaluated at `t = nT`.
2. If the sampling period is `T`, what is the sampling frequency?
   - A) `fs = T`
   - B) `fs = 2T`
   - C) `fs = nT`
   - D) `fs = 1/T`
   - answer: D
   - why: The sampling frequency is the reciprocal of the sampling period.
3. What is `x[1.5]` for a discrete-time signal `x[n]`?
   - A) Undefined
   - B) Zero
   - C) The average of `x[1]` and `x[2]`
   - D) Equal to `x[1]`
   - answer: A
   - why: `x[n]` is defined only for integer `n`. It is not zero in between, it is undefined.
4. You sample `x(t) = e^(at)` with period `T`. What is `x[n]`?
   - A) `e^(an/T)`
   - B) `e^(a+nT)`
   - C) `e^(anT)`
   - D) `n·e^(aT)`
   - answer: C
   - why: Replace `t` with `nT`, which gives `e^(anT)`.

---

## L4 · The Sampling Theorem

- type: LESSON
- slug: 04-the-sampling-theorem
- minutes: 5
- xp: 15
- source pages: notes 5–6; slides 11
- goal: After this page you can find the minimum sampling frequency for a signal.

### Intro
How fast do you need to sample so that you lose nothing? The sampling theorem answers this.

### Section: The theorem
This rule is also called the **Nyquist–Shannon sampling criterion**.

Let `fmax` be the highest frequency in an analogue signal `x(t)`. Sample it at a rate `fs` where:

```text
fs ≥ 2·fmax
```

Then `x(t)` can be recovered **exactly** from its sample values, using an ideal **interpolation function** (a function that rebuilds the values between samples).

### Section: Audio CDs
Audio CDs use `fs = 44.1 kHz`. The generally accepted upper limit of human hearing for music is `fmax = 20 kHz`.

```text
2 × fmax = 2 × 20 kHz = 40 kHz
fs = 44.1 kHz  is slightly more than 40 kHz
```

### Section: Aliasing
Sampling too slowly causes a problem called **aliasing**. The notes list it as a limitation to know about, and neither source explains it further. For now, remember that the sampling rate must be at least `2·fmax` to avoid it.

(added example) A signal with `fmax = 4 kHz` needs `fs ≥ 8 kHz`.

### Section: Reading a spectrum
A **spectrum** is a plot of magnitude against frequency. To use the theorem, find the highest frequency where the signal still has content. That is `fmax`. Then double it.

### Visual (optional)
- steps: find the highest frequency `fmax` → multiply by 2 → sample at that rate or faster
- table: columns QUANTITY | AUDIO CD VALUE; rows: highest frequency | 20 kHz; minimum rate | 40 kHz; rate used | 44.1 kHz
- caption: "fs ≥ 2·fmax"

### Key terms
| Term | Meaning |
|------|---------|
| `fmax` | The highest frequency contained in the analogue signal. |
| Sampling theorem | Also called the Nyquist–Shannon criterion. If `fs ≥ 2·fmax`, the signal can be exactly recovered from its samples. |
| Interpolation function | The function used to recover `x(t)` from its samples. |
| Aliasing | A limitation that appears when sampling is not fast enough. |
| Spectrum | A plot of magnitude against frequency. |

### Flash quiz
1. A signal has highest frequency `fmax`. Which condition lets you recover it exactly?
   - A) `fs ≥ fmax`
   - B) `fs ≤ 2·fmax`
   - C) `fs ≥ 2·fmax`
   - D) `fs = fmax/2`
   - answer: C
   - why: The sampling theorem requires the sampling rate to be at least twice the highest frequency.
2. What sampling rate do audio CDs use?
   - A) 44.1 kHz
   - B) 20 kHz
   - C) 40 kHz
   - D) 22.05 kHz
   - answer: A
   - why: CDs use 44.1 kHz, slightly more than twice the 20 kHz limit of hearing.
3. (added example) The highest frequency in a signal is 5 kHz. What is the minimum sampling frequency?
   - A) 2.5 kHz
   - B) 5 kHz
   - C) 7.5 kHz
   - D) 10 kHz
   - answer: D
   - why: The minimum is `2 × 5 kHz = 10 kHz`.
4. What is used to recover `x(t)` from its sample values?
   - A) A derivative
   - B) An interpolation function
   - C) A unit impulse count
   - D) A longer sampling period
   - answer: B
   - why: The theorem says `x(t)` can be exactly recovered using an interpolation function.

---

## L5 · Practise Sampling

- type: LAB
- slug: 05-practise-sampling
- minutes: 8
- xp: 25
- source pages: notes 4–6, 8; slides 9–11
- practises: L3, L4
- goal: Read a sampled sequence, sample a formula, and choose a safe sampling rate.

### Brief
You will use the sampling rule and the sampling theorem on small problems. Write your answers before you open the solution.

### Starter
```text
A) Sequence
   x[n] = { 3.5, 4, 3.25, 2, 2.5, 3.0 }     first value is at n = -1

B) Formula
   x(t) = 10e^(-t) - 5e^(-0.5t)

C) Spectrum of a signal (magnitude against f in kHz)
   The shape is symmetric. It has content from -30 kHz to +30 kHz
   and falls to zero at ±30 kHz. The axis is marked at -30, 0, 15, 30, 45.

D) Sampling period (added example)
   T = 0.125 ms
```

### Tasks
1. From A, write `x[0]`, `x[1]`, `x[3]` and `x[1.5]`.
2. From B, write `x[n]` for a sampling period `T`. Then find `x[0]`.
3. From C, choose the minimum sampling frequency needed to avoid aliasing: (a) 30 kHz, (b) 60 kHz, (c) 45 kHz, (d) none of the above.
4. From D, find the sampling frequency `fs`. Then find the highest signal frequency you can sample safely at this rate.

### Expected result
Four values for task 1 (one of them is not a number), a formula in `n` and `T` with its value at `n = 0`, one letter with a reason, and two frequencies.

### Hints
1. For A, count along from `n = -1`. For B, replace `t` with `nT`.
2. For C, `fmax` is where the spectrum ends, not where the axis ends. For D, use `fs = 1/T`, then `fs ≥ 2·fmax`.

### Solution
```text
1)  x[0] = 4,  x[1] = 3.25,  x[3] = 2.5,  x[1.5] = undefined

2)  x[n] = 10e^(-nT) - 5e^(-0.5nT)
    x[0] = 10 - 5 = 5

3)  (b) 60 kHz
    fmax = 30 kHz,  so fs ≥ 2 × 30 = 60 kHz

4)  fs = 1 / 0.000125 s = 8000 Hz = 8 kHz
    fmax ≤ fs/2 = 4 kHz
```
`x[1.5]` is undefined because `n` must be an integer. In the spectrum, only the highest frequency with content matters. The 45 kHz mark is just part of the axis. The notes ask the spectrum question without printing an answer. The slides give it: `fs = 2 × 30 kHz = 60 kHz`.

---

## L6 · The Unit Step

- type: LESSON
- slug: 06-the-unit-step
- minutes: 5
- xp: 12
- source pages: notes 6; slides 16
- goal: After this page you can define and sketch the unit step in continuous and discrete time.

### Intro
The **unit step** is a signal that is off before time zero and on from time zero. It is one of the basic building blocks, also called **elementary** signals or sequences.

### Section: Continuous-time unit step
```text
u(t) = 1   for t ≥ 0
u(t) = 0   for t < 0              (1.2)
```

The unit step is **discontinuous** at `t = 0`. That means it jumps there.

### Section: Discrete-time unit step
Sample the unit step, `u[n] = u(t)|t=nT`, and you get:

```text
u[n] = 1   for n ≥ 0
u[n] = 0   for n < 0              (1.3)
```

(added example) `u[-2] = 0`, `u[0] = 1`, `u[5] = 1`.

### Section: Look at the boundary
The value at zero belongs to the "on" side. Both definitions use `≥ 0`. So `u(0) = 1` and `u[0] = 1`.

### Visual (optional)
Two plots side by side.
- `u(t)`: flat line at 0 for `t` from -3 to 0, a vertical jump at 0, flat line at 1 from 0 to 4.
- `u[n]`: stem plot, 0 at `n = -3, -2, -1`; 1 at `n = 0, 1, 2, 3, 4`.
- caption: "Off for negative time, on from zero."

### Key terms
| Term | Meaning |
|------|---------|
| Unit step `u(t)` | 1 for `t ≥ 0`, 0 for `t < 0`. |
| Unit step sequence `u[n]` | 1 for `n ≥ 0`, 0 for `n < 0`. |
| Discontinuous | Has a sudden jump. |

### Flash quiz
1. What is `u[0]`?
   - A) 0
   - B) 1
   - C) 0.5
   - D) Undefined
   - answer: B
   - why: The definition gives 1 for `n ≥ 0`, and this includes `n = 0`.
2. What is `u(t)` for `t < 0`?
   - A) 1
   - B) -1
   - C) 0
   - D) `t`
   - answer: C
   - why: Before time zero the unit step is 0.
3. Where is the continuous-time unit step discontinuous?
   - A) At `t = 0`
   - B) At `t = 1`
   - C) At every integer `t`
   - D) Nowhere
   - answer: A
   - why: It jumps from 0 to 1 at `t = 0`.
4. How is `u[n]` obtained from `u(t)`?
   - A) By differentiating `u(t)`
   - B) By delaying `u(t)` by one second
   - C) By doubling `u(t)`
   - D) By sampling `u(t)` at `t = nT`
   - answer: D
   - why: `u[n] = u(t)` evaluated at `t = nT`.

---

## L7 · Shift a Signal

- type: LESSON
- slug: 07-shift-a-signal
- minutes: 6
- xp: 15
- source pages: notes 14; slides 17
- goal: After this page you can delay or advance a signal by `k` samples.

### Intro
You can move a signal left or right in time. This is the simplest way to change a signal. You will need it right away to combine unit steps.

### Section: The shift rule
Shift `x[n]` in time by replacing `n` with `n - k`, where `k` is an integer.

```text
x[n]  →  x[n - k]

k > 0 : delay by k samples    (shift right)
k < 0 : advance by |k| samples (shift left)
```

So `x[n - 2]` is a delay of 2 samples. `x[n + 1]` is an advance of 1 sample (here `k = -1`).

- With a **delay**, every feature of the signal happens `k` samples **later**.
- With an **advance**, written `x[n + |k|]`, every feature happens `|k|` samples **earlier**.

### Section: A worked picture
Take this signal. All values outside the list are 0.

```text
n     : -3    -2   -1    0    1    2    3
x[n]  : 1.5    1   1.5   2   1.5   1   1.5
```

Advance it by 1 sample:

```text
n       : -4    -3   -2   -1    0    1    2
x[n+1]  : 1.5    1   1.5   2   1.5   1   1.5
```

Delay it by 2 samples:

```text
n       : -1    0    1    2    3    4    5
x[n-2]  : 1.5   1   1.5   2   1.5   1   1.5
```

(The values are read from Figure 1.10.) The shape does not change. Only its position does.

### Section: Continuous time works the same way
(added explanation) You use the same idea for `x(t)`. For example, `u(t - 2)` is the unit step moved 2 to the right, so it switches on at `t = 2`. `u(t + 1)` is moved 1 to the left, so it switches on at `t = -1`.

### Visual (optional)
Three stem plots stacked, same x axis from -4 to 5, y from 0 to 2: `x[n]`, `x[n+1]`, `x[n-2]`, using the tables above (zeros elsewhere). Highlight the peak value 2 in each: at `n = 0`, `n = -1` and `n = 2`. An interactive slider for `k` would suit this page.
- caption: "Minus moves right (delay). Plus moves left (advance)."

### Key terms
| Term | Meaning |
|------|---------|
| Time shift | Replacing `n` with `n - k`. |
| Delay | A shift to the right, `k > 0`. |
| Advance | A shift to the left, `k < 0`. |

### Flash quiz
1. What does `x[n - 3]` do to `x[n]`?
   - A) Advances it by 3 samples
   - B) Lowers every value by 3
   - C) Delays it by 3 samples
   - D) Removes 3 samples
   - answer: C
   - why: `k = 3` is positive, so the signal is delayed, which is a shift to the right.
2. Which expression advances `x[n]` by 1 sample?
   - A) `x[n + 1]`
   - B) `x[n - 1]`
   - C) `x[n] + 1`
   - D) `x[n] - 1`
   - answer: A
   - why: `k = -1` gives `x[n + 1]`, a shift to the left.
3. `x[n]` has its peak at `n = 0`. Where is the peak of `x[n - 2]`?
   - A) `n = -2`
   - B) `n = 0`
   - C) `n = 1`
   - D) `n = 2`
   - answer: D
   - why: A delay of 2 moves the peak 2 samples to the right.
4. (added example) At which time does `u(t - 2)` switch on?
   - A) `t = -2`
   - B) `t = 2`
   - C) `t = 0`
   - D) `t = 1`
   - answer: B
   - why: `u(t - 2)` is 1 when `t - 2 ≥ 0`, so from `t = 2`.

---

## L8 · Build Signals From Steps

- type: LESSON
- slug: 08-build-signals-from-steps
- minutes: 7
- xp: 18
- source pages: notes 7; slides 16
- goal: After this page you can sketch a signal made by adding and subtracting shifted, scaled unit steps.

### Intro
You can build new shapes by combining unit steps. Each step can be shifted, scaled, added or subtracted.

### Section: Example 1, a single pulse
Sketch `y[n] = u[n] - u[n - 1]`.

`u[n - 1]` is `u[n]` delayed by 1 sample, so it starts at `n = 1`. Subtract point by point.

```text
n        : -2  -1   0   1   2   3
u[n]     :  0   0   1   1   1   1
u[n-1]   :  0   0   0   1   1   1
y[n]     :  0   0   1   0   0   0
```

Only one sample is left, at `n = 0`. This single-sample pulse has its own name, the **unit impulse** `δ[n]`. You meet it again in a later lesson.

### Section: Example 2, a staircase
Sketch `y(t) = u(t + 1) - 2u(t) + 0.5u(t - 2)`.

Draw each part first:
- `u(t + 1)`: height 1, starts at `t = -1`.
- `2u(t)`: height 2, starts at `t = 0`. It is subtracted.
- `0.5u(t - 2)`: height 0.5, starts at `t = 2`.

Then add them in each time range:

```text
range           u(t+1)   -2u(t)   0.5u(t-2)     y(t)
t < -1             0        0         0           0
-1 ≤ t < 0         1        0         0           1
0 ≤ t < 2          1       -2         0          -1
t ≥ 2              1       -2        0.5        -0.5
```

### Section: A method that always works
1. Find the times where each step switches on.
2. Split the time axis at those times.
3. In each range, add up the parts.
4. Draw the result.

### Visual (optional)
- example 1: three stem plots `u[n]`, `u[n-1]`, `y[n]` for `n = -2 … 3`.
- example 2: four small plots in a 2 by 2 grid, `t` from -3 to 4: `u(t+1)`, `2u(t)`, `0.5u(t-2)`, and the result `y(t)` (0, then 1 on -1 to 0, then -1 on 0 to 2, then -0.5 from 2).
- steps: find switch times → split the axis → add per range → draw

### Key terms
| Term | Meaning |
|------|---------|
| Scaled step | A unit step multiplied by a number, such as `2u(t)`. |
| Shifted step | A unit step that switches on at another time, such as `u(t - 2)`. |
| Point-by-point | Combining signals by working out each time separately. |

### Flash quiz
1. For `y[n] = u[n] - u[n - 1]`, which samples equal 1?
   - A) All samples with `n ≥ 0`
   - B) Only `n = 0`
   - C) Only `n = 1`
   - D) `n = 0` and `n = 1`
   - answer: B
   - why: The two steps cancel from `n = 1` onward, leaving only the sample at `n = 0`.
2. In `y(t) = u(t + 1) - 2u(t) + 0.5u(t - 2)`, what is `y(1)`?
   - A) 1
   - B) -0.5
   - C) -2
   - D) -1
   - answer: D
   - why: At `t = 1`, the sum is `1 - 2 + 0 = -1`.
3. For the same `y(t)`, what is the value for `t ≥ 2`?
   - A) -0.5
   - B) 0.5
   - C) 0
   - D) -1.5
   - answer: A
   - why: `1 - 2 + 0.5 = -0.5`.
4. When does the term `u(t + 1)` switch on?
   - A) `t = 1`
   - B) `t = 0`
   - C) `t = -1`
   - D) `t = 2`
   - answer: C
   - why: It is 1 when `t + 1 ≥ 0`, so from `t = -1`.

---

## L9 · Sketch Step Signals

- type: LAB
- slug: 09-sketch-step-signals
- minutes: 10
- xp: 30
- source pages: notes 7; slides 17
- practises: L6, L7, L8
- goal: Sketch a gated exponential and several flipped and shifted unit steps.

### Brief
These are the practice sketch exercises of the chapter. You will use unit steps to cut out part of a signal (a **windowed** exponential), and then flip (**time-reverse**) and shift a step sequence.

### Starter
```text
1)  x(t) = e^(-3t) [ u(t) - u(t-2) ]

2)  h[n] = u[n]
    p[n] = h[-n]
    q[n] = h[-1-n]
    r[n] = h[1-n]
```

### Tasks
1. Work out `u(t) - u(t - 2)` in the ranges `t < 0`, `0 ≤ t < 2` and `t ≥ 2`.
2. Sketch `x(t)`. Mark its value at `t = 0` and just before `t = 2`.
3. Make a table of `p[n]` for `n = -3 … 3`, then sketch it.
4. Do the same for `q[n]` and `r[n]`.

### Expected result
A decaying curve that exists only between `t = 0` and `t = 2`. Three stem plots that are all "on" to the left and "off" to the right, each switching off at a different place.

### Hints
1. `u(t) - u(t - 2)` works like a window: it is 1 inside one range and 0 outside it.
2. (added explanation) To find `h[-1-n]`, put a value of `n` into `-1-n`, then ask what `h` is there. For example, at `n = 0` you need `h[-1]`, which is 0.
3. `h[something]` is 1 only when that "something" is 0 or more.

### Solution
```text
1)  u(t) - u(t-2) = 0 for t < 0,  1 for 0 ≤ t < 2,  0 for t ≥ 2

    x(t) = e^(-3t)   for 0 ≤ t < 2
    x(t) = 0         otherwise
    x(0) = 1,  just before t = 2:  e^(-6) ≈ 0.0025

2)  n     : -3  -2  -1   0   1   2   3
    p[n]  :  1   1   1   1   0   0   0      (1 for n ≤ 0)
    q[n]  :  1   1   1   0   0   0   0      (1 for n ≤ -1)
    r[n]  :  1   1   1   1   1   0   0      (1 for n ≤ 1)
```
The two steps make a window that keeps the exponential only from 0 to 2. `h[-n]` is the step flipped left to right. Compared with `p[n]`, `q[n]` is moved 1 sample left and `r[n]` is moved 1 sample right. Neither source gives answers to these exercises, so this solution is worked out from the definitions.

---

## L10 · Periodic Signals

- type: LESSON
- slug: 10-periodic-signals
- minutes: 5
- xp: 12
- source pages: notes 9–10; slides 12
- goal: After this page you can say when a signal is periodic and read its period.

### Intro
Some signals repeat the same shape forever. These are **periodic signals**, an important class of signals.

### Section: Continuous time
A continuous-time signal `x(t)` is periodic if there is a positive value `P` for which, for all `t`:

```text
x(t) = x(t + P)                   (1.4)
```

So a time shift of `P` leaves the signal unchanged. We say `x(t)` is periodic with **period** `P`.

### Section: Discrete time
A discrete-time signal `x[n]` is periodic with period `N`, where `N` is a **positive integer**, if for all `n`:

```text
x[n] = x[n + N]                   (1.5)
```

### Section: An example sequence
This sequence repeats every 3 samples, so `N = 3`.

```text
n    : -3  -2  -1   0   1   2   3   4
x[n] :  1   1  -1   1   1  -1   1   1
```

### Section: Side by side
A periodic signal stays the same under a time shift of one period: `P` in continuous time, `N` samples in discrete time. The smallest period is called the **fundamental period**. In discrete time, `N` usually means this smallest positive integer.

### Visual (optional)
- table (comparison): columns CHARACTERISTIC | CONTINUOUS-TIME SIGNAL | DISCRETE-TIME SIGNAL; rows: defining condition | `x(t) = x(t + P)` (eq. 1.4) | `x[n] = x[n + N]` (eq. 1.5); period parameter | positive real value `P` (seconds) | smallest positive integer `N` (samples); where it holds | all continuous time `t` from -∞ to ∞ | all integer sample numbers `n`.
- continuous (based on Figure 1.6): a row of identical rounded humps, one centred at every multiple of `P`, with a double arrow "Period = P" between two neighbouring peaks. Note: the figure in the lecture notes has no hump at `t = 0`, which would break the period. Draw one at 0 as well.
- discrete: stem plot of the `N = 3` table, with "…" at both ends and a bracket over 3 samples.
- caption: "Shift by one period and nothing changes."

### Key terms
| Term | Meaning |
|------|---------|
| Periodic signal | A signal that is unchanged by a time shift of one period. |
| Period `P` | The positive shift for a continuous-time signal: `x(t) = x(t + P)`. |
| Period `N` | The positive integer shift for a discrete-time signal: `x[n] = x[n + N]`. |
| Fundamental period | The smallest period of a signal. |

### Flash quiz
1. Which equation defines a periodic continuous-time signal with period `P`?
   - A) `x(t) = x(t + P)` for all `t`
   - B) `x(t) = x(t) + P` for all `t`
   - C) `x(t) = x(Pt)` for one value of `t`
   - D) `x(t) = -x(t + P)` for all `t`
   - answer: A
   - why: Shifting a periodic signal by `P` leaves it unchanged at every `t`.
2. What must the period `N` of a discrete-time signal be?
   - A) Any real number
   - B) A negative integer
   - C) A multiple of `π`
   - D) A positive integer
   - answer: D
   - why: `N` counts samples, and the definition requires a positive integer.
3. What is the period of the sequence `…, 1, 1, -1, 1, 1, -1, …`?
   - A) 2 samples
   - B) 3 samples
   - C) 4 samples
   - D) 6 samples is the smallest
   - answer: B
   - why: The block `1, 1, -1` repeats every 3 samples.
4. A signal is periodic. What does a time shift of one period do to it?
   - A) Flips it
   - B) Doubles it
   - C) Leaves it unchanged
   - D) Makes it zero
   - answer: C
   - why: That is the defining property of a periodic signal.

---

## L11 · Digital Frequency

- type: LESSON
- slug: 11-digital-frequency
- minutes: 7
- xp: 18
- source pages: notes 8, 10; slides 13
- goal: After this page you can sample a sinusoid and find its digital frequency `θ`.

### Intro
A **sinusoid** is a sine or cosine wave. When you sample one, a new kind of frequency appears: the **digital frequency**.

### Section: The analogue sinusoid
```text
x(t) = A sin(ωa t) = A sin(2π fa t)          (1.6)

A  : amplitude (the peak size of the wave)
fa : analogue frequency (Hz)
ωa : analogue frequency in radians, ωa = 2π fa
```

### Section: Sample it
Replace `t` with `nT`, and remember that `T = 1/fs`.

```text
x[n] = A sin(n ωa T)
     = A sin(2π (fa/fs) n)                   (1.7)
     = A sin(nθ)
```

A cosine works the same way:

```text
x(t) = A cos(ωa t)
x[n] = A cos(ωa nT)
     = A cos(2π fa n (1/fs))
     = A cos(2π (fa/fs) n)
     = A cos(nθ)
```

### Section: Digital frequency
```text
θ = 2π fa/fs = ωa T                          (1.8)
```

`θ` is the digital frequency, measured in radians per sample. Its range is `-π ≤ θ ≤ π`.

(added example) With `fa = 1000` Hz and `fs = 8000` Hz, `θ = 2π × 1000/8000 = π/4` radians.

### Visual (optional)
- token-breakdown: `x[n] =` | `A` = amplitude | `sin(` | `n` = sample number | `θ` = digital frequency, 2π·fa/fs (highlight) | `)`
- steps: `A sin(2π fa t)` → put `t = nT` → put `T = 1/fs` → `A sin(nθ)`
- caption: "Digital frequency depends on both fa and fs."

### Key terms
| Term | Meaning |
|------|---------|
| Sinusoid | A sine or cosine wave. |
| Analogue frequency `fa` | The frequency of the continuous-time sinusoid, in Hz. |
| `ωa` | Analogue frequency in radians, `2π fa`. |
| Digital frequency `θ` | `θ = 2π fa/fs = ωa T`, in radians per sample. |

### Flash quiz
1. Which formula gives the digital frequency?
   - A) `θ = 2π fs/fa`
   - B) `θ = fa/T`
   - C) `θ = 2π fa/fs`
   - D) `θ = 2π fa fs`
   - answer: C
   - why: Equation (1.8) divides the analogue frequency by the sampling frequency and multiplies by `2π`.
2. Which expression is equal to `θ`?
   - A) `ωa T`
   - B) `ωa / T`
   - C) `ωa fs`
   - D) `T / ωa`
   - answer: A
   - why: Since `ωa = 2π fa` and `T = 1/fs`, `ωa T = 2π fa/fs`.
3. (added example) `fa = 2000` Hz and `fs = 8000` Hz. What is `θ`?
   - A) `π/4`
   - B) `π/2`
   - C) `π`
   - D) `4`
   - answer: B
   - why: `θ = 2π × 2000/8000 = π/2`.
4. What range does the notes give for the digital frequency `θ`?
   - A) `0 ≤ θ ≤ 1`
   - B) `-∞ < θ < ∞`
   - C) `0 ≤ θ ≤ 4π`
   - D) `-π ≤ θ ≤ π`
   - answer: D
   - why: The notes state `-π ≤ θ ≤ π`.

---

## L12 · Period of a Sinusoid

- type: LESSON
- slug: 12-period-of-a-sinusoid
- minutes: 8
- xp: 20
- source pages: notes 11–12; slides 13–14
- goal: After this page you can find the period `N` of a discrete-time sinusoid.

### Intro
How many samples does it take for a sampled sinusoid to repeat? You can work it out from the digital frequency.

### Section: The condition
A discrete-time signal is periodic with period length `N` if `N` is the **smallest** (positive) integer for which `x[n + N] = x[n]`. For a sinusoid:

```text
A sin((n + N)θ) = A sin(nθ)
```

This holds for all `n` only if:

```text
Nθ = 2πk            (k is an integer)
```

### Section: The formula
```text
N = 2πk / θ = 2πk / (2π fa/fs)

N = (fs / fa) k                              (1.9)
```

Pick the smallest positive integer `k` that you can, usually `k = 1`. `N` must come out as an integer.

(added example) With `fa = 3000` Hz and `fs = 8000` Hz, `N = (8/3)k`. `k = 1` does not give an integer. The smallest `k` that works is 3, so `N = 8` samples.

### Section: Worked examples
**A.** `fa = 1000` Hz, `fs = 8000` Hz, `k = 1`:

```text
N = fs / fa = 8000 / 1000 = 8 samples
```

Note: the lecture notes print `N = fa / fs = 8`. The fraction is upside down. The correct form, from equation (1.9), is `fs / fa`.

**B.** Find the fundamental period of `x[n] = 10 cos((2π/15)n + π/3)`. The **fundamental period** is the smallest period.

```text
θ = 2π/15
N = 2πk/θ = (2π · 1) / (2π/15) = 15 samples
```

The extra `+ π/3` (a phase) does not change the period.

**C.** A sinusoid has fundamental period `N = 10`. Find the smallest `θ`.

```text
θ = 2πk/N = (2π/10) k
smallest at k = 1:   θ = 2π/10 = π/5 radians per sample
```

Note: both sources label this answer "radians/cycle". Digital frequency is measured in radians per sample, so that unit is used here.

### Section: See it
The wave `x[n] = cos(2πn/12)` has period `N = 12` samples.

### Visual (optional)
Stem plot of `x[n] = cos(2πn/12)` for `n = -15 … 15`, y from -1 to 1, with a bracket "Period N = 12 samples" from `n = 0` to `n = 12` and "…" at both ends (Figure 1.7).
- caption: "Nθ = 2πk: after N samples the angle has gone round a whole number of times."

### Key terms
| Term | Meaning |
|------|---------|
| Period length `N` | The smallest positive integer with `x[n + N] = x[n]`. |
| Fundamental period | The smallest period of a signal. |
| `k` | An integer; the smallest positive one that makes `N` an integer. |

### Flash quiz
1. Which condition makes `A sin(nθ)` repeat every `N` samples?
   - A) `N + θ = 2πk`
   - B) `Nθ = 2πk`
   - C) `Nθ = k`
   - D) `N = θk`
   - answer: B
   - why: The angle added over `N` samples must be a whole number of full turns.
2. `fa = 500` Hz and `fs = 8000` Hz (added example). With `k = 1`, what is `N`?
   - A) 8
   - B) 4
   - C) 32
   - D) 16
   - answer: D
   - why: `N = fs/fa = 8000/500 = 16` samples.
3. What is the fundamental period of `10 cos((2π/15)n + π/3)`?
   - A) 15 samples
   - B) 3 samples
   - C) 10 samples
   - D) 30 samples
   - answer: A
   - why: `θ = 2π/15`, so `N = 2π/θ = 15`.
4. A sinusoid has fundamental period `N = 10`. What is the smallest digital frequency?
   - A) `π/10`
   - B) `2π`
   - C) `π/5`
   - D) `10/(2π)`
   - answer: C
   - why: `θ = 2πk/N` with `k = 1` gives `2π/10 = π/5`.

---

## L13 · Find Periods and Frequencies

- type: LAB
- slug: 13-find-periods-and-frequencies
- minutes: 9
- xp: 28
- source pages: notes 10–12; slides 12–14
- practises: L10, L11, L12
- goal: Calculate digital frequencies and fundamental periods for several signals.

### Brief
You will move between analogue frequency, digital frequency and period. For each signal, show `θ`, the value of `k` you used, and `N`.

### Starter
```text
A)  x(t) = 5 sin(2π · 1000 t),   sampled at fs = 8000 Hz      (added example)
B)  x[n] = cos(2πn/12)
C)  x[n] = cos(4πn/15)                                        (added example)
D)  a sinusoid with fundamental period N = 20                 (added example)
```

### Tasks
1. For A, write `x[n]`, then find `θ` and `N`.
2. For B, find `θ` and `N`.
3. For C, find `θ`, the smallest `k`, and `N`.
4. For D, find the smallest positive digital frequency that the formula `θ = 2πk/N` gives.

### Expected result
Each answer has `θ` in radians and, for A to C, an integer `N`.

### Hints
1. `θ = 2π fa/fs`. In B and C, `θ` is the number that multiplies `n`.
2. `N = 2πk/θ`. Try `k = 1, 2, 3, …` until `N` is an integer. In D, use `k = 1`.

### Solution
```text
A)  x[n] = 5 sin(2π (1000/8000) n) = 5 sin(πn/4)
    θ = π/4,   N = 2π/(π/4) = 8 samples          (k = 1)

B)  θ = 2π/12 = π/6,   N = 12 samples            (k = 1)

C)  θ = 4π/15
    N = 2πk/θ = (15/2) k
    smallest k = 2,   N = 15 samples

D)  θ = 2π · 1 / 20 = π/10
```
C shows why `k` is not always 1. With `k = 1` you would get 7.5, which is not a whole number of samples.

---

## L14 · Exponential Signals

- type: LESSON
- slug: 14-exponential-signals
- minutes: 5
- xp: 12
- source pages: notes 12–13; slides 15
- goal: After this page you can tell whether a discrete-time exponential grows or decays.

### Intro
Another basic signal is the **exponential**. Each sample is the one before it multiplied by the same number.

### Section: The form
In discrete time, a real exponential signal is usually written:

```text
x[n] = c α^n                      (1.10)
```

`c` and `α` are real numbers here.

### Section: Grow or decay
Look at the size of `α`, written `|α|` (its value without the sign).

- If `|α| > 1`, the magnitude of the signal **grows** exponentially, without limit, as `n` increases.
- If `0 < |α| < 1`, you have a **decaying** exponential. Its magnitude shrinks toward zero as `n` gets large.

(added example) With `c = 1`:

```text
n       :  0    1     2      3
α = 2   :  1    2     4      8
α = 0.5 :  1    0.5   0.25   0.125
```

### Visual (optional)
Two stem plots stacked (Figure 1.8), `n` from 0 to 10, y from 0 to 1.
- top: label `α > 1, c > 0`. Values rise: about 0.01, 0.01, 0.02, 0.03, 0.05, 0.08, 0.14, 0.22, 0.37, 0.61, 1.
- bottom: label `0 < α < 1, c > 0`. Values fall: about 1, 0.61, 0.37, 0.22, 0.14, 0.08, 0.05, 0.03, 0.02, 0.01, 0.01.
- An interactive slider for `α` would suit this page.

### Key terms
| Term | Meaning |
|------|---------|
| Discrete-time exponential | `x[n] = c α^n`. |
| Growing exponential | `|α| > 1`: the magnitude increases with `n`. |
| Decaying exponential | `0 < |α| < 1`: the magnitude shrinks toward zero as `n` grows. |

### Flash quiz
1. Which is the usual form of a real discrete-time exponential?
   - A) `x[n] = c n^α`
   - B) `x[n] = c + αn`
   - C) `x[n] = α sin(cn)`
   - D) `x[n] = c α^n`
   - answer: D
   - why: Equation (1.10) puts the sample number `n` in the exponent.
2. Which value of `α` gives a decaying exponential?
   - A) 0.8
   - B) 1.2
   - C) 2
   - D) -3
   - answer: A
   - why: Only 0.8 has `|α| < 1`.
3. What happens to the magnitude when `|α| > 1`?
   - A) It stays constant
   - B) It decays to zero
   - C) It grows exponentially with `n`
   - D) It repeats with period `α`
   - answer: C
   - why: Each step multiplies the size by more than 1.
4. (added example) For `x[n] = 3 · 2^n`, what is `x[2]`?
   - A) 36
   - B) 12
   - C) 7
   - D) 6
   - answer: B
   - why: `3 · 2^2 = 3 · 4 = 12`.

---

## L15 · The Unit Impulse

- type: LESSON
- slug: 15-the-unit-impulse
- minutes: 6
- xp: 15
- source pages: notes 13–14; slides 16
- goal: After this page you can define the unit impulse in continuous and discrete time and link it to the unit step.

### Intro
The **unit impulse** is an important idea in the theory of linear systems. It is a signal concentrated at a single moment.

### Section: Continuous-time impulse
The continuous-time unit impulse is also called the **Dirac delta function**. It is written `δ(t)` and drawn as a vertical arrow at `t = 0`, marked 1.

In the frequency domain (a plot against frequency), its magnitude is 1 at every frequency: a flat line.

### Section: Impulse and step
The impulse is the **derivative** (rate of change) of the unit step.

```text
δ(t) = du(t) / dt                 (1.11)
```

The step is flat everywhere except for its jump at `t = 0`. That is exactly where the impulse sits.

### Section: Discrete-time impulse
The discrete-time version `δ[n]` is also called the **unit sample**.

```text
δ[n] = 1   for n = 0
δ[n] = 0   for n ≠ 0              (1.12)
```

### Section: Step to impulse in discrete time
In discrete time, you get the impulse by subtracting a delayed step from the step:

```text
δ[n] = u[n] - u[n - 1]
```

This is the **step–impulse difference identity**. You have seen it before: `y[n] = u[n] - u[n - 1]` was 1 only at `n = 0`.

(added explanation) It is the discrete partner of equation (1.11). A derivative in continuous time matches a difference between neighbouring samples here.

### Visual (optional)
- time domain (Figure 1.9a): an upward arrow of height 1 at `t = 0`, labelled `δ(t)`.
- frequency domain (Figure 1.9b): a horizontal line at magnitude 1, x axis "Frequency (f)".
- pair: `u(t)` with its jump → arrow labelled "derivative" → `δ(t)`.
- stem plot of `δ[n]` for `n = -3 … 4`: 1 at `n = 0`, 0 elsewhere.
- table: columns | CONTINUOUS TIME | DISCRETE TIME; rows: step | `u(t)` | `u[n]`; impulse | `δ(t)` | `δ[n]`; link | `δ(t) = du(t)/dt` | `δ[n] = u[n] - u[n-1]`.

### Key terms
| Term | Meaning |
|------|---------|
| Unit impulse `δ(t)` | The Dirac delta function, drawn as a vertical arrow. |
| Unit sample `δ[n]` | 1 at `n = 0`, 0 for all other `n`. |
| Time domain | Looking at a signal against time. |
| Frequency domain | Looking at a signal against frequency. |

### Flash quiz
1. Which expression is equal to `δ[n]`?
   - A) `u[n] + u[n - 1]`
   - B) `u[n - 1] - u[n]`
   - C) `u[n] - u[n - 1]`
   - D) `u[n] · n`
   - answer: C
   - why: The two steps cancel everywhere except at `n = 0`, where the result is 1.
2. How is `δ(t)` related to `u(t)`?
   - A) `δ(t)` is the derivative of `u(t)`
   - B) `δ(t)` is the square of `u(t)`
   - C) `δ(t) = u(t) + 1`
   - D) `δ(t) = u(2t)`
   - answer: A
   - why: Equation (1.11) says `δ(t) = du(t)/dt`.
3. What is `δ[3]`?
   - A) 1
   - B) 3
   - C) Undefined
   - D) 0
   - answer: D
   - why: `δ[n]` is 0 for every `n` other than 0.
4. What does the magnitude of the impulse look like in the frequency domain?
   - A) A single spike at zero frequency
   - B) A flat line at 1 for all frequencies
   - C) A sine wave
   - D) A decaying exponential
   - answer: B
   - why: Figure 1.9(b) shows a constant magnitude of 1 across frequency.

---

## L16 · Two Kinds of Systems

- type: LESSON
- slug: 16-two-kinds-of-systems
- minutes: 5
- xp: 12
- source pages: notes 15; slides 18
- goal: After this page you can tell a continuous-time system from a discrete-time system, and name the kind of equation each uses.

### Intro
You now know many signals. A system takes a signal in and gives a signal out, following a rule. Systems also come in two kinds.

### Section: Continuous-time systems
In a **continuous-time system**, the input `x(t)` and the output `y(t)` are continuous-time functions related by a rule.

```text
x(t) ──▶ [ Continuous-Time System ] ──▶ y(t)
```

### Section: Discrete-time systems
In a **discrete-time system**, the input `x[n]` and the output `y[n]` are discrete-time functions related by a rule.

```text
x[n] ──▶ [ Discrete-Time System ] ──▶ y[n]
```

### Section: Differential or difference
This is an important mathematical difference:
- Continuous-time systems are described by **differential equations**. These use derivatives, such as `dy(t)/dt`.
- Discrete-time systems are described by **difference equations**. These use values at different sample numbers, such as `y[n]` and `y[n-1]`.

### Section: One circuit, both kinds
Here is a preview using an RC low-pass filter, a circuit with a resistor and a capacitor. The next lesson shows how to get from the first equation to the second.

```text
continuous (differential equation, 1.13):
   dvC(t)/dt + (1/RC) vC(t) = (1/RC) e(t)

discrete (difference equation):
   vC[n] = ( RC/(RC+T) ) vC[n-1] + ( T/(RC+T) ) e[n]
```

### Visual (optional)
table: columns | CONTINUOUS-TIME SYSTEM | DISCRETE-TIME SYSTEM; rows: input | analogue, `x(t)` | digital, `x[n]`; output | analogue, `y(t)` | digital, `y[n]`; described by | differential equations | difference equations.
Also two block diagrams (Figures 1.11 and 1.12): a smooth curve going into and out of the first box, stem plots going into and out of the second.
- caption: "differenTIAL for continuous, differenCE for discrete."

### Key terms
| Term | Meaning |
|------|---------|
| Continuous-time system | Input and output are continuous-time functions. |
| Discrete-time system | Input and output are discrete-time functions. |
| Differential equation | An equation with derivatives; describes continuous-time systems. |
| Difference equation | An equation linking samples; describes discrete-time systems. |

### Flash quiz
1. What describes a discrete-time system?
   - A) A differential equation
   - B) A difference equation
   - C) Only a circuit diagram
   - D) The sampling theorem
   - answer: B
   - why: Discrete-time systems are characterised by difference equations.
2. What describes a continuous-time system?
   - A) A difference equation
   - B) A table of samples
   - C) A differential equation
   - D) A stem plot
   - answer: C
   - why: Continuous-time systems are characterised by differential equations.
3. What are the input and output of a discrete-time system?
   - A) `x[n]` and `y[n]`
   - B) `x(t)` and `y(t)`
   - C) `x(t)` and `y[n]`
   - D) `T` and `fs`
   - answer: A
   - why: Both are discrete-time functions, written with square brackets.
4. Which equation is a difference equation? (added example)
   - A) `dy(t)/dt + y(t) = x(t)`
   - B) `y(t) = du(t)/dt`
   - C) `d²y(t)/dt² = x(t)`
   - D) `y[n] = 0.5 y[n-1] + x[n]`
   - answer: D
   - why: It links samples at different values of `n` and has no derivatives.

---

## L17 · Make a Difference Equation

- type: LESSON
- slug: 17-make-a-difference-equation
- minutes: 8
- xp: 20
- source pages: notes 16–18; slides 18–22
- goal: After this page you can turn the differential equation of an RC low-pass filter into a difference equation.

### Intro
You can build a discrete-time system from a continuous-time one. Here you do it for a simple RC circuit.

### Section: The circuit
This RC circuit is known as a **low-pass filter** or an **integrator**. It has a source `e(t)`, a resistor `R` in series, and a capacitor `C`. The input signal is `e(t)`. The output signal is the capacitor voltage `vC(t)`.

Simple circuit analysis gives:

```text
dvC(t)/dt + (1/RC) vC(t) = (1/RC) e(t)                (1.13)
```

(added explanation) It comes from `e(t) = R i(t) + vC(t)` with `i(t) = C dvC(t)/dt`.

### Section: Approximate the derivative
Step 1 of 3. If the sampling period `T` is small enough, the slope at `t = nT` is about the change over the last sample, divided by `T`. This is the **Backward Euler approximation**.

```text
dvC(t)/dt |t=nT  ≈  ( vC(nT) - vC(nT - T) ) / T        (1.14)
```

(The lecture notes write `=` here, with the condition that `T` is sufficiently small. The slides write `≈`.)

### Section: Substitute and rearrange
Step 2: put (1.14) into (1.13) and replace `t` with `nT`. Then write samples with square brackets.

```text
( vC[n] - vC[n-1] ) / T + (1/RC) vC[n] = (1/RC) e[n]
```

Step 3: solve for `vC[n]`:

```text
vC[n]  =  ( RC/(RC+T) ) vC[n-1]   +  ( T/(RC+T) ) e[n]
current output          previous output           current input
```

This is the **difference equation**. It is **recursive**: each new output uses the previous output and the current input.

Note: the lecture notes number this boxed equation (1.10), but (1.10) is already used for the exponential signal. It is a numbering typo. The slides give it no number.

(added example) Let `RC = 1`, `T = 0.25`, `e[n] = u[n]` and `vC[-1] = 0`. Then `vC[n] = 0.8 vC[n-1] + 0.2 e[n]`:

```text
n      :  0     1      2       3
vC[n]  :  0.2   0.36   0.488   0.5904
```

### Section: Chapter checklist
By the end of this chapter you should know:
- The difference between signals and systems.
- Uniform sampling `x[n] = x(nT)`, the sampling frequency `fs = 1/T`, and the sampling theorem `fs ≥ 2·fmax` with its limitations (such as aliasing).
- How to tell continuous (analogue) signals from discrete-time (digital) signals.
- How to tell differential equations from difference equations.
- Continuous and discrete periodic signals and their definitions.
- The link between analogue and digital frequency: `θ = 2π fa/fs`.
- The number of samples in a period: `N = 2πk/θ = fs k/fa`.
- The elementary sequences: sinusoids, exponentials `c α^n`, the unit step `u[n]` and the unit impulse `δ[n]`.
- How to manipulate discrete-time signals, such as time shifting `x[n - k]`.
- The unit impulse and its properties.
- How to turn a differential equation into a difference equation with the Backward Euler approximation.

### Visual (optional)
- circuit (Figure 1.13): source `e(t)` (input) on the left, resistor `R` on top, capacitor `C` on the right, output `vC(t)` across `C`.
- slope sketch (labelled "Figure 1.34" in the lecture notes, which should be 1.14): a smooth curve `vc(t)`, two points at `nT - T` and `nT`, horizontal gap `T`, vertical gap `vc(nT) - vc(nT-T)`, badge "Backward Euler approximation, assume T is sufficiently small".
- token-breakdown: `vC[n]` = output | `RC/(RC+T) · vC[n-1]` = from previous output | `T/(RC+T) · e[n]` = from input (highlight)
- steps: circuit → differential equation → approximate the derivative → substitute `t = nT` → difference equation

### Key terms
| Term | Meaning |
|------|---------|
| Low-pass filter (integrator) | The RC circuit with the output taken across the capacitor. |
| Backward Euler approximation | Replacing a derivative with `(current sample - previous sample) / T`. |
| Previous output | The output one sample earlier, `vC[n-1]`. |

### Flash quiz
1. In the low-pass RC circuit, which signal is the output?
   - A) `e(t)`
   - B) `i(t)`
   - C) `R`
   - D) `vC(t)`
   - answer: D
   - why: `e(t)` is regarded as the input and the capacitor voltage `vC(t)` as the output.
2. What replaces `dvC(t)/dt` at `t = nT`?
   - A) `(vC(nT) - vC(nT - T)) / T`
   - B) `(vC(nT) + vC(nT - T)) / T`
   - C) `(vC(nT) - vC(nT - T)) · T`
   - D) `vC(nT) / T`
   - answer: A
   - why: It is the change over one sampling period divided by that period.
3. When is this approximation reasonable?
   - A) When `R` is zero
   - B) When the input is a unit step only
   - C) When the sampling period `T` is sufficiently small
   - D) When `T` is larger than `RC`
   - answer: C
   - why: The notes require `T` to be sufficiently small.
4. In the difference equation, what multiplies the input `e[n]`?
   - A) `RC/(RC+T)`
   - B) `T/(RC+T)`
   - C) `1/RC`
   - D) `T/RC`
   - answer: B
   - why: Solving for `vC[n]` gives coefficient `T/(RC+T)` on the input and `RC/(RC+T)` on the previous output.

---

## L18 · Derive a High-Pass Filter

- type: LAB
- slug: 18-derive-a-high-pass-filter
- minutes: 10
- xp: 30
- source pages: notes 17
- practises: L16, L17
- goal: Derive the difference equation of an RC high-pass filter.

### Brief
Swap the places of the resistor and the capacitor and you get a **high-pass filter**, also called a **differentiator**. Derive a difference equation that relates its output to its input.

### Starter
```text
Series loop:  source e(t)  →  capacitor C  →  resistor R  →  back to source

input  : e(t)
output : vR(t), the voltage across the resistor
current: i(t), the same through C and R
```

### Tasks
1. Write the loop equation linking `e(t)`, the capacitor voltage `vC(t)` and `vR(t)`.
2. Use `i(t) = C dvC(t)/dt` and `vR(t) = R i(t)` to get a differential equation with only `e(t)` and `vR(t)`.
3. Replace each derivative with the Backward Euler approximation and write the result using `[n]`.
4. Solve for `vR[n]`.
5. (added example) With `RC = 1`, `T = 0.25`, `e[n] = u[n]` and `vR[-1] = 0`, calculate `vR[0]`, `vR[1]` and `vR[2]`.

### Expected result
A difference equation that gives `vR[n]` from the previous output `vR[n-1]`, the current input `e[n]` and the previous input `e[n-1]`.

### Hints
1. The source voltage is shared between the two parts: `e(t) = vC(t) + vR(t)`.
2. From the two element equations, `dvC(t)/dt = vR(t)/(RC)`. Differentiate the loop equation and put this in. Note that the input has a derivative too, and `e[n-1]` comes from it. Also, `e[-1] = u[-1] = 0`.

### Solution
```text
Loop:          e(t) = vC(t) + vR(t)
Elements:      vR(t) = R C dvC(t)/dt      →   dvC(t)/dt = vR(t)/(RC)

Differentiate: de(t)/dt = dvC(t)/dt + dvR(t)/dt

So:            dvR(t)/dt + (1/RC) vR(t) = de(t)/dt

Backward Euler:
   ( vR[n] - vR[n-1] ) / T + (1/RC) vR[n] = ( e[n] - e[n-1] ) / T

Solve:
   vR[n] = ( RC/(RC+T) ) ( vR[n-1] + e[n] - e[n-1] )

With RC = 1, T = 0.25:  vR[n] = 0.8 ( vR[n-1] + e[n] - e[n-1] )
   vR[0] = 0.8 (0 + 1 - 0)    = 0.8
   vR[1] = 0.8 (0.8 + 1 - 1)  = 0.64
   vR[2] = 0.8 (0.64 + 1 - 1) = 0.512
```
The output jumps when the input jumps, then fades while the input stays constant. Compare this with the low-pass output in the previous lesson, which rose slowly: at each `n`, the two outputs add up to 1, which is the input. This exercise appears only in the lecture notes, with no answer, so this derivation follows the same method as the low-pass example.
