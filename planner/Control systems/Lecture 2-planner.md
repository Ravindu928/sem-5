---
module: Control systems
module_slug: control-systems
lesson: Lecture 2
lesson_slug: lecture-2
lesson_title: The Concept of a Control System and Its Components
chapter_number: 2
source: class material/Control systems/Lecture 2.pptx
source_pages: 30
sub_lesson_count: 17
created: 2026-12-19
---

# Ch2 · The Concept of a Control System and Its Components

## Overview
This chapter shows what a control system is and how open-loop and closed-loop systems differ. You learn to draw systems as block diagrams and to turn those diagrams into transfer functions. After it, you can reduce a block diagram with several loops to one block.

The slides are from EC5030 Control Systems, by P. Saranya, University of Jaffna.

Build notes for the web developer:
- The source is a PowerPoint file. "Source pages" means slide numbers.
- Block diagrams are given below as text sketches. Draw them as real diagrams (boxes, arrows, round summing points with `+` and `-` signs, a dot at each branch point).
- Render `G1`, `G2`, `H1`, `ωn` with real subscripts, `s^2` with a real superscript, and every `a / b` transfer function as a stacked fraction.
- `r(t)`, `y(t)` are time signals. `R(s)`, `Y(s)` are their Laplace versions. Keep the case exactly.
- Where a slide has a typo that was fixed, the page says so in a short "Note". Keep these notes.
- The labs use new values that are not in the slides. They are marked `(added example)` and their solutions were worked out for this planner.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | What a Control System Is       | LESSON | 5   | 10 | 2            | 01-what-a-control-system-is |
| L2  | Open and Closed Loops          | LESSON | 6   | 15 | 3–4          | 02-open-and-closed-loops |
| L3  | Control a Turntable            | LESSON | 6   | 15 | 5–6          | 03-control-a-turntable |
| L4  | When to Use Feedback           | LESSON | 5   | 12 | 7            | 04-when-to-use-feedback |
| L5  | Sort Real Systems              | LAB    | 7   | 22 | 2–7          | 05-sort-real-systems |
| L6  | Error and the Comparator       | LESSON | 7   | 18 | 8–9          | 06-error-and-the-comparator |
| L7  | Blocks in Two Domains          | LESSON | 6   | 15 | 10           | 07-blocks-in-two-domains |
| L8  | Blocks in Series               | LESSON | 5   | 12 | 11–12        | 08-blocks-in-series |
| L9  | Blocks in Parallel             | LESSON | 5   | 12 | 13–14        | 09-blocks-in-parallel |
| L10 | Combine the Blocks             | LAB    | 7   | 22 | 11–14        | 10-combine-the-blocks |
| L11 | Parts of a Feedback Loop       | LESSON | 7   | 18 | 15–17        | 11-parts-of-a-feedback-loop |
| L12 | Closed-Loop Transfer Function  | LESSON | 8   | 20 | 18–19        | 12-closed-loop-transfer-function |
| L13 | Solve Feedback Loops           | LAB    | 9   | 25 | 18–19        | 13-solve-feedback-loops |
| L14 | From Equation to Diagram       | LESSON | 8   | 20 | 20–22        | 14-from-equation-to-diagram |
| L15 | Move Points Past Blocks        | LESSON | 8   | 20 | 23–25        | 15-move-points-past-blocks |
| L16 | Reduce a Block Diagram         | LESSON | 8   | 20 | 26–29        | 16-reduce-a-block-diagram |
| L17 | Reduce One Yourself            | LAB    | 10  | 30 | 26–29        | 17-reduce-one-yourself |

---

## L1 · What a Control System Is

- type: LESSON
- slug: 01-what-a-control-system-is
- minutes: 5
- xp: 10
- source pages: 2
- goal: After this page you can define a control system and name its three basic parts.

### Intro
You want something to behave in a certain way: a motor to turn at one speed, a room to stay at one temperature. A **control system** is built to do that.

### Section: The definition
A **control system** is an interconnection of components forming a system configuration that will provide a desired system response.

In plain words: parts are connected so that the whole thing does what you want.

### Section: The three basic parts
```text
Input  ──▶  [ Process ]  ──▶  Output
```

- **Input** (also called the reference signal): the desired output set by the user.
- **Process** (also called the plant or system): the system being controlled.
- **Output**: the actual response of the system.

### Section: Desired and actual
The input is what you **want**. The output is what you **get**. A good control system keeps these two close.

### Visual (optional)
- steps: Input (what you want) → Process (what is controlled) → Output (what you get)

### Key terms
| Term | Meaning |
|------|---------|
| Control system | Connected components that give a desired response. |
| Reference signal | The input: the desired output set by the user. |
| Plant | Another name for the process being controlled. |
| Output | The actual response of the system. |

### Flash quiz
1. What is a control system?
   - A) Any machine that uses electricity
   - B) An interconnection of components that will provide a desired system response
   - C) A single sensor that reads a value
   - D) A program that stores measurements
   - answer: B
   - why: The definition is about connected components working to give a desired response.
2. What is the reference signal?
   - A) The actual response of the system
   - B) The system being controlled
   - C) The desired output set by the user
   - D) A disturbance from outside
   - answer: C
   - why: The input, or reference signal, says what you want the output to be.
3. Which word means the same as "process" here?
   - A) Plant
   - B) Reference
   - C) Output
   - D) Branch
   - answer: A
   - why: The process is also called the plant or system.
4. A motor should spin at 100 rpm but spins at 95 rpm. What is 95 rpm?
   - A) The input
   - B) The plant
   - C) The reference signal
   - D) The output
   - answer: D
   - why: The output is the actual response. (added example)

---

## L2 · Open and Closed Loops

- type: LESSON
- slug: 02-open-and-closed-loops
- minutes: 6
- xp: 15
- source pages: 3–4
- goal: After this page you can tell an open-loop system from a closed-loop system by its block diagram.

### Intro
Does the system look at what it actually produced? That one question splits control systems into two kinds.

### Section: Open loop
An **open-loop control system** uses an **actuating device** (the part that drives the process) to control the process directly, **without using feedback**.

```text
Desired output response ──▶ [ Actuating Device ] ──▶ [ Process ] ──▶ Output
```

The signal only moves forward.

### Section: Closed loop
A **closed-loop control system** measures the output and feeds that signal back. It compares it with the desired input (the reference or command).

```text
Desired ──▶ [ Comparison ] ──▶ [ Controller ] ──▶ [ Process ] ──┬──▶ Output
                  ▲                                             │
                  └───────────── [ Measurement ] ◀──────────────┘
```

**Feedback** means sending a measurement of the output back towards the input.

### Visual (optional)
Draw both diagrams one above the other. Highlight the return path in the closed-loop one.
- caption: "No return path: open loop. Return path: closed loop."

### Key terms
| Term | Meaning |
|------|---------|
| Open loop | Control without using feedback. |
| Closed loop | Control that measures the output and compares it with the input. |
| Actuating device | The part that drives the process. |
| Feedback | The measured output sent back for comparison. |

### Flash quiz
1. What is missing from an open-loop system?
   - A) A process
   - B) An input
   - C) Feedback
   - D) An actuating device
   - answer: C
   - why: An open-loop system controls the process directly without using feedback.
2. In a closed-loop system, what is compared with the desired input?
   - A) The feedback of the measured output
   - B) The size of the controller
   - C) The name of the process
   - D) The input with itself
   - answer: A
   - why: The output is measured, fed back and compared with the reference.
3. Which block sits on the return path of the closed-loop diagram?
   - A) Process
   - B) Controller
   - C) Comparison
   - D) Measurement
   - answer: D
   - why: The measurement block takes the output and sends it back to the comparison.
4. Which chain describes an open-loop system?
   - A) Desired response → process → measurement → comparison
   - B) Desired response → actuating device → process → output
   - C) Output → comparison → controller → input
   - D) Desired response → comparison → controller → process → measurement
   - answer: B
   - why: The open-loop chain only runs forward.

---

## L3 · Control a Turntable

- type: LESSON
- slug: 03-control-a-turntable
- minutes: 6
- xp: 15
- source pages: 5–6
- goal: After this page you can name each part of a turntable speed control, with and without feedback.

### Intro
**Design objective:** design a system for turntable speed control, so that the actual speed of rotation is within a specified percentage of the desired speed.

### Section: The open-loop design
A battery and a variable resistor give a **speed setting** voltage. A dc amplifier boosts it and drives a dc motor, which turns the turntable.

```text
Desired speed (voltage) ──▶ [ Amplifier ] ──▶ [ dc motor ] ──▶ [ Turntable ] ──▶ Actual speed
                            control device     actuator          process
```

Nothing checks the actual speed.

### Section: The closed-loop design
Now a **tachometer** (a sensor that measures rotation speed) is added to the motor shaft. Its signal is subtracted from the speed setting.

```text
                 +
Desired speed ──▶(Σ)──▶ [ Amplifier ] ──▶ [ dc motor ] ──▶ [ Turntable ] ──┬──▶ Actual speed
                  ▲ -                                                       │
                  └───────────────── [ Tachometer (sensor) ] ◀──────────────┘
```

The symbol `Σ` marks the summing point. It works out desired minus measured.

### Visual (optional)
- table: columns ROLE | OPEN LOOP | CLOSED LOOP, rows: Control device | Amplifier | Amplifier; Actuator | dc motor | dc motor; Process | Turntable | Turntable; Sensor | none | Tachometer

### Key terms
| Term | Meaning |
|------|---------|
| Control device | Here the dc amplifier. |
| Actuator | The part that produces the motion, here the dc motor. |
| Sensor | The part that measures the output. |
| Tachometer | A sensor for rotation speed. |

### Flash quiz
1. In the turntable system, what is the process?
   - A) The battery
   - B) The dc amplifier
   - C) The turntable
   - D) The tachometer
   - answer: C
   - why: The turntable is what is being controlled.
2. What does the dc motor do?
   - A) It is the actuator
   - B) It is the sensor
   - C) It sets the desired speed
   - D) It is the summing point
   - answer: A
   - why: The motor is labelled as the actuator.
3. Which part is added to make the loop closed?
   - A) A second amplifier
   - B) A larger battery
   - C) A second turntable
   - D) A tachometer with a summing point
   - answer: D
   - why: The tachometer measures the speed and the summing point compares it with the setting.
4. In what form is the desired speed given to the system?
   - A) As a mass
   - B) As a voltage
   - C) As a temperature
   - D) As a count of turns typed in
   - answer: B
   - why: The diagram shows "Desired speed (voltage)".

---

## L4 · When to Use Feedback

- type: LESSON
- slug: 04-when-to-use-feedback
- minutes: 5
- xp: 12
- source pages: 7
- goal: After this page you can choose between open loop and closed loop and give a reason.

### Intro
Feedback helps, but it also brings a risk. You should know both.

### Section: What feedback gives you
Feedback makes the system response relatively **insensitive** to:
- **external disturbances** (outside things that push the output off), and
- **internal variations** in system parameters (the parts themselves changing).

### Section: What it costs
**Stability** is a major problem in closed-loop systems. The system may tend to **overcorrect** errors. That can cause **oscillations** (repeated swinging) of constant or changing amplitude.

### Section: How to choose
- If there are no disturbances, it is advisable to use **open-loop** control.
- Closed-loop control has advantages only when there are unpredictable disturbances and/or unpredictable variations.

### Visual (optional)
- table: columns | OPEN LOOP | CLOSED LOOP, rows: Uses feedback | no | yes; Handles disturbances | poorly | relatively well; Stability risk | not the main concern | major concern

### Key terms
| Term | Meaning |
|------|---------|
| Disturbance | An outside effect that changes the output. |
| Parameter variation | A change inside the system's own parts. |
| Stability | Whether the system settles instead of swinging away. |
| Oscillation | A repeated swinging of the output. |

### Flash quiz
1. What does feedback make the system relatively insensitive to?
   - A) The reference input
   - B) External disturbances and internal parameter variations
   - C) The sensor reading
   - D) The controller settings only
   - answer: B
   - why: This is the main benefit of feedback.
2. What is a major problem of closed-loop systems?
   - A) They cannot use a sensor
   - B) They never respond to the input
   - C) Stability
   - D) They only work without disturbances
   - answer: C
   - why: A closed-loop system may overcorrect and oscillate.
3. There are no disturbances. Which is advised?
   - A) Open-loop control
   - B) Closed-loop control
   - C) Two feedback loops
   - D) Positive feedback
   - answer: A
   - why: Without disturbances, open-loop control is advisable.
4. What can overcorrecting errors cause?
   - A) A loss of the reference signal
   - B) A change from closed loop to open loop
   - C) A zero output at all times
   - D) Oscillations of constant or changing amplitude
   - answer: D
   - why: Each correction overshoots, so the output keeps swinging.

---

## L5 · Sort Real Systems

- type: LAB
- slug: 05-sort-real-systems
- minutes: 7
- xp: 22
- source pages: 2–7
- practises: L1, L2, L3, L4
- goal: Classify four systems as open or closed loop and name their parts.

### Brief
For each system, decide whether it is open loop or closed loop. Then name the input, the process and the output. All scenarios are (added example), except cruise control, which appears on slide 15.

### Starter
```text
1. A bread toaster that heats for a fixed time set on a dial.
2. A room heater with a thermostat that reads the room temperature.
3. A car cruise control that reads the speedometer and commands the engine.
4. A garden sprinkler on a timer. It does not sense the soil.
```

### Tasks
1. Mark each system `open` or `closed`.
2. For each, write the input, process and output.
3. For each closed-loop system, name what does the measuring.
4. It starts to rain on system 4. Say what happens and why.

### Expected result
Systems 1 and 4 are open loop. Systems 2 and 3 are closed loop.

### Hints
1. Ask: does the system measure its own output?
2. A timer counts time. It does not measure toast colour or soil wetness.

### Solution
```text
1. open    input: dial setting        process: heating the bread   output: toast colour
2. closed  input: set temperature     process: the room            output: room temperature   sensor: thermostat
3. closed  input: chosen speed        process: engine and car      output: actual speed       sensor: speedometer
4. open    input: timer setting       process: watering the soil   output: soil wetness
```
The sprinkler keeps watering in the rain. Rain is a disturbance, and an open-loop system has no feedback to notice it.

---

## L6 · Error and the Comparator

- type: LESSON
- slug: 06-error-and-the-comparator
- minutes: 7
- xp: 18
- source pages: 8–9
- goal: After this page you can write the output of a comparator from the signs on its inputs.

### Intro
In **feedback control**, the variable being controlled is measured and compared with a target value. The system then changes an input so that the **error** gets as small as possible.

### Section: The error detector
The **error detector** produces a signal which is the difference between the reference input and the feedback signal.

```text
Reference ──▶(⊗)──▶ [ Controller ] ──▶ [ Process ] ──┬──▶ Output
              ▲                                      │
              └──────────── [ Feedback ] ◀───────────┘

e(t) = r(t) - y(t)        E(s) = R(s) - Y(s)
```

Note: slide 8 prints `Error = Output - Desired Output`. That has the opposite sign to the comparator equations on slide 9 and to the definition above (reference minus feedback). This page uses `e = r - y`. Check with your lecturer if it matters in an exam.

### Section: Signs on the comparator
The **comparator** (also called a summing point) adds its inputs using the sign written next to each arrow.

```text
inputs: +r, -y           e(t) = r(t) - y(t)            E(s) = R(s) - Y(s)
inputs: +r, +y           e(t) = r(t) + y(t)            E(s) = R(s) + Y(s)
inputs: +r1, +r2, -y     e(t) = r1(t) + r2(t) - y(t)   E(s) = R1(s) + R2(s) - Y(s)
```

The same signs apply in time (`t`) and in the Laplace domain (`s`).

### Visual (optional)
Three circles, one for each case above, with arrows coming in and the signs written beside the arrow heads. The output equation sits to the right.

### Key terms
| Term | Meaning |
|------|---------|
| Error | The gap between the target and the measured value. |
| Error detector | The part that produces the difference signal. |
| Comparator | A summing point that adds signals with signs. |

### Flash quiz
1. A comparator has `+r(t)` and `-y(t)` as inputs. What comes out?
   - A) `r(t) + y(t)`
   - B) `y(t) - r(t)`
   - C) `r(t)·y(t)`
   - D) `r(t) - y(t)`
   - answer: D
   - why: Each input is added with its own sign.
2. Inputs are `+R1(s)`, `+R2(s)` and `-Y(s)`. What is `E(s)`?
   - A) `R1(s) + R2(s) - Y(s)`
   - B) `R1(s) - R2(s) - Y(s)`
   - C) `R1(s) + R2(s) + Y(s)`
   - D) `Y(s) - R1(s) - R2(s)`
   - answer: A
   - why: Two inputs have plus signs and `Y(s)` has a minus sign.
3. What does feedback control try to do with the error?
   - A) Make it as large as possible
   - B) Keep it constant
   - C) Minimize it
   - D) Ignore it
   - answer: C
   - why: It manipulates an input to the system to minimize the error.
4. What does the error detector compare?
   - A) Two processes
   - B) The reference input and the feedback signal
   - C) The controller and the process
   - D) The time and Laplace domains
   - answer: B
   - why: Its output is the difference between those two signals.

---

## L7 · Blocks in Two Domains

- type: LESSON
- slug: 07-blocks-in-two-domains
- minutes: 6
- xp: 15
- source pages: 10
- goal: After this page you can read a block diagram and write its transfer function.

### Intro
A **block diagram** is a picture of a system. You can draw it in the **time domain** (signals change with `t`) or in the **Laplace domain** (signals are written with `s`).

### Section: The pieces of a diagram
- **Functional block**: each element of the practical system is shown as a block.
- **Branch**: a line showing the connection between blocks.
- **Arrow**: on each branch, to show the direction of signal flow.
- **Summing point**: compares different signals.

### Section: Time and Laplace
```text
Time domain:      u(t) ──▶ [ g(x, u) ] ──▶ x(t)
Laplace domain:   U(s) ──▶ [  G(s)   ] ──▶ X(s)
```

### Section: The transfer function
In the Laplace domain, the output is the input times the block:

```text
X(s) = G(s) U(s)

G(s) = X(s) / U(s)
```

`G(s)` is the **transfer function**: output divided by input.

### Visual (optional)
- token-breakdown: `U(s)` = input | `G(s)` = transfer function (highlight) | `X(s)` = output
- caption: "In the s-domain, a block simply multiplies."

### Key terms
| Term | Meaning |
|------|---------|
| Functional block | A box for one element of the system. |
| Branch | A connecting line that carries a signal. |
| Summing point | Where signals are compared. |
| Transfer function | Output over input in the Laplace domain. |

### Flash quiz
1. What is `G(s)` for a block with input `U(s)` and output `X(s)`?
   - A) `U(s) / X(s)`
   - B) `X(s) / U(s)`
   - C) `X(s)·U(s)`
   - D) `X(s) - U(s)`
   - answer: B
   - why: `X(s) = G(s)U(s)`, so `G(s) = X(s)/U(s)`.
2. What does the arrow on a branch show?
   - A) The size of the signal
   - B) The sign of the signal
   - C) The direction of signal flow
   - D) The type of block
   - answer: C
   - why: Arrows indicate which way the signal travels.
3. `G(s) = 5` and `U(s) = 2/s`. What is `X(s)`?
   - A) `10/s`
   - B) `5/(2s)`
   - C) `2/(5s)`
   - D) `5 + 2/s`
   - answer: A
   - why: `X(s) = G(s)U(s) = 10/s`. (added example)
4. What does a functional block represent?
   - A) A line between two points
   - B) The direction of flow
   - C) The comparison of two signals
   - D) One element of the practical system
   - answer: D
   - why: Each element of the real system gets its own block.

---

## L8 · Blocks in Series

- type: LESSON
- slug: 08-blocks-in-series
- minutes: 5
- xp: 12
- source pages: 11–12
- goal: After this page you can replace two blocks in series with one.

### Intro
Two blocks are in **series** when the output of the first is the input of the second. You want one block `G(s)` that does the job of both.

### Section: The diagram
```text
U(s) ──▶ [ G1(s) ] ── A(s) ──▶ [ G2(s) ] ──▶ X(s)
```

Note: the slide titles say "`G(s)` and `G2(s)`". The diagrams show `G1(s)` and `G2(s)`, which is what is meant.

### Section: Work it out
```text
X(s) = A(s) G2(s)
A(s) = U(s) G1(s)
X(s) = G1(s) G2(s) U(s)

G(s) = X(s) / U(s) = G1(s) G2(s)
```

**Blocks in series multiply.**

### Visual (optional)
Before and after: two boxes in a row become one box labelled `G1(s) G2(s)`.

### Key terms
| Term | Meaning |
|------|---------|
| Series connection | One block feeds straight into the next. |
| Equivalent block | One block with the same input-output behaviour. |

### Flash quiz
1. What is the overall transfer function of `G1` and `G2` in series?
   - A) `G1 + G2`
   - B) `G1 / G2`
   - C) `G1 G2`
   - D) `G1 - G2`
   - answer: C
   - why: The first output is multiplied again by the second block.
2. In the series diagram, what is `A(s)`?
   - A) `U(s) G1(s)`
   - B) `U(s) G2(s)`
   - C) `X(s) G1(s)`
   - D) `G1(s) G2(s)`
   - answer: A
   - why: `A(s)` is the output of the first block.
3. `G1 = 3` and `G2 = 1/s`. What is `G`?
   - A) `3 + 1/s`
   - B) `3/s`
   - C) `s/3`
   - D) `3s`
   - answer: B
   - why: Multiply them: `3 · 1/s`. (added example)
4. When are two blocks in series?
   - A) When both get the same input
   - B) When their outputs are added
   - C) When one is on the feedback path
   - D) When the output of one is the input of the next
   - answer: D
   - why: The signal passes through one block and then the other.

---

## L9 · Blocks in Parallel

- type: LESSON
- slug: 09-blocks-in-parallel
- minutes: 5
- xp: 12
- source pages: 13–14
- goal: After this page you can replace two blocks in parallel with one.

### Intro
Two blocks are in **parallel** when both get the same input and their outputs are combined at a summing point.

### Section: The diagram
```text
              ┌── A1(s) ──▶ [ G1(s) ] ── A2(s) ──┐ +
U(s) ──── P ──┤                                  ▼
              │                                 (Σ) ──▶ X(s)
              │                                  ▲
              └── A1(s) ──▶ [ G2(s) ] ── A3(s) ──┘ +
```

`P` is a **branch point**: the signal splits, and each path gets the whole signal.

### Section: Work it out
```text
A1(s) = U(s)
A2(s) = A1(s) G1(s)
A3(s) = A1(s) G2(s)
X(s)  = A2(s) + A3(s)
X(s)  = U(s) (G1(s) + G2(s))

G(s)  = X(s) / U(s) = G1(s) + G2(s)
```

**Blocks in parallel add.** If a sign at the summing point were `-`, that term would be subtracted. (added example)

### Visual (optional)
Before and after: the two-path picture becomes one box labelled `G1(s) + G2(s)`.

### Key terms
| Term | Meaning |
|------|---------|
| Parallel connection | Same input, outputs combined at a summing point. |
| Branch point | A point where one signal splits into two paths. |

### Flash quiz
1. What is the overall transfer function of `G1` and `G2` in parallel with `+` signs?
   - A) `G1 G2`
   - B) `G1 / (1 + G2)`
   - C) `G1 / G2`
   - D) `G1 + G2`
   - answer: D
   - why: Both act on the same input and the results are added.
2. `U(s)` splits at point `P`. What does each branch carry?
   - A) `U(s)`
   - B) `U(s)/2`
   - C) `2U(s)`
   - D) `X(s)`
   - answer: A
   - why: `A1(s) = U(s)` on both branches. The signal is not shared out.
3. `G1 = 2/s` and `G2 = 3/s`. What is the parallel result?
   - A) `6/s^2`
   - B) `5/s`
   - C) `2/3`
   - D) `5/(2s)`
   - answer: B
   - why: Add them: `2/s + 3/s = 5/s`. (added example)
4. What joins the two outputs?
   - A) A branch point
   - B) A third block in series
   - C) A summing point
   - D) A sensor
   - answer: C
   - why: The summing point forms `X(s) = A2(s) + A3(s)`.

---

## L10 · Combine the Blocks

- type: LAB
- slug: 10-combine-the-blocks
- minutes: 7
- xp: 22
- source pages: 11–14
- practises: L8, L9
- goal: Reduce a diagram with series and parallel blocks to a single block.

### Brief
Reduce the diagram to one transfer function `X(s)/U(s)`. Work from the inside out. (added example)

### Starter
```text
              ┌──▶ [ G1 ] ──▶ [ G2 ] ──┐ +
U(s) ─────────┤                        (Σ) ──▶ X(s)
              └──▶ [     G3      ] ────┘ +

G1 = 2      G2 = 1/(s+3)      G3 = 4/(s+3)
```

### Tasks
1. Find the two blocks in series and combine them.
2. Find the two paths in parallel and combine them.
3. Write `X(s)/U(s)` in its simplest form.

### Expected result
A single block `6/(s+3)`.

### Hints
1. `G1` and `G2` are on the same path, one after the other.
2. The two paths have the same denominator, so add the numerators.

### Solution
```text
Series:    G1 G2 = 2/(s+3)
Parallel:  G1 G2 + G3 = 2/(s+3) + 4/(s+3)
X(s)/U(s) = 6/(s+3)
```
Series blocks multiply first. The result is then in parallel with `G3`, so they add.

---

## L11 · Parts of a Feedback Loop

- type: LESSON
- slug: 11-parts-of-a-feedback-loop
- minutes: 7
- xp: 18
- source pages: 15–17
- goal: After this page you can name every signal and block in a standard feedback loop.

### Intro
A feedback control system is also known as a **closed-loop system**. The controlled variable is fed back and compared with the reference input. The comparison gives an error signal, which is used to drive the system.

### Section: The standard loop
```text
              +        U(s)                        
R(s) ────────▶(Σ)──────────▶ [ G(s) ] ──────┬──▶ Y(s)
r(t)           ▲ -     u(t)                 │    y(t)
               │                            │
               └──── B(s), b(t) ── [ H(s) ] ◀┘
```

A necessary part of every feedback control system is an **output sensor**. It converts the output signal to a quantity with the **same units** as the reference input, so the two can be compared.

### Section: The names
| Symbol | Name |
|--------|------|
| `r(t)`, `R(s)` | reference input (command) |
| `y(t)`, `Y(s)` | output (controlled variable) |
| `b(t)`, `B(s)` | feedback signal |
| `u(t)`, `U(s)` | actuating signal. It equals the error signal `e(t)`, `E(s)` when `H(s) = 1` |
| `G(s)` | forward-path transfer function |
| `H(s)` | feedback transfer function |
| `G(s)H(s)` = `L(s)` | loop transfer function |
| `M(s) = Y(s)/R(s)` | closed-loop (system) transfer function |

### Section: A real loop, cruise control
The reference `r` comes from the cruise control lever. The speed `y` comes from the speedometer. A small computer sends the command `u` to the engine.

```text
program CruiseControl
repeat
   r = getReferenceMeasurement
   y = getSpeedMeasurement
   u = K*(r-y);
   sendCommandToEngine(u)
end
```

`K*(r-y)` is a constant `K` times the error. If the car is too slow, `r - y` is positive, so the engine gets a positive command.

### Visual (optional)
The standard loop with each label tappable to show its name. Next to it, a three-box cruise control picture: lever and speedometer → computer → engine.

### Key terms
| Term | Meaning |
|------|---------|
| Output sensor | Converts the output to the units of the reference. |
| Forward path | The path from the error to the output, `G(s)`. |
| Loop transfer function | `L(s) = G(s)H(s)`. |
| Actuating signal | `u`, the signal that drives the forward path. |

### Flash quiz
1. What is the loop transfer function?
   - A) `G(s) + H(s)`
   - B) `G(s)H(s)`
   - C) `G(s)/H(s)`
   - D) `Y(s)/R(s)`
   - answer: B
   - why: `L(s) = G(s)H(s)`.
2. Why does a feedback system need an output sensor?
   - A) To make the output larger
   - B) To create the reference input
   - C) To remove the summing point
   - D) To convert the output to the same units as the reference input
   - answer: D
   - why: Only quantities with the same units can be compared.
3. When is the actuating signal equal to the error signal?
   - A) When `H(s) = 1`
   - B) When `G(s) = 0`
   - C) When `R(s) = 0`
   - D) Always
   - answer: A
   - why: With `H = 1`, `u = r - y`, which is the error.
4. In the cruise control program, what is `y`?
   - A) The engine command
   - B) The chosen speed
   - C) The measured speed
   - D) The constant gain
   - answer: C
   - why: `y = getSpeedMeasurement`.

---

## L12 · Closed-Loop Transfer Function

- type: LESSON
- slug: 12-closed-loop-transfer-function
- minutes: 8
- xp: 20
- source pages: 18–19
- goal: After this page you can derive `M(s) = G/(1 + GH)` and adjust it for positive feedback.

### Intro
The **closed-loop transfer function** `M(s)` replaces the whole loop with one block. You can write it using only `G(s)` and `H(s)`.

### Section: Three equations from the diagram
```text
Y(s) = G(s) U(s)
B(s) = H(s) Y(s)
U(s) = R(s) - B(s)
```

### Section: Solve for Y over R
Put the last two into the first:

```text
Y(s) = G(s)R(s) - G(s)H(s)Y(s)
Y(s) (1 + G(s)H(s)) = G(s)R(s)

M(s) = Y(s)/R(s) = G(s) / (1 + G(s)H(s))
```

Note: slide 19 prints `Y(s) = G(s)R(s) - G(s)H(s)` with the last `Y(s)` missing. The line above has it restored.

### Section: Positive feedback
When the comparator **adds** the feedback, it is called **positive feedback**. The sign in the bottom line changes:

```text
M(s) = G(s) / (1 - G(s)H(s))
```

When it subtracts, as in the diagram above, the bottom line has `+`. (This is usually called negative feedback.) (added example)

### Section: Two special cases
- `H = 1`: a **unity feedback** loop.
- `H = 0`: the system is **open loop**. Then `M(s) = G(s)`. (added example)

### Visual (optional)
- token-breakdown: `G(s)` on top = forward path | `1` = | `+` = flips to `-` for positive feedback (highlight) | `G(s)H(s)` = loop transfer function
- caption: "Forward over one plus loop."

### Key terms
| Term | Meaning |
|------|---------|
| Closed-loop transfer function | `M(s) = Y(s)/R(s)`. |
| Positive feedback | The comparator adds the feedback signal. |
| Unity feedback | A loop with `H = 1`. |

### Flash quiz
1. With the feedback subtracted, what is `M(s)`?
   - A) `G/(1 - GH)`
   - B) `GH/(1 + G)`
   - C) `G/(1 + GH)`
   - D) `1/(1 + GH)`
   - answer: C
   - why: Solving `Y(1 + GH) = GR` gives this.
2. What changes with positive feedback?
   - A) The bottom becomes `1 - GH`
   - B) The top becomes `-G`
   - C) `H` moves to the top
   - D) Nothing
   - answer: A
   - why: Adding the feedback flips the sign in the denominator.
3. What is a unity feedback loop?
   - A) `G = 1`
   - B) `H = 0`
   - C) `GH = 0`
   - D) `H = 1`
   - answer: D
   - why: Unity means the feedback transfer function is one.
4. What is the system when `H = 0`?
   - A) Unity feedback
   - B) Open loop
   - C) Positive feedback
   - D) A parallel connection
   - answer: B
   - why: Nothing returns to the comparator.

---

## L13 · Solve Feedback Loops

- type: LAB
- slug: 13-solve-feedback-loops
- minutes: 9
- xp: 25
- source pages: 18–19
- practises: L11, L12
- goal: Find the closed-loop transfer function of one loop with different feedback.

### Brief
The forward path is `G(s) = 10/(s+2)`. Find `M(s)` for four kinds of feedback. (added example)

### Starter
```text
G(s) = 10/(s+2)
(a) H = 1,   feedback subtracted
(b) H = 0.5, feedback subtracted
(c) H = 0.5, feedback added
(d) H = 0
```

### Tasks
1. Write the loop transfer function `GH` for (b).
2. Find `M(s)` for (a) to (d).
3. Say which case is unity feedback and which is open loop.

### Expected result
Each answer is a single fraction of the form `10/(s + number)`.

### Hints
1. Use `G/(1 + GH)` for subtracted and `G/(1 - GH)` for added feedback.
2. Multiply the top and bottom of the big fraction by `(s+2)`.

### Solution
```text
GH for (b) = 5/(s+2)

(a) M = 10/(s+2+10) = 10/(s+12)     unity feedback
(b) M = 10/(s+2+5)  = 10/(s+7)
(c) M = 10/(s+2-5)  = 10/(s-3)      positive feedback
(d) M = 10/(s+2)                    open loop
```
Only the number added to `s` changes. It is `2`, plus or minus `10H`.

---

## L14 · From Equation to Diagram

- type: LESSON
- slug: 14-from-equation-to-diagram
- minutes: 8
- xp: 20
- source pages: 20–22
- goal: After this page you can draw a block diagram for a second-order differential equation.

### Intro
A block diagram is another way to write an equation. Take this **second-order prototype system**. `u(t)` is the input, `x(t)` is the output, and `ζ` and `ωn` are constants. Each dot over `x` means one time derivative.

```text
x''(t) + 2ζωn x'(t) + ωn² x(t) = ωn² u(t)
```

### Section: Go to the Laplace domain
Assume zero initial conditions, `x(0) = x'(0) = 0`. Then each derivative becomes a multiply by `s`.

```text
X(s)s² + 2ζωn X(s)s + ωn² X(s) = ωn² U(s)
```

Keep the highest term alone on one side:

```text
ωn² U(s) - 2ζωn X(s)s - ωn² X(s) = X(s)s²
```

### Section: Draw it
The last line is a summing point: one `+` input, two `-` inputs, and `s²X(s)` coming out. A block `1/s²` turns that into `X(s)`. Then `X(s)` is fed back.

```text
(1)
ωn²U(s) ──+▶(Σ)── s²X(s) ──▶ [ 1/s² ] ──┬──▶ X(s)
             ▲ -  ▲ -                    │
             │    └──── [ 2ζωn s ] ◀─────┤
             └───────── [  ωn²   ] ◀─────┘
```

### Section: Split into integrators
`1/s²` is two `1/s` blocks in series. `2ζωn s` is an `s` block and a `2ζωn` block in series. The signal between the two `1/s` blocks is `V(s) = sX(s)`, so take that feedback straight from `V(s)` and drop the `s` block.

```text
(3)
U(s) ─▶[ ωn² ]─+▶(Σ)─ A(s) ─▶[ 1/s ]─┬─ V(s) ─▶[ 1/s ]─┬─▶ X(s)
                  ▲ -  ▲ -            │                  │
                  │    └─── [ 2ζωn ] ◀┘                  │
                  └──────── [  ωn² ] ◀───────────────────┘
```

`A(s)` is the signal after the summing point, `V(s)` is after the first `1/s`, and `X(s)` is after the second.

### Visual (optional)
A three-step stepper: diagram (1) with `1/s²`; then (2), the pieces split (`[1/s]→[1/s]→X(s)`, and `X(s)→[s]→[2ζωn]`); then diagram (3).

### Key terms
| Term | Meaning |
|------|---------|
| Zero initial conditions | The output and its first derivative are zero at `t = 0`. |
| Second-order system | The highest derivative is the second. |
| `1/s` block | An integrator: it undoes one multiply by `s`. |

### Flash quiz
1. With zero initial conditions, what does `x''(t)` become?
   - A) `X(s)/s²`
   - B) `X(s)s²`
   - C) `2X(s)`
   - D) `X(s)s`
   - answer: B
   - why: Each derivative multiplies by `s`.
2. In diagram (1), which block is in the forward path?
   - A) `1/s²`
   - B) `ωn²` on a feedback path
   - C) `2ζωn s`
   - D) `s²`
   - answer: A
   - why: It turns `s²X(s)` into `X(s)`.
3. How many minus inputs does the summing point have?
   - A) None
   - B) One
   - C) Two
   - D) Three
   - answer: C
   - why: Both `2ζωn sX(s)` and `ωn² X(s)` are subtracted.
4. In diagram (3), what is `V(s)` in terms of `X(s)`?
   - A) `X(s)/s`
   - B) `s²X(s)`
   - C) `ωn² X(s)`
   - D) `sX(s)`
   - answer: D
   - why: `X(s) = V(s)/s`, so `V(s) = sX(s)`.

---

## L15 · Move Points Past Blocks

- type: LESSON
- slug: 15-move-points-past-blocks
- minutes: 8
- xp: 20
- source pages: 23–25
- goal: After this page you can move a branch point or a summing point past a block without changing any signal.

### Intro
Sometimes a diagram has no series, parallel or simple loop to reduce. Then you move a point to the other side of a block. The rule: **every signal that leaves the picture must stay the same.**

### Section: Move a branch point
Before, the branch point `P` is after `G2(s)`:

```text
A(s) ──▶ [ G2(s) ] ── P ──┬──▶ Y(s)
                          └──▶ [ H1(s) ] ──▶ B(s)

Y(s) = A(s)G2(s)
B(s) = Y(s)H1(s) = A(s)H1(s)G2(s)
```

After, the branch point `Q` is before `G2(s)`. The branch no longer passes through `G2`, so put `G2` into the branch block:

```text
A(s) ── Q ──┬──▶ [ G2(s) ] ──▶ Y(s)
            └──▶ [ H1(s)G2(s) ] ──▶ B(s)
```

### Section: Move a summing point
Before, the summing point is on the right of `G2(s)`:

```text
(a)  A(s) ──▶ [ G2(s) ] ──+▶(Σ)──▶ Y(s)
                             ▲ +
              B(s) ──▶ [ H1(s) ]

Y(s) = A(s)G2(s) + B(s)H1(s)
```

After, it is on the left. `B` will now pass through `G2`, so divide its block by `G2`:

```text
(b)  A(s) ──+▶(Σ)── Y1(s) ──▶ [ G2(s) ] ──▶ Y(s)
               ▲ +
        B(s) ──▶ [ H1(s)/G2(s) ]

Y1(s) = A(s) + B(s)H1(s)/G2(s)
Y(s)  = Y1(s)G2(s) = A(s)G2(s) + B(s)H1(s)
```

`Y(s)` is the same as before.

### Section: The other direction
(added example) Moving a branch point to the **right** past `G2` needs the branch block **divided** by `G2`. Moving a summing point to the **right** past `G2` needs the incoming block **multiplied** by `G2`.

### Visual (optional)
Two before/after pairs. Highlight the block that changes. Under the second pair, show that `G2` cancels.
- caption: "Add back what the signal skips. Cancel what it gains."

### Key terms
| Term | Meaning |
|------|---------|
| Branch point | Where a signal is tapped off. |
| Summing point | Where signals are added or subtracted. |
| Relocation | Moving a point and adjusting a block so signals stay the same. |

### Flash quiz
1. A branch point moves from the right of `G2` to the left. The branch had `H1`. What is it now?
   - A) `H1/G2`
   - B) `H1 G2`
   - C) `H1 + G2`
   - D) `H1`
   - answer: B
   - why: The branch must still carry `A·G2·H1`.
2. A summing point moves from the right of `G2` to the left. The side input had `H1`. What is it now?
   - A) `H1/G2`
   - B) `H1 G2`
   - C) `G2/H1`
   - D) `H1 - G2`
   - answer: A
   - why: The side signal now goes through `G2`, so divide to cancel it.
3. What must stay the same after a move?
   - A) The number of blocks only
   - B) The position of every point
   - C) The signals that leave the picture
   - D) The signs of all blocks on paper
   - answer: C
   - why: The new diagram must give the same outputs for the same inputs.
4. (added example) A branch point moves from the left of `G` to the right. The branch had gain `1`. What block does it need?
   - A) `G`
   - B) `1 + G`
   - C) `G²`
   - D) `1/G`
   - answer: D
   - why: The tapped signal is now `G` times too big, so divide by `G`.

---

## L16 · Reduce a Block Diagram

- type: LESSON
- slug: 16-reduce-a-block-diagram
- minutes: 8
- xp: 20
- source pages: 26–29
- goal: After this page you can follow the reduction steps to get one transfer function from a diagram with two loops.

### Intro
**Block diagram reduction** means shrinking a diagram, one rule at a time, until one block is left.

### Section: The procedure
1. Reduce the blocks connected in series.
2. Reduce the blocks connected in parallel.
3. Reduce the minor (inner) feedback loops.
4. Try to shift branch points towards the right and summing points towards the left.
5. Repeat steps 1 to 4 until a simple form is obtained.
6. Obtain the transfer function of the overall system.

### Section: Example 01, the diagram
Find `C(s)/R(s)`.

```text
                                        ┌──────▶ [ G4 ] ───────┐
                                        │                      ▼ +
R(s) ─▶(S1)──▶(S2)──▶[ G1 ]──▶[ G2 ]───┼──▶ [ G3 ] ──+──▶   (S3) ──┬──▶ C(s)
        ▲ +    ▲ -                      │                           │
        │      └────────── [ H1 ] ◀─────┘                           │
        └───────────────────── [ H2 ] ◀─────────────────────────────┘
```

`H1` is subtracted. `H2` is added. (The `+` on the `G4` input of `S3` is implied by the slide's result.)

### Section: Series, then parallel
- Step 1: `G1` and `G2` are in series, giving `G1 G2`.
- Step 2: `G3` and `G4` are in parallel, giving `G3 + G4`.

```text
R ─▶(S1)─▶(S2)─▶[ G1 G2 ]──┬──▶[ G3 + G4 ]──┬──▶ C
     ▲ +   ▲ -              │                │
     │     └──── [ H1 ] ◀───┘                │
     └──────────────── [ H2 ] ◀──────────────┘
```

### Section: Close the loops
The inner loop (`G1 G2` with `H1`) is negative feedback:

```text
G1 G2 / (1 + G1 G2 H1)
```

Put it in series with `G3 + G4`:

```text
G1 G2 (G3 + G4) / (1 + G1 G2 H1)
```

The outer loop with `H2` is **positive** feedback, so use `1 - GH`. The result is:

```text
C(s)                G1 G2 (G3 + G4)
──── = ─────────────────────────────────────────
R(s)    1 + G1 G2 H1 - G1 G2 (G3 + G4) H2
```

### Visual (optional)
A stepper with five diagrams: original → series done → parallel done → inner loop done → one block.

### Key terms
| Term | Meaning |
|------|---------|
| Block diagram reduction | Simplifying a diagram to one equivalent block. |
| Minor loop | A feedback loop inside a larger loop. |

### Flash quiz
1. What do you reduce first in the procedure?
   - A) The outer loop
   - B) Blocks in series
   - C) The summing points
   - D) The overall transfer function
   - answer: B
   - why: Step 1 is to reduce blocks connected in series.
2. In Example 01, how do `G3` and `G4` combine?
   - A) `G3 G4`
   - B) `G3/(1 + G4)`
   - C) `G3 - G4`
   - D) `G3 + G4`
   - answer: D
   - why: They are in parallel, so they add.
3. Why is there a minus before `G1 G2 (G3 + G4) H2`?
   - A) Because `H2` is added at `S1`, which is positive feedback
   - B) Because `H2` is subtracted at `S1`
   - C) Because `G4` is subtracted
   - D) Because series blocks subtract
   - answer: A
   - why: Positive feedback gives `1 - GH` in the denominator.
4. Which way does step 4 try to move summing points?
   - A) Down
   - B) Towards the right
   - C) Towards the left
   - D) They are never moved
   - answer: C
   - why: Branch points go right and summing points go left.

---

## L17 · Reduce One Yourself

- type: LAB
- slug: 17-reduce-one-yourself
- minutes: 10
- xp: 30
- source pages: 26–29
- practises: L16
- goal: Reduce a new block diagram with a parallel pair and two loops.

### Brief
Find `C(s)/R(s)` in symbols, then put in numbers. Use the procedure step by step. (added example)

### Starter
```text
                    ┌──▶[ G1 ]──┐ +
R ─▶(S1)────────────┤           (S2)──▶(S3)──▶[ G3 ]──┬──▶ C
     ▲ -            └──▶[ G2 ]──┘ +     ▲ -           │
     │                                  └──[ H1 ]◀────┤
     └────────────────────────────────────────────────┘

G1 = 1     G2 = 2     G3 = 1/(s+1)     H1 = 2
```

### Tasks
1. Combine the parallel blocks.
2. Reduce the minor loop made by `G3` and `H1`.
3. Combine what is left in the forward path.
4. Close the outer loop. It has `H = 1`.
5. Put in the numbers.

### Expected result
`C(s)/R(s) = 3/(s+6)`.

### Hints
1. The outer loop is unity negative feedback, so the result is `F/(1 + F)`, where `F` is the whole forward path.
2. `F = (G1 + G2) · G3/(1 + G3 H1)`.

### Solution
```text
Parallel:     G1 + G2
Minor loop:   G3 / (1 + G3 H1)
Forward path: F = (G1 + G2) G3 / (1 + G3 H1)
Outer loop:   C/R = F / (1 + F)
                  = (G1 + G2) G3 / (1 + G3 H1 + (G1 + G2) G3)

Numbers:      (3/(s+1)) / (1 + 2/(s+1) + 3/(s+1))
              = 3/(s+6)
```
Reduce from the inside out. The last step is always the outermost loop.
