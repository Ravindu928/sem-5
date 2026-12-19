---
module: Control systems
module_slug: control-systems
lesson: Lecture 1- Intro
lesson_slug: lecture-1-intro
lesson_title: Introduction to Control Systems
chapter_number: 1
source: class material/Control systems/Lecture 1- Intro.pptx
source_pages: 25
sub_lesson_count: 19
created: 2026-12-19
---

# Ch1 · Introduction to Control Systems

## Overview
This chapter introduces EC5030 Control Systems: what the course covers, what a control system is, and the parts of a feedback loop. It then sorts control systems into seven classes and starts the Laplace transform. After it, you can draw and name a control loop, classify a real system, and look up basic Laplace transforms.

Note: the source is a PowerPoint lecture deck (`.pptx`) by P. Saranya, Department of Electrical and Electronic Engineering, Faculty of Engineering, University of Jaffna. "Source pages" means slide numbers. The planner has 19 sub-lessons, more than the usual 8 to 16, because the deck covers many separate ideas.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | Your Course Plan               | LESSON | 5   | 10 | 1–2, 5, 7    | 01-your-course-plan |
| L2  | The Syllabus Topics            | LESSON | 5   | 10 | 3–4          | 02-the-syllabus-topics |
| L3  | MATLAB and the Labs            | LESSON | 4   | 10 | 6, 8         | 03-matlab-and-the-labs |
| L4  | What Is a Control System       | LESSON | 6   | 15 | 9–10         | 04-what-is-a-control-system |
| L5  | Parts of the Loop              | LESSON | 7   | 15 | 10–11        | 05-parts-of-the-loop |
| L6  | Build the Control Loop         | LAB    | 7   | 25 | 10–11        | 06-build-the-control-loop |
| L7  | Open Loop or Closed Loop       | LESSON | 7   | 15 | 12–14        | 07-open-loop-or-closed-loop |
| L8  | Fix the Toaster                | LAB    | 7   | 25 | 13–14        | 08-fix-the-toaster |
| L9  | Linear or Nonlinear            | LESSON | 7   | 15 | 15–16        | 09-linear-or-nonlinear |
| L10 | Do Parameters Change           | LESSON | 6   | 15 | 17           | 10-do-parameters-change |
| L11 | Continuous or Discrete Time    | LESSON | 7   | 15 | 18–19        | 11-continuous-or-discrete-time |
| L12 | SISO and MIMO                  | LESSON | 5   | 12 | 20           | 12-siso-and-mimo |
| L13 | Feedback and Feedforward       | LESSON | 7   | 15 | 21           | 13-feedback-and-feedforward |
| L14 | Digital Control Systems        | LESSON | 6   | 15 | 22           | 14-digital-control-systems |
| L15 | Classify Real Systems          | LAB    | 10  | 30 | 12–22        | 15-classify-real-systems |
| L16 | The Laplace Transform          | LESSON | 6   | 15 | 23           | 16-the-laplace-transform |
| L17 | Read the Laplace Table         | LESSON | 7   | 15 | 23           | 17-read-the-laplace-table |
| L18 | Impulse, Step and Ramp         | LESSON | 6   | 15 | 24           | 18-impulse-step-and-ramp |
| L19 | Transform These Signals        | LAB    | 10  | 30 | 23–25        | 19-transform-these-signals |

---

## L1 · Your Course Plan

- type: LESSON
- slug: 01-your-course-plan
- minutes: 5
- xp: 10
- source pages: 1–2, 5, 7
- goal: After this page you can say what the course should teach you, how you are marked and which books to use.

### Intro
This is `EC5030` Control Systems, a 3 credit course with no prerequisites. Before you learn the theory, look at where you are going.

### Section: What you should be able to do
By the end of the course you should be able to:
- Demonstrate the basics of a control system and its components.
- Demonstrate how different systems are represented and analysed.
- Analyse properties of systems in the time domain and the frequency domain.
- Analyse different control techniques used in real applications.
- Design control system techniques in engineering applications.

### Section: How you are marked
| Assessment type | Method | Percentage |
|---|---|---|
| In-course assessment | Assignment | 10 |
| In-course assessment | Lab / field work | 20 |
| In-course assessment | Mid semester assessment | 20 |
| End of course evaluation | End semester examination | 50 |

In-course work is half of your mark. The end semester examination is the other half. The course also has quizzes, in-class activities and a design task.

### Section: Reference books
1. "Control Systems Engineering" by I J Nagrath and M Gopal
2. "Automatic Control Systems" by B C Kuo
3. "Control Systems Engineering" by Norman S Nise
4. "Modern Control Engineering" by Katsuhiko Ogata

### Visual (optional)
A two-part bar: In-course 50 (split into Assignment 10, Lab 20, Mid semester 20) | End semester examination 50.

### Key terms
| Term | Meaning |
|------|---------|
| Intended learning outcome | A thing you should be able to do when the course ends |
| In-course assessment | Marks you earn during the semester |
| Prerequisite | A course you must finish first. This course has none |

### Flash quiz

1. How much of your final mark is the end semester examination?
   - A) 20
   - B) 30
   - C) 50
   - D) 70
   - answer: C
   - why: The end semester examination is 50 percent. In-course assessment makes up the other 50.

2. Which in-course item is worth 10 percent?
   - A) Assignment
   - B) Lab / field work
   - C) Mid semester assessment
   - D) End semester examination
   - answer: A
   - why: The assignment is 10 percent. Lab work and the mid semester assessment are 20 each.

3. Which of these is one of the course outcomes?
   - A) Build an operating system
   - B) Analyse properties of systems in time and frequency domain
   - C) Design a relational database
   - D) Write a compiler
   - answer: B
   - why: Time and frequency domain analysis is listed in the intended learning outcomes.

4. Who wrote "Modern Control Engineering"?
   - A) B C Kuo
   - B) Norman S Nise
   - C) M Gopal
   - D) Katsuhiko Ogata
   - answer: D
   - why: The reference list gives "Modern Control Engineering" by Katsuhiko Ogata.

---

## L2 · The Syllabus Topics

- type: LESSON
- slug: 02-the-syllabus-topics
- minutes: 5
- xp: 10
- source pages: 3–4
- goal: After this page you can name the seven parts of the course and roughly what each one holds.

### Intro
The syllabus has seven parts. You do not need to understand the hard words yet. Use this page as a map.

### Section: The first three parts
1. **Introduction**: the concept of a control system and its components. Feedback systems, block diagrams and block diagram algebra, modelling physical systems, classification of control systems, open and closed loop systems, the control design process and physical level concerns.
2. **Dynamic system representation**: linear and nonlinear models in the time domain, state space models, linearization of nonlinear state space models, and models for linear time invariant systems.
3. **Analysis and properties of linear state space systems**: state space equations in the time and Laplace domains, transfer functions of SISO systems (poles and zeros), stability, observability, controllability and realisation of transfer functions.

### Section: The last four parts
4. **System stability analysis**: stability criteria in the s-domain including Routh-Hurwitz, time domain analysis of 1st and 2nd order systems, and frequency domain analysis (Bode diagram, Nyquist diagram, phase and gain margin, root-locus design), and nominal closed loop stability.
5. **Classic control techniques**: P, PI, PD and PID controllers (ideal and practical forms of PD and PID), and lag, lead and lead-lag compensation.
6. **Modern digital control**: zero order hold sampling, pole placement, observer-based state feedback, reduced order observers, choosing closed loop poles, and the linear quadratic regulator problem for MIMO systems.
7. **Control system design and performance analysis**: design for sampled systems, robust stability, disturbance rejection and noise attenuation, design trade-offs and output regulation.

### Section: The hours
The slide gives hours under four headings: `L`, `T`, `L/F` and `A`. It does not spell these out.

| Part | L | T | L/F | A |
|---|---|---|---|---|
| 1 Introduction | 5 | 2 | 3 | |
| 2 Representation | 7 | | | 3 |
| 3 State space analysis | 6 | | | 3 |
| 4 Stability analysis | 5 | 1 | 3 | |
| 5 Classic control | 5 | | 3 | 3 |
| 6 Digital control | 4 | 1 | 3 | |
| 7 Design and performance | 3 | | | 3 |
| Total | 35 | 4 | 12 | 12 |

### Visual (optional)
steps: Introduction → Representation → State space analysis → Stability → Classic control → Digital control → Design

### Key terms
| Term | Meaning |
|------|---------|
| Syllabus | The list of topics in a course |
| PID controller | A proportional-integral-derivative controller |
| SISO / MIMO | Single input single output / multiple input multiple output |

### Flash quiz

1. Where in the syllabus do PID controllers appear?
   - A) Introduction
   - B) Classic control techniques
   - C) Dynamic system representation
   - D) Design and performance analysis
   - answer: B
   - why: Part 5, classic control techniques, lists P, PI, PD and PID controllers.

2. Which part includes the Routh-Hurwitz criterion?
   - A) System stability analysis
   - B) Modern digital control
   - C) Introduction
   - D) Classic control techniques
   - answer: A
   - why: Part 4 covers stability criteria in the s-domain, including Routh-Hurwitz.

3. How many lecture (`L`) hours does the syllabus total?
   - A) 12
   - B) 30
   - C) 45
   - D) 35
   - answer: D
   - why: The `L` column adds up to 35.

4. Which topic belongs to modern digital control?
   - A) Block diagram algebra
   - B) Lead-lag compensation
   - C) Zero order hold sampling
   - D) Nyquist diagram
   - answer: C
   - why: Zero order hold sampling is listed under part 6.

---

## L3 · MATLAB and the Labs

- type: LESSON
- slug: 03-matlab-and-the-labs
- minutes: 4
- xp: 10
- source pages: 6, 8
- goal: After this page you can say why the course uses MATLAB and what the four lab sessions are.

### Intro
You will test control ideas on a computer. The tool is MATLAB.

### Section: Why MATLAB
MATLAB is well suited to control systems because it has a wide set of tools, including `Simulink`. You use them to model, simulate, analyse and design control algorithms. It also has built-in functions for analysis techniques such as `Bode plots` and `root locus`.

The slide also shows the `Control System Toolbox`, which is used to design and analyse control systems.

### Section: The four lab sessions
1. Modeling control systems in MATLAB
2. Modeling control systems in MATLAB Simulink
3. Analyzing control systems in the time domain and frequency domain using Control & Instrumentation Principles
4. Digital control systems

### Section: Modeling dynamic systems
A MathWorks poster on the slide groups the modelling work into three ideas:
- **Model structures**: linear models (such as transfer function and state space), nonlinear models, and third-party models.
- **Model parameters**: found from physical laws (white box), from system data (black box), or a mix (grey box).
- **Model manipulation**: transform, linearize or reduce the order of a model.

### Visual (optional)
A scale from left to right: White box (physical laws) | Grey box (mix) | Black box (system data).

### Key terms
| Term | Meaning |
|------|---------|
| MATLAB | The software tool used in this course |
| Simulink | The MATLAB tool shown for modeling and simulating control systems |
| White box model | A model built from physical laws |
| Black box model | A model built from system data |

### Flash quiz

1. Which tool inside MATLAB does the slide name for modeling and simulating?
   - A) Simulink
   - B) Excel
   - C) Eclipse
   - D) SPICE
   - answer: A
   - why: The slide says MATLAB has comprehensive tools, including Simulink.

2. Which two analysis techniques are named as built into MATLAB?
   - A) Sorting and searching
   - B) Truth tables and Karnaugh maps
   - C) Bode plots and root locus
   - D) Pie charts and histograms
   - answer: C
   - why: The slide gives Bode plots and root locus as examples.

3. How many laboratory sessions are listed?
   - A) 2
   - B) 3
   - C) 7
   - D) 4
   - answer: D
   - why: The list has four sessions, ending with digital control systems.

4. A model built from physical laws is called what?
   - A) Black box
   - B) White box
   - C) Open loop
   - D) Discrete box
   - answer: B
   - why: On the poster, modeling based on physical laws is the white box end.

---

## L4 · What Is a Control System

- type: LESSON
- slug: 04-what-is-a-control-system
- minutes: 6
- xp: 15
- source pages: 9–10
- goal: After this page you can define a control system, give real examples and say why we need them.

### Intro
A home thermostat keeps a room at the temperature you want. Cruise control keeps a car at the speed you set. Both are control systems.

### Section: The definition
A **control system** is a system, or a set of devices, that manages, commands and directs the behaviour of other devices or systems.

It works on the **input-process-output** cycle.

```text
Input  -->  [ Control System ]  -->  Output
```

It is mainly made of three components: a **sensor**, a **controller** and an **actuator**. A sensor measures, a controller decides and an actuator acts. (added explanation)

### Section: Examples around you
- Home thermostat (temperature control)
- Cruise control in cars
- Automatic washing machines
- Robotics
- Drone stabilization
- Smart coffee machine
- Traffic light control systems
- Power and energy systems
- Industrial automation
- Aircraft controls

### Section: Why we need them
- **Automation and efficiency**: they reduce manual work and improve productivity.
- **Precision and accuracy**: they achieve exact control over systems.
- **Safety and reliability**: they make performance consistent.
- **Energy optimization**: they help use less fuel in cars and less energy in industry.

### Visual (optional)
steps: Input → Control system → Output. Under it, four small cards: Automation | Precision | Safety | Energy.

### Key terms
| Term | Meaning |
|------|---------|
| Control system | Devices that manage, command and direct the behaviour of other devices or systems |
| Sensor | The part that measures |
| Controller | The part that decides the action |
| Actuator | The part that carries out the action |

### Flash quiz

1. What does a control system do?
   - A) Only stores data about devices
   - B) Manages, commands and directs the behaviour of other devices or systems
   - C) Converts every signal into sound
   - D) Only supplies power to machines
   - answer: B
   - why: This is the definition of a control system.

2. Which cycle does a control system work on?
   - A) Fetch-decode-execute
   - B) Charge-discharge
   - C) Input-process-output
   - D) Compile-link-run
   - answer: C
   - why: A control system takes an input, processes it and gives an output.

3. Which three components mainly make up a control system?
   - A) Sensor, controller, actuator
   - B) Resistor, capacitor, inductor
   - C) Keyboard, monitor, printer
   - D) Adder, multiplier, delay
   - answer: A
   - why: The lecture names sensor, controller and actuator.

4. A car uses less fuel because of its control system. Which benefit is this?
   - A) Safety and reliability
   - B) Precision and accuracy
   - C) Automation
   - D) Energy optimization
   - answer: D
   - why: The slide gives fuel consumption in cars as an example of energy optimization.

---

## L5 · Parts of the Loop

- type: LESSON
- slug: 05-parts-of-the-loop
- minutes: 7
- xp: 15
- source pages: 10–11
- goal: After this page you can name every block and signal in a general control system diagram.

### Intro
Most control systems can be drawn as blocks joined by signals. Think of an air conditioner (AC) as you read.

### Section: The basic components
- **Input (reference signal)**: the output you want, set by the user. For example, the temperature you set on the AC.
- **Controller**: processes the input and decides the action. For example, a microcontroller or a PID controller.
- **Process (plant or system)**: the thing being controlled. For example, a motor or a robotic arm.
- **Output**: the actual response of the system. For example, the temperature the AC gives.
- **Feedback**: information sent back to adjust control. For example, a temperature sensor in the AC.

### Section: The general diagram
The **error detector** compares the input with the feedback signal. The input enters with a `+` sign and the feedback with a `-` sign. The result is the **error signal**.

```text
          +                Error                Actuating
Input ---->( X )---------->[ Controller ]------>[ Plant ]----+----> Output
            ^ -            signal               signal       |
            |                                                |
            +------------[ Feedback Elements ]<--------------+
                Feedback signal
```

### Section: Follow one signal round
1. You set the input.
2. The error detector subtracts the feedback signal from it.
3. The controller reads the error signal and produces the actuating signal.
4. The plant responds and gives the output.
5. The feedback elements send information about the output back to the error detector.

With an AC set to 24 degrees in a room at 30 degrees, there is a large error, so the controller asks for cooling. (added example)

### Visual (optional)
Draw the block diagram above with the circle for the error detector, `+` and `-` signs, and labels on every arrow.

### Key terms
| Term | Meaning |
|------|---------|
| Reference signal | The desired output, set by the user |
| Plant | The process or system being controlled |
| Error detector | The point that compares input and feedback |
| Error signal | Input minus feedback |
| Actuating signal | The signal from the controller to the plant |
| Feedback elements | The parts that send output information back |

### Flash quiz

1. What is another name for the input of a control system?
   - A) Reference signal
   - B) Error signal
   - C) Actuating signal
   - D) Feedback signal
   - answer: A
   - why: The input, or reference signal, is the desired output set by the user.

2. What is the plant?
   - A) The sensor
   - B) The set value
   - C) The process or system being controlled
   - D) The signal sent back
   - answer: C
   - why: Plant is another word for the process or system under control, such as a motor.

3. In the general diagram, which signal goes from the controller to the plant?
   - A) Error signal
   - B) Actuating signal
   - C) Feedback signal
   - D) Reference signal
   - answer: B
   - why: The controller takes the error signal and sends the actuating signal to the plant.

4. In an AC, what is the temperature sensor an example of?
   - A) The reference input
   - B) The plant
   - C) The output
   - D) Feedback
   - answer: D
   - why: It sends information about the actual temperature back to adjust control.

---

## L6 · Build the Control Loop

- type: LAB
- slug: 06-build-the-control-loop
- minutes: 7
- xp: 25
- source pages: 10–11
- practises: L4, L5
- goal: Place the parts and signals of a room temperature control into the general loop.

### Brief
You get the items of an air conditioner in mixed order. Put each one in its place in the loop. This shows you can use the general diagram on a real device.

### Starter
```text
Items:
  a) Temperature you set on the AC
  b) Microcontroller
  c) The AC cooling the room
  d) Real room temperature
  e) Temperature sensor
  f) Difference between the set and measured temperature

Loop:
            +
[ 1 ] ---->( 2 )----> [ 3 ] ----> [ 4 ] ----> [ 5 ]
             ^ -                                |
             +------------[ 6 ]<----------------+
```
This is an added exercise built on the AC example in the slides.

### Tasks
1. Match items a) to e) to boxes 1, 3, 4, 5 and 6.
2. Name the circle marked 2.
3. Say which signal item f) is, and between which two boxes it travels.
4. Name the signal that travels from box 3 to box 4.

### Expected result
Every box has one item, the circle is named, and both signals are named correctly.

### Hints
1. Start with the two ends of the top line: what you want, and what you really get.
2. The circle does not decide anything. It only compares two values.

### Solution
```text
1 = a) set temperature      (input / reference signal)
2 = error detector
3 = b) microcontroller      (controller)
4 = c) AC cooling the room  (process / plant)
5 = d) real room temperature (output)
6 = e) temperature sensor   (feedback element)
f) = error signal, from circle 2 to the controller (box 3)
Box 3 to box 4 = actuating signal
```
The input is what you want and the output is what you get. The sensor brings the output back, the error detector finds the difference, and the controller acts on it.

---

## L7 · Open Loop or Closed Loop

- type: LESSON
- slug: 07-open-loop-or-closed-loop
- minutes: 7
- xp: 15
- source pages: 12–14
- goal: After this page you can tell an open loop system from a closed loop system.

### Intro
Control systems can be classified in seven ways:
1. Open loop or closed loop
2. Linear or nonlinear
3. Time-variant or time-invariant
4. Continuous-time or discrete-time
5. SISO or MIMO
6. Feedback or feedforward
7. Digital control systems

The first one asks a simple question. Does the system look at its own output?

### Section: Open loop
**Open loop** systems (non-feedback systems) work without considering the output. The controller sends commands and the system responds, with no feedback.

```text
Input --> Controller --> Controlled Process --> Output
```

Examples:
- **Toaster**: runs for a set time and does not adjust for how brown the toast is.
- **Washing machine**: runs fixed cycles without sensing the water or clothes.
- **Traffic signals**: use pre-set timing, not live traffic feedback.
- **Electric oven**: heats for the time or temperature you set, without adjusting.

### Section: Closed loop
**Closed loop** systems (feedback control systems) keep watching the output and adjust it using feedback. The controller changes its action based on live feedback. This improves stability, accuracy and adaptability.

```text
Input --> ( compare ) --> Controller --> System --> Output
              ^                                       |
              +---------------- Sensor <--------------+
```

Examples:
- **Thermostat** in heating: adjusts heating from temperature feedback.
- **Autopilot** in aircraft: corrects flight path errors by itself.
- **Robotics and automated manufacturing**: uses live position feedback for precision.
- **Cruise control**: adjusts the throttle to hold the set speed.

### Visual (optional)
Two block diagrams side by side. Highlight the return path through the sensor in the closed loop one.

### Key terms
| Term | Meaning |
|------|---------|
| Open loop | A system that works without looking at its output |
| Closed loop | A system that uses feedback to adjust its output |
| Feedback | Information about the output sent back to the controller |

### Flash quiz

1. What makes a system open loop?
   - A) It has a sensor on the output
   - B) It works without considering the output
   - C) It has two inputs
   - D) It runs on a computer
   - answer: B
   - why: An open loop system has no feedback from the output.

2. Which of these is an open loop system?
   - A) Autopilot
   - B) Cruise control
   - C) Toaster
   - D) Heating thermostat
   - answer: C
   - why: A toaster runs for a set time and does not check the toast.

3. What does a closed loop system use to adjust its output?
   - A) Feedback
   - B) A longer timer
   - C) A bigger input
   - D) Random changes
   - answer: A
   - why: Closed loop systems monitor the output and correct it using feedback.

4. Which block appears on the return path of the closed loop diagram?
   - A) Controller
   - B) Input
   - C) Timer
   - D) Sensor
   - answer: D
   - why: The sensor measures the output and sends it back to the comparison point.

---

## L8 · Fix the Toaster

- type: LAB
- slug: 08-fix-the-toaster
- minutes: 7
- xp: 25
- source pages: 13–14
- practises: L7
- goal: Turn an open loop toaster into a closed loop toaster.

### Brief
A toaster runs for a set time, so the toast can come out too pale or burnt. Redesign it so that it uses feedback.

### Starter
```text
Input (time setting) --> Controller (timer) --> Heater and bread --> Toast
```
The starting toaster is from the slides. The redesign is an added exercise.

### Tasks
1. Say why the starting toaster is open loop.
2. Choose what the toaster should measure.
3. Draw the new loop with a sensor and a comparison point.
4. Name the input, controller, process, output and feedback of your design.

### Expected result
A loop where the toast is measured, compared with the wanted result, and the heating changes because of that difference.

### Hints
1. The user does not really want "2 minutes". The user wants a certain level of browning.
2. Add a sensor that reads the colour of the toast and send its signal back to a comparison point.

### Solution
```text
Wanted browning --> ( compare ) --> Controller --> Heater and bread --> Toast
                        ^                                                 |
                        +----------------- Colour sensor <----------------+
```
The old toaster never checks the toast, so it is open loop. In the new design the input is the wanted browning, the process is the heater and bread, the output is the toast colour, and the colour sensor gives the feedback. The controller stops heating when the measured colour matches the wanted colour.

---

## L9 · Linear or Nonlinear

- type: LESSON
- slug: 09-linear-or-nonlinear
- minutes: 7
- xp: 15
- source pages: 15–16
- goal: After this page you can explain superposition and tell linear from nonlinear systems.

### Intro
The second question is about the relationship between input and output. Is it linear?

### Section: Linear systems
A **linear** control system keeps a linear relationship between input and output. The principle of **superposition** holds: the response to several inputs together equals the sum of the responses to each input alone. Linear systems are easier to analyse and design with mathematics.

```text
If  u1 gives y1  and  u2 gives y2
then  u1 + u2  gives  y1 + y2
```
For `y = 3u`: an input of 2 gives 6, an input of 4 gives 12, and an input of 6 gives 18, which is 6 + 12. (added example)

Examples:
- **HVAC** (heating, ventilation and air conditioning): controls temperature linearly from the user input.
- **Electric motor speed control**: speed changes in proportion to input voltage.
- **Robot position control**: moves arms precisely according to control signals.
- **Voltage regulation** in power systems: keeps the supply voltage stable.

### Section: Nonlinear systems
A **nonlinear** control system has a complex, nonlinear relationship between input and output. Nonlinear equations govern it, so analysis and control are harder. You need it when a linear approximation is not good enough, especially in highly dynamic or chaotic systems.

For `y = u * u`: inputs 2 and 3 give 4 and 9, but input 5 gives 25, not 13. Superposition fails. (added example)

Examples:
- **Chaos theory**: controlling systems with unpredictable behaviour in uncertain environments.
- **Biological systems**: regulating enzyme reactions and genetic networks.
- **Aerospace maneuvering**: keeping aircraft stable in changing flight conditions.
- **Flexible robots**: adapting to nonlinear behaviour in parts that bend.

### Section: The diagrams in the lecture
The linear slide shows a state space block diagram. Input `u(t)` passes through `B(t)`, an integrator turns `ẋ(t)` into `x(t)`, `A(t)` feeds `x(t)` back, `C(t)` leads to the output, and `D(t)` connects the input straight to the output. You will study this form later in the course.

The nonlinear slide shows a feedback loop: Reference → compare → Controller → System → System output, with a Sensor sending the measured output back.

### Visual (optional)
Two small graphs of output against input: a straight line through the origin (linear) and a curve (nonlinear). (added visual)

### Key terms
| Term | Meaning |
|------|---------|
| Linear system | Input and output have a linear relationship |
| Superposition | Response to a sum of inputs equals the sum of the responses |
| Nonlinear system | Input and output have a nonlinear relationship |

### Flash quiz

1. What does the principle of superposition say?
   - A) The output is always equal to the input
   - B) The response to multiple inputs is the sum of the individual responses
   - C) Only one input can act at a time
   - D) The output never changes with time
   - answer: B
   - why: This is the property that linear systems have.

2. Why are linear systems popular in design?
   - A) They need no input
   - B) They never need feedback
   - C) They are easier to analyse and design mathematically
   - D) They exist only in biology
   - answer: C
   - why: The slides say linear systems are easier to analyse and design.

3. When do you need nonlinear control?
   - A) When linear approximations are not good enough
   - B) When there is only one input
   - C) When the system is switched off
   - D) When superposition holds
   - answer: A
   - why: Highly dynamic or chaotic systems cannot be described well by a linear model.

4. Which system obeys superposition? (added example)
   - A) `y = u * u`
   - B) `y = sin(u)`
   - C) `y = u * u * u`
   - D) `y = 5u`
   - answer: D
   - why: Multiplying by a constant keeps sums: 5(u1 + u2) equals 5u1 + 5u2.

---

## L10 · Do Parameters Change

- type: LESSON
- slug: 10-do-parameters-change
- minutes: 6
- xp: 15
- source pages: 17
- goal: After this page you can tell a time-invariant system from a time-variant system.

### Intro
The third question is about time. Does the system behave the same way today as it did yesterday?

### Section: Time-invariant systems
In a **time-invariant** system, the system parameters stay constant over time. Its characteristics are stable, so it is predictable and easier to analyse. A parameter is a value that describes the system itself, such as a gain. (added explanation)

Examples:
- **HVAC**: keeps temperature constant with fixed control parameters.
- **Audio volume control**: adjusts volume with unchanging control behaviour.
- **Hydraulic pressure control**: keeps pressure stable without parameter changes.

### Section: Time-variant systems
In a **time-variant** system, the parameters change over time because of external factors. The control must adapt. This improves performance in dynamic environments.

Examples:
- **Aircraft flight control**: parameters change across flight stages.
- **Autonomous vehicles**: control strategy changes with road and driving conditions.

### Section: A test with a delay
The slide shows two paths for the same input `x(t)`:

```text
Path 1:  x(t) --> System --> y(t) --> time delay by To --> y(t - To)
Path 2:  x(t) --> time delay by To --> x(t - To) --> System --> output
```
If both paths give the same output, the system is time-invariant. In other words, delaying the input only delays the output. (added explanation)

### Visual (optional)
The two paths drawn one above the other, with a "same?" mark between the two outputs.

### Key terms
| Term | Meaning |
|------|---------|
| Time-invariant | System parameters stay constant over time |
| Time-variant | System parameters change over time |
| Time delay | The same signal, arriving later by `To` |

### Flash quiz

1. What stays constant in a time-invariant system?
   - A) The input
   - B) The output
   - C) The system parameters
   - D) The time
   - answer: C
   - why: Inputs and outputs can change. The parameters of the system do not.

2. Which is given as a time-variant example?
   - A) Aircraft flight control
   - B) Audio volume control
   - C) Hydraulic pressure control
   - D) HVAC with fixed parameters
   - answer: A
   - why: Flight control adjusts its parameters across flight stages.

3. Why do parameters change in a time-variant system?
   - A) The diagram is drawn differently
   - B) The system has no controller
   - C) The input is constant
   - D) External factors, so the system needs to adapt
   - answer: D
   - why: The slide says parameters change over time due to external factors.

4. In a time-invariant system, what happens if you delay the input by `To`?
   - A) The output doubles
   - B) The output is the same as before, delayed by `To`
   - C) The output becomes zero
   - D) The output arrives earlier
   - answer: B
   - why: The system behaves the same at any time, so only the timing of the output moves.

---

## L11 · Continuous or Discrete Time

- type: LESSON
- slug: 11-continuous-or-discrete-time
- minutes: 7
- xp: 15
- source pages: 18–19
- goal: After this page you can tell continuous-time control from discrete-time control.

### Intro
The fourth question is about signals. Are they defined at every moment, or only at fixed moments?

### Section: Continuous-time control
A **continuous-time** control system works with smooth, uninterrupted signals. It adjusts its inputs all the time to keep the system stable and performing well. It is used in real-time jobs where constant feedback is essential. For example, PID controllers regulate continuous processes such as temperature and speed.

```text
x(t) --> [ Continuous System ] --> y(t)
```

Applications:
- **Aerospace navigation and control**: aircraft and spacecraft maneuvering.
- **Power systems**: power factor correction, frequency and voltage regulation.
- **Robotics**: motion control and real-time behaviour changes.

### Section: Discrete-time control
A **discrete-time** control system processes signals at fixed time intervals. It is used in digital systems, automation and communication networks. Its controllers study system behaviour using **difference equations**, which link the current value of a signal to earlier values.

```text
x[n] --> [ Discrete System ] --> y[n]
```

Applications:
- **Flight control and navigation**: precision and stability in aircraft.
- **Signal processing**: telecommunications, image and audio processing.
- **Robotics**: coordinated movement and task execution.
- **Digital communication**: channel equalization, error correction and modulation.

### Visual (optional)
Two graphs one above the other: a smooth curve labelled "Continuous signal", and the same shape as separate stems with dots labelled "Discrete signal".

### Key terms
| Term | Meaning |
|------|---------|
| Continuous-time signal | A signal defined at every moment, written `x(t)` |
| Discrete-time signal | A signal given at fixed time intervals, written `x[n]` |
| Difference equation | An equation that relates samples of a signal at different steps |

### Flash quiz

1. How does a discrete-time system process signals?
   - A) Only once
   - B) At fixed time intervals
   - C) Without any pause
   - D) Only when a person presses a button
   - answer: B
   - why: Discrete-time systems work at fixed intervals, not continuously.

2. Which tool do discrete-time controllers use to analyse behaviour?
   - A) Difference equations
   - B) Truth tables
   - C) Circuit colour codes
   - D) Pie charts
   - answer: A
   - why: The slide says controllers analyse behaviour using difference equations.

3. Which notation shows a discrete-time output?
   - A) `y(t)`
   - B) `Y(s)`
   - C) `y[n]`
   - D) `x(t)`
   - answer: C
   - why: Square brackets with `n` mark a signal that exists at numbered steps.

4. Which describes a continuous-time signal?
   - A) Separate dots
   - B) A list of whole numbers
   - C) A signal with only two values
   - D) A smooth, uninterrupted curve over time
   - answer: D
   - why: Continuous-time systems operate with smooth and uninterrupted signals.

---

## L12 · SISO and MIMO

- type: LESSON
- slug: 12-siso-and-mimo
- minutes: 5
- xp: 12
- source pages: 20
- goal: After this page you can sort systems into SISO and MIMO.

### Intro
The fifth question is about counting. How many inputs and outputs does the system have?

### Section: SISO
**SISO** means Single Input Single Output. The system has one input and one output. Its structure is simple, with a direct relationship between input and output. It is easier to analyse and design using classical control techniques.

```text
one signal --> [ Controller ] --> one signal --> [ System ]
```

Applications: temperature control in HVAC systems, speed control in DC motors, audio amplifiers.

### Section: MIMO
**MIMO** means Multiple Input Multiple Output. The system has several inputs and several outputs. It uses multiple antennas or sensors for better performance, for example in Wi-Fi and radar. It is more complex to design because the variables are interconnected. This means one input can affect more than one output. (added explanation)

```text
several signals --> [ Controller ] --> several signals --> [ System ]
```

Applications: wireless communication (5G, Wi-Fi, LTE), aerospace flight control systems, multi-axis robotic arms.

### Visual (optional)
Two rows: one arrow into Controller and one into System (SISO); three arrows in each place (MIMO).

### Key terms
| Term | Meaning |
|------|---------|
| SISO | Single Input Single Output |
| MIMO | Multiple Input Multiple Output |
| Interconnected variables | Variables that affect each other |

### Flash quiz

1. What does SISO stand for?
   - A) Signal In Signal Out
   - B) Simple Input Simple Output
   - C) Single Input Single Output
   - D) Sampled Input Sampled Output
   - answer: C
   - why: A SISO system has one input and one output.

2. Which is a MIMO example?
   - A) A multi-axis robotic arm
   - B) An audio amplifier
   - C) Speed control of one DC motor
   - D) One temperature loop in an HVAC system
   - answer: A
   - why: A multi-axis arm has many joints to drive, so many inputs and outputs.

3. Why are MIMO systems harder to design?
   - A) They have no output
   - B) Their variables are interconnected
   - C) They cannot use sensors
   - D) They only work with timers
   - answer: B
   - why: The slide gives interconnected variables as the reason.

4. Which techniques make SISO systems easy to analyse and design?
   - A) Chaos theory
   - B) Database techniques
   - C) Guessing and testing only
   - D) Classical control techniques
   - answer: D
   - why: The slide says SISO systems are easier to handle with classical control techniques.

---

## L13 · Feedback and Feedforward

- type: LESSON
- slug: 13-feedback-and-feedforward
- minutes: 7
- xp: 15
- source pages: 21
- goal: After this page you can explain when feedback acts, when feedforward acts, and the two kinds of feedback.

### Intro
A **disturbance** is something unwanted from outside that pushes the output away, such as an open window in a heated room. (added explanation) The sixth question is how the system deals with it.

### Section: Feedback control
In a **feedback** control system, the output depends on feedback signals. The system processes these signals and uses them as inputs for adjustments. The slide adds that it includes resistors, transistors and electrical components.

```text
Input --> [ Feedback Controller ] --manipulated input--> [ Process ] --+--> Output
                   ^                                         ^        |
                   |                                    Disturbance   |
                   +--------------------------------------------------+
```

Two kinds:
- **Positive feedback** enhances the system response, for example in audio amplifiers.
- **Negative feedback** stabilizes the system, for example in temperature control and cruise control.

### Section: Feedforward control
A **feedforward** control system acts before a disturbance affects the controlled variable. It measures the disturbance directly and adjusts in advance.

```text
                               Disturbance
                                |       |
Input --> [ Feed Forward ] <----+       |
          [ Controller   ]              v
                 +--manipulated input-> [ Process ] --> Output
```

- It rejects disturbances before they affect the system.
- It is often used together with feedback control for better accuracy.
- It is sensitive to modeling errors, because it needs precise knowledge of the system.

### Visual (optional)
Two diagrams. Highlight where the arrow into the controller comes from: the output (feedback) or the disturbance (feedforward).

### Key terms
| Term | Meaning |
|------|---------|
| Disturbance | An outside effect on the process |
| Manipulated input | The input the controller changes to steer the process |
| Positive feedback | Feedback that enhances the response |
| Negative feedback | Feedback that stabilizes the system |
| Feedforward | Acting on a measured disturbance before it has an effect |

### Flash quiz

1. What does a feedforward controller measure to act early?
   - A) The output after it changes
   - B) The disturbance
   - C) The price of the parts
   - D) The error signal only
   - answer: B
   - why: It measures disturbances directly and makes adjustments before they matter.

2. Which kind of feedback stabilizes a system?
   - A) Negative feedback
   - B) Positive feedback
   - C) No feedback
   - D) Feedforward
   - answer: A
   - why: Negative feedback stabilizes, as in temperature and cruise control.

3. What is a weakness of feedforward control?
   - A) It can never be combined with feedback
   - B) It acts only after the output changes
   - C) It has no controller
   - D) It is sensitive to modeling errors
   - answer: D
   - why: It needs precise knowledge of the system.

4. Why use feedforward together with feedback?
   - A) To remove the process
   - B) To stop measuring anything
   - C) To improve accuracy
   - D) To make the system open loop
   - answer: C
   - why: The slide says feedforward is often used alongside feedback for improved accuracy.

---

## L14 · Digital Control Systems

- type: LESSON
- slug: 14-digital-control-systems
- minutes: 6
- xp: 15
- source pages: 22
- goal: After this page you can say what makes a control system digital and follow its block diagram.

### Intro
The last class is defined by what does the computing.

### Section: What it is
A **digital control system** uses computers or microprocessors to run control algorithms. It offers high precision, flexibility and the ability to handle complex computations.

### Section: Inside the loop
The diagram on the slide has some Polish labels. The English meanings are added here.

```text
yz --> ( - ) --> [A/C] --> [Gr(z)] --> [C/A] --> [Gr(s)] --> [Go(s)] --+--> y
         ^                                                             |
         +------------------------- [H(s)] <---------------------------+
```

| Block | Slide label | Meaning (added) |
|---|---|---|
| `yz` | (none) | reference input |
| `A/C` | impulsator | sampler, analog-to-digital converter |
| `Gr(z)` | regulator cyfrowy | digital controller |
| `C/A` | ekstrapolator | hold, digital-to-analog converter |
| `Gr(s)` | regulator analogowy | analog controller |
| `Go(s)` | obiekt | plant |
| `H(s)` | (none) | feedback element |

The computer part works on numbers, so the signal is converted into digital form and then back to analog. (added explanation)

### Section: Applications
- **Automotive engine control**: optimizes fuel injection and ignition timing.
- **Industrial automation**: regulates temperature, pressure and flow.
- **Aircraft flight control**: adjusts control surfaces for stable flight.
- **Robotics and motion control**: precise movements in manufacturing and healthcare.
- **Digital audio processing**: better sound in music production and telecommunications.

### Visual (optional)
The block diagram above, with the digital part (A/C, Gr(z), C/A) shaded.

### Key terms
| Term | Meaning |
|------|---------|
| Digital control system | A system that runs its control algorithm on a computer or microprocessor |
| A/C converter | Turns an analog signal into digital form |
| C/A converter | Turns a digital value back into an analog signal |

### Flash quiz

1. What runs the control algorithm in a digital control system?
   - A) A spring
   - B) A computer or microprocessor
   - C) A person with a dial
   - D) A fixed resistor only
   - answer: B
   - why: This is what makes the control system digital.

2. Which is a listed advantage of digital control?
   - A) It needs no computation
   - B) It can never be changed
   - C) It works without signals
   - D) High precision and flexibility
   - answer: D
   - why: The slide lists precision, flexibility and complex computation.

3. In the diagram, which block is the digital controller?
   - A) `Gr(z)`
   - B) `Go(s)`
   - C) `H(s)`
   - D) `Gr(s)`
   - answer: A
   - why: `Gr(z)` is labelled "regulator cyfrowy", which means digital controller.

4. Which application optimizes fuel injection and ignition timing?
   - A) Digital audio processing
   - B) Industrial automation
   - C) Automotive engine control
   - D) Aircraft flight control
   - answer: C
   - why: The slide gives this as the job of automotive engine control.

---

## L15 · Classify Real Systems

- type: LAB
- slug: 15-classify-real-systems
- minutes: 10
- xp: 30
- source pages: 12–22
- practises: L7, L9, L10, L11, L12, L13, L14
- goal: Classify short system descriptions using the classes from this chapter.

### Brief
One system can belong to several classes at once. Read each description and pick the class it asks about. Use only what the description tells you.

### Starter
```text
S1. A street light turns on for 6 hours every night. It does not check anything.
S2. A heater measures room temperature and corrects its own power.
S3. A device has output y = 4u. (u is its input)
S4. A device has output y = u * u.
S5. A drone's control values are changed as its battery and payload change.
S6. A controller reads a sensor once every 10 ms and computes on a microprocessor.
S7. A robot arm takes three motor commands and reports three joint angles.
S8. A boiler controller measures the incoming cold water and adds heat before the tank cools.
```
These scenarios are added examples.

### Tasks
1. S1 and S2: open loop or closed loop?
2. S3 and S4: linear or nonlinear? Test each with inputs 1 and 2.
3. S5: time-variant or time-invariant?
4. S6: continuous-time or discrete-time? Is it digital?
5. S7: SISO or MIMO?
6. S8: feedback or feedforward?

### Expected result
One clear class for each question, with a one-line reason.

### Hints
1. Ask one question at a time: does it look at the output, does superposition hold, do parameters change, when are signals read, how many inputs and outputs, what does it measure.
2. For S3 and S4, compare the output for input 3 with the output for 1 plus the output for 2.

### Solution
```text
S1  open loop       it never checks the result
S2  closed loop     it measures the output and corrects itself
S3  linear          y(1) + y(2) = 4 + 8 = 12 = y(3)
S4  nonlinear       y(1) + y(2) = 1 + 4 = 5, but y(3) = 9
S5  time-variant    its parameters change over time
S6  discrete-time and digital   fixed intervals, microprocessor
S7  MIMO            three inputs and three outputs
S8  feedforward     it measures the disturbance and acts first
```
Each class answers a different question, so a single device can be, for example, closed loop, digital, discrete-time and MIMO at the same time.

---

## L16 · The Laplace Transform

- type: LESSON
- slug: 16-the-laplace-transform
- minutes: 6
- xp: 15
- source pages: 23
- goal: After this page you can write the definition of the Laplace transform and explain each symbol.

### Intro
The **Laplace transform** takes a function from the **time domain** to the **frequency domain**. You will use it all through this course.

### Section: The definition
```text
F(s) = ∫ from 0 to ∞ of  f(t) e^(-st) dt

where s = σ + iω
```
Note for the web developer: the slide image ends the integral with `t'` and calls it "first derivative of the function f(t)". This is an error. The integration is with respect to `t`, so this page writes `dt`.

### Section: The symbols
| Symbol | Meaning |
|---|---|
| `f(t)` | a function of time |
| `F(s)` | its Laplace transform |
| `s` | a complex number, `σ + iω` |
| `t` | a real number, `t >= 0` |

`σ` is the real part of `s` and `ω` is the imaginary part. (added explanation)

### Section: Going there and back
You write `F(s) = L{f(t)}` for the transform. You write `f(t) = L⁻¹{F(s)}` for the **inverse** transform, which takes you back to the time domain.

### Visual (optional)
steps: f(t) in time domain → L → F(s) in frequency domain, with a return arrow labelled L⁻¹.

### Key terms
| Term | Meaning |
|------|---------|
| Time domain | A function described against time, `f(t)` |
| Frequency domain | The function described with the variable `s`, `F(s)` |
| Inverse Laplace transform | The step from `F(s)` back to `f(t)` |

### Flash quiz

1. What does the Laplace transform do?
   - A) Turns a digital signal into sound
   - B) Takes a function from the time domain to the frequency domain
   - C) Removes feedback from a loop
   - D) Samples a signal at fixed intervals
   - answer: B
   - why: This is the purpose shown on the slide.

2. What kind of number is `s`?
   - A) A complex number
   - B) Always a whole number
   - C) Always zero
   - D) A time in seconds only
   - answer: A
   - why: `s = σ + iω` has a real part and an imaginary part.

3. What are the limits of the integral in the definition?
   - A) -∞ to 0
   - B) -1 to 1
   - C) 0 to ∞
   - D) 0 to `s`
   - answer: C
   - why: The transform integrates from time 0 to infinity.

4. What does `L⁻¹{F(s)}` give?
   - A) The value `1 / F(s)`
   - B) The derivative of `F(s)`
   - C) The number `s`
   - D) The time function `f(t)`
   - answer: D
   - why: `L⁻¹` is the inverse transform. It is not a reciprocal.

---

## L17 · Read the Laplace Table

- type: LESSON
- slug: 17-read-the-laplace-table
- minutes: 7
- xp: 15
- source pages: 23
- goal: After this page you can find `F(s)` for a function in the table, and go back the other way.

### Intro
You do not have to solve the integral every time. A table lists common pairs. Read from `f(t)` to `F(s)` to transform. Read from `F(s)` to `f(t)` to invert.

### Section: The pairs you meet first
| `f(t)` | `F(s)` |
|---|---|
| `1` | `1/s` |
| `e^(at)` | `1/(s - a)` |
| `t^n`, n = 1, 2, 3, ... | `n!/s^(n+1)` |
| `sin(at)` | `a/(s² + a²)` |
| `cos(at)` | `s/(s² + a²)` |
| `sinh(at)` | `a/(s² - a²)` |
| `cosh(at)` | `s/(s² - a²)` |
| `e^(at) sin(bt)` | `b/((s - a)² + b²)` |
| `e^(at) cos(bt)` | `(s - a)/((s - a)² + b²)` |
| `t^n e^(at)` | `n!/(s - a)^(n+1)` |

For `f(t) = sin(3t)`, set `a = 3` and get `F(s) = 3/(s² + 9)`. (added example)

### Section: Shifts, derivatives and integrals
| `f(t)` | `F(s)` |
|---|---|
| `u_c(t) = u(t - c)` (Heaviside function) | `e^(-cs)/s` |
| `δ(t - c)` (Dirac delta function) | `e^(-cs)` |
| `u_c(t) f(t - c)` | `e^(-cs) F(s)` |
| `u_c(t) g(t)` | `e^(-cs) L{g(t + c)}` |
| `e^(ct) f(t)` | `F(s - c)` |
| `f(ct)` | `(1/c) F(s/c)` |
| `t^n f(t)` | `(-1)^n F⁽ⁿ⁾(s)` |
| `(1/t) f(t)` | `∫ from s to ∞ of F(u) du` |
| `∫ from 0 to t of f(v) dv` | `F(s)/s` |
| `∫ from 0 to t of f(t - τ) g(τ) dτ` | `F(s) G(s)` |
| `f(t + T) = f(t)` (periodic) | `(∫ from 0 to T of e^(-st) f(t) dt) / (1 - e^(-sT))` |
| `f'(t)` | `sF(s) - f(0)` |
| `f''(t)` | `s²F(s) - s f(0) - f'(0)` |
| `f⁽ⁿ⁾(t)` | `sⁿF(s) - s^(n-1) f(0) - s^(n-2) f'(0) - ... - s f^(n-2)(0) - f^(n-1)(0)` |

### Section: The rest of the table
| `f(t)` | `F(s)` |
|---|---|
| `t^p`, p > -1 | `Γ(p + 1)/s^(p+1)` |
| `√t` | `√π / (2 s^(3/2))` |
| `t^(n - 1/2)`, n = 1, 2, 3, ... | `1·3·5···(2n - 1) √π / (2^n s^(n + 1/2))` |
| `t sin(at)` | `2as/(s² + a²)²` |
| `t cos(at)` | `(s² - a²)/(s² + a²)²` |
| `sin(at) - at cos(at)` | `2a³/(s² + a²)²` |
| `sin(at) + at cos(at)` | `2as²/(s² + a²)²` |
| `cos(at) - at sin(at)` | `s(s² - a²)/(s² + a²)²` |
| `cos(at) + at sin(at)` | `s(s² + 3a²)/(s² + a²)²` |
| `sin(at + b)` | `(s sin(b) + a cos(b))/(s² + a²)` |
| `cos(at + b)` | `(s cos(b) - a sin(b))/(s² + a²)` |
| `e^(at) sinh(bt)` | `b/((s - a)² - b²)` |
| `e^(at) cosh(bt)` | `(s - a)/((s - a)² - b²)` |

### Visual (optional)
Show the three tables with a search box or collapsible third table. Highlight the matching pair `sin(at)` and `cos(at)` to show the numerator difference.

### Key terms
| Term | Meaning |
|------|---------|
| Transform pair | An `f(t)` and its matching `F(s)` |
| Heaviside function | The unit step, here delayed by `c` |
| Dirac delta function | The impulse, here delayed by `c` |

### Flash quiz

1. What is the Laplace transform of `e^(at)`?
   - A) `1/(s + a)`
   - B) `1/(s - a)`
   - C) `a/s`
   - D) `s/(s - a)`
   - answer: B
   - why: The table gives `1/(s - a)`. Watch the minus sign.

2. Which function has the transform `s/(s² + a²)`?
   - A) `sin(at)`
   - B) `sinh(at)`
   - C) `cos(at)`
   - D) `cosh(at)`
   - answer: C
   - why: Cosine has `s` on top. Sine has `a` on top.

3. What is `L{f'(t)}`?
   - A) `sF(s) - f(0)`
   - B) `F(s)/s`
   - C) `sF(s) + f(0)`
   - D) `F(s - 1)`
   - answer: A
   - why: A derivative becomes multiplication by `s`, minus the starting value.

4. What happens to `F(s)` when you multiply `f(t)` by `e^(ct)`?
   - A) It is divided by `s`
   - B) It is multiplied by `e^(-cs)`
   - C) It stays the same
   - D) It shifts to `F(s - c)`
   - answer: D
   - why: The table gives `L{e^(ct) f(t)} = F(s - c)`.

---

## L18 · Impulse, Step and Ramp

- type: LESSON
- slug: 18-impulse-step-and-ramp
- minutes: 6
- xp: 15
- source pages: 24
- goal: After this page you can sketch the impulse, unit step and ramp and give their Laplace transforms.

### Intro
Three simple signals are used as basic inputs. Learn their shapes and their transforms.

### Section: Impulse
The **impulse** `δ(t)` is drawn as an arrow at `t = 0`.

```text
δ(t) = 0 ; t ≠ 0
L[δ(t)] = 1
```

### Section: Unit step
The **unit step** `u(t)` jumps from 0 to 1 at `t = 0`.

```text
u(t) = 1 ; t ≥ 0
     = 0 ; t < 0
L[u(t)] = 1/s
```

### Section: Ramp
The **ramp** `r(t) = t u(t)` starts at zero and rises in a straight line.

```text
r(t) = t u(t) ; t ≥ 0
     = 0      ; t < 0
L[t^n u(t)] = n!/s^(n+1)
```
The ramp is the case `n = 1`, so `L[r(t)] = 1/s²`. (added example)

### Visual (optional)
Three small graphs side by side: an arrow at zero (impulse), a flat line at height 1 after zero (step), a rising straight line after zero (ramp).

### Key terms
| Term | Meaning |
|------|---------|
| Impulse `δ(t)` | A signal that is zero everywhere except at `t = 0` |
| Unit step `u(t)` | 0 before time zero, 1 from time zero |
| Ramp `r(t)` | `t` from time zero, 0 before it |

### Flash quiz

1. What is the Laplace transform of the impulse `δ(t)`?
   - A) `0`
   - B) `1/s`
   - C) `1`
   - D) `1/s²`
   - answer: C
   - why: The slide gives `L[δ(t)] = 1`.

2. What is `u(t)` when `t < 0`?
   - A) `0`
   - B) `1`
   - C) `t`
   - D) `-1`
   - answer: A
   - why: The unit step is zero before time zero.

3. Which formula is the ramp?
   - A) `r(t) = u(t)`
   - B) `r(t) = t u(t)`
   - C) `r(t) = 1/t`
   - D) `r(t) = δ(t)`
   - answer: B
   - why: Multiplying the step by `t` gives a line that rises from zero.

4. What is the Laplace transform of the unit step?
   - A) `1`
   - B) `s`
   - C) `1/s²`
   - D) `1/s`
   - answer: D
   - why: The slide gives `L[u(t)] = 1/s`.

---

## L19 · Transform These Signals

- type: LAB
- slug: 19-transform-these-signals
- minutes: 10
- xp: 30
- source pages: 23–25
- practises: L16, L17, L18
- goal: Use the table to transform eight signals and invert three results.

### Brief
Find each transform by matching a row of the table. You do not need to solve any integral. This is the last practice of the chapter.

### Starter
```text
Transform to F(s):
  1) u(t)
  2) t u(t)
  3) e^(3t)
  4) sin(2t)
  5) t^3
  6) e^(2t) cos(3t)
  7) δ(t - 2)
  8) u(t - 4)

Invert to f(t):
  9)  s/(s² + 25)
  10) 4/(s² + 16)
  11) 1/(s + 5)
```
These exercises are added examples that use the table from the slides.

### Tasks
1. For each of 1) to 8), write the table pair you use and the values of `a`, `b`, `c` or `n`.
2. Write each `F(s)`.
3. For 9) to 11), find the pair whose `F(s)` has the same shape, then write `f(t)`.

### Expected result
Eight functions of `s` and three functions of `t`.

### Hints
1. `n!` means `n × (n-1) × ... × 1`, so `3! = 6`.
2. In 11), write `s + 5` as `s - (-5)` to find `a`.

### Solution
```text
1) 1/s
2) 1/s²                    (t^n with n = 1)
3) 1/(s - 3)               (a = 3)
4) 2/(s² + 4)              (a = 2)
5) 6/s^4                   (n = 3, 3! = 6)
6) (s - 2)/((s - 2)² + 9)  (a = 2, b = 3)
7) e^(-2s)                 (c = 2)
8) e^(-4s)/s               (c = 4)
9)  cos(5t)                (a = 5)
10) sin(4t)                (a = 4)
11) e^(-5t)                (a = -5)
```
Match the shape first, then read off the constants. An `s` on top points to cosine, and a constant on top points to sine.
