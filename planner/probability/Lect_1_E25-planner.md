---
module: probability
module_slug: probability
lesson: Lect_1_E25
lesson_slug: lect-1-e25
lesson_title: Basic Concepts of Probability
chapter_number: 1
source: class material/probability/Lect_1_E25.pdf
source_pages: 54
sub_lesson_count: 21
created: 2026-12-22
---

# Ch1 · Basic Concepts of Probability

## Overview
This chapter teaches the basic ideas of probability, using engineering examples. You will describe experiments and events, combine events, and use conditional probability, counting, independence, total probability and Bayes' theorem. After it, you can solve the lecture's exercises on your own.

## Sub-lesson map

| #   | Title | Type   | Min | XP | Source pages | Slug |
|-----|-------|--------|-----|----|--------------|------|
| L1  | From Sample to Population | LESSON | 7 | 15 | 3–7 | 01-from-sample-to-population |
| L2  | Experiments and Sample Spaces | LESSON | 6 | 15 | 8–11 | 02-experiments-and-sample-spaces |
| L3  | Events and Probability Rules | LESSON | 5 | 10 | 12–13 | 03-events-and-probability-rules |
| L4  | Judgment or Data | LESSON | 6 | 15 | 15–18 | 04-judgment-or-data |
| L5  | Classical Probability | LESSON | 5 | 15 | 19–20 | 05-classical-probability |
| L6  | Calculate Basic Probabilities | LAB | 10 | 30 | 14, 21 | 06-calculate-basic-probabilities |
| L7  | Subsets and Complements | LESSON | 5 | 15 | 22–24 | 07-subsets-and-complements |
| L8  | Union and Intersection | LESSON | 6 | 15 | 25–27 | 08-union-and-intersection |
| L9  | The Addition Rule | LESSON | 5 | 15 | 25, 27–28 | 09-the-addition-rule |
| L10 | Combine Events | LAB | 7 | 20 | 29 | 10-combine-events |
| L11 | Conditional Probability | LESSON | 7 | 20 | 30–31 | 11-conditional-probability |
| L12 | Shrink the Sample Space | LAB | 6 | 20 | 30–32 | 12-shrink-the-sample-space |
| L13 | Multiplication and Factorials | LESSON | 5 | 15 | 33–35 | 13-multiplication-and-factorials |
| L14 | Permutations | LESSON | 7 | 20 | 36–37 | 14-permutations |
| L15 | Combinations | LESSON | 8 | 20 | 38–40 | 15-combinations |
| L16 | Count the Arrangements | LAB | 8 | 25 | 41 | 16-count-the-arrangements |
| L17 | Independent Events | LESSON | 6 | 15 | 42–43 | 17-independent-events |
| L18 | Test for Independence | LAB | 8 | 25 | 44 | 18-test-for-independence |
| L19 | Total Probability | LESSON | 6 | 15 | 45–46 | 19-total-probability |
| L20 | Bayes' Theorem | LESSON | 8 | 20 | 47–50 | 20-bayes-theorem |
| L21 | Trace Faults with Bayes | LAB | 10 | 30 | 32, 51 | 21-trace-faults-with-bayes |

---

## L1 · From Sample to Population

- type: LESSON
- slug: 01-from-sample-to-population
- minutes: 7
- xp: 15
- source pages: 3–7
- goal: After this page you can tell whether a problem uses probabilistic or statistical reasoning.

### Intro
Engineers often cannot test everything. You test a few items and then say something about all of them. This idea is called inferential statistics.

### Section: Inferential statistics
**Inferential statistics** means drawing conclusions about a population based on information from a sample of the population.

The **population** is the whole group you care about. A **sample** is the part of it you actually look at.

It involves two steps:
- Gather data on a sample of a population.
- Analyze this data to make **inferences** (conclusions) about the entire population.

### Section: Why probability matters
When you make inferences about unknown population values from sample data, you need to understand **likelihood**, or **probability**. Engineers use it everywhere:
- Reliability engineering: probability of component failure.
- Structural design: probability of failure under load.
- Signal processing: probability of detection vs. false alarm.
- Manufacturing: probability of defect-free production.
- Traffic engineering: probability of congestion at intersections.

### Section: Two examples
**Concrete cube testing.** A civil engineer tests 500 concrete cubes from a batch of 10,000 cubes. 15 fail to meet the required compressive strength of 30 MPa.

```text
Sample:          500 cubes tested
Observation:     15 failures (15 / 500 = 3%)
Inference:       about 3% of the whole batch may be below standard
Recommendation:  further testing or batch rejection
```

**Steel rebar demand.** A project manager looks at the steel rebar used in the last five weeks.

```text
120, 135, 128, 142, 138 tonnes
Average: x̄ = 132.6 tonnes/week
Goal:    estimate demand for the coming week
Action:  place orders to avoid delays
```

Both use sample data to infer population behavior. This is statistical reasoning.

### Section: Two directions of reasoning
**Probabilistic reasoning:** you know the population, and you predict the sample.
Example: the defect rate of resistors from a plant is known to be 2%. What is the probability that the first resistor tested is defective?

**Statistical reasoning:** you observe a sample, and you estimate the population.
Example: the defect rate is unknown. You sample 200 resistors and use the observed defect rate to estimate the population defect rate.

### Visual
Two ovals, "Population" (left) and "Sample" (right). An arrow from Population to Sample labelled "Probability". An arrow from Sample to Population labelled "Statistics".

### Key terms
| Term | Meaning |
|------|---------|
| Population | The whole group you want to learn about |
| Sample | The part of the population you observe |
| Inference | A conclusion about the population drawn from a sample |
| Probabilistic reasoning | Know the population, predict the sample |
| Statistical reasoning | Observe the sample, estimate the population |

### Flash quiz

1. What does inferential statistics do?
   - A) Tests every item in a population
   - B) Draws conclusions about a population from a sample
   - C) Removes defective items from a batch
   - D) Lists all the items in a sample
   - answer: B
   - why: It uses information from a sample to conclude something about the whole population.
2. In the concrete cube example, what is the sample?
   - A) The 500 cubes tested
   - B) The 10,000 cubes in the batch
   - C) The 15 cubes that failed
   - D) The required strength of 30 MPa
   - answer: A
   - why: The sample is the part actually tested, which is 500 cubes.
3. A plant's defect rate is known to be 2%. You ask how likely the first tested resistor is defective. This is:
   - A) Statistical reasoning
   - B) Demand forecasting
   - C) Probabilistic reasoning
   - D) Gathering a population
   - answer: C
   - why: The population is known and you predict what a sample will show.
4. The average of `120, 135, 128, 142, 138` tonnes is:
   - A) 128.0
   - B) 135.0
   - C) 142.0
   - D) 132.6
   - answer: D
   - why: The sum is 663 and 663 / 5 = 132.6.

---

## L2 · Experiments and Sample Spaces

- type: LESSON
- slug: 02-experiments-and-sample-spaces
- minutes: 6
- xp: 15
- source pages: 8–11
- goal: After this page you can write the sample space of a simple experiment.

### Intro
Probability starts with an experiment. Before you can ask how likely something is, you must know everything that could happen.

### Section: What is an experiment?
An **experiment** is an activity that generates data. It can be just gathering information, or performing a test.

Engineering examples:
- Testing the tensile strength of a steel specimen.
- Measuring the voltage output of a sensor under varying temperatures.
- Counting the number of defective items in a production batch.
- Recording the time to failure of an electronic component.

**Coin tossing.** Toss a fair coin three times and watch the sequence of heads (`H`) and tails (`T`). Each toss is a **trial**. The sequence is the **outcome**. This models binary outcomes in digital systems, such as bit errors in a communication channel.

**Concrete strength.** Record the compressive strengths of a randomly selected group of 50 concrete cylinders from a batch used in a building project.

### Section: Sample space
The **sample space** (also called **outcome space**) is the set of all possible outcomes of an experiment. It is written `S` or `Ω`.

For three coin tosses:

```text
S = {TTT, TTH, THT, HTT, THH, HTH, HHT, HHH}
|S| = 2^3 = 8 possible outcomes
```

`|S|` means the number of outcomes in `S`.

### Section: Continuous sample spaces
Some sample spaces cannot be listed one by one, because the result is a measurement. You describe them with a rule.

```text
Compressive strength of concrete cylinders (MPa):
S = {x ∈ ℝ : 0 ≤ x ≤ 80}
(no negative strength, maximum assumed to be 80 MPa)

Time to failure of an LED bulb (hours):
S = {t ∈ ℝ : t ≥ 0}
```

Read `{x ∈ ℝ : 0 ≤ x ≤ 80}` as "all real numbers x from 0 to 80".

### Visual
Tree diagram for three coin tosses: each level splits into `H` and `T`, ending in 8 leaves labelled with the 8 sequences.

### Key terms
| Term | Meaning |
|------|---------|
| Experiment | An activity that generates data |
| Trial | One repetition inside an experiment, such as one toss |
| Outcome | One result of the experiment |
| Sample space `S` | The set of all possible outcomes |

### Flash quiz

1. What is a sample space?
   - A) The set of items you picked to test
   - B) The most likely outcome
   - C) The set of all possible outcomes of an experiment
   - D) The number of trials
   - answer: C
   - why: The sample space lists every outcome that can happen.
2. How many outcomes are there when a coin is tossed three times?
   - A) 8
   - B) 6
   - C) 3
   - D) 9
   - answer: A
   - why: Each toss has 2 results, so there are 2^3 = 8 sequences.
3. Which sample space fits the time to failure of an LED bulb?
   - A) `{0, 1}`
   - B) `{t ∈ ℝ : t ≥ 0}`
   - C) `{t ∈ ℝ : t < 0}`
   - D) `{1, 2, 3, 4, 5, 6}`
   - answer: B
   - why: Time is a real number that cannot be negative and has no stated upper limit.
4. In three coin tosses, what is one single toss called?
   - A) A sample space
   - B) An outcome space
   - C) A population
   - D) A trial
   - answer: D
   - why: Each toss is a trial and the whole sequence is the outcome.

---

## L3 · Events and Probability Rules

- type: LESSON
- slug: 03-events-and-probability-rules
- minutes: 5
- xp: 10
- source pages: 12–13
- goal: After this page you can name simple and compound events and check that a probability value is valid.

### Intro
You usually do not care about the whole sample space. You care about some outcomes in it. Those are called events.

### Section: Events
- **Event:** any subset (part) of a sample space. Written `A ⊆ S`.
- **Simple event:** each individual element of a sample space.
- **Compound event:** any event that includes two or more simple events.

Think of one die roll. It is a system with 6 states.

```text
S = {1, 2, 3, 4, 5, 6}
Simple event:   rolling a 4
Compound event: rolling an even number {2, 4, 6}
```

### Section: Probability and its axioms
**Probability** is a notion of chance or likelihood. `P(A)` means "the probability of event A".

**Axioms** are basic rules that are always true:

```text
1. 0 ≤ P(A) ≤ 1 for any event A
2. P(S) = 1   (the sample space is certain)
3. P(∅) = 0   (the impossible event has probability zero)
```

`∅` is the empty event: nothing in it, so it cannot happen.

In reliability work, `P(failure) = 0` means perfect reliability. `P(failure) = 1` means certain failure.

### Visual
A horizontal scale from 0 to 1. Label 0 "impossible (∅)" and 1 "certain (S)".

### Key terms
| Term | Meaning |
|------|---------|
| Event | Any subset of the sample space |
| Simple event | A single outcome |
| Compound event | Two or more simple events together |
| Probability | A measure of chance or likelihood, from 0 to 1 |
| `∅` | The impossible (empty) event |

### Flash quiz

1. Which is a compound event for one die roll?
   - A) Rolling a 1
   - B) Rolling a 4
   - C) Rolling a 6
   - D) Rolling an even number
   - answer: D
   - why: "Even" contains three simple events: 2, 4 and 6.
2. Which value can never be a probability?
   - A) 0
   - B) 1.2
   - C) 0.5
   - D) 1
   - answer: B
   - why: A probability must be between 0 and 1.
3. What is `P(S)`?
   - A) 0
   - B) 0.5
   - C) 1
   - D) The number of outcomes
   - answer: C
   - why: Some outcome in the sample space must happen, so it is certain.
4. A component has `P(failure) = 0`. This means:
   - A) Perfect reliability
   - B) Certain failure
   - C) It fails half of the time
   - D) Nothing is known about it
   - answer: A
   - why: A probability of zero means the failure is impossible.

---

## L4 · Judgment or Data

- type: LESSON
- slug: 04-judgment-or-data
- minutes: 6
- xp: 15
- source pages: 15–18
- goal: After this page you can estimate a probability from data and say when judgment is needed.

### Intro
There are three ways to get a probability:
1. **Subjective:** personal judgment.
2. **Relative frequency:** data from experiments.
3. **Classical:** equally likely outcomes.

This page covers the first two. The next page covers the third.

### Section: Subjective probability
The probability of event `A` is estimated using one person's **judgment** of the relevant circumstances.

Example: a senior project engineer estimates a 70% chance that a newly designed bridge will pass its load test on the first attempt. The estimate comes from experience with similar designs and materials.

It is useful when repeatable experiments are impossible. It is common in expert elicitation (asking experts), risk assessment and design reviews.

### Section: Relative frequency
Do (or observe) a procedure `n` times. Let `s` be the number of times event `A` actually happens. Then:

```text
P(A) ≈ s / n
```

Engineering uses:
- Reliability testing: failures out of `n` tests.
- Quality control: defects out of `n` items inspected.
- Traffic engineering: vehicle arrivals in a time interval.

As `n` gets very large, the relative frequency gets closer to the true probability. This is the **Law of Large Numbers**.

### Section: Worked examples
**Component failure rate.** 2,500 electronic components were tested under accelerated stress. 75 failed within 1,000 hours.

```text
P(failure within 1000 h) ≈ 75 / 2500 = 0.03
```

So about 3% of components are expected to fail within 1,000 hours.

**Vehicle accidents, 2009.**

```text
P(accident death) ≈ 33,800 / 10,800,000 ≈ 0.0031
```

### Visual
Three cards in a row: "Subjective: personal judgment", "Relative Frequency: empirical data", "Classical: equal likelihood". Highlight the first two.

### Key terms
| Term | Meaning |
|------|---------|
| Subjective probability | An estimate from personal judgment |
| Relative frequency | `s / n`, how often the event happened in `n` tries |
| Law of Large Numbers | As `n` grows, `s / n` approaches the true probability |

### Flash quiz

1. An engineer says a new bridge design has a 70% chance of passing, based on experience. Which approach is this?
   - A) Classical
   - B) Subjective
   - C) Relative frequency
   - D) Counting
   - answer: B
   - why: The value comes from personal judgment, not from repeated trials.
2. 75 of 2,500 components fail. What is the estimated failure probability?
   - A) 0.3
   - B) 0.003
   - C) 0.75
   - D) 0.03
   - answer: D
   - why: 75 / 2500 = 0.03.
3. In `P(A) ≈ s / n`, what is `s`?
   - A) The number of times `A` happened
   - B) The size of the sample space
   - C) The number of times the procedure was done
   - D) The number of times `A` did not happen
   - answer: A
   - why: `s` counts the occurrences of `A` and `n` counts all the tries.
4. What happens to `s / n` as `n` becomes very large?
   - A) It becomes 1
   - B) It becomes 0
   - C) It approaches the true probability
   - D) It becomes a subjective estimate
   - answer: C
   - why: This is the Law of Large Numbers.

---

## L5 · Classical Probability

- type: LESSON
- slug: 05-classical-probability
- minutes: 5
- xp: 15
- source pages: 19–20
- goal: After this page you can find a probability by counting equally likely outcomes.

### Intro
Sometimes you do not need any data. If every outcome has the same chance, you only need to count.

### Section: The classical approach
Suppose a procedure has `n` different simple events, each with an **equal chance** of happening. If event `A` can happen in `s` of these `n` ways, then:

```text
P(A) = s / n
```

Notice the `=` sign. Relative frequency gives an estimate (`≈`). The classical approach gives an exact value, but only when the outcomes are equally likely.

### Section: Die roll
A fair die is rolled (a 6-state system).

```text
P(4)         = 1/6
P({2, 4, 6}) = 3/6 = 1/2
```

### Section: Choosing at random
In Spring 2011, Minnesota State University, Mankato had 719 international students out of about 15,000 students. The probability that a randomly chosen student is international is:

```text
P(A) = s / n = 719 / 15000 ≈ 0.048
```

The same method works in manufacturing. In a lot of 10,000 components with 480 defective:

```text
P(defective) = 480 / 10000 = 0.048
```

### Visual
Six die faces in a row. Highlight 2, 4 and 6 with the caption "3 of 6 equally likely faces, so P = 1/2".

### Key terms
| Term | Meaning |
|------|---------|
| Classical probability | `s / n` when all `n` outcomes are equally likely |
| Fair | Every outcome has the same chance |

### Flash quiz

1. When can you use `P(A) = s / n` in the classical way?
   - A) When an expert gives an opinion
   - B) When `n` is small
   - C) When all simple events are equally likely
   - D) When the event is impossible
   - answer: C
   - why: The classical approach assumes an equal chance for every simple event.
2. For a fair die, what is `P({2, 4, 6})`?
   - A) 1/2
   - B) 1/6
   - C) 1/3
   - D) 2/3
   - answer: A
   - why: 3 of the 6 faces are even.
3. A lot has 10,000 components and 480 are defective. One is picked at random. `P(defective)` is:
   - A) 0.48
   - B) 0.048
   - C) 0.0048
   - D) 0.952
   - answer: B
   - why: 480 / 10000 = 0.048.
4. For a fair die, what is `P(4)`?
   - A) 4/6
   - B) 1/4
   - C) 1/2
   - D) 1/6
   - answer: D
   - why: Only one of the six equally likely faces is a 4.

---

## L6 · Calculate Basic Probabilities

- type: LAB
- slug: 06-calculate-basic-probabilities
- minutes: 10
- xp: 30
- source pages: 14, 21
- practises: L2, L3, L4, L5
- goal: Calculate probabilities and choose the right approach.

### Brief
Solve these problems from Exercises 1 and 2 of the lecture. For each one, decide first which approach fits: subjective, relative frequency or classical.

### Starter
```text
a) A fair coin is tossed twice.
b) A batch of 1,000 resistors contains 25 defective units. One is selected at random.
c) A concrete cube fails in compression with probability 0.08. 50 cubes are tested.
d) A fair six-sided die is rolled once.
e) 18 of 600 sensors produced in a day are found to be faulty.
```

### Tasks
1. For (a), write the sample space and find the probability of at least one head.
2. For (b), find the probability that the resistor is (i) defective and (ii) non-defective.
3. For (c), find how many failures you expect on average, and say which probability approach you used.
4. For (d), find P(odd number), P(number > 4) and P(number is 7).
5. For (e), estimate the probability that a randomly chosen sensor is faulty.
6. Give an example from your own engineering field where a subjective estimate is needed. Explain why the frequency and classical methods cannot be used.

### Expected result
Exact fractions or decimals between 0 and 1 for each probability, an expected number of failures, and a short justified example for task 6.

### Hints
1. "At least one head" means one head or two heads.
2. For (c), turn `P(A) ≈ s / n` around: `s ≈ n × P(A)`. For P(number is 7), ask whether 7 is in the sample space.

### Solution
```text
1. S = {HH, HT, TH, TT}
   P(at least one head) = 3/4 = 0.75
2. P(defective)     = 25/1000 = 0.025
   P(non-defective) = 975/1000 = 0.975
3. s ≈ n × P = 50 × 0.08 = 4 failures
   Approach: relative frequency
4. P(odd)  = |{1,3,5}| / 6 = 1/2
   P(> 4)  = |{5,6}| / 6 = 1/3
   P(7)    = 0 (impossible event)
5. P(faulty) ≈ 18/600 = 0.03
6. Sample answer: the chance that a brand new bridge design passes its first load test.
   No past trials of this design exist (no frequency), and pass and fail are not known
   to be equally likely (no classical method).
```
Tasks 1, 2 and 4 use the classical approach. Tasks 3 and 5 use relative frequency. Task 6 is open: any example works if repeated trials are impossible and the outcomes are not equally likely.

---

## L7 · Subsets and Complements

- type: LESSON
- slug: 07-subsets-and-complements
- minutes: 5
- xp: 15
- source pages: 22–24
- goal: After this page you can tell when one event is inside another and find the probability that an event does not happen.

### Intro
Events are sets of outcomes. So you can relate them like sets. Start with two ideas: "inside" and "not".

### Section: Subset (sub-event)
`A` is a **subset** of `B`, written `A ⊆ B`, if every member of `A` is also a member of `B`. If `A` happens, then `B` happens too.

Three coin tosses:

```text
A = one head           = {TTH, THT, HTT}
B = at least one head  = {TTH, THT, HTT, THH, HTH, HHT, HHH}
A ⊆ B
```

### Section: Complement
The **complement** of `A`, written `Ā`, contains all outcomes in `S` that are not in `A`.

```text
P(Ā) = 1 − P(A)
```

Three coin tosses with `A = {TTH, THT, HTT}`:

```text
Ā = {TTT, THH, HTH, HHT, HHH}
P(A) = 3/8,   P(Ā) = 5/8
```

### Visual
Two small set diagrams inside a box `S`: (1) circle A fully inside circle B; (2) circle A with everything outside it shaded and labelled `Ā`.

### Key terms
| Term | Meaning |
|------|---------|
| Subset `A ⊆ B` | Every outcome of `A` is also in `B` |
| Complement `Ā` | All outcomes in `S` that are not in `A` |

### Flash quiz

1. If `A ⊆ B` and `A` happens, then:
   - A) `B` cannot happen
   - B) `B` also happens
   - C) `B` happens half of the time
   - D) `A` is the complement of `B`
   - answer: B
   - why: Every outcome of `A` is also an outcome of `B`.
2. If `P(A) = 3/8`, then `P(Ā)` is:
   - A) 3/8
   - B) 1/8
   - C) 1
   - D) 5/8
   - answer: D
   - why: `P(Ā) = 1 − 3/8 = 5/8`.
3. In three coin tosses, what is the complement of "at least one head"?
   - A) `{TTT}`
   - B) `{HHH}`
   - C) `{TTH, THT, HTT}`
   - D) The empty event
   - answer: A
   - why: The only outcome without any head is `TTT`.
4. What is `P(A) + P(Ā)`?
   - A) 0
   - B) 0.5
   - C) 1
   - D) It depends on `A`
   - answer: C
   - why: `P(Ā) = 1 − P(A)`, so the two always add to 1.

---

## L8 · Union and Intersection

- type: LESSON
- slug: 08-union-and-intersection
- minutes: 6
- xp: 15
- source pages: 25–27
- goal: After this page you can list the outcomes of "A or B" and "A and B".

### Intro
Often you care about two events together. You may want either of them, or both.

### Section: Union
The **union** `A ∪ B` contains all elements that are in `A`, in `B`, or in both. Read it as "A or B".

Three coin tosses:

```text
A = {TTH, THT, HTT}         (one head)
B = {TTH, THH, HTH, HHH}    (head in third toss)

A ∪ B = {TTH, THT, HTT, THH, HTH, HHH}
P(A) = 3/8,   P(B) = 4/8,   P(A ∪ B) = 6/8
```

`TTH` is in both events, but you list it only once.

### Section: Intersection
The **intersection** `A ∩ B` contains all elements common to both `A` and `B`. Read it as "A and B".

For the two events above (added example):

```text
A ∩ B = {TTH}
P(A ∩ B) = 1/8
```

### Section: Mutually exclusive events
Two events are **mutually exclusive** (also called **disjoint**) if they cannot happen together:

```text
A ∩ B = ∅,   that is,  P(A ∩ B) = 0
```

For one die roll, "roll a 1" and "roll a 2" are mutually exclusive (added example).

### Visual
Two diagrams inside a box `S`: (1) two OVERLAPPING circles A and B with the overlap highlighted and labelled `A ∩ B`; (2) two separate circles A and B labelled "mutually exclusive". Note for the builder: the figure on PDF page 26 draws the circles apart, which is wrong for an intersection. Draw them overlapping.

### Key terms
| Term | Meaning |
|------|---------|
| Union `A ∪ B` | In `A`, in `B`, or in both |
| Intersection `A ∩ B` | In both `A` and `B` |
| Mutually exclusive | `A ∩ B = ∅`, they cannot both happen |

### Flash quiz

1. Which symbol means "A and B"?
   - A) `A ∪ B`
   - B) `A ⊆ B`
   - C) `A ∩ B`
   - D) `Ā`
   - answer: C
   - why: The intersection holds the outcomes common to both.
2. `A = {1, 2, 3}` and `B = {3, 4}`. What is `A ∪ B`?
   - A) `{1, 2, 3, 4}`
   - B) `{3}`
   - C) `{1, 2, 4}`
   - D) `{1, 2, 3, 3, 4}`
   - answer: A
   - why: The union holds everything in either set, listed once.
3. When are `A` and `B` mutually exclusive?
   - A) When `P(A) = P(B)`
   - B) When `A ∪ B = ∅`
   - C) When `A` is inside `B`
   - D) When `A ∩ B = ∅`
   - answer: D
   - why: Mutually exclusive events share no outcomes.
4. For three coin tosses, `A` = one head and `B` = head in third toss. What is `A ∩ B`?
   - A) `{HHH}`
   - B) `{TTH}`
   - C) `{THT, HTT}`
   - D) `∅`
   - answer: B
   - why: `TTH` is the only outcome with exactly one head that is in the third toss.

---

## L9 · The Addition Rule

- type: LESSON
- slug: 09-the-addition-rule
- minutes: 5
- xp: 15
- source pages: 25, 27–28
- goal: After this page you can calculate the probability that A or B happens.

### Intro
You want `P(A ∪ B)`. Adding `P(A)` and `P(B)` is a good start, but you must be careful not to count anything twice.

### Section: General addition rule
```text
P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
```

The outcomes in `A ∩ B` are counted once in `P(A)` and again in `P(B)`. So you subtract them once.

Check it with the coin tosses, where `A` = one head and `B` = head in third toss (added example):

```text
P(A ∪ B) = 3/8 + 4/8 − 1/8 = 6/8
```

### Section: Mutually exclusive events
If `A ∩ B = ∅`, there is nothing to subtract:

```text
P(A ∪ B) = P(A) + P(B)
```

### Visual
steps: P(A) circle + P(B) circle → overlap counted twice (highlight) → subtract overlap once.

### Key terms
| Term | Meaning |
|------|---------|
| Addition rule | `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)` |

### Flash quiz

1. Why do you subtract `P(A ∩ B)`?
   - A) Because it is impossible
   - B) Because it was counted twice
   - C) Because `A` and `B` are always disjoint
   - D) Because it is the complement
   - answer: B
   - why: The overlap is included in both `P(A)` and `P(B)`.
2. `P(A) = 0.3`, `P(B) = 0.6`, `P(A ∩ B) = 0.1`. What is `P(A ∪ B)`?
   - A) 0.9
   - B) 1.0
   - C) 0.18
   - D) 0.8
   - answer: D
   - why: 0.3 + 0.6 − 0.1 = 0.8 (added example).
3. For mutually exclusive events, `P(A ∪ B)` equals:
   - A) `P(A) + P(B)`
   - B) `P(A) × P(B)`
   - C) `P(A) − P(B)`
   - D) `1 − P(A)`
   - answer: A
   - why: Their intersection is empty, so nothing is subtracted.
4. `P(A) = 3/8`, `P(B) = 4/8`, `P(A ∩ B) = 1/8`. What is `P(A ∪ B)`?
   - A) 7/8
   - B) 8/8
   - C) 6/8
   - D) 1/8
   - answer: C
   - why: 3/8 + 4/8 − 1/8 = 6/8.

---

## L10 · Combine Events

- type: LAB
- slug: 10-combine-events
- minutes: 7
- xp: 20
- source pages: 29
- practises: L7, L8, L9
- goal: Use the complement and the addition rule on two problems.

### Brief
These are the problems from Exercise 3. Use the rules for complements and unions.

### Starter
```text
Problem 1:  P(A) = 0.4,  P(B) = 0.5,  P(A ∩ B) = 0.2

Problem 2:  A system has two components.
            Component 1 fails with probability 0.05.
            Component 2 fails with probability 0.03.
            Both fail with probability 0.01.
```

### Tasks
1. Find `P(A ∪ B)`.
2. Find `P(Ā)`.
3. Find `P(A ∪ B)` if `A` and `B` were mutually exclusive.
4. For the system, find the probability that at least one component fails.

### Expected result
Four decimal numbers between 0 and 1.

### Hints
1. "At least one fails" means component 1 fails or component 2 fails.
2. That is a union, so use `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`.

### Solution
```text
1. P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7
2. P(Ā)     = 1 − 0.4 = 0.6
3. P(A ∪ B) = 0.4 + 0.5 = 0.9
4. P(at least one fails) = 0.05 + 0.03 − 0.01 = 0.07
```
The overlap is subtracted once in tasks 1 and 4. In task 3 there is no overlap.

---

## L11 · Conditional Probability

- type: LESSON
- slug: 11-conditional-probability
- minutes: 7
- xp: 20
- source pages: 30–31
- goal: After this page you can calculate the probability of one event given that another happened.

### Intro
Sometimes you already know something happened. That changes what is still possible.

### Section: A smaller sample space
A "conditional" reduces or changes the sample space. You compute probabilities using the reduced sample space.

`P(B | A)` means "the probability of B given A".

```text
P(B | A) = P(A ∩ B) / P(A),   where P(A) > 0
```

### Section: Coin toss example
Exactly one head occurred, so `A = {TTH, THT, HTT}`. What is the probability that the third toss is a head?

Only these three outcomes remain possible. Only `TTH` has a head in the third toss.

```text
P(head in 3rd | one head) = 1/3
```

### Section: Component failure example
In a batch:

```text
P(H) = 0.02      (heat failure)
P(V) = 0.03      (vibration failure)
P(H ∩ V) = 0.005
```

A component has failed due to heat. What is the probability it also failed due to vibration?

```text
P(V | H) = P(V ∩ H) / P(H) = 0.005 / 0.02 = 0.25
```

Compare: without the information, `P(V) = 0.03`. Knowing about the heat failure raises it to 0.25.

### Visual
The 8 coin outcomes as tiles. Grey out the 5 that do not have exactly one head. Highlight `TTH` among the 3 that remain. Caption: "1 of 3".

### Key terms
| Term | Meaning |
|------|---------|
| Conditional probability `P(B | A)` | Probability of `B` when you know `A` happened |
| Reduced sample space | Only the outcomes still possible after `A` |

### Flash quiz

1. What does `P(B | A)` mean?
   - A) Probability of `A` and `B`
   - B) Probability of `A` given `B`
   - C) Probability of `B` given that `A` happened
   - D) Probability of `A` or `B`
   - answer: C
   - why: The event after the bar is the one you know happened.
2. Which formula is correct?
   - A) `P(B | A) = P(A ∩ B) / P(A)`
   - B) `P(B | A) = P(A ∩ B) / P(B)`
   - C) `P(B | A) = P(A) / P(B)`
   - D) `P(B | A) = P(A ∪ B) / P(A)`
   - answer: A
   - why: You divide the overlap by the probability of the known event.
3. `P(H) = 0.02` and `P(H ∩ V) = 0.005`. What is `P(V | H)`?
   - A) 0.005
   - B) 0.4
   - C) 0.025
   - D) 0.25
   - answer: D
   - why: 0.005 / 0.02 = 0.25.
4. In three tosses with exactly one head, what is the probability that the third toss is the head?
   - A) 1/8
   - B) 1/3
   - C) 1/2
   - D) 3/8
   - answer: B
   - why: The reduced sample space has 3 outcomes and only `TTH` qualifies.

---

## L12 · Shrink the Sample Space

- type: LAB
- slug: 12-shrink-the-sample-space
- minutes: 6
- xp: 20
- source pages: 30–32
- practises: L11
- goal: Calculate conditional probabilities from counts and from coin outcomes.

### Brief
Find probabilities when you already know something happened. Use `P(B | A) = P(A ∩ B) / P(A)`.

### Starter
```text
A structural engineer inspects 200 beams.
30 have cracks, 20 have corrosion, and 10 have both.
```

### Tasks
1. Write `P(cracks)` and `P(cracks ∩ corrosion)`.
2. A beam has cracks. Find the probability that it also has corrosion.
3. A beam has corrosion. Find the probability that it also has cracks. (added example)
4. Three coins are tossed and you know at least one head occurred. Find the probability of three heads. (added example)

### Expected result
Fractions between 0 and 1. Tasks 2 and 3 give different answers.

### Hints
1. "Given" tells you which group becomes your new sample space.
2. In task 2, look only at the 30 cracked beams. How many of them are corroded?

### Solution
```text
1. P(cracks) = 30/200 = 0.15,   P(cracks ∩ corrosion) = 10/200 = 0.05
2. P(corrosion | cracks) = 0.05 / 0.15 = 1/3
3. P(cracks | corrosion) = 0.05 / 0.10 = 1/2
4. Reduced space has 7 outcomes (all except TTT).  P(HHH | at least one head) = 1/7
```
The order matters: `P(B | A)` and `P(A | B)` divide by different numbers.

---

## L13 · Multiplication and Factorials

- type: LESSON
- slug: 13-multiplication-and-factorials
- minutes: 5
- xp: 15
- source pages: 33–35
- goal: After this page you can count the ways to do a sequence of steps and calculate factorials.

### Intro
Classical probability needs counting. Listing every outcome is slow. These tools count for you.

### Section: The multiplication rule
The **fundamental counting principle**: suppose one operation can be done in `n1` ways, a second in `n2` ways, and so on up to a `k`-th in `nk` ways. Then the number of ways to do the whole sequence is:

```text
n1 × n2 × ··· × nk
```

Example: a digital system uses a 4-bit binary code. How many different codes are possible?

```text
2 × 2 × 2 × 2 = 2^4 = 16
```

### Section: Factorial notation
For a positive integer `n`, `n!` (read "n factorial") is:

```text
n! = n × (n−1) × (n−2) × ··· × 2 × 1
0! = 1   (by convention)
```

```text
4! = 4 × 3 × 2 × 1 = 24
5! = 120
6! = 720
```

### Visual
Four empty slots labelled "bit 1" to "bit 4", each with "2 choices", multiplied to 16.

### Key terms
| Term | Meaning |
|------|---------|
| Multiplication rule | Multiply the number of ways for each step |
| Factorial `n!` | Product of all whole numbers from `n` down to 1 |

### Flash quiz

1. How many different 4-bit codes are there?
   - A) 8
   - B) 16
   - C) 4
   - D) 24
   - answer: B
   - why: Each bit has 2 choices, so 2^4 = 16.
2. What is `4!`?
   - A) 10
   - B) 16
   - C) 120
   - D) 24
   - answer: D
   - why: 4 × 3 × 2 × 1 = 24.
3. What is `0!`?
   - A) 1
   - B) 0
   - C) Undefined
   - D) 10
   - answer: A
   - why: By convention, `0! = 1`.
4. A machine has 3 settings for speed and 5 for heat. How many setting pairs are there? (added example)
   - A) 8
   - B) 125
   - C) 15
   - D) 30
   - answer: C
   - why: By the multiplication rule, 3 × 5 = 15.

---

## L14 · Permutations

- type: LESSON
- slug: 14-permutations
- minutes: 7
- xp: 20
- source pages: 36–37
- goal: After this page you can count ordered arrangements, including ones with identical items.

### Intro
When order matters, "A then B" is different from "B then A".

### Section: Permutations
A **permutation** is an ordered arrangement of objects. The number of permutations of `n` distinct objects taken `r` at a time is:

```text
nPr = n! / (n − r)!
```

Example: a production line has 5 stations. In how many ways can 3 different tasks be assigned to 3 of the stations?

```text
5P3 = 5! / (5 − 3)! = 120 / 2 = 60
```

### Section: Permutations with repetition
Sometimes some objects look the same. Suppose there are `n` objects where `n1` are alike, `n2` are alike, and so on up to `nk`. The number of distinct permutations is:

```text
n! / (n1! n2! ··· nk!)
```

Example (signal encoding): how many distinct 6-bit sequences contain exactly 2 ones and 4 zeros?

```text
6! / (2! 4!) = 720 / (2 × 24) = 15
```

### Visual
Five station boxes. Show three tasks placed one by one with choices 5 × 4 × 3 = 60 (added example of the same result).

### Key terms
| Term | Meaning |
|------|---------|
| Permutation | An ordered arrangement |
| `nPr` | Number of ordered arrangements of `r` objects from `n` |

### Flash quiz

1. In a permutation:
   - A) Order does not matter
   - B) Order matters
   - C) Objects are always identical
   - D) You must use all `n` objects
   - answer: B
   - why: A permutation is an ordered arrangement.
2. What is `5P3`?
   - A) 10
   - B) 15
   - C) 60
   - D) 125
   - answer: C
   - why: `5! / 2! = 120 / 2 = 60`.
3. How many distinct 6-bit sequences have exactly 2 ones and 4 zeros?
   - A) 15
   - B) 30
   - C) 64
   - D) 720
   - answer: A
   - why: `6! / (2! 4!) = 15`.
4. Why do you divide by `n1!`, `n2!`, …?
   - A) To make the answer a probability
   - B) Because order never matters
   - C) To count only the first object
   - D) Because swapping identical objects gives nothing new
   - answer: D
   - why: Arrangements that differ only by swapping alike objects are the same.

---

## L15 · Combinations

- type: LESSON
- slug: 15-combinations
- minutes: 8
- xp: 20
- source pages: 38–40
- goal: After this page you can count selections and use them to find a probability.

### Intro
Sometimes you only care who is chosen, not in which order. That is a combination.

### Section: Combinations
A **combination** is a selection of objects where order does not matter. The number of combinations of `n` objects taken `r` at a time is:

```text
nCr = (n choose r) = n! / (r! (n − r)!)
```

Example: from 10 concrete cubes, 3 are selected for testing. How many different groups can be formed?

```text
10C3 = 10! / (3! 7!) = 120
```

### Section: Permutation or combination?
| | Permutations | Combinations |
|---|---|---|
| Order | matters | does not matter |
| Examples | arranging tasks on an assembly line, assigning passwords to devices | selecting samples for testing, choosing team members |
| Formula | `n! / (n−r)!` | `n! / (r! (n−r)!)` |

### Section: Probability by counting
When outcomes are equally likely:

```text
P(A) = number of ways A can occur / total number of outcomes
```

Example: a lot has 8 good and 4 defective components. Three are selected at random. What is the probability that exactly 1 is defective?

Choose 1 of the 4 defective, and 2 of the 8 good. Divide by all ways to choose 3 of 12.

```text
P = (4C1 × 8C2) / 12C3 = (4 × 28) / 220 = 112 / 220 ≈ 0.509
```

### Visual
12 dots: 8 green (good), 4 red (defective). An arrow picks a group of 3 containing 1 red and 2 green.

### Key terms
| Term | Meaning |
|------|---------|
| Combination | A selection where order does not matter |
| `nCr` | Number of ways to choose `r` objects from `n` |

### Flash quiz

1. Which task is a combination problem?
   - A) Arranging tasks on an assembly line
   - B) Assigning passwords to devices
   - C) Selecting samples for testing
   - D) Ranking runners in a race
   - answer: C
   - why: For a test sample, only which items are chosen matters.
2. What is `10C3`?
   - A) 120
   - B) 720
   - C) 30
   - D) 1000
   - answer: A
   - why: `10! / (3! 7!) = 120`.
3. From 8 good and 4 defective parts you pick 3. Which counts the ways to get exactly 1 defective?
   - A) `4C1 + 8C2`
   - B) `4C1 × 8C2`
   - C) `12C1`
   - D) `4C3`
   - answer: B
   - why: You need 1 defective and 2 good, so you multiply the two counts.
4. How is `nCr` related to `nPr`?
   - A) `nCr = nPr × r!`
   - B) They are always equal
   - C) `nCr = nPr − r`
   - D) `nCr = nPr / r!`
   - answer: D
   - why: The formula for `nCr` has an extra `r!` in the denominator, which removes the ordering.

---

## L16 · Count the Arrangements

- type: LAB
- slug: 16-count-the-arrangements
- minutes: 8
- xp: 25
- source pages: 41
- practises: L13, L14, L15
- goal: Pick the right counting tool for each problem and calculate the answer.

### Brief
These are the problems from Exercise 5. For each one, ask: does order matter, and are any items alike?

### Starter
```text
a) A digital system uses 5-bit codes.
b) 4 engineers are selected from 12 for a design team.
c) 6 different tasks are arranged in a sequence on an assembly line.
d) 8-bit strings with exactly 3 ones.
```

### Tasks
1. How many distinct 5-bit codes are possible?
2. In how many ways can the team be selected?
3. In how many ways can the tasks be arranged?
4. How many distinct 8-bit strings contain exactly 3 ones?

### Expected result
Four whole numbers, each with the method you used.

### Hints
1. The tools are: multiplication rule, `nCr`, factorial, and permutations with repetition.
2. A team has no order. An 8-bit string with 3 ones has 3 alike ones and 5 alike zeros.

### Solution
```text
1. 2^5 = 32                                   (multiplication rule)
2. 12C4 = 12! / (4! 8!) = 495                 (combination)
3. 6! = 720                                   (permutation of all 6)
4. 8! / (3! 5!) = 56                          (permutations with repetition)
```
Task 4 also equals `8C3`: you choose which 3 positions hold the ones.

---

## L17 · Independent Events

- type: LESSON
- slug: 17-independent-events
- minutes: 6
- xp: 15
- source pages: 42–43
- goal: After this page you can decide whether two events are independent and find the probability of both.

### Intro
Sometimes knowing that one event happened tells you nothing about another. Such events are independent.

### Section: Definition
Events `A` and `B` are **independent** if the occurrence of one does not affect the probability of the other:

```text
P(A ∩ B) = P(A) × P(B)
```

This is the same as saying:

```text
P(B | A) = P(B)   and   P(A | B) = P(A)
```

Example: two components operate independently. Component 1 fails with probability 0.01 and component 2 with probability 0.02.

```text
P(both fail) = 0.01 × 0.02 = 0.0002
```

### Section: Independent or dependent?
| Independent | Dependent |
|---|---|
| `P(A ∩ B) = P(A) P(B)` | `P(A ∩ B) ≠ P(A) P(B)` |
| Coin tosses | Drawing cards without replacement |
| Independent component failures | Cascading system failures |
| Sampling with replacement | Sampling without replacement |

**With replacement** means you put the item back before the next draw. **Cascading** means one failure causes the next.

Do not mix this up with mutually exclusive events. Mutually exclusive means both cannot happen, so `P(A ∩ B) = 0`.

### Visual
The comparison table above, with a green header for Independent and a red one for Dependent.

### Key terms
| Term | Meaning |
|------|---------|
| Independent events | One does not change the probability of the other |
| Dependent events | One changes the probability of the other |

### Flash quiz

1. Which condition shows that `A` and `B` are independent?
   - A) `P(A ∩ B) = 0`
   - B) `P(A ∩ B) = P(A) × P(B)`
   - C) `P(A ∪ B) = P(A) + P(B)`
   - D) `P(A) = P(B)`
   - answer: B
   - why: This is the definition of independence.
2. Which is a dependent case?
   - A) Tossing a coin twice
   - B) Sampling with replacement
   - C) Two components that fail independently
   - D) Drawing cards without replacement
   - answer: D
   - why: Removing a card changes what can be drawn next.
3. Two independent components fail with probabilities 0.01 and 0.02. `P(both fail)` is:
   - A) 0.0002
   - B) 0.03
   - C) 0.002
   - D) 0.0298
   - answer: A
   - why: 0.01 × 0.02 = 0.0002.
4. If `A` and `B` are independent, then `P(A | B)` equals:
   - A) `P(B)`
   - B) `P(A ∩ B)`
   - C) `P(A)`
   - D) 0
   - answer: C
   - why: Knowing `B` does not change the probability of `A`.

---

## L18 · Test for Independence

- type: LAB
- slug: 18-test-for-independence
- minutes: 8
- xp: 25
- source pages: 44
- practises: L17 (also L9 and L11)
- goal: Check whether events are independent and calculate system failure probabilities.

### Brief
These are the problems from Exercise 6. They mix the addition rule, conditional probability and independence.

### Starter
```text
Problem 1:  P(A) = 0.4,  P(B) = 0.5,  P(A ∩ B) = 0.2

Problem 2:  Two components operate independently.
            Failure probabilities are 0.01 and 0.03.
```

### Tasks
1. Find `P(A ∪ B)`, `P(A | B)` and `P(B | A)`.
2. Are `A` and `B` independent? Why?
3. For the two components, find the probability that both fail.
4. Find the probability that at least one fails.
5. Find the probability that neither fails.

### Expected result
Decimal numbers, plus a yes or no with a reason for task 2.

### Hints
1. To test independence, compare `P(A) × P(B)` with `P(A ∩ B)`.
2. "Neither fails" is the complement of "at least one fails".

### Solution
```text
1. P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7
   P(A | B) = 0.2 / 0.5 = 0.4
   P(B | A) = 0.2 / 0.4 = 0.5
2. Yes. P(A) × P(B) = 0.4 × 0.5 = 0.2 = P(A ∩ B)
3. P(both)         = 0.01 × 0.03 = 0.0003
4. P(at least one) = 0.01 + 0.03 − 0.0003 = 0.0397
5. P(neither)      = 1 − 0.0397 = 0.9603
```
In task 1, `P(A | B) = P(A)` and `P(B | A) = P(B)`, which also shows independence.

---

## L19 · Total Probability

- type: LESSON
- slug: 19-total-probability
- minutes: 6
- xp: 15
- source pages: 45–46
- goal: After this page you can find the overall probability of an event that can happen through several sources.

### Intro
A factory has several machines. Each has its own defect rate. What is the defect rate of the whole factory?

### Section: Partition of the sample space
Let `B1, B2, …, Bn` be events that are **mutually exclusive** (no two happen together) and **exhaustive** (together they cover all of `S`). This is called a **partition** of `S`.

Then for any event `A`:

```text
P(A) = Σ P(A | Bi) × P(Bi)      (sum for i = 1 to n)
     = P(A | B1) P(B1) + P(A | B2) P(B2) + ···
```

`Σ` means "add up". In engineering, `Bi` can mean "machine i produced the item" and `A` can mean "the item is defective".

### Section: Two production lines
Line 1 makes 60% of items with a 2% defect rate. Line 2 makes 40% with a 5% defect rate. `D` means "defective".

```text
P(D) = P(D | L1) P(L1) + P(D | L2) P(L2)
     = (0.02)(0.60) + (0.05)(0.40)
     = 0.012 + 0.020
     = 0.032
```

So 3.2% of all items are defective.

### Visual
Probability tree: root splits to L1 (0.60) and L2 (0.40); each splits to D (0.02 or 0.05) and not D. Highlight the two D paths with products 0.012 and 0.020.

### Key terms
| Term | Meaning |
|------|---------|
| Exhaustive | The events together cover the whole sample space |
| Partition | Mutually exclusive and exhaustive events |
| Law of total probability | Add `P(A | Bi) P(Bi)` over the partition |

### Flash quiz

1. A partition of `S` consists of events that are:
   - A) Independent and equally likely
   - B) Mutually exclusive and exhaustive
   - C) Subsets of each other
   - D) Impossible
   - answer: B
   - why: They do not overlap and together they cover all of `S`.
2. Line 1: 60% of items, 2% defective. Line 2: 40%, 5% defective. The overall defect rate is:
   - A) 7%
   - B) 3.5%
   - C) 1%
   - D) 3.2%
   - answer: D
   - why: 0.012 + 0.020 = 0.032. You must weight each rate by the line's share.
3. In the law of total probability, each defect rate is multiplied by:
   - A) The probability of that source
   - B) The number of defects
   - C) The other line's defect rate
   - D) `P(A)`
   - answer: A
   - why: Each term is `P(A | Bi) × P(Bi)`.
4. In the example, what does `P(D | L2)` equal?
   - A) 0.40
   - B) 0.02
   - C) 0.05
   - D) 0.020 × 0.40
   - answer: C
   - why: It is the defect rate of Line 2.

---

## L20 · Bayes' Theorem

- type: LESSON
- slug: 20-bayes-theorem
- minutes: 8
- xp: 20
- source pages: 47–50
- goal: After this page you can update a probability after seeing evidence.

### Intro
You found a defective item. Which line did it come from? Bayes' theorem works backwards from the result to the cause.

### Section: The theorem
For a partition `B1, …, Bn` and an event `A` with `P(A) > 0`:

```text
P(Bj | A) = P(A | Bj) P(Bj) / Σ P(A | Bi) P(Bi)
```

The bottom part is the total probability `P(A)`.

- **Prior** `P(Bj)`: your initial belief.
- **Likelihood** `P(A | Bj)`: how likely the evidence is if `Bj` is true.
- **Posterior** `P(Bj | A)`: your updated belief.

### Section: Where did the defect come from?
Line 1 makes 60% of items (2% defective). Line 2 makes 40% (5% defective). From before, `P(D) = 0.032`. A defective item is found.

```text
P(L1 | D) = P(D | L1) P(L1) / P(D) = (0.02)(0.60) / 0.032 = 0.012 / 0.032 = 0.375
P(L2 | D) = P(D | L2) P(L2) / P(D) = (0.05)(0.40) / 0.032 = 0.020 / 0.032 = 0.625
```

Line 1 makes more items (60%). But a defective item more likely came from Line 2 (62.5%), because Line 2 has a higher defect rate.

### Section: Is there really a crack?
A structural health monitoring sensor detects cracks:

```text
P(detect | crack)    = 0.95
P(detect | no crack) = 0.02   (false alarm rate)
P(crack)             = 0.01   (prior)
```

The sensor alarms. What is the probability that a crack is really there?

```text
P(crack | alarm) = (0.95)(0.01) / [(0.95)(0.01) + (0.02)(0.99)]
                 = 0.0095 / (0.0095 + 0.0198)
                 ≈ 0.324
```

Only about 32%, even with a good sensor. Cracks are rare, so many alarms are false.

### Visual
steps: Prior 0.01 → Evidence: alarm → Posterior 0.324. Below it, a bar split into true alarms (0.0095) and false alarms (0.0198).

### Key terms
| Term | Meaning |
|------|---------|
| Prior | Probability before seeing the evidence |
| Likelihood | Probability of the evidence given a cause |
| Posterior | Probability after seeing the evidence |

### Flash quiz

1. What is the prior?
   - A) The probability after the evidence
   - B) The false alarm rate
   - C) The initial belief `P(Bj)`
   - D) The total probability `P(A)`
   - answer: C
   - why: The prior is what you believe before you see any evidence.
2. A defective item is found in the two-line example. `P(L2 | D)` is:
   - A) 0.625
   - B) 0.40
   - C) 0.375
   - D) 0.05
   - answer: A
   - why: 0.020 / 0.032 = 0.625.
3. What goes in the denominator of Bayes' theorem?
   - A) The prior only
   - B) The total probability of the evidence
   - C) The number of causes
   - D) The posterior
   - answer: B
   - why: It is `Σ P(A | Bi) P(Bi)`, which equals `P(A)`.
4. Why is `P(crack | alarm)` only about 0.324?
   - A) The sensor misses most cracks
   - B) The sensor never alarms
   - C) The false alarm rate is 95%
   - D) Cracks are rare, so false alarms are a large share of all alarms
   - answer: D
   - why: False alarms (0.0198) are about twice as frequent as true alarms (0.0095).

---

## L21 · Trace Faults with Bayes

- type: LAB
- slug: 21-trace-faults-with-bayes
- minutes: 10
- xp: 30
- source pages: 32, 51
- practises: L19, L20
- goal: Find overall defect rates and work backwards to the most likely cause.

### Brief
These are the problems from Exercise 7, plus the machine problem from Exercise 4. First find the total probability, then use Bayes' theorem.

### Starter
```text
Problem 1:  Three suppliers provide 50%, 30% and 20% of components,
            with defect rates 1%, 2% and 4%.

Problem 2:  A test detects a fault with probability 0.90 when the fault is present.
            Its false positive rate is 0.05. The prior fault probability is 0.02.

Problem 3:  Machine A makes 60% of products (2% defective).
            Machine B makes 40% (5% defective).
```

### Tasks
1. For problem 1, find the overall defect rate.
2. A component is defective. Find the probability that it came from each supplier.
3. For problem 2, find the probability that a fault is present given a positive test.
4. For problem 3, a randomly selected item is defective. Find the probability it was made by Machine A.

### Expected result
An overall rate, three posterior probabilities that add to 1, and two more posterior probabilities.

### Hints
1. Multiply each share by its rate, then add.
2. Each posterior is one of those products divided by the total. In problem 2, "no fault" has probability 0.98.

### Solution
```text
1. P(D) = (0.01)(0.50) + (0.02)(0.30) + (0.04)(0.20)
        = 0.005 + 0.006 + 0.008 = 0.019

2. P(S1 | D) = 0.005 / 0.019 ≈ 0.263
   P(S2 | D) = 0.006 / 0.019 ≈ 0.316
   P(S3 | D) = 0.008 / 0.019 ≈ 0.421

3. P(fault | positive) = (0.90)(0.02) / [(0.90)(0.02) + (0.05)(0.98)]
                       = 0.018 / (0.018 + 0.049) = 0.018 / 0.067 ≈ 0.269

4. P(D) = (0.02)(0.60) + (0.05)(0.40) = 0.032
   P(A | D) = 0.012 / 0.032 = 0.375
```
Supplier 3 delivers the fewest components but is the most likely source of a defective one. In problem 2, a positive test still means the fault is present only about 27% of the time.
