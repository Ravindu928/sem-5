---
module: Analogue and Digital Communications
module_slug: analogue-and-digital-communications
lesson: Lecture 5
lesson_slug: lecture-5
lesson_title: Single-Sideband and Vestigial-Sideband Modulation
chapter_number: 5
source: class material/Analogue and Digital Communications/Lecture 5.pdf
source_pages: 14
sub_lesson_count: 12
created: 2026-12-19
---

# Ch5 · Single-Sideband and Vestigial-Sideband Modulation

## Overview
This chapter shows two ways to use less bandwidth: single-sideband (SSB) and vestigial-sideband (VSB) modulation. After it you can generate and detect these signals, find their frequency ranges and bandwidths, and choose the local frequency that moves a signal to a new carrier.

## Sub-lesson map

| #   | Title                      | Type   | Min | XP | Source pages | Slug |
|-----|----------------------------|--------|-----|----|--------------|------|
| L1  | One Sideband Is Enough     | LESSON | 5   | 10 | 2            | 01-one-sideband-is-enough |
| L2  | The Filter Method          | LESSON | 7   | 15 | 3–4          | 02-the-filter-method |
| L3  | SSB Frequency Ranges       | LESSON | 7   | 15 | 5–7          | 03-ssb-frequency-ranges |
| L4  | Find the Sidebands         | LAB    | 8   | 25 | 5–7          | 04-find-the-sidebands |
| L5  | Coherent Detection         | LESSON | 7   | 15 | 8–9          | 05-coherent-detection |
| L6  | Recover the Message        | LAB    | 8   | 25 | 8–9          | 06-recover-the-message |
| L7  | Frequency Translation      | LESSON | 7   | 15 | 10           | 07-frequency-translation |
| L8  | Choose the Local Frequency | LAB    | 8   | 25 | 10           | 08-choose-the-local-frequency |
| L9  | Why Use VSB                | LESSON | 5   | 10 | 11           | 09-why-use-vsb |
| L10 | The Vestige and Bandwidth  | LESSON | 6   | 15 | 12, 14       | 10-the-vestige-and-bandwidth |
| L11 | Shape a VSB Signal         | LESSON | 8   | 20 | 13–14        | 11-shape-a-vsb-signal |
| L12 | Plan a VSB Channel         | LAB    | 9   | 30 | 11–14        | 12-plan-a-vsb-channel |

---

## L1 · One Sideband Is Enough

- type: LESSON
- slug: 01-one-sideband-is-enough
- minutes: 5
- xp: 10
- source pages: 2
- goal: After this page you can explain what SSB transmits and state the bandwidth it needs.

### Intro
`DSB-SC` (double-sideband suppressed-carrier) saves carrier power. But it still sends two `sidebands`, and both contain the same message information. Sending the same thing twice costs bandwidth.

### Section: Send only one
`Single-sideband modulation` (`SSB`) transmits only one sideband.

- `Upper SSB` (`USB`) transmits the upper sideband, the one above the carrier frequency.
- `Lower SSB` (`LSB`) transmits the lower sideband, the one below the carrier frequency.
- The separate carrier component is suppressed. This means it is not sent.

Because the duplicated sideband is removed, SSB needs less bandwidth.

### Section: The bandwidth
Take a `low-pass message`: its frequencies run from `0` up to `W`.

```text
B_SSB = W
```

`Conventional AM` and `DSB-SC` both need `2W`. SSB needs half of that.

For example, if `W = 5 kHz`, DSB-SC needs `10 kHz` and SSB needs `5 kHz` (added example).

### Visual (optional)
- table: columns SCHEME | SIDEBANDS SENT | CARRIER SENT | BANDWIDTH. Rows: Conventional AM | 2 | yes | 2W. DSB-SC | 2 | no | 2W. SSB | 1 | no | W
- caption: "One sideband carries the whole message."

### Key terms
| Term | Meaning |
|------|---------|
| Sideband | A band of frequencies on one side of the carrier that carries the message |
| DSB-SC | Double-sideband suppressed-carrier: two sidebands, no separate carrier |
| SSB | Single-sideband modulation: only one sideband is sent |
| USB | Upper sideband SSB |
| LSB | Lower sideband SSB |
| W | The highest frequency of a low-pass message |

### Flash quiz
1. Why is it wasteful to send both sidebands?
   - A) The two sidebands cancel each other at the receiver
   - B) Both sidebands contain the same message information
   - C) One sideband contains only carrier power
   - D) The two sidebands always overlap
   - answer: B
   - why: The second sideband repeats the information of the first, but it takes extra bandwidth.
2. What does `LSB` transmit?
   - A) The carrier and the lower sideband
   - B) Both sidebands at a lower power
   - C) Only the upper sideband
   - D) Only the lower sideband
   - answer: D
   - why: Lower SSB sends the lower sideband, and the carrier is suppressed.
3. A low-pass message extends from `0` to `4 kHz` (added example). What is the SSB bandwidth?
   - A) 4 kHz
   - B) 8 kHz
   - C) 2 kHz
   - D) 16 kHz
   - answer: A
   - why: `B_SSB = W`, and here `W = 4 kHz`.
4. Which two schemes need a bandwidth of `2W`?
   - A) SSB and DSB-SC
   - B) SSB and conventional AM
   - C) Conventional AM and DSB-SC
   - D) Upper SSB and lower SSB
   - answer: C
   - why: Both send two sidebands, so both need `2W`.

---

## L2 · The Filter Method

- type: LESSON
- slug: 02-the-filter-method
- minutes: 7
- xp: 15
- source pages: 3–4
- goal: After this page you can draw the filter method for SSB and say what each block does.

### Intro
How do you get only one sideband? The simplest idea is to make both, then throw one away. This is the `frequency discrimination method`, also called the `filter method`.

### Section: Two stages
| Stage | Operation |
|-------|-----------|
| Product modulator | Multiply the message by the carrier to make DSB-SC |
| Band-pass filter | Pass the sideband you want and reject the other |

A `product modulator` multiplies two signals. The diagram in the lecture calls this block a `balanced modulator`. A `carrier oscillator` supplies the carrier `c(t)`.

A `band-pass filter` (`BPF`) lets through one range of frequencies and blocks the rest.

### Section: The signal in the middle
After the first stage you have a DSB-SC signal.

```text
s_DSB(t) = Ac m(t) cos(2π fc t)
```

- `Ac` is the carrier amplitude.
- `m(t)` is the message signal.
- `fc` is the carrier frequency.

### Section: Pick a side
The filter decides which kind of SSB you get.

- For `USB`, it selects the frequencies above `fc`.
- For `LSB`, it selects the frequencies below `fc`.

The output is SSB with bandwidth `W`.

The main design challenge is the filter itself. It must reject the unwanted sideband strongly enough while keeping the wanted one intact.

### Visual (optional)
- Block diagram, left to right: Message signal m(t) → [Balanced Modulator] → (label "DSB-SC signal") → [Band-Pass Filter (BPF)] → [SSB Output]. A [Carrier oscillator c(t)] box feeds the modulator from below. Note pointing at the BPF: "Selects only one sideband". Under the output: "USB or LSB, Bandwidth = W".

### Key terms
| Term | Meaning |
|------|---------|
| Filter method | Making SSB by generating DSB-SC and filtering out one sideband |
| Product modulator | A block that multiplies the message by the carrier |
| Band-pass filter | A filter that passes one range of frequencies and rejects others |

### Flash quiz
1. What comes out of the product modulator in the filter method?
   - A) A DSB-SC signal
   - B) A finished SSB signal
   - C) The message with its low frequencies removed
   - D) A conventional AM signal with a strong carrier
   - answer: A
   - why: Multiplying the message by the carrier gives DSB-SC. The filter comes after.
2. You want `USB`. Which frequencies must the filter pass?
   - A) Those below `fc`
   - B) Those around `2fc`
   - C) Those above `fc`
   - D) Those from `0` to `W`
   - answer: C
   - why: The upper sideband sits above the carrier frequency.
3. What is the main design challenge of the filter method?
   - A) Making a carrier with a large amplitude
   - B) Adding the carrier back after filtering
   - C) Keeping both sidebands equal in size
   - D) Rejecting the unwanted sideband well while keeping the wanted one
   - answer: D
   - why: The two sidebands can sit close together, so the filter must separate them sharply.
4. Which other name does the filter method have?
   - A) Coherent detection
   - B) Frequency discrimination method
   - C) Frequency translation
   - D) Vestigial method
   - answer: B
   - why: The lecture calls it the frequency discrimination method, or filter method.

---

## L3 · SSB Frequency Ranges

- type: LESSON
- slug: 03-ssb-frequency-ranges
- minutes: 7
- xp: 15
- source pages: 5–7
- goal: After this page you can find the USB and LSB ranges, their width and the gap between them.

### Intro
Real messages often do not start at `0 Hz`. Here is a worked example. The message runs from `300 Hz` to `3400 Hz`, and the carrier is `100 kHz`.

### Section: Upper and lower sidebands
For the upper sideband, you add the message frequencies to the carrier.

```text
100 000 + 300   to   100 000 + 3400
= 100.3 kHz to 103.4 kHz
```

For the lower sideband, you subtract them.

```text
100 000 − 3400   to   100 000 − 300
= 96.6 kHz to 99.7 kHz
```

Look at the order in the lower sideband. The highest message frequency gives the lowest sideband frequency.

### Section: Width of one sideband
SSB sends only one of these two bands. Either one has the same width.

```text
B_SSB = 3400 − 300 = 3100 Hz = 3.1 kHz
```

This is the occupied width. It is the highest message frequency minus the lowest. When a message starts at `0`, this gives `W`.

### Section: The gap in the middle
In DSB-SC, both sidebands are present. There is an empty space between them, around the carrier.

```text
gap = 100.3 kHz − 99.7 kHz = 600 Hz = 2 × 300 Hz
```

The gap is twice the lowest message frequency. The lecture writes it as `2fa = 600 Hz`, where `fa` is the lowest message frequency, `300 Hz`. This gap is the room the SSB filter has to change from passing to rejecting.

### Visual (optional)
- Three stacked frequency axes:
  1. "Original message band": bar from 0.3 to 3.4 kHz, axis starting at 0.
  2. "DSB-SC contains both sidebands": dashed line at 100 kHz, bar 96.6–99.7 (label "LSB: subtract the message frequencies", "3.1 kHz wide"), bar 100.3–103.4 (label "USB: add the message frequencies", "3.1 kHz wide"), arrow between 99.7 and 100.3 labelled "600 Hz gap".
  3. "SSB transmits either the USB or the LSB": one row with only 100.3–103.4 kHz, one row with only 96.6–99.7 kHz.

### Key terms
| Term | Meaning |
|------|---------|
| Occupied width | Highest frequency of a band minus its lowest frequency |
| fa | The lowest message frequency |
| Sideband gap | The empty space between LSB and USB, equal to 2fa |

### Flash quiz
1. A message runs from `300 Hz` to `3400 Hz`, and `fc = 100 kHz`. What is the USB?
   - A) 96.6 kHz to 99.7 kHz
   - B) 100 kHz to 103.4 kHz
   - C) 100.3 kHz to 103.4 kHz
   - D) 99.7 kHz to 100.3 kHz
   - answer: C
   - why: Add both message limits to the carrier: `100.3 kHz` to `103.4 kHz`.
2. In the same example, which message frequency ends up at `96.6 kHz`?
   - A) 3400 Hz
   - B) 300 Hz
   - C) 600 Hz
   - D) 3100 Hz
   - answer: A
   - why: `100 kHz − 3.4 kHz = 96.6 kHz`. The order flips in the lower sideband.
3. A message runs from `100 Hz` to `5000 Hz` (added example). How wide is one sideband?
   - A) 5100 Hz
   - B) 4900 Hz
   - C) 10 000 Hz
   - D) 200 Hz
   - answer: B
   - why: Occupied width is `5000 − 100 = 4900 Hz`.
4. For that same message, how wide is the gap between the two DSB-SC sidebands?
   - A) 100 Hz
   - B) 4900 Hz
   - C) 10 000 Hz
   - D) 200 Hz
   - answer: D
   - why: The gap is twice the lowest message frequency: `2 × 100 = 200 Hz`.

---

## L4 · Find the Sidebands

- type: LAB
- slug: 04-find-the-sidebands
- minutes: 8
- xp: 25
- source pages: 5–7
- practises: L1, L2, L3
- goal: Work out the sideband ranges, width and gap for a new message and carrier.

### Brief
A message is modulated onto a carrier. You will find where each sideband sits, so you know what the SSB filter must pass. These numbers are new (added example).

### Starter
```text
message frequencies: 200 Hz to 4000 Hz
carrier frequency:   fc = 50 kHz
```

### Tasks
1. Find the frequency range of the USB.
2. Find the frequency range of the LSB.
3. Find the occupied width of one sideband.
4. Find the gap between the two sidebands in DSB-SC.
5. You want to send LSB. Which range must the band-pass filter pass, and which must it reject?

### Expected result
Two frequency ranges in kHz, one width, one gap, and a clear choice of pass and reject ranges.

### Hints
1. Change `200 Hz` and `4000 Hz` into `0.2 kHz` and `4 kHz` first.
2. Add to `fc` for the USB. Subtract from `fc` for the LSB, and write the smaller number first.

### Solution
```text
USB:   50 + 0.2  to  50 + 4    = 50.2 kHz to 54 kHz
LSB:   50 − 4    to  50 − 0.2  = 46 kHz to 49.8 kHz
Width: 4000 − 200              = 3800 Hz
Gap:   2 × 200                 = 400 Hz
LSB filter: pass 46–49.8 kHz, reject 50.2–54 kHz
```
Both sidebands are `3.8 kHz` wide. The filter has only the `400 Hz` gap, from `49.8 kHz` to `50.2 kHz`, to change from passing to rejecting.

---

## L5 · Coherent Detection

- type: LESSON
- slug: 05-coherent-detection
- minutes: 7
- xp: 15
- source pages: 8–9
- goal: After this page you can list the steps that recover the message from a suppressed-carrier SSB signal.

### Intro
The receiver gets one sideband and no carrier. To get the message back, it must make its own copy of the carrier. This is called `coherent detection`.

### Section: The blocks
Suppressed-carrier SSB is recovered with a `product detector` followed by a `low-pass filter`.

A product detector is a product modulator used at the receiver. A `local oscillator` makes the local carrier. A low-pass filter keeps low frequencies and removes high ones.

### Section: The local carrier
The local carrier must be `synchronized` with the carrier used at the transmitter.

```text
c_LO(t) = A'c cos(2π fc t)
```

The lecture diagram writes it as `A'c cos(2π fc t + φ)`, where `φ` is a phase angle. The synchronized carrier in the formula above has no phase offset, so `φ = 0`.

### Section: What the receiver does
1. It multiplies the received SSB signal by the local carrier. The result is `v(t)`.
2. It filters out the components around `2fc`. What is left is the demodulated signal `vo(t)`.

Here is one tone to make this concrete (added example). Let `fc = 100 kHz` and send a `1 kHz` tone as USB, so the signal is at `101 kHz`. Multiplying by the `100 kHz` local carrier gives two frequencies: `101 − 100 = 1 kHz` and `101 + 100 = 201 kHz`. The low-pass filter removes `201 kHz` and keeps your `1 kHz` tone.

### Visual (optional)
- Block diagram, left to right: Modulated wave s(t) → [Product modulator] → (label v(t)) → [Low-pass filter] → Demodulated signal vo(t). A [Local oscillator] box feeds the product modulator from below, arrow labelled A'c cos(2πfc t + φ).

### Key terms
| Term | Meaning |
|------|---------|
| Coherent detection | Demodulation using a local carrier synchronized with the transmitter carrier |
| Product detector | A block that multiplies the received signal by the local carrier |
| Local oscillator | The circuit in the receiver that makes the local carrier |
| Low-pass filter | A filter that keeps low frequencies and removes high ones |

### Flash quiz
1. Which two blocks recover suppressed-carrier SSB?
   - A) A band-pass filter followed by an amplifier
   - B) A low-pass filter followed by a product modulator
   - C) A band-pass filter followed by a mixer
   - D) A product detector followed by a low-pass filter
   - answer: D
   - why: First multiply by the local carrier, then low-pass filter.
2. Why does the receiver need a local oscillator?
   - A) Because the carrier was suppressed and it needs a synchronized copy
   - B) Because it must send the missing sideband back to the transmitter
   - C) Because the low-pass filter needs a power supply signal
   - D) Because it must double the message bandwidth
   - answer: A
   - why: No carrier arrives with the signal, so the receiver creates one.
3. After multiplying, which components does the filter remove?
   - A) Those of the message
   - B) Those below the lowest message frequency only
   - C) Those around `2fc`
   - D) All components above `0 Hz`
   - answer: C
   - why: Multiplication creates a copy near `2fc`. The low-pass filter takes it out.
4. With `fc = 100 kHz`, a USB tone arrives at `103 kHz` (added example). What comes out of the low-pass filter?
   - A) 203 kHz
   - B) 3 kHz
   - C) 100 kHz
   - D) 103 kHz
   - answer: B
   - why: The products are at `3 kHz` and `203 kHz`. Only `3 kHz` passes.

---

## L6 · Recover the Message

- type: LAB
- slug: 06-recover-the-message
- minutes: 8
- xp: 25
- source pages: 8–9
- practises: L5
- goal: Trace two message tones through a coherent SSB receiver.

### Brief
You are the receiver. Follow each frequency through the product detector and the low-pass filter to find the original message tones. The numbers are new (added example).

### Starter
```text
carrier / local carrier: fc = 200 kHz (synchronized, φ = 0)
received USB signal:     components at 200.5 kHz and 202 kHz
rule: multiplying a tone at f by a carrier at fc gives tones at |f − fc| and f + fc
```

### Tasks
1. Write the local carrier formula for this receiver.
2. List the four frequencies present after the product detector.
3. Say which of them the low-pass filter keeps.
4. Now suppose the signal is LSB with one component at `197 kHz`. Which message tone comes out?

### Expected result
The formula, four frequencies, the two recovered tones, and one tone for the LSB case.

### Hints
1. Each received component gives one difference frequency and one sum frequency.
2. The frequencies near `2fc = 400 kHz` are the ones to remove.

### Solution
```text
c_LO(t) = A'c cos(2π · 200000 t)

200.5 kHz → 0.5 kHz and 400.5 kHz
202 kHz   → 2 kHz   and 402 kHz

low-pass filter keeps: 0.5 kHz and 2 kHz

LSB case: 197 kHz → 3 kHz and 397 kHz → output 3 kHz
```
The difference frequencies are the message tones. The sum frequencies sit around `2fc`, so the filter removes them.

---

## L7 · Frequency Translation

- type: LESSON
- slug: 07-frequency-translation
- minutes: 7
- xp: 15
- source pages: 10
- goal: After this page you can move a signal to a new carrier frequency and pick the local frequency for it.

### Intro
Sometimes a signal is already modulated, but it sits at the wrong carrier frequency. `Frequency translation` moves it from carrier `f1` to carrier `f2`.

### Section: What stays the same
The move keeps the message and the bandwidth. Only the position of the signal on the frequency axis changes.

### Section: The mixer
A `mixer` does the job. It is made of a product modulator and a band-pass filter. First it multiplies the signal by a local oscillator wave.

```text
s'(t) = A_LO s1(t) cos(2π fl t)
```

- `s1(t)` is the incoming signal, with carrier `f1`.
- `A_LO` is the amplitude of the local oscillator.
- `fl` is the `local frequency`.

The band-pass filter then selects the output you want.

### Section: Up or down
| Conversion | Selected output carrier | Required local frequency |
|------------|-------------------------|--------------------------|
| Upconversion | `f2 = f1 + fl` | `fl = f2 − f1` |
| Downconversion | `f2 = f1 − fl` | `fl = f1 − f2` |

`Upconversion` moves the signal to a higher carrier. `Downconversion` moves it to a lower one.

For example, to move a signal from `600 kHz` to `800 kHz`, you need `fl = 200 kHz` (added example). The multiplication gives `800 kHz` and `400 kHz`, and the filter keeps `800 kHz`.

### Visual (optional)
- steps: s1(t) at f1 → [Product modulator, fed by local oscillator at fl] → [Band-pass filter] → s2(t) at f2
- table: the upconversion and downconversion table above
- caption: "Same message, same bandwidth, new carrier."

### Key terms
| Term | Meaning |
|------|---------|
| Frequency translation | Moving a modulated signal from one carrier frequency to another |
| Mixer | A product modulator followed by a band-pass filter |
| fl | The local frequency used by the mixer |
| Upconversion | Moving to a higher carrier |
| Downconversion | Moving to a lower carrier |

### Flash quiz
1. What does frequency translation change?
   - A) The message
   - B) The bandwidth
   - C) The carrier frequency
   - D) The message and the bandwidth
   - answer: C
   - why: The signal moves from `f1` to `f2`, and its message and bandwidth are preserved.
2. Which two blocks make a mixer?
   - A) A product modulator and a band-pass filter
   - B) A low-pass filter and an oscillator only
   - C) Two band-pass filters
   - D) An adder and a low-pass filter
   - answer: A
   - why: The modulator multiplies, and the band-pass filter selects the wanted output.
3. You move a signal from `f1 = 500 kHz` to `f2 = 1200 kHz` (added example). What is `fl`?
   - A) 1700 kHz
   - B) 700 kHz
   - C) 500 kHz
   - D) 1200 kHz
   - answer: B
   - why: This is upconversion, so `fl = f2 − f1 = 700 kHz`.
4. Which formula gives the local frequency for downconversion?
   - A) `fl = f1 + f2`
   - B) `fl = f2 − f1`
   - C) `fl = 2 f1`
   - D) `fl = f1 − f2`
   - answer: D
   - why: In downconversion `f2 = f1 − fl`, so `fl = f1 − f2`.

---

## L8 · Choose the Local Frequency

- type: LAB
- slug: 08-choose-the-local-frequency
- minutes: 8
- xp: 25
- source pages: 10
- practises: L7
- goal: Set up a mixer for upconversion and downconversion.

### Brief
You will choose the local oscillator frequency for some mixers and say which output the band-pass filter must keep. The numbers are new (added example).

### Starter
```text
Job A: move a signal from f1 = 100 kHz  to f2 = 455 kHz
Job B: move a signal from f1 = 1000 kHz to f2 = 455 kHz
Job C: a signal at f1 = 2000 kHz is multiplied with fl = 500 kHz
The signal in every job has a bandwidth of 10 kHz.
```

### Tasks
1. For Job A, say if it is upconversion or downconversion and find `fl`.
2. For Job B, do the same.
3. For Job C, list both carrier frequencies that come out of the multiplication.
4. For Job C, say which one the filter keeps for upconversion and which for downconversion.
5. State the bandwidth of the signal after mixing.

### Expected result
Two local frequencies with their conversion type, two output carriers for Job C, and the output bandwidth.

### Hints
1. Compare `f2` with `f1` first. Higher means up, lower means down.
2. Multiplication gives carriers at `f1 + fl` and `f1 − fl`.

### Solution
```text
Job A: upconversion,   fl = 455 − 100  = 355 kHz
Job B: downconversion, fl = 1000 − 455 = 545 kHz
Job C: outputs at 2000 + 500 = 2500 kHz and 2000 − 500 = 1500 kHz
       upconversion keeps 2500 kHz, downconversion keeps 1500 kHz
Bandwidth after mixing: 10 kHz
```
The mixer changes where the signal sits. It does not change the bandwidth or the message.

---

## L9 · Why Use VSB

- type: LESSON
- slug: 09-why-use-vsb
- minutes: 5
- xp: 10
- source pages: 11
- goal: After this page you can explain why some messages suit neither SSB nor DSB-SC well.

### Intro
SSB saves bandwidth, but it does not suit every message. Some `wideband` messages (messages that cover a wide range of frequencies) have important content close to `0 Hz`. Video signals and certain data waveforms are examples.

### Section: The problem with SSB
When a message reaches down close to zero, there is very little energy gap around the carrier. The two sidebands almost touch. Separating them with a filter becomes difficult.

### Section: The problem with DSB-SC
DSB-SC avoids that filter, but it needs a bandwidth of `2W`. For a wideband message, that can be too much.

### Section: The compromise
`Vestigial-sideband modulation` (`VSB`) sits between the two in bandwidth.

It allows a practical filter transition, meaning the filter can change gradually from passing to rejecting. It also keeps the important low-frequency information of the message.

### Visual (optional)
- table: columns SCHEME | BANDWIDTH | PROBLEM FOR WIDEBAND MESSAGES. Rows: SSB | W | Sidebands hard to separate near the carrier. DSB-SC | 2W | Can be too much bandwidth. VSB | between W and 2W | Compromise
- caption: "VSB: a gentle filter in return for a little extra bandwidth."

### Key terms
| Term | Meaning |
|------|---------|
| Wideband message | A message that covers a wide range of frequencies |
| VSB | Vestigial-sideband modulation, a compromise between SSB and DSB-SC |
| Filter transition | The range where a filter changes from passing to rejecting |

### Flash quiz
1. Why is SSB hard to use for a video signal?
   - A) Video signals have no sidebands
   - B) Video signals need the carrier to be removed twice
   - C) There is little energy gap around the carrier, so the sidebands are hard to separate
   - D) SSB needs a bandwidth of `2W`
   - answer: C
   - why: Important content near `0 Hz` puts the two sidebands very close to each other.
2. What is the drawback of DSB-SC for a wideband message?
   - A) It needs `2W` of bandwidth, which can be excessive
   - B) It loses all low frequencies
   - C) It needs a very sharp filter to separate the sidebands
   - D) It sends only a vestige of the message
   - answer: A
   - why: Both full sidebands are sent.
3. Which of these is given as a message with important frequencies close to zero?
   - A) A single tone at 100 kHz
   - B) A video signal
   - C) A local carrier
   - D) A band from 300 Hz to 3400 Hz
   - answer: B
   - why: Video signals and certain data waveforms are the examples.
4. What does VSB allow?
   - A) A bandwidth smaller than `W`
   - B) Transmission with no filter at all
   - C) Removing the low frequencies of the message
   - D) A practical filter while keeping low-frequency information
   - answer: D
   - why: That is the reason VSB exists.

---

## L10 · The Vestige and Bandwidth

- type: LESSON
- slug: 10-the-vestige-and-bandwidth
- minutes: 6
- xp: 15
- source pages: 12, 14
- goal: After this page you can describe what VSB transmits and calculate its bandwidth.

### Intro
A `vestige` is a small part that is left over. That is where VSB gets its name.

### Section: What VSB sends
VSB transmits:

- Almost all of one sideband.
- A small portion, or `vestige`, of the other sideband.

### Section: The bandwidth
```text
B_T = W + fv
```

- `B_T` is the transmission bandwidth.
- `W` is the highest message frequency.
- `fv` is the width of the kept vestige.

The spectrum figure in the lecture writes the message bandwidth as `B` in place of `W`, so it shows `B + fv`. They mean the same thing.

For example, with `W = 5 MHz` and `fv = 1 MHz`, the VSB bandwidth is `6 MHz` (added example). SSB would need `5 MHz` and DSB-SC `10 MHz`.

### Section: Where it sits
When the upper sideband is the one kept, the positive-frequency part of the spectrum runs from `fc − fv` to `fc + W`.

### Visual (optional)
- One positive frequency axis with marks fc − fv, fc, fc + W. A shape that rises gently from zero at fc − fv, through fc, then falls to zero at fc + W. Arrows above: "fv" (vestige, from fc − fv to fc) and "W" (from fc to fc + W). Arrow below: "VSB bandwidth = W + fv".

### Key terms
| Term | Meaning |
|------|---------|
| Vestige | The small kept portion of the second sideband |
| fv | Width of the vestige |
| B_T | Transmission bandwidth |

### Flash quiz
1. What does VSB transmit?
   - A) Both sidebands in full
   - B) Almost all of one sideband and a vestige of the other
   - C) Only one sideband and the full carrier
   - D) A vestige of each sideband
   - answer: B
   - why: One sideband is nearly complete, and only a small part of the other is kept.
2. `W = 4 MHz` and `fv = 0.5 MHz` (added example). What is `B_T`?
   - A) 3.5 MHz
   - B) 8 MHz
   - C) 2 MHz
   - D) 4.5 MHz
   - answer: D
   - why: `B_T = W + fv = 4.5 MHz`.
3. In `B_T = W + fv`, what is `fv`?
   - A) The width of the retained vestige
   - B) The carrier frequency
   - C) The highest message frequency
   - D) The local oscillator frequency
   - answer: A
   - why: `fv` measures how much of the second sideband is kept.
4. The upper sideband is kept. Where does the positive-frequency VSB spectrum begin?
   - A) At `fc + W`
   - B) At `fc`
   - C) At `fc − fv`
   - D) At `fc − W`
   - answer: C
   - why: The vestige reaches `fv` below the carrier.

---

## L11 · Shape a VSB Signal

- type: LESSON
- slug: 11-shape-a-vsb-signal
- minutes: 8
- xp: 20
- source pages: 13–14
- goal: After this page you can explain how a sideband-shaping filter makes a VSB signal.

### Intro
VSB is generated much like SSB. You make DSB-SC first. The difference is in the filter.

### Section: Two stages
A product modulator, followed by a `sideband-shaping filter`. A local oscillator gives the carrier `c(t) = Ac cos(2π fc t)`.

First, make DSB-SC.

```text
s_DSB(t) = Ac m(t) cos(2π fc t)
```

Then pass it through a band-pass filter with response `H(f)`. The `response` tells how much of each frequency the filter lets through.

### Section: The spectrum
A `spectrum` shows which frequencies a signal contains. `M(f)` is the spectrum of the message `m(t)`.

```text
S_VSB(f) = (Ac / 2) [M(f − fc) + M(f + fc)] H(f)
```

- `M(f − fc)` is the message spectrum moved up to `+fc`.
- `M(f + fc)` is the message spectrum moved down to `−fc`.
- `H(f)` then shapes the result.

### Section: The job of the filter
The filter:

- Keeps most of the selected sideband.
- Allows a vestige of the opposite sideband.
- Shapes the two parts so the message can be recovered without `amplitude distortion` (some message frequencies coming out stronger or weaker than they should).

### Section: Compare the spectra
Picture the four spectra one under another.

1. Message: one hump from `−B` to `B`, centred on `0`.
2. DSB: two full humps, centred on `−fc` and `+fc`.
3. SSB: only the outer half of each hump, cut sharply at `−fc` and `+fc`.
4. VSB: the outer half plus a small vestige on the inner side of the carrier.

### Visual (optional)
- Block diagram: m(t) → [Product Modulator] → (label "DSB-SC wave") → [Sideband Shaping Filter] → "VSB-SC wave". A [Local Oscillator] box feeds the modulator from below, arrow labelled c(t) = Ac cos(2πfc t).
- Four stacked spectrum plots, each with axis f:
  (a) M(f): hump from −B to B.
  (b) S_DSB(f): full humps centred on −fc and fc.
  (c) S_SSB(f): half humps outside −fc and fc, with vertical edges at ±fc.
  (d) S_VSB(f): on the positive side, a smooth roll-off from fc down to fc − fv, the sideband up to fc + B; the negative side is its mirror image. Label "VSB bandwidth = B + fv".

### Key terms
| Term | Meaning |
|------|---------|
| Sideband-shaping filter | The filter that turns DSB-SC into VSB |
| H(f) | Frequency response of the filter |
| M(f) | Spectrum of the message |
| Amplitude distortion | Unequal changes in the strength of message frequencies |

### Flash quiz
1. What comes first when you generate VSB this way?
   - A) Making a DSB-SC signal
   - B) Low-pass filtering the carrier
   - C) Removing the low message frequencies
   - D) Adding a large carrier to the message
   - answer: A
   - why: The product modulator makes DSB-SC, and the filter then shapes it.
2. In `S_VSB(f)`, what does `H(f)` stand for?
   - A) The message spectrum
   - B) The carrier amplitude
   - C) The frequency response of the filter
   - D) The width of the vestige
   - answer: C
   - why: `H(f)` describes how the filter treats each frequency.
3. What does the term `M(f − fc)` describe?
   - A) The message spectrum moved to `−fc`
   - B) The message spectrum moved to `+fc`
   - C) The filter moved to `fc`
   - D) The carrier with its frequency removed
   - answer: B
   - why: `M(f − fc)` centres the message spectrum on `+fc`.
4. How is the VSB filter different from an ideal SSB cut?
   - A) It removes both sidebands
   - B) It passes both sidebands in full
   - C) It works on the message before modulation
   - D) It lets a vestige of the opposite sideband through
   - answer: D
   - why: VSB keeps a small part of the second sideband and shapes it for distortion-free recovery.

---

## L12 · Plan a VSB Channel

- type: LAB
- slug: 12-plan-a-vsb-channel
- minutes: 9
- xp: 30
- source pages: 11–14
- practises: L9, L10, L11
- goal: Compare DSB-SC, SSB and VSB for a wideband message and size the VSB channel.

### Brief
You have a video-like message with content close to `0 Hz`. Compare the three schemes and work out where the VSB signal sits. The numbers are new (added example).

### Starter
```text
message highest frequency: W  = 4 MHz
vestige width:             fv = 0.75 MHz
carrier frequency:         fc = 50 MHz
kept sideband:             upper
```

### Tasks
1. Find the bandwidth for DSB-SC, SSB and VSB.
2. Find how much bandwidth VSB saves compared with DSB-SC, and how much extra it uses compared with SSB.
3. Find the positive-frequency range of the VSB signal.
4. Explain in one sentence why you would not choose SSB here.
5. Another system has `W = 5 MHz` and a VSB bandwidth of `6.25 MHz`. Find `fv`.

### Expected result
Three bandwidths, a saving and an extra cost, one frequency range, a short reason, and one vestige width.

### Hints
1. Use `2W` for DSB-SC, `W` for SSB and `W + fv` for VSB.
2. With the upper sideband kept, the range is `fc − fv` to `fc + W`.

### Solution
```text
DSB-SC: 2 × 4       = 8 MHz
SSB:    4 MHz
VSB:    4 + 0.75    = 4.75 MHz

saving vs DSB-SC: 8 − 4.75    = 3.25 MHz
extra vs SSB:     4.75 − 4    = 0.75 MHz

VSB range: 50 − 0.75 to 50 + 4 = 49.25 MHz to 54 MHz

fv = 6.25 − 5 = 1.25 MHz
```
SSB is a poor choice because the message reaches close to `0 Hz`, so there is little gap for a filter to separate the sidebands. VSB gives the filter room for only `0.75 MHz` of extra bandwidth.
