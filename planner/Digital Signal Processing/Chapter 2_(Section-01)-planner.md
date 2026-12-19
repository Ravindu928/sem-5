---
module: Digital Signal Processing
module_slug: digital-signal-processing
lesson: Chapter 2_(Section-01)
lesson_slug: chapter-2-section-01
lesson_title: Digital Signal Processing Fundamentals
chapter_number: 2
source: class material/Digital Signal Processing/Chapter 2_(Section-01).pdf
source_pages: 31
sub_lesson_count: 22
created: 2026-12-19
---

# Ch2 · Digital Signal Processing Fundamentals

## Overview
This chapter follows a signal through a digital signal processing system: filter it, sample it, quantise it, process it and turn it back into an analogue signal. It also covers the Fourier transform, the spectrum of a sampled signal and aliasing. After it, you can calculate quantisation noise, choose a sampling rate, find aliased frequencies and explain how a signal is recovered.

Source: the lecture notes prepared by Professor Eliathamby Ambikairajah (UNSW), modified and delivered by Dr. T. Thiruvaran. The contents page lists a "Problem Sheet 2", but it is not in the PDF, so it is not planned here.

Build notes for the web developer:
- Page references are PDF page numbers (1–31). The number printed at the foot of each page is the PDF page number plus 18.
- Square brackets such as `x[n]` mean discrete time. Round brackets such as `x(t)` mean continuous time. Keep them exactly as written.
- Discrete-time plots are "stem plots": a vertical line from the axis to a dot at each integer `n`.
- `ω` is analogue frequency in radians per second, `θ` is digital frequency in radians per sample, `ΔV` is the quantisation step size.
- Where an error in the source PDF has been fixed or flagged, the page says so in a short "Note". Keep these notes on the page.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | Why Use DSP                    | LESSON | 4   | 10 | 2–3          | 01-why-use-dsp |
| L2  | The DSP Signal Chain           | LESSON | 7   | 15 | 3–4          | 02-the-dsp-signal-chain |
| L3  | Sample, Quantise, Encode       | LESSON | 6   | 15 | 5, 8         | 03-sample-quantise-encode |
| L4  | Quantiser Types and Codes      | LESSON | 7   | 18 | 6–7          | 04-quantiser-types-and-codes |
| L5  | Step Size and Error            | LESSON | 7   | 18 | 6, 8–9       | 05-step-size-and-error |
| L6  | Quantisation Noise and SQNR    | LESSON | 8   | 20 | 10–11        | 06-quantisation-noise-and-sqnr |
| L7  | Six Decibels Per Bit           | LESSON | 6   | 15 | 12           | 07-six-decibels-per-bit |
| L8  | Measure a Quantiser            | LAB    | 10  | 30 | 8–13         | 08-measure-a-quantiser |
| L9  | The Fourier Transform          | LESSON | 7   | 18 | 13–14        | 09-the-fourier-transform |
| L10 | Common Transform Pairs         | LESSON | 7   | 18 | 15–17        | 10-common-transform-pairs |
| L11 | Practise Fourier Transforms    | LAB    | 9   | 25 | 13–17        | 11-practise-fourier-transforms |
| L12 | Spectrum of a Sampled Signal   | LESSON | 8   | 20 | 17–18        | 12-spectrum-of-a-sampled-signal |
| L13 | Aliasing and Nyquist           | LESSON | 8   | 20 | 19–21        | 13-aliasing-and-nyquist |
| L14 | Find the Nyquist Rate          | LESSON | 7   | 18 | 22–23        | 14-find-the-nyquist-rate |
| L15 | Find Aliased Frequencies       | LESSON | 8   | 20 | 20, 23–25    | 15-find-aliased-frequencies |
| L16 | Sketch Aliased Spectra         | LESSON | 8   | 20 | 22, 26       | 16-sketch-aliased-spectra |
| L17 | Solve Aliasing Problems        | LAB    | 10  | 30 | 21–26        | 17-solve-aliasing-problems |
| L18 | Digital to Analogue            | LESSON | 5   | 12 | 27–28        | 18-digital-to-analogue |
| L19 | Aperture Distortion            | LESSON | 8   | 20 | 28–29        | 19-aperture-distortion |
| L20 | The Reconstruction Filter      | LESSON | 4   | 10 | 30           | 20-the-reconstruction-filter |
| L21 | Calculate Bit Rates            | LESSON | 6   | 15 | 30–31        | 21-calculate-bit-rates |
| L22 | Recover the Signal             | LAB    | 10  | 30 | 27–30        | 22-recover-the-signal |

---

## L1 · Why Use DSP

- type: LESSON
- slug: 01-why-use-dsp
- minutes: 4
- xp: 10
- source pages: 2–3
- goal: After this page you can name where DSP is used and give its main advantages.

### Intro
**Digital Signal Processing (DSP)** is a fast-growing technology for scientists and engineers. The digital signal processing revolution started in the 1990s, with a consumer boom in digital audio and telecommunications and wide use in industry.

### Section: Why it spread
Digital signal processors became cheap. Manufacturers now produce plug-in DSP boards for PCs, with high-level tools to control them.

### Section: Where it is used
- **Medicine:** recording, analysing and interpreting ECG (heart) signals.
- **Hearing:** audiologists and speech therapists test a person's hearing, then use DSP hearing-aid filtering.
- **Music:** spectrum analysers, digital filtering and sampling conversion filters. The professional music industry is one of the biggest users of DSP.
- **Also:** control and power systems, biomedical engineering, test and measurement, automotive engineering, telecommunications, mobile communication, speech analysis and synthesis, audio and video processing, seismic, radar and sonar processing, and neural computing.

### Section: The advantages
- High reliability and reproducibility (you get the same result every time).
- Flexibility and programmability.
- No **component drift** problem (analogue parts slowly change their values; digital processing does not).
- Compressed storage.

DSP hardware is programmable. You change what it does by changing the software.

### Visual (optional)
- table: columns FIELD | DSP JOB; rows: medicine | ECG analysis; hearing | hearing tests and hearing-aid filtering; music | spectrum analysis and filtering.
- four small cards, one per advantage.

### Key terms
| Term | Meaning |
|------|---------|
| DSP | Digital Signal Processing: working on signals in digital form. |
| Component drift | The slow change in the values of analogue parts. |
| Programmable | Its job can be changed through software. |

### Flash quiz
1. Which of these is an advantage of DSP given in this chapter?
   - A) No need to sample the signal
   - B) No component drift problem
   - C) No error of any kind
   - D) No need for any hardware
   - answer: B
   - why: The listed advantages are reliability and reproducibility, programmability, no component drift and compressed storage.
2. How do you change the function of DSP hardware?
   - A) Replace its resistors
   - B) Increase its supply voltage
   - C) Modify the software
   - D) Add more capacitors
   - answer: C
   - why: DSP hardware allows programmable operations through software.
3. What helped DSP spread into PCs and industry?
   - A) Low-cost digital signal processors
   - B) The end of analogue signals
   - C) Larger capacitors
   - D) A ban on analogue filters
   - answer: A
   - why: Cheap processors led to plug-in DSP boards and tools.
4. In medicine, DSP is widely used to analyse which signals?
   - A) Radar
   - B) Seismic
   - C) Sonar
   - D) ECG
   - answer: D
   - why: DSP systems record, analyse and interpret ECG signals.

---

## L2 · The DSP Signal Chain

- type: LESSON
- slug: 02-the-dsp-signal-chain
- minutes: 7
- xp: 15
- source pages: 3–4
- goal: After this page you can draw the blocks of a DSP system and say what each one does.

### Intro
An analogue system takes an analogue signal in and gives an analogue signal out. A DSP system does the same job, but does the processing on numbers in the middle.

### Section: The analogue way
In an analogue system, the input is `x(t) = s(t) + n(t)`.

```text
x(t) : incoming analogue signal
s(t) : desired analogue signal
n(t) : noise
```

An analogue signal processor, for example a **low-pass filter** (it keeps low frequencies and cuts high ones), gives an output `ŝ(t) ≈ s(t)`. The hat means "estimate".

### Section: The digital way
A digital system is an alternative way to process the analogue signal.

```text
x(t) → [anti-aliasing filter] → xa(t) → [A/D] → x[n] → [DSP] → s[n] → [D/A] → [reconstruction filter] → s(t)
```

`xa(t)` is the low-pass filtered signal. `x[n]` and `s[n]` are **discrete-time** signals. The sampling frequency is `fs = 1/T`, where `T` is the sampling period.

### Section: What each block does
| Block | Function |
|-------|----------|
| Anti-aliasing filter (cutoff `fc = fs/2`) | Limits the band of the analogue input before digitising, to reduce **aliasing** (see "Aliasing and Nyquist"). |
| Analogue-to-digital (A/D) converter | Converts the analogue input into a digital signal by sampling (`fs = 1/T`). |
| Digital signal processor | The heart of the system. Processes the digital signal by pre-defined rules. |
| Digital-to-analogue (D/A) converter | Converts the digital signal back to analogue by **interpolating** (filling in between the samples). |
| Reconstruction filter (cutoff `fc = fs/2`) | Smooths the D/A output and removes unwanted high frequencies. It is the same as the pre-filter. |

### Section: Inside the processor
The processor may run one of many DSP algorithms. For example, a digital low-pass filter maps the input `x[n]` to the output `s[n]`.

Note: the notes number both the analogue block diagram and the digital one "Figure 2.1".

### Visual (optional)
- steps: block diagram of the five blocks in the chain above, with the signal name on each arrow. Clicking a block shows its function.
- small sketch beside each filter: a low-pass response, 0 dB at low frequency, -3 dB at `fs/2`.

### Key terms
| Term | Meaning |
|------|---------|
| Low-pass filter | A filter that keeps low frequencies and reduces high ones. |
| Anti-aliasing filter | The analogue pre-filter in front of the A/D converter. |
| A/D converter | Turns an analogue signal into a digital one. |
| D/A converter | Turns a digital signal into an analogue one. |
| Reconstruction filter | The analogue filter after the D/A converter. |

### Flash quiz
1. Which block comes directly before the A/D converter?
   - A) Reconstruction filter
   - B) D/A converter
   - C) Digital signal processor
   - D) Anti-aliasing filter
   - answer: D
   - why: The signal is band-limited before it is digitised.
2. What is the cutoff frequency of the anti-aliasing filter in this chain?
   - A) `fs/2`
   - B) `fs`
   - C) `2fs`
   - D) `1/fs`
   - answer: A
   - why: Table 2.1 gives `fc = fs/2`.
3. In `x(t) = s(t) + n(t)`, what is `n(t)`?
   - A) The sample number
   - B) The desired signal
   - C) The noise
   - D) The filter output
   - answer: C
   - why: `s(t)` is the desired signal and `n(t)` is the noise added to it.
4. What does the reconstruction filter do?
   - A) Samples the signal
   - B) Smooths the D/A output and removes unwanted high frequencies
   - C) Encodes samples into bits
   - D) Runs the DSP algorithm
   - answer: B
   - why: It is the last block and cleans up the staircase from the D/A converter.

---

## L3 · Sample, Quantise, Encode

- type: LESSON
- slug: 03-sample-quantise-encode
- minutes: 6
- xp: 15
- source pages: 5, 8
- goal: After this page you can describe the three steps of analogue-to-digital conversion.

### Intro
Before any DSP algorithm can run, the signal must be in digital form. The A/D converter does this in three steps.

### Section: The three steps
1. **Sample.** The band-limited signal is sampled. This gives a discrete-time signal.
2. **Quantise.** The amplitude of each sample is rounded to one of `2^B` levels. `B` is the number of bits used for one sample.
3. **Encode.** Each level is written as a binary word `B` bits long.

### Section: Sample and hold
The first block is **sample and hold (S/H)**. It takes a snapshot of the analogue signal every `T` seconds. Then it holds that value constant for `T` seconds, until the next snapshot.

```text
xa(t) → [Sample & Hold] → [B-bit Quantiser] → [Encoder (logic circuit)] → x[n]  (B bits)
```

### Section: A 3-bit example
With `B = 3` there are `2^3 = 8` levels, numbered 0 to 7. In the table, MSB is the most significant bit and LSB is the least significant bit.

```text
n       :  1    2    3    4    5    6    7    8    9
level   :  3    6    7    6    4    4    5    4    3
code    : 011  110  111  110  100  100  101  100  011
```

### Visual (optional)
- steps: sample → quantise → encode
- plot (Figure 2.3): a smooth sine-like curve with the staircase output of the sample and hold on top, horizontal dotted quantisation levels, and `T` marked as one step width.
- two stacked plots (Figure 2.4), `n` from 1 to 9, level 0 to 7: top, a smooth curve with dots at about 3, 5.7, 7, 6, 3.7, 3.9, 5, 4, 3; bottom, stem plot at the quantised levels with the 3-bit code under each stem.

### Key terms
| Term | Meaning |
|------|---------|
| Sample and hold | Takes a value every `T` seconds and holds it until the next one. |
| Quantisation | Assigning each sample to one of a fixed set of levels. |
| Encoding | Writing each level as a binary word. |
| `B` | Number of bits per sample. |

### Flash quiz
1. What is the correct order of the A/D steps?
   - A) Quantise, sample, encode
   - B) Encode, sample, quantise
   - C) Sample, quantise, encode
   - D) Sample, encode, quantise
   - answer: C
   - why: You first pick the times, then the levels, then write the levels in bits.
2. How many levels does a `B`-bit quantiser have?
   - A) `2^B`
   - B) `2B`
   - C) `B^2`
   - D) `B`
   - answer: A
   - why: `B` bits can form `2^B` different words.
3. What does the sample and hold block do between two snapshots?
   - A) Follows the analogue signal exactly
   - B) Holds the last value constant
   - C) Sets the output to zero
   - D) Doubles the last value
   - answer: B
   - why: It holds the value for `T` seconds until the next snapshot.
4. With 3 bits, what is the code for level 5?
   - A) `110`
   - B) `011`
   - C) `100`
   - D) `101`
   - answer: D
   - why: 5 in 3-bit binary is `101`.

---

## L4 · Quantiser Types and Codes

- type: LESSON
- slug: 04-quantiser-types-and-codes
- minutes: 7
- xp: 18
- source pages: 6–7
- goal: After this page you can tell a mid-riser from a mid-tread quantiser and read two's complement codes.

### Intro
A quantiser is a staircase. The analogue value goes in along the horizontal axis, and a fixed level comes out on the vertical axis.

### Section: Two types of quantiser
- **Mid-riser:** used when the number of levels `L` is even. There is no output level at zero. The staircase has a jump (a riser) at zero input. The outputs are `±Δ/2`, `±3Δ/2`, `±5Δ/2`, …
- **Mid-tread:** there is an output level at zero. The staircase has a flat step (a tread) around zero. The outputs are `0`, `±Δ`, `±2Δ`, …

Here `Δ` is the step size. If nothing is mentioned, assume **mid-tread**.

Note: the figure in the notes labels the mid-tread case "L = odd", but its drawing uses 8 three-bit codes, which is an even number of levels.

### Section: A bipolar 4-bit converter
**Bipolar** means the input can be positive or negative. A 4-bit A/D converter can use **two's complement** codes. The first bit is 0 for positive values and 1 for negative values. This is the middle part of its linear (equal-step) staircase.

```text
level :   5     4     3     2     1     0
code  : 0101  0100  0011  0010  0001  0000 (added)

level :  -1    -2    -3    -4    -5
code  : 1111  1110  1101  1100  1011
```

The figure shows levels -5 to 5 only. It does not print the code for level 0; `0000` is added here.

### Visual (optional)
- two staircase plots side by side: "Mid-riser" with a jump at x = 0 and outputs ±Δ/2, ±3Δ/2, ±5Δ/2, ±7Δ/2; "Mid-tread" with a flat step through x = 0 and outputs 0, ±Δ, ±2Δ, ±3Δ.
- staircase of the 4-bit converter, x axis "Analogue signal", y axis "digital", levels -5 to 5 with their codes and the first bit in bold.
- caption: "Riser: jumps at zero. Tread: flat at zero."

### Key terms
| Term | Meaning |
|------|---------|
| Mid-riser | A quantiser with a jump at zero input and no zero output. |
| Mid-tread | A quantiser with a flat step at zero, so zero is an output. |
| Bipolar | Handles both positive and negative inputs. |
| Two's complement | A binary code for signed whole numbers. |

### Flash quiz
1. Which quantiser has an output level of exactly zero?
   - A) Mid-riser
   - B) Mid-tread
   - C) Neither type
   - D) Only a 1-bit mid-riser
   - answer: B
   - why: A mid-tread quantiser has a flat step around zero.
2. No quantiser type is mentioned in a question. Which do you assume?
   - A) Mid-tread
   - B) Mid-riser
   - C) Logarithmic
   - D) Unipolar
   - answer: A
   - why: The notes say to assume mid-tread.
3. In the 4-bit two's complement converter, what is the code for -3?
   - A) `0011`
   - B) `1011`
   - C) `1100`
   - D) `1101`
   - answer: D
   - why: The figure shows `1101` for level -3.
4. In these two's complement codes, what does a first bit of 1 tell you?
   - A) The value is positive
   - B) The value is zero
   - C) The value is negative
   - D) The value is out of range
   - answer: C
   - why: Negative levels start with 1.

---

## L5 · Step Size and Error

- type: LESSON
- slug: 05-step-size-and-error
- minutes: 7
- xp: 18
- source pages: 6, 8–9
- goal: After this page you can calculate the resolution of an A/D converter and the size of its quantisation error.

### Intro
Quantisation assigns each sample to one of `2^B` values. This introduces an error that cannot be removed.

### Section: Step size
The gap between two levels is the **quantisation step size**, or **resolution**, `ΔV`.

```text
ΔV = V / (2^B - 1)  ≈  V / 2^B

V : peak-to-peak amplitude
B : number of bits
```

The approximation holds when `B` is large (say more than 10 bits). The step is also the value of one **least significant bit (LSB)**.

If the voltage goes from `-mp` to `mp` and there are `L` levels, the step is drawn as `2mp / L`.

For a sine wave of amplitude `A`, the peak-to-peak value is `2A`, so `ΔV ≈ 2A / 2^B`.

### Section: Example
A 12-bit bipolar A/D converter has an input range of ±10 V.

```text
ΔV = 20 V / (2^12 - 1) = 4.9 mV
levels = 2^12 = 4096
+10 V → 0111 1111 1111
-10 V → 1000 0000 0000
```

### Section: Quantisation error
The **quantisation error** is the actual amplitude minus the quantised amplitude.

```text
e[n] = A - Aq
```

A sample is rounded up or down to the nearest level, so the error is at most half a step:

```text
-ΔV/2 ≤ e[n] ≤ ΔV/2
```

It is normally assumed to be random and **uniformly distributed** (every value in the range is equally likely) with zero mean.

Note: a box in the notes writes "e = ΔV/2". That is the largest size of the error, not the error of every sample.

### Visual (optional)
- number line: three levels `n-1`, `n`, `n+1`, spaced `ΔV`, dashed halfway lines, a sample `v` just above level `n`, and `ΔV/2` marked.
- plot: a smooth input curve, the staircase A/D output over it, and the small saw-tooth "quantisation error" trace underneath.
- an interactive slider for `B` showing `ΔV` would suit this page.

### Key terms
| Term | Meaning |
|------|---------|
| Resolution `ΔV` | The gap between neighbouring levels. |
| LSB | Least significant bit; one LSB is worth one step. |
| Quantisation error | `e[n] = A - Aq`. |
| Peak-to-peak | The distance from the lowest value to the highest. |

### Flash quiz
1. Which formula gives the step size of a `B`-bit converter with peak-to-peak range `V`?
   - A) `V · (2^B - 1)`
   - B) `V / (2B)`
   - C) `V / (2^B - 1)`
   - D) `2^B / V`
   - answer: C
   - why: The range is divided into `2^B - 1` gaps.
2. A 12-bit converter covers ±10 V. What is its resolution?
   - A) About 4.9 mV
   - B) About 2.4 mV
   - C) About 9.8 mV
   - D) About 1.7 V
   - answer: A
   - why: `20 / 4095` V is about 4.9 mV.
3. What is the largest size of the quantisation error when samples are rounded to the nearest level?
   - A) `ΔV`
   - B) `ΔV/2`
   - C) `2ΔV`
   - D) `ΔV/12`
   - answer: B
   - why: No sample is more than half a step from a level.
4. (added example) The actual amplitude is 2.37 V and the quantised amplitude is 2.40 V. What is `e[n]`?
   - A) 0.03 V
   - B) 4.77 V
   - C) 0 V
   - D) -0.03 V
   - answer: D
   - why: `e[n] = A - Aq = 2.37 - 2.40 = -0.03`.

---

## L6 · Quantisation Noise and SQNR

- type: LESSON
- slug: 06-quantisation-noise-and-sqnr
- minutes: 8
- xp: 20
- source pages: 10–11
- goal: After this page you can find the quantisation noise power and the SQNR of a signal.

### Intro
The quantisation error acts like noise added to your signal. You can measure how strong it is.

### Section: Noise power
The error is uniform between `-ΔV/2` and `ΔV/2`. So its **probability density function** (how likely each value is) is flat: `P(e) = 1/ΔV`.

The noise power, or **variance** `σe²`, is:

```text
σe² = ∫ e² P(e) de                  from -ΔV/2 to ΔV/2
    = (1/ΔV) [ e³/3 ]               from -ΔV/2 to ΔV/2
    = ΔV² / 12
```

This is for **uniform quantisation**, where all steps have the same size.

### Section: SQNR
The **signal-to-quantisation noise ratio (SQNR)** is signal power divided by noise power.

```text
SQNR = Pin / PN

Pin = (1/N) Σ x²[n]                  (n = 1 … N)
PN  = (1/N) Σ e²[n]     or     σe² = ΔV²/12

SQNR(dB) = 10 log (Pin / PN) = 10 log ( Σ x²[n] / Σ e²[n] )
```

`log` here is base 10, and `dB` means decibels.

(added example) If `Pin = 1` and `PN = 0.01`, then SQNR is `10 log 100 = 20 dB`.

### Section: In terms of range and levels
The **dynamic range** of the signal is `R = max x[n] - min x[n]`. With `L` levels, `ΔV = R / L`. Put this into `ΔV²/12`:

```text
SQNR(dB) = 10 log ( 12 Pin L² / R² )
         = 10 log Pin + 20 log L + 10 log 12 - 20 log R
```

### Visual (optional)
- plot: a flat rectangle `P(e)` of height `1/ΔV` from `-ΔV/2` to `ΔV/2`.
- token-breakdown: `10 log Pin` = signal power | `+20 log L` = more levels help (highlight) | `+10 log 12` = from the noise formula | `-20 log R` = wider range

### Key terms
| Term | Meaning |
|------|---------|
| Variance `σe²` | The noise power of the zero-mean error, `ΔV²/12`. |
| Uniform quantisation | All steps have equal size. |
| SQNR | Signal power divided by quantisation noise power. |
| Dynamic range `R` | Largest sample minus smallest sample. |

### Flash quiz
1. What is the noise power of a uniform quantiser with step `ΔV`?
   - A) `ΔV / 2`
   - B) `ΔV² / 2`
   - C) `ΔV² / 12`
   - D) `ΔV / 12`
   - answer: C
   - why: Integrating `e²/ΔV` over `±ΔV/2` gives `ΔV²/12`.
2. What is SQNR?
   - A) Signal power divided by quantisation noise power
   - B) Noise power divided by signal power
   - C) Signal power minus noise power
   - D) Step size divided by range
   - answer: A
   - why: `SQNR = Pin / PN`.
3. If the step size `ΔV` is halved, what happens to the noise power?
   - A) It is halved
   - B) It doubles
   - C) It stays the same
   - D) It becomes one quarter
   - answer: D
   - why: Noise power depends on `ΔV²`.
4. (added example) A signal runs from -3 to 5. What is its dynamic range `R`?
   - A) 2
   - B) 8
   - C) 5
   - D) 15
   - answer: B
   - why: `R = 5 - (-3) = 8`.

---

## L7 · Six Decibels Per Bit

- type: LESSON
- slug: 07-six-decibels-per-bit
- minutes: 6
- xp: 15
- source pages: 12
- goal: After this page you can estimate the SQNR of a `B`-bit converter with a sine wave input.

### Intro
For a sine wave input, SQNR depends only on the number of bits.

### Section: The derivation
A sine wave of amplitude `A` has average power `A²/2` (its rms value `A/√2`, squared). Its step size is `ΔV ≈ 2A/2^B`.

```text
SQNR = 10 log ( (A²/2) / (ΔV²/12) )
     = 10 log ( (A²/2) / ((2A/2^B)²/12) )
     = 10 log ( 3 × 2^(2B) / 2 )

SQNR = 6.02B + 1.76  dB
```

### Section: What it means
SQNR rises with `B`. Each extra bit adds about 6 dB. In many DSP applications, an A/D resolution of 12 to 16 bits is adequate.

### Section: Typical values
| Bits | Levels | From `6.02B + 1.76` | Printed in the notes |
|------|--------|---------------------|----------------------|
| 3 | 8   | 19.8 dB | 19.7 dB |
| 4 | 16  | 25.8 dB | 25.3 dB |
| 5 | 32  | 31.9 dB | 31.6 dB |
| 6 | 64  | 37.9 dB | 37.7 dB |
| 7 | 128 | 43.9 dB | 43.8 dB |

Note: the table in the notes does not exactly match the formula. The third column is calculated from the formula.

### Visual (optional)
- bar chart of SQNR for `B = 3 … 7`, each bar about 6 dB taller than the one before.
- a slider for `B` showing levels and SQNR.
- caption: "One more bit: about 6 dB more."

### Key terms
| Term | Meaning |
|------|---------|
| rms value | Root mean square; for a sine wave, `A/√2`. |
| Decibel (dB) | A logarithmic unit for ratios; `10 log` of a power ratio. |

### Flash quiz
1. Which formula gives the SQNR for a sine wave input?
   - A) `1.76B + 6.02` dB
   - B) `6.02B + 1.76` dB
   - C) `6.02 / B` dB
   - D) `12B` dB
   - answer: B
   - why: The derivation gives `10 log(1.5 × 2^(2B))`.
2. About how much does SQNR rise when you add one bit?
   - A) 1.76 dB
   - B) 3 dB
   - C) 12 dB
   - D) 6 dB
   - answer: D
   - why: The coefficient of `B` is 6.02.
3. What is the average power of a sine wave with amplitude `A`?
   - A) `A²/2`
   - B) `A²`
   - C) `A/2`
   - D) `2A²`
   - answer: A
   - why: It is the square of the rms value `A/√2`.
4. What A/D resolution is adequate in many DSP applications?
   - A) 2 to 4 bits
   - B) 6 to 8 bits
   - C) 12 to 16 bits
   - D) 48 to 64 bits
   - answer: C
   - why: The notes give 12 to 16 bits.

---

## L8 · Measure a Quantiser

- type: LAB
- slug: 08-measure-a-quantiser
- minutes: 10
- xp: 30
- source pages: 8–13
- practises: L3, L5, L6, L7
- goal: Calculate step size, error, codes and SQNR, then prove the SQNR formula.

### Brief
You will size a converter and then do the chapter exercise: prove the general SQNR formula and use it for a cosine input.

### Starter
```text
A) 12-bit bipolar A/D converter, input range ±10 V
B) 3-bit quantised levels: 2, 5, 7, 0                 (added example)
C) 8-bit converter with a sine wave input             (added example)
D) Exercise: show that for a linear A/D converter
   SQNR = 10 log Ps + 10.8 + 20 log L - 20 log R
   where Ps = (1/N) Σ x²[n]  (n = 0 … N-1),
   L = number of levels, R = dynamic range.
   Then show SQNR = 6.02B + 1.76 dB for x(t) = A cos(2πft).
```

### Tasks
1. For A, find `ΔV`, the largest error size and the noise power `ΔV²/12`.
2. For B, write the 3-bit binary code of each level.
3. For C, find the SQNR.
4. For D, prove the first formula.
5. For D, use it to reach `6.02B + 1.76`.

### Expected result
Numbers with units for A and C, four 3-bit words for B, and two short derivations for D.

### Hints
1. Start D with `SQNR = 10 log (Ps / (ΔV²/12))` and `ΔV = R/L`.
2. For the cosine, `Ps = A²/2`, `R = 2A` and `L = 2^B`.

### Solution
```text
1) ΔV = 20/4095 ≈ 4.88 mV
   largest |e| = ΔV/2 ≈ 2.44 mV
   noise power = ΔV²/12 ≈ 1.99 × 10^-6 V²

2) 010, 101, 111, 000

3) SQNR = 6.02 × 8 + 1.76 = 49.9 dB

4) SQNR = 10 log ( Ps / (ΔV²/12) ),  ΔV = R/L
        = 10 log ( 12 Ps L² / R² )
        = 10 log Ps + 10 log 12 + 20 log L - 20 log R
        = 10 log Ps + 10.8 + 20 log L - 20 log R

5) SQNR = 10 log (A²/2) + 10.8 + 20 log 2^B - 20 log 2A
        = 10 log ( (A²/2) / (4A²) ) + 10.8 + 20 B log 2
        = 10 log (1/8) + 10.8 + 6.02B
        = -9.03 + 10.79 + 6.02B
        = 6.02B + 1.76 dB
```
The amplitude `A` cancels, so the result depends only on the number of bits. The notes give the exercise without an answer; this solution is worked out from the chapter formulas.

---

## L9 · The Fourier Transform

- type: LESSON
- slug: 09-the-fourier-transform
- minutes: 7
- xp: 18
- source pages: 13–14
- goal: After this page you can write the Fourier transform pair and find the transform of a rectangular pulse.

### Intro
To understand sampling, you need to see a signal by its frequencies. The **Fourier transform (FT)** moves a signal between the **time domain** and the **frequency domain**.

### Section: The transform pair
Most signals of practical importance are non-periodic (they do not repeat). For them:

```text
FT  :  X(ω) = ∫ x(t) e^(-jωt) dt              (-∞ to ∞)
IFT :  x(t) = (1/2π) ∫ X(ω) e^(jωt) dω        (-∞ to ∞)
```

The FT turns `x(t)` into `X(ω)`. The inverse Fourier transform (IFT) turns `X(ω)` back into `x(t)`.

### Section: Fourier coefficients
A periodic signal can be written as a sum of cosines and sines (a Fourier series). Here `T` is the period of the signal, not a sampling period.

```text
x(t) = A0/2 + Σ { An cos(nω0t) + Bn sin(nω0t) }        (n = 1 … ∞)

A0 = (2/T) ∫ x(t) dt
An = (2/T) ∫ x(t) cos(nω0t) dt
Bn = (2/T) ∫ x(t) sin(nω0t) dt          (all from -T/2 to T/2)
```

### Section: A rectangular pulse
Let `x(t) = A` for `-τ/2 ≤ t ≤ τ/2`, and 0 elsewhere.

```text
X(ω) = ∫ A e^(-jωt) dt                      (-τ/2 to τ/2)
     = -(A/jω) [ e^(-jωτ/2) - e^(jωτ/2) ]
     = Aτ · sin(ωτ/2) / (ωτ/2)
```

The shape `sin x / x` is called the **sinc function**. The result is a continuous function of frequency. It crosses zero at `ω = ±2π/τ`, `±4π/τ`, …

### Visual (optional)
- left: rectangular pulse of height `A` from `-τ/2` to `τ/2`. Right: the sinc curve with peak `Aτ` at 0 and zeros marked at `±2π/τ`, `±4π/τ`.
- caption: "A pulse in time is a sinc in frequency."

### Key terms
| Term | Meaning |
|------|---------|
| Fourier transform | Turns a time signal into its frequency representation. |
| Inverse Fourier transform | Turns the frequency representation back into the time signal. |
| Spectrum | The frequency representation of a signal. |
| Sinc function | The shape `sin x / x`. |

### Flash quiz
1. Which is the Fourier transform?
   - A) `X(ω) = ∫ x(t) e^(jωt) dω`
   - B) `X(ω) = (1/2π) ∫ x(t) dt`
   - C) `X(ω) = Σ x[n]`
   - D) `X(ω) = ∫ x(t) e^(-jωt) dt`
   - answer: D
   - why: The forward transform integrates over time with a negative exponent.
2. What does the inverse Fourier transform give you?
   - A) `x(t)` from `X(ω)`
   - B) `X(ω)` from `x(t)`
   - C) The sampling frequency
   - D) The quantisation error
   - answer: A
   - why: It goes from the frequency domain back to the time domain.
3. What shape is the transform of a rectangular pulse?
   - A) Another rectangle
   - B) A sinc function
   - C) A single impulse
   - D) A straight line
   - answer: B
   - why: The result is `Aτ sin(ωτ/2)/(ωτ/2)`.
4. (added example) For a pulse with `A = 2` and `τ = 3`, what is the value at `ω = 0`?
   - A) 1.5
   - B) 2
   - C) 6
   - D) 0
   - answer: C
   - why: The peak of the sinc is `Aτ = 6`.

---

## L10 · Common Transform Pairs

- type: LESSON
- slug: 10-common-transform-pairs
- minutes: 7
- xp: 18
- source pages: 15–17
- goal: After this page you can write the transforms of an impulse, a complex exponential, a cosine and a decaying exponential.

### Intro
A few transforms come up again and again.

### Section: The unit impulse
```text
x(t) = δ(t)   →   X(ω) = ∫ δ(t) e^(-jωt) dt = 1
```
An impulse contains every frequency equally.

### Section: A complex exponential
```text
FT{ e^(jω1t) } = ∫ e^(j(ω1-ω)t) dt = 2π δ(ω - ω1)
```
This uses `∫ e^(jωt) dt = 2πδ(ω)` and `δ(ω - ω1) = δ(ω1 - ω)`. The spectrum is one impulse of size `2π` at `ω1`.

### Section: A cosine
```text
cos ω1t = ( e^(jω1t) + e^(-jω1t) ) / 2
FT{ cos ω1t } = π δ(ω - ω1) + π δ(ω + ω1)
```
Two impulses of size `π`, at `+ω1` and `-ω1`.

### Section: A decaying exponential
Here `u(t)` is the unit step and `a > 0`.

```text
x(t) = e^(-at) u(t)
X(ω) = ∫ e^(-(a+jω)t) dt   (0 to ∞)   = 1 / (a + jω)

|X(ω)|    = 1 / (a² + ω²)^(1/2)
arg X(ω)  = -arctan(ω/a)
```
`|X(ω)|` is the **magnitude** and `arg X(ω)` is the **phase**.

### Visual (optional)
- table: columns SIGNAL | TRANSFORM; rows: `δ(t)` | `1`; `e^(jω1t)` | `2πδ(ω-ω1)`; `cos ω1t` | `πδ(ω-ω1) + πδ(ω+ω1)`; `e^(-at)u(t)` | `1/(a+jω)`.
- three small spectra: a flat line at 1; one arrow of size `2π` at `ω1`; two arrows of size `π` at `±ω1`.

### Key terms
| Term | Meaning |
|------|---------|
| Magnitude | The size of `X(ω)`. |
| Phase | The angle of `X(ω)`. |
| Complex exponential | `e^(jω1t)`, a rotation at one frequency. |

### Flash quiz
1. What is the Fourier transform of `δ(t)`?
   - A) `δ(ω)`
   - B) 1
   - C) `2π`
   - D) 0
   - answer: B
   - why: The impulse picks out the value of `e^(-jωt)` at `t = 0`, which is 1.
2. What is the spectrum of `cos ω1t`?
   - A) One impulse of size `2π` at `ω1`
   - B) A flat line
   - C) A sinc function
   - D) Impulses of size `π` at `+ω1` and `-ω1`
   - answer: D
   - why: A cosine is the average of two complex exponentials.
3. What is the transform of `e^(jω1t)`?
   - A) `2πδ(ω - ω1)`
   - B) `πδ(ω + ω1)`
   - C) `1/(ω1 + jω)`
   - D) 1
   - answer: A
   - why: It has a single frequency, `ω1`.
4. What is the phase of `1/(a + jω)`?
   - A) `arctan(a/ω)`
   - B) 0
   - C) `-arctan(ω/a)`
   - D) `arctan(ω·a)`
   - answer: C
   - why: The denominator has angle `arctan(ω/a)`, and dividing makes it negative.

---

## L11 · Practise Fourier Transforms

- type: LAB
- slug: 11-practise-fourier-transforms
- minutes: 9
- xp: 25
- source pages: 13–17
- practises: L9, L10
- goal: Use the standard transforms on numbers.

### Brief
Apply the chapter results to three signals. You do not need to integrate again.

### Starter
```text
(added examples)
A) rectangular pulse: A = 3, τ = 2
B) x(t) = cos(100πt)
C) x(t) = e^(-3t) u(t)
```

### Tasks
1. For A, write `X(ω)`, its value at `ω = 0` and its first zero crossings.
2. For B, write `X(ω)` and say where its impulses are.
3. For C, find the magnitude and phase at `ω = 4`.

### Expected result
A sinc formula with two numbers, a pair of impulses, and one magnitude with one angle.

### Hints
1. A uses `Aτ sin(ωτ/2)/(ωτ/2)`. In B, read `ω1` from the signal.
2. For C, `|X| = 1/(a² + ω²)^(1/2)` and `arg X = -arctan(ω/a)` with `a = 3`.

### Solution
```text
1) X(ω) = 6 sin(ω)/ω
   X(0) = 6,  first zeros at ω = ±π

2) X(ω) = π δ(ω - 100π) + π δ(ω + 100π)
   impulses of size π at ±100π rad/s (±50 Hz)

3) |X(4)| = 1/√(9 + 16) = 0.2
   arg X(4) = -arctan(4/3) ≈ -53.1°
```
Each answer is the standard pair with the numbers put in.

---

## L12 · Spectrum of a Sampled Signal

- type: LESSON
- slug: 12-spectrum-of-a-sampled-signal
- minutes: 8
- xp: 20
- source pages: 17–18
- goal: After this page you can explain why sampling makes copies of the analogue spectrum.

### Intro
Sample `x(t)` every `T` seconds and you get `x[n]`. What happens to its spectrum?

### Section: Two frequencies
```text
x(t), X(ω)  → [A/D converter] →  x[n], X(θ)

t : time                 n : sample number
ω : analogue frequency   θ : digital frequency
θ = ωT = 2π fa/fs
```
`X(ω)` is the analogue spectrum. `X(θ)` is the digital spectrum. `fa` is the analogue frequency in Hz.

### Section: The DTFT pair
For discrete-time signals you use the **Discrete-Time Fourier Transform (DTFT)**.

```text
DTFT  :  X(θ) = Σ x[n] e^(-jnθ)                  (n = -∞ … ∞)
IDTFT :  x[n] = (1/2π) ∫ X(θ) e^(jnθ) dθ         (-π to π)

where -π ≤ θ ≤ π
```

### Section: Ideal sampling
Multiply the analogue signal `xa(t)` by a **periodic impulse train** `p(t)`: unit impulses every `T` seconds. You get impulses whose sizes match the signal at the sampling instants.

Multiplication in time becomes **convolution** (a sliding combination) of the spectra. The spectrum of the impulse train is also a train of impulses, of size `1/T`, every `fs`.

### Section: The result
Using the inverse transforms in continuous and discrete time, you can show (see tutorial 2):

```text
X(θ) = (1/T) Σ X(ω + k·2π/T)          (k = -∞ … ∞)
```

So the spectrum of the sampled signal is **copies** of the analogue spectrum, scaled by `1/T`, at every multiple of `fs = 1/T` (that is, `ωs = 2π/T`).

### Visual (optional)
- two rows of three plots. Top: `xa(t)` × impulse train `p(t)` = samples `x[nT]`. Bottom: triangular spectrum `|Xa(f)|` from `-fs/2` to `fs/2`, convolved with impulses of height `1/T` at `0, ±fs, ±2fs`, = repeated triangles centred at `0, ±fs`.
- caption: "Sample in time, repeat in frequency."

### Key terms
| Term | Meaning |
|------|---------|
| Digital frequency `θ` | `θ = ωT = 2π fa/fs`. |
| DTFT | The Fourier transform for discrete-time signals. |
| Impulse train | Unit impulses spaced `T` apart. |
| Convolution | The operation on spectra that matches multiplication in time. |

### Flash quiz
1. What does the spectrum of a sampled signal look like?
   - A) The analogue spectrum, unchanged and appearing once
   - B) Copies of the analogue spectrum at multiples of `fs`
   - C) A single impulse at `fs`
   - D) A flat line
   - answer: B
   - why: Sampling repeats the spectrum every `fs`.
2. What are analogue signal and impulse train combined with in the time domain?
   - A) Multiplication
   - B) Addition
   - C) Subtraction
   - D) Division
   - answer: A
   - why: Ideal sampling multiplies them; their spectra are convolved.
3. Over what range of `θ` is the inverse DTFT integral taken?
   - A) `-∞` to `∞`
   - B) 0 to `T`
   - C) `-π` to `π`
   - D) 0 to `fs`
   - answer: C
   - why: The pair is given with `-π ≤ θ ≤ π`.
4. By what factor are the copies scaled?
   - A) `T`
   - B) `2π`
   - C) `T²`
   - D) `1/T`
   - answer: D
   - why: `X(θ) = (1/T) Σ X(ω + k·2π/T)`.

---

## L13 · Aliasing and Nyquist

- type: LESSON
- slug: 13-aliasing-and-nyquist
- minutes: 8
- xp: 20
- source pages: 19–21
- goal: After this page you can explain when aliasing happens and how to avoid it.

### Intro
**Aliasing** happens when you sample too slowly to capture the changes in a signal. If it happens, the original signal cannot be recovered.

### Section: The sampling theorem
The **Nyquist sampling theorem** says the sampling frequency `fs` should be at least twice the highest frequency `fc` in the signal.

```text
fs ≥ 2 fc
```
(Here `fc` is the highest frequency in the signal.)

### Section: Case 1, the theorem holds
`X(ω) = 0` for `|ω| ≥ π/T` (that is, `|f| ≥ fs/2`). The copies sit side by side without overlapping. The digital spectrum is the same as the analogue spectrum (height `A/T` instead of `A`) and repeats every `fs`.

```text
fk = f0 + k fs        (k = ±1, ±2, ±3, …)
-fs/2 ≤ f0 ≤ fs/2     (the fundamental region)
```
`f0` is a frequency in the fundamental region. Each `fk` is its copy outside that region.

### Section: Case 2, the copies overlap
Now the signal goes up to `ω = 3π/(2T)`, which is above `π/T`. The copy centred on `fs` **folds over** into the base band. The overlap is aliasing.

To avoid it, the analogue signal must be band-limited:

```text
X(ω) = 0 for |ω| ≥ π/T   →   |f| ≥ fs/2
```

Note: the caption of Figure 2.7 says the highest frequency is "larger than the sampling frequency". In the figure it is larger than **half** the sampling frequency.

### Section: Remember
- `fs/2` corresponds to `θ = π`.
- `fs/2` is the highest frequency that can be represented uniquely with sampling rate `fs`.
- `fs/2` is called the **folding frequency**.
- `θ = ωT = 2π fa/fs`.

### Visual (optional)
- two pairs of plots. Case 1: triangle from `-π/T` to `π/T` of height `A`, then triangles of height `A/T` at `θ = -2π, 0, 2π` touching but not overlapping. Case 2: triangle from `-3π/2T` to `3π/2T`, then overlapping copies with the overlap shaded and labelled "aliasing".
- axis (Figure 2.6): `θ` and `f` scales together, fundamental region from `-fs/2` to `fs/2`, `f0` and `f1 = f0 + 1·fs` marked.
- a slider for `fs` that moves the copies would suit this page.

### Key terms
| Term | Meaning |
|------|---------|
| Aliasing | Frequencies folding into other frequencies because of slow sampling. |
| Folding frequency | `fs/2`. |
| Fundamental region | `-fs/2` to `fs/2`. |
| Band-limited | No content above a certain frequency. |

### Flash quiz
1. When does aliasing occur?
   - A) When the sampling rate is too low for the signal
   - B) When the sampling rate is very high
   - C) When the signal is quantised with many bits
   - D) When a filter removes high frequencies
   - answer: A
   - why: The spectrum copies overlap.
2. What is `fs/2` called?
   - A) Nyquist period
   - B) Digital frequency
   - C) Folding frequency
   - D) Bit rate
   - answer: C
   - why: Frequencies above it fold back.
3. What value of `θ` corresponds to `f = fs/2`?
   - A) `2π`
   - B) `π`
   - C) `π/2`
   - D) 1
   - answer: B
   - why: `θ = 2π (fs/2)/fs = π`.
4. (added example) A signal has highest frequency 4 kHz. Which sampling rate causes aliasing?
   - A) 8.5 kHz
   - B) 10 kHz
   - C) 16 kHz
   - D) 6 kHz
   - answer: D
   - why: 6 kHz is below `2 × 4 = 8` kHz.

---

## L14 · Find the Nyquist Rate

- type: LESSON
- slug: 14-find-the-nyquist-rate
- minutes: 7
- xp: 18
- source pages: 22–23
- goal: After this page you can find the Nyquist rate of a sum of sinusoids and explain why sampling exactly at it can fail.

### Intro
The **Nyquist rate** is twice the highest frequency in a signal: `fN = 2 fmax`.

### Section: Example
```text
x(t) = 3 cos 50πt + 10 sin 300πt - cos 100πt

f1 = 25 Hz,  f2 = 150 Hz,  f3 = 50 Hz
fmax = 150 Hz
fs > 2 fmax = 300 Hz
Nyquist rate fN = 2 fmax = 300 Hz
```
Each frequency is the number in front of `t` divided by `2π`.

### Section: A second example
```text
x(t) = 3 cos(2000πt) + 5 sin(6000πt) + 10 cos(12000πt)

f1 = 1 kHz,  f2 = 3 kHz,  f3 = 6 kHz
fmax = 6 kHz  →  Nyquist rate = 12 kHz
```

### Section: Sampling exactly at the Nyquist rate
Take `x(t) = 10 sin 300πt` and `fs = 300 Hz`.

```text
x[n] = 10 sin(300πn / fs) = 10 sin(πn) = 0   for every n
```
You sample at the zero crossings and miss the signal completely.

Now give the sine a phase `φ`:

```text
x(t) = 10 sin(300πt + φ)
x[n] = 10 sin(πn + φ)
     = 10 [ sin(πn) cos φ + cos(πn) sin φ ]
     = 10 cos(πn) sin φ
     = (-1)^n · 10 sin φ          (n = 0, 1, 2, …)
```
So if `φ` is not 0 or `π`, the samples are not all zero.

Note: the notes end this example with "If θ = 0 or θ = π, … are not all zero". The equations show the opposite: when the phase `φ` is 0 or `π`, all samples are zero.

### Visual (optional)
- a dashed sine with sample dots exactly on its zero crossings, caption "All samples are zero".
- a phase slider that shifts the sine so the dots move to `±10 sin φ`.

### Key terms
| Term | Meaning |
|------|---------|
| Nyquist rate | `2 fmax`. |
| `fmax` | Highest frequency in the signal. |
| Phase `φ` | A shift of a sinusoid. |

### Flash quiz
1. What is the Nyquist rate of `3 cos 50πt + 10 sin 300πt - cos 100πt`?
   - A) 150 Hz
   - B) 600 Hz
   - C) 300 Hz
   - D) 100 Hz
   - answer: C
   - why: The highest frequency is 150 Hz.
2. What frequency does `cos(12000πt)` have?
   - A) 12 kHz
   - B) 6 kHz
   - C) 24 kHz
   - D) 3 kHz
   - answer: B
   - why: `12000π / 2π = 6000` Hz.
3. You sample `10 sin 300πt` at 300 Hz, starting at `t = 0`. What are the samples?
   - A) All zero
   - B) All 10
   - C) Alternating 10 and -10
   - D) The same as the original curve
   - answer: A
   - why: Every sample lands on `sin(πn) = 0`.
4. (added example) With phase `φ = π/2` at the same sampling rate, what are the samples?
   - A) All zero
   - B) All 10
   - C) All 5
   - D) Alternating 10 and -10
   - answer: D
   - why: `(-1)^n · 10 sin(π/2) = (-1)^n · 10`.

---

## L15 · Find Aliased Frequencies

- type: LESSON
- slug: 15-find-aliased-frequencies
- minutes: 8
- xp: 20
- source pages: 20, 23–25
- goal: After this page you can find the discrete-time signal and the recovered signal when sampling is too slow.

### Intro
Sample this signal at only `fs = 5 kHz`, well below its Nyquist rate of 12 kHz.

```text
x(t) = 3 cos(2000πt) + 5 sin(6000πt) + 10 cos(12000πt)
```

### Section: Method 1, simplify the angles
```text
x[n] = 3 cos(2π (1/5) n) + 5 sin(2π (3/5) n) + 10 cos(2π (6/5) n)
     = 3 cos(2π (1/5) n) + 5 sin(2π (1 - 2/5) n) + 10 cos(2π (1 + 1/5) n)
     = 3 cos(2π (1/5) n) + 5 sin(-2π (2/5) n) + 10 cos(2π (1/5) n)

x[n] = 13 cos(2π (1/5) n) - 5 sin(2π (2/5) n)
```
Adding or removing a whole number of turns (`2πn`) does not change a sample.

### Section: Method 2, move each frequency
Subtract a whole multiple of `fs` until the result lies between `-fs/2` and `fs/2`:

```text
f0 = fk - k fs           fs/2 = 2.5 kHz

f1 = 1 kHz   is below 2.5 kHz, so no aliasing
f2' = 3000 - 1·5000 = -2 kHz
f3' = 6000 - 1·5000 =  1 kHz
```
Both methods give the same `x[n]`.

### Section: What you get back
With ideal interpolation, only the 1 kHz and 2 kHz parts exist:

```text
y(t) = 13 cos(2000πt) - 5 sin(4000πt)
```
This is different from `x(t)`. The low sampling rate caused aliasing and distorted the signal.

### Visual (optional)
- number line from `-fs/2` to `fs/2` with arrows: 3 kHz folding to -2 kHz, 6 kHz folding to 1 kHz.
- table: columns ORIGINAL | AFTER SAMPLING; rows: 1 kHz cos 3 | 1 kHz; 3 kHz sin 5 | -2 kHz; 6 kHz cos 10 | 1 kHz.

### Key terms
| Term | Meaning |
|------|---------|
| Aliased frequency | The frequency in the fundamental region that a high frequency turns into. |
| Ideal interpolation | Perfect rebuilding of a signal from its samples. |

### Flash quiz
1. Which formula finds the aliased frequency?
   - A) `f0 = fk + fs/2`
   - B) `f0 = fk - k fs`
   - C) `f0 = fk / fs`
   - D) `f0 = 2fk - fs`
   - answer: B
   - why: Subtract whole multiples of `fs` until the result is in the fundamental region.
2. With `fs = 5 kHz`, what does 3 kHz become?
   - A) 3 kHz
   - B) 8 kHz
   - C) 1 kHz
   - D) -2 kHz
   - answer: D
   - why: `3000 - 5000 = -2000` Hz.
3. In the example, why do the 3 and 10 amplitudes add to 13?
   - A) The 6 kHz cosine aliases to 1 kHz, the same frequency as the first cosine
   - B) Quantisation adds them
   - C) Every sampled amplitude is added together
   - D) The 3 kHz sine aliases to 1 kHz
   - answer: A
   - why: Two cosines at the same frequency combine: `3 + 10 = 13`.
4. (added example) `fs = 8 kHz` and a tone is at 5 kHz. What is its aliased frequency?
   - A) 5 kHz
   - B) 13 kHz
   - C) -3 kHz
   - D) 1 kHz
   - answer: C
   - why: `5 - 8 = -3` kHz.

---

## L16 · Sketch Aliased Spectra

- type: LESSON
- slug: 16-sketch-aliased-spectra
- minutes: 8
- xp: 20
- source pages: 22, 26
- goal: After this page you can sketch the digital spectrum of a sampled signal by shifting copies.

### Intro
To sketch a digital spectrum, place copies of the analogue spectrum every `fs`. Where copies overlap, you have aliasing. Then label the axis with `θ`, where `f = fs` sits at `θ = 2π`.

### Section: Example 1, overlapping triangle
`|X(f)|` is a triangle with peak 1 at 0, reaching zero at ±3 kHz. Sample at `fs = 2 kHz`.

- Copies of height `1/T` are centred at 0, ±2 kHz, ±4 kHz, …
- Each copy is 3 kHz wide on each side, so neighbours overlap heavily.
- The combined spectrum is a zigzag that peaks at `θ = 0, ±2π` and dips at `θ = ±π`.

Note: the figure in the notes marks `1/T` at the peak. `1/T` is the height of one copy. (added explanation) If the overlapping copies add directly, the peaks reach `5/(3T)` and the dips `4/(3T)`.

### Section: Example 2, a band-pass signal
```text
|S(f)| = 3 - |f|    for 2 kHz < |f| < 3 kHz
         0          otherwise                  (f in kHz)
```
The signal lives only between 2 and 3 kHz. Sample at `fs = 2 kHz`.

```text
fo = fk - k fs
k =  1:  fo =  2 - 1(2) = 0,   fo =  3 - 1(2) =  1
k = -1:  fo = -2 + 1(2) = 0,   fo = -3 + 1(2) = -1
```
The positive band lands on 0 to 1 kHz. The negative band lands on -1 to 0 kHz. Together they make a triangle of height `A/T` at `θ = 0`, falling to zero at `θ = ±π`. It repeats every `2π`. Here `A` is the value at `|f| = 2` (so `A = 1`). These copies do not overlap.

### Section: The steps
1. Draw the analogue spectrum.
2. Shift it by every multiple `k fs`.
3. Scale by `1/T`.
4. Add where copies overlap.
5. Mark `θ`: `fs/2` is `π`.

### Visual (optional)
- example 1: analogue triangle (-3 to 3 kHz), then dashed copies every 2 kHz with a bold zigzag for the sum, with both a `θ` axis and an `f` axis.
- example 2: two small slanted shapes at ±(2 to 3) kHz, then triangles centred at `θ = 0, ±2π`, with each piece labelled by its `k` (`k = 1`, `k = -1`, `k = 2`) and the negative-band piece hatched.

### Key terms
| Term | Meaning |
|------|---------|
| Band-pass signal | A signal whose content sits in a band away from zero. |
| Digital spectrum | `|X(θ)|`, the spectrum of the sampled signal. |

### Flash quiz
1. How far apart are the spectrum copies?
   - A) `fs`
   - B) `fs/2`
   - C) `2fs`
   - D) `fmax`
   - answer: A
   - why: A copy appears at every multiple of `fs`.
2. With `fs = 2 kHz`, what is `θ` at `f = 1 kHz`?
   - A) `π/2`
   - B) `2π`
   - C) `π`
   - D) 1
   - answer: C
   - why: 1 kHz is `fs/2`.
3. In example 2 with `k = 1`, where does 3 kHz land?
   - A) 3 kHz
   - B) 1 kHz
   - C) -1 kHz
   - D) 0 kHz
   - answer: B
   - why: `3 - 2 = 1` kHz.
4. In example 1, why is there aliasing?
   - A) The signal reaches 3 kHz, above `fs/2 = 1` kHz
   - B) The peak height is 1
   - C) The spectrum is symmetric
   - D) The signal is below 1 kHz
   - answer: A
   - why: Content above the folding frequency overlaps with neighbouring copies.

---

## L17 · Solve Aliasing Problems

- type: LAB
- slug: 17-solve-aliasing-problems
- minutes: 10
- xp: 30
- source pages: 21–26
- practises: L13, L14, L15, L16
- goal: Find the sampling rate, the digital frequencies and the discrete-time signal for a communication link.

### Brief
This is the chapter exercise. You have to work out the sampling rate from the bit rate first.

### Starter
```text
A digital communication link carries binary-coded words representing
samples of the input signal
   x(t) = 5 cos(600πt) + 4 cos(1800πt)
The link runs at 10,000 bits/s and each sample is quantised into
1024 voltage levels.
```

### Tasks
1. Find the number of bits per sample and the sampling frequency `fs`.
2. Find the Nyquist rate of `x(t)`. Is there aliasing?
3. Find the frequencies in the discrete-time signal `x[n]`.
4. Write `x[n]`.

### Expected result
A sampling rate, two digital frequencies and a two-term expression for `x[n]`.

### Hints
1. `1024 = 2^B`, and bit rate = `fs × B`.
2. Any frequency above `fs/2` must be moved with `f0 = fk - k fs`.

### Solution
```text
1) B = log2 1024 = 10 bits
   fs = 10000 / 10 = 1000 samples/s = 1 kHz

2) frequencies: 300 Hz and 900 Hz
   Nyquist rate = 1800 Hz > fs, so there is aliasing

3) fs/2 = 500 Hz
   300 Hz stays:          θ1 = 2π (300/1000) = 0.6π
   900 - 1000 = -100 Hz:  θ2 = 2π (100/1000) = 0.2π

4) x[n] = 5 cos(0.6πn) + 4 cos(0.2πn)
```
The 900 Hz tone appears as 100 Hz. Its sign does not matter for a cosine, because `cos(-a) = cos(a)`. The notes give the exercise without an answer; this solution follows the chapter method.

---

## L18 · Digital to Analogue

- type: LESSON
- slug: 18-digital-to-analogue
- minutes: 5
- xp: 12
- source pages: 27–28
- goal: After this page you can explain what a zero-order hold D/A converter does.

### Intro
After processing, you often need an analogue signal again, for example to drive a loudspeaker or sound an alarm. That is the job of **digital-to-analogue (D/A) conversion**, also called signal recovery.

### Section: The chain
```text
[DSP] → y[n] (8 or 12 bits) → [D/A] → ŷ(t) → [low-pass filter] → y(t)
```
The low-pass filter is the **reconstruction** or **smoothing** filter.

A **register** (a small store) buffers the input of the D/A. It keeps the output the same until the next digital value arrives.

### Section: The staircase
The inputs to the D/A are a series of impulses. Each one is held for `T` seconds, so the output has a staircase shape. A D/A that does this is called a **zero-order hold**.

The output approximates the analogue signal by rectangular pulses. Each pulse has the height of the matching signal value.

### Visual (optional)
- block chain as above.
- two plots (Figure 2.8): left, stem plot `y[n]` under a dashed curve; right, staircase `ŷ(t)` under the same dashed curve. `T` marked as the sampling period.

### Key terms
| Term | Meaning |
|------|---------|
| D/A converter (DAC) | Turns digital values into an analogue signal. |
| Register | Holds the current digital input. |
| Zero-order hold | Holds each value constant for `T` seconds. |

### Flash quiz
1. What shape is the output of a zero-order hold D/A converter?
   - A) A smooth sine
   - B) A series of thin impulses
   - C) A triangle wave
   - D) A staircase
   - answer: D
   - why: Each value is held for `T` seconds.
2. Why is a register used at the D/A input?
   - A) To keep the output the same until the next digital input
   - B) To remove high frequencies
   - C) To sample the analogue signal
   - D) To add noise
   - answer: A
   - why: It buffers the input.
3. How long is each value held?
   - A) `fs` seconds
   - B) `2T` seconds
   - C) `T` seconds
   - D) Forever
   - answer: C
   - why: One sampling period.
4. What follows the D/A converter in the chain?
   - A) An anti-aliasing filter and an A/D converter
   - B) A low-pass reconstruction filter
   - C) A quantiser
   - D) An encoder
   - answer: B
   - why: It smooths the staircase.

---

## L19 · Aperture Distortion

- type: LESSON
- slug: 19-aperture-distortion
- minutes: 8
- xp: 20
- source pages: 28–29
- goal: After this page you can explain the `sin x / x` distortion of a D/A converter and how to correct it.

### Intro
Holding each value changes the spectrum of the signal. To see how, look at one held pulse.

### Section: One pulse
```text
h(t) = 1   for 0 ≤ t ≤ T
h(t) = 0   otherwise

H(ω) = ∫ e^(-jωt) dt   (0 to T)
     = T · e^(-jωT/2) · sin(ωT/2) / (ωT/2)
```
The magnitude has a `|sin x / x|` shape with `x = ωT/2`. It is zero at `ω = ±2π/T, ±4π/T, …`

Note: the notes print `T/2` in front of this expression and at the peak of Figure 2.9. The integral gives `T`.

### Section: The effect
The output spectrum is multiplied by `sin x / x`. This acts like a low-pass filter and strongly reduces high frequencies. It is an amplitude distortion called **`sin x / x` distortion** or **aperture distortion**. It is caused by the holding action.

At `fs/2` the gain has fallen by about 4 dB. The notes call this an average error of about 36.4%.

(added explanation) At `f = fs/2`, `x = π/2`, so the gain is `2/π ≈ 0.64`. The loss of about 36% is the value at this frequency.

### Section: The fix
Use **equalisation**. Before converting to analogue, pass the signal through a **digital filter** whose amplitude response has the shape `x / sin x`. It boosts what the hold will reduce.

### Visual (optional)
- the pulse `h(t)` and beside it `|H(ω)|` with peak `T` and zeros at `±2π/T, ±4π/T, ±6π/T`.
- three curves from 0 to `fs/2`: `sin x / x` falling to 0.64, `x / sin x` rising to 1.57, and their product flat at 1. Label as "added".

### Key terms
| Term | Meaning |
|------|---------|
| Aperture distortion | The `sin x / x` amplitude loss caused by the hold. |
| Equalisation | Applying the opposite shape to cancel a distortion. |

### Flash quiz
1. What causes `sin x / x` distortion?
   - A) Quantisation rounding
   - B) Aliasing in the A/D converter
   - C) The holding action of the DAC
   - D) The register losing bits
   - answer: C
   - why: Each rectangular pulse has a sinc-shaped spectrum.
2. About how much has the gain fallen at `fs/2`?
   - A) 4 dB
   - B) 0 dB
   - C) 20 dB
   - D) 40 dB
   - answer: A
   - why: The function falls to about 4 dB below its value at zero.
3. What shape should the correcting digital filter have?
   - A) `sin x / x`
   - B) `x / sin x`
   - C) `sin x`
   - D) `1 / x`
   - answer: B
   - why: It is the inverse of the distortion.
4. In `sin x / x` here, what is `x`?
   - A) `ωT`
   - B) `ω/T`
   - C) `fs/2`
   - D) `ωT/2`
   - answer: D
   - why: The notes define `x = ωT/2`.

---

## L20 · The Reconstruction Filter

- type: LESSON
- slug: 20-the-reconstruction-filter
- minutes: 4
- xp: 10
- source pages: 30
- goal: After this page you can say why a filter is needed after the D/A converter.

### Intro
The D/A output still is not the signal you want.

### Section: What is left over
The D/A output contains the wanted frequencies, plus unwanted high frequencies at multiples of the sampling frequency.

### Section: The job of the filter
The output filter smooths out the steps and so removes the unwanted high frequencies. It is called the **reconstruction filter** or **anti-imaging filter**. In general, its requirements are similar to those of the anti-aliasing filter.

### Section: The two filters
| Filter | Where | Job |
|--------|-------|-----|
| Anti-aliasing | Before the A/D | Band-limits the input to reduce aliasing. |
| Reconstruction (anti-imaging) | After the D/A | Smooths the steps and removes high frequencies. |

### Visual (optional)
- before and after: a staircase goes into a low-pass box and a smooth curve comes out.

### Key terms
| Term | Meaning |
|------|---------|
| Image | An unwanted spectrum copy at a multiple of `fs`. |
| Anti-imaging filter | Another name for the reconstruction filter. |

### Flash quiz
1. Where do the unwanted components in the D/A output appear?
   - A) At multiples of the sampling frequency
   - B) Only at 0 Hz
   - C) Only below the signal band
   - D) At multiples of the bit count
   - answer: A
   - why: Copies of the spectrum appear around multiples of `fs`.
2. What kind of filter is the reconstruction filter?
   - A) High-pass
   - B) Low-pass
   - C) An all-pass filter
   - D) A quantiser
   - answer: B
   - why: It keeps the wanted low frequencies and removes the high ones.
3. Which filter has similar requirements to the reconstruction filter?
   - A) The `x / sin x` digital filter
   - B) A high-pass filter
   - C) The sample and hold
   - D) The anti-aliasing filter
   - answer: D
   - why: The notes say their requirements are similar in general.
4. What does the filter do to the steps of the D/A output?
   - A) Makes them sharper
   - B) Counts them
   - C) Smooths them out
   - D) Doubles their height
   - answer: C
   - why: Removing high frequencies smooths the staircase.

---

## L21 · Calculate Bit Rates

- type: LESSON
- slug: 21-calculate-bit-rates
- minutes: 6
- xp: 15
- source pages: 30–31
- goal: After this page you can find the bit rate of a digitised signal.

### Intro
**Bit rate** is the number of bits produced or carried each second.

### Section: The rule
```text
bit rate = fs × number of bits per sample
```

### Section: Three examples
```text
(a) 12-bit A/D, fs = 8000 Hz
    8000 × 12 = 96,000 bits/s

(b) Telephone speech with PCM (Pulse Code Modulation)
    speech filtered to 0–3.4 kHz, fs = 8000 Hz, 8 bits (compressed PCM)
    8000 × 8 = 64,000 bits/s

(c) Audio CD: 16 bits, fs = 44.1 kHz
    16 × 44100 = 0.7056 Mbits/s
    CD → CD reader → 16-bit D/A → low-pass filter → amplifier → speaker
```
Note: the diagram for (a) in the notes says `fs = 8,000 kHz`. It should be 8,000 Hz.

### Section: Chapter checklist
By the end of this chapter you should know:
- The block diagram from analogue to digital and back, and what each block does.
- Amplitude quantisation, quantisation error, and how to calculate SQNR.
- The Fourier transform and its inverse.
- The link between analogue and digital spectra after sampling.
- The DTFT and its inverse.
- The sampling theorem and the Nyquist frequency.
- How to show aliasing with sketched magnitude spectra.
- D/A conversion and the role of the reconstruction filter.
- Aliased frequencies: `f0 = fk - k fs`, where `fk` is a frequency outside the Nyquist frequency.

### Visual (optional)
- table: columns SYSTEM | `fs` | BITS | BIT RATE; rows: 12-bit A/D | 8 kHz | 12 | 96 kbit/s; telephone PCM | 8 kHz | 8 | 64 kbit/s; audio CD | 44.1 kHz | 16 | 705.6 kbit/s.
- CD playback block chain.

### Key terms
| Term | Meaning |
|------|---------|
| Bit rate | Bits per second. |
| PCM | Pulse Code Modulation: sending samples as binary codes. |

### Flash quiz
1. How do you find the bit rate?
   - A) `fs / bits`
   - B) `fs + bits`
   - C) `fs × bits per sample`
   - D) `2^bits × fs`
   - answer: C
   - why: Each of the `fs` samples per second carries that many bits.
2. What is the bit rate of telephone PCM in the example?
   - A) 64,000 bits/s
   - B) 8,000 bits/s
   - C) 96,000 bits/s
   - D) 3,400 bits/s
   - answer: A
   - why: `8000 × 8 = 64,000`.
3. Above what frequency are telephone speech components removed?
   - A) 8 kHz
   - B) 3.4 kHz
   - C) 20 kHz
   - D) 44.1 kHz
   - answer: B
   - why: Speech is filtered to 0–3.4 kHz before sampling at 8 kHz.
4. (added example) A 10-bit converter samples at 2 kHz. What is the bit rate?
   - A) 2,000 bits/s
   - B) 200 bits/s
   - C) 2,010 bits/s
   - D) 20,000 bits/s
   - answer: D
   - why: `2000 × 10 = 20,000`.

---

## L22 · Recover the Signal

- type: LAB
- slug: 22-recover-the-signal
- minutes: 10
- xp: 30
- source pages: 27–30
- practises: L18, L19, L20, L21
- goal: Build a zero-order hold output, measure its distortion and find bit rates.

### Brief
You follow a digital signal on its way out to a loudspeaker, then check how many bits it needs.

### Starter
```text
(added examples)
A) y[n] = {0, 3, 5, 3, 0}  for n = 0 … 4,   T = 1 ms
B) D/A with fs = 8 kHz; look at f = 2 kHz and f = 4 kHz
C) fs = 16 kHz, 10 bits per sample
D) one minute of CD data: 16 bits, fs = 44.1 kHz, as in the notes' example
```

### Tasks
1. For A, give the zero-order hold output `ŷ(t)` for each time interval.
2. For B, find the gain `sin x / x` at both frequencies, with `x = ωT/2 = πf/fs`.
3. For B, find the gain the correcting filter needs at both frequencies.
4. For C, find the bit rate.
5. For D, find the number of bits.
6. Say which filter removes the steps from `ŷ(t)`.

### Expected result
A list of five held values, four gains, one bit rate, one bit count and the name of a filter.

### Hints
1. Each value lasts from `nT` to `(n+1)T`.
2. `x` is `π/4` at 2 kHz and `π/2` at 4 kHz. The correcting gain is `1` divided by the hold gain.

### Solution
```text
1) 0–1 ms: 0,  1–2 ms: 3,  2–3 ms: 5,  3–4 ms: 3,  4–5 ms: 0

2) 2 kHz: sin(π/4)/(π/4) ≈ 0.900  (about -0.9 dB)
   4 kHz: sin(π/2)/(π/2) ≈ 0.637  (about -3.9 dB)

3) 2 kHz: ≈ 1.11,   4 kHz: ≈ 1.57

4) 16000 × 10 = 160,000 bits/s

5) 16 × 44100 × 60 = 42,336,000 bits

6) The low-pass reconstruction (anti-imaging) filter
```
The hold loses more as the frequency rises, so the correcting filter must boost more there.
