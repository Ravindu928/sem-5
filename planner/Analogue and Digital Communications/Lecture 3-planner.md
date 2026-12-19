---
module: Analogue and Digital Communications
module_slug: analogue-and-digital-communications
lesson: Lecture 3
lesson_slug: lecture-3
lesson_title: AM Demodulation Using an Envelope Detector
chapter_number: 3
source: class material/Analogue and Digital Communications/Lecture 3.pdf
source_pages: 11
sub_lesson_count: 12
created: 2026-12-19
---

# Ch3 · AM Demodulation Using an Envelope Detector

## Overview
This chapter shows how a receiver gets the original message back from an AM signal. You learn how a diode, a capacitor and a resistor form an envelope detector, and how to pick their time constants. After it, you can check a detector design with numbers and spot ripple and diagonal clipping.

The slides are from EC5020 Analogue and Digital Communication, by Miss Muhurdana Ravindran, Department of Electrical and Electronic Engineering.

Build notes for the web developer:
- Render all maths with real subscripts and superscripts: `Rs`, `rf`, `RL`, `Ac`, `ka`, `fc`, `vC`, `vo`, `t0`, `Tc`, `τcharge`, `τdischarge`. Show fractions stacked.
- `≪` means "much smaller than" and `≫` means "much larger than". Check that each one is rendered in the direction written here.
- The graphs on slides 5 and 8 should be redrawn (SVG or canvas) from the descriptions in the Visual parts. The curves can be computed with the recurrence: the output is the input when the input is higher than the decayed capacitor voltage, otherwise the decayed capacitor voltage.
- Text marked `(added example)` or `(added note)` is not in the slides. Keep these marks.
- Where a slide has a likely typo that was fixed, the page says so in a short "Note". Keep these notes.

## Sub-lesson map

| #   | Title                    | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------|--------|-----|----|--------------|------|
| L1  | Recover the Message      | LESSON | 5   | 10 | 2            | 01-recover-the-message |
| L2  | When Detection Works     | LESSON | 4   | 10 | 2            | 02-when-detection-works |
| L3  | Meet the Circuit         | LESSON | 5   | 10 | 3            | 03-meet-the-circuit |
| L4  | Charge and Discharge     | LESSON | 7   | 15 | 4–5          | 04-charge-and-discharge |
| L5  | Trace the Capacitor      | LAB    | 8   | 25 | 4–5          | 05-trace-the-capacitor |
| L6  | Charge Fast Enough       | LESSON | 5   | 15 | 6            | 06-charge-fast-enough |
| L7  | Discharge Just Right     | LESSON | 6   | 15 | 6            | 07-discharge-just-right |
| L8  | Ripple and Clipping      | LESSON | 7   | 15 | 7–8          | 08-ripple-and-clipping |
| L9  | Diagnose the Output      | LAB    | 8   | 25 | 7–8          | 09-diagnose-the-output |
| L10 | Check the Charging Path  | LESSON | 5   | 15 | 9–10         | 10-check-the-charging-path |
| L11 | Check the Discharge Path | LESSON | 6   | 15 | 9, 11        | 11-check-the-discharge-path |
| L12 | Test a New Detector      | LAB    | 10  | 30 | 6, 9–11      | 12-test-a-new-detector |

---

## L1 · Recover the Message

- type: LESSON
- slug: 01-recover-the-message
- minutes: 5
- xp: 10
- source pages: 2
- goal: After this page you can explain what demodulation does and where the message sits in an AM signal.

### Intro
A radio signal carries your message on a fast wave called the **carrier**. At the receiver you want the message back. That job is called **demodulation**.

### Section: What demodulation does
**Demodulation** recovers the original message from a modulated signal. A **modulated signal** is a carrier that has been changed by the message.

In **AM** (amplitude modulation), the message changes the height (the amplitude) of the carrier.

### Section: The message hides in the envelope
A conventional AM signal looks like this:

```text
s(t) = Ac [1 + ka m(t)] cos(2π fc t)
       \______________/
           envelope
```

- `m(t)` is the message.
- `Ac` is the carrier amplitude.
- `fc` is the carrier frequency.
- `ka` sets how strongly the message changes the amplitude. (added note)

The part `Ac [1 + ka m(t)]` is the **envelope**. It is the outline that touches the peaks of the carrier. It changes slowly compared with the carrier. The message is contained in it.

### Section: Follow the outline
An **envelope detector** is a circuit that follows this outline. Its output is:

```text
vo(t) ≈ Ac [1 + ka m(t)]
```

The `≈` sign means "approximately equal". The output follows the envelope closely, so it has the shape of your message.

### Visual
Two stacked waveforms on the same time axis. Top: an AM wave (fast carrier, slowly changing height) with a dashed line along its peaks labelled "envelope". Bottom: the detector output, a smooth curve with the same shape as the dashed line, labelled "vo(t) ≈ Ac[1 + ka m(t)]".
Caption: "The detector keeps the outline and drops the fast carrier."

### Key terms
| Term | Meaning |
|------|---------|
| Demodulation | Recovering the message from a modulated signal |
| Carrier | The high-frequency wave that carries the message |
| Envelope | The slowly varying outline of the AM signal |
| Envelope detector | A circuit that follows the envelope |

### Flash quiz

1. What does demodulation do?
   - A) Adds a carrier to the message
   - B) Recovers the original message from a modulated signal
   - C) Raises the carrier frequency
   - D) Removes the message and keeps the carrier
   - answer: B
   - why: Demodulation gets the original message back from the modulated signal.
2. In conventional AM, where is the message contained?
   - A) In the carrier frequency
   - B) In the phase of the carrier
   - C) In the slowly varying envelope
   - D) In the value of `Ac` alone
   - answer: C
   - why: The message changes the amplitude, so it shows up in the envelope `Ac[1 + ka m(t)]`.
3. Which part of `s(t) = Ac[1 + ka m(t)] cos(2π fc t)` is the envelope?
   - A) `Ac[1 + ka m(t)]`
   - B) `cos(2π fc t)`
   - C) `2π fc t`
   - D) `m(t) cos(2π fc t)`
   - answer: A
   - why: The envelope is the amplitude term that multiplies the carrier cosine.
4. What is the approximate output of an envelope detector?
   - A) `vo(t) ≈ cos(2π fc t)`
   - B) `vo(t) ≈ s(t)`
   - C) `vo(t) ≈ fc`
   - D) `vo(t) ≈ Ac[1 + ka m(t)]`
   - answer: D
   - why: The detector follows the outline of the AM signal, which is the envelope.

---

## L2 · When Detection Works

- type: LESSON
- slug: 02-when-detection-works
- minutes: 4
- xp: 10
- source pages: 2
- goal: After this page you can name the two conditions an envelope detector needs.

### Intro
An envelope detector is simple, but it does not work on every AM signal. Two things must be true.

### Section: A much faster carrier
The carrier frequency must be much higher than the message bandwidth:

```text
fc ≫ W
```

`W` is the highest frequency in the message. `≫` means "much larger than".

When the carrier is much faster, its peaks come close together. The outline is then easy to follow. (added note)

### Section: No overmodulation
The AM signal must not be **overmodulated**. For a sinusoidal message (a single sine or cosine wave), this means:

```text
μ < 1
```

`μ` is the **modulation index**. It tells you how deep the modulation is. (added note)

If the signal is overmodulated, the outline of the signal no longer has the shape of the message. A detector that follows the outline then gives the wrong shape. (added note)

### Visual
Table: columns CONDITION | WRITTEN AS | IN WORDS.
- Fast carrier | `fc ≫ W` | Carrier much higher than the highest message frequency
- No overmodulation | `μ < 1` (sinusoidal AM) | The envelope keeps the shape of the message

### Key terms
| Term | Meaning |
|------|---------|
| `W` | The highest message frequency (message bandwidth) |
| Overmodulation | Modulation so deep that the envelope no longer matches the message |
| `μ` | Modulation index |

### Flash quiz

1. What does `W` stand for here?
   - A) The carrier frequency
   - B) The highest message frequency
   - C) The output power
   - D) The load resistance
   - answer: B
   - why: `W` is the highest frequency in the message.
2. Which condition must the carrier frequency satisfy?
   - A) `fc ≫ W`
   - B) `fc = W`
   - C) `fc ≪ W`
   - D) `fc < 1`
   - answer: A
   - why: The carrier must be much higher in frequency than the message bandwidth.
3. For sinusoidal AM, which modulation index suits an envelope detector?
   - A) `μ = 2`
   - B) `μ = 1.5`
   - C) `μ = 0.6`
   - D) Any value of `μ`
   - answer: C
   - why: Successful operation needs `μ < 1`, so there is no overmodulation.
4. A sinusoidal AM signal has `μ = 1.3`. What is the problem?
   - A) The carrier is too slow
   - B) The message frequency is too low
   - C) The load resistor is missing
   - D) The signal is overmodulated
   - answer: D
   - why: `μ` is larger than 1, so the signal is overmodulated and the detector cannot recover the message correctly.

---

## L3 · Meet the Circuit

- type: LESSON
- slug: 03-meet-the-circuit
- minutes: 5
- xp: 10
- source pages: 3
- goal: After this page you can draw the envelope detector circuit and say where the output is measured.

### Intro
The envelope detector needs very few parts. The main three are a diode, a capacitor and a resistor.

### Section: The parts
The detector has a **series diode**, followed by a **parallel capacitor** and **load resistor**.

```text
AM input ── Rs ── Diode ──┬─────────┬── Output vC(t)
   (~)             (▶|)   │         │
                          C         RL
                          │         │
   ───────────────────────┴─────────┴──
```

- `Rs` is the resistance in series with the AM source. (added note)
- The diode lets current flow in one direction only. (added note)
- `C` is the capacitor. It stores charge.
- `RL` is the load resistor.

"Series" means in the same single path. "Parallel" means side by side, across the same two points. (added note)

### Section: Where the output is
The output is measured across the parallel capacitor and load resistor. So the output is simply the capacitor voltage:

```text
vo(t) = vC(t)
```

Because of this, you study the detector by watching what the capacitor voltage does.

### Visual
Circuit diagram as on slide 3: AC source labelled "AM input" on the left, then resistor `Rs`, then a diode pointing to the right, then capacitor `C` to ground, then resistor `RL` to ground at the far right. Label the top right node "Output vC(t)". Highlight each part when its name is hovered or tapped.

### Key terms
| Term | Meaning |
|------|---------|
| Diode | A part that conducts in one direction only |
| Capacitor `C` | A part that stores charge and holds a voltage |
| Load resistor `RL` | The resistor across the output |
| `Rs` | Source resistance in series with the input |

### Flash quiz

1. How is the diode connected?
   - A) In series with the input
   - B) In parallel with the load resistor
   - C) Across the AM source
   - D) In parallel with the capacitor
   - answer: A
   - why: The detector uses a series diode, followed by a parallel capacitor and resistor.
2. How are `C` and `RL` connected to each other?
   - A) In series
   - B) Through a second diode
   - C) In parallel
   - D) They are not connected
   - answer: C
   - why: The capacitor and load resistor sit side by side across the output.
3. Where is the output measured?
   - A) Across the diode
   - B) Across the parallel capacitor and load resistor
   - C) Across `Rs`
   - D) Across the AM source
   - answer: B
   - why: The output is taken across `C` and `RL`.
4. Which equation is correct for this circuit?
   - A) `vo(t) = vRs(t)`
   - B) `vo(t) = s(t)`
   - C) `vo(t) = 0`
   - D) `vo(t) = vC(t)`
   - answer: D
   - why: The output is the capacitor voltage.

---

## L4 · Charge and Discharge

- type: LESSON
- slug: 04-charge-and-discharge
- minutes: 7
- xp: 15
- source pages: 4–5
- goal: After this page you can describe the four steps that make the output follow the envelope.

### Intro
The detector works by filling the capacitor at each carrier peak and then letting it drain slowly. This happens again and again.

### Section: The four steps
1. The input rises above the capacitor voltage. The diode **conducts** (switches ON). The capacitor charges rapidly towards the positive carrier peak.
2. The input falls below the capacitor voltage. The diode switches **OFF**. It isolates the capacitor from the source.
3. Between charging intervals, the capacitor **discharges** gradually through `RL`.
4. A later carrier peak exceeds the capacitor voltage. The diode conducts again and tops up the charge.

### Section: The discharge equation
While the diode is OFF, the capacitor voltage falls along an exponential curve:

```text
vC(t) = vC(t0) · e^( −(t − t0) / (RL C) )
```

- `t0` is the instant the diode switches OFF.
- `vC(t0)` is the capacitor voltage at that instant.
- `RL C` sets how fast the voltage falls. A larger `RL C` means a slower fall.

### Section: Following the envelope
Repeated charging and discharging make the output follow the envelope.

Look at the graph. The output jumps up at each carrier peak and then slides down a little. These small teeth stay close to the true envelope.

### Visual
Redraw the graph on slide 5. Time axis 0 to 2, voltage axis −1.5 to 1.5. Three lines:
- "AM carrier": fast blue wave, `[1 + 0.5 cos(2π t)] cos(2π · 24 t)`
- "True envelope": grey dashed line, `1 + 0.5 cos(2π t)` (moves between 0.5 and 1.5)
- "Capacitor output": thick black sawtooth that rises to each positive peak and decays until the next one
Optional: a steps strip above the graph, "Diode ON, charge → Diode OFF → Discharge through RL → Diode ON again".

### Key terms
| Term | Meaning |
|------|---------|
| Conduct | The diode is ON and lets current flow |
| Discharge | The capacitor loses charge and its voltage falls |
| `t0` | The instant the diode switches OFF |

### Flash quiz

1. When does the diode conduct?
   - A) When the input falls below the capacitor voltage
   - B) Only when the input is negative
   - C) When the input rises above the capacitor voltage
   - D) All the time
   - answer: C
   - why: The diode switches ON when the input is higher than the capacitor voltage.
2. What happens when the diode switches OFF?
   - A) The capacitor is isolated from the source and discharges through `RL`
   - B) The capacitor charges from the source
   - C) The capacitor voltage drops to zero at once
   - D) The load resistor is disconnected
   - answer: A
   - why: With the diode OFF, the only discharge path is the load resistor.
3. Which expression describes the voltage during discharge?
   - A) `vC(t0) · e^( +(t − t0) / (RL C) )`
   - B) `vC(t0) − RL C`
   - C) `vC(t0) · cos(2π fc t)`
   - D) `vC(t0) · e^( −(t − t0) / (RL C) )`
   - answer: D
   - why: The capacitor voltage decays exponentially with time constant `RL C`.
4. Why does the output follow the envelope?
   - A) The diode stays ON all the time
   - B) The capacitor charges and discharges again and again
   - C) The resistor creates a new carrier
   - D) The capacitor holds its first peak for ever
   - answer: B
   - why: Each peak tops up the capacitor, and the slow discharge lets the voltage come down when the peaks get smaller.

---

## L5 · Trace the Capacitor

- type: LAB
- slug: 05-trace-the-capacitor
- minutes: 8
- xp: 25
- source pages: 4–5
- practises: L4
- goal: Trace the capacitor voltage from one carrier peak to the next.

### Brief
You follow one cycle of the detector with numbers. This shows how much the output drops between two peaks and when the diode turns ON again.

### Starter
(added example)
```text
RL = 10 kΩ
C  = 0.01 µF = 1e-8 F
vC(t0) = 1.5 V        (diode has just switched OFF)
Next carrier peak: 1.45 V, about 50 µs later
e^(-0.5)  ≈ 0.607
e^(-0.05) ≈ 0.951
```

### Tasks
1. Find the time constant `RL C`.
2. Find `vC` 50 µs after `t0`, if the diode stays OFF.
3. Say whether the diode conducts on the next carrier peak, and why.
4. Change `RL` to 100 kΩ. Find `vC` after 50 µs again.
5. Compare the two results. Which one has the smaller drop?

### Expected result
`RL C` is 100 µs and `vC` falls to about 0.91 V, so the diode conducts again. With 100 kΩ, `vC` falls only to about 1.43 V, so the drop is much smaller.

### Hints
1. Multiply ohms by farads to get seconds.
2. Use `vC(t) = vC(t0) · e^( −(t − t0) / (RL C) )` with `t − t0 = 50 µs`.
3. The diode conducts when the input is higher than the capacitor voltage.

### Solution
```text
1) RL C = 10000 × 1e-8 = 1e-4 s = 100 µs
2) vC = 1.5 × e^(-50/100) = 1.5 × 0.607 ≈ 0.91 V
3) Yes. The next peak (1.45 V) is above 0.91 V, so the diode conducts
   and tops up the capacitor.
4) RL C = 100000 × 1e-8 = 1000 µs
   vC = 1.5 × e^(-50/1000) = 1.5 × 0.951 ≈ 1.43 V
5) 100 kΩ gives the smaller drop (about 0.07 V instead of 0.59 V).
```
A larger `RL C` holds the voltage better between peaks. But the next peak in step 4 (1.45 V) is only just above 1.43 V. If the peaks fell faster than this, the capacitor could not keep up. You will meet this problem in L8.

---

## L6 · Charge Fast Enough

- type: LESSON
- slug: 06-charge-fast-enough
- minutes: 5
- xp: 15
- source pages: 6
- goal: After this page you can write the condition for fast charging.

### Intro
The capacitor has two different paths: one to charge and one to discharge. Each path has its own **time constant**.

### Section: What a time constant is
A **time constant** `τ` is resistance times capacitance. It tells you how fast a capacitor charges or discharges. A small `τ` means fast. A large `τ` means slow. (added note)

### Section: The charging path
While the diode conducts, the capacitor charges through `Rs` and the diode. `rf` is the forward resistance of the diode, which is its resistance while it conducts. (added note)

When `RL ≫ Rs + rf`:

```text
τcharge ≈ (Rs + rf) C
```

Note: the slide appears to print `RL ≪ Rs + rf` here. This is a likely typo. The approximation holds when `RL` is much larger than `Rs + rf`.

### Section: Catch the peaks
The capacitor must charge quickly enough to catch the carrier peaks. One carrier cycle lasts `1 / fc`. So you need:

```text
(Rs + rf) C ≪ 1 / fc
```

`≪` means "much smaller than".

### Visual
Two small circuit loops side by side. Left, labelled "Charging (diode ON)": source → `Rs` → `rf` (the diode) → `C`, loop highlighted. Right, labelled "Discharging (diode OFF)": `C` → `RL` loop highlighted, diode shown as an open switch.
Caption: "Two paths, two time constants."

### Key terms
| Term | Meaning |
|------|---------|
| Time constant `τ` | Resistance times capacitance; sets the speed |
| `rf` | Forward resistance of the diode |
| Carrier period | `1 / fc`, the time of one carrier cycle |

### Flash quiz

1. What is the approximate charging time constant?
   - A) `RL C`
   - B) `(Rs + rf) C`
   - C) `1 / fc`
   - D) `(Rs + rf) / C`
   - answer: B
   - why: The capacitor charges through the source resistance and the diode resistance.
2. Which condition gives rapid charging?
   - A) `(Rs + rf) C ≫ 1 / fc`
   - B) `(Rs + rf) C = 1 / W`
   - C) `RL C ≪ 1 / fc`
   - D) `(Rs + rf) C ≪ 1 / fc`
   - answer: D
   - why: The charging time constant must be much smaller than the carrier period.
3. Why must the capacitor charge quickly?
   - A) To catch the carrier peaks
   - B) To remove the diode from the circuit
   - C) To make the message frequency higher
   - D) To stop the capacitor from ever discharging
   - answer: A
   - why: Each carrier peak is short, so the capacitor has little time to reach it.
4. When is `τcharge ≈ (Rs + rf) C` a good approximation?
   - A) When `C = 0`
   - B) When `RL = 0`
   - C) When `RL ≫ Rs + rf`
   - D) When `fc ≪ W`
   - answer: C
   - why: A very large `RL` takes almost no current while charging, so it has little effect on the charging time.

---

## L7 · Discharge Just Right

- type: LESSON
- slug: 07-discharge-just-right
- minutes: 6
- xp: 15
- source pages: 6
- goal: After this page you can write the two limits on `RL C` and explain each one.

### Intro
Charging should be fast. Discharging is different. It must be neither too fast nor too slow.

### Section: The discharge time constant
While the diode is OFF, the capacitor discharges through the load resistor:

```text
τdischarge = RL C
```

### Section: Two jobs at once
The capacitor must:
- **keep** its voltage between carrier peaks, and
- still **follow** the message envelope when it falls.

So `RL C` has a lower limit and an upper limit:

```text
1 / fc  ≪  RL C  ≪  1 / W
```

### Section: Read the two sides
- Left side, `1 / fc ≪ RL C`: the discharge is much slower than one carrier cycle. The voltage does not drop much between peaks.
- Right side, `RL C ≪ 1 / W`: the discharge is much faster than the quickest change in the message. The output can follow the envelope down.

`1 / W` is the period of the highest message frequency.

### Visual
A horizontal time scale (logarithmic look) with three marks from left to right: `1/fc` (carrier period), `RL C` (a highlighted safe zone in the middle), `1/W` (shortest message period). Left of the zone write "too fast: ripple". Right of the zone write "too slow: clipping".

### Key terms
| Term | Meaning |
|------|---------|
| `τdischarge` | `RL C`, sets how fast the capacitor drains |
| `1 / fc` | Carrier period |
| `1 / W` | Period of the highest message frequency |

### Flash quiz

1. What is the discharge time constant?
   - A) `(Rs + rf) C`
   - B) `Rs C`
   - C) `RL C`
   - D) `RL / C`
   - answer: C
   - why: With the diode OFF, the capacitor discharges only through `RL`.
2. Which condition is correct?
   - A) `1 / fc ≪ RL C ≪ 1 / W`
   - B) `1 / W ≪ RL C ≪ 1 / fc`
   - C) `RL C ≪ 1 / fc`
   - D) `RL C ≫ 1 / W`
   - answer: A
   - why: `RL C` must sit between the carrier period and the shortest message period.
3. Why must `RL C` be much larger than `1 / fc`?
   - A) So the capacitor charges faster
   - B) So the capacitor keeps its voltage between carrier peaks
   - C) So the message becomes overmodulated
   - D) So the diode never conducts
   - answer: B
   - why: A slow discharge means only a small drop before the next peak arrives.
4. Why must `RL C` be much smaller than `1 / W`?
   - A) So the carrier frequency rises
   - B) So the capacitor never loses charge
   - C) So `Rs` can be ignored
   - D) So the output can follow a falling envelope
   - answer: D
   - why: The capacitor must discharge fast enough to keep up with the envelope.

---

## L8 · Ripple and Clipping

- type: LESSON
- slug: 08-ripple-and-clipping
- minutes: 7
- xp: 15
- source pages: 7–8
- goal: After this page you can say what happens when `RL C` is too small or too large.

### Intro
What goes wrong if you pick `RL C` badly? There are two different faults, one on each side.

### Section: Too small gives ripple
If `RL C` is too small, the capacitor discharges too much between carrier peaks. The output has a large **carrier ripple**.

**Ripple** is the rapid fluctuation caused by repeated discharge and recharge.

### Section: Too large gives diagonal clipping
If `RL C` is too large, the capacitor cannot discharge fast enough when the envelope falls. The result is **diagonal clipping**.

**Diagonal clipping** is distortion caused by the output failing to follow the falling envelope. The output slides down in a slanted line while the envelope drops away below it. (added note)

### Section: The trade-off
A suitable `RL C` keeps charge between peaks and also follows envelope changes. The output is then approximately the message envelope.

Increasing `RL C` reduces ripple, but it makes it harder to track the envelope on the way down.

The limits on `RL C` are approximate guides. The modulation depth also affects how well the detector tracks.

### Visual
1. Table:

| Choice of `RL C` | Capacitor behaviour | Output |
|---|---|---|
| Too small | Discharges excessively between carrier peaks | Large carrier ripple |
| Suitably chosen | Retains charge between peaks and follows envelope changes | Approximate message envelope |
| Too large | Cannot discharge fast enough when the envelope falls | Diagonal clipping |

2. Three small graphs side by side, as on slide 8. Time 0 to 2, output 0.1 to 1.5, dashed envelope `1 + 0.45 cos(2π t)` in each.
   - "Too small: ripple": deep teeth that fall far below the envelope
   - "Suitable compromise": medium teeth that follow the envelope
   - "Too large: clipping": very small teeth, but the output stays above the envelope on the falling parts
   Optional: one slider for `RL C` that redraws a single graph.

Note for the web developer: on the slide, the third graph shows only slight clipping. Make the effect a little clearer so the learner can see the output leave the envelope on the way down.

### Key terms
| Term | Meaning |
|------|---------|
| Ripple | Rapid fluctuation from repeated discharge and recharge |
| Diagonal clipping | Distortion when the output cannot follow the falling envelope |
| Modulation depth | How strongly the message changes the carrier amplitude |

### Flash quiz

1. `RL C` is too small. What do you see at the output?
   - A) Diagonal clipping
   - B) Large carrier ripple
   - C) A perfectly smooth envelope
   - D) A higher message frequency
   - answer: B
   - why: The capacitor drains too much between peaks, so the output jumps up and down.
2. What causes diagonal clipping?
   - A) The capacitor charging too quickly
   - B) The carrier frequency being too high
   - C) The capacitor discharging too slowly to follow the falling envelope
   - D) The capacitor discharging too fast between peaks
   - answer: C
   - why: When the discharge is too slow, the output stays above the falling envelope.
3. What happens when you increase `RL C`?
   - A) Ripple and tracking both improve
   - B) Ripple gets larger and tracking gets easier
   - C) Nothing changes
   - D) Ripple gets smaller but downward tracking gets harder
   - answer: D
   - why: A slower discharge helps between peaks but hurts when the envelope falls.
4. Which statement about the time-constant inequalities is true?
   - A) They are approximate guides, and modulation depth also matters
   - B) They are exact limits for every signal
   - C) They only describe the charging path
   - D) They apply only when `μ > 1`
   - answer: A
   - why: The slides call them approximate guides, because modulation depth also affects tracking.

---

## L9 · Diagnose the Output

- type: LAB
- slug: 09-diagnose-the-output
- minutes: 8
- xp: 25
- source pages: 7–8
- practises: L7, L8 (and L2)
- goal: Decide which fault each detector design will show.

### Brief
You are given four designs. Use the limits on `RL C` and the conditions for detection to predict what each output looks like.

### Starter
(added example)
```text
Shared values: fc = 20 kHz, W = 1 kHz, C = 0.01 µF

Design P:  RL = 1 kΩ     μ = 0.5
Design Q:  RL = 500 kΩ   μ = 0.5
Design R:  RL = 20 kΩ    μ = 0.5
Design S:  RL = 20 kΩ    μ = 1.3
```

### Tasks
1. Work out `1 / fc` and `1 / W`.
2. Work out `RL C` for each design.
3. Label each design: large ripple, diagonal clipping, suitable, or overmodulated.
4. For P and Q, say whether `RL` should go up or down.

### Expected result
P has large ripple. Q has diagonal clipping. R is suitable. S is overmodulated, so the detector fails even though its `RL C` is fine.

### Hints
1. `1 / 20000 s` is 50 µs. Now do the same for `W`.
2. `RL C` must lie between those two times. Also check `μ`.

### Solution
```text
1/fc = 50 µs
1/W  = 1000 µs

P: RL C = 1000 × 1e-8   = 10 µs    → below 50 µs    → large ripple   (raise RL)
Q: RL C = 500000 × 1e-8 = 5000 µs  → above 1000 µs  → diagonal clipping (lower RL)
R: RL C = 20000 × 1e-8  = 200 µs   → 50 < 200 < 1000 → suitable
S: RL C = 200 µs, but μ = 1.3 > 1  → overmodulated
```
The time constant is only one of the checks. The AM signal itself must also satisfy `μ < 1`. R is 4 times the carrier period and 5 times smaller than `1 / W`, so expect a little ripple, as in any real detector.

---

## L10 · Check the Charging Path

- type: LESSON
- slug: 10-check-the-charging-path
- minutes: 5
- xp: 15
- source pages: 9–10
- goal: After this page you can check with numbers that the capacitor charges fast enough.

### Intro
Now you test a real design. This page checks the charging path. The next page checks the discharge path.

### Section: The design
```text
Rs = 75 Ω        rf = 25 Ω        C = 0.01 µF = 1e-8 F
fc = 20 kHz      RL = 10 kΩ       W = 1 kHz
```

The full question asks for:
- (a) the charging time constant,
- (b) the carrier period,
- (c) whether charging is fast enough,
- (d) the discharging time constant,
- (e) the shortest message period,
- (f) whether the discharge time constant meets the detector requirement.

This page does (a) to (c).

### Section: Charging time constant
```text
τcharge = (Rs + rf) C
        = (75 + 25)(1e-8)
        = 1 µs
```

The approximation is fine here, because `RL = 10 kΩ` is much larger than `Rs + rf = 100 Ω`. (added note)

### Section: Carrier period and verdict
```text
Tc = 1 / 20000 = 50 µs
```

Since `1 µs ≪ 50 µs`, the capacitor charges rapidly compared with the carrier period.

### Visual
Two bars drawn to scale: "τcharge = 1 µs" (tiny) and "Tc = 50 µs" (long).
Caption: "Charging takes 1/50 of a carrier cycle."

### Key terms
| Term | Meaning |
|------|---------|
| `Tc` | Carrier period, `1 / fc` |
| `µs` | Microsecond, one millionth of a second |
| `µF` | Microfarad, one millionth of a farad |

### Flash quiz

1. Which resistances set the charging time here?
   - A) `RL` only
   - B) `Rs + rf`
   - C) `Rs + RL`
   - D) `rf` only
   - answer: B
   - why: The capacitor charges through the source resistance and the diode.
2. What is `τcharge` for `Rs = 75 Ω`, `rf = 25 Ω` and `C = 1e-8 F`?
   - A) 100 µs
   - B) 0.75 µs
   - C) 50 µs
   - D) 1 µs
   - answer: D
   - why: `(75 + 25) × 1e-8 = 1e-6 s`, which is 1 µs.
3. What is the period of a 20 kHz carrier?
   - A) 50 µs
   - B) 20 µs
   - C) 5 µs
   - D) 500 µs
   - answer: A
   - why: `1 / 20000 = 0.00005 s`, which is 50 µs.
4. Why is charging fast enough in this design?
   - A) 1 µs is much larger than 50 µs
   - B) `RL` is smaller than `Rs`
   - C) 1 µs is much smaller than 50 µs
   - D) `W` is larger than `fc`
   - answer: C
   - why: The charging time constant is far shorter than one carrier period.

---

## L11 · Check the Discharge Path

- type: LESSON
- slug: 11-check-the-discharge-path
- minutes: 6
- xp: 15
- source pages: 9, 11
- goal: After this page you can check a discharge time constant and judge how good the margin is.

### Intro
You use the same capacitor and check parts (d) to (f).

### Section: Discharge time constant
With `RL = 10 kΩ` and `C = 1e-8 F`:

```text
τdischarge = RL C
           = (10000)(1e-8)
           = 100 µs
```

### Section: The fastest message timescale
With `W = 1 kHz`:

```text
1 / W = 1 / 1000 = 1000 µs
```

### Section: Compare the three times
```text
50 µs  <  100 µs  <  1000 µs
(1/fc)    (RL C)     (1/W)
```

The values are in the required order.

### Section: In order is not the whole story
The requirement uses `≪`, which means "much smaller than". Here the discharge time is only twice the carrier period. That is not a strong separation. So you should expect some **residual ripple** (ripple that is left over).

### Visual
The same time scale as in L7 with real numbers: marks at 50 µs, 100 µs and 1000 µs. Label the left gap "only 2×" (warning colour) and the right gap "10×".

### Key terms
| Term | Meaning |
|------|---------|
| Residual ripple | Ripple that remains in the output |
| Margin | How far a value is from its limit (added note) |

### Flash quiz

1. What is `τdischarge` for `RL = 10 kΩ` and `C = 0.01 µF`?
   - A) 1 µs
   - B) 1000 µs
   - C) 100 µs
   - D) 10 µs
   - answer: C
   - why: `10000 × 1e-8 = 1e-4 s`, which is 100 µs.
2. What is `1 / W` when `W = 1 kHz`?
   - A) 1000 µs
   - B) 100 µs
   - C) 50 µs
   - D) 1 µs
   - answer: A
   - why: `1 / 1000 s` is 1 ms, or 1000 µs.
3. Which ordering does this design give?
   - A) `100 µs < 50 µs < 1000 µs`
   - B) `50 µs < 100 µs < 1000 µs`
   - C) `50 µs < 1000 µs < 100 µs`
   - D) `1 µs < 1000 µs < 100 µs`
   - answer: B
   - why: `1 / fc < RL C < 1 / W`.
4. Why is some ripple still expected?
   - A) `RL C` is larger than `1 / W`
   - B) The charging is too slow
   - C) The carrier period is longer than `RL C`
   - D) `RL C` is only twice the carrier period
   - answer: D
   - why: Twice is not "much larger", so the voltage still drops noticeably between peaks.

---

## L12 · Test a New Detector

- type: LAB
- slug: 12-test-a-new-detector
- minutes: 10
- xp: 30
- source pages: 6, 9–11
- practises: L10, L11
- goal: Check a full envelope detector design from start to finish.

### Brief
You get a new set of values. Answer the same six questions as in the worked example, then give your verdict on the design.

### Starter
(added example)
```text
Rs = 50 Ω        rf = 30 Ω        C = 0.005 µF = 5e-9 F
fc = 100 kHz     RL = 20 kΩ       W = 4 kHz
```

### Tasks
1. Find the charging time constant.
2. Find the carrier period.
3. Decide whether charging is fast enough.
4. Find the discharging time constant.
5. Find `1 / W`.
6. Check `1 / fc ≪ RL C ≪ 1 / W` and say which side has the smaller margin.
7. What happens if you change `RL` to 100 kΩ?

### Expected result
Charging is fast enough. The discharge time constant is in the right order. The smaller margin is on the message side. With 100 kΩ the design fails and you expect diagonal clipping.

### Hints
1. Follow L10 for tasks 1 to 3 and L11 for tasks 4 to 6.
2. For each margin, divide the larger time by the smaller one.

### Solution
```text
1) τcharge = (50 + 30)(5e-9) = 4e-7 s = 0.4 µs
2) Tc = 1 / 100000 = 10 µs
3) 0.4 µs ≪ 10 µs  → fast enough (25 times shorter)
4) τdischarge = (20000)(5e-9) = 1e-4 s = 100 µs
5) 1 / W = 1 / 4000 = 250 µs
6) 10 µs < 100 µs < 250 µs
   left margin:  100 / 10  = 10 times
   right margin: 250 / 100 = 2.5 times   ← smaller
7) τdischarge = (100000)(5e-9) = 500 µs, which is larger than 250 µs
   → expect diagonal clipping
```
The design with 20 kΩ keeps ripple low. Its weaker side is tracking: 2.5 times is not a strong separation, so with deep modulation the output may struggle to follow the falling envelope. `RL = 20 kΩ` is also much larger than `Rs + rf = 80 Ω`, so the charging approximation is valid.
