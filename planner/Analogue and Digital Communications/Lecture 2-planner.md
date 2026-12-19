---
module: Analogue and Digital Communications
module_slug: analogue-and-digital-communications
lesson: Lecture 2
lesson_slug: lecture-2
lesson_title: Amplitude Modulation
chapter_number: 2
source: class material/Analogue and Digital Communications/Lecture 2.pdf
source_pages: 19
sub_lesson_count: 15
created: 2026-12-19
---

# Ch2 · Amplitude Modulation

## Overview
This chapter explains how a message rides on a carrier wave, and focuses on amplitude modulation (AM). After it you can write the AM equation, judge whether a wave is overmodulated, find its frequencies and bandwidth, and work out how its power is shared.

## Sub-lesson map

| #   | Title                        | Type   | Min | XP | Source pages | Slug |
|-----|------------------------------|--------|-----|----|--------------|------|
| L1  | What Is Modulation           | LESSON | 5   | 10 | 2–3          | 01-what-is-modulation |
| L2  | Carrier and Message          | LESSON | 4   | 10 | 4            | 02-carrier-and-message |
| L3  | The AM Equation              | LESSON | 7   | 15 | 5–6          | 03-the-am-equation |
| L4  | Build an AM Wave             | LAB    | 8   | 25 | 4–6          | 04-build-an-am-wave |
| L5  | Follow the Envelope          | LESSON | 7   | 15 | 7–8, 10      | 05-follow-the-envelope |
| L6  | Overmodulation               | LESSON | 7   | 15 | 8–9          | 06-overmodulation |
| L7  | Spot Overmodulation          | LAB    | 8   | 25 | 7–9          | 07-spot-overmodulation |
| L8  | Sidebands and Bandwidth      | LESSON | 8   | 20 | 11–12        | 08-sidebands-and-bandwidth |
| L9  | Single-Tone Modulation       | LESSON | 7   | 15 | 13–14        | 09-single-tone-modulation |
| L10 | Measure the Modulation Index | LESSON | 6   | 15 | 15–16        | 10-measure-the-modulation-index |
| L11 | Three Frequencies            | LESSON | 6   | 15 | 17           | 11-three-frequencies |
| L12 | Read a Tone Signal           | LAB    | 10  | 30 | 13–17        | 12-read-a-tone-signal |
| L13 | Power in AM                  | LESSON | 7   | 15 | 18           | 13-power-in-am |
| L14 | Depth and Power              | LESSON | 5   | 15 | 19           | 14-depth-and-power |
| L15 | Split the Power              | LAB    | 9   | 30 | 18–19        | 15-split-the-power |

---

## L1 · What Is Modulation

- type: LESSON
- slug: 01-what-is-modulation
- minutes: 5
- xp: 10
- source pages: 2–3
- goal: After this page you can define modulation and name the two kinds of continuous-wave modulation.

### Intro
You want to send a message from a transmitter to a receiver. The message has to travel through a `communication channel`. Modulation is what lets it make that trip.

### Section: The idea
`Modulation` is the process of varying a characteristic of a `carrier wave` according to an `information-bearing signal`.

- The `carrier` is commonly a sinusoidal wave.
- The `information-bearing signal` contains the message you want to send.
- Modulation lets the message travel through a communication channel, from the transmitter to the receiver.

### Section: Continuous-wave modulation
When an analogue message varies a sinusoidal carrier, the process is called `continuous-wave modulation`.

It has two main categories. They differ in which part of the carrier the message changes.

| Modulation type | Carrier characteristic varied |
|-----------------|-------------------------------|
| Amplitude modulation | Amplitude |
| Angle modulation | Phase or frequency |

The rest of this chapter is about amplitude modulation.

### Visual (optional)
- steps: Message → Modulator (with Carrier feeding in from below) → Channel → Receiver
- caption: "The message changes the carrier. The carrier travels through the channel."

### Key terms
| Term | Meaning |
|------|---------|
| Modulation | Varying a characteristic of a carrier according to an information-bearing signal |
| Carrier | The wave that gets changed, commonly a sinusoid |
| Information-bearing signal | The signal that contains the message |
| Continuous-wave modulation | An analogue message varying a sinusoidal carrier |

### Flash quiz
1. What is modulation?
   - A) Removing noise from a message at the receiver
   - B) Varying a characteristic of a carrier wave according to an information-bearing signal
   - C) Turning a sinusoidal wave into a digital code
   - D) Increasing the power of the message without using a carrier
   - answer: B
   - why: Modulation changes some property of the carrier so that it follows the message.
2. What shape is the carrier commonly?
   - A) A sinusoidal wave
   - B) A single pulse
   - C) A constant voltage
   - D) Random noise
   - answer: A
   - why: The carrier is commonly a sinusoidal wave.
3. In angle modulation, what does the message vary?
   - A) Only the amplitude
   - B) The channel
   - C) The phase or the frequency
   - D) The resistance of the receiver
   - answer: C
   - why: Angle modulation varies the phase or frequency of the carrier.
4. An analogue message varies the amplitude of a sinusoidal carrier. What is this?
   - A) Angle modulation, which is not continuous-wave
   - B) Digital modulation
   - C) Frequency modulation
   - D) Amplitude modulation, a kind of continuous-wave modulation
   - answer: D
   - why: An analogue message on a sinusoidal carrier is continuous-wave modulation, and changing the amplitude makes it AM.

---

## L2 · Carrier and Message

- type: LESSON
- slug: 02-carrier-and-message
- minutes: 4
- xp: 10
- source pages: 4
- goal: After this page you can write the carrier equation and name each symbol in it.

### Intro
AM starts with two signals. One is the carrier. The other is the message. You need a clear name for each part before you combine them.

### Section: The carrier wave
A sinusoidal carrier wave is written like this.

```text
c(t) = Ac cos(2πfc t)
```

- `Ac` is the carrier amplitude.
- `fc` is the carrier frequency.

For simplicity, the initial phase of the carrier is assumed to be zero.

### Section: The message signal
`m(t)` is the `message signal`. It contains the information you want to transmit.
### Visual (optional)
- token-breakdown: `c(t)` = carrier signal | `Ac` = carrier amplitude (highlight) | `cos` = sinusoidal shape | `fc` = carrier frequency (highlight) | `t` = time

### Key terms
| Term | Meaning |
|------|---------|
| c(t) | The carrier wave |
| Ac | Carrier amplitude |
| fc | Carrier frequency |
| m(t) | Message signal |

### Flash quiz
1. In `c(t) = Ac cos(2πfc t)`, what is `Ac`?
   - A) The message signal
   - B) The carrier frequency
   - C) The carrier amplitude
   - D) The initial phase
   - answer: C
   - why: `Ac` sets the peak size of the carrier.
2. Which symbol stands for the signal that holds the information?
   - A) `m(t)`
   - B) `c(t)`
   - C) `fc`
   - D) `Ac`
   - answer: A
   - why: `m(t)` is the message signal.
3. What is assumed about the initial phase of the carrier here?
   - A) It is 180°
   - B) It is zero
   - C) It equals the message
   - D) It changes with time
   - answer: B
   - why: The phase is set to zero to keep the equation simple.
4. A carrier is `c(t) = 5 cos(2π·2000t)` (added example). What is `fc`?
   - A) 5 Hz
   - B) 4000 Hz
   - C) 2π Hz
   - D) 2000 Hz
   - answer: D
   - why: Compare with `Ac cos(2πfc t)`: the number after `2π` that multiplies `t` is `fc`.

---

## L3 · The AM Equation

- type: LESSON
- slug: 03-the-am-equation
- minutes: 7
- xp: 15
- source pages: 5–6
- goal: After this page you can write the AM wave equation and explain what amplitude sensitivity does.

### Intro
Now you combine the message and the carrier. In AM, the message controls only one thing: the size of the carrier.

### Section: The principle
`Amplitude modulation` (`AM`) is the process of varying the amplitude of the carrier linearly with the message signal, around a mean value.

The AM wave is written like this.

```text
s(t) = Ac[1 + ka m(t)] cos(2πfc t)
```

- The carrier amplitude changes according to `m(t)`.
- The carrier frequency stays the same.
- The carrier phase stays the same.

### Section: Amplitude sensitivity
`ka` is the `amplitude sensitivity` of the modulator. It decides how strongly the message changes the carrier amplitude.

A larger `ka` gives bigger amplitude changes for the same message.

When `Ac` and `m(t)` are measured in volts, `ka` has the unit `V⁻¹` (per volt). That makes `ka m(t)` a plain number with no unit.

### Section: When the message is off
Switch the message off, so `m(t) = 0`. The bracket becomes 1. Only the carrier is left.

```text
c(t) = Ac cos(2πfc t)
```

### Visual (optional)
- token-breakdown: `Ac` = carrier amplitude | `[1 + ka m(t)]` = amplitude factor that follows the message (highlight) | `cos(2πfc t)` = unchanged carrier oscillation
- caption: "Only the size changes. Frequency and phase stay the same."

### Key terms
| Term | Meaning |
|------|---------|
| AM | Varying the carrier amplitude linearly with the message, around a mean value |
| s(t) | The AM wave |
| ka | Amplitude sensitivity of the modulator, unit V⁻¹ |
| Amplitude factor | The part `1 + ka m(t)` that scales the carrier |

### Flash quiz
1. Which equation describes an AM wave?
   - A) `s(t) = Ac cos(2πfc t + ka m(t))`
   - B) `s(t) = m(t) + Ac cos(2πfc t)`
   - C) `s(t) = Ac[1 + ka m(t)] cos(2πfc t)`
   - D) `s(t) = ka Ac cos(2πm(t) t)`
   - answer: C
   - why: The message sits inside the factor that scales the carrier amplitude.
2. What stays unchanged in AM?
   - A) The carrier frequency and phase
   - B) The carrier amplitude only
   - C) The message amplitude and the carrier amplitude
   - D) Nothing stays unchanged
   - answer: A
   - why: AM changes only the carrier amplitude.
3. You make `ka` larger and keep the same message. What happens?
   - A) The carrier frequency rises
   - B) The amplitude variations become greater
   - C) The amplitude variations become smaller
   - D) The message changes
   - answer: B
   - why: `ka` sets how strongly `m(t)` changes the carrier amplitude.
4. `m(t) = 0`. What is `s(t)`?
   - A) Zero
   - B) `ka cos(2πfc t)`
   - C) `Ac`
   - D) `Ac cos(2πfc t)`
   - answer: D
   - why: The factor `1 + ka m(t)` becomes 1, so only the carrier remains.

---

## L4 · Build an AM Wave

- type: LAB
- slug: 04-build-an-am-wave
- minutes: 8
- xp: 25
- source pages: 4–6
- practises: L2, L3
- goal: Write an AM equation from given values and find how the carrier amplitude changes with the message.

### Brief
You are given a carrier, a message and a modulator (added example). Build the AM wave and check how big the carrier gets at different message values.

### Starter
```text
c(t) = 10 cos(2π·100000t)   volts
m(t) = 3 cos(2π·1000t)      volts
ka   = 0.2 per volt
```

### Tasks
1. Write down `Ac` and `fc`.
2. Write the full AM wave `s(t)`.
3. Find the carrier amplitude `Ac[1 + ka m(t)]` when `m(t)` is `+3 V`, `0 V`, `+1.5 V` and `-3 V`.
4. State the frequency of the carrier inside `s(t)`.
5. Repeat the amplitude for `m(t) = +3 V` and `m(t) = -3 V` with `ka = 0.1`. Say what changed.

### Expected result
A single equation for `s(t)`, four amplitude values in volts, a frequency of `100 kHz`, and a clear statement that a smaller `ka` gives a smaller swing.

### Hints
1. Match the carrier with `Ac cos(2πfc t)`. Then put `ka` and `m(t)` into the bracket.
2. Work out `ka m(t)` first, add 1, then multiply by `Ac`.

### Solution
```text
Ac = 10 V, fc = 100000 Hz = 100 kHz

s(t) = 10[1 + 0.2 × 3 cos(2π·1000t)] cos(2π·100000t)
     = 10[1 + 0.6 cos(2π·1000t)] cos(2π·100000t)

ka = 0.2
m = +3 V    →  10 × (1 + 0.6) = 16 V
m =  0 V    →  10 × (1 + 0)   = 10 V
m = +1.5 V  →  10 × (1 + 0.3) = 13 V
m = -3 V    →  10 × (1 - 0.6) =  4 V

ka = 0.1
m = +3 V    →  10 × (1 + 0.3) = 13 V
m = -3 V    →  10 × (1 - 0.3) =  7 V
```
The amplitude moves above and below the mean value of 10 V as the message goes up and down. The carrier frequency stays at 100 kHz. With `ka = 0.1` the swing is from 7 V to 13 V instead of 4 V to 16 V.

---

## L5 · Follow the Envelope

- type: LESSON
- slug: 05-follow-the-envelope
- minutes: 7
- xp: 15
- source pages: 7–8, 10
- goal: After this page you can state the two conditions that let the envelope follow the shape of the message.

### Intro
Look at an AM wave and join its peaks with a smooth line. That line is where your message lives.

### Section: The envelope
The `envelope` is the outline traced by the varying amplitude of the AM wave. It carries the message information.

When the amplitude factor stays positive, the upper envelope is:

```text
envelope = Ac[1 + ka m(t)]
```

### Section: Condition 1, a positive amplitude factor
This condition makes sure the factor stays positive:

```text
|ka m(t)| < 1    for all t
```

It keeps `1 + ka m(t) > 0`. Under the required AM conditions, the envelope follows the shape of the message signal.

### Section: Condition 2, a fast carrier
The carrier frequency must be much larger than the message bandwidth.

```text
fc >> W
```

- `fc` is the carrier frequency.
- `W` is the highest frequency component of the message. It is called the `message bandwidth`.

The carrier must oscillate much faster than the message changes. Then the envelope can be clearly identified and tracked.

### Visual (optional)
Two stacked plots.
- Top: a slowly varying message curve `m(t)` that goes above and below zero, labelled "Original message signal".
- Bottom: a fast sinusoid whose peaks follow a dashed envelope with the same shape as the top curve, plus its mirror image below. Label: "Properly modulated AM wave: |ka m(t)| < 1".
- caption: "The dashed envelope has the shape of the message."

### Key terms
| Term | Meaning |
|------|---------|
| Envelope | The outline traced by the varying amplitude of the AM wave |
| Message bandwidth (W) | The highest frequency component of the message |
| `fc >> W` | The carrier frequency is much greater than the message bandwidth |

### Flash quiz
1. What is the envelope of an AM wave?
   - A) The fast carrier oscillation itself
   - B) The outline traced by the varying amplitude
   - C) The average power of the wave
   - D) The range of frequencies used by the channel
   - answer: B
   - why: The envelope is the outline of the changing peaks, and it carries the message.
2. Which condition keeps `1 + ka m(t)` positive?
   - A) `|ka m(t)| < 1` for all `t`
   - B) `|ka m(t)| > 1` for all `t`
   - C) `ka = 1` for all `t`
   - D) `fc = W`
   - answer: A
   - why: If `ka m(t)` is always between -1 and 1, adding 1 gives a positive number.
3. What does `W` stand for?
   - A) The carrier amplitude
   - B) The carrier frequency
   - C) The highest frequency component of the message
   - D) The total power of the wave
   - answer: C
   - why: `W` is the message bandwidth.
4. Why must `fc` be much larger than `W`?
   - A) So the message has a larger amplitude
   - B) So the carrier uses no power
   - C) So `ka` can be ignored
   - D) So the envelope can be clearly identified and tracked
   - answer: D
   - why: A carrier that oscillates much faster than the message changes outlines the envelope clearly.

---

## L6 · Overmodulation

- type: LESSON
- slug: 06-overmodulation
- minutes: 7
- xp: 15
- source pages: 8–9
- goal: After this page you can use the modulation depth to say whether a wave is overmodulated and what goes wrong if it is.

### Intro
The message can change the carrier too much. Then the envelope no longer looks like the message.

### Section: What goes wrong
Excessive amplitude sensitivity can cause `overmodulation`.

- Whenever `1 + ka m(t)` crosses zero, the carrier undergoes a 180° `phase reversal`.
- The envelope is distorted.
- An `envelope detector` (a circuit at the receiver that recovers the message from the envelope) can no longer recover the message accurately.

### Section: Modulation depth
The `modulation depth` is defined as:

```text
µ = max|ka m(t)|
```

It is the largest size that `ka m(t)` ever reaches.

### Section: Three cases
| Value of µ | Meaning |
|------------|---------|
| `µ < 1` | Below 100% modulation |
| `µ = 1` | 100% modulation, the limiting case |
| `µ > 1` | Overmodulation |

### Visual (optional)
One AM plot with `µ > 1`: a fast sinusoid with dashed envelope lines that cross each other around the lowest part of the message. Put two arrows on the crossing points with the label "Phase reversals".
- caption: "Excessive amplitude variation gives envelope distortion and phase reversals."

### Key terms
| Term | Meaning |
|------|---------|
| Overmodulation | The case `µ > 1`, where the envelope is distorted |
| Phase reversal | A 180° jump in carrier phase when `1 + ka m(t)` crosses zero |
| Modulation depth (µ) | `max|ka m(t)|` |
| Envelope detector | Receiver circuit that recovers the message from the envelope |

### Flash quiz
1. What happens to the carrier when `1 + ka m(t)` crosses zero?
   - A) Its frequency doubles
   - B) It undergoes a 180° phase reversal
   - C) It stops for the rest of the signal
   - D) Its phase shifts by 90°
   - answer: B
   - why: A change of sign in the amplitude factor flips the carrier by 180°.
2. How is modulation depth defined?
   - A) `µ = max|ka m(t)|`
   - B) `µ = Ac / fc`
   - C) `µ = ka + Ac`
   - D) `µ = 2W`
   - answer: A
   - why: It is the largest absolute value of `ka m(t)`.
3. Which value of `µ` is the limiting case of 100% modulation?
   - A) `µ = 0`
   - B) `µ = 0.5`
   - C) `µ = 1`
   - D) `µ = 1.3`
   - answer: C
   - why: `µ = 1` is the edge between normal modulation and overmodulation.
4. Why is overmodulation a problem?
   - A) The carrier disappears from the spectrum
   - B) The message bandwidth becomes zero
   - C) The transmitter cannot make a sinusoid
   - D) The distorted envelope stops an envelope detector from recovering the message accurately
   - answer: D
   - why: The envelope no longer has the shape of the message.

---

## L7 · Spot Overmodulation

- type: LAB
- slug: 07-spot-overmodulation
- minutes: 8
- xp: 25
- source pages: 7–9
- practises: L5, L6
- goal: Calculate the modulation depth for different modulators and decide which waves are overmodulated.

### Brief
A message swings between `-4 V` and `+2 V` (added example). You try three modulators on it. Find out which ones keep the envelope clean.

### Starter
```text
m(t) stays between -4 V and +2 V and reaches both values

Modulator A: ka = 0.2  per volt
Modulator B: ka = 0.25 per volt
Modulator C: ka = 0.4  per volt
```

### Tasks
1. Find `µ = max|ka m(t)|` for each modulator.
2. Classify each as below 100%, 100%, or overmodulation.
3. For modulator C, find the value of `1 + ka m(t)` at `m(t) = -4 V`. Say what happens to the carrier.
4. Find the largest `ka` that does not cause overmodulation.

### Expected result
Three values of `µ`, one label for each, a note about phase reversals for C, and a maximum `ka` of `0.25` per volt.

### Hints
1. Use the largest size of `m(t)`, ignoring its sign. It is not the positive peak here.
2. The largest `|m(t)|` is 4 V. Multiply it by each `ka`. For task 4, set `ka × 4 = 1`.

### Solution
```text
max|m(t)| = 4 V

A: µ = 0.2  × 4 = 0.8  → below 100% modulation
B: µ = 0.25 × 4 = 1.0  → 100% modulation (limiting case)
C: µ = 0.4  × 4 = 1.6  → overmodulation

C at m = -4 V:  1 + 0.4 × (-4) = -0.6

Largest ka without overmodulation: 1 / 4 = 0.25 per volt
```
For modulator C the factor `1 + ka m(t)` goes below zero. Each time it crosses zero the carrier has a 180° phase reversal, and an envelope detector cannot recover the message accurately. At `ka = 0.25` you are exactly at the limit; keep `ka` below it to meet `|ka m(t)| < 1`.

---

## L8 · Sidebands and Bandwidth

- type: LESSON
- slug: 08-sidebands-and-bandwidth
- minutes: 8
- xp: 20
- source pages: 11–12
- goal: After this page you can locate the sidebands of an AM signal and calculate its transmission bandwidth.

### Intro
So far you looked at AM over time. Now look at which frequencies it uses. This view is called the `spectrum`.

### Section: The spectrum moves
Take a message limited to frequencies between `-W` and `W`. Modulation shifts the message spectrum so that it is centred around `+fc` and `-fc`.

Conventional AM contains the carrier and two `sidebands`.

### Section: Around the positive carrier frequency
- The message spectrum from `-W` to `0` becomes the `lower sideband`.
- The message spectrum from `0` to `W` becomes the `upper sideband`.

| Component | Frequency or frequency range |
|-----------|------------------------------|
| Lower sideband | `fc - W` to `fc` |
| Carrier | `fc` |
| Upper sideband | `fc` to `fc + W` |

The condition `fc > W` keeps the copy at `+fc` apart from the copy at `-fc`.

### Section: Transmission bandwidth
The bandwidth runs from the lowest positive frequency to the highest.

```text
B_AM = (fc + W) - (fc - W) = 2W
```

So conventional AM needs twice the message bandwidth.

### Visual (optional)
Two spectrum plots.
- (a) Message spectrum `M(f)`: a triangle from `-W` to `W`, peak `M(0)` at zero.
- (b) AM spectrum `S(f)`: a triangle from `fc - W` to `fc + W` with peak height `(1/2) ka Ac M(0)`, plus an arrow (impulse) at `fc` labelled `(Ac/2) δ(f - fc)`. Draw the mirror copy around `-fc` with `(Ac/2) δ(f + fc)`. Label the left half of the positive triangle "Lower sideband" and the right half "Upper sideband".

### Key terms
| Term | Meaning |
|------|---------|
| Spectrum | The frequencies a signal contains |
| Lower sideband | The part from `fc - W` to `fc` |
| Upper sideband | The part from `fc` to `fc + W` |
| Transmission bandwidth | Width of the band the AM signal occupies, `2W` |

### Flash quiz
1. Where is the upper sideband at positive frequencies?
   - A) `0` to `W`
   - B) `fc - W` to `fc`
   - C) `fc` to `fc + W`
   - D) `fc + W` to `2fc`
   - answer: C
   - why: The upper sideband sits just above the carrier frequency.
2. A message has `W = 5 kHz` (added example). What is the AM bandwidth?
   - A) 5 kHz
   - B) 10 kHz
   - C) 2.5 kHz
   - D) `fc` + 5 kHz
   - answer: B
   - why: `B_AM = 2W = 10 kHz`.
3. What does conventional AM contain?
   - A) The carrier and both sidebands
   - B) The upper sideband only
   - C) Both sidebands without a carrier
   - D) The carrier only
   - answer: A
   - why: The spectrum has the carrier line and the two sidebands.
4. Which part of the message spectrum becomes the lower sideband?
   - A) From `0` to `W`
   - B) Only the point at `0`
   - C) From `W` to `2W`
   - D) From `-W` to `0`
   - answer: D
   - why: After shifting by `fc`, the range `-W` to `0` lands just below the carrier.

---

## L9 · Single-Tone Modulation

- type: LESSON
- slug: 09-single-tone-modulation
- minutes: 7
- xp: 15
- source pages: 13–14
- goal: After this page you can write the AM signal for a single-tone message and describe it in time and in frequency.

### Intro
The simplest message is a single pure tone. It is a good way to see exactly what AM does.

### Section: The single-tone message
A `single-tone` message contains one sinusoidal frequency.

```text
m(t) = Am cos(2πfm t)
```

The matching AM signal is:

```text
s(t) = Ac[1 + µ cos(2πfm t)] cos(2πfc t)
```

- `Am` is the message amplitude.
- `fm` is the message frequency.
- `Ac` is the carrier amplitude.
- `fc` is the carrier frequency.

### Section: The modulation factor
```text
µ = ka Am
```

`µ` is the `modulation factor`. It is also called the `modulation index`. For a single tone it equals the modulation depth `max|ka m(t)|`.

### Section: Time view and frequency view
| Signal | Time-domain appearance | Frequency-domain components |
|--------|------------------------|-----------------------------|
| Message `m(t)` | Low-frequency sinusoid | Lines at `+fm` and `-fm` |
| Carrier `c(t)` | Constant-amplitude, high-frequency sinusoid | Lines at `+fc` and `-fc` |
| AM signal `s(t)` | Carrier with a varying envelope | Carrier and side-frequency components |

The message changes the amplitude of the carrier. This produces extra frequency components around the carrier.

### Visual (optional)
A 3 × 2 grid. Left column "Time domain", right column "Frequency domain".
- Row 1: slow cosine with amplitude `Am` and period `1/fm` | two lines at `-fm` and `fm`.
- Row 2: fast cosine with amplitude `Ac` and period `1/fc` | two lines at `-fc` and `fc`.
- Row 3: fast wave with a dashed envelope, peaks marked `Amax` and `Amin` | a tall line at each of `-fc` and `fc`, with a shorter line on each side. Mark the distance between the two short lines as `2fm`.

### Key terms
| Term | Meaning |
|------|---------|
| Single-tone message | A message with one sinusoidal frequency |
| Am | Message amplitude |
| fm | Message frequency |
| µ | Modulation factor or modulation index, `ka Am` |

### Flash quiz
1. What is a single-tone message?
   - A) A message with one sinusoidal frequency
   - B) A message with a constant value of 1
   - C) A carrier with no modulation
   - D) A message with all frequencies up to `W`
   - answer: A
   - why: It is one sinusoid, `Am cos(2πfm t)`.
2. `ka = 0.1` per volt and `Am = 4 V` (added example). What is `µ`?
   - A) 4.1
   - B) 40
   - C) 0.4
   - D) 0.025
   - answer: C
   - why: `µ = ka Am = 0.1 × 4 = 0.4`.
3. Where are the spectral lines of the message `m(t)`?
   - A) At `+fc` and `-fc`
   - B) At `+fm` and `-fm`
   - C) At `0` only
   - D) At `fc + fm` only
   - answer: B
   - why: A single tone has lines at its own frequency, positive and negative.
4. How does the AM signal look in the time domain?
   - A) A low-frequency sinusoid
   - B) A constant-amplitude, high-frequency sinusoid
   - C) A straight line
   - D) A carrier with a varying envelope
   - answer: D
   - why: The message shows up as the changing envelope of the carrier.

---

## L10 · Measure the Modulation Index

- type: LESSON
- slug: 10-measure-the-modulation-index
- minutes: 6
- xp: 15
- source pages: 15–16
- goal: After this page you can calculate the modulation factor from the largest and smallest envelope amplitudes.

### Intro
You do not need to know `ka` to find `µ`. You can read it straight from the picture of the wave.

### Section: The largest and smallest envelope
For a single-tone AM wave without overmodulation:

```text
Amax = Ac(1 + µ)
Amin = Ac(1 - µ)
```

### Section: The formula for µ
Combine the two equations.

```text
µ = (Amax - Amin) / (Amax + Amin)
```

- `Percentage modulation` is `100µ%`.
- At 100% modulation, `µ = 1` and `Amin = 0`.

### Section: What different values look like
| Value of µ | What you see |
|------------|--------------|
| `µ = 0` | No carrier-amplitude variation |
| `µ = 0.5` | 50% modulation, moderate envelope variation |
| `µ = 1` | 100% modulation, the minimum of the envelope touches zero |
| `µ > 1` | Overmodulation, envelope detection becomes distorted |

The `Amax` and `Amin` formula is only for waves that are not overmodulated.

### Visual (optional)
Four small AM plots in a 2 × 2 grid, each with a dashed envelope: "No modulation" (flat envelope), "µ = 0.5" (gentle swell), "µ = 1" (envelope pinches to zero), "µ = 1.3" (envelope lines cross). If possible, make `µ` a slider and draw `Ac[1 + µ cos(2πfm t)] cos(2πfc t)`.

### Key terms
| Term | Meaning |
|------|---------|
| Amax | Maximum envelope amplitude |
| Amin | Minimum envelope amplitude |
| Percentage modulation | `100µ%` |

### Flash quiz
1. Which formula gives `µ`?
   - A) `(Amax + Amin) / (Amax - Amin)`
   - B) `(Amax - Amin) / (Amax + Amin)`
   - C) `Amax / Amin`
   - D) `(Amax - Amin) / 2`
   - answer: B
   - why: The difference of the two envelope values divided by their sum gives `µ`.
2. `Amax = 6 V` and `Amin = 2 V` (added example). What is the percentage modulation?
   - A) 50%
   - B) 33%
   - C) 200%
   - D) 75%
   - answer: A
   - why: `µ = (6 - 2) / (6 + 2) = 0.5`, which is 50%.
3. What is `Amin` at 100% modulation?
   - A) `Ac`
   - B) `2Ac`
   - C) `Amax`
   - D) 0
   - answer: D
   - why: `Amin = Ac(1 - 1) = 0`.
4. What does a wave with `µ = 0` look like?
   - A) Its envelope touches zero
   - B) Its envelope lines cross
   - C) Its carrier amplitude does not vary
   - D) It has no carrier
   - answer: C
   - why: With `µ = 0` the message has no effect, so the amplitude stays constant.

---

## L11 · Three Frequencies

- type: LESSON
- slug: 11-three-frequencies
- minutes: 6
- xp: 15
- source pages: 17
- goal: After this page you can list the three frequency components of single-tone AM, with their amplitudes and the bandwidth.

### Intro
A single-tone AM signal looks like one wave with a changing size. Expand the equation and you find three separate cosine waves.

### Section: Expand the equation
```text
s(t) = Ac cos(2πfc t)
     + (µAc/2) cos[2π(fc + fm)t]
     + (µAc/2) cos[2π(fc - fm)t]
```

### Section: The three components
| Component | Frequency | Peak amplitude |
|-----------|-----------|----------------|
| Carrier | `fc` | `Ac` |
| Upper side frequency | `fc + fm` | `µAc/2` |
| Lower side frequency | `fc - fm` | `µAc/2` |

The carrier amplitude does not depend on `µ`. The two side frequencies do.

### Section: Bandwidth
The band runs from `fc - fm` to `fc + fm`. So for a single-tone message:

```text
B_T = 2 fm
```

### Visual (optional)
Line spectrum (positive frequencies only): a tall line at `fc` with height `Ac`, and two shorter lines at `fc - fm` and `fc + fm` with height `µAc/2`. Add a bracket across the outer lines labelled `B_T = 2fm`.

### Key terms
| Term | Meaning |
|------|---------|
| Upper side frequency | The component at `fc + fm` |
| Lower side frequency | The component at `fc - fm` |
| B_T | Transmission bandwidth, `2 fm` for a single tone |

### Flash quiz
1. What is the peak amplitude of each side frequency?
   - A) `µAc`
   - B) `Ac/2`
   - C) `µAc/2`
   - D) `µ²Ac/8`
   - answer: C
   - why: Expanding the equation gives `µAc/2` in front of each side-frequency cosine.
2. `fc = 200 kHz` and `fm = 3 kHz` (added example). Where is the lower side frequency?
   - A) 197 kHz
   - B) 203 kHz
   - C) 194 kHz
   - D) 3 kHz
   - answer: A
   - why: The lower side frequency is `fc - fm`.
3. For the same signal, what is `B_T`?
   - A) 3 kHz
   - B) 200 kHz
   - C) 400 kHz
   - D) 6 kHz
   - answer: D
   - why: `B_T = 2fm = 6 kHz`.
4. You increase `µ` and keep `Ac` fixed. Which amplitude stays the same?
   - A) The upper side frequency
   - B) The carrier
   - C) The lower side frequency
   - D) Both side frequencies
   - answer: B
   - why: The carrier term is `Ac cos(2πfc t)`, with no `µ` in it.

---

## L12 · Read a Tone Signal

- type: LAB
- slug: 12-read-a-tone-signal
- minutes: 10
- xp: 30
- source pages: 13–17
- practises: L9, L10, L11
- goal: Start from measurements of an AM wave and recover its modulation index, equation, spectrum and bandwidth.

### Brief
You observe a single-tone AM wave on a screen (added example). Use the envelope values to work out everything else about it.

### Starter
```text
Amax = 16 V
Amin = 4 V
fc   = 500 kHz
fm   = 5 kHz
ka   = 0.2 per volt
```

### Tasks
1. Calculate `µ` and the percentage modulation.
2. Find the carrier amplitude `Ac`.
3. Find the message amplitude `Am`.
4. Write `s(t)`.
5. List the three frequency components with their peak amplitudes.
6. Calculate the transmission bandwidth.

### Expected result
`µ = 0.6`, `Ac = 10 V`, `Am = 3 V`, lines at 495, 500 and 505 kHz, and a bandwidth of 10 kHz.

### Hints
1. Use `µ = (Amax - Amin) / (Amax + Amin)`. Then use `Amax = Ac(1 + µ)`.
2. `µ = ka Am`, so `Am = µ / ka`. Each side frequency has amplitude `µAc/2`.

### Solution
```text
µ  = (16 - 4) / (16 + 4) = 12 / 20 = 0.6      → 60% modulation
Ac = Amax / (1 + µ) = 16 / 1.6 = 10 V
Am = µ / ka = 0.6 / 0.2 = 3 V

s(t) = 10[1 + 0.6 cos(2π·5000t)] cos(2π·500000t)

Carrier:               500 kHz, 10 V
Upper side frequency:  505 kHz, 0.6 × 10 / 2 = 3 V
Lower side frequency:  495 kHz, 3 V

B_T = 2 × 5 kHz = 10 kHz
```
Since `µ < 1`, the wave is not overmodulated, so the envelope formula applies. You can check `Amin = 10 × (1 - 0.6) = 4 V`.

---

## L13 · Power in AM

- type: LESSON
- slug: 13-power-in-am
- minutes: 7
- xp: 15
- source pages: 18
- goal: After this page you can calculate the carrier, sideband and total power of a single-tone AM signal.

### Intro
Each of the three components carries power. Here you work out how much.

### Section: Power of each component
Take an AM voltage across a resistance `R`, with peak carrier amplitude `Ac`.

| Component | Average power |
|-----------|---------------|
| Carrier | `Pc = Ac² / (2R)` |
| Upper side frequency | `P_USB = µ²Ac² / (8R)` |
| Lower side frequency | `P_LSB = µ²Ac² / (8R)` |
| Both side frequencies | `P_SB = (µ²/2) Pc` |

A sinusoid with peak amplitude `A` across `R` has average power `A² / (2R)`. Put `A = µAc/2` into this to get each side-frequency power (added example).

### Section: Total power
```text
P_T = Pc (1 + µ²/2)
```

For a fixed carrier amplitude, increasing `µ` increases the sideband power.

### Visual (optional)
A stacked bar with three blocks: a large "Carrier Pc" block, then "LSB µ²Pc/4" and "USB µ²Pc/4". A slider for `µ` from 0 to 1 grows the two sideband blocks while the carrier block stays fixed.
- note for builder: `µ²Pc/4` per side frequency follows from `P_SB = (µ²/2) Pc` split into two equal parts.

### Key terms
| Term | Meaning |
|------|---------|
| Pc | Average carrier power |
| P_SB | Power in both side frequencies together |
| P_T | Total transmitted power |

### Flash quiz
1. What is the carrier power across a resistance `R`?
   - A) `Ac² / (2R)`
   - B) `Ac / R`
   - C) `Ac² / (8R)`
   - D) `µ²Ac² / (2R)`
   - answer: A
   - why: The carrier is a sinusoid of peak `Ac`, so its average power is `Ac² / (2R)`.
2. Which formula gives the total transmitted power?
   - A) `Pc (1 + µ)`
   - B) `Pc µ² / 2`
   - C) `Pc (1 + µ²/2)`
   - D) `Pc (1 + µ²/8)`
   - answer: C
   - why: Total power is the carrier power plus `(µ²/2) Pc` from the side frequencies.
3. `Pc = 100 W` and `µ = 1` (added example). What is the total power?
   - A) 100 W
   - B) 150 W
   - C) 200 W
   - D) 125 W
   - answer: B
   - why: `100 × (1 + 1/2) = 150 W`.
4. `Ac` is fixed and `µ` goes up. What happens?
   - A) Carrier power goes up
   - B) Sideband power goes down
   - C) Both stay the same
   - D) Sideband power goes up
   - answer: D
   - why: `P_SB` grows with `µ²`, while `Pc` depends only on `Ac` and `R`.

---

## L14 · Depth and Power

- type: LESSON
- slug: 14-depth-and-power
- minutes: 5
- xp: 15
- source pages: 19
- goal: After this page you can say how the share of power between carrier and sidebands changes with modulation depth.

### Intro
Now look at shares of the total power. Even at full modulation, the carrier takes most of it.

### Section: The numbers
| Percentage modulation | Carrier power (% of total) | Both sidebands (% of total) |
|-----------------------|----------------------------|-----------------------------|
| 0% | 100.0% | 0.0% |
| 20% | 98.0% | 2.0% |
| 50% | 88.9% | 11.1% |
| 100% | 66.7% | 33.3% |

### Section: What this tells you
- A deeper modulation puts a bigger share of the power into the sidebands.
- Below 20% modulation, each sideband carries less than 1% of the total transmitted power.
- At low modulation depths, most of the transmitted power stays in the carrier.

### Section: Where the percentages come from
Divide the sideband power by the total power (added example).

```text
sideband share = P_SB / P_T = (µ²/2) / (1 + µ²/2)

µ = 0.5:  0.125 / 1.125 = 11.1%
```

### Visual (optional)
A line chart. X axis "Percentage modulation" from 0 to 100. Y axis "Percentage of total transmitted power" from 0 to 100. Solid line "Carrier" falls from 100 to 66.7. Dashed line "Both sidebands" rises from 0 to 33.3. Formulas: sidebands `= 100 × (µ²/2)/(1 + µ²/2)`, carrier `= 100 - sidebands`.

### Key terms
| Term | Meaning |
|------|---------|
| Modulation depth | `µ`, often given as a percentage |
| Power share | The part of the total transmitted power in one component |

### Flash quiz
1. At 100% modulation, what share of the total power is in the carrier?
   - A) 33.3%
   - B) 50%
   - C) 66.7%
   - D) 100%
   - answer: C
   - why: The carrier keeps two thirds of the total and both sidebands take one third.
2. At 50% modulation, what share is in both sidebands together?
   - A) 11.1%
   - B) 50%
   - C) 25%
   - D) 88.9%
   - answer: A
   - why: The table gives 11.1% for both sidebands at 50%.
3. Below 20% modulation, how much of the total power does each sideband carry?
   - A) More than 10%
   - B) Exactly 2%
   - C) About 33%
   - D) Less than 1%
   - answer: D
   - why: Both together are under 2%, so each one is under 1%.
4. As modulation depth rises from 0% to 100%, what does the carrier's share do?
   - A) It rises to 100%
   - B) It falls from 100% to 66.7%
   - C) It stays at 100%
   - D) It falls to 0%
   - answer: B
   - why: The sidebands take a growing share of the total, so the carrier's share shrinks.

---

## L15 · Split the Power

- type: LAB
- slug: 15-split-the-power
- minutes: 9
- xp: 30
- source pages: 18–19
- practises: L13, L14
- goal: Calculate every power value of an AM signal and compare two modulation depths.

### Brief
An AM voltage drives a resistor (added example). Work out where the power goes, then see what full modulation changes.

### Starter
```text
Ac = 10 V (peak)
R  = 50 Ω
µ  = 0.6
```

### Tasks
1. Calculate the carrier power `Pc`.
2. Calculate the power in each side frequency and in both together.
3. Calculate the total power `P_T`.
4. Find the share of total power, in percent, for the carrier and for the sidebands.
5. Repeat the sideband power, total power and sideband share for `µ = 1`.

### Expected result
At `µ = 0.6`: `Pc = 1 W`, `P_SB = 0.18 W`, `P_T = 1.18 W`, carrier 84.7%, sidebands 15.3%. At `µ = 1`: `P_SB = 0.5 W`, `P_T = 1.5 W`, sidebands 33.3%.

### Hints
1. Start with `Pc = Ac² / (2R)`. Everything else can be built from it.
2. `P_SB = (µ²/2) Pc`, and each side frequency is half of `P_SB`.

### Solution
```text
Pc = 10² / (2 × 50) = 1 W

µ = 0.6
P_USB = µ²Ac² / (8R) = 0.36 × 100 / 400 = 0.09 W
P_LSB = 0.09 W
P_SB  = 0.18 W            (check: 0.36/2 × 1 W)
P_T   = 1 + 0.18 = 1.18 W
carrier share  = 1 / 1.18    = 84.7%
sideband share = 0.18 / 1.18 = 15.3%

µ = 1
P_SB  = 0.5 W
P_T   = 1.5 W
sideband share = 0.5 / 1.5 = 33.3%
```
The carrier power is the same in both cases because `Ac` and `R` did not change. Only the sideband power grew. Even at full modulation the carrier takes two thirds of the total.
