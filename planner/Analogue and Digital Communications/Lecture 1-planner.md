---
module: Analogue and Digital Communications
module_slug: analogue-and-digital-communications
lesson: Lecture 1
lesson_slug: lecture-1
lesson_title: Course Outline of Analogue and Digital Communications
chapter_number: 1
source: class material/Analogue and Digital Communications/Lecture 1.pdf
source_pages: 2
sub_lesson_count: 12
created: 2026-12-19
---

# Ch1 · Course Outline of Analogue and Digital Communications

## Overview
This chapter is your map of the course `EC5020`. You learn what the course expects from you, what its five units cover, how the hours are split and how you are assessed. After it, you can place a topic in the right unit and work out your final mark.

Build notes for the web developer:
- The source is a course outline, not a teaching lecture. It only **names** the technical topics. Do not add definitions or expand abbreviations such as `AM`, `PCM` or `BER`. Later lectures teach them.
- The columns `L`, `T`, `L/F` and `A` are not explained in the source. Show these letters exactly as they are.
- Typos fixed from the PDF: "Evaluatethe" is written as "Evaluate the", and "wiener-Khinchin" as "Wiener-Khinchin".
- Items marked `(added example)` are not in the PDF.

## Sub-lesson map

| #   | Title                        | Type   | Min | XP | Source pages | Slug |
|-----|------------------------------|--------|-----|----|--------------|------|
| L1  | The Course at a Glance       | LESSON | 4   | 10 | 1            | 01-the-course-at-a-glance |
| L2  | Four Learning Outcomes       | LESSON | 4   | 10 | 1            | 02-four-learning-outcomes |
| L3  | Analogue Modulation Topics   | LESSON | 5   | 12 | 1            | 03-analogue-modulation-topics |
| L4  | Digital Transmission Topics  | LESSON | 6   | 15 | 1            | 04-digital-transmission-topics |
| L5  | Random Signals and Noise     | LESSON | 5   | 12 | 1            | 05-random-signals-and-noise |
| L6  | Communication Under Noise    | LESSON | 5   | 12 | 1–2          | 06-communication-under-noise |
| L7  | Information Theory Topics    | LESSON | 4   | 10 | 2            | 07-information-theory-topics |
| L8  | Place Each Topic             | LAB    | 7   | 22 | 1–2          | 08-place-each-topic |
| L9  | Read the Hours Table         | LESSON | 5   | 12 | 1–2          | 09-read-the-hours-table |
| L10 | How You Are Assessed         | LESSON | 4   | 10 | 2            | 10-how-you-are-assessed |
| L11 | Work Out Your Mark           | LAB    | 7   | 22 | 2            | 11-work-out-your-mark |
| L12 | Books for the Course         | LESSON | 4   | 10 | 2            | 12-books-for-the-course |

---

## L1 · The Course at a Glance

- type: LESSON
- slug: 01-the-course-at-a-glance
- minutes: 4
- xp: 10
- source pages: 1
- goal: After this page you can state the course code, title, credits and prerequisite.

### Intro
Before you study a course, learn its basic facts. They fit in one small table.

### Section: The basic facts
| Item | Value |
|------|-------|
| Code | `EC5020` |
| Title | Analogue and Digital Communications |
| Academic credits | `03` |
| Prerequisite/s | None |

### Section: What these mean
The **course code** is the short name of the course.

**Academic credits** are the number of credits the course is worth. This one is worth 3.

A **prerequisite** is something you must complete before you can take a course. This course has none.

### Section: Where this is heading
The title names two kinds of communication: **analogue** and **digital**. The syllabus has five units that cover them, along with noise and information theory.

1. Analogue modulation and demodulation
2. Principle of digital transmission of data
3. Random process and noise
4. Performance of analogue and digital communication under noise
5. Introduction to information theory

### Visual (optional)
- steps: 1 Analogue modulation → 2 Digital transmission → 3 Random process and noise → 4 Performance under noise → 5 Information theory

### Key terms
| Term | Meaning |
|------|---------|
| Course code | The short identifier of a course. Here it is `EC5020`. |
| Academic credits | The number of credits a course is worth. |
| Prerequisite | Something you must complete before taking a course. |

### Flash quiz
1. What is the code of this course?
   - A) `EC5030`
   - B) `EC5020`
   - C) `EC5002`
   - D) `EE5020`
   - answer: B
   - why: The outline lists the code as `EC5020`.
2. How many academic credits is the course worth?
   - A) 2
   - B) 4
   - C) 3
   - D) 5
   - answer: C
   - why: The academic credits are `03`.
3. What must you complete before taking this course?
   - A) Nothing is listed
   - B) A signals course
   - C) A networking course
   - D) An information theory course
   - answer: A
   - why: The prerequisite entry says "None".
4. How many units does the syllabus have?
   - A) 3
   - B) 4
   - C) 6
   - D) 5
   - answer: D
   - why: The units are numbered 1 to 5.

---

## L2 · Four Learning Outcomes

- type: LESSON
- slug: 02-four-learning-outcomes
- minutes: 4
- xp: 10
- source pages: 1
- goal: After this page you can list the four things you should be able to do when the course ends.

### Intro
A **learning outcome** says what you should be able to do at the end. This course has four of them.

### Section: The four outcomes
By the end of this course unit, you should be able to:

1. **Design** analogue and digital modulation and demodulation techniques.
2. **Demonstrate** understanding of random signals and noise processes.
3. **Evaluate** the effects of noise in received signals for different modulation schemes.
4. **Describe** the basics of information theory.

### Section: Look at the verbs
Each outcome starts with an action word.

| Verb | What it is about |
|------|------------------|
| Design | Modulation and demodulation techniques |
| Demonstrate | Random signals and noise processes |
| Evaluate | Effects of noise in received signals |
| Describe | Basics of information theory |

Use these four lines to check yourself as you study.

### Visual (optional)
- table: columns VERB | SUBJECT, then one row per outcome
- caption: "Four outcomes: design, demonstrate, evaluate, describe."

### Key terms
| Term | Meaning |
|------|---------|
| Learning outcome | Something you should be able to do by the end of the course. |

### Flash quiz
1. Which verb goes with modulation and demodulation techniques?
   - A) Describe
   - B) Evaluate
   - C) Design
   - D) Demonstrate
   - answer: C
   - why: The first outcome is to design analogue and digital modulation and demodulation techniques.
2. What should you be able to evaluate?
   - A) The effects of noise in received signals for different modulation schemes
   - B) The cost of building a transmitter
   - C) The basics of information theory
   - D) The history of analogue communication
   - answer: A
   - why: The third outcome is about how noise affects received signals.
3. For information theory, what does the outcome ask you to do?
   - A) Design new codes
   - B) Describe the basics
   - C) Prove every theorem
   - D) Evaluate hardware
   - answer: B
   - why: The fourth outcome is to describe the basics of information theory.
4. Which pair does the second outcome name?
   - A) Transmitters and receivers
   - B) Line codes and eye diagrams
   - C) Channels and source coding
   - D) Random signals and noise processes
   - answer: D
   - why: The second outcome is about understanding random signals and noise processes.

---

## L3 · Analogue Modulation Topics

- type: LESSON
- slug: 03-analogue-modulation-topics
- minutes: 5
- xp: 12
- source pages: 1
- goal: After this page you can name the topics of Unit 1.

### Intro
Unit 1 is **Analogue modulation and demodulation**. This page shows what is in it. You will study the details later, so you do not need to understand each name yet.

### Section: Modulation types
The unit lists these:

- `AM`, with three forms: `DSB`, `SSB` and `VSB`
- `FM`
- `PM`

You also study their **frequency representations** and **demodulation schemes**.

```text
AM ─┬─ DSB
    ├─ SSB
    └─ VSB
FM
PM
```

### Section: Hardware
The unit covers **transmitters and receivers** for analogue modulation. One receiver is named: the **super-heterodyne receiver**.

### Section: Analogue pulse modulation
The unit ends with **analogue pulse modulation**. Three kinds are listed:

- `PAM`
- `PWM`
- `PPM`

### Visual (optional)
- table: columns GROUP | TOPICS, rows: Modulation | AM (DSB, SSB, VSB), FM, PM; Receiving | demodulation schemes, super-heterodyne receiver; Hardware | transmitters and receivers; Pulse | PAM, PWM, PPM

### Key terms
| Term | Meaning |
|------|---------|
| Unit 1 | Analogue modulation and demodulation. |
| `DSB`, `SSB`, `VSB` | The three forms listed under `AM`. |
| `PAM`, `PWM`, `PPM` | The three kinds of analogue pulse modulation listed. |

### Flash quiz
1. Which three forms are listed under `AM`?
   - A) `PAM`, `PWM`, `PPM`
   - B) `PCM`, `DM`, `DPCM`
   - C) `FM`, `PM`, `QAM`
   - D) `DSB`, `SSB`, `VSB`
   - answer: D
   - why: The outline writes "AM (DSB, SSB, VSB)".
2. Which receiver is named in Unit 1?
   - A) Coherent receiver
   - B) Super-heterodyne receiver
   - C) Bandpass receiver
   - D) Incoherent receiver
   - answer: B
   - why: The super-heterodyne receiver is named in Unit 1. The other three appear in Unit 4.
3. Which of these is an analogue pulse modulation in this unit?
   - A) `PWM`
   - B) `PCM`
   - C) `FSK`
   - D) `DPCM`
   - answer: A
   - why: Unit 1 lists `PAM`, `PWM` and `PPM`.
4. What else do you study about `AM`, `FM` and `PM`?
   - A) Their channel capacity
   - B) Their constellation diagrams
   - C) Their frequency representations
   - D) Their source coding
   - answer: C
   - why: The unit covers these modulations "and their frequency representations".

---

## L4 · Digital Transmission Topics

- type: LESSON
- slug: 04-digital-transmission-topics
- minutes: 6
- xp: 15
- source pages: 1
- goal: After this page you can sort the Unit 2 topics into digital pulse, baseband and passband groups.

### Intro
Unit 2 is **Principle of digital transmission of data**. It is a long list. It is easier to remember in groups. (The grouping on this page is an added study aid.)

### Section: Digital pulse modulation and multiplexing
- Digital pulse modulation: `PCM`, `DM` and `DPCM`
- Multiplexing

### Section: Baseband topics
The unit lists a **baseband digital transmission system** and these topics:

- Line codes and power spectra
- Inter symbol interference
- Pulse shaping (Nyquist criterion)
- Equalization (zero-forcing)
- Baseband M-ary data
- Eye diagrams

### Section: Passband topics
The unit lists **digital passband modulation techniques**:

- `BASK`, `PSK`, `FSK` and `QAM`
- Binary and M-ary modulation schemes
- Constellation diagrams

### Visual (optional)
- table: columns DIGITAL PULSE | BASEBAND | PASSBAND, listing the topics above under each column
- caption: "Unit 2 in three groups."

### Key terms
| Term | Meaning |
|------|---------|
| Unit 2 | Principle of digital transmission of data. |
| `PCM`, `DM`, `DPCM` | The digital pulse modulation methods listed. |
| `BASK`, `PSK`, `FSK`, `QAM` | The digital passband modulation techniques listed. |

### Flash quiz
1. Which set is listed as digital pulse modulation?
   - A) `PAM`, `PWM`, `PPM`
   - B) `PCM`, `DM`, `DPCM`
   - C) `BASK`, `PSK`, `FSK`
   - D) `DSB`, `SSB`, `VSB`
   - answer: B
   - why: The outline writes "Digital Pulse Modulation (PCM, DM, DPCM)".
2. Which criterion is named with pulse shaping?
   - A) Zero-forcing
   - B) Wiener-Khinchin
   - C) Super-heterodyne
   - D) Nyquist
   - answer: D
   - why: The outline says "Pulse Shaping (Nyquist Criterion)".
3. Zero-forcing is named with which topic?
   - A) Equalization
   - B) Multiplexing
   - C) Line codes
   - D) Eye diagrams
   - answer: A
   - why: The outline says "Equalization (Zero-Forcing)".
4. Which of these is a digital passband modulation technique?
   - A) `VSB`
   - B) `PPM`
   - C) `QAM`
   - D) `DPCM`
   - answer: C
   - why: `QAM` is listed with `BASK`, `PSK` and `FSK`.

---

## L5 · Random Signals and Noise

- type: LESSON
- slug: 05-random-signals-and-noise
- minutes: 5
- xp: 12
- source pages: 1
- goal: After this page you can name the noise topics and process types of Unit 3.

### Intro
Unit 3 is **Random process and noise**. It gives you the tools to talk about signals you cannot predict exactly, and about noise.

### Section: Signals and noise
The unit lists:

- Random signals and processes
- Thermal noise and white noise
- Filtered noise
- Noise equivalent bandwidth

### Section: Measures and theorems
- Correlation and covariance
- Power spectral density (`PSD`)
- The Wiener-Khinchin theorem
- Input-output relationship

`PSD` is short for **power spectral density**.

### Section: Kinds of random process
Four kinds are named:

- Strict sense stationary process
- Wide sense stationary process
- Ergodic process
- Gaussian random process

### Visual (optional)
- table: columns NOISE | MEASURES AND THEOREMS | PROCESS TYPES, listing the topics above under each column

### Key terms
| Term | Meaning |
|------|---------|
| Unit 3 | Random process and noise. |
| `PSD` | Power spectral density. |

### Flash quiz
1. What does `PSD` stand for?
   - A) Pulse shaping design
   - B) Power spectral density
   - C) Passband signal detection
   - D) Probability of signal detection
   - answer: B
   - why: The unit lists `PSD` and also writes "Power spectral density" in full.
2. Which theorem is named in Unit 3?
   - A) Nyquist criterion
   - B) Shannon theorem
   - C) Wiener-Khinchin theorem
   - D) Sampling theorem
   - answer: C
   - why: Unit 3 lists "PSD and Wiener-Khinchin theorem".
3. Which of these is one of the process types listed?
   - A) Ergodic process
   - B) Coherent process
   - C) Binary process
   - D) Multiplexed process
   - answer: A
   - why: The listed types are strict sense stationary, wide sense stationary, ergodic and Gaussian.
4. Which pair of noise types is named?
   - A) Shot and flicker
   - B) Pink and white
   - C) Thermal and impulse
   - D) Thermal and white
   - answer: D
   - why: The unit lists "thermal, white noise".

---

## L6 · Communication Under Noise

- type: LESSON
- slug: 06-communication-under-noise
- minutes: 5
- xp: 12
- source pages: 1–2
- goal: After this page you can split the Unit 4 topics into analogue and digital parts.

### Intro
Unit 4 is **Performance of analogue and digital communication under noise**. It asks how well each system works when noise is present. It has two parts.

### Section: Noise in analogue communication
- Signal to noise ratio
- Bandpass receivers
- Noise in coherent receivers
- Noise in incoherent receivers
- Noise in `FM` detection

### Section: Noise in digital communication
- `BER`
- Detection of a single pulse in noise
- Optimum detection of binary `PAM`
- Optimum detection of `BPSK`
- Detection of `QPSK` and `QAM` in noise
- Optimum detection of binary `FSK`

### Visual (optional)
- table: columns ANALOGUE | DIGITAL, listing the topics above under each column
- caption: "Unit 4: the same question, asked of two kinds of system."

### Key terms
| Term | Meaning |
|------|---------|
| Unit 4 | Performance of analogue and digital communication under noise. |
| `BER` | A topic in the digital part. A later lecture explains it. |

### Flash quiz
1. Which topic belongs to the analogue part?
   - A) `BER`
   - B) Noise in `FM` detection
   - C) Optimum detection of `BPSK`
   - D) Detection of a single pulse in noise
   - answer: B
   - why: `FM` detection is listed under noise in analogue communication.
2. Which topic belongs to the digital part?
   - A) Signal to noise ratio
   - B) Noise in coherent receivers
   - C) `BER`
   - D) Bandpass receivers
   - answer: C
   - why: `BER` is the first topic under noise in digital communications.
3. Which two receiver cases are studied for analogue noise?
   - A) Coherent and incoherent
   - B) Binary and M-ary
   - C) Strict and wide sense
   - D) Baseband and passband
   - answer: A
   - why: The unit lists noise in coherent receivers and in incoherent receivers.
4. `QPSK` is studied in noise together with which technique?
   - A) `FM`
   - B) `PCM`
   - C) `VSB`
   - D) `QAM`
   - answer: D
   - why: The outline says "detection of QPSK and QAM in noise".

---

## L7 · Information Theory Topics

- type: LESSON
- slug: 07-information-theory-topics
- minutes: 4
- xp: 10
- source pages: 2
- goal: After this page you can name the three topics of Unit 5.

### Intro
Unit 5 is **Introduction to Information Theory**. It is the shortest unit.

### Section: The three topics
- Channel capacity
- Binary symmetric channels
- Introduction to source coding

### Section: How it fits the outcomes
One learning outcome is to **describe the basics of information theory**. This unit is where you do that.

It has `02` hours in the `L` column. The other columns are empty for this unit.

### Visual (optional)
- steps: Channel capacity → Binary symmetric channels → Source coding

### Key terms
| Term | Meaning |
|------|---------|
| Unit 5 | Introduction to Information Theory. |

### Flash quiz
1. Which topic is part of Unit 5?
   - A) Eye diagrams
   - B) Channel capacity
   - C) Multiplexing
   - D) Filtered noise
   - answer: B
   - why: Unit 5 lists channel capacity, binary symmetric channels and source coding.
2. What kind of channel is named?
   - A) Binary symmetric channel
   - B) Gaussian channel
   - C) Bandpass channel
   - D) M-ary channel
   - answer: A
   - why: The outline names "Binary Symmetric Channels".
3. What kind of coding is introduced?
   - A) Line coding
   - B) Error coding
   - C) Source coding
   - D) Pulse coding
   - answer: C
   - why: The unit includes an introduction to source coding. Line codes are in Unit 2.
4. How many `L` hours does Unit 5 have?
   - A) 6
   - B) 9
   - C) 11
   - D) 2
   - answer: D
   - why: Unit 5 shows `02` in the `L` column.

---

## L8 · Place Each Topic

- type: LAB
- slug: 08-place-each-topic
- minutes: 7
- xp: 22
- source pages: 1–2
- practises: L3, L4, L5, L6, L7
- goal: Put each topic in the correct syllabus unit.

### Brief
When you meet a topic, you should know where it sits in the course. Sort these ten topics into Units 1 to 5.

### Starter
```text
Units
1  Analogue modulation and demodulation
2  Principle of digital transmission of data
3  Random process and noise
4  Performance of analogue and digital communication under noise
5  Introduction to information theory

Topics
a) Eye diagrams
b) Super-heterodyne receiver
c) Ergodic process
d) BER
e) Source coding
f) VSB
g) Equalization (zero-forcing)
h) Noise equivalent bandwidth
i) Optimum detection of BPSK
j) Binary symmetric channels
```

### Tasks
1. Write a unit number next to each topic, `a` to `j`.
2. Check that every unit got two topics.
3. Say which unit you would study for "Noise in FM detection", and why.

### Expected result
Each unit has exactly two of the ten topics. "Noise in FM detection" goes in Unit 4.

### Hints
1. Topics about how well a system detects a signal in noise go in Unit 4.
2. Unit 3 is about noise and random processes on their own. Unit 5 is about channels and coding.

### Solution
```text
a) Eye diagrams                     -> 2
b) Super-heterodyne receiver        -> 1
c) Ergodic process                  -> 3
d) BER                              -> 4
e) Source coding                    -> 5
f) VSB                              -> 1
g) Equalization (zero-forcing)      -> 2
h) Noise equivalent bandwidth       -> 3
i) Optimum detection of BPSK        -> 4
j) Binary symmetric channels        -> 5
```
Unit 1 has `b` and `f`. Unit 2 has `a` and `g`. Unit 3 has `c` and `h`. Unit 4 has `d` and `i`. Unit 5 has `e` and `j`. "Noise in FM detection" is in Unit 4 because it is about the performance of a system under noise, even though `FM` itself is introduced in Unit 1.

---

## L9 · Read the Hours Table

- type: LESSON
- slug: 09-read-the-hours-table
- minutes: 5
- xp: 12
- source pages: 1–2
- goal: After this page you can read the hours for any unit and find the biggest one.

### Intro
The syllabus gives hours for each unit. They are split into four columns: `L`, `T`, `L/F` and `A`.

The outline does not say what these letters stand for. Check with your lecturer if you need to know.

### Section: The full table
| Unit | L | T | L/F | A |
|------|---|---|-----|---|
| 1. Analogue modulation and demodulation | 08 |  | 03 | 03 |
| 2. Digital transmission of data | 11 |  | 03 | 06 |
| 3. Random process and noise | 06 | 02 |  |  |
| 4. Performance under noise | 09 |  | 03 | 06 |
| 5. Information theory | 02 |  |  |  |
| **Total** | **36** | **02** | **09** | **15** |

An empty cell means no hours are listed there.

### Section: What stands out
- Unit 2 has the most `L` hours: 11.
- Unit 5 has the fewest `L` hours: 2.
- Only Unit 3 has `T` hours.
- Units 1, 2 and 4 are the ones with `L/F` hours.

### Visual (optional)
- bar chart: `L` hours per unit: Unit 1 = 8, Unit 2 = 11 (highlight), Unit 3 = 6, Unit 4 = 9, Unit 5 = 2

### Key terms
| Term | Meaning |
|------|---------|
| `L`, `T`, `L/F`, `A` | The four hour columns in the syllabus. The outline does not expand them. |

### Flash quiz
1. Which unit has the most `L` hours?
   - A) Unit 1
   - B) Unit 4
   - C) Unit 2
   - D) Unit 3
   - answer: C
   - why: Unit 2 has 11 hours in the `L` column.
2. What is the total of the `L` column?
   - A) 36
   - B) 15
   - C) 34
   - D) 62
   - answer: A
   - why: 8 + 11 + 6 + 9 + 2 = 36.
3. Which unit is the only one with `T` hours?
   - A) Unit 1
   - B) Unit 2
   - C) Unit 5
   - D) Unit 3
   - answer: D
   - why: Unit 3 shows `02` under `T`. No other unit has an entry there.
4. How many `A` hours does Unit 4 have?
   - A) 3
   - B) 6
   - C) 9
   - D) 15
   - answer: B
   - why: Unit 4 shows `06` under `A`.

---

## L10 · How You Are Assessed

- type: LESSON
- slug: 10-how-you-are-assessed
- minutes: 4
- xp: 10
- source pages: 2
- goal: After this page you can list each assessment and its share of the final mark.

### Intro
Your final mark comes from four pieces of work. Each one has a fixed percentage.

### Section: The four assessments
| Assessment type | Assessment method | Percentage |
|-----------------|-------------------|------------|
| In-course assessment | Assignment | 10 |
| In-course assessment | Lab / field work | 20 |
| In-course assessment | Mid semester assessment | 20 |
| End of course evaluation | End semester examination | 50 |

### Section: Two halves
Add the in-course parts: 10 + 20 + 20 = 50.

So half of your mark is earned **during** the course. The other half comes from the end semester examination.

### Visual (optional)
- stacked bar (100%): Assignment 10 | Lab / field work 20 | Mid semester 20 | End semester 50
- caption: "Half during the course, half at the end."

### Key terms
| Term | Meaning |
|------|---------|
| In-course assessment | Work assessed during the course: assignment, lab / field work and mid semester assessment. |
| End of course evaluation | The end semester examination. |

### Flash quiz
1. How much is the end semester examination worth?
   - A) 20%
   - B) 40%
   - C) 60%
   - D) 50%
   - answer: D
   - why: The end semester examination is 50% of the mark.
2. What is the total of the in-course assessment?
   - A) 30%
   - B) 50%
   - C) 40%
   - D) 70%
   - answer: B
   - why: 10 + 20 + 20 = 50.
3. Which part is worth the least?
   - A) Assignment
   - B) Lab / field work
   - C) Mid semester assessment
   - D) End semester examination
   - answer: A
   - why: The assignment is worth 10%.
4. Which two parts are worth the same?
   - A) Assignment and lab / field work
   - B) Mid semester assessment and end semester examination
   - C) Lab / field work and mid semester assessment
   - D) Assignment and end semester examination
   - answer: C
   - why: Both are worth 20%.

---

## L11 · Work Out Your Mark

- type: LAB
- slug: 11-work-out-your-mark
- minutes: 7
- xp: 22
- source pages: 2
- practises: L10
- goal: Combine four scores into a final mark using the course weights.

### Brief
Use the percentages to work out a student's final mark. Each score below is out of 100. The scores are made up for practice (added example).

### Starter
```text
Assessment                  Weight   Score (out of 100)
Assignment                    10          80
Lab / field work              20          75
Mid semester assessment       20          60
End semester examination      50          ??
```

### Tasks
1. Work out the marks earned from each in-course part: `score × weight / 100`.
2. Add them to get the in-course total out of 50.
3. The student scores 64 in the end semester examination. Work out the final mark out of 100.
4. A different target: the student wants a final mark of 75. What end semester score is needed?

### Expected result
An in-course total out of 50, a final mark out of 100, and the exam score needed for 75.

### Hints
1. The assignment gives `80 × 10 / 100 = 8` marks.
2. For task 4, subtract the in-course total from 75. The exam gives half a mark for each point of score.

### Solution
```text
Assignment      80 × 10 / 100 =  8
Lab / field     75 × 20 / 100 = 15
Mid semester    60 × 20 / 100 = 12
In-course total               = 35 (out of 50)

Exam            64 × 50 / 100 = 32
Final mark      35 + 32       = 67

Target 75:      75 - 35       = 40 marks needed from the exam
                40 × 100 / 50 = 80
```
The final mark with 64 in the examination is 67. To reach 75, the student needs 80 in the end semester examination.

---

## L12 · Books for the Course

- type: LESSON
- slug: 12-books-for-the-course
- minutes: 4
- xp: 10
- source pages: 2
- goal: After this page you can find the three reference books of the course.

### Intro
The outline lists three **reference books**. Use them when you want to read more about a topic.

### Section: Haykin and Moher
*Introduction to Analog & Digital Communications*, by Simon Haykin and Michael Moher. 2nd Edition, John Wiley & Sons, Inc., 2007.

### Section: Proakis and Salehi
*Communication Systems Engineering*, by John G. Proakis and Masoud Salehi. 2nd Edition, Prentice Hall, 2001.

### Section: Ziemer and Tranter
*Principles of Communications: Systems, Modulation and Noise*, by Rodger E. Ziemer and William H. Tranter. 7th Edition, Wiley & Sons, Inc., 2014.

### Visual (optional)
- table: columns BOOK | AUTHORS | EDITION | YEAR, one row per book

### Key terms
| Term | Meaning |
|------|---------|
| Reference book | A book listed by the course for further reading. |

### Flash quiz
1. Who wrote *Communication Systems Engineering*?
   - A) Haykin and Moher
   - B) Proakis and Salehi
   - C) Ziemer and Tranter
   - D) Haykin and Proakis
   - answer: B
   - why: The book is by John G. Proakis and Masoud Salehi.
2. Which book has "Noise" in its title?
   - A) *Communication Systems Engineering*
   - B) *Introduction to Analog & Digital Communications*
   - C) *Principles of Communications*
   - D) None of them
   - answer: C
   - why: Its full title is *Principles of Communications: Systems, Modulation and Noise*.
3. Which edition of the Ziemer and Tranter book is listed?
   - A) 2nd
   - B) 5th
   - C) 6th
   - D) 7th
   - answer: D
   - why: The outline lists the 7th Edition.
4. In which year was the listed Haykin and Moher edition published?
   - A) 2007
   - B) 2001
   - C) 2014
   - D) 2022
   - answer: A
   - why: The outline gives 2007 for the 2nd Edition.
