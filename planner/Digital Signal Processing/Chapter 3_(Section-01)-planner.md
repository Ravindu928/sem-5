---
module: Digital Signal Processing
module_slug: digital-signal-processing
lesson: Chapter 3_(Section-01)
lesson_slug: chapter-3-section-01
lesson_title: Discrete-Time Systems
chapter_number: 3
source: class material/Digital Signal Processing/Chapter 3_(Section-01).pdf
source_pages: 34
sub_lesson_count: 25
created: 2026-12-19
---

# Ch3 · Discrete-Time Systems

## Overview
This chapter is about systems that take a discrete-time signal in and give a discrete-time signal out. You draw them with adders, multipliers and delays, sort them by their properties, and describe them with the impulse response and convolution. After it, you can draw and read block diagrams, classify a system, compute a convolution and check whether a system is stable.

Source: the lecture notes `Chapter 3_(Section-01).pdf`, prepared by Professor Eliathamby Ambikairajah (UNSW), modified and delivered by Dr. T. Thiruvaran.

Build notes for the web developer:
- Page references are PDF page numbers (1 to 34). The number printed at the foot of a page is the PDF page plus 47.
- Square brackets such as `x[n]` mean discrete time. Keep them exactly as written.
- Discrete-time plots are "stem plots": a vertical line from the axis to a dot at each integer `n`. Never join the dots with a line.
- A sequence such as `{4, 5, -3}` starts at `n = 0` unless the page says otherwise.
- In block diagrams, `[T]` is a unit delay, `(+)` is an adder, and `▷a` is a multiplier by `a`. Draw them as real diagrams (box, circle, triangle). The text drawings only show the connections.
- Where a typo in the PDF has been fixed, the page says so in a short "Note".
- Answers marked "worked out here" are not printed in the PDF.

## Sub-lesson map

| #   | Title                         | Type   | Min | XP | Source pages | Slug |
|-----|-------------------------------|--------|-----|----|--------------|------|
| L1  | What a System Does            | LESSON | 4   | 10 | 2            | 01-what-a-system-does |
| L2  | Three Building Blocks         | LESSON | 7   | 15 | 2–5          | 02-three-building-blocks |
| L3  | Draw Difference Equations     | LESSON | 7   | 16 | 5–6          | 03-draw-difference-equations |
| L4  | Three Structure Forms         | LESSON | 8   | 20 | 6–8          | 04-three-structure-forms |
| L5  | Diagrams and Equations        | LAB    | 10  | 30 | 5–9          | 05-diagrams-and-equations |
| L6  | Static or Dynamic             | LESSON | 5   | 12 | 9–10         | 06-static-or-dynamic |
| L7  | Time Invariance               | LESSON | 7   | 18 | 10–11        | 07-time-invariance |
| L8  | Linear Systems                | LESSON | 8   | 20 | 11–12        | 08-linear-systems |
| L9  | Causal Systems                | LESSON | 6   | 15 | 12–13        | 09-causal-systems |
| L10 | Bounded Input, Bounded Output | LESSON | 6   | 15 | 13–14        | 10-bounded-input-bounded-output |
| L11 | Classify Systems              | LAB    | 10  | 30 | 9–14         | 11-classify-systems |
| L12 | Signals as Impulses           | LESSON | 7   | 18 | 15–17        | 12-signals-as-impulses |
| L13 | The Impulse Response          | LESSON | 8   | 20 | 18–19        | 13-the-impulse-response |
| L14 | Output by Convolution         | LESSON | 7   | 18 | 17, 19–21    | 14-output-by-convolution |
| L15 | Finite Impulse Response       | LESSON | 7   | 15 | 21, 23–25    | 15-finite-impulse-response |
| L16 | Infinite Impulse Response     | LESSON | 7   | 18 | 22–23        | 16-infinite-impulse-response |
| L17 | Find Impulse Responses        | LAB    | 9   | 28 | 22, 25–26    | 17-find-impulse-responses |
| L18 | Convolve Short Sequences      | LESSON | 8   | 20 | 29           | 18-convolve-short-sequences |
| L19 | Convolution in Pictures       | LESSON | 7   | 18 | 27–28        | 19-convolution-in-pictures |
| L20 | Compute Convolutions          | LAB    | 9   | 28 | 27–29        | 20-compute-convolutions |
| L21 | Laws of Convolution           | LESSON | 6   | 15 | 26–27        | 21-laws-of-convolution |
| L22 | Cascade Two Systems           | LESSON | 8   | 20 | 30–31        | 22-cascade-two-systems |
| L23 | Solve a System Response       | LAB    | 10  | 30 | 31           | 23-solve-a-system-response |
| L24 | Stability From h[n]           | LESSON | 8   | 20 | 32–34        | 24-stability-from-impulse-response |
| L25 | Check for Stability           | LAB    | 9   | 28 | 32–33        | 25-check-for-stability |

---

## L1 · What a System Does

- type: LESSON
- slug: 01-what-a-system-does
- minutes: 4
- xp: 10
- source pages: 2
- goal: After this page you can define a discrete-time system and write `y[n] = H{x[n]}`.

### Intro
You already know discrete-time signals: sequences of numbers such as `x[n]`. Now you look at the things that change one sequence into another.

### Section: The definition
A **discrete-time system** is a device or algorithm that works on a discrete-time signal by following a well defined rule.

- The signal that goes in is the **input**, also called the **excitation**.
- The signal that comes out is the **output**, also called the **response**.

### Section: The notation
We say the system **transforms** the input `x[n]` into the output `y[n]`:

```text
y[n] = H{ x[n] }                    (3.1)
```

`H` stands for the transformation, or processing, that the system does.

```text
x[n] ──▶ [ H ] ──▶ y[n]
```

(added example) If the rule is "double every sample", the input `{1, 2, 3}` gives the output `{2, 4, 6}`.

### Visual (optional)
- token-breakdown: `y[n]` = output (response) | `=` | `H{ }` = what the system does (highlight) | `x[n]` = input (excitation)
- block diagram (Figure 3.1): arrow `x[n]` into a box `H`, arrow `y[n]` out.

### Key terms
| Term | Meaning |
|------|---------|
| Discrete-time system | A device or algorithm that turns one discrete-time signal into another by a defined rule. |
| Input (excitation) | The signal given to the system. |
| Output (response) | The signal the system produces. |
| `H` | The transformation the system performs. |

### Flash quiz
1. What does `H` stand for in `y[n] = H{x[n]}`?
   - A) The sampling period
   - B) The processing the system does on `x[n]`
   - C) The length of the signal
   - D) The output signal
   - answer: B
   - why: `H` denotes the transformation performed on `x[n]` to produce `y[n]`.
2. What is another name for the input of a system?
   - A) Response
   - B) Coefficient
   - C) Delay
   - D) Excitation
   - answer: D
   - why: The input is also called the excitation, and the output the response.
3. What can a discrete-time system be?
   - A) A device or an algorithm
   - B) Only an electric circuit
   - C) Only a computer program that adds
   - D) A sequence of numbers
   - answer: A
   - why: The definition covers both devices and algorithms.
4. In `y[n] = H{x[n]}`, what is `y[n]`?
   - A) The rule
   - B) The input
   - C) The response
   - D) The excitation
   - answer: C
   - why: `y[n]` is what comes out, the output or response.

---

## L2 · Three Building Blocks

- type: LESSON
- slug: 02-three-building-blocks
- minutes: 7
- xp: 15
- source pages: 2–5
- goal: After this page you can use an adder, a constant multiplier and a unit delay on a sequence.

### Intro
Complex systems are built by connecting a few basic blocks. There are three: the adder, the constant multiplier and the unit delay.

### Section: The adder
An **adder** adds two sequences to form a new one, sample by sample.

```text
x1[n] ──▶ (+) ──▶ y[n] = x1[n] + x2[n]
x2[n] ──▶

x1[n] = {  4, 5, -3 }        (n = 0, 1, 2)
x2[n] = { -2, 4,  3 }
y[n]  = {  2, 9,  0 }
```

You do not need to store either sequence to add them. So the adder is **memoryless**.

### Section: The constant multiplier
A **constant multiplier** scales every input sample by the same number `a`. It is also memoryless.

```text
x[n] ──▶ ▷a ──▶ y[n] = a x[n]

x[n] = { 2,   -5,   6,   8 }      a = 0.1
y[n] = { 0.2, -0.5, 0.6, 0.8 }
```

### Section: The unit delay
A **unit delay** delays the signal by one sample: `y[n] = x[n-1]`. The sample `x[n-1]` is stored in memory at time `n-1` and read back at time `n`. So this block **needs memory**.

It is written as a box labelled `T` (the sampling period) or `z^-1`.

```text
x[n] ──▶ [T] ──▶ y[n] = x[n-1]

n     :  -1   0   1   2   3   4   5   6
x[n]  :   0   1   0   5   7  -2  -1   0
y[n]  :       0   1   0   5   7  -2  -1
```

For example, `y[0] = x[-1] = 0` and `y[1] = x[0] = 1`.

A combination of adders, multipliers and unit delays usually forms a more complex discrete-time system.

### Visual (optional)
Three cards side by side (Figures 3.2, 3.3, 3.4): adder as a circle with `+`, multiplier as a triangle with `a`, delay as a box with `z^-1`. Under each, a badge "memoryless" or "needs memory".

### Key terms
| Term | Meaning |
|------|---------|
| Adder | Adds two sequences sample by sample. |
| Constant multiplier | Scales each sample by a fixed number. |
| Unit delay | Delays a signal by one sample. Written `T` or `z^-1`. |
| Memoryless | Needs no stored samples. |

### Flash quiz
1. Which basic block needs memory?
   - A) The adder
   - B) The constant multiplier
   - C) The unit delay
   - D) None of them
   - answer: C
   - why: It must store `x[n-1]` and recall it at time `n`.
2. `x1[n] = {4, 5, -3}` and `x2[n] = {-2, 4, 3}`. What is the adder output?
   - A) `{2, 9, 0}`
   - B) `{6, 1, -6}`
   - C) `{-8, 20, -9}`
   - D) `{2, 9, 6}`
   - answer: A
   - why: Add sample by sample: `4-2`, `5+4`, `-3+3`.
3. `x[n] = {2, -5, 6, 8}` goes through a multiplier with `a = 0.1`. What is `y[1]`?
   - A) `-5`
   - B) `0.5`
   - C) `0.6`
   - D) `-0.5`
   - answer: D
   - why: `y[1] = 0.1 × x[1] = 0.1 × (-5)`.
4. What does `z^-1` mean in a block diagram?
   - A) Multiply by `-1`
   - B) Delay by one sample
   - C) Advance by one sample
   - D) Divide by `n`
   - answer: B
   - why: `T` and `z^-1` both denote a unit delay.

---

## L3 · Draw Difference Equations

- type: LESSON
- slug: 03-draw-difference-equations
- minutes: 7
- xp: 16
- source pages: 5–6
- goal: After this page you can draw the block diagram of a simple difference equation.

### Intro
A system made of adders, multipliers and unit delays can always be described by a set of **difference equations**. Without delays they would be ordinary algebraic equations.

### Section: A pure delay
Two unit delays in a row give a delay of two samples.

```text
y[n] = x[n-2]

x[n] ──▶ [T] ──x[n-1]──▶ [T] ──▶ y[n] = x[n-2]
```

### Section: A weighted sum of inputs
```text
y[n] = (1/2) x[n] + (1/4) x[n-1] + (1/4) x[n-2]

x[n] ──┬──▶ [T] ──┬──▶ [T] ──┐
       ▷0.5       ▷0.25      ▷0.25
       └──────────┴──────────┴──▶ (+) ──▶ y[n]
```

### Section: Using a past output
Here the output is delayed, scaled and fed back into the adder. This is called **feedback**.

```text
y[n] = x[n] + 0.25 y[n-1]

x[n] ──▶ (+) ───────────┬──▶ y[n]
          ▲             │
          └─ ▷0.25 ◀─ [T] ◀┘
```

### Section: The summation sign
The symbol `Σ` (sum) is a short way to write many terms.

```text
         4
y[n]  =  Σ  x[n-k]  =  x[n] + x[n-1] + x[n-2] + x[n-3] + x[n-4]
        k=0
```

(added explanation) Its diagram is a chain of four unit delays, with all five taps going into one adder.

### Visual (optional)
Draw the three diagrams above as real block diagrams. An interactive "step through n" control would suit the feedback diagram.
- caption: "Delays taken from the input look forward. Delays taken from the output feed back."

### Key terms
| Term | Meaning |
|------|---------|
| Difference equation | An equation that links current and past samples. |
| Feedback | Using a past output to form the current output. |
| `Σ` | Sum of terms over a range of `k`. |

### Flash quiz
1. How many unit delays does `y[n] = x[n-2]` need in a chain?
   - A) 2
   - B) 1
   - C) 0
   - D) 4
   - answer: A
   - why: Each unit delay gives one sample of delay.
2. Which equation uses feedback?
   - A) `y[n] = x[n-2]`
   - B) `y[n] = 0.5 x[n] + 0.25 x[n-1]`
   - C) `y[n] = x[n] + 0.25 y[n-1]`
   - D) `y[n] = x[n] + x[n-1]`
   - answer: C
   - why: It uses the past output `y[n-1]`.
3. In `y[n] = 0.5x[n] + 0.25x[n-1] + 0.25x[n-2]`, what multiplies `x[n-2]`?
   - A) `0.5`
   - B) `0.25`
   - C) `2`
   - D) `1`
   - answer: B
   - why: The coefficient of `x[n-2]` is `1/4`.
4. How many terms are in the sum `Σ x[n-k]` for `k = 0` to `4`?
   - A) 4
   - B) 3
   - C) 8
   - D) 5
   - answer: D
   - why: `k` takes the values 0, 1, 2, 3 and 4.

---

## L4 · Three Structure Forms

- type: LESSON
- slug: 04-three-structure-forms
- minutes: 8
- xp: 20
- source pages: 6–8
- goal: After this page you can draw one equation in Direct Form I, Direct Form II and canonic form.

### Intro
The same difference equation can be built in more than one way. Some ways need less memory. Take this equation:

```text
y[n] = a0 x[n] + a1 x[n-1] - b1 y[n-1]          (3.2)
```

### Section: Direct Form I
Split the equation into two systems. System 1 is the **feedforward part** (it uses inputs). System 2 is the **feedback part** (it uses past outputs).

```text
v[n] = a0 x[n] + a1 x[n-1]       System 1
y[n] = v[n] - b1 y[n-1]          System 2

x[n] ──┬─▷a0─▶(+)──v[n]──▶(+)──┬──▶ y[n]
       │       ▲           ▲   │
      [T]──▷a1─┘      ▷-b1─┘──[T]
```

### Section: Swap the order: Direct Form II
When two systems are connected one after the other (a **cascade**), you can swap their order and the final output stays the same. So put the feedback part first. The signal between them is now `p[n]`.

```text
x[n] ─▶ [System 2] ──p[n]──▶ [System 1] ─▶ y[n]

p[n] = x[n] - b1 p[n-1]               (3.2.a)
y[n] = a0 p[n] + a1 p[n-1]            (3.2.b)
```

### Section: Share the delay: canonic form
Direct Form II has two delays, and both store the same thing, `p[n-1]`. Combine them into one. This is the **canonic form**. Delays are built with computer memory, so it needs less memory.

```text
x[n] ──▶(+)────p[n]──┬──▷a0──▶(+)──▶ y[n]
         ▲           │         ▲
         │          [T]        │
         └──▷-b1──◀──┴──▷a1────┘
                  p[n-1]
```

### Section: Proof that nothing changed
Write (3.2.b) at time `n-1` and multiply it by `b1`:

```text
b1 y[n-1] = a0 b1 p[n-1] + a1 b1 p[n-2]
```

Add this to (3.2.b):

```text
y[n] + b1 y[n-1] = a0 (p[n] + b1 p[n-1]) + a1 (p[n-1] + b1 p[n-2])
                 = a0 x[n]               + a1 x[n-1]
```

The brackets equal `x[n]` and `x[n-1]` because of (3.2.a). Move `b1 y[n-1]` to the right and you get equation (3.2) again.

Note: the notes label both the Direct Form II figure and the canonic form figure "Figure 3.8", and say Figure 3.8 needs less memory than Figure 3.8. The first one should be Figure 3.7. The canonic form is the one that needs less memory.

### Visual (optional)
Three diagrams in tabs: Direct Form I (Figure 3.5), Direct Form II, canonic form (Figure 3.8), plus the swap picture (Figure 3.6). Highlight the delay boxes and show a counter: 2, 2, 1.
- caption: "Same equation, same output, fewer delays."

### Key terms
| Term | Meaning |
|------|---------|
| Feedforward part | The part that uses current and past inputs. |
| Feedback part | The part that uses past outputs. |
| Cascade | Systems connected one after the other. |
| Direct Form I | Feedforward part first, then feedback part. |
| Direct Form II | Feedback part first, then feedforward part. |
| Canonic form | Direct Form II with the two delays combined into one. |

### Flash quiz
1. What comes first in Direct Form II?
   - A) The feedforward part
   - B) A multiplier by `a1`
   - C) The output adder
   - D) The feedback part
   - answer: D
   - why: The order of the two systems is reversed compared with Direct Form I.
2. Why can the canonic form use one delay?
   - A) Both delays in Direct Form II hold the same signal, `p[n-1]`
   - B) The coefficient `a1` is zero
   - C) The output never depends on the past
   - D) Delays do not use memory
   - answer: A
   - why: Identical stored values only need to be stored once.
3. What happens to the final output if you swap the two systems in this cascade?
   - A) It is delayed by one sample
   - B) It changes sign
   - C) It does not change
   - D) It doubles
   - answer: C
   - why: The order can be reversed without changing the input-output relationship.
4. Which equation gives `p[n]` in the canonic form?
   - A) `p[n] = a0 x[n] + a1 x[n-1]`
   - B) `p[n] = x[n] - b1 p[n-1]`
   - C) `p[n] = x[n] - b1 y[n-1]`
   - D) `p[n] = a0 p[n-1] + x[n]`
   - answer: B
   - why: This is equation (3.2.a), the feedback part.

---

## L5 · Diagrams and Equations

- type: LAB
- slug: 05-diagrams-and-equations
- minutes: 10
- xp: 30
- source pages: 5–9
- practises: L2, L3, L4
- goal: Read a block diagram into an equation, then turn an equation into a canonic diagram.

### Brief
You will go both ways: diagram to equation, and equation to diagram. Task 1 is the exercise from the notes. Draw on paper before you open the solution.

### Starter
```text
System A (from the notes)

x[n] ──┬──▷a0──▶ (+) ──┬──▶ y[n]
       │          ▲    │
       │         [T]   │
       │          │    │
       │         (+) ◀──▷b1
       │          ▲
       │         [T]
       │          │
       └──▷a2─────┘

Equation B (added example)
y[n] = 2 x[n] + 3 x[n-1] - 0.5 y[n-1]
```

### Tasks
1. For System A, name the signal going into the middle adder from below and from the right.
2. Write the difference equation of System A.
3. For Equation B, write `a0`, `a1` and `b1` by comparing it with (3.2).
4. Draw Equation B in canonic form, and write the equations for `p[n]` and `y[n]`.
5. Let `x[n] = δ[n]` (1 at `n = 0`, else 0) with all earlier values 0. Find `y[0]`, `y[1]`, `y[2]` from Equation B and again from your `p[n]` equations.

### Expected result
One equation for System A, a one-delay diagram for Equation B, and the same three numbers from both methods.

### Hints
1. Each `[T]` a signal passes through adds one delay. The branch through `a2` passes through two.
2. The `y[n]` branch through `b1` passes through only one delay on its way to the output adder. In (3.2) the feedback term is `- b1 y[n-1]`, so for Equation B, `b1 = 0.5`.

### Solution
```text
1)  from below: a2 x[n-1]        from the right: b1 y[n]

2)  y[n] = a0 x[n] + b1 y[n-1] + a2 x[n-2]

3)  a0 = 2,  a1 = 3,  b1 = 0.5

4)  p[n] = x[n] - 0.5 p[n-1]
    y[n] = 2 p[n] + 3 p[n-1]

    x[n] ──▶(+)────p[n]──┬──▷2──▶(+)──▶ y[n]
             ▲          [T]       ▲
             └──▷-0.5─◀──┴──▷3────┘

5)  p[0] = 1,  p[1] = -0.5,  p[2] = 0.25
    y[0] = 2,  y[1] = 2,     y[2] = -1
```
The answer to task 2 is worked out here, since the notes give none. In System A the `b1` multiplier has no minus sign, so its term is added. Both methods in task 5 agree, as the proof in the earlier lesson says they must.

---

## L6 · Static or Dynamic

- type: LESSON
- slug: 06-static-or-dynamic
- minutes: 5
- xp: 12
- source pages: 9–10
- goal: After this page you can tell a static (memoryless) system from a dynamic one.

### Intro
To analyse and design systems, it helps to sort them by their properties. This chapter uses five: static, time-invariant, linear, causal and stable.

### Section: A property must always hold
A system has a property only if the property holds for **every** possible input signal. If it holds for some inputs but not for others, the system does not have it.

Note: the notes print "holds for some input signals but for others". The word "not" is missing.

### Section: Static systems
A system is **static**, or **memoryless**, if its output at time `n` depends at most on the input sample at that same time. It does not use past or future samples.

```text
y[n] = a x[n]                    static
y[n] = n x[n] + b x^3[n]         static
```

The second one has an `n` in it and a cube, but it still only uses `x[n]`.

### Section: Dynamic systems
A system that is not static is **dynamic**. It is a system **with memory**.

```text
y[n] = x[n] + 3 x[n-1]           dynamic (uses the past)

         N
y[n] =   Σ  x[n-k]               dynamic (uses up to N past samples)
        k=0
```

### Visual (optional)
- table: columns SYSTEM | SAMPLES USED | KIND, one row per example above.
- an `n` axis with the current sample highlighted: static uses only that dot, dynamic reaches to other dots.
- caption: "Only today's sample: static."

### Key terms
| Term | Meaning |
|------|---------|
| Static (memoryless) | Output uses only the input at the same time. |
| Dynamic | Output uses past or future samples. It has memory. |

### Flash quiz
1. Which system is static?
   - A) `y[n] = x[n] + 3x[n-1]`
   - B) `y[n] = x[n-1]`
   - C) `y[n] = x[n] + x[n+1]`
   - D) `y[n] = n x[n] + b x^3[n]`
   - answer: D
   - why: It only uses `x[n]`, even though it multiplies by `n` and cubes.
2. What is another word for a static system?
   - A) Causal
   - B) Memoryless
   - C) Recursive
   - D) Bounded
   - answer: B
   - why: Static and memoryless mean the same here.
3. A property holds for some inputs but not for others. What can you say?
   - A) The system does not have the property
   - B) The system has the property
   - C) The system has half the property
   - D) The system is static
   - answer: A
   - why: A property must hold for every possible input.
4. Why is `y[n] = x[n] + 3x[n-1]` dynamic?
   - A) It has a coefficient of 3
   - B) It adds two numbers
   - C) It needs a past input sample
   - D) It is nonlinear
   - answer: C
   - why: `x[n-1]` must be remembered from the previous time.

---

## L7 · Time Invariance

- type: LESSON
- slug: 07-time-invariance
- minutes: 7
- xp: 18
- source pages: 10–11
- goal: After this page you can test whether a system is time-invariant.

### Intro
If you feed a system the same input a little later, does it give the same output a little later? If yes, it is **time-invariant**.

### Section: The definition
With `y[n] = H{x[n]}`:

```text
              H
x[n - n0]  ──────▶  y[n - n0]
```

A system is time-invariant if a time shift in the input gives an identical time shift in the output. Otherwise it is **time variant**.

### Section: A two-step test
1. Find `w[n]`, the response to the delayed input `x[n-k]`.
2. Find `y[n-k]`: take the output formula and replace every `n` with `n-k`.

If `w[n] = y[n-k]` for every input and every `k`, the system is time-invariant.

### Section: Worked example
Is `y[n] = n x[n]` time variant or time-invariant? (3.3)

```text
step 1:  w[n]   = n x[n-k]

step 2:  y[n-k] = (n-k) x[n-k]
                = n x[n-k] - k x[n-k]

y[n-k] ≠ w[n]     →  time variant
```

The rule multiplies by the time `n` itself, so it behaves differently at different times.

### Visual (optional)
- two paths from `x[n]` to a result. Top: delay, then system, gives `w[n]`. Bottom: system, then delay, gives `y[n-k]`. A large "=?" between the results.
- caption: "Shift then process, or process then shift. Same answer means time-invariant."

### Key terms
| Term | Meaning |
|------|---------|
| Time-invariant | A shift of the input gives the same shift of the output. |
| Time variant | Not time-invariant. |
| `w[n]` | The response to the delayed input. |

### Flash quiz
1. What makes a system time-invariant?
   - A) Its output never changes
   - B) A shift in the input gives an identical shift in the output
   - C) It has no delays
   - D) Its output is bounded
   - answer: B
   - why: That is the definition.
2. For `y[n] = n x[n]`, what is the response `w[n]` to `x[n-k]`?
   - A) `(n-k) x[n-k]`
   - B) `n x[n]`
   - C) `n x[n-k]`
   - D) `(n-k) x[n]`
   - answer: C
   - why: Only the input is delayed. The multiplier `n` is part of the system.
3. For the same system, what is `y[n-k]`?
   - A) `(n-k) x[n-k]`
   - B) `n x[n-k]`
   - C) `n x[n] - k`
   - D) `(n+k) x[n+k]`
   - answer: A
   - why: Every `n` in the output formula becomes `n-k`.
4. (added example) Which system is time variant?
   - A) `y[n] = 5 x[n]`
   - B) `y[n] = x[n] + x[n-1]`
   - C) `y[n] = x^2[n]`
   - D) `y[n] = n x[n-1]`
   - answer: D
   - why: Its multiplier changes with `n`.

---

## L8 · Linear Systems

- type: LESSON
- slug: 08-linear-systems
- minutes: 8
- xp: 20
- source pages: 11–12
- goal: After this page you can test whether a system is linear.

### Intro
A **linear** system treats a mix of inputs the same way it treats each input alone, and then mixes the results.

### Section: The definition
```text
                           H
a1 x1[n] + a2 x2[n]  ──────────▶  a1 y1[n] + a2 y2[n]        (3.4)
```

`a1` and `a2` are any constants. `y1[n]` is the response to `x1[n]`, and `y2[n]` is the response to `x2[n]`.

The test: put `a x1[n] + b x2[n]` into the system. Check if you get `a y1[n] + b y2[n]`.

### Section: Example 1, linear
The three sample averager:

```text
y[n] = (1/3) { x[n+1] + x[n] + x[n-1] }

H{ a x1[n] + b x2[n] } = (1/3) { a x1[n+1] + b x2[n+1]
                               + a x1[n]   + b x2[n]
                               + a x1[n-1] + b x2[n-1] }
                       = a y1[n] + b y2[n]
```

So it is linear.

### Section: Example 2, nonlinear
```text
y[n] = x^2[n]

H{ a x1[n] + b x2[n] } = ( a x1[n] + b x2[n] )^2
                       = a^2 x1^2[n] + b^2 x2^2[n] + 2ab x1[n] x2[n]
```

This is not equal to `a x1^2[n] + b x2^2[n]`. So the system is **nonlinear**.

### Section: Example 3, linear but time variant
```text
y[n] = n x[n]

H{ a x1[n] + b x2[n] } = a n x1[n] + b n x2[n]
                       = a y1[n] + b y2[n]
```

It is linear. You showed before that it is time variant. The two properties are separate.

### Visual (optional)
- two paths: "mix, then process" and "process each, then mix". A large "=?" between them.
- table: columns SYSTEM | LINEAR?; rows: averager | yes, `x^2[n]` | no, `n x[n]` | yes.

### Key terms
| Term | Meaning |
|------|---------|
| Linear | A weighted sum of inputs gives the same weighted sum of outputs. |
| Nonlinear | Not linear. |
| Three sample averager | A system that outputs the mean of three neighbouring samples. |

### Flash quiz
1. Which system is nonlinear?
   - A) `y[n] = n x[n]`
   - B) `y[n] = 3 x[n]`
   - C) `y[n] = x^2[n]`
   - D) `y[n] = x[n-1]`
   - answer: C
   - why: Squaring a sum creates the extra term `2ab x1[n] x2[n]`.
2. In a linear system, what is the response to `a x1[n] + b x2[n]`?
   - A) `a y1[n] + b y2[n]`
   - B) `y1[n] y2[n]`
   - C) `(a+b)(y1[n] + y2[n])`
   - D) `y1[n] + y2[n]`
   - answer: A
   - why: The constants stay with their own outputs.
3. What is `y[n] = n x[n]`?
   - A) Nonlinear and time-invariant
   - B) Nonlinear and time variant
   - C) Linear and time-invariant
   - D) Linear and time variant
   - answer: D
   - why: It passes the linearity test but its gain changes with time.
4. In the three sample averager, which samples are used for `y[n]`?
   - A) `x[n]`, `x[n-1]`, `x[n-2]`
   - B) `x[n+1]`, `x[n]`, `x[n-1]`
   - C) `x[n]`, `y[n-1]`, `y[n-2]`
   - D) Only `x[n]`
   - answer: B
   - why: It averages the next, current and previous samples.

---

## L9 · Causal Systems

- type: LESSON
- slug: 09-causal-systems
- minutes: 6
- xp: 15
- source pages: 12–13
- goal: After this page you can tell whether a system or a sequence is causal.

### Intro
A real-time system cannot use a sample that has not arrived yet. The word for this property is **causal**.

### Section: The definition
A system is **causal** if its output at any time `n` depends only on present and past inputs. It does not depend on future inputs. If it does use future inputs, it is **noncausal**.

```text
y[n] = x[n] - x[n-1]        causal
y[n] = a x[n]               causal
y[n] = x[n] + 3 x[n+4]      noncausal
y[n] = x[-n]                noncausal
```

### Section: The sneaky case
`y[n] = x[-n]` has no plus sign, so check a negative time. Let `n = -1`. Then `y[-1] = x[1]`. The output at `n = -1` depends on the input at `n = 1`, which is in the future.

(added explanation) The three sample averager from the previous lesson uses `x[n+1]`, so it is noncausal.

### Section: Causal sequences
The word also describes signals. A discrete-time **sequence** is causal if it is zero for `n < 0`.

```text
y[n] = (2/3)^n u[n]
```

This sequence is causal. It also stays bounded (the next lesson explains that word).

### Visual (optional)
- stem plot (Figure 3.9) of `y[n] = (2/3)^n u[n]`: zeros at `n = -3, -2, -1`; then 1, 0.67, 0.44, 0.30 at `n = 0…3`. Label "Causal and stable".
- a timeline with "past | now | future", with the future shaded and marked "not allowed".

### Key terms
| Term | Meaning |
|------|---------|
| Causal system | Uses only present and past inputs. |
| Noncausal system | Uses at least one future input. |
| Causal sequence | A sequence that is zero for `n < 0`. |

### Flash quiz
1. Which system is noncausal?
   - A) `y[n] = x[n] + 3 x[n+4]`
   - B) `y[n] = x[n] - x[n-1]`
   - C) `y[n] = a x[n]`
   - D) `y[n] = x[n-5]`
   - answer: A
   - why: `x[n+4]` is four samples in the future.
2. Why is `y[n] = x[-n]` noncausal?
   - A) It has a minus sign, which is never allowed
   - B) It is nonlinear
   - C) At `n = -1` the output needs `x[1]`, a future input
   - D) It is zero for `n < 0`
   - answer: C
   - why: For negative `n`, the needed input lies ahead in time.
3. When is a sequence causal?
   - A) When it is zero for `n > 0`
   - B) When it is zero for `n < 0`
   - C) When it is always positive
   - D) When it repeats
   - answer: B
   - why: A causal sequence has zero values before time zero.
4. (added example) Which sequence is causal?
   - A) `u[n+2]`
   - B) `u[-n]`
   - C) `x[n] = 1` for all `n`
   - D) `(0.5)^n u[n]`
   - answer: D
   - why: `u[n]` makes it zero for all negative `n`.

---

## L10 · Bounded Input, Bounded Output

- type: LESSON
- slug: 10-bounded-input-bounded-output
- minutes: 6
- xp: 15
- source pages: 13–14
- goal: After this page you can say what BIBO stable means and show that a system is unstable.

### Intro
A stable system does not blow up. If the input stays within limits, so does the output.

### Section: Bounded signals
A signal `x[n]` is **bounded** if there is a finite number `M` such that `|x[n]| < M` for all `n`. Here `|x[n]|` is the size of the sample without its sign.

### Section: BIBO stability
A system is **Bounded Input, Bounded Output (BIBO) stable** if **every** bounded input produces a bounded output.

```text
If  |x[n]| ≤ A,  then  |y[n]| ≤ B          (A and B finite)
```

### Section: An unstable system
Check this system. It is **at rest**, meaning `y[-1] = 0`.

```text
y[n] = n y[n-1] + x[n],      n ≥ 0
```

Choose a bounded input, `x[n] = u[n]`, so `|x[n]| ≤ 1`.

```text
n = 0 :  y[0] = x[0]          = 1
n = 1 :  y[1] = 1·y[0] + x[1] = 2
n = 2 :  y[2] = 2·y[1] + x[2] = 5
...
```

The output keeps increasing without limit. One bounded input gave an unbounded output, so the system is **unstable**.

Note: the notes print `n > 0` here but start the working at `n = 0`. It should be `n ≥ 0`.

### Visual (optional)
- two stem plots side by side: input `u[n]` flat at 1, output 1, 2, 5, 16 rising fast (16 is `3·5 + 1`, added).
- caption: "Bounded in, unbounded out: unstable."

### Key terms
| Term | Meaning |
|------|---------|
| Bounded signal | Its size never goes above some finite number. |
| BIBO stable | Every bounded input gives a bounded output. |
| At rest | The system starts with zero stored output, `y[-1] = 0`. |

### Flash quiz
1. When is a system BIBO stable?
   - A) When one bounded input gives a bounded output
   - B) When every bounded input gives a bounded output
   - C) When its input is always zero
   - D) When it has no multipliers
   - answer: B
   - why: The condition must hold for every bounded input.
2. When is `x[n]` bounded?
   - A) When `|x[n]| < M` for all `n`, with `M` finite
   - B) When `x[n]` is positive
   - C) When `x[n] = 0` for `n < 0`
   - D) When `x[n]` has a period
   - answer: A
   - why: A finite limit on its size is all that is needed.
3. For `y[n] = n y[n-1] + x[n]` at rest with `x[n] = u[n]`, what is `y[2]`?
   - A) 3
   - B) 4
   - C) 5
   - D) 2
   - answer: C
   - why: `y[2] = 2·y[1] + 1 = 2·2 + 1 = 5`.
4. How do you show that a system is unstable?
   - A) Show that one input gives a bounded output
   - B) Show that the input is bounded
   - C) Show that the system has memory
   - D) Find one bounded input that gives an unbounded output
   - answer: D
   - why: A single counterexample breaks "every bounded input".

---

## L11 · Classify Systems

- type: LAB
- slug: 11-classify-systems
- minutes: 10
- xp: 30
- source pages: 9–14
- practises: L6, L7, L8, L9, L10
- goal: Test two systems against all five properties.

### Brief
This is the exercise from the notes. For each system, decide: static or dynamic, linear or nonlinear, time-invariant or time variant, causal or noncausal, stable or unstable. Give one line of reason for each.

### Starter
```text
(a)  y[n] = e^(a x[n])                 (a is a constant)
(b)  y[n] = x[n] + n x[n+1]
```
Note: the notes write (b) with round brackets, `y(n)`. It is a discrete-time system, so square brackets are used here.

### Tasks
1. Check which input samples each system needs. Answer "static?" and "causal?".
2. Test linearity with `a1 x1[n] + a2 x2[n]`.
3. Test time invariance by comparing `w[n]` with `y[n-k]`.
4. Test stability with a bounded input.

### Expected result
A table with five answers for each system.

### Hints
1. For (a), try the input of all zeros. A linear system must then give zero.
2. For (b), try `x[n] = u[n]` and watch what happens as `n` grows.

### Solution
```text
property          (a) e^(a x[n])             (b) x[n] + n x[n+1]
static/dynamic    static: uses only x[n]     dynamic: uses x[n+1]
linear?           nonlinear                  linear
time-invariant?   time-invariant             time variant
causal?           causal                     noncausal
stable?           stable                     unstable
```
Reasons:
- (a) A zero input gives `e^0 = 1`, not 0, so it is nonlinear. `w[n] = e^(a x[n-k]) = y[n-k]`. If `|x[n]| ≤ M`, then `|y[n]| ≤ e^(|a|M)`.
- (b) Each term is a sample times a number that does not depend on the input, so it is linear. `w[n] = x[n-k] + n x[n-k+1]`, but `y[n-k] = x[n-k] + (n-k) x[n-k+1]`. With `x[n] = u[n]`, `y[n] = 1 + n` for `n ≥ 0`, which grows without limit.

The notes give no answers, so these are worked out here.

---

## L12 · Signals as Impulses

- type: LESSON
- slug: 12-signals-as-impulses
- minutes: 7
- xp: 18
- source pages: 15–17
- goal: After this page you can write any sequence as a sum of scaled, shifted unit impulses.

### Intro
Now you focus on **linear time-invariant discrete (LTD)** systems, also called **LTI** systems. The first step is to break any input into very simple pieces: unit impulses.

### Section: Shifting, in short
`x[n-k]` is `x[n]` delayed by `k` samples. `x[n+k]` is `x[n]` advanced by `k` samples, where `k > 0` is an integer.

The unit impulse `δ[n]` is 1 at `n = 0` and 0 elsewhere. So `δ[n-k]` is 1 only at `n = k`.

### Section: Picking out one sample
Multiply any signal by a shifted impulse. Everything becomes zero except the sample at `n = k`.

```text
y[n] = x[n] · δ[n-k] = x[k] · δ[n-k]                  (3.5)
```

### Section: Adding the pieces back
So a sequence is a sum of scaled and delayed impulses.

```text
p[n] = a(-3) δ[n+3] + a1 δ[n-1] + a2 δ[n-2] + a4 δ[n-4] + a7 δ[n-7]
```

Here `a(-3)` is the value of the sample at `n = -3`, and so on. In general:

```text
x[n] =  Σ  x[k] δ[n-k]        k from -∞ to ∞          (3.6)
```

### Section: Shorter sums
- A real-time signal starts at time zero, so the sum runs from `k = 0` to `∞`.
- With a finite number of samples `N`, it runs from `k = 0` to `N-1`: equation (3.7).
- If `x[n]` is nonzero only for `-N2 ≤ n ≤ N1`, it runs from `k = -N2` to `N1`.

(added example) `x[n] = {4, 1, 3}` is `4δ[n] + δ[n-1] + 3δ[n-2]`.

Note: in Figure 3.11 the sample at `n = -3` is labelled `a3`. It should be `a(-3)`, as in the equation. In Figure 3.12 the left limit labelled `N2` is at `n = -N2`.

### Visual (optional)
- Figure 3.10 as three stem plots: `δ[n-k]`, `x[n]`, and their product. Draw the product's single sample with height `x[k]`. (The figure in the notes draws it with height 1, which is only right if `x[k] = 1`.)
- Figure 3.11: stem plot with samples at `n = -3` (positive), 1 (positive), 2 (negative), 4 (large positive), 7 (negative); each arrow points to its `δ` term. An interactive "add one impulse at a time" control would suit this page.

### Key terms
| Term | Meaning |
|------|---------|
| LTD / LTI system | A system that is both linear and time-invariant. |
| `δ[n-k]` | A unit impulse located at `n = k`. |
| Weighted sum | A sum where each term has its own multiplier. |

### Flash quiz
1. What is `x[n] · δ[n-k]`?
   - A) `x[n-k]`
   - B) `x[k] · δ[n-k]`
   - C) `δ[n]`
   - D) `x[k]` for every `n`
   - answer: B
   - why: Only the sample at `n = k` survives, and it has the value `x[k]`.
2. Which sum equals `x[n]`?
   - A) `Σ x[n] δ[k]`
   - B) `Σ δ[n+k]`
   - C) `Σ x[k] + δ[n]`
   - D) `Σ x[k] δ[n-k]`
   - answer: D
   - why: This is equation (3.6).
3. Where is `δ[n+3]` equal to 1?
   - A) `n = -3`
   - B) `n = 3`
   - C) `n = 0`
   - D) every `n ≥ -3`
   - answer: A
   - why: It is 1 when `n + 3 = 0`.
4. (added example) Which expression is the sequence `{2, 0, 5}`?
   - A) `2δ[n] + 5δ[n-1]`
   - B) `2δ[n] + δ[n-1] + 5δ[n-2]`
   - C) `2δ[n] + 5δ[n-2]`
   - D) `7δ[n]`
   - answer: C
   - why: The values 2 and 5 sit at `n = 0` and `n = 2`. The middle one is zero.

---

## L13 · The Impulse Response

- type: LESSON
- slug: 13-the-impulse-response
- minutes: 8
- xp: 20
- source pages: 18–19
- goal: After this page you can compute the impulse response of a system sample by sample.

### Intro
Feed a system a single unit impulse and watch what comes out. That output is called the **impulse response**, `h[n]`.

### Section: A system to test
```text
           ┌──▶[T]──▷b──┐
x[n] ──────┤            ▼
           └──▷a──────▶(+)──▶(+)──v[n]──▶[T]──▷c──┬──▶ y[n]
                              ▲                   │
                              └───────────────────┘
```

```text
v[n] = a x[n] + b x[n-1] + y[n]
y[n] = c v[n-1]                                   (3.9)
```

### Section: Apply an impulse
Let `x[n] = δ[n]`. The system starts empty: `v[n] = 0` for `n < 0`, so `y[n] = 0` for `n ≤ 0`.

```text
n = 0 :  v[0] = a·1 + b·0 + 0  = a            →  y[1] = a c
n = 1 :  v[1] = a·0 + b·1 + ac = b + ac       →  y[2] = c (b + ac)
n = 2 :  v[2] = 0 + 0 + c(b + ac)             →  y[3] = c^2 (b + ac)
...
         v[n-1] = b c^(n-2) + a c^(n-1)       →  y[n] = b c^(n-1) + a c^n
```

So:

```text
h[n] = b c^(n-1) u[n-2] + a c^n u[n-1]
```

Note: the notes say `v[n] = 0` for `n ≤ 0`, but `v[0] = a`. It should be `n < 0`. They also write `u(n-2)` and `u(n-1)`, shown here with square brackets.

### Section: Why h[n] matters
If `x[n] = δ[n]`, then `y[n] = h[n]`. An impulse hits the system with all input frequencies, so the output shows how the system behaves. `h[n]` **completely characterizes** the system.

### Visual (optional)
- the diagram above (Figure 3.13) drawn properly.
- a table that fills row by row: `n` | `x[n]` | `v[n]` | `y[n]`.
- caption: "δ[n] in, h[n] out."

### Key terms
| Term | Meaning |
|------|---------|
| Impulse response `h[n]` | The output when the input is `δ[n]`. |
| Excitation | The input applied to the system. |

### Flash quiz
1. What is the impulse response?
   - A) The output when the input is a unit step
   - B) The input that gives a zero output
   - C) The output when the input is `δ[n]`
   - D) The largest output value
   - answer: C
   - why: `h[n] = H{δ[n]}`.
2. In the system above, what is `y[1]` for an impulse input?
   - A) `ac`
   - B) `a`
   - C) `b + ac`
   - D) `c`
   - answer: A
   - why: `y[1] = c v[0] = c·a`.
3. What is `y[0]` for an impulse input here?
   - A) `a`
   - B) 0
   - C) 1
   - D) `b`
   - answer: B
   - why: The output goes through a delay, so nothing has arrived at `n = 0`.
4. What does `h[n]` tell you about an LTI system?
   - A) Only its first output
   - B) Only whether it is static
   - C) The sampling period
   - D) It completely characterizes the system
   - answer: D
   - why: Knowing `h[n]` is enough to describe how the system behaves.

---

## L14 · Output by Convolution

- type: LESSON
- slug: 14-output-by-convolution
- minutes: 7
- xp: 18
- source pages: 17, 19–21
- goal: After this page you can explain why `y[n] = x[n] * h[n]`.

### Intro
Once you know `h[n]`, you can find the output for **any** input. The tool is called **convolution**.

### Section: What convolution is
The **convolution** of two sequences `x[n]` and `y[n]` is written with `*` and defined as:

```text
x[n] * y[n] =  Σ x[k] y[n-k]              k from -∞ to ∞
            =  Σ x[n-k] y[k]                                  (3.8)
```

The `*` is not ordinary multiplication. Convolution is **commutative**: `x[n] * y[n] = y[n] * x[n]`.

### Section: Build the output in three moves
```text
δ[n]         ──H──▶  h[n]              definition
δ[n-k]       ──H──▶  h[n-k]            time invariance
x[k] δ[n-k]  ──H──▶  x[k] h[n-k]       linearity (scaling)
```

### Section: Add them all up
Every input is a weighted sum of shifted impulses (3.6). Because the system is linear, the output is the same weighted sum of shifted impulse responses.

```text
Σ x[k] δ[n-k]   ──H──▶   Σ x[k] h[n-k]                        (3.10)

y[n] = x[n] * h[n]                                            (3.11)

y[n] =  Σ x[k] h[n-k]  =  Σ h[k] x[n-k]                       (3.12)
```

The response to any input is the convolution of that input with the impulse response of the system.

### Visual (optional)
- steps: `δ → h` → shift → scale → add → `y = x * h`
- block diagram: `x[n]` into a box labelled `h[n]`, `y[n]` out.

### Key terms
| Term | Meaning |
|------|---------|
| Convolution `*` | The sum `Σ x[k] h[n-k]`. |
| Commutative | The order of the two sequences does not matter. |

### Flash quiz
1. Which formula gives the output of an LTI system?
   - A) `y[n] = x[n] h[n]`
   - B) `y[n] = Σ x[k] h[n-k]`
   - C) `y[n] = Σ x[k] h[k]`
   - D) `y[n] = x[n] + h[n]`
   - answer: B
   - why: This is the convolution of input and impulse response.
2. Which property lets you say `δ[n-k]` gives `h[n-k]`?
   - A) Time invariance
   - B) Linearity
   - C) Causality
   - D) Stability
   - answer: A
   - why: A shifted input gives an equally shifted output.
3. Which property lets you add the responses to all the scaled impulses?
   - A) Time invariance
   - B) Causality
   - C) Stability
   - D) Linearity
   - answer: D
   - why: A linear system maps a weighted sum of inputs to the same weighted sum of outputs.
4. What is `h[n] * x[n]` equal to?
   - A) `h[n] x[n]`
   - B) `-x[n] * h[n]`
   - C) `x[n] * h[n]`
   - D) `h[n]`
   - answer: C
   - why: Convolution is commutative.

---

## L15 · Finite Impulse Response

- type: LESSON
- slug: 15-finite-impulse-response
- minutes: 7
- xp: 15
- source pages: 21, 23–25
- goal: After this page you can recognise an FIR system and read `h[n]` from its coefficients.

### Intro
Some impulse responses stop after a few samples. These systems are called **FIR**.

### Section: The definition
If the impulse response of an LTI system has **finite duration**, the system is a **Finite Impulse Response (FIR)** system.

### Section: A small example
This system is **non-recursive**: it never uses a past output.

```text
y[n] = 2 x[n] - 0.5 x[n-1]

n = 0 :  h[0] = 2·x[0] - 0.5·x[-1] =  2
n = 1 :  h[1] = 2·x[1] - 0.5·x[0]  = -0.5
n = 2 :  h[2] = 2·x[2] - 0.5·x[1]  =  0      and 0 from then on
```

### Section: A fourth order system
```text
y[n] = a0 x[n] + a1 x[n-1] + a2 x[n-2] + a3 x[n-3] + a4 x[n-4]
```

Note: the notes print the first term as `a0[n]`. The `x` is missing.

Put `x[n] = δ[n]`. At each step only one `δ` is 1:

```text
h[0] = a0,  h[1] = a1,  h[2] = a2,  h[3] = a3,  h[4] = a4
h[n] = 0 for n ≥ 5
```

From `n = 5` the impulse has moved out of the system's memory. `a0 … a4` are called **coefficients** (constants, positive or negative). In an FIR system like this, `h[n]` has the same values as the coefficients.

### Section: Read it from the diagram
```text
Structure 1:  y[n] = x[n] + x[n-1] + x[n-2]
              h[n] = δ[n] + δ[n-1] + δ[n-2]
              h = 1, 1, 1, then 0

Structure 2:  y[n] = x[n] - x[n-2]
              h[n] = δ[n] - δ[n-2]
              h = 1, 0, -1, then 0
```

### Visual (optional)
- Figure 3.14: stem plot of `δ[n]` → diagram → stem plot of `h[n]` (2 at `n = 0`, -0.5 at `n = 1`). Note: the notes label the right plot `x[n] = δ[n]`. It is `y[n] = h[n]`.
- delay-line diagram with taps `a0 … a4` into one adder, and the matching stem plot of `h[n]` (make `a4` negative).
- Structures 1 and 2 as diagrams: two delays; taps 1, 1, 1 and +1, (none), -1.

### Key terms
| Term | Meaning |
|------|---------|
| FIR | Finite Impulse Response: `h[n]` has finite duration. |
| Non-recursive | Uses only inputs, never past outputs. |
| Coefficient | A constant that multiplies a sample. |

### Flash quiz
1. What makes a system FIR?
   - A) Its input is finite
   - B) Its impulse response has finite duration
   - C) It has no delays
   - D) It uses past outputs forever
   - answer: B
   - why: FIR describes the length of `h[n]`.
2. For `y[n] = 2x[n] - 0.5x[n-1]`, what is `h[1]`?
   - A) `-0.5`
   - B) `2`
   - C) `1.5`
   - D) `0`
   - answer: A
   - why: At `n = 1` only the term `-0.5 x[0]` is nonzero.
3. For `y[n] = x[n] - x[n-2]`, what is `h[n]`?
   - A) `1, -1, 0, …`
   - B) `1, 1, 1, …`
   - C) `1, 0, -1, 0, …`
   - D) `0, 1, -1, …`
   - answer: C
   - why: `h[n] = δ[n] - δ[n-2]`.
4. In the fourth order non-recursive system, when is `h[n]` zero for all later `n`?
   - A) From `n = 3`
   - B) From `n = 4`
   - C) Never
   - D) From `n = 5`
   - answer: D
   - why: The last nonzero value is `h[4] = a4`.

---

## L16 · Infinite Impulse Response

- type: LESSON
- slug: 16-infinite-impulse-response
- minutes: 7
- xp: 18
- source pages: 22–23
- goal: After this page you can find `h[n]` of a first-order recursive system.

### Intro
A system that feeds its output back can keep responding to a single impulse for ever.

### Section: The definition
If the impulse response of an LTI system has **infinite duration**, the system is an **Infinite Impulse Response (IIR)** system. A **recursive** system uses past outputs.

### Section: A first-order recursive system
```text
y[n] = a y[n-1] + x[n]     for n ≥ 0
y[n] = 0                   otherwise
```

Let `x[n] = δ[n]` with zero initial condition, `y[-1] = 0`.

```text
n = 0 :  h[0] = a y[-1] + δ[0] = 1
n = 1 :  h[1] = a y[0]  + δ[1] = a
n = 2 :  h[2] = a y[1]  + δ[2] = a^2
...
         h[n] = a^n     for n ≥ 0
```

For `n < 0`, `h[n] = 0`. So for all `n`:

```text
h[n] = a^n u[n]
```

### Section: Decay or growth
- If `0 < a < 1`, `h[n]` starts at 1 and shrinks.
- If `a > 1`, `h[n]` starts at 1 and grows.

Either way it never ends. The same system can be drawn two ways:

```text
x[n] ──▶ [ h[n] = a^n u[n] ] ──▶ y[n]      ≡      x[n] ──▶(+)──┬──▶ y[n]
                                                            ▲   │
                                                            └▷a─[T]
```

### Visual (optional)
- two stem plots: `a^n u[n]` for `a = 0.6` (1, 0.6, 0.36, 0.22, 0.13) and `a = 1.3` (1, 1.3, 1.69, 2.2, 2.86), values added. A slider for `a` would suit this page.

### Key terms
| Term | Meaning |
|------|---------|
| IIR | Infinite Impulse Response: `h[n]` never ends. |
| Recursive system | Uses past outputs to make the current output. |
| First-order | Uses one past output, `y[n-1]`. |

### Flash quiz
1. What is `h[n]` for `y[n] = a y[n-1] + x[n]` at rest?
   - A) `n a u[n]`
   - B) `a δ[n]`
   - C) `a^n u[n]`
   - D) `a^(-n)`
   - answer: C
   - why: Each step multiplies the previous value by `a`, starting from 1.
2. What is `h[0]` for this system?
   - A) 1
   - B) `a`
   - C) 0
   - D) `a^2`
   - answer: A
   - why: `h[0] = a·0 + δ[0] = 1`.
3. What makes a system IIR?
   - A) An infinitely large input
   - B) An impulse response of infinite duration
   - C) Having no multipliers
   - D) Using only the current input
   - answer: B
   - why: IIR describes the length of `h[n]`.
4. What does `h[n]` do when `a > 1`?
   - A) It decays
   - B) It stays at 1
   - C) It becomes zero after `n = 1`
   - D) It grows
   - answer: D
   - why: Each sample is larger than the one before.

---

## L17 · Find Impulse Responses

- type: LAB
- slug: 17-find-impulse-responses
- minutes: 9
- xp: 28
- source pages: 22, 25–26
- practises: L13, L15, L16
- goal: Compute `h[n]` for a recursive system and a long FIR filter, and name each type.

### Brief
Both problems come from the notes. For each, find `h[n]` and say whether the system is FIR or IIR.

### Starter
```text
System 1
  x[n] ──▶(+)──v[n]──▶[T]──▷1──┬──▶ y[n]
           ▲                   │
           └───────────────────┘

  v[n] = x[n] + y[n]
  y[n] = 1 · v[n-1]

System 2
  y[n] = 0.12x[n] - 0.1x[n-2] + 0.82x[n-3] - 0.1x[n-4] + 0.12x[n-6]
```

### Tasks
1. For System 1, let `x[n] = δ[n]` and fill in `v[n]` and `y[n]` for `n = 0, 1, 2, 3`. Assume `v[n] = 0` for `n < 0`.
2. Write `h[n]` for System 1 using `u`.
3. For System 2, list `h[0]` to `h[7]`.
4. Label each system FIR or IIR.

### Expected result
A short table for System 1, a formula, eight numbers for System 2 and two labels.

### Hints
1. `y[n]` is the previous `v`, so `y[0] = v[-1] = 0`.
2. In System 2 a missing term such as `x[n-1]` means its coefficient is 0.

### Solution
```text
System 1
  n     : 0  1  2  3
  v[n]  : 1  1  1  1
  y[n]  : 0  1  1  1

  h[n] = u[n-1]                                        IIR

System 2
  n     :   0     1    2     3     4    5    6    7
  h[n]  :  0.12   0   -0.1  0.82  -0.1  0   0.12  0    FIR
```
System 1 keeps circulating the impulse, so the response never ends. System 2 is non-recursive, so `h[n]` is just its coefficients. The notes give no answers, so these are worked out here.

---

## L18 · Convolve Short Sequences

- type: LESSON
- slug: 18-convolve-short-sequences
- minutes: 8
- xp: 20
- source pages: 29
- goal: After this page you can convolve two short sequences with the flip and shift method.

### Intro
When both sequences are short, you can do convolution by hand in a few lines. The result is also finite.

### Section: The problem
Find `y[n] = x[n] * h[n]`, where both sequences start at `n = 0`.

```text
x[n] = [4, 1, 3]
h[n] = [2, 5, 0, 4]
```

### Section: Flip, then slide
Flip `h`: `h[-i] = [4, 0, 5, 2]`. Put it under `x` so that they just begin to overlap. For each shift, multiply the values that line up and add the products.

```text
y[0] = 4·2                      = 8
y[1] = 4·5 + 1·2                = 22
y[2] = 4·0 + 1·5 + 3·2          = 11
y[3] = 4·4 + 1·0 + 3·5          = 31
y[4] =       1·4 + 3·0          = 4
y[5] =             3·4          = 12

y[n] = [8, 22, 11, 31, 4, 12]
```

### Section: Check the length
```text
length of y = length of x + length of h - 1
     6      =      3      +      4      - 1
```

### Visual (optional)
An animation or slider with two rows of number boxes: `x` fixed on top, the flipped `h` sliding one box per step, overlapping pairs highlighted, the sum shown below. Six positions (0 to 5 shifts). Position 0: only `4` of `x` over `2`.

### Key terms
| Term | Meaning |
|------|---------|
| Flipped sequence | The sequence written backwards, `h[-i]`. |
| Shift | Moving the flipped sequence one place to the right. |
| Finite-length sequence | A sequence with a limited number of samples. |

### Flash quiz
1. What is `h[-i]` for `h = [2, 5, 0, 4]`?
   - A) `[-2, -5, 0, -4]`
   - B) `[2, 5, 0, 4]`
   - C) `[4, 0, 5, 2]`
   - D) `[5, 2, 4, 0]`
   - answer: C
   - why: Flipping reverses the order. It does not change signs.
2. In this example, what is `y[1]`?
   - A) 22
   - B) 8
   - C) 11
   - D) 31
   - answer: A
   - why: `4·5 + 1·2 = 22`.
3. `x` has 3 samples and `h` has 4. How long is `x * h`?
   - A) 7
   - B) 12
   - C) 4
   - D) 6
   - answer: D
   - why: `3 + 4 - 1 = 6`.
4. (added example) What is `[1, 2] * [1, 1]`?
   - A) `[1, 2]`
   - B) `[1, 3, 2]`
   - C) `[2, 3]`
   - D) `[1, 3, 3]`
   - answer: B
   - why: `y[0] = 1`, `y[1] = 1 + 2 = 3`, `y[2] = 2`.

---

## L19 · Convolution in Pictures

- type: LESSON
- slug: 19-convolution-in-pictures
- minutes: 7
- xp: 18
- source pages: 27–28
- goal: After this page you can follow the five graphical steps of convolution.

### Intro
The same calculation can be done with plots. Here the sum index is called `i`.

```text
y[n] = Σ x[i] h[n-i]
```

### Section: The five steps
```text
1. Fold    h[i] over in time to get h[-i]
2. Shift   h[-i] by n to get h[n-i]
3. Multiply x[i] by h[n-i], sample by sample
4. Sum     the products over all i: this is one value y[n]
5. Repeat  for every n from -∞ to ∞: this is the whole y[n]
```

### Section: One value in detail
(added example, small numbers) Let `h = {1, 0.5, 0.25}` and `x = {1, 1, 1}`, both from 0. Find `y[2]`.

```text
i           :  0     1     2
x[i]        :  1     1     1
h[2-i]      :  0.25  0.5   1
product     :  0.25  0.5   1
y[2]        =  1.75
```

### Section: The whole output
(added example) Repeating for each `n` gives:

```text
n    :  0    1     2     3     4
y[n] :  1    1.5   1.75  0.75  0.25
```

### Visual (optional)
Five small stem plots, one per step, following the notes' figures: `h[n]` decaying from 1 over `n = 0…4`; `x[n]` with four equal samples then two lower ones; `h[-i]`; `h[2-i]`; the product `x[i]h[2-i]`; then `y[n]` for `n = 0…5`, rising to a peak at `n = 3` and falling. The notes give no numbers on these plots, so draw shapes only, or use the added example above with a slider for `n`.

### Key terms
| Term | Meaning |
|------|---------|
| Fold | Mirror a sequence in time: `h[i]` becomes `h[-i]`. |
| `h[n-i]` | The folded sequence shifted by `n`. |

### Flash quiz
1. What is the first step of graphical convolution?
   - A) Sum the products
   - B) Fold `h[i]` to get `h[-i]`
   - C) Multiply `x` by `h` directly
   - D) Vary `n`
   - answer: B
   - why: Folding comes before shifting and multiplying.
2. How do you get `h[n-i]` from `h[-i]`?
   - A) Fold it again
   - B) Multiply it by `n`
   - C) Sum it
   - D) Shift it by `n`
   - answer: D
   - why: Step 2 moves the folded sequence a distance `n`.
3. What does one sum of products give?
   - A) One value `y[n]`
   - B) The whole output
   - C) The impulse response
   - D) The input
   - answer: A
   - why: Each shift produces a single output sample.
4. In the product step for `y[2]`, which two sequences are multiplied?
   - A) `x[i]` and `h[i]`
   - B) `x[2]` and `h[i]`
   - C) `x[i]` and `h[2-i]`
   - D) `x[-i]` and `h[-i]`
   - answer: C
   - why: Only one sequence is folded and shifted.

---

## L20 · Compute Convolutions

- type: LAB
- slug: 20-compute-convolutions
- minutes: 9
- xp: 28
- source pages: 27–29
- practises: L18, L19
- goal: Convolve a three-sample sequence with a block of ones.

### Brief
This is the exercise from the notes. Predict the length first, then flip, slide, multiply and add.

### Starter
```text
x1[n] = [1, -2, 1]                      (starts at n = 0)

x2[n] = 1   for 0 ≤ n ≤ 5
x2[n] = 0   elsewhere

y[n] = x1[n] * x2[n]
```

### Tasks
1. Write `x2[n]` as a list and predict the length of `y`.
2. Choose the shorter sequence to flip. Write it flipped.
3. Compute each `y[n]`.

### Expected result
A list of numbers with many zeros in the middle.

### Hints
1. The length is `3 + 6 - 1`.
2. Flipping `[1, -2, 1]` gives the same list. When it sits fully inside the ones, the sum is `1 - 2 + 1`.

### Solution
```text
x2 = [1, 1, 1, 1, 1, 1]        length of y = 3 + 6 - 1 = 8

y[0] =  1
y[1] = -2 + 1      = -1
y[2] =  1 - 2 + 1  =  0
y[3] = y[4] = y[5] =  0
y[6] =  1 - 2      = -1
y[7] =  1

y[n] = [1, -1, 0, 0, 0, 0, -1, 1]
```
The output is nonzero only at the two edges of the block, where the overlap is partial. The notes give no answer, so this is worked out here.

---

## L21 · Laws of Convolution

- type: LESSON
- slug: 21-laws-of-convolution
- minutes: 6
- xp: 15
- source pages: 26–27
- goal: After this page you can simplify systems connected in series or in parallel.

### Intro
Convolution follows three laws. Each one tells you something about how to connect systems.

### Section: Commutative law
```text
x[n] * h[n] = h[n] * x[n]
```

The order of the two sequences does not matter.

### Section: Associative law
```text
( x[n] * h1[n] ) * h2[n] = x[n] * ( h1[n] * h2[n] )
```

Two systems in series (**cascade**) act like one system with `h[n] = h1[n] * h2[n]`. You can also swap their order.

```text
x[n] ─▶[h1]─▶[h2]─▶ y[n]   ≡   x[n] ─▶[h1 * h2]─▶ y[n]   ≡   x[n] ─▶[h2]─▶[h1]─▶ y[n]
```

### Section: Distributive law
```text
x[n] * ( h1[n] + h2[n] ) = x[n] * h1[n] + x[n] * h2[n]
```

Two systems side by side (**parallel**), with outputs added, act like one system with `h[n] = h1[n] + h2[n]`.

```text
        ┌─▶[h1]─┐
x[n] ───┤       (+)──▶ y[n]    ≡    x[n] ─▶[h1 + h2]─▶ y[n]
        └─▶[h2]─┘
```

### Visual (optional)
The two equivalence diagrams above, drawn as blocks, with a toggle "series / parallel".
- caption: "Series: convolve. Parallel: add."

### Key terms
| Term | Meaning |
|------|---------|
| Cascade (series) | The output of one system feeds the next. |
| Parallel | The same input feeds two systems, and their outputs are added. |

### Flash quiz
1. What is the overall `h[n]` of two systems in cascade?
   - A) `h1[n] + h2[n]`
   - B) `h1[n] h2[n]`
   - C) `h1[n] * h2[n]`
   - D) `h1[n] - h2[n]`
   - answer: C
   - why: The associative law groups the two impulse responses by convolution.
2. What is the overall `h[n]` of two systems in parallel?
   - A) `h1[n] + h2[n]`
   - B) `h1[n] * h2[n]`
   - C) `h1[n] / h2[n]`
   - D) `x[n] * h1[n]`
   - answer: A
   - why: The distributive law says the responses add.
3. What happens if you swap two LTI systems in series?
   - A) The output is delayed
   - B) The overall response does not change
   - C) The output changes sign
   - D) The system becomes parallel
   - answer: B
   - why: Convolution is commutative and associative.
4. Which law is `x * h = h * x`?
   - A) Associative
   - B) Distributive
   - C) Time-invariant
   - D) Commutative
   - answer: D
   - why: It states that order can be swapped.

---

## L22 · Cascade Two Systems

- type: LESSON
- slug: 22-cascade-two-systems
- minutes: 8
- xp: 20
- source pages: 30–31
- goal: After this page you can compute the impulse response of two cascaded systems.

### Intro
Here you put the associative law to work on two IIR systems in series.

### Section: The problem
```text
h1[n] = (1/2)^n u[n]        h2[n] = (1/4)^n u[n]

x[n] ─▶ [h1] ─▶ p[n] ─▶ [h2] ─▶ y[n]
```

Since `y = (x * h1) * h2 = x * (h1 * h2)`, you need `h[n] = h1[n] * h2[n]`.

### Section: Set up the sum
```text
h[n] = Σ h1[k] h2[n-k]
     = Σ (1/2)^k u[k] · (1/4)^(n-k) u[n-k]
```

`u[k]` is zero for `k < 0`, and `u[n-k]` is zero for `k > n`. So the sum runs from `k = 0` to `n`:

```text
h[n] = (1/4)^n  Σ(k=0..n) 2^k
     = (1/4)^n ( 2^(n+1) - 1 )
```

### Section: Finish
This uses the geometric sum:

```text
1 + r + r^2 + … + r^(n-1) = (1 - r^n) / (1 - r)
```

The result, for `n ≥ 0` (and 0 for `n < 0`):

```text
h[n] = (1/2)^n [ 2 - (1/2)^n ] u[n]
```

(added check) `h[0] = 1`, `h[1] = 0.75`, `h[2] = 0.4375`.

### Section: The other order gives the same
```text
h2 * h1 = Σ(k=0..n) (1/4)^k (1/2)^(n-k)
        = (1/2)^n Σ(k=0..n) (1/2)^k
        = (1/2)^n · (1 - (1/2)^(n+1)) / (1 - 1/2)
        = (1/2)^n [ 2 - (1/2)^n ]
```

So `h1[n] * h2[n] = h2[n] * h1[n]`.

### Visual (optional)
- block diagram: two boxes `h1`, `h2` → one box `h`.
- steps: write the sum → use `u` to set limits → pull out the `n` term → geometric sum

### Key terms
| Term | Meaning |
|------|---------|
| Summation limits | The first and last `k` where the terms are not zero. |
| Geometric sum | A sum where each term is the previous one times `r`. |

### Flash quiz
1. Why does the sum start at `k = 0`?
   - A) `h2[n]` is zero at `n = 0`
   - B) `u[k]` is zero for `k < 0`
   - C) Convolution always starts at 0
   - D) `x[n]` is zero
   - answer: B
   - why: The step inside `h1[k]` removes all negative `k`.
2. Why does the sum end at `k = n`?
   - A) `u[n-k]` is zero for `k > n`
   - B) `u[k]` is zero for `k > n`
   - C) The series diverges
   - D) `n` is the sampling period
   - answer: A
   - why: `u[n-k]` needs `n - k ≥ 0`.
3. What is `h[1]`?
   - A) 0.5
   - B) 0.125
   - C) 1
   - D) 0.75
   - answer: D
   - why: `(1/2)(2 - 1/2) = 0.75`.
4. What is the geometric sum `1 + r + … + r^(n-1)`?
   - A) `(1 - r) / (1 - r^n)`
   - B) `r^n / (1 - r)`
   - C) `(1 - r^n) / (1 - r)`
   - D) `n r`
   - answer: C
   - why: This is the formula given beside the example (for `r ≠ 1`).

---

## L23 · Solve a System Response

- type: LAB
- slug: 23-solve-a-system-response
- minutes: 10
- xp: 30
- source pages: 31
- practises: L14, L22
- goal: Find the output of an IIR system to a growing exponential input.

### Brief
This is the exercise from the notes. The system is **relaxed** (it starts at rest, with nothing stored).

### Starter
```text
h[n] = (1/2)^n u[n]
x[n] = 2^n u[n]

find y[n]
```

### Tasks
1. Write the convolution sum for `y[n]`.
2. Use the two `u` terms to find the limits.
3. Simplify with the geometric sum.
4. Check `y[0]` and `y[1]`.

### Expected result
A closed formula for `y[n]`, with no `Σ`.

### Hints
1. `y[n] = Σ x[k] h[n-k]`, from `k = 0` to `n`.
2. Pull out `(1/2)^n`. What is left is a geometric sum with `r = 4`.

### Solution
```text
y[n] = Σ(k=0..n) 2^k (1/2)^(n-k)
     = (1/2)^n Σ(k=0..n) 4^k
     = (1/2)^n ( 4^(n+1) - 1 ) / 3
     = (2/3) [ 2^(n+1) - (1/2)^(n+1) ] u[n]

y[0] = 1
y[1] = 2.5
```
The last line matches the answer printed in the notes. The check: `y[1] = x[0] h[1] + x[1] h[0] = 0.5 + 2 = 2.5`.

---

## L24 · Stability From h[n]

- type: LESSON
- slug: 24-stability-from-impulse-response
- minutes: 8
- xp: 20
- source pages: 32–34
- goal: After this page you can check the stability of an LTI system from its impulse response.

### Intro
For an LTI system you do not need to try every bounded input. You only need to look at `h[n]`.

### Section: The stability factor
An LTD system is stable if, and only if, the **stability factor** `S` is finite:

```text
S = Σ |h[k]|  < ∞           k from -∞ to ∞            (3.13)
```

In words: the impulse response is **absolutely summable**.

### Section: Why a finite S is enough
Let the input be bounded: `|x[n]| < M`.

```text
| y[n] | = | Σ h[k] x[n-k] |
         ≤ Σ |h[k]| |x[n-k]|        (size of a sum ≤ sum of sizes)
         ≤ M Σ |h[k]|
         = M S
```

`M` and `S` are both finite, so the output is bounded. (The notes prove this direction only.)

### Section: Worked example
Check `y[n] = a y[n-1] + x[n]`. You know `h[n] = a^n u[n]`.

```text
S = Σ(n=0..∞) |a|^n
```

- If `|a| ≥ 1`, every term is at least 1, so `S` is unbounded. **Unstable.**
- If `|a| < 1`, the infinite geometric sum gives `S = 1 / (1 - |a|)`. **Stable.**

Note: the notes write the limits as `k` from `-∞` while the term uses `n`, and print "for all formula" (meaning "for all n"). Because of `u[n]`, the sum starts at `n = 0`.

### Section: Chapter checklist
By the end of this chapter you should know:
- the definition of a discrete-time system, and its blocks: adder, multiplier, unit delay
- how to go from a difference equation to a block diagram and back
- Direct Form I, Direct Form II and canonic form, and why they are equivalent
- static, time-invariant, linear, causal and stable systems
- a signal as a weighted sum of delayed impulses
- convolution, by hand and with plots
- the impulse response of an LTI system, and how to find it
- FIR against IIR (FIR: `h[n]` equals the coefficients)
- the overall impulse response of two cascaded systems

### Visual (optional)
- number line for `a`: the region `-1 < a < 1` shaded "stable", the rest "unstable".
- stem plot of `|a|^n` with a running total `S` and a slider for `a`.

### Key terms
| Term | Meaning |
|------|---------|
| Stability factor `S` | The sum of the absolute values of `h[n]`. |
| Absolutely summable | That sum is finite. |

### Flash quiz
1. When is an LTI system stable?
   - A) When `h[0] = 1`
   - B) When `Σ |h[k]|` is finite
   - C) When `h[n]` is positive
   - D) When the system is causal
   - answer: B
   - why: This is condition (3.13).
2. For which `a` is `y[n] = a y[n-1] + x[n]` stable?
   - A) `|a| < 1`
   - B) `|a| ≥ 1`
   - C) Any `a > 0`
   - D) Only `a = 1`
   - answer: A
   - why: Only then does the geometric series add up to a finite number.
3. (added example) What is `S` for `a = 0.5`?
   - A) 0.5
   - B) 1
   - C) 2
   - D) Infinite
   - answer: C
   - why: `S = 1 / (1 - 0.5) = 2`.
4. The input satisfies `|x[n]| < M`. What bounds the output?
   - A) `M + S`
   - B) `M / S`
   - C) `S - M`
   - D) `M S`
   - answer: D
   - why: The proof gives `|y[n]| ≤ M S`.

---

## L25 · Check for Stability

- type: LAB
- slug: 25-check-for-stability
- minutes: 9
- xp: 28
- source pages: 32–33
- practises: L24, L10, L7, L8
- goal: Decide which systems are stable, including one that is not time-invariant.

### Brief
Use the stability factor where you can. Task 3 is the exercise from the notes. Be careful: the `S` test is for LTI systems only.

### Starter
```text
A)  y[n] = 0.8 y[n-1] + x[n]          (added example)
B)  y[n] = -2 y[n-1] + x[n]           (added example)
C)  y[n] = 2 x[n] - 0.5 x[n-1]
D)  y[n] = n y[n-1] + x[n],   n ≥ 0,   y[-1] = 0
```

### Tasks
1. For A and B, write `h[n]`, find `S` and decide. (All systems start at rest.)
2. For C, write `h[n]`, find `S` and decide.
3. For D, check whether it is linear, time-invariant and BIBO stable.

### Expected result
A value of `S` (or "infinite") with a decision for A to C, and three answers for D.

### Hints
1. For `h[n] = a^n u[n]`, `S = 1 / (1 - |a|)` only when `|a| < 1`. For an FIR system, add the sizes of the coefficients.
2. For D, compare the response to `δ[n]` with the response to `δ[n-1]`, and try `x[n] = u[n]`.

### Solution
```text
A)  h[n] = (0.8)^n u[n],   S = 1/(1 - 0.8) = 5        stable
B)  h[n] = (-2)^n u[n],    S = 1 + 2 + 4 + … infinite  unstable
C)  h[n] = 2δ[n] - 0.5δ[n-1],   S = 2 + 0.5 = 2.5      stable

D)  linear: yes (zero initial condition, coefficient n does not depend on x)

    response to δ[n]   :  1, 1, 2, 6, …
    response to δ[n-1] :  0, 1, 2, 6, …
    shifted response   :  0, 1, 1, 2, …     not equal → time variant

    x[n] = u[n] gives y = 1, 2, 5, 16, …    unbounded → not BIBO stable
```
D is not a linear time-invariant system, because it is time variant. So you cannot use one `h[n]` and `S`; a bounded input with an unbounded output settles it. The notes give no answer to D, so this is worked out here.
