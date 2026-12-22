---
module: probability
module_slug: probability
lesson: Lect_2_E25
lesson_slug: lect-2-e25
lesson_title: Discrete Probability Distributions
chapter_number: 2
source: class material/probability/Lect_2_E25.pdf
source_pages: 48
sub_lesson_count: 22
created: 2026-12-22
---

# Ch2 · Discrete Probability Distributions

## Overview
This chapter explains random variables, their mean and variance, and four discrete distributions: Bernoulli, Binomial, Poisson and Hypergeometric. After it, you can pick the right distribution for an engineering problem and work out its probabilities, mean and variance.

The slides are MC3020 Discrete Probability Distributions, by Dr. T. Mayooran, University of Jaffna.

Build notes for the web developer:
- "Source pages" are PDF page numbers.
- Formulas are written here in plain Unicode text. Render them as real maths: stacked fractions, real superscripts and subscripts, and `C(n, x)` as the "n choose x" bracket symbol (two numbers stacked inside tall round brackets). The slides also write it as nCx.
- Symbols used: `μ` mean, `σ` standard deviation, `σ²` variance, `λ` average rate, `Σ` sum.
- The slides give no solutions for the exercises (Exercises 1 to 7 and the four extra problems). The lab solutions were worked out for this planner. Final answers are rounded to 4 decimal places unless shown otherwise.
- Where something is not in the slides, it is marked `(added example)`, `(added note)` or `(added answer)`. Keep short notes visible on the page.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | Random Variables               | LESSON | 5   | 10 | 3–5          | 01-random-variables |
| L2  | Discrete or Continuous         | LESSON | 4   | 10 | 6–7          | 02-discrete-or-continuous |
| L3  | The Probability Mass Function  | LESSON | 6   | 15 | 8–10         | 03-the-probability-mass-function |
| L4  | Check a Distribution           | LAB    | 7   | 20 | 4–5, 8–10    | 04-check-a-distribution |
| L5  | Expected Value                 | LESSON | 6   | 15 | 11           | 05-expected-value |
| L6  | Variance and Spread            | LESSON | 7   | 15 | 12           | 06-variance-and-spread |
| L7  | Breakdowns and Power Surges    | LAB    | 10  | 30 | 13           | 07-breakdowns-and-power-surges |
| L8  | Bernoulli Trials               | LESSON | 8   | 20 | 14, 16–19    | 08-bernoulli-trials |
| L9  | Practise Bernoulli             | LAB    | 6   | 20 | 20           | 09-practise-bernoulli |
| L10 | When Binomial Fits             | LESSON | 7   | 15 | 22–24        | 10-when-binomial-fits |
| L11 | The Binomial Formula           | LESSON | 8   | 20 | 22, 25–26    | 11-the-binomial-formula |
| L12 | Solve Binomial Questions       | LESSON | 7   | 15 | 26–27        | 12-solve-binomial-questions |
| L13 | Packets and Cables             | LAB    | 10  | 30 | 28           | 13-packets-and-cables |
| L14 | Catch Proxy Signatures         | LAB    | 10  | 30 | 29           | 14-catch-proxy-signatures |
| L15 | Sensors and Concrete Cubes     | LAB    | 10  | 30 | 30–31        | 15-sensors-and-concrete-cubes |
| L16 | The Poisson Distribution       | LESSON | 8   | 20 | 32–33, 36    | 16-the-poisson-distribution |
| L17 | Scale the Poisson Rate         | LESSON | 5   | 10 | 34–35        | 17-scale-the-poisson-rate |
| L18 | Count Calls and Errors         | LAB    | 10  | 30 | 37–38        | 18-count-calls-and-errors |
| L19 | Defects and Pump Failures      | LAB    | 9   | 25 | 39–40        | 19-defects-and-pump-failures |
| L20 | Sampling Without Replacement   | LESSON | 8   | 20 | 41–43        | 20-sampling-without-replacement |
| L21 | Inspect a Batch                | LAB    | 9   | 25 | 44           | 21-inspect-a-batch |
| L22 | Choose the Right Distribution  | LESSON | 7   | 15 | 45–46        | 22-choose-the-right-distribution |

---

## L1 · Random Variables

- type: LESSON
- slug: 01-random-variables
- minutes: 5
- xp: 10
- source pages: 3–5
- goal: After this page you can turn the outcomes of an experiment into a random variable and list its probabilities.

### Intro
Many experiments end in words, such as "heads, tails". Maths works better with numbers. A random variable gives each outcome a number.

### Section: What is a random variable?
A **random variable** is a quantitative variable whose values are decided by **chance**. "Quantitative" means its values are numbers.

We use a capital letter, like `X`, to name the random variable. We use small letters, like `x1, x2, …`, to list its possible values. Each value has a probability, written `P(xi)`.

### Section: Toss a coin twice
You toss a coin twice. Let `X` be the **number of heads**. The **sample space** `S` is the set of all possible outcomes. `H` means heads and `T` means tails.

```text
S = {TT, TH, HT, HH}

Outcome   Probability   X
TT        1/4           0
TH        1/4           1
HT        1/4           1
HH        1/4           2
```

### Section: The probability distribution
Now group the outcomes by the value of `X`. The result is the **probability distribution** of `X`.

```text
x      P(X = x)
0      1/4
1      1/2
2      1/4
```

Notice that `X = 1` happens in two ways: `TH` or `HT`. So you add them: `P(X = 1) = P(TH) + P(HT) = 1/4 + 1/4 = 1/2`.

### Visual (optional)
- steps: outcomes `TT, TH, HT, HH` → numbers `0, 1, 1, 2` → distribution table. Highlight that `TH` and `HT` merge into `x = 1`.

### Key terms
| Term | Meaning |
|------|---------|
| Random variable | A numeric variable whose value is decided by chance |
| Sample space | The set of all possible outcomes |
| Probability distribution | The list of values of `X` with their probabilities |

### Flash quiz

1. What decides the value of a random variable?
   - A) The person doing the experiment
   - B) Chance
   - C) A fixed formula only
   - D) The order of the alphabet
   - answer: B
   - why: A random variable is a quantitative variable whose values are determined by chance.
2. How do we usually name the random variable and its values?
   - A) Capital letter for the variable, small letters for its values
   - B) Small letter for the variable, capital letters for its values
   - C) Both with capital letters
   - D) Both with numbers
   - answer: A
   - why: `X` is the random variable and `x1, x2, …` are the values it can take.
3. A coin is tossed twice and `X` is the number of heads. What is `X` for the outcome `HT`?
   - A) 0
   - B) 2
   - C) 1/2
   - D) 1
   - answer: D
   - why: `HT` contains exactly one head.
4. In the same experiment, what is `P(X = 1)`?
   - A) 1/4
   - B) 3/4
   - C) 1/2
   - D) 1
   - answer: C
   - why: Two outcomes, `TH` and `HT`, give one head. `1/4 + 1/4 = 1/2`.

---

## L2 · Discrete or Continuous

- type: LESSON
- slug: 02-discrete-or-continuous
- minutes: 4
- xp: 10
- source pages: 6–7
- goal: After this page you can tell whether a random variable is discrete or continuous.

### Intro
Random variables come in two types: **discrete** and **continuous**. The type decides which tools you use. This chapter is about the discrete type.

### Section: Two families
A **discrete** random variable can take only distinct, separate values. You usually **count** it. (added note)

A **continuous** random variable is something you usually **measure**, such as a length or a time. (added note)

| Discrete | Continuous |
|----------|------------|
| Number of sales | Length |
| Number of calls | Depth |
| Shares of stock | Volume |
| People in line | Time |
| Mistakes per page | Weight |

### Section: In engineering
- Discrete: number of defective items in a batch; number of vehicle arrivals at a toll booth.
- Continuous: time to failure of a component (h); compressive strength of concrete (MPa).

### Visual (optional)
- tree: `Random Variables` splits into `Discrete` and `Continuous`. Under Discrete draw separate bars that get shorter from left to right. Under Continuous draw a smooth bell-shaped curve.

### Key terms
| Term | Meaning |
|------|---------|
| Discrete random variable | Takes only distinct values |
| Continuous random variable | A measured quantity, such as length or time |

### Flash quiz

1. Which one is a discrete random variable?
   - A) The weight of a beam
   - B) The time to failure of a component
   - C) The number of defective items in a batch
   - D) The depth of a river
   - answer: C
   - why: You count defective items: 0, 1, 2 and so on.
2. Which one is a continuous random variable?
   - A) Compressive strength of concrete in MPa
   - B) Number of calls
   - C) Mistakes per page
   - D) People in line
   - answer: A
   - why: Strength is measured, not counted.
3. Which picture matches a discrete distribution?
   - A) One smooth curve
   - B) Separate bars at distinct values
   - C) A single straight line
   - D) A shaded circle
   - answer: B
   - why: A discrete variable has separate values, so each value gets its own bar.
4. "Number of vehicle arrivals at a toll booth" is:
   - A) Continuous, because time passes
   - B) Not a random variable
   - C) Continuous, because there can be many vehicles
   - D) Discrete, because you count vehicles
   - answer: D
   - why: The count takes only separate whole values.

---

## L3 · The Probability Mass Function

- type: LESSON
- slug: 03-the-probability-mass-function
- minutes: 6
- xp: 15
- source pages: 8–10
- goal: After this page you can check whether a table is a valid discrete probability distribution.

### Intro
Not every table of numbers is a probability distribution. There are three rules to check.

### Section: The three conditions
1. The random variable is **discrete**. It has only distinct values.
2. The **probability mass function** (**pmf**) gives the probability of each value, and each probability is between 0 and 1.
3. All the probabilities add up to 1.

```text
0 ≤ P(X = x) = P(x) ≤ 1

Σ P(X = x) = 1      (sum over all x)
```

`P(x)` is a short way to write `P(X = x)`.

### Section: See it as bars
```text
x      0     1     2     3     4
P(x)   0.10  0.25  0.35  0.20  0.10

0.10 + 0.25 + 0.35 + 0.20 + 0.10 = 1.00
```

### Section: Example: grade distribution
In a typical elementary statistics course, the grades (after drops and withdrawals) are spread like this.

| Grade | Numeric value | Probability |
|-------|---------------|-------------|
| A | 4 | 0.1253 |
| B | 3 | 0.3419 |
| C | 2 | 0.4218 |
| D | 1 | 0.0812 |
| E | 0 | 0.0298 |
| Total | | 1.0000 |

`0.1253 + 0.3419 + 0.4218 + 0.0812 + 0.0298 = 1.0000`, and every probability is between 0 and 1. So this is a valid discrete probability distribution.

### Visual (optional)
- bar chart: x = 0, 1, 2, 3, 4 with heights 0.10, 0.25, 0.35, 0.20, 0.10, each bar labelled. Caption: "The bar heights add up to 1."

### Key terms
| Term | Meaning |
|------|---------|
| pmf | Probability mass function: gives `P(X = x)` for each value `x` |
| Σ | "Add up all of these" |

### Flash quiz

1. What must all the probabilities in a discrete distribution add up to?
   - A) 0
   - B) The number of values
   - C) 100
   - D) 1
   - answer: D
   - why: The third condition says `Σ P(X = x) = 1`.
2. Which value can never be a probability?
   - A) 0
   - B) 1.2
   - C) 1
   - D) 0.0298
   - answer: B
   - why: A probability must be from 0 to 1.
3. A table has probabilities `0.5, 0.3, 0.3`. Is it a valid distribution?
   - A) No, because the sum is 1.1
   - B) Yes, because each value is below 1
   - C) Yes, because there are three values
   - D) No, because two values are equal
   - answer: A
   - why: Each value is fine on its own, but the sum must be exactly 1.
4. What does `pmf` stand for?
   - A) Possible mean factor
   - B) Probability mean formula
   - C) Probability mass function
   - D) Population measure function
   - answer: C
   - why: The probability mass function gives the probability of each discrete value.

---

## L4 · Check a Distribution

- type: LAB
- slug: 04-check-a-distribution
- minutes: 7
- xp: 20
- source pages: 4–5, 8–10
- practises: L1–L3
- goal: Decide which tables are valid distributions, find a missing probability, and build a distribution from a sample space.

### Brief
You are the checker. Use the three conditions to test each table. Then build one distribution yourself. All the data here is new. (added example)

### Starter
```text
Table A:   x = 0, 1, 2, 3      P(x) = 0.2, 0.3, 0.4, 0.1
Table B:   x = 0, 1, 2         P(x) = 0.5, 0.4, 0.2
Table C:   x = 0, 1, 2         P(x) = -0.1, 0.6, 0.5
Table D:   x = 1, 2, 3, 4      P(x) = 0.15, 0.25, k, 0.20

Experiment: a fair coin is tossed twice. Y = number of tails.
```

### Tasks
1. Say whether tables A, B and C are valid. Give the reason.
2. Find `k` so that table D is valid.
3. Write the probability distribution of `Y`.

### Expected result
A verdict with a reason for A, B and C, a value for `k`, and a table of `y` with `P(Y = y)` that adds to 1.

### Hints
1. Check two things for each table: every value is from 0 to 1, and the sum is 1.
2. For `Y`, list `HH, HT, TH, TT` and count the tails in each.

### Solution
```text
A: valid. All values are between 0 and 1, and the sum is 1.0.
B: not valid. The sum is 1.1.
C: not valid. The sum is 1.0, but -0.1 is negative.
D: k = 1 - (0.15 + 0.25 + 0.20) = 0.40

y          0     1     2
P(Y = y)   1/4   1/2   1/4
```
Table C shows that a sum of 1 is not enough. Every single probability must also be between 0 and 1.

---

## L5 · Expected Value

- type: LESSON
- slug: 05-expected-value
- minutes: 6
- xp: 15
- source pages: 11
- goal: After this page you can find the mean of a discrete random variable from its table.

### Intro
If you repeat an experiment many times, what value do you get on average? The **expected value** answers that.

### Section: The formula
The **mean**, or **expected value**, of a discrete random variable `X` with pmf `P(x)` is:

```text
μ = E(X) = Σ x · P(x)
```

Multiply each value by its probability. Then add the results. The expected value is the long-run average of `X` over repeated trials.

### Section: Example: expected number of defects
A quality-control engineer inspects batches of 5 components. `X` is the number of defective components in a batch.

```text
x      0     1     2     3     4
P(x)   0.30  0.35  0.20  0.10  0.05

μ = E(X) = (0)(0.30) + (1)(0.35) + (2)(0.20) + (3)(0.10) + (4)(0.05)
         = 1.25
```

On average, a batch has 1.25 defective components. No single batch has 1.25 defects. It is an average. (added note)

### Visual (optional)
- table: columns x | P(x) | x · P(x), one row per value, last row shows the total 1.25.

### Key terms
| Term | Meaning |
|------|---------|
| Expected value `E(X)` | The long-run average value of `X` |
| `μ` | Symbol for the mean |

### Flash quiz

1. How do you find `E(X)`?
   - A) Add all the values of `x`
   - B) Add all the probabilities
   - C) Multiply each `x` by `P(x)` and add the results
   - D) Take the `x` with the biggest `P(x)`
   - answer: C
   - why: `E(X) = Σ x · P(x)`.
2. What does the expected value tell you?
   - A) The long-run average of `X`
   - B) The value you will get on the next trial
   - C) The largest value of `X`
   - D) How spread out `X` is
   - answer: A
   - why: It is the average over many repeated trials.
3. `X` is 0 with probability 0.5 and 10 with probability 0.5. What is `E(X)`? (added example)
   - A) 10
   - B) 0.5
   - C) 0
   - D) 5
   - answer: D
   - why: `0 × 0.5 + 10 × 0.5 = 5`.
4. In the defect example, what is `E(X)`?
   - A) 1
   - B) 1.25
   - C) 2
   - D) 0.35
   - answer: B
   - why: The products `x · P(x)` add up to 1.25.

---

## L6 · Variance and Spread

- type: LESSON
- slug: 06-variance-and-spread
- minutes: 7
- xp: 15
- source pages: 12
- goal: After this page you can find the variance and standard deviation of a discrete random variable.

### Intro
The mean tells you the centre. It does not tell you how far the values spread around it. Variance and standard deviation do that.

### Section: Variance
The **variance** of `X` is:

```text
σ² = Var(X) = E(X²) - [E(X)]²
            = Σ x² P(x) - μ²
```

`E(X²)` means: square each value first, then multiply by its probability, then add.

### Section: Standard deviation
The **standard deviation** is the square root of the variance.

```text
σ = √σ²
```

### Section: The defect example again
We had `x = 0, 1, 2, 3, 4` with `P(x) = 0.30, 0.35, 0.20, 0.10, 0.05` and `μ = 1.25`.

```text
E(X²) = (0)²(0.30) + (1)²(0.35) + (2)²(0.20) + (3)²(0.10) + (4)²(0.05) = 2.85

σ² = 2.85 - (1.25)² = 2.85 - 1.5625 = 1.2875

σ = √1.2875 ≈ 1.135
```

### Visual (optional)
- steps: 1 Find μ → 2 Find E(X²) → 3 Subtract μ² to get σ² → 4 Take the square root to get σ.

### Key terms
| Term | Meaning |
|------|---------|
| Variance `σ²` | A measure of spread around the mean |
| Standard deviation `σ` | The square root of the variance |

### Flash quiz

1. Which formula gives the variance?
   - A) `E(X²) - [E(X)]²`
   - B) `[E(X)]² - E(X²)`
   - C) `E(X²) - E(X)`
   - D) `√E(X²)`
   - answer: A
   - why: Variance is the mean of the squares minus the square of the mean.
2. If `σ² = 4`, what is `σ`? (added example)
   - A) 16
   - B) 4
   - C) 2
   - D) 8
   - answer: C
   - why: `σ = √4 = 2`.
3. In the defect example, what is `E(X²)`?
   - A) 1.5625
   - B) 2.85
   - C) 1.2875
   - D) 1.25
   - answer: B
   - why: Adding `x² · P(x)` for every value gives 2.85.
4. To find `E(X²)`, what do you do with each value?
   - A) Square the probability
   - B) Square `x · P(x)`
   - C) Square the final mean
   - D) Square `x`, then multiply by `P(x)`
   - answer: D
   - why: Only the value is squared. The probability stays as it is.

---

## L7 · Breakdowns and Power Surges

- type: LAB
- slug: 07-breakdowns-and-power-surges
- minutes: 10
- xp: 30
- source pages: 13
- practises: L5–L6
- goal: Find expected values, a variance, a standard deviation and an expected cost.

### Brief
This is Exercise 1 from the lecture. Use `E(X) = Σ x · P(x)` and `Var(X) = E(X²) - [E(X)]²`.

### Starter
```text
Problem 1. A mechanical engineer analyses the number of breakdowns X per week for a machine.

x      0     1     2     3     4
P(x)   0.15  0.30  0.30  0.15  0.10

Each breakdown costs $500.

Problem 2. A civil engineer records the number of power surges per day:
P(0) = 0.4, P(1) = 0.3, P(2) = 0.2, P(3) = 0.1
```

### Tasks
1. For problem 1, find `E(X)`.
2. Find the expected weekly repair cost.
3. Find the standard deviation of `X`.
4. For problem 2, find `E(X)` and `Var(X)`.

### Expected result
Problem 1: an expected number of breakdowns, a cost in dollars and `σ`. Problem 2: a mean and a variance.

### Hints
1. The expected cost is the cost of one breakdown times the expected number of breakdowns. (added note)
2. Find `E(X²)` before you find the variance.

### Solution
```text
Problem 1
E(X)  = 0(0.15) + 1(0.30) + 2(0.30) + 3(0.15) + 4(0.10) = 1.75
Cost  = 500 × 1.75 = $875 per week
E(X²) = 0 + 0.30 + 4(0.30) + 9(0.15) + 16(0.10) = 4.45
Var   = 4.45 - 1.75² = 4.45 - 3.0625 = 1.3875
σ     = √1.3875 ≈ 1.1779

Problem 2
E(X)  = 0(0.4) + 1(0.3) + 2(0.2) + 3(0.1) = 1.0
E(X²) = 0 + 0.3 + 4(0.2) + 9(0.1) = 2.0
Var   = 2.0 - 1.0² = 1.0
```
The machine averages 1.75 breakdowns a week, so plan for about $875 of repairs a week. There is on average 1 power surge a day.

---

## L8 · Bernoulli Trials

- type: LESSON
- slug: 08-bernoulli-trials
- minutes: 8
- xp: 20
- source pages: 14, 16–19
- goal: After this page you can write the pmf, mean and variance of a Bernoulli random variable.

### Intro
The rest of the chapter covers four discrete distributions: Bernoulli, Binomial, Poisson and Hypergeometric. For each one you learn the conditions, the pmf, the mean and variance, and engineering examples. The simplest one is Bernoulli.

### Section: Two outcomes only
When a procedure has only **two possible outcomes**, it is called a **Bernoulli experiment** or **Bernoulli trial**. You choose one outcome as "success" and the other as "failure". `X` is the number of successes.

Engineering examples:
- A manufactured component passes or fails a quality inspection.
- A communication bit is received correctly or in error.
- A structural element withstands a load or fails.
- A circuit breaker operates or does not operate when triggered.

Other typical trials: tossing a coin, rolling a die, passing a test or not. A die has six faces, so it is a Bernoulli trial only when you group the faces into "success" and "failure". (added note)

### Section: The pmf
`X` can be only 0 ("failure") or 1 ("success"). The probabilities are fixed but usually unknown. `p` is the probability of success and `1 - p` is the probability of failure, where `0 < p < 1`.

```text
P(X = x) = 1 - p    when x = 0
           p        when x = 1
```

This is the **Bernoulli probability distribution**, and `X` is a **Bernoulli random variable**.

Worked example: a fair die is tossed. Let `X = 1` only if the first toss shows a 4 or a 5.

```text
p = P(4 or 5) = 2/6 = 1/3        so X follows Bernoulli(1/3)
```

### Section: Mean and variance
For `X ~ Bernoulli(p)` (read `~` as "follows"):

```text
E(X) = p          Var(X) = p(1 - p)
```

Engineering example: a component is defective (`X = 1`) with probability `p = 0.08`.

```text
E(X) = 0.08       Var(X) = 0.08 × 0.92 = 0.0736
```

### Visual (optional)
- two bars: x = 0 with height 1 − p (label "failure"), x = 1 with height p (label "success").

### Key terms
| Term | Meaning |
|------|---------|
| Bernoulli trial | A procedure with exactly two possible outcomes |
| `p` | Probability of success |
| `X ~ Bernoulli(p)` | `X` follows a Bernoulli distribution with success probability `p` |

### Flash quiz

1. What makes a procedure a Bernoulli trial?
   - A) It is repeated many times
   - B) It has exactly two possible outcomes
   - C) Both outcomes have probability 0.5
   - D) It uses a coin
   - answer: B
   - why: Two outcomes are enough. Their probabilities do not have to be equal.
2. What values can a Bernoulli random variable take?
   - A) Any whole number
   - B) 1 and 2
   - C) Any number from 0 to 1
   - D) 0 and 1
   - answer: D
   - why: 0 stands for failure and 1 stands for success.
3. For `X ~ Bernoulli(p)`, what is `Var(X)`?
   - A) `p(1 - p)`
   - B) `p`
   - C) `1 - p`
   - D) `p²`
   - answer: A
   - why: The mean is `p` and the variance is `p(1 - p)`.
4. A fair die is tossed and success means "4 or 5". What is `p`?
   - A) 1/6
   - B) 1/2
   - C) 1/3
   - D) 2/3
   - answer: C
   - why: Two of the six faces are successes: `2/6 = 1/3`.

---

## L9 · Practise Bernoulli

- type: LAB
- slug: 09-practise-bernoulli
- minutes: 6
- xp: 20
- source pages: 20
- practises: L8
- goal: Define Bernoulli random variables and find their pmf, mean and variance.

### Brief
This is Exercise 2 from the lecture. Choose what "success" means first. Then use `E(X) = p` and `Var(X) = p(1 - p)`.

### Starter
```text
Problem 1. In a manufacturing process, each item has a probability of 0.08 of being
defective. Let X = 1 if defective and X = 0 if non-defective.

Problem 2. A sensor detects an intruder with probability 0.95.
```

### Tasks
1. Write the pmf of `X` for problem 1.
2. Find `E(X)` and `Var(X)`.
3. Say what the expected value means for this process.
4. For problem 2, define a Bernoulli random variable for detection and find its mean and variance.

### Expected result
A two-line pmf, a mean and variance for each problem, and one sentence about the meaning of `E(X)`.

### Hints
1. The two probabilities in the pmf must add to 1.
2. In problem 2, let `Y = 1` mean "the intruder is detected".

### Solution
```text
Problem 1
P(X = 0) = 0.92      P(X = 1) = 0.08
E(X)   = 0.08
Var(X) = 0.08 × 0.92 = 0.0736
Meaning: over many items, about 8% are defective.

Problem 2
Y = 1 if the intruder is detected, 0 if not.
E(Y)   = 0.95
Var(Y) = 0.95 × 0.05 = 0.0475
```
Here "success" means the event you count. In problem 1 it is a defective item, even though a defect is a bad thing.

---

## L10 · When Binomial Fits

- type: LESSON
- slug: 10-when-binomial-fits
- minutes: 7
- xp: 15
- source pages: 22–24
- goal: After this page you can decide whether a situation is binomial.

### Intro
One Bernoulli trial is rarely the whole story. You often test many items. Then you want to count the successes.

### Section: A binomial experiment
If a Bernoulli trial is repeated **independently** `n` times, you have a **binomial experiment**. `X` is the number of successes in these `n` trials.

### Section: The BINS criteria
The word **BINS** helps you remember when a binomial distribution applies.

| Letter | Name | Meaning |
|--------|------|---------|
| B | Bivariate | Two categories, "success" and "failure", that cannot both happen and cover every case |
| I | Independent | The outcome of one observation does not affect another |
| N | Fixed number | A fixed number of trials `n`, such as 15 coin tosses or 10 light bulbs from a warehouse |
| S | Constant probability | The success probability `p` is the same for each trial, such as the chance of a tail on each toss |

"Bivariate" here just means two possible categories. (added note)

### Section: Try it
Which of these could be binomially distributed? Think before you open the answer.

1. The number of defective resistors in a batch of 50 tested resistors.
2. The number of vehicles passing a toll booth in one hour.
3. The number of bit errors in a packet of 1000 bits, where each bit has the same error probability and errors are independent.
4. The number of earthquakes in a region during a year.

Answer (added answer, shown on click): 1 and 3. Both have a fixed `n` and two outcomes per trial. Item 1 also needs the resistors to be independent with the same defect probability. Items 2 and 4 have no fixed number of trials.

The slide also asks about these: (a) the number of cows in a herd with tuberculosis, (b) whether a seed from a packet of `n` seeds germinates or not, (c) the number of boars (male piglets) in litters of size `n`, (d) whether a tree in a forest of `n` trees is infected or not.

Answer (added answer, shown on click): (c) fits best. (b) and (d) describe one yes/no result, so each is a Bernoulli trial as worded; counting over all `n` could be binomial if independent. In (a) and (d), disease can spread, so independence is doubtful.

### Visual (optional)
- checklist: four boxes B, I, N, S. A situation is binomial only if all four are ticked.

### Key terms
| Term | Meaning |
|------|---------|
| Binomial experiment | A Bernoulli trial repeated independently `n` times |
| Independent | One result does not change the chance of another |

### Flash quiz

1. What does the N in BINS mean?
   - A) Normal distribution
   - B) A fixed number of trials
   - C) No replacement
   - D) Numbers greater than zero
   - answer: B
   - why: You must know the number of trials `n` before you start.
2. Which one breaks the BINS rules?
   - A) Counting heads in 15 coin tosses
   - B) Counting defective bulbs among 10 independent bulbs with the same defect chance
   - C) Counting bit errors in 1000 independent bits
   - D) Counting vehicles passing a booth in one hour
   - answer: D
   - why: There is no fixed number of trials.
3. In a binomial experiment, `p` must be:
   - A) The same for every trial
   - B) Equal to 0.5
   - C) Larger after each success
   - D) Equal to `1/n`
   - answer: A
   - why: S stands for constant probability of success.
4. What does `X` count in a binomial experiment?
   - A) The number of trials
   - B) The number of failures before the first success
   - C) The number of successes in `n` trials
   - D) The probability of success
   - answer: C
   - why: `X` is the number of successes in the `n` independent trials.

---

## L11 · The Binomial Formula

- type: LESSON
- slug: 11-the-binomial-formula
- minutes: 8
- xp: 20
- source pages: 22, 25–26
- goal: After this page you can use the binomial pmf and explain each of its parts.

### Intro
Once you know a situation is binomial, one formula gives every probability.

### Section: The pmf
```text
P(X = x) = C(n, x) p^x (1 - p)^(n - x),     x = 0, 1, 2, …, n
```

`X` is a **binomial random variable**. Write `q = 1 - p` for the probability of failure.

| Symbol | Meaning |
|--------|---------|
| `n` | Number of independent trials |
| `p` | Probability of success in each trial |
| `x` | Number of successes, `0 ≤ x ≤ n` |

`C(n, x) = n! / (x! (n - x)!)` counts the ways to pick which `x` trials are the successes. `n!` means `n × (n - 1) × … × 1`. (added note)

### Section: The three parts
- `C(n, x)`: the number of ways of getting the result you want.
- `p^x`: the probability of getting the required number of successes.
- `q^(n - x)`: the probability of getting the required number of failures.

Multiply the three together.

### Section: Flip a coin three times
`P(H) = 0.5` and `P(T) = 1 - 0.5 = 0.5`. A head on one flip does not change `P(H)` on the next.

| Heads x | Outcomes | Probability | Formula |
|---------|----------|-------------|---------|
| 0 | TTT | 1/8 | C(3,0) (0.5)^0 (0.5)^3 |
| 1 | HTT, THT, TTH | 3/8 | C(3,1) (0.5)^1 (0.5)^2 |
| 2 | HHT, HTH, THH | 3/8 | C(3,2) (0.5)^2 (0.5)^1 |
| 3 | HHH | 1/8 | C(3,3) (0.5)^3 (0.5)^0 |

`C(3, 1) = 3` because one head can fall in any of three places.

### Visual (optional)
- token-breakdown: `C(n, x)` = ways | `p^x` = successes | `q^(n − x)` = failures.
- bar chart: x = 0 to 3 with heights 1/8, 3/8, 3/8, 1/8.

### Key terms
| Term | Meaning |
|------|---------|
| `C(n, x)` | Number of ways to choose `x` items from `n` |
| `q` | Probability of failure, `1 - p` |

### Flash quiz

1. In `C(n, x) p^x q^(n - x)`, what does `q^(n - x)` stand for?
   - A) The number of ways
   - B) The probability of the successes
   - C) The probability of the failures
   - D) The number of trials
   - answer: C
   - why: There are `n - x` failures, each with probability `q`.
2. If `p = 0.2`, what is `q`? (added example)
   - A) 0.8
   - B) 0.2
   - C) 5
   - D) 1.2
   - answer: A
   - why: `q = 1 - p = 0.8`.
3. A fair coin is flipped 3 times. What is `P(X = 2)` for `X` = number of heads?
   - A) 1/8
   - B) 2/3
   - C) 1/4
   - D) 3/8
   - answer: D
   - why: Three of the eight outcomes have two heads: `HHT, HTH, THH`.
4. Which values can `x` take in `Binomial(n, p)`?
   - A) Only 0 and 1
   - B) 0, 1, 2, …, n
   - C) 1, 2, 3, … with no upper limit
   - D) Any number from 0 to `p`
   - answer: B
   - why: You cannot have more successes than trials.

---

## L12 · Solve Binomial Questions

- type: LESSON
- slug: 12-solve-binomial-questions
- minutes: 7
- xp: 15
- source pages: 26–27
- goal: After this page you can answer "exactly", "at most" and "expected number" questions for a binomial variable.

### Intro
Exam questions use a few common phrases. Each one tells you which probabilities to add.

### Section: Mean and variance
For `X ~ Binomial(n, p)`:

```text
E(X) = np          Var(X) = np(1 - p) = npq
```

### Section: Quality control example
A production line makes resistors. Each one is defective with probability 0.05. You take a random sample of 20. So `X ~ Binomial(20, 0.05)`.

Exactly 2 defective:

```text
P(X = 2) = C(20, 2) (0.05)² (0.95)^18 ≈ 0.1887
```

At most 2 defective means 0, 1 or 2:

```text
P(X ≤ 2) = 0.3585 + 0.3774 + 0.1887 ≈ 0.9246
```

The three terms are `P(X = 0)`, `P(X = 1)` and `P(X = 2)`.

Note: the slide shows 0.9246, the sum of the rounded terms. Without early rounding the value is 0.9245.

Expected number and standard deviation:

```text
E(X) = 20(0.05) = 1
σ = √(20 × 0.05 × 0.95) ≈ 0.975
```

### Section: Read the words
- "Exactly 2": `P(X = 2)`.
- "At most 2": `P(X ≤ 2)`.
- "At least 2": `P(X ≥ 2) = 1 - P(X = 0) - P(X = 1)`. (added note)

### Visual (optional)
- number line 0 to 20 with three highlights: "exactly 2" (one point), "at most 2" (0, 1, 2), "at least 2" (2 to 20).

### Key terms
| Term | Meaning |
|------|---------|
| At most `k` | `k` or fewer |
| At least `k` | `k` or more |

### Flash quiz

1. For `X ~ Binomial(n, p)`, what is `E(X)`?
   - A) `p`
   - B) `npq`
   - C) `n / p`
   - D) `np`
   - answer: D
   - why: The mean number of successes is `n` times `p`.
2. What does `P(X ≤ 2)` include?
   - A) `X = 2` only
   - B) `X = 0, 1, 2`
   - C) `X = 0, 1`
   - D) `X = 2` and above
   - answer: B
   - why: "At most 2" means 2 or fewer.
3. For `n = 20` and `p = 0.05`, what is `E(X)`?
   - A) 1
   - B) 0.95
   - C) 2
   - D) 0.05
   - answer: A
   - why: `20 × 0.05 = 1`.
4. Which gives "at least 1" success? (added example)
   - A) `P(X = 1)`
   - B) `1 - P(X = 1)`
   - C) `1 - P(X = 0)`
   - D) `P(X = 0) + P(X = 1)`
   - answer: C
   - why: The only case left out is zero successes.

---

## L13 · Packets and Cables

- type: LAB
- slug: 13-packets-and-cables
- minutes: 10
- xp: 30
- source pages: 28
- practises: L10–L12
- goal: Model a communication packet and a bridge as binomial and find their probabilities.

### Brief
This is Exercise 3 from the lecture. In each problem, write down `n` and `p` before you calculate.

### Starter
```text
Problem 1. A communication system transmits packets of 10 bits. Each bit is independently
received in error with probability 0.01. A packet is acceptable if it contains no more
than 1 bit error.

Problem 2. A bridge has 8 independently functioning support cables. Each cable has a
probability of 0.02 of failing under extreme wind.
```

### Tasks
1. Find the probability that a packet is acceptable.
2. If 100 packets are sent, find the expected number of acceptable packets.
3. For the bridge, find the probability that exactly one cable fails.
4. Find the probability that at least two cables fail.
5. Find the mean and variance of the number of failing cables.

### Expected result
Two answers for the packets and three for the bridge.

### Hints
1. "No more than 1 error" means `X = 0` or `X = 1`.
2. For task 2, each packet is a new trial with success probability equal to your answer to task 1.
3. "At least two" is one minus the chance of zero or one.

### Solution
```text
Problem 1.  X = number of bit errors ~ Binomial(10, 0.01)
P(X = 0) = 0.99^10 ≈ 0.9044
P(X = 1) = 10 (0.01)(0.99)^9 ≈ 0.0914
P(acceptable) = P(X ≤ 1) ≈ 0.9957
Expected acceptable packets = 100 × 0.9957 ≈ 99.57

Problem 2.  Y = number of failing cables ~ Binomial(8, 0.02)
P(Y = 0) = 0.98^8 ≈ 0.8508
P(Y = 1) = 8 (0.02)(0.98)^7 ≈ 0.1389
P(Y ≥ 2) = 1 - 0.8508 - 0.1389 ≈ 0.0103
E(Y)   = 8 × 0.02 = 0.16
Var(Y) = 8 × 0.02 × 0.98 = 0.1568
```
Task 2 uses the binomial mean twice: once inside a packet, and once across the 100 packets.

---

## L14 · Catch Proxy Signatures

- type: LAB
- slug: 14-catch-proxy-signatures
- minutes: 10
- xp: 30
- source pages: 29
- practises: L10–L12
- goal: Use a binomial model to judge whether an observed count is unusual.

### Brief
This is Exercise 4 from the lecture. You test a claim about a signing rate with real-looking numbers. You need a calculator or a spreadsheet for the last parts.

### Starter
```text
In an MC3020 lecture at the Faculty of Engineering, University of Jaffna, there are
191 registered students. On Tuesday, 1st December, 156 students were physically
present, but 171 signatures were collected on the attendance sheet. This means 15
students signed on behalf of absent friends (proxy signatures).

Assume that each present student independently signs a proxy signature with
probability q = 0.10. Let Y = number of proxy signatures among the present students.
```

Note: in this exercise `q` is the chance of a proxy signature (the "success"), not the chance of failure.

### Tasks
1. State the distribution of `Y` and write its pmf.
2. Find `E(Y)` and `Var(Y)`.
3. Find the probability of exactly 15 proxy signatures.
4. Find the probability of at least 15 proxy signatures.
5. Using task 4, say whether 15 proxy signatures suggest that the rate is higher than 10%.

### Expected result
A named distribution with `n` and `p`, a mean, a variance, two probabilities and a short conclusion.

### Hints
1. Only the present students can sign for a friend, so `n` is 156, not 191.
2. `P(Y ≥ 15) = 1 - P(Y ≤ 14)`. In a spreadsheet, `=1-BINOM.DIST(14, 156, 0.1, TRUE)`. (added example)
3. Compare 15 with the expected value.

### Solution
```text
Y ~ Binomial(156, 0.10)
P(Y = y) = C(156, y) (0.1)^y (0.9)^(156 - y),   y = 0, 1, …, 156

E(Y)   = 156 × 0.1 = 15.6
Var(Y) = 156 × 0.1 × 0.9 = 14.04

P(Y = 15) ≈ 0.1064
P(Y ≥ 15) = 1 - P(Y ≤ 14) ≈ 0.6027
```
No. A result of 15 or more happens about 60% of the time when the rate is 10%. Also, 15 is a little below the expected 15.6. The data give no sign that the rate is higher than 10%.

---

## L15 · Sensors and Concrete Cubes

- type: LAB
- slug: 15-sensors-and-concrete-cubes
- minutes: 10
- xp: 30
- source pages: 30–31
- practises: L10–L12
- goal: Find the chance that a safety system alarms and that a concrete batch is accepted.

### Brief
These are the two extra binomial engineering problems. Both ask for "at least" a number of successes, so you add several terms.

### Starter
```text
Problem 1: Reliability of a redundant system.
A safety system uses n = 6 independent sensors. Each sensor detects a hazardous
condition with probability p = 0.90. The system alarms if at least 4 sensors detect
the condition.

Problem 2: Concrete cube strength acceptance.
A concrete supplier tests n = 12 cubes from a batch. Each cube independently meets the
specified strength with probability p = 0.85. The batch is accepted if at least 10
cubes meet the specification.
```

### Tasks
1. State the distribution of `X`, the number of sensors that detect the condition.
2. Find the probability that the system alarms.
3. Find `E(X)` and `Var(X)`.
4. For the cubes, define a binomial variable and state its parameters.
5. Find the probability that the batch is accepted.
6. Find the probability that exactly 9 cubes meet the specification.

### Expected result
Two named distributions, three probabilities, one mean and one variance.

### Hints
1. "At least 4 of 6" means 4, 5 or 6.
2. "At least 10 of 12" means 10, 11 or 12.

### Solution
```text
Problem 1.  X ~ Binomial(6, 0.90)
P(X = 4) ≈ 0.0984
P(X = 5) ≈ 0.3543
P(X = 6) ≈ 0.5314
P(alarm) = P(X ≥ 4) ≈ 0.9842
E(X) = 6 × 0.9 = 5.4      Var(X) = 6 × 0.9 × 0.1 = 0.54

Problem 2.  W = number of cubes that meet the strength ~ Binomial(12, 0.85)
P(W = 10) ≈ 0.2924
P(W = 11) ≈ 0.3012
P(W = 12) ≈ 0.1422
P(accepted) = P(W ≥ 10) ≈ 0.7358
P(W = 9) ≈ 0.1720
```
Six sensors with 90% detection each give a system that alarms about 98% of the time. That is why engineers add redundancy.

---

## L16 · The Poisson Distribution

- type: LESSON
- slug: 16-the-poisson-distribution
- minutes: 8
- xp: 20
- source pages: 32–33, 36
- goal: After this page you can use the Poisson pmf to find probabilities for event counts.

### Intro
Sometimes there is no fixed number of trials. You only know how often something happens on average. Then you can use the Poisson distribution.

### Section: When it applies
The **Poisson distribution** models the number of times an event occurs in a fixed interval of time, length, area or volume, when:
- events occur **independently** of one another,
- the **average rate** `λ` (mean number of events per interval) is **constant**, and
- two events cannot occur at exactly the same instant.

```text
P(X = x) = e^(-λ) λ^x / x!,     x = 0, 1, 2, …
```

`e ≈ 2.71828` is the base of the natural logarithm. `x!` means `x × (x - 1) × … × 1`, and `0! = 1`. (added note)

### Section: Mean, variance and examples
For `X ~ Poisson(λ)`:

```text
E(X) = λ          Var(X) = λ
```

Engineering examples:
- Vehicles arriving at a toll booth per minute.
- Defects per square metre of sheet metal.
- Bit errors per transmitted packet.
- Calls received by a technical helpline per hour.
- Failures of a component during a fixed operating period.

### Section: Toll booth example
Vehicles arrive at an average rate of `λ = 4` per minute. Assume a Poisson process.

Exactly 3 in a minute:

```text
P(X = 3) = e^(-4) 4³ / 3! = 0.0183 × 64 / 6 ≈ 0.1954
```

(With the rounded 0.0183 you get 0.1952. The value 0.1954 comes from the unrounded `e^(-4)`.)

Fewer than 2:

```text
P(X < 2) = P(0) + P(1) = e^(-4) + 4 e^(-4) = 5 e^(-4) ≈ 0.0916
```

Mean and variance: `E(X) = λ = 4` and `Var(X) = λ = 4`.

### Visual (optional)
- token-breakdown: `e^(−λ)` | `λ^x` | `x!` = divide by the factorial. Caption: "One number, λ, describes the whole distribution."

### Key terms
| Term | Meaning |
|------|---------|
| `λ` | Average number of events per interval |
| Poisson process | Events that happen independently at a constant average rate |

### Flash quiz

1. For `X ~ Poisson(λ)`, what are the mean and variance?
   - A) Mean `λ`, variance `λ²`
   - B) Mean `λ`, variance `λ`
   - C) Mean `λ²`, variance `λ`
   - D) Mean `1/λ`, variance `λ`
   - answer: B
   - why: In a Poisson distribution both equal `λ`.
2. Which is not a condition of the Poisson distribution?
   - A) There is a fixed number of trials `n`
   - B) Events occur independently
   - C) The average rate is constant
   - D) Two events cannot occur at exactly the same instant
   - answer: A
   - why: A fixed `n` belongs to the binomial distribution.
3. What is `P(X = 0)` for `X ~ Poisson(λ)`?
   - A) 0
   - B) `λ`
   - C) `e^(-λ)`
   - D) `1 - λ`
   - answer: C
   - why: With `x = 0`, `λ^0 = 1` and `0! = 1`.
4. "Fewer than 2" means you add:
   - A) `P(0) + P(1) + P(2)`
   - B) `P(1) + P(2)`
   - C) `P(2)` only
   - D) `P(0) + P(1)`
   - answer: D
   - why: Fewer than 2 does not include 2.

---

## L17 · Scale the Poisson Rate

- type: LESSON
- slug: 17-scale-the-poisson-rate
- minutes: 5
- xp: 10
- source pages: 34–35
- goal: After this page you can change `λ` to match a longer or shorter interval.

### Intro
The rate you are given may be per 1 square metre, but the question asks about 2. You must scale the rate first.

### Section: The proportional rule
If events occur at a constant average rate `λ` per **unit interval**, then for an interval of length `t` units:

```text
X ~ Poisson(λt)

P(X = x) = e^(-λt) (λt)^x / x!,     x = 0, 1, 2, …
```

### Section: Key idea
The mean number of events is **proportional to the length of the interval**.

```text
E(X) = Var(X) = λt
```

### Section: Sheet panel example
Defects occur at `λ = 0.5` per m². For a 2 m² panel, the mean is `0.5 × 2 = 1`.

```text
X ~ Poisson(1)
P(X = 2) = e^(-1) 1² / 2! ≈ 0.1839
```

### Visual (optional)
- two panels: 1 m² with "average 0.5 defects", 2 m² with "average 1 defect". Caption: "Double the interval, double the mean."

### Key terms
| Term | Meaning |
|------|---------|
| Unit interval | The interval size the rate `λ` is given for |
| `t` | Length of your interval, in those units |

### Flash quiz

1. A rate is 3 per hour. What is the mean for 4 hours? (added example)
   - A) 3
   - B) 7
   - C) 0.75
   - D) 12
   - answer: D
   - why: `λt = 3 × 4 = 12`.
2. For an interval of length `t`, what is `Var(X)`?
   - A) `λ`
   - B) `λt`
   - C) `λt²`
   - D) `t`
   - answer: B
   - why: Both the mean and the variance equal `λt`.
3. Defects occur at 0.5 per m². What is `λt` for a 2 m² panel?
   - A) 1
   - B) 0.25
   - C) 2.5
   - D) 0.5
   - answer: A
   - why: `0.5 × 2 = 1`.
4. A rate is 6 per hour. What is the mean for 10 minutes? (added example)
   - A) 60
   - B) 6
   - C) 1
   - D) 0.6
   - answer: C
   - why: 10 minutes is `1/6` of an hour, and `6 × 1/6 = 1`.

---

## L18 · Count Calls and Errors

- type: LAB
- slug: 18-count-calls-and-errors
- minutes: 10
- xp: 30
- source pages: 37–38
- practises: L16–L17
- goal: Find Poisson probabilities, scaling the rate when you need to.

### Brief
These are Exercises 5 and 6 from the lecture. Before each calculation, check that your rate matches the interval in the question.

### Starter
```text
Exercise 5
1. A communication link has bit errors at an average rate of λ = 2 per packet.
2. A sheet-metal panel has on average λ = 0.5 defects per square metre.
3. A technical helpline receives on average 6 calls per hour.

Exercise 6
Incoming phone calls to a telecom call centre occur randomly at an average rate of
1.8 calls per hour. The number of calls follows a Poisson distribution.
Let X = number of calls received in a given hour.
```

### Tasks
1. Find the probability of exactly 0 errors in a packet.
2. Find the probability that a 2 m² panel has exactly 2 defects.
3. Find the probability of exactly 4 calls to the helpline in a given hour.
4. For the call centre, state the distribution of `X` and write its pmf.
5. Find the probability of exactly 4 calls in an hour.
6. Find the probability of at least 2 calls in an hour.
7. Find the probability of exactly 2 calls in a day (24 hours).

### Expected result
One pmf and six probabilities.

### Hints
1. "At least 2" is `1 - P(0) - P(1)`.
2. For a whole day, the mean is `1.8 × 24`.

### Solution
```text
Exercise 5
1. P(X = 0) = e^(-2) ≈ 0.1353
2. λt = 0.5 × 2 = 1,  P(X = 2) = e^(-1) / 2 ≈ 0.1839
3. P(X = 4) = e^(-6) 6^4 / 4! ≈ 0.1339

Exercise 6
X ~ Poisson(1.8),  P(X = x) = e^(-1.8) 1.8^x / x!
P(X = 4) ≈ 0.0723
P(X ≥ 2) = 1 - e^(-1.8) - 1.8 e^(-1.8) ≈ 0.5372
One day: λt = 1.8 × 24 = 43.2
P(2 calls in a day) = e^(-43.2) (43.2)² / 2! ≈ 1.6 × 10^(-16)
```
The last answer is almost zero. That makes sense: you expect about 43 calls in a day, so only 2 is practically impossible.

---

## L19 · Defects and Pump Failures

- type: LAB
- slug: 19-defects-and-pump-failures
- minutes: 9
- xp: 25
- source pages: 39–40
- practises: L16–L17
- goal: Use the proportional rule on sheet metal and on pump operating hours.

### Brief
These are the two extra Poisson engineering problems. In each part, first find `λt` for the interval asked about.

### Starter
```text
Problem 1: Defects in sheet metal.
A rolling mill produces sheet metal with an average of λ = 0.8 defects per m².
Assume defects follow a Poisson process.

Problem 2: Component failures in operating time.
A hydraulic pump has failures at an average rate of λ = 0.25 per 1000 operating hours.
Assume a Poisson process.
```

### Tasks
1. Find the probability that a 1 m² sheet has no defects.
2. Find the probability that a 3 m² sheet has exactly 2 defects.
3. Find the mean and variance of the number of defects on a 3 m² sheet.
4. Find the probability of exactly 1 failure in 2000 operating hours.
5. Find the probability of at least 2 failures in 4000 operating hours.
6. Find the expected number of failures in 10,000 operating hours.

### Expected result
Three probabilities, one mean and variance, and one expected count.

### Hints
1. The unit interval for the pump is 1000 hours, so 2000 hours means `t = 2`.
2. "At least 2" is `1 - P(0) - P(1)`.

### Solution
```text
Problem 1
P(no defects, 1 m²) = e^(-0.8) ≈ 0.4493
3 m²: λt = 2.4
P(X = 2) = e^(-2.4) (2.4)² / 2 ≈ 0.2613
E(X) = Var(X) = 2.4

Problem 2
2000 h:  λt = 0.25 × 2 = 0.5,   P(X = 1) = 0.5 e^(-0.5) ≈ 0.3033
4000 h:  λt = 0.25 × 4 = 1,     P(X ≥ 2) = 1 - 2 e^(-1) ≈ 0.2642
10,000 h: E(X) = 0.25 × 10 = 2.5
```
The rate never changes. Only the length of the interval changes, and `λt` changes with it.

---

## L20 · Sampling Without Replacement

- type: LESSON
- slug: 20-sampling-without-replacement
- minutes: 8
- xp: 20
- source pages: 41–43
- goal: After this page you can use the hypergeometric distribution for samples drawn without replacement.

### Intro
You take a part from a box and do not put it back. The mix left in the box has changed. So the trials are **not independent**, and the binomial model does not apply.

### Section: The pmf
The **hypergeometric distribution** models the number of "successes" in a sample of size `n` drawn **without replacement** from a finite population of size `N` that contains `K` successes.

```text
                C(K, x) · C(N - K, n - x)
P(X = x)  =    ---------------------------
                        C(N, n)

max(0, n - (N - K)) ≤ x ≤ min(n, K)
```

Top: ways to pick `x` successes, times ways to pick the other `n - x` from the non-successes. Bottom: ways to pick any sample of `n`. (added note)

### Section: Mean and variance
For `X ~ Hypergeometric(N, K, n)`:

```text
E(X)   = n (K/N)
Var(X) = n (K/N) (1 - K/N) (N - n)/(N - 1)
```

Engineering examples:
- Defective items in a sample drawn without replacement from a lot.
- Non-conforming components in an inspection batch.
- Faulty resistors in a sample from a warehouse bin.

### Section: Resistor lot example
A lot has `N = 20` resistors, of which `K = 5` are defective. You draw `n = 4` without replacement.

```text
P(X = 2) = C(5, 2) C(15, 2) / C(20, 4) = 10 × 105 / 4845 ≈ 0.2167

E(X)   = 4 · 5/20 = 1
Var(X) = 4 · 5/20 · 15/20 · 16/19 ≈ 0.6316
```

### Visual (optional)
- box of 20 dots, 5 coloured as defective. An arrow takes 4 dots out. Labels: N = 20, K = 5, n = 4.

### Key terms
| Term | Meaning |
|------|---------|
| Without replacement | A drawn item is not put back |
| `N` | Population size |
| `K` | Number of successes in the population |
| `n` | Sample size |

### Flash quiz

1. When do you use the hypergeometric distribution instead of the binomial?
   - A) When there are more than two outcomes
   - B) When you sample without replacement from a finite population
   - C) When you only know an average rate
   - D) When `n = 1`
   - answer: B
   - why: Without replacement, the trials are not independent.
2. In `Hypergeometric(N, K, n)`, what is `K`?
   - A) The sample size
   - B) The population size
   - C) The number of successes in the sample
   - D) The number of successes in the population
   - answer: D
   - why: `x` counts successes in the sample. `K` counts them in the whole population.
3. What is `E(X)`?
   - A) `n K / N`
   - B) `n N / K`
   - C) `K / n`
   - D) `n p (1 - p)`
   - answer: A
   - why: It is the sample size times the share of successes in the population.
4. A lot of 20 has 5 defective items and you draw 4. What is the expected number defective?
   - A) 4
   - B) 5
   - C) 1
   - D) 0.25
   - answer: C
   - why: `4 × 5/20 = 1`.

---

## L21 · Inspect a Batch

- type: LAB
- slug: 21-inspect-a-batch
- minutes: 9
- xp: 25
- source pages: 44
- practises: L20
- goal: Find hypergeometric probabilities for samples of components and bolts.

### Brief
This is Exercise 7 from the lecture. Write down `N`, `K` and `n` for each problem first.

### Starter
```text
Problem 1. A batch of 30 components contains 6 faulty ones. A sample of 5 is drawn
without replacement.

Problem 2. A warehouse bin contains 50 steel bolts, of which 8 are undersized. A sample
of 10 is taken without replacement.
```

### Tasks
1. Find the probability that exactly 1 component is faulty.
2. Find the probability that none are faulty.
3. Find the mean number of faulty components in the sample.
4. Find the probability that at most 1 bolt is undersized.

### Expected result
Three probabilities and one mean.

### Hints
1. In problem 1, `N = 30`, `K = 6`, `n = 5`.
2. "At most 1" means `P(0) + P(1)`.

### Solution
```text
Problem 1.  N = 30, K = 6, n = 5
P(X = 1) = C(6,1) C(24,4) / C(30,5) = 6 × 10626 / 142506 ≈ 0.4474
P(X = 0) = C(6,0) C(24,5) / C(30,5) = 42504 / 142506 ≈ 0.2983
E(X) = 5 × 6/30 = 1

Problem 2.  N = 50, K = 8, n = 10
P(Y = 0) = C(42,10) / C(50,10) ≈ 0.1432
P(Y = 1) = C(8,1) C(42,9) / C(50,10) ≈ 0.3473
P(Y ≤ 1) ≈ 0.4905
```
There is about a 49% chance that a sample of 10 bolts has at most one undersized bolt.

---

## L22 · Choose the Right Distribution

- type: LESSON
- slug: 22-choose-the-right-distribution
- minutes: 7
- xp: 15
- source pages: 45–46
- goal: After this page you can pick the right distribution for a problem and recall its formula.

### Intro
You now know four distributions. The hardest part of a question is often choosing the right one.

### Section: The core ideas
- A **random variable** maps outcomes to numbers. Its values are determined by chance.
- A **discrete distribution** has `0 ≤ P(x) ≤ 1` and `Σ P(x) = 1`.
- **Mean**: `E(X) = Σ x P(x)`.
- **Variance**: `Var(X) = E(X²) - [E(X)]²`.

### Section: The four distributions
| Distribution | pmf | Parameters |
|--------------|-----|------------|
| Bernoulli | `p^x (1 - p)^(1 - x)` | `p` |
| Binomial | `C(n, x) p^x (1 - p)^(n - x)` | `n, p` |
| Poisson | `e^(-λ) λ^x / x!` | `λ` |
| Hypergeometric | `C(K, x) C(N - K, n - x) / C(N, n)` | `N, K, n` |

The Bernoulli line is a short form: put in `x = 0` to get `1 - p`, and `x = 1` to get `p`.

### Section: Which one?
- One trial with two outcomes: **Bernoulli**.
- Successes in `n` independent trials (BINS): **Binomial**.
- Event counts in a fixed interval with a constant average rate `λ`: **Poisson**.
- Successes in a sample drawn **without** replacement from a finite population: **Hypergeometric**.

### Visual (optional)
- decision flow: "Counting events in an interval at an average rate?" yes → Poisson. No → "Sampling without replacement from a finite population?" yes → Hypergeometric. No → "Only one trial?" yes → Bernoulli, no → Binomial (check BINS).

### Key terms
| Term | Meaning |
|------|---------|
| Parameter | A number that fixes the exact shape of a distribution |

### Flash quiz

1. "Count the faulty chips when 10 are drawn without replacement from a box of 100." Which distribution? (added example)
   - A) Binomial
   - B) Poisson
   - C) Hypergeometric
   - D) Bernoulli
   - answer: C
   - why: The sample is drawn without replacement from a finite population.
2. "Count the emails a server receives in one minute, at a steady average rate." Which distribution? (added example)
   - A) Poisson
   - B) Binomial
   - C) Hypergeometric
   - D) Bernoulli
   - answer: A
   - why: It is an event count in a fixed interval with a constant average rate.
3. "Count the heads in 20 independent coin tosses." Which distribution? (added example)
   - A) Bernoulli
   - B) Binomial
   - C) Poisson
   - D) Hypergeometric
   - answer: B
   - why: There is a fixed number of independent trials with the same `p`.
4. Which distribution has only the parameter `λ`?
   - A) Bernoulli
   - B) Binomial
   - C) Hypergeometric
   - D) Poisson
   - answer: D
   - why: The average rate `λ` alone defines a Poisson distribution.
