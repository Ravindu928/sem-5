---
module: Analogue and Digital Communications
module_slug: analogue-and-digital-communications
lesson: Lecture 4
lesson_slug: lecture-4
lesson_title: AM Limitations and DSB-SC Modulation
chapter_number: 4
source: class material/Analogue and Digital Communications/Lecture 4.pdf
source_pages: 12
sub_lesson_count: 12
created: 2026-12-19
---

# Ch4 · AM Limitations and DSB-SC Modulation

## Overview
This chapter finishes message recovery for AM, then shows why conventional AM wastes power and bandwidth. It introduces Double Sideband-Suppressed Carrier (DSB-SC) modulation and its coherent detector. After it, you can calculate AM efficiency and bandwidth, describe a DSB-SC wave and its spectrum, and work out what a coherent receiver puts out, even when its phase is wrong.

Course: EC5020 Analogue & Digital Communication. Lecturer: Miss Muhurdana Ravindran, Department of Electrical & Electronic Engineering.

Build notes for the web developer:
- Source page numbers are PDF page numbers. Page 1 is the title slide.
- The slides have no chapter title of their own. The title above was written from the slide headings.
- Render formulas as real math where possible. `f_c` means f with subscript c, `A_c` is the carrier amplitude, `A_c'` is the local carrier amplitude, `k_a` is k with subscript a, `μ` is the modulation index, `φ` is phase error and `η` is efficiency.
- `m(t)` is the message, `c(t)` is the carrier, `s(t)` is the transmitted signal and `W` is the message bandwidth.
- Text marked `(added example)` or `(added step)` is not on the slides. Keep the marker visible.
- The slides set no exercises. All lab tasks and solutions were written for this planner.

## Sub-lesson map

| #   | Title                        | Type   | Min | XP | Source pages | Slug |
|-----|------------------------------|--------|-----|----|--------------|------|
| L1  | Recover the AM Message       | LESSON | 6   | 15 | 2            | 01-recover-the-am-message |
| L2  | The Carrier Wastes Power     | LESSON | 7   | 18 | 3            | 02-the-carrier-wastes-power |
| L3  | AM Wastes Bandwidth          | LESSON | 5   | 12 | 4            | 03-am-wastes-bandwidth |
| L4  | Measure AM's Waste           | LAB    | 9   | 28 | 2–4          | 04-measure-ams-waste |
| L5  | Suppress the Carrier         | LESSON | 6   | 15 | 5            | 05-suppress-the-carrier |
| L6  | Phase Reversals              | LESSON | 8   | 20 | 6–7          | 06-phase-reversals |
| L7  | The DSB-SC Spectrum          | LESSON | 6   | 15 | 8            | 07-the-dsb-sc-spectrum |
| L8  | Analyse a DSB-SC Signal      | LAB    | 9   | 28 | 5–8          | 08-analyse-a-dsb-sc-signal |
| L9  | Coherent Detection           | LESSON | 6   | 15 | 9–10         | 09-coherent-detection |
| L10 | Filter Out the Message       | LESSON | 7   | 18 | 11           | 10-filter-out-the-message |
| L11 | Carrier Phase Error          | LESSON | 5   | 12 | 12           | 11-carrier-phase-error |
| L12 | Design a Coherent Receiver   | LAB    | 10  | 30 | 9–12         | 12-design-a-coherent-receiver |

---

## L1 · Recover the AM Message

- type: LESSON
- slug: 01-recover-the-am-message
- minutes: 6
- xp: 15
- source pages: 2
- goal: After this page you can name the three parts of a practical detector output and say how to remove the two you do not want.

### Intro
In AM, the message rides on the **envelope** of the carrier. The envelope is the outline that follows the carrier peaks. A detector follows that outline, but what comes out is not yet a clean message.

### Section: Three things come out
The output of a practical detector is approximately:

```text
v_o(t) ≈ A_c  +  A_c·k_a·m(t)  +  r(t)
```

- `A_c` is a **DC offset**, a constant level.
- `A_c·k_a·m(t)` is the **message component**. This is the part you want. `k_a` is the constant from the AM equation that sets how strongly the message changes the carrier amplitude.
- `r(t)` is **carrier ripple**, a small high-frequency wobble left over from the carrier.

### Section: Clean it up
1. A **low-pass filter** reduces the high-frequency ripple and passes the message.
2. A **DC-blocking coupling capacitor** removes the constant offset.

The signal that remains is proportional to the original message:

```text
v_recovered(t) ≈ A_c·k_a·m(t)
```

### Section: A worked case
Take `A_c = 1 V` and 50% sinusoidal modulation. The ideal envelope moves between `0.5 V` and `1.5 V`. Remove the `1 V` offset and the message moves between `-0.5 V` and `+0.5 V`.

### Visual (optional)
- steps: detector output → low-pass filter (removes ripple) → DC-blocking capacitor (removes offset) → recovered message
- two small plots side by side: a sine from 0.5 V to 1.5 V centred on a dashed 1 V line, then the same sine from -0.5 V to +0.5 V centred on 0 V
- caption: "Filter the ripple, then block the DC."

### Key terms
| Term | Meaning |
|------|---------|
| Envelope | The outline that follows the peaks of the carrier. |
| DC offset | A constant level added to a signal. |
| Carrier ripple | Small high-frequency variation left over from the carrier. |
| Low-pass filter | A filter that passes low frequencies and reduces high ones. |
| Coupling capacitor | A capacitor in the signal path that blocks DC. |

### Flash quiz
1. Which part of the detector output carries the information?
   - A) `A_c`
   - B) `r(t)`
   - C) `A_c·k_a·m(t)`
   - D) The sum of `A_c` and `r(t)`
   - answer: C
   - why: Only this term changes with the message `m(t)`.
2. What removes the constant offset `A_c`?
   - A) A DC-blocking coupling capacitor
   - B) A low-pass filter
   - C) A product modulator
   - D) A local oscillator
   - answer: A
   - why: A coupling capacitor blocks DC. A low-pass filter would let a constant level through.
3. What is the low-pass filter for?
   - A) To remove the message
   - B) To add a DC offset
   - C) To increase the carrier frequency
   - D) To reduce the high-frequency carrier ripple
   - answer: D
   - why: The ripple is high-frequency, so a low-pass filter reduces it while passing the message.
4. With `A_c = 1 V` and 50% sinusoidal modulation, what range does the recovered message cover after the offset is removed?
   - A) `0.5 V` to `1.5 V`
   - B) `-0.5 V` to `+0.5 V`
   - C) `-1 V` to `+1 V`
   - D) `0 V` to `1 V`
   - answer: B
   - why: The envelope is `0.5 V` to `1.5 V`. Subtracting `1 V` gives `-0.5 V` to `+0.5 V`.

---

## L2 · The Carrier Wastes Power

- type: LESSON
- slug: 02-the-carrier-wastes-power
- minutes: 7
- xp: 18
- source pages: 3
- goal: After this page you can calculate the total power and efficiency of single-tone AM.

### Intro
Conventional AM is easy to detect, but it has a price. Its first limitation is that it uses power badly.

### Section: What is inside an AM signal
An AM signal contains a **carrier** and two **sidebands**. The sidebands are the new frequencies created on each side of the carrier.

```text
s_AM(t) = A_c·cos(2π f_c t)   +   A_c·k_a·m(t)·cos(2π f_c t)
          └── carrier ──┘         └── sideband-producing term ──┘
```

- The carrier itself does not change with the message.
- The message information is carried by the sidebands.
- So sending the carrier uses power without adding any message information.

### Section: Total power
For **single-tone** AM (the message is one sinusoid) with modulation index `μ`:

```text
P_total = P_c · (1 + μ²/2)
```

`P_c` is the carrier power. The rest, `P_c·μ²/2`, is in the sidebands.

### Section: Efficiency
**Efficiency** `η` is the share of the transmitted power that is in the sidebands.

```text
η = total sideband power / total transmitted power = μ² / (2 + μ²)
```

The best case in this lecture is 100% modulation (`μ = 1`):

```text
η_max = 1/3 = 33.3%
```

So even then, two-thirds of the transmitted power stays in the carrier.

At 50% modulation (`μ = 0.5`), `η = 0.25 / 2.25 = 11.1%`. (added example)

### Visual (optional)
- a horizontal power bar at μ = 1: two-thirds labelled "carrier: no information", one-third labelled "sidebands: message" (highlight)
- caption: "Even at 100% modulation, only one-third of the power carries the message."

### Key terms
| Term | Meaning |
|------|---------|
| Carrier | The high-frequency sinusoid that is modulated. |
| Sideband | A band of frequencies next to the carrier that holds the message. |
| Modulation index `μ` | A number for how deep the modulation is. 100% modulation is `μ = 1`. |
| Efficiency `η` | Sideband power divided by total transmitted power. |

### Flash quiz
1. Where is the message information in a conventional AM signal?
   - A) In the carrier only
   - B) In the sidebands
   - C) Shared equally by the carrier and the DC offset
   - D) In the carrier ripple
   - answer: B
   - why: The carrier does not change with the message. The sidebands carry the information.
2. What is the total power of single-tone AM?
   - A) `P_c·(1 + μ²/2)`
   - B) `P_c·(1 + μ/2)`
   - C) `P_c·μ²/2`
   - D) `P_c·(2 + μ²)`
   - answer: A
   - why: It is the carrier power `P_c` plus the sideband power `P_c·μ²/2`.
3. What is the efficiency at 100% modulation?
   - A) 100%
   - B) 66.7%
   - C) 50%
   - D) 33.3%
   - answer: D
   - why: `η = 1/(2 + 1) = 1/3`.
4. Why is sending the carrier wasteful?
   - A) It doubles the bandwidth
   - B) It reverses the phase of the message
   - C) It uses power but adds no message information
   - D) It removes one sideband
   - answer: C
   - why: The carrier does not vary with the message, yet it takes most of the power.

---

## L3 · AM Wastes Bandwidth

- type: LESSON
- slug: 03-am-wastes-bandwidth
- minutes: 5
- xp: 12
- source pages: 4
- goal: After this page you can find the bandwidth of an AM signal and say why half of it is repeated information.

### Intro
The second limitation of conventional AM is that it takes twice as much spectrum as the message needs.

### Section: Two sidebands
**Bandwidth** is the width of the range of frequencies a signal uses. For a message with bandwidth `W`:

- The **lower sideband** goes from `f_c - W` to `f_c`.
- The **upper sideband** goes from `f_c` to `f_c + W`.

Both sidebands hold the same message information. Only the order of the frequencies is different.

### Section: Total bandwidth
```text
B_AM = (f_c + W) - (f_c - W) = 2W
```

Only one sideband is needed to convey the message.

For example, a message bandwidth of `5 kHz` needs `10 kHz` with conventional AM.

### Visual (optional)
- spectrum sketch on a frequency axis: a tall spike at `f_c` labelled "carrier", a shaded block from `f_c - W` to `f_c` labelled "LSB", a mirror-image block from `f_c` to `f_c + W` labelled "USB", a bracket under both labelled `2W`
- caption: "Two sidebands, one message."

### Key terms
| Term | Meaning |
|------|---------|
| Bandwidth | The width of the frequency range a signal uses. |
| Lower sideband (LSB) | The band from `f_c - W` to `f_c`. |
| Upper sideband (USB) | The band from `f_c` to `f_c + W`. |

### Flash quiz
1. What is the bandwidth of conventional AM for a message of bandwidth `W`?
   - A) `W`
   - B) `f_c + W`
   - C) `2 f_c`
   - D) `2W`
   - answer: D
   - why: `(f_c + W) - (f_c - W) = 2W`.
2. Which range is the upper sideband?
   - A) `f_c - W` to `f_c`
   - B) `f_c` to `f_c + W`
   - C) `0` to `W`
   - D) `f_c` to `2 f_c`
   - answer: B
   - why: The upper sideband sits just above the carrier frequency.
3. How do the two sidebands compare?
   - A) They hold the same information in a different frequency order
   - B) Each holds half of the message
   - C) One holds the message and the other holds the carrier
   - D) The lower one holds noise only
   - answer: A
   - why: Both contain the same message information, so only one is needed.
4. A message has a bandwidth of `5 kHz`. How much bandwidth does conventional AM need?
   - A) `5 kHz`
   - B) `2.5 kHz`
   - C) `10 kHz`
   - D) `25 kHz`
   - answer: C
   - why: `2W = 2 × 5 kHz = 10 kHz`.

---

## L4 · Measure AM's Waste

- type: LAB
- slug: 04-measure-ams-waste
- minutes: 9
- xp: 28
- source pages: 2–4
- practises: L1, L2, L3
- goal: Work out the recovered message, power, efficiency and bandwidth of one AM transmitter.

### Brief
You are given one AM transmitter. Find what its receiver recovers, and how much power and bandwidth it wastes. (added example)

### Starter
```text
Modulation:        single tone
Carrier amplitude: A_c = 2 V
Modulation index:  μ = 0.8   (so k_a·m(t) swings between -0.8 and +0.8)
Carrier power:     P_c = 100 W
Message bandwidth: W = 15 kHz
Carrier frequency: f_c = 1000 kHz
```

### Tasks
1. Find the range of the ideal envelope, then the range of the message after the DC offset is removed.
2. Find the total transmitted power and the total sideband power.
3. Find the efficiency `η`.
4. Write the frequency range of each sideband.
5. Find the AM bandwidth.

### Expected result
Envelope `0.4 V` to `3.6 V`. Recovered message `-1.6 V` to `+1.6 V`. Total power `132 W`, sideband power `32 W`, `η ≈ 24.2%`. Sidebands `985–1000 kHz` and `1000–1015 kHz`. Bandwidth `30 kHz`.

### Hints
1. The envelope is `A_c·(1 + k_a·m(t))`. The DC offset is `A_c`.
2. Use `P_total = P_c·(1 + μ²/2)`, then `η = μ²/(2 + μ²)`.

### Solution
```text
1. Envelope:  2 × (1 - 0.8) = 0.4 V   to   2 × (1 + 0.8) = 3.6 V
   Remove the 2 V offset:  -1.6 V to +1.6 V

2. P_total = 100 × (1 + 0.64/2) = 132 W
   Sideband power = 132 - 100 = 32 W

3. η = 0.64 / (2 + 0.64) = 0.242 = 24.2%     (check: 32 / 132 = 0.242)

4. LSB: 1000 - 15 = 985 kHz  to 1000 kHz
   USB: 1000 kHz  to 1000 + 15 = 1015 kHz

5. B_AM = 2W = 30 kHz
```
About three-quarters of the power goes into a carrier that says nothing, and half of the `30 kHz` repeats information.

---

## L5 · Suppress the Carrier

- type: LESSON
- slug: 05-suppress-the-carrier
- minutes: 6
- xp: 15
- source pages: 5
- goal: After this page you can write the DSB-SC signal and say what it saves and what it does not.

### Intro
The carrier wastes power, so why send it? **Double Sideband-Suppressed Carrier** (**DSB-SC**) modulation sends both sidebands and suppresses the separate carrier component.

### Section: Multiply message and carrier
You generate DSB-SC by multiplying the message by the carrier:

```text
s(t) = m(t)·c(t)
c(t) = A_c·cos(2π f_c t)

s(t) = A_c·m(t)·cos(2π f_c t)
```

The device that does this multiplication is called a **product modulator**.

### Section: Used, but not sent
- The carrier is used during modulation.
- Ideally, no separate carrier tone is transmitted for a **zero-mean** message (a message whose average value is zero).

### Section: What you gain
Suppressing the carrier saves the carrier power. The bandwidth stays `2W`.

### Visual (optional)
- block diagram: `m(t)` → [Product modulator] → `s(t) = A_c m(t) cos(2π f_c t)`, with `c(t) = A_c cos(2π f_c t)` entering the block from below
- table: columns (blank) | Conventional AM | DSB-SC, rows "Separate carrier sent: Yes | No", "Sidebands sent: 2 | 2", "Bandwidth: 2W | 2W"

### Key terms
| Term | Meaning |
|------|---------|
| DSB-SC | Double Sideband-Suppressed Carrier: both sidebands, no separate carrier. |
| Product modulator | A device that multiplies the message by the carrier. |
| Zero-mean message | A message whose average value is zero. |

### Flash quiz
1. How is a DSB-SC signal generated?
   - A) By adding the carrier to the message
   - B) By multiplying the message and the carrier
   - C) By passing the message through a low-pass filter
   - D) By blocking the DC offset of the carrier
   - answer: B
   - why: `s(t) = m(t)·c(t)`, done by a product modulator.
2. Which expression is the DSB-SC signal?
   - A) `A_c·m(t)·cos(2π f_c t)`
   - B) `A_c·cos(2π f_c t) + m(t)`
   - C) `A_c·[1 + k_a·m(t)]·cos(2π f_c t)`
   - D) `A_c·|m(t)|`
   - answer: A
   - why: There is no separate carrier term. C is conventional AM.
3. What does DSB-SC save compared with conventional AM?
   - A) Half of the bandwidth
   - B) One sideband
   - C) The carrier power
   - D) The need for a carrier at the receiver
   - answer: C
   - why: The separate carrier is suppressed. Both sidebands are still sent.
4. What is the bandwidth of DSB-SC?
   - A) `W/2`
   - B) `W`
   - C) `4W`
   - D) `2W`
   - answer: D
   - why: Both sidebands are sent, so the bandwidth is the same as conventional AM.

---

## L6 · Phase Reversals

- type: LESSON
- slug: 06-phase-reversals
- minutes: 8
- xp: 20
- source pages: 6–7
- goal: After this page you can sketch how a DSB-SC wave behaves when the message changes sign, and say why an envelope detector fails.

### Intro
The message can be positive or negative. In DSB-SC, its sign changes the **phase** of the carrier in the output.

### Section: Sign of the message
| Message value | DSB-SC behaviour |
|---------------|------------------|
| `m(t) > 0` | Same phase as the reference carrier |
| `m(t) = 0` | Instantaneous signal amplitude becomes zero |
| `m(t) < 0` | Carrier oscillations are inverted |

### Section: The 180° flip
When the message changes sign, the carrier phase reverses by 180°, because:

```text
-cos(θ) = cos(θ + π)
```

These **phase reversals** happen when the message crosses zero and changes sign.

### Section: What the envelope shows
The amplitude envelope is:

```text
E(t) = A_c·|m(t)|
```

The bars mean "size only, ignore the sign". For a **bipolar** message (one with both positive and negative values), the envelope loses the difference between the two.

### Section: Why an envelope detector fails
A simple envelope detector cannot correctly recover a general DSB-SC message. You need **coherent detection**, which you meet in L9.

### Visual (optional)
- plot titled "DSB-SC: message sign produces 180° phase reversals": x axis Time 0 to 2 (arbitrary units), y axis Amplitude -1.5 to 1.5. Solid curve `cos(2πt)·cos(2π·28t)` (the carrier frequency of 28 is approximate, chosen to match the slide figure). Dashed curves `+|cos(2πt)|` and `-|cos(2πt)|`. Dotted vertical lines at t = 0.25, 0.75, 1.25, 1.75.
- table: the sign table above
- caption: "The wave pinches to zero and flips phase each time the message changes sign."

### Key terms
| Term | Meaning |
|------|---------|
| Phase reversal | A sudden 180° change in the phase of the carrier. |
| Bipolar message | A message that takes both positive and negative values. |
| Envelope detector | A circuit that follows the outline of the carrier peaks. |

### Flash quiz
1. What does the DSB-SC wave do when `m(t) < 0`?
   - A) It stays at zero
   - B) Its carrier oscillations are inverted
   - C) Its carrier frequency doubles
   - D) It keeps the same phase as the reference carrier
   - answer: B
   - why: A negative message flips the sign of the carrier, which is a 180° phase change.
2. When do phase reversals happen?
   - A) When the message is at its peak
   - B) Once in every carrier cycle
   - C) When the message crosses zero and changes sign
   - D) Only when the receiver has a phase error
   - answer: C
   - why: The sign of the message decides the phase, so it flips at a sign change.
3. What is the envelope of a DSB-SC signal?
   - A) `A_c·|m(t)|`
   - B) `A_c·m(t)`
   - C) `A_c·[1 + k_a·m(t)]`
   - D) `A_c`
   - answer: A
   - why: The envelope gives only the size of the message, not its sign.
4. Why can a simple envelope detector not recover a general DSB-SC message?
   - A) The bandwidth is too wide
   - B) The carrier power is too high
   - C) The signal has only one sideband
   - D) The envelope loses the sign of the message
   - answer: D
   - why: Positive and negative message values give the same envelope.

---

## L7 · The DSB-SC Spectrum

- type: LESSON
- slug: 07-the-dsb-sc-spectrum
- minutes: 6
- xp: 15
- source pages: 8
- goal: After this page you can mark the sidebands of a DSB-SC signal and find its bandwidth.

### Intro
A **spectrum** shows which frequencies a signal contains. DSB-SC moves the message spectrum up to sit around the carrier frequency.

### Section: Shifting the message
Assume the message spectrum is limited to:

```text
-W ≤ f ≤ W
```

The positive-frequency copy in the DSB-SC signal fills:

```text
f_c - W ≤ f ≤ f_c + W
```

| Part of the spectrum | Frequency range |
|----------------------|-----------------|
| Lower sideband | `f_c - W` to `f_c` |
| Upper sideband | `f_c` to `f_c + W` |

The negative-frequency copy is the matching mirror representation of the real signal.

Note: the PDF table prints `Fc – W`. It means `f_c - W`.

### Section: Bandwidth
```text
B_DSB-SC = (f_c + W) - (f_c - W) = 2W
```

DSB-SC uses power better, but it does not reduce the bandwidth compared with conventional AM.

### Visual (optional)
- two spectra stacked. Top: message `M(f)`, one block centred on 0 from `-W` to `W`. Bottom: two copies centred on `-f_c` and `+f_c`, each split into LSB and USB halves, with no spike at `±f_c`. On the negative side the LSB is the half nearer zero. Bracket `2W` under the positive copy.
- caption: "Same width as AM, but no carrier spike."

### Key terms
| Term | Meaning |
|------|---------|
| Spectrum | A picture of the frequencies a signal contains. |
| Negative-frequency copy | The mirror image on the negative side of the frequency axis. |

### Flash quiz
1. Which range holds the positive-frequency copy of the DSB-SC spectrum?
   - A) `0` to `W`
   - B) `f_c` to `f_c + 2W`
   - C) `f_c - W` to `f_c + W`
   - D) `2 f_c - W` to `2 f_c + W`
   - answer: C
   - why: The message spectrum from `-W` to `W` is shifted to sit around `f_c`.
2. Which range is the lower sideband?
   - A) `f_c - W` to `f_c`
   - B) `f_c` to `f_c + W`
   - C) `-W` to `0`
   - D) `0` to `f_c - W`
   - answer: A
   - why: The lower sideband is just below the carrier frequency.
3. How does the DSB-SC bandwidth compare with conventional AM?
   - A) It is half as wide
   - B) It is the same
   - C) It is twice as wide
   - D) It is `W` narrower
   - answer: B
   - why: Both send two sidebands, so both need `2W`.
4. What is the negative-frequency copy?
   - A) A third sideband that uses extra bandwidth
   - B) The suppressed carrier
   - C) A sign of carrier phase error
   - D) The mirror representation of the real signal
   - answer: D
   - why: A real signal has a matching mirror image at negative frequencies.

---

## L8 · Analyse a DSB-SC Signal

- type: LAB
- slug: 08-analyse-a-dsb-sc-signal
- minutes: 9
- xp: 28
- source pages: 5–8
- practises: L5, L6, L7
- goal: Write a DSB-SC signal, find its phase reversals, envelope and bandwidth.

### Brief
A single-tone message goes into a product modulator. Describe what comes out, in time and in frequency. (added example)

### Starter
```text
m(t) = 2·cos(2π·500·t)          message, W = 500 Hz
c(t) = 5·cos(2π·10000·t)        carrier, A_c = 5, f_c = 10 kHz
```

### Tasks
1. Write `s(t)`.
2. Write the envelope `E(t)` and give its largest value.
3. Find the first two times after `t = 0` when a phase reversal happens.
4. At `t = 1 ms`, is the carrier in phase with the reference or inverted?
5. Give both sideband ranges and the bandwidth.

### Expected result
`s(t) = 10·cos(2π·500t)·cos(2π·10000t)`, `E(t) = 10·|cos(2π·500t)|` with peak `10`, reversals at `0.5 ms` and `1.5 ms`, inverted at `1 ms`, sidebands `9.5–10 kHz` and `10–10.5 kHz`, bandwidth `1 kHz`.

### Hints
1. Use `s(t) = m(t)·c(t)` and `E(t) = A_c·|m(t)|`.
2. A reversal happens where `m(t)` crosses zero. A cosine is zero when its angle is `π/2`, `3π/2`, and so on.

### Solution
```text
1. s(t) = m(t)·c(t) = 10·cos(2π·500t)·cos(2π·10000t)

2. E(t) = A_c·|m(t)| = 10·|cos(2π·500t)|,  largest value 10

3. 2π·500·t = π/2    →  t = 0.5 ms
   2π·500·t = 3π/2   →  t = 1.5 ms

4. m(1 ms) = 2·cos(π) = -2 < 0  →  inverted

5. LSB: 9.5 kHz to 10 kHz
   USB: 10 kHz to 10.5 kHz
   B = 2W = 1 kHz
```
The envelope is positive at `1 ms` even though the message is negative. Only the inverted carrier phase shows the sign.

---

## L9 · Coherent Detection

- type: LESSON
- slug: 09-coherent-detection
- minutes: 6
- xp: 15
- source pages: 9–10
- goal: After this page you can draw a coherent detector and name what each block does.

### Intro
The envelope of a DSB-SC signal does not keep the sign of the message. To get it back you need **coherent detection**, also called **synchronous detection**.

### Section: A carrier at the receiver
The received signal is:

```text
s(t) = A_c·m(t)·cos(2π f_c t)
```

The receiver makes its own **local carrier** with a **local oscillator**:

```text
c_LO(t) = A_c'·cos(2π f_c t + φ)
```

`A_c'` is its amplitude. `φ` is its **phase error**, the amount it is out of step with the carrier used at the transmitter.

### Section: Two steps
1. Multiply the received signal by the local carrier.
2. Pass the product through a low-pass filter.

To recover the message accurately, the local carrier must match the carrier **frequency** and **phase**.

### Visual (optional)
- block diagram: "Modulated wave s(t)" → [Product modulator] → `v(t)` → [Low-pass filter] → "Demodulated signal v_o(t)". Below the product modulator, [Local oscillator] feeds it with `A_c' cos(2π f_c t + φ)`.
- caption: "Multiply, then filter."

### Key terms
| Term | Meaning |
|------|---------|
| Coherent (synchronous) detection | Demodulation using a local carrier matched to the transmitter carrier. |
| Local oscillator | The circuit in the receiver that generates the local carrier. |
| Phase error `φ` | The phase difference of the local carrier from the transmitter carrier. |

### Flash quiz
1. What is another name for coherent detection?
   - A) Envelope detection
   - B) Synchronous detection
   - C) Product suppression
   - D) DC blocking
   - answer: B
   - why: The receiver carrier must be in step, or synchronised, with the transmitter carrier.
2. What is the first step of coherent detection?
   - A) Multiply the received signal by the local carrier
   - B) Low-pass filter the received signal
   - C) Take the envelope of the received signal
   - D) Add the local carrier to the received signal
   - answer: A
   - why: Multiplication comes first, and the low-pass filter follows.
3. What must the local carrier match for accurate recovery?
   - A) Only the amplitude of the message
   - B) The message bandwidth
   - C) The carrier frequency and phase
   - D) The DC offset
   - answer: C
   - why: Accurate recovery needs both the carrier frequency and the phase to match.
4. Which block follows the product modulator?
   - A) Local oscillator
   - B) Envelope detector
   - C) High-pass filter
   - D) Low-pass filter
   - answer: D
   - why: The product `v(t)` goes through a low-pass filter to give `v_o(t)`.

---

## L10 · Filter Out the Message

- type: LESSON
- slug: 10-filter-out-the-message
- minutes: 7
- xp: 18
- source pages: 11
- goal: After this page you can choose a filter cutoff and write the output of a coherent detector.

### Intro
The multiplier output contains two things: the message you want, and a copy of it around twice the carrier frequency. The low-pass filter keeps the first and rejects the second.

### Section: Inside the product
This step is not written on the slides. It uses the identity `cos A·cos B = ½[cos(A - B) + cos(A + B)]`. (added step)

```text
v(t) = s(t)·c_LO(t)
     = A_c·A_c'·m(t)·cos(2π f_c t)·cos(2π f_c t + φ)
     = (A_c·A_c'/2)·cos φ·m(t)              ← slow: the message
     + (A_c·A_c'/2)·m(t)·cos(4π f_c t + φ)  ← fast: around 2 f_c
```

### Section: Choose the cutoff
The filter must pass the message bandwidth and reject the part around `2 f_c`. For an ideal filter, a suitable **cutoff frequency** satisfies:

```text
W < f_LPF < 2 f_c - W
```

This separation is possible when `f_c > W`.

### Section: The output
After filtering:

```text
v_o(t) = (A_c·A_c'/2)·cos φ·m(t)
```

With perfect synchronization (`φ = 0`):

```text
v_o(t) = (A_c·A_c'/2)·m(t)
```

The recovered signal has the same shape as the original message, scaled by a constant.

### Visual (optional)
- spectrum of `v(t)`: a block from `-W` to `W` labelled "message" and two smaller blocks around `±2 f_c` from `2 f_c - W` to `2 f_c + W`. A dashed ideal low-pass rectangle whose edges `±f_LPF` sit in the gap.
- caption: "Put the cutoff in the gap between W and 2f_c - W."

### Key terms
| Term | Meaning |
|------|---------|
| Cutoff frequency `f_LPF` | The frequency where an ideal low-pass filter stops passing signals. |
| Perfect synchronization | The local carrier has the right frequency and no phase error. |

### Flash quiz
1. Which component must the low-pass filter reject?
   - A) The message from `0` to `W`
   - B) The part around `2 f_c`
   - C) Everything below `W`
   - D) The factor `cos φ`
   - answer: B
   - why: The multiplication makes a high-frequency part around `2 f_c`, which is not wanted.
2. Which cutoff condition is correct for an ideal filter?
   - A) `f_LPF < W`
   - B) `f_LPF > 2 f_c + W`
   - C) `f_c < f_LPF < W`
   - D) `W < f_LPF < 2 f_c - W`
   - answer: D
   - why: The cutoff is above the message band and below the lowest high-frequency part.
3. When can the two parts be separated?
   - A) When `f_c > W`
   - B) When `f_c < W`
   - C) When `φ = 90°`
   - D) When `A_c = A_c'`
   - answer: A
   - why: With `f_c > W`, there is a gap between `W` and `2 f_c - W`.
4. What is the output when `φ = 0`?
   - A) `A_c·A_c'·m(t)`
   - B) `A_c·|m(t)|`
   - C) `(A_c·A_c'/2)·m(t)`
   - D) Zero
   - answer: C
   - why: `cos 0 = 1`, leaving the message scaled by `A_c·A_c'/2`.

---

## L11 · Carrier Phase Error

- type: LESSON
- slug: 11-carrier-phase-error
- minutes: 5
- xp: 12
- source pages: 12
- goal: After this page you can predict the detector output for any carrier phase error.

### Intro
What if the local carrier is out of step? The recovered message is multiplied by `cos φ`.

### Section: One factor decides
```text
v_o(t) = K·cos φ·m(t),     K = A_c·A_c'/2
```

### Section: Common phase errors
| Phase error `φ` | `cos φ` | Recovered output |
|-----------------|---------|------------------|
| 0° | 1 | Full reference amplitude |
| 30° | 0.866 | Reduced amplitude |
| 60° | 0.5 | Half amplitude |
| 90° | 0 | Zero output |
| 180° | -1 | Inverted message |

So at `90°` you get nothing at all, even though the signal is arriving. At `180°` you get the message upside down.

### Visual (optional)
- the table above, with the 90° row highlighted
- optional interaction: a slider for `φ` from 0° to 180° that scales a plotted sine by `cos φ`
- caption: "The output follows cos φ."

### Key terms
| Term | Meaning |
|------|---------|
| Reference amplitude | The output amplitude `K` times the message, obtained with no phase error. |
| Inverted message | The message with its sign flipped. |

### Flash quiz
1. What multiplies the recovered message when there is a phase error `φ`?
   - A) `sin φ`
   - B) `cos φ`
   - C) `φ/2`
   - D) `cos 2φ`
   - answer: B
   - why: The filtered output is `K·cos φ·m(t)`.
2. What is the output when `φ = 90°`?
   - A) Zero
   - B) Half amplitude
   - C) Inverted message
   - D) Full amplitude
   - answer: A
   - why: `cos 90° = 0`.
3. A phase error gives half of the reference amplitude. Which value in the table is it?
   - A) 30°
   - B) 45°
   - C) 60°
   - D) 90°
   - answer: C
   - why: `cos 60° = 0.5`.
4. What happens at `φ = 180°`?
   - A) The output is zero
   - B) The output doubles
   - C) Only the carrier comes out
   - D) The message comes out inverted
   - answer: D
   - why: `cos 180° = -1`, so the sign of the message flips.

---

## L12 · Design a Coherent Receiver

- type: LAB
- slug: 12-design-a-coherent-receiver
- minutes: 10
- xp: 30
- source pages: 9–12
- practises: L9, L10, L11
- goal: Choose the filter cutoff for a coherent receiver and predict its output for several phase errors.

### Brief
You are building the receiver for a DSB-SC link. Pick a safe filter cutoff, then check how phase errors change the output. (added example)

### Starter
```text
m(t) = 3·cos(2π·1000·t)
W    = 5 kHz            message bandwidth allowed by the system
f_c  = 100 kHz
A_c  = 2
A_c' = 2
```

### Tasks
1. Write the received signal `s(t)` and the local carrier `c_LO(t)`.
2. Find the frequency range of the unwanted part of the multiplier output.
3. Give the allowed range for the ideal filter cutoff `f_LPF`.
4. Find `K`.
5. Write `v_o(t)` for `φ` = 0°, 60°, 90° and 180°.

### Expected result
Unwanted part `195–205 kHz`. Cutoff between `5 kHz` and `195 kHz`. `K = 2`. Outputs `6cos`, `3cos`, `0` and `-6cos` (all at `1 kHz`).

### Hints
1. The unwanted part sits from `2 f_c - W` to `2 f_c + W`.
2. `K = A_c·A_c'/2`, and `v_o(t) = K·cos φ·m(t)`.

### Solution
```text
1. s(t)    = 2·m(t)·cos(2π·100000t) = 6·cos(2π·1000t)·cos(2π·100000t)
   c_LO(t) = 2·cos(2π·100000t + φ)

2. 2·100 - 5 = 195 kHz  to  2·100 + 5 = 205 kHz

3. W < f_LPF < 2f_c - W   →   5 kHz < f_LPF < 195 kHz

4. K = 2·2/2 = 2

5. φ = 0°:    v_o(t) =  6·cos(2π·1000t)
   φ = 60°:   v_o(t) =  3·cos(2π·1000t)
   φ = 90°:   v_o(t) =  0
   φ = 180°:  v_o(t) = -6·cos(2π·1000t)
```
The condition `f_c > W` holds easily, so there is a wide gap for the filter. The phase of the local carrier matters far more: an error can shrink, remove or invert the message.
