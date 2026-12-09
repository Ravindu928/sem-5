---
module: Softwear Construction
module_slug: softwear-construction
lesson: Chapter01
lesson_slug: chapter01
lesson_title: Introduction of Features of a Selected Language
chapter_number: 1
source: class material/Softwear Construction/Chapter01_Introduction of features of a selected language.pdf
source_pages: 120
sub_lesson_count: 38
created: 2026-12-09
---

# Ch1 · Introduction of Features of a Selected Language

## Overview
This chapter introduces the Java language for EC5080 Software Construction. It starts with the building blocks (statements, classes, types, operators, input and output), then control flow, methods, arrays and classes. It ends with advanced features: static and dynamic typing, and how Java manages memory. After it, you can read and write small Java programs, build a simple class, and explain how Java creates and frees objects.

Note: the PDF is a lecture slide deck (adapted from slides by Dr. (Mrs.) J. Jananie, University of Jaffna). It has 120 slides, so this planner has more sub-lessons than the usual 8 to 16. Each page still teaches one idea.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | What Is Java                   | LESSON | 4   | 10 | 2            | 01-what-is-java |
| L2  | Statements and Identifiers     | LESSON | 6   | 15 | 3–4, 10      | 02-statements-and-identifiers |
| L3  | Classes and Packages           | LESSON | 7   | 15 | 5–7, 9       | 03-classes-and-packages |
| L4  | Blocks and Comments            | LESSON | 5   | 12 | 8, 11        | 04-blocks-and-comments |
| L5  | Data Types and Constants       | LESSON | 6   | 15 | 12–14, 18    | 05-data-types-and-constants |
| L6  | Operators and Precedence       | LESSON | 7   | 15 | 15–17, 41    | 06-operators-and-precedence |
| L7  | Evaluate Expressions           | LAB    | 6   | 20 | 15–17, 41    | 07-evaluate-expressions |
| L8  | Casting                        | LESSON | 5   | 12 | 19–20        | 08-casting |
| L9  | Print to the Console           | LESSON | 6   | 15 | 24–27        | 09-print-to-the-console |
| L10 | Read from the Keyboard         | LESSON | 6   | 15 | 28–31        | 10-read-from-the-keyboard |
| L11 | Circle Calculator              | LAB    | 8   | 25 | 19–31        | 11-circle-calculator |
| L12 | Logic and Decisions            | LESSON | 8   | 18 | 32–34, 102–103 | 12-logic-and-decisions |
| L13 | Strings Are Objects            | LESSON | 7   | 15 | 21–23, 35–36 | 13-strings-are-objects |
| L14 | Switch and Break               | LESSON | 6   | 15 | 37–39        | 14-switch-and-break |
| L15 | Loops                          | LESSON | 7   | 15 | 42–45, 104   | 15-loops |
| L16 | Break and Continue             | LESSON | 5   | 12 | 46–47        | 16-break-and-continue |
| L17 | Trace the Control Flow         | LAB    | 9   | 25 | 32–47        | 17-trace-the-control-flow |
| L18 | Define and Call Methods        | LESSON | 7   | 15 | 49–53        | 18-define-and-call-methods |
| L19 | Static Methods in Other Classes| LESSON | 5   | 12 | 54–55        | 19-static-methods-in-other-classes |
| L20 | Overloading Methods            | LESSON | 5   | 12 | 56–57        | 20-overloading-methods |
| L21 | Write Your Own Methods         | LAB    | 8   | 25 | 49–57        | 21-write-your-own-methods |
| L22 | Array Basics                   | LESSON | 7   | 15 | 58–63        | 22-array-basics |
| L23 | Enhanced For and Copies        | LESSON | 5   | 12 | 64–65        | 23-enhanced-for-and-copies |
| L24 | Arrays and Methods             | LESSON | 6   | 15 | 66–68        | 24-arrays-and-methods |
| L25 | Work with Arrays               | LAB    | 8   | 25 | 58–68        | 25-work-with-arrays |
| L26 | Classes as Models              | LESSON | 7   | 15 | 69–74        | 26-classes-as-models |
| L27 | Class Header and Body          | LESSON | 6   | 15 | 75–77        | 27-class-header-and-body |
| L28 | Access Modifiers               | LESSON | 5   | 12 | 78–79        | 28-access-modifiers |
| L29 | Fields and Constructors        | LESSON | 7   | 15 | 80–83, 87    | 29-fields-and-constructors |
| L30 | Example Class ABoat            | LESSON | 7   | 15 | 85–88        | 30-example-class-aboat |
| L31 | Build a Class                  | LAB    | 10  | 30 | 75–88        | 31-build-a-class |
| L32 | Passing References             | LESSON | 6   | 15 | 89–91        | 32-passing-references |
| L33 | Scope and this                 | LESSON | 7   | 15 | 84, 92–93, 105 | 33-scope-and-this |
| L34 | Static and Dynamic Typing      | LESSON | 8   | 18 | 95–101       | 34-static-and-dynamic-typing |
| L35 | Memory Modes                   | LESSON | 7   | 15 | 106–110      | 35-memory-modes |
| L36 | Heap and Garbage Collection    | LESSON | 8   | 18 | 111–116      | 36-heap-and-garbage-collection |
| L37 | Clean Up Resources             | LESSON | 6   | 15 | 117–120      | 37-clean-up-resources |
| L38 | Trace the Memory               | LAB    | 7   | 25 | 106–120      | 38-trace-the-memory |

---

## L1 · What Is Java

- type: LESSON
- slug: 01-what-is-java
- minutes: 4
- xp: 10
- source pages: 2
- goal: After this page you can say what Java is and name its four parts.

### Intro
This course uses Java as its selected language. Before you write code, you need to know what the word "Java" covers.

### Section: A cross-platform system
Java is a cross platform development system. That means you can use it across networks and the Internet. Many IDEs support it, such as NetBeans and Eclipse. An IDE is a program that helps you write and run code.

### Section: Everything is called Java
In Java, one word names many things:
- the **syntax specification**: the rules for how code is written
- the **Java API** (Applications Programming Interface): the ready-made classes you can use
- the **Java Development Kit (JDK)**: the tools to build programs
- the **Java Virtual Machine (JVM)**, also known as the **Java Runtime Environment (JRE)**: the part that runs programs

### Visual (optional)
token-breakdown: `Syntax` = rules of the language | `API` = ready-made classes | `JDK` = development tools | `JVM / JRE` = runs the program

### Key terms
| Term | Meaning |
|------|---------|
| IDE | A tool for writing and running code, such as NetBeans or Eclipse |
| Java API | Applications Programming Interface: the library of ready-made classes |
| JDK | Java Development Kit |
| JVM / JRE | Java Virtual Machine, also called the Java Runtime Environment |

### Flash quiz

1. What does "cross platform" mean for Java?
   - A) It only runs on one operating system
   - B) It can be used across networks and the Internet
   - C) It can only run inside an IDE
   - D) It has no syntax rules
   - answer: B
   - why: The slide describes Java as a cross platform development system that can be used across networks and the Internet.

2. Which part of Java runs your program?
   - A) The JDK
   - B) The Java API
   - C) The syntax specification
   - D) The JVM, also called the JRE
   - answer: D
   - why: The JVM, also known as the Java Runtime Environment, is the part that runs Java programs.

3. What does API stand for?
   - A) Applications Programming Interface
   - B) Automatic Program Installer
   - C) Applied Package Index
   - D) Advanced Programming Input
   - answer: A
   - why: The slide spells it out as Applications Programming Interface.

4. Which one is an IDE named in the slide?
   - A) JVM
   - B) Eclipse
   - C) JDK
   - D) JRE
   - answer: B
   - why: NetBeans and Eclipse are the IDE examples. JVM, JDK and JRE are parts of Java itself.

---

## L2 · Statements and Identifiers

- type: LESSON
- slug: 02-statements-and-identifiers
- minutes: 6
- xp: 15
- source pages: 3–4, 10
- goal: After this page you can write a statement, make a valid identifier, and name the reserved keywords.

### Intro
Every Java program is built from statements. Each statement uses names for things. This page covers both, and the words you cannot use as names.

### Section: Statement
A **statement** is a complete unit of execution. It is one complete programming instruction, placed in a class or in a method of a class. A statement ends with a semicolon `;`.

```java
// To print the text Hi, Mom! to the screen:
System.out.println("Hi, Mom!");

// To create a variable called a containing
// the result of 3 * 4 = 12:
int a = 3 * 4;
```

### Section: Identifier
An **identifier** is a local name for a thing.
- It may start with a letter, an underscore or a dollar sign.
- It may contain letters, underscores, dollar signs and digits.

Identifiers have a property called **scope**. Scope is a set of rules that govern where an identifier exists. You will study scope again later in this chapter.

### Section: Keywords
**Keywords** are reserved words. You cannot use them as identifiers. Examples you have seen so far: `package`, `public`, `class`, `static`, `void`.

Your editor (IDE) shows keywords in a different colour from other text. This is called **syntax highlighting**.

### Visual (optional)
table: columns RULE | EXAMPLE, rows: Starts with a letter | `total`; Starts with underscore | `_count`; Starts with dollar sign | `$price`; May contain digits after the first character | `item2`

### Key terms
| Term | Meaning |
|------|---------|
| Statement | A complete instruction that ends with `;` |
| Identifier | A local name for a thing |
| Scope | The rules that say where an identifier exists |
| Keyword | A reserved word that cannot be used as an identifier |
| Syntax highlighting | The IDE shows keywords in a different colour |

### Flash quiz

1. What does every Java statement end with?
   - A) A colon
   - B) A period
   - C) A semicolon
   - D) A closing brace only
   - answer: C
   - why: The slide says a statement ends with a semicolon (`;`).

2. Which is a valid identifier?
   - A) `$total`
   - B) `2total`
   - C) `class`
   - D) `my-name`
   - answer: A
   - why: An identifier may start with a letter, underscore or dollar sign. `2total` starts with a digit, `class` is a keyword and `-` is not allowed.

3. What is scope?
   - A) The data type of a variable
   - B) A set of rules that govern where an identifier exists
   - C) A kind of comment
   - D) The file name of a class
   - answer: B
   - why: The slide defines scope as the set of rules that govern where an identifier exists.

4. Why can you not name a variable `static`?
   - A) It is too short
   - B) It starts with a letter
   - C) It is a reserved keyword
   - D) It is a data type
   - answer: C
   - why: Keywords are reserved words that cannot be used as identifiers.

---

## L3 · Classes and Packages

- type: LESSON
- slug: 03-classes-and-packages
- minutes: 7
- xp: 15
- source pages: 5–7, 9
- goal: After this page you can read a minimal Java program and say what its package, class and main method do.

### Intro
Java code lives inside classes. Classes are grouped into packages. Where something sits in this structure matters, so Java names things by their location.

### Section: Package and relative location
A **package** groups related Java classes and interfaces. It is like organizing files into folders on a computer.

Java names a thing by a path. The path goes from left to right, from the largest entity to the smallest. The parts are separated by the **member access operator**, the dot `.`.

Syntax (`[]` means optional or repeat as needed):

```text
[package.]classname[.member]
```

Examples: `java.util.Scanner` (packages `java` and `util`, then class `Scanner`) and `Math.pow(double, double)` (class `Math`, member method `pow`).

### Section: Class
A **class** is the smallest unit that contains Java code. It can serve as a data type, a library or even a complete program. Every Java program begins with a class definition. The file that holds the class must be named `class-name.java`.

```java
// filename: WaterMain.java
public class WaterMain {
    public static void main(String args[]) {
        System.out.println("The first thing that runs");
    } //end of main method
} //end of class
```

### Section: Class in a package
To put a class in a package, start the file with `package package-name;`. The package name is the folder that holds the class file.

```java
// filename: CityStreet/WaterMain.java
package CityStreet;
public class WaterMain {
    public static void main(String args[]) {
        System.out.println("The first thing that runs");
    } //end of main method
} //end of class
```

The method `main` holds the code that runs at the start of a program. (The words `public static void` are explained later in this chapter.)

### Visual (optional)
token-breakdown: `package example;` = folder that contains the class file | `public class Example` = class identifier | `main` = code that runs at the start | `Example.java` = file that holds the class

### Key terms
| Term | Meaning |
|------|---------|
| Package | A group of related classes and interfaces, like a folder |
| Member access operator | The dot `.` that separates parts of a path |
| Class | The smallest unit that contains Java code |
| `main` | The method whose code runs when the program starts |

### Flash quiz

1. A class is named `WaterMain`. What must its file be called?
   - A) `water.java`
   - B) `WaterMain.java`
   - C) `Main.java`
   - D) `WaterMain.class.java`
   - answer: B
   - why: The file that contains a class definition must be named `class-name.java`.

2. In `java.util.Scanner`, what is `Scanner`?
   - A) A package
   - B) A method
   - C) A class
   - D) A keyword
   - answer: C
   - why: `java` and `util` are packages. `Scanner` is the class.

3. What does the line `package example;` tell you?
   - A) The folder that contains the class file
   - B) The name of the main method
   - C) The data type of the class
   - D) A comment for the compiler
   - answer: A
   - why: In the slide, `package example;` points to the folder that contains the class file.

4. Where does the code of a program start running?
   - A) At the first line of the file
   - B) In the method `main`
   - C) In the package statement
   - D) In the last method
   - answer: B
   - why: Method `main` contains the code executed at the start of a program.

---

## L4 · Blocks and Comments

- type: LESSON
- slug: 04-blocks-and-comments
- minutes: 5
- xp: 12
- source pages: 8, 11
- goal: After this page you can group code in a block and write the three kinds of comments.

### Intro
Braces group code. Comments explain it. Both are everywhere in Java.

### Section: Block of code
A **block of code** is a container for code. It starts with an open brace `{` and ends with a closing brace `}`. It is also called a **compound statement**.

A block is the basic unit of scope of identifiers. Scope is where an identifier exists.

A block serves the same purpose as indentation in Python. In Java, indentation is only "pretty-printing". Indents have no effect on the logic of a Java program.

### Section: Comments
The compiler ignores comments. Java has three kinds:
- Anything to the right of `//` on a line is a comment.
- Anything between `/*` and `*/` is a comment, even over many lines.
- Anything between `/**` and `*/` is also ignored by the compiler, even over many lines. But the Java documentation utility uses it.

```java
public class Main {
    /** This method will be run first */
    public static void main(String args[]) {
        /* ... more code goes here */
    } //end of main method
} //end of class
```

### Visual (optional)
table: columns START | END | NOTE, rows: `//` | end of line | one line; `/*` | `*/` | many lines; `/**` | `*/` | many lines, used by the documentation utility

### Key terms
| Term | Meaning |
|------|---------|
| Block | Code between `{` and `}`; the basic unit of scope |
| Compound statement | Another name for a block |
| Comment | Text the compiler ignores |
| Documentation comment | A `/** ... */` comment used by the Java documentation utility |

### Flash quiz

1. What marks the start and end of a block in Java?
   - A) Indentation
   - B) Parentheses `( )`
   - C) Braces `{ }`
   - D) Square brackets `[ ]`
   - answer: C
   - why: A block starts with `{` and ends with `}`. Indentation is only pretty-printing in Java.

2. Does indentation change how a Java program works?
   - A) Yes, like in Python
   - B) Yes, but only inside methods
   - C) Only inside classes
   - D) No, it has no effect on the logic
   - answer: D
   - why: The slide says indents have no effect on Java programming logic.

3. Which comment is also used by the Java documentation utility?
   - A) `// text`
   - B) `/* text */`
   - C) `/** text */`
   - D) `# text`
   - answer: C
   - why: Comments between `/**` and `*/` are used by the documentation utility.

4. What does the compiler do with a `//` comment?
   - A) Ignores it
   - B) Runs it
   - C) Prints it
   - D) Reports an error
   - answer: A
   - why: Anything to the right of `//` on a line is ignored by the compiler.

---

## L5 · Data Types and Constants

- type: LESSON
- slug: 05-data-types-and-constants
- minutes: 6
- xp: 15
- source pages: 12–14, 18
- goal: After this page you can pick a primitive type for a value, write a string literal, and declare a named constant.

### Intro
Every variable in Java has a data type. This page covers the built-in types, text values, and values that never change.

### Section: Data types
A **data type** is a set of rules that say which values are possible and which operations you can do on them. In math you know integer, real, Boolean and imaginary.

Java has built-in (**primitive**) data types:

```text
boolean   /* true or false */
char      /* single characters */
int       /* integers */
float     /* real numbers */
double    /* real numbers, high precision */
```

All Java variables have a data type.

### Section: String literal
A **string literal** is a set of characters inside double quotes, such as `"The Year is 2015!"`.

The concatenation operator `+` joins strings. It also converts other types into strings.

```java
// String literal with expression concatenated at the end
"five times three is " + (5 * 3)

// String literal simplified with the expression's result
"five times three is 15"
```

### Section: Literal and named constants
A **literal constant** is a literal value in an expression, for example `3`.

A **named constant** is an identifier that stands for a permanent literal value. Declare it with `final`:

```java
final int YEAR = 1984;
final float PI = 3.14f;
```

(The PDF writes `final float PI = 3.14;`. A plain `3.14` is a `double` in Java, so the `f` suffix is added here. This is a fix of a likely slip.)

### Visual (optional)
table: columns TYPE | HOLDS, rows: boolean | true or false; char | single characters; int | integers; float | real numbers; double | real numbers, high precision

### Key terms
| Term | Meaning |
|------|---------|
| Data type | Rules for the possible values and operations |
| Primitive type | A built-in type: `boolean`, `char`, `int`, `float`, `double` |
| String literal | Characters in double quotes |
| Concatenation | Joining strings with `+` |
| Named constant | An identifier for a permanent value, declared with `final` |

### Flash quiz

1. Which type holds `true` or `false`?
   - A) `char`
   - B) `int`
   - C) `boolean`
   - D) `double`
   - answer: C
   - why: `boolean` is the primitive type for true or false.

2. What does `"five times three is " + (5 * 3)` give?
   - A) `"five times three is 5 * 3"`
   - B) `"five times three is 15"`
   - C) An error
   - D) `15`
   - answer: B
   - why: The `+` operator joins the string with the result of the expression, so you get `"five times three is 15"`.

3. Which keyword makes a named constant?
   - A) `const`
   - B) `static`
   - C) `final`
   - D) `fixed`
   - answer: C
   - why: The slide declares a named constant with `final type identifier = value;`.

4. Which type is for real numbers with high precision?
   - A) `float`
   - B) `double`
   - C) `int`
   - D) `char`
   - answer: B
   - why: The slide describes `double` as real numbers, high precision. `float` is plain real numbers.

---

## L6 · Operators and Precedence

- type: LESSON
- slug: 06-operators-and-precedence
- minutes: 7
- xp: 15
- source pages: 15–17, 41
- goal: After this page you can evaluate arithmetic expressions, use shortcut assignment, and use `++` and `--`.

### Intro
Expressions combine values and operators. Java follows a fixed order when it evaluates them.

### Section: Arithmetic operators
- `()` parentheses
- `* / %` multiplication, division, remainder
- `+ -` addition, subtraction

```java
2 + 3 * 4     // results in 14
(2 + 3) * 4   // results in 20
7 / 2         // results in 3 (integer division)
7 % 2         // results in 1
7.0 / 2       // results in 3.5
7 / 2.0       // results in 3.5
```

If both sides are integers, `/` does integer division. If one side is a real number, the result is a real number.

### Section: Augmented assignment
These operators change a variable using its own value.

| Operator | Example | Equivalent to |
|----------|---------|---------------|
| `+=` | `a += 3;` | `a = a + 3;` |
| `-=` | `a -= 3;` | `a = a - 3;` |
| `*=` | `a *= 3;` | `a = a * 3;` |
| `/=` | `a /= 3;` | `a = a / 3;` |
| `%=` | `a %= 3;` | `a = a % 3;` |

### Section: Increment and decrement
The unary operators `++` and `--` add one to, or subtract one from, the operand. You can use them as a statement or inside an expression.
- `variable++` : the value changes after the variable is evaluated in the expression.
- `++variable` : the value changes before the variable is evaluated in the expression.
- `variable--` and `--variable` work the same way for subtraction.

### Section: Operator precedence
Java evaluates operators in this order, first to last:

```text
first:  (expression)            parentheses grouping
        var++, var--            postfix increment, decrement
        +, - (unary); ++var, --var   prefix increment, decrement
        (type)                  type casting
        ! (boolean)             logical negation
        *, /, %                 multiplication, division, remainder
        +, -                    addition, subtraction
        <, <=, >, >=            comparison inequality
        ==, !=                  comparison equality
        ^                       exclusive OR (one or the other, not both)
        &&                      logical AND
        ||                      logical OR
last:   =, +=, -=, *=, /=, %=   assignment and variants
```

### Visual (optional)
steps: parentheses → postfix/prefix `++ --` → cast and `!` → `* / %` → `+ -` → comparisons → `== !=` → `^` → `&&` → `||` → assignment

### Key terms
| Term | Meaning |
|------|---------|
| Integer division | `/` on two integers; the fractional part is dropped |
| `%` | Remainder operator |
| Augmented assignment | A shortcut such as `a += 3;` |
| Postfix `++` | Value changes after it is used in the expression |
| Prefix `++` | Value changes before it is used in the expression |
| Precedence | The order in which operators are evaluated |

### Flash quiz

1. What is `7 / 2` in Java when both numbers are integers?
   - A) 3.5
   - B) 4
   - C) 3
   - D) 1
   - answer: C
   - why: Integer division drops the fraction, so the result is 3.

2. What is `7 % 2`?
   - A) 1
   - B) 3
   - C) 3.5
   - D) 0
   - answer: A
   - why: `%` gives the remainder. 7 divided by 2 leaves 1.

3. `a += 3;` is the same as which statement?
   - A) `a = 3;`
   - B) `a = a + 3;`
   - C) `a = a - 3;`
   - D) `a = a * 3;`
   - answer: B
   - why: The table shows `+=` is equivalent to `a = a + 3;`.

4. What does `2 + 3 * 4` evaluate to?
   - A) 20
   - B) 24
   - C) 9
   - D) 14
   - answer: D
   - why: `*` has higher precedence than `+`, so 3 * 4 = 12 first, then 2 + 12 = 14.

---

## L7 · Evaluate Expressions

- type: LAB
- slug: 07-evaluate-expressions
- minutes: 6
- xp: 20
- source pages: 15–17, 41
- practises: L6
- goal: Work out the value of Java expressions by hand using precedence.

### Brief
Evaluate each expression by hand, as Java would. Use the precedence rules. This builds the habit of reading expressions in the right order. (The expressions are added examples.)

### Starter
```java
int a = 10;
int b = 4;
int c = a / b;
int d = a % b;
double e = a / 4.0;
a += 5;
b++;
int f = 2 + 3 * b;
```

### Tasks
1. Find the value of `c` and `d`.
2. Find the value of `e`.
3. After all lines have run, find `a` and `b`.
4. Find `f`. Remember that `b++` has already run.

### Expected result
Six values worked out by hand: `c`, `d`, `e`, `a`, `b` and `f`.

### Hints
1. `a` and `b` are `int`, so `a / b` is integer division.
2. `a / 4.0` has a real number on one side.
3. `f` uses the new value of `b`.

### Solution
```text
c = 10 / 4   -> 2        (integer division)
d = 10 % 4   -> 2        (remainder)
e = 10 / 4.0 -> 2.5
a += 5       -> a = 15
b++          -> b = 5
f = 2 + 3 * 5 = 2 + 15 = 17
```
`c` drops the fraction. `d` is the remainder. `e` is a real number because `4.0` is a `double`. `a` and `b` change in place, and `f` uses `b = 5`.

---

## L8 · Casting

- type: LESSON
- slug: 08-casting
- minutes: 5
- xp: 12
- source pages: 19–20
- goal: After this page you can tell implicit and explicit casting apart and write an explicit cast.

### Intro
Sometimes you need a value of one type to behave as another type. Java calls this casting.

### Section: What casting is
**Casting** is the temporary conversion of a value from one type to another type.

### Section: Implicit casting
**Implicit casting** is automatic. Java converts a simple primitive type to a more complex primitive type on its own. For example, an integer value can become a floating point value by assignment.

```java
int a = 3;       // a contains 3
double d = a;    // d contains 3.0
```

(The PDF omits the final semicolon on the second line. It is added here.)

### Section: Explicit casting
**Explicit casting** is a conversion you ask for. Syntax:

```text
(new-type) value
(new-type) (expression)
```

```java
(double) 1/2    // 1 is cast to 1.0; the expression results in a value of .5
(int) 1.234     // results in a value of 1
```

Casting `1.234` to `int` drops the fraction.

### Visual (optional)
steps: `int a = 3` → implicit → `double d = 3.0`; and `1.234` → explicit `(int)` → `1`

### Key terms
| Term | Meaning |
|------|---------|
| Casting | Temporary conversion of a value to another type |
| Implicit casting | Automatic conversion, such as `int` to `double` |
| Explicit casting | A conversion you write as `(new-type) value` |

### Flash quiz

1. Which line uses implicit casting?
   - A) `double d = a;` where `a` is an `int`
   - B) `int x = (int) 1.234;`
   - C) `(double) 1/2`
   - D) `final int YEAR = 1984;`
   - answer: A
   - why: Java converts the `int` to a `double` automatically on assignment.

2. What is `(int) 1.234`?
   - A) 1.2
   - B) 2
   - C) 1
   - D) An error
   - answer: C
   - why: The slide says `(int) 1.234` results in a value of 1.

3. What is the syntax of an explicit cast?
   - A) `value -> new-type`
   - B) `(new-type) value`
   - C) `new-type(value)`
   - D) `cast new-type value`
   - answer: B
   - why: The slide gives `(new-type) value` and `(new-type) (expression)`.

4. In `(double) 1/2`, what is the result?
   - A) 0
   - B) 1
   - C) 2
   - D) 0.5
   - answer: D
   - why: The `1` is cast to `1.0`, so the division gives `.5`.

---

## L9 · Print to the Console

- type: LESSON
- slug: 09-print-to-the-console
- minutes: 6
- xp: 15
- source pages: 24–27
- goal: After this page you can print text with `print`, `println` and `printf`.

### Intro
A program needs to show results. In Java you write to the console with the class `System`.

### Section: print and println
The class `System` has a member `out`. It is a reference to an object that writes to the console. To reach it, type `System.out`. The object `out` has its own members:
- `print(parameter-expression)` prints the result of the expression.
- `println(parameter-expression)` prints the result and then changes lines.

You call them as `System.out.print()` and `System.out.println()`.

(The slide says `out` is a `PrintWriter`. Another slide in the chapter says `System.out` is an instance of class `PrintStream`. In Java it is a `PrintStream`, so this page uses that name.)

### Section: Formatted output with printf
Syntax of the call:

```text
System.out.printf(format-string [, item] );
```

The format string contains **format specifiers**. Each specifier points to one item.

| Format specifier | References an item of |
|------------------|-----------------------|
| `%d` | Decimal/integer |
| `%f` | Floating-point |
| `%s` | String |

(added example)
```java
System.out.printf("%s is %d years old%n", "Nimal", 20);
```

### Section: A full example
The file `Circle.java` builds a message with `+`:

```java
package circle;
public class Circle {
    public static void main(String[] args) {
        double radius = 1.2;
        double diameter = radius * 2;
        double circumference = Math.PI * diameter;
        System.out.println(
            "A circle with a radius of " + radius +
            " has a diameter of " + diameter +
            ", a circumference of "
            + circumference + " and an area of " +
            (Math.PI * Math.pow(radius, 2)));
    }
}
```

It outputs: `A circle with a radius of 1.2 has a diameter of 2.4, a circumference of 7.5398223686155035 and an area of 4.523893421169302`

### Visual (optional)
table: columns CALL | WHAT IT DOES, rows: `print(x)` | prints x; `println(x)` | prints x and starts a new line; `printf(fmt, items)` | prints using format specifiers

### Key terms
| Term | Meaning |
|------|---------|
| `System.out` | The object that writes to the console |
| `println` | Prints and then changes lines |
| `printf` | Prints using a format string |
| Format specifier | `%d`, `%f` or `%s`, which marks where an item goes |

### Flash quiz

1. What is the difference between `print` and `println`?
   - A) `println` changes lines after printing
   - B) `print` changes lines after printing
   - C) `println` prints only numbers
   - D) There is no difference
   - answer: A
   - why: `println` prints the result and changes lines. `print` does not.

2. Which format specifier is for an integer?
   - A) `%s`
   - B) `%f`
   - C) `%c`
   - D) `%d`
   - answer: D
   - why: The table gives `%d` for decimal/integer, `%f` for floating-point and `%s` for string.

3. How do you reach the console output object?
   - A) `Console.out`
   - B) `System.out`
   - C) `Print.system`
   - D) `Math.out`
   - answer: B
   - why: The member `out` of class `System` is accessed with `System.out`.

4. In the Circle example, what does `Math.PI * Math.pow(radius, 2)` compute?
   - A) The diameter
   - B) The circumference
   - C) The area
   - D) The radius
   - answer: C
   - why: Pi times radius squared is the area of a circle. The program prints it as "an area of".

---

## L10 · Read from the Keyboard

- type: LESSON
- slug: 10-read-from-the-keyboard
- minutes: 6
- xp: 15
- source pages: 28–31
- goal: After this page you can read a name, an integer and a real number with `Scanner`.

### Intro
Programs also need input. `System.in` gives you the keyboard, but only in a raw form. `Scanner` makes it easy.

### Section: System.in is not enough
`System.in` references an `InputStream` object that connects to the standard input stream. It accepts characters from the keyboard, but only as byte values. That is hard to use directly.

### Section: Scanner
Use the class `java.util.Scanner` as a data type. Make a reference variable and an object connected to the keyboard by passing `System.in`:

```java
java.util.Scanner input
    = new java.util.Scanner(System.in);
```

Then call the members of `Scanner`:

```java
double radius;
int year;
System.out.print("Enter radius: ");
radius = input.nextDouble();
System.out.print("Enter year: ");
year = input.nextInt();
```

### Section: The import statement
An **import** statement brings the name of a class (or classes) into a program for direct use. It is just a typing shortcut. In the syntax, `|` means one or the other:

```text
import pkg1[.pkg2].(class | *);
```

```java
import java.text.*;
import java.util.Scanner;
```

### Section: A full program
```java
import java.util.Scanner;

public class StudentInput {

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = input.nextLine();

        System.out.print("Enter your age: ");
        int age = input.nextInt();

        System.out.print("Enter your GPA: ");
        double gpa = input.nextDouble();

        System.out.println("\nStudent Details");
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("GPA: " + gpa);

        input.close();
    }
}
```

### Visual (optional)
steps: keyboard → `System.in` (bytes) → `Scanner` → `nextLine()` / `nextInt()` / `nextDouble()` → your variables

### Key terms
| Term | Meaning |
|------|---------|
| `System.in` | The standard input stream; gives keyboard input as bytes |
| `Scanner` | A class in `java.util` that reads typed values |
| `nextInt()`, `nextDouble()`, `nextLine()` | `Scanner` methods that read an int, a double and a line |
| `import` | A typing shortcut that brings class names into a program |

### Flash quiz

1. Why do we use `Scanner` instead of `System.in` alone?
   - A) `System.in` only works on Windows
   - B) `System.in` gives only byte values
   - C) `System.in` cannot read the keyboard
   - D) `Scanner` is a keyword
   - answer: B
   - why: `System.in` accepts keyboard characters only as byte values. `Scanner` reads whole values.

2. What do you pass to `new Scanner(...)` to read the keyboard?
   - A) `System.out`
   - B) `System.err`
   - C) `System.in`
   - D) `Keyboard`
   - answer: C
   - why: The slide connects a `Scanner` to the keyboard by passing it `System.in`.

3. Which method reads an `int`?
   - A) `nextInt()`
   - B) `readInt()`
   - C) `getInt()`
   - D) `nextNumber()`
   - answer: A
   - why: The slides use `input.nextInt()` to read an integer.

4. What does `import java.util.Scanner;` do?
   - A) It runs the scanner
   - B) It lets you use `Scanner` without typing the full path
   - C) It deletes the class
   - D) It creates a package
   - answer: B
   - why: An import is just a typing shortcut that brings the class name into the program.

---

## L11 · Circle Calculator

- type: LAB
- slug: 11-circle-calculator
- minutes: 8
- xp: 25
- source pages: 19–31
- practises: L8, L9, L10
- goal: Write a program that reads a radius and prints the circle values.

### Brief
Combine input, expressions and output. Read a radius from the keyboard, then print the diameter, circumference and area. (The task is an added example based on the `Circle.java` program.)

### Starter
```java
import java.util.Scanner;

public class CircleCalc {
    public static void main(String[] args) {
        // 1. create a Scanner
        // 2. read the radius
        // 3. calculate and print
    }
}
```

### Tasks
1. Create a `Scanner` connected to `System.in`.
2. Print a prompt with `print` and read a `double` radius with `nextDouble()`.
3. Calculate the diameter, the circumference (`Math.PI * diameter`) and the area (`Math.PI * Math.pow(radius, 2)`).
4. Print the three values with `printf`, using `%.2f`.

### Expected result
For input `1.2`, the program prints a diameter of 2.40, a circumference of 7.54 and an area of 4.52.

### Hints
1. The import line is `import java.util.Scanner;`.
2. `%.2f` prints a real number with two digits after the point.
3. Use `%n` at the end of the format string to change lines.

### Solution
```java
import java.util.Scanner;

public class CircleCalc {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        System.out.print("Enter radius: ");
        double radius = input.nextDouble();

        double diameter = radius * 2;
        double circumference = Math.PI * diameter;
        double area = Math.PI * Math.pow(radius, 2);

        System.out.printf("Diameter: %.2f%n", diameter);
        System.out.printf("Circumference: %.2f%n", circumference);
        System.out.printf("Area: %.2f%n", area);
        input.close();
    }
}
```
The `Scanner` reads the radius. The three formulas match the `Circle.java` example. `printf` with `%.2f` rounds each value to two decimals. (The `%.2f` and `%n` forms are added; the slide shows `%6.2f` in another example.)

---

## L12 · Logic and Decisions

- type: LESSON
- slug: 12-logic-and-decisions
- minutes: 8
- xp: 18
- source pages: 32–34, 102–103
- goal: After this page you can combine conditions with logical operators and write `if`, `else if`, `else` and conditional expressions.

### Intro
A program must choose between actions. Java uses true or false conditions. You build conditions with logical operators.

### Section: Logical operators
| Operator | Name | Examples | Result |
|----------|------|----------|--------|
| `!` | Not | `!(3 > 4)` / `!(3 < 4)` | True / False |
| `&&` | And | `3 > 4 && 3 < 5` / `5 > 4 && 3 < 5` | False / True |
| `\|\|` | Or | `3 > 4 \|\| 3 < 5` / `5 < 4 \|\| 3 > 5` | True / False |
| `^` | Exclusive or | `3 > 4 ^ 3 < 5` / `5 > 4 ^ 3 < 5` | True / False |

### Section: Control constructs
The body of a method is a block with a sequence of statements: declarations, expression statements, return statements and block statements. All of them run once per call, in the order given.

Statements that support repetition and conditional execution are called control statements, also called control structures. (The slide text omits the word "control" in the first name.)

### Section: if, else if, else
There are three shapes:

```text
if ( Expression ) {                if ( Expression ) {               if ( Expression1 ) {
   Statement1                         Statement1a                       ...
   ...                             } else {                          } else if ( Expression2 ) {
}                                     Statement2a                       ...
                                   }                                 } else {
                                                                        ...
                                                                     }
```

Ifs can be nested:

```java
if (a > b) {
    if (b > c)
        b = a;
    else
        b = c;
} else if (b > c) {
    if (c > d) {
        d = c;
        e = 88;
    } else
        e = a;
} else
    e = 35;
```

### Section: Conditional expression
A **conditional expression** (also called a **ternary expression**) uses a boolean expression to choose which of two expressions gives the value.

```text
boolean-expression ? expression_1 : expression_2
```

```java
// simple if
if (a > b)
    e = d * 3;
else
    e = d * 4;

// the same, as a conditional expression
e = (a > b) ? d * 3 : d * 4;
```

### Visual (optional)
table: columns A | B | A && B | A \|\| B | A ^ B (use `true`/`false` rows for all four combinations) (added example)

### Key terms
| Term | Meaning |
|------|---------|
| `!` | Logical not |
| `&&` | Logical and; true only if both sides are true |
| `\|\|` | Logical or; true if at least one side is true |
| `^` | Exclusive or; true if exactly one side is true |
| Conditional (ternary) expression | `condition ? value1 : value2` |

### Flash quiz

1. What is `5 > 4 && 3 < 5`?
   - A) False
   - B) True
   - C) An error
   - D) 5
   - answer: B
   - why: Both `5 > 4` and `3 < 5` are true, so `&&` gives true.

2. What is `3 > 4 ^ 3 < 5`?
   - A) False
   - B) An error
   - C) True
   - D) 0
   - answer: C
   - why: `3 > 4` is false and `3 < 5` is true. Exclusive or is true when exactly one side is true.

3. What does `e = (a > b) ? d * 3 : d * 4;` do when `a > b` is true?
   - A) `e` gets `d * 4`
   - B) `e` gets `d * 3`
   - C) `e` gets `true`
   - D) Nothing happens
   - answer: B
   - why: When the boolean expression is true, the first expression after `?` gives the value.

4. In a conditional expression, what comes before the `?`
   - A) A statement
   - B) A comment
   - C) A boolean expression
   - D) A data type
   - answer: C
   - why: The syntax is `boolean-expression ? expression_1 : expression_2`.

---

## L13 · Strings Are Objects

- type: LESSON
- slug: 13-strings-are-objects
- minutes: 7
- xp: 15
- source pages: 21–23, 35–36
- goal: After this page you can explain why strings are compared with methods and not with `==`.

### Intro
`String` looks like a simple type, but it is a class. That changes how you compare strings.

### Section: Reference variable and object
A class can be used as a data type. A class used this way creates two variables that work together:
- A **reference variable** is a named variable that can hold the address of an object of the class type.
- An **object** is an unnamed variable of the class type. It has only an address.

This is an example of layers of abstraction. Some classes do not need `new`: the compiler calls `new` for you for `String`, `Integer` and `Double`.

### Section: Class String
`String` is a Java class with many methods. It is used very often as a data type.

```java
String s = "Once";          // initialize String variable
System.out.println(s);      // prints Once to the screen
System.out.println(s.length()); // prints the length: 4
```

### Section: Comparing strings
`String` is a class, not a primitive type. Objects cannot be compared with boolean operators. They would only compare the addresses of two objects. Objects are compared with method calls.

To compare two `String` objects, call these `String` methods: `compareTo`, `compareToIgnoreCase`, `equals` or `equalsIgnoreCase`.

```java
String a = "Java";
String b = "Java";
String c = new String("Java");

System.out.println(a == b);
System.out.println(a == c);

System.out.println(a.equals(c));
```

(added note) The three lines print `true`, `false` and `true`. `a == c` is false because `c` was made with `new`, so it is a different object at a different address. `equals` compares the text.

### Visual (optional)
caption: "`==` compares addresses. `equals` compares content." Diagram: reference `a` → object "Java"; reference `c` → another object "Java".

### Key terms
| Term | Meaning |
|------|---------|
| Reference variable | A named variable holding the address of an object |
| Object | An unnamed variable of a class type, known by its address |
| `equals` | `String` method that compares the text |
| `compareTo` | `String` method that compares two strings |

### Flash quiz

1. Why is `String` not a primitive type?
   - A) It is a class
   - B) It has no methods
   - C) It cannot hold text
   - D) It must end with a semicolon
   - answer: A
   - why: The slide says `String` is a class, not a primitive type.

2. What would `==` compare for two `String` objects?
   - A) Their length
   - B) Their text
   - C) Their addresses
   - D) Their data types
   - answer: C
   - why: Boolean operators would just compare the addresses of the two objects.

3. Which method compares two strings ignoring the case of letters?
   - A) `compareTo`
   - B) `equals`
   - C) `length`
   - D) `equalsIgnoreCase`
   - answer: D
   - why: `equalsIgnoreCase` is one of the listed `String` comparison methods and ignores case. `equals` does not.

4. What does `s.length()` print when `s` is `"Once"`?
   - A) 3
   - B) 4
   - C) 5
   - D) Once
   - answer: B
   - why: The slide shows the length of `"Once"` is 4.

---

## L14 · Switch and Break

- type: LESSON
- slug: 14-switch-and-break
- minutes: 6
- xp: 15
- source pages: 37–39
- goal: After this page you can write a `switch` with `case`, `break` and `default`.

### Intro
When one value can match many cases, `switch` is cleaner than a long chain of `if` statements.

### Section: break
The `break` statement makes execution pass out of the enclosing control statement. The program continues with the code after it. Syntax: `break;`

```java
for (int i = 1; i <= 10; i++) {
    if (i == 5) {
        break;
    }
    System.out.println(i);
}
```

(added note) This prints 1, 2, 3 and 4, then leaves the loop when `i` is 5.

### Section: switch syntax
`[]` means optional. It is not part of the syntax.

```text
switch (atomic-or-string-expression) {
   case constant_1:
        [ statement ]
        [ break; ]
   case constant_2:
        [ statement ]
        [ break; ]
   ...
   case constant_n:
        [ statement ]
        [ break; ]
   [ default:
        [ statement ] ]
}
```

### Section: switch example
```java
// a is type int
switch (a) {
case 3:
case 1:
        b = c;      // executes 1st when a is 1 or 3
        d = e;      // executes 2nd when a is 1 or 3
        break;      // ends execution of switch
case 17:
        b = e;      // executes 1st when a is 17
        d = c;      // executes 2nd when a is 17
        break;      // ends execution of switch
default:
        e = 97;     // executes when a is neither 3, 1, nor 17
}
```

`case 3:` has no statements, so it falls through to `case 1:`. That is how 1 and 3 share code.

### Visual (optional)
steps: value of `a` → matches a `case` → run statements → `break` leaves the switch; no match → `default`

### Key terms
| Term | Meaning |
|------|---------|
| `switch` | Chooses code by matching one value against cases |
| `case` | One constant to match |
| `break` | Leaves the enclosing control statement |
| `default` | Runs when no case matches |

### Flash quiz

1. What does `break;` do inside a `switch`?
   - A) Starts the next case
   - B) Ends the switch and continues after it
   - C) Restarts the switch
   - D) Deletes the variable
   - answer: B
   - why: `break` passes execution out of the enclosing control statement to the code that follows.

2. In the example, which values of `a` run `b = c;`?
   - A) Only 1
   - B) Only 3
   - C) 1 and 3
   - D) 17
   - answer: C
   - why: `case 3:` has no statements and falls through to `case 1:`, so both 1 and 3 run `b = c;`.

3. When does `default:` run?
   - A) Always first
   - B) When no case matches
   - C) Only after `break`
   - D) Never
   - answer: B
   - why: The slide says default executes when `a` is neither 3, 1, nor 17.

4. What kinds of expression can a `switch` use, according to the syntax slide?
   - A) Atomic or string expressions
   - B) Only boolean expressions
   - C) Only arrays
   - D) Any object
   - answer: A
   - why: The syntax is `switch (atomic-or-string-expression)`.

---

## L15 · Loops

- type: LESSON
- slug: 15-loops
- minutes: 7
- xp: 15
- source pages: 42–45, 104
- goal: After this page you can write `while`, `do-while` and `for` loops and predict their output.

### Intro
A loop repeats code. Java has three loop forms. They differ in when they test the condition.

### Section: while
```java
int i = 10;

while (i > 0) {
    System.out.print(i + " ");
    i--;
}
```
Output: `10 9 8 7 6 5 4 3 2 1`

The `while` loop tests the condition first. If it is false at the start, the body never runs.

### Section: do-while
```java
int i = 1, sum = 0;

do {
    sum += i;
    i += 2;
} while (i < 10);

System.out.println(sum);
```
Output: `25`

The `do-while` loop runs the body first and tests the condition after. (added note) So the body runs at least once.

### Section: for
The `for` loop repeats the loop body until the Boolean expression is false or a `break` occurs.

```text
for (initial-action; Boolean-expression; after-action)
    Statement
```

Operation: the initial action runs once, then the Boolean expression is evaluated. If true, the statement runs, then the after-action runs, then the Boolean expression is evaluated again.

```java
int sum = 0;

for (int i = 0; i < 10; i++)
    sum += i;

System.out.println(sum);
```
Output: `45`

### Visual (optional)
steps: initial-action → evaluate Boolean expression → (true) statement → after-action → back to evaluate; (false) exit

### Key terms
| Term | Meaning |
|------|---------|
| Loop | Code that repeats |
| `while` | Tests the condition before each pass |
| `do-while` | Runs the body, then tests the condition |
| `for` | Has an initial action, a Boolean expression and an after-action |

### Flash quiz

1. What does the `while` example print?
   - A) `1 2 3 4 5 6 7 8 9 10`
   - B) `10 9 8 7 6 5 4 3 2 1`
   - C) `10`
   - D) Nothing
   - answer: B
   - why: `i` starts at 10 and goes down by one while `i > 0`.

2. What is the output of the `do-while` example?
   - A) 10
   - B) 45
   - C) 25
   - D) 9
   - answer: C
   - why: `i` is 1, 3, 5, 7, 9, so `sum` is 1 + 3 + 5 + 7 + 9 = 25. Then `i` is 11 and the loop stops.

3. In `for (int i=0; i<10; i++)`, what is `i++`?
   - A) The initial action
   - B) The Boolean expression
   - C) The loop body
   - D) The after-action
   - answer: D
   - why: The three parts are initial-action, Boolean-expression and after-action. `i++` is the last one.

4. What does the `for` example print?
   - A) 55
   - B) 10
   - C) 45
   - D) 0
   - answer: C
   - why: `i` runs 0 to 9 and `sum` adds them up: 0 + 1 + ... + 9 = 45.

---

## L16 · Break and Continue

- type: LESSON
- slug: 16-break-and-continue
- minutes: 5
- xp: 12
- source pages: 46–47
- goal: After this page you can use `break` to leave a loop and `continue` to skip one pass.

### Intro
Sometimes you need to stop a loop early or skip one pass. Two statements do this.

### Section: break in a loop
`break` can be used to exit a loop.

```java
java.util.Scanner input
        = new java.util.Scanner(System.in);
int sum = 0, value;

while (true) {
    System.out.print("Enter an integer (-1 quits): ");
    value = input.nextInt();
    if (value == -1) break;
    sum += value;
}
System.out.println(sum);
```

The example run enters 15, 12, -9 and then -1. The program prints `18`.

(The sample run in the PDF shows the prompt text "(0 quits)", but the code quits on -1. The prompt in the code is used here.)

### Section: continue in a loop
`continue` short-circuits a loop. It skips the rest of the current pass and goes to the next one.

```java
java.util.Scanner input
        = new java.util.Scanner(System.in);
int sum = 0, value;

while (true) {
    System.out.print("Enter an integer (0 quits): ");
    value = input.nextInt();
    if (value == 0) break;
    if (value % 2 == 0) continue;
    sum += value;
}
System.out.println(sum);
```

The example run enters 5, 222222, 7 and then 0. Even numbers are skipped, so the sum is 5 + 7 = `12`.

### Visual (optional)
table: columns STATEMENT | EFFECT, rows: `break` | leaves the loop; `continue` | skips to the next pass

### Key terms
| Term | Meaning |
|------|---------|
| `break` | Exits the loop |
| `continue` | Skips the rest of this pass and starts the next |
| `while (true)` | A loop that only stops with `break` |

### Flash quiz

1. What does `break` do inside a loop?
   - A) Skips one pass
   - B) Exits the loop
   - C) Restarts the program
   - D) Prints a message
   - answer: B
   - why: The slide says `break` can be used to exit a loop.

2. What does `continue` do?
   - A) Exits the loop
   - B) Ends the program
   - C) Short-circuits the current pass and goes on
   - D) Declares a variable
   - answer: C
   - why: The slide says `continue` can be used to short circuit a loop.

3. In the `continue` example, why is 222222 not added to the sum?
   - A) It is too large
   - B) It is even, so `continue` skips it
   - C) It is negative
   - D) It is zero
   - answer: B
   - why: `value % 2 == 0` is true for even numbers, so `continue` skips `sum += value;`.

4. What does the `break` example print for inputs 15, 12, -9, -1?
   - A) 27
   - B) 18
   - C) 17
   - D) -1
   - answer: B
   - why: 15 + 12 - 9 = 18. The value -1 ends the loop and is not added.

---

## L17 · Trace the Control Flow

- type: LAB
- slug: 17-trace-the-control-flow
- minutes: 9
- xp: 25
- source pages: 32–47
- practises: L12, L14, L15, L16
- goal: Work out the output of code that uses conditions, a switch and loops.

### Brief
Read each piece of code and write its output without running it. Tracing code by hand is how you find mistakes before you run them. (The code is an added example that uses only features from the lessons.)

### Starter
```java
// A
int x = 7;
String r = (x % 2 == 0) ? "even" : "odd";
System.out.println(r);

// B
int day = 2;
switch (day) {
case 1:
    System.out.println("Mon");
    break;
case 2:
    System.out.println("Tue");
case 3:
    System.out.println("Wed");
    break;
default:
    System.out.println("Other");
}

// C
int total = 0;
for (int i = 1; i <= 6; i++) {
    if (i == 5) break;
    if (i % 2 == 0) continue;
    total += i;
}
System.out.println(total);
```

### Tasks
1. Write the output of block A.
2. Write the output of block B. Watch for the missing `break`.
3. Write the output of block C. List `i` and `total` for each pass.

### Expected result
Block A prints one line, block B prints two lines, block C prints one number.

### Hints
1. In B, `case 2:` has no `break`, so the next case also runs.
2. In C, `break` stops the loop when `i` is 5.
3. In C, even values of `i` are skipped by `continue`.

### Solution
```text
A: odd
B: Tue
   Wed
C: 4
```
A: 7 % 2 is 1, so the condition is false and `r` is `"odd"`. B: `day` is 2, so it prints `Tue`, falls through to `case 3`, prints `Wed` and then hits `break`. C: pass i=1 adds 1 (total 1); i=2 is skipped; i=3 adds 3 (total 4); i=4 is skipped; i=5 breaks. The total is 4.

---

## L18 · Define and Call Methods

- type: LESSON
- slug: 18-define-and-call-methods
- minutes: 7
- xp: 15
- source pages: 49–53
- goal: After this page you can define a static method with parameters and a return value, and call it.

### Intro
A method is a named block of code you can run again and again. In Java, every function is a method.

### Section: What a method is
A **method** is a function that is a member of a class. It is often called a "method function". In Java, all functions are methods. Examples:
- `println()` is a method of the instance object `System.out`, which is an instance object of class `PrintStream`.
- `length()` is a method of the class `String`.
- `nextInt()` is a method of the class `Scanner`.

### Section: Define a static method
Syntax:

```text
modifier-list static return-type identifier(par-list) {
    // method body
}
```

Names in the parameter list and names defined in the body are **local** in scope. They exist only inside the block where they were created. A local identifier hides a non-local identifier.

```java
public static int sum(int a, int b) {
    int c;
    c = a + b;
    return c;
}
```

The parts: `public static` are the modifiers, `int` is the return value type, `sum` is the method identifier, `a` and `b` are the formal parameters, `c` is a local variable, and `return c;` returns a copy of a value.

(The slide labels this example `showSum`, and the next slide calls it `sum`. This page uses `sum` throughout.)

### Section: Call a static method
Calling is also known as **invoking**. In the same class, use:

```text
method-identifier(parameter-list)
```

The values you pass are the **actual parameters**.
- A call to a `void` method must be a single statement.
- A call to a method with a return type other than `void` is an expression, or an operand inside an expression.

```java
printLine(7, 8);       // void method: a statement (added example)
int z;
z = sum(3, 4) * 2;     // returns a value: used inside an expression
```

A complete program:

```java
public class FunctionCalls {

    public static int sum(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int x = 3, y = 4;
        int z = sum(x, y);
        System.out.println(z);
        System.out.println(sum(59, -58));
    }
};
```
Output: `7` then `1`.

### Visual (optional)
token-breakdown: `public static` = modifiers | `int` = return type | `sum` = method name | `(int a, int b)` = formal parameters | `{ ... }` = method body | `return c;` = returns a copy of a value

### Key terms
| Term | Meaning |
|------|---------|
| Method | A function that is a member of a class |
| Formal parameter | A variable in the method definition that receives a value |
| Actual parameter | The value you pass when you call the method |
| `return` | Sends a copy of a value back to the caller |
| `void` | The method returns no value |
| Local identifier | A name that exists only in its own block |

### Flash quiz

1. In Java, what are all functions called?
   - A) Procedures
   - B) Methods
   - C) Macros
   - D) Packages
   - answer: B
   - why: The slide says that in Java, all functions are methods.

2. How must you call a `void` method?
   - A) As a single statement
   - B) Inside an `if` condition
   - C) On the right side of `=`
   - D) You cannot call it
   - answer: A
   - why: Calls to `void` methods must be made as a single statement.

3. What does `System.out.println(sum(59, -58));` print?
   - A) 117
   - B) 1
   - C) 59
   - D) -58
   - answer: B
   - why: 59 + (-58) is 1.

4. What does "a local identifier hides a non-local identifier" mean?
   - A) The local name is deleted
   - B) The non-local name is deleted
   - C) Inside the block, the local name is used instead of the outer one
   - D) Both names become public
   - answer: C
   - why: A name declared inside a method takes priority over a non-local name that is the same.

---

## L19 · Static Methods in Other Classes

- type: LESSON
- slug: 19-static-methods-in-other-classes
- minutes: 5
- xp: 12
- source pages: 54–55
- goal: After this page you can call a static method of another class, such as `Math.pow` and `Math.random`.

### Intro
Static methods exist from the moment a program starts. That lets a class act as a library of code.

### Section: class-name.method-name
Static methods exist at the program's start, so a class can be a library of code. To call a static method of another class, use:

```text
class-name.static-method-name(parameter-list)
```

The class `Math` has static methods and fields:

```java
double radius = 3.3;
double area = Math.PI * Math.pow(radius, 2);
double circumference;
circumference = 2.0 * Math.PI * radius;
```

### Section: Random numbers
`Math.random()` returns a pseudo-random `double` between 0.0 and 1.0, excluding 1.0. That is the range `[0,1)`.

```java
double r = Math.random();    // a random double in [0,1)
```

To simulate the roll of a 6-sided die:

```java
int die;
die = (int) (Math.random() * 6) + 1;
```

(added note) `Math.random() * 6` is in `[0,6)`. The cast to `int` drops the fraction to give 0 to 5. Adding 1 gives 1 to 6.

### Visual (optional)
steps: `Math.random()` → `[0,1)` → `* 6` → `[0,6)` → `(int)` → `0..5` → `+ 1` → `1..6`

### Key terms
| Term | Meaning |
|------|---------|
| Library class | A class whose static methods you reuse, such as `Math` |
| `Math.PI` | A static field in class `Math` |
| `Math.pow(x, y)` | A static method; x raised to the power y |
| `Math.random()` | Returns a pseudo-random double in `[0,1)` |

### Flash quiz

1. How do you call a static method of another class?
   - A) `method-name.class-name()`
   - B) `new class-name.method-name()`
   - C) `class-name.static-method-name(parameter-list)`
   - D) `import method-name;`
   - answer: C
   - why: The slide gives `class-name.static-method-name(parameter-list)`.

2. What range does `Math.random()` return?
   - A) 0.0 up to and including 1.0
   - B) 0.0 up to but excluding 1.0
   - C) 1 to 6
   - D) -1.0 to 1.0
   - answer: B
   - why: It returns a pseudo-random double in `[0,1)`, which excludes 1.0.

3. Which expression simulates a 6-sided die?
   - A) `(int) (Math.random() * 6) + 1`
   - B) `Math.random() * 6`
   - C) `(int) Math.random() + 6`
   - D) `Math.random() + 1`
   - answer: A
   - why: The slide uses `(int) (Math.random() * 6) + 1`, which gives 1 to 6.

4. Why can you call `Math.pow` without creating a `Math` object?
   - A) `pow` is a keyword
   - B) Static methods exist at the program's start
   - C) `Math` is a primitive type
   - D) `pow` is a comment
   - answer: B
   - why: Static methods belong to the class and exist at the start of the program, so no object is needed.

---

## L20 · Overloading Methods

- type: LESSON
- slug: 20-overloading-methods
- minutes: 5
- xp: 12
- source pages: 56–57
- goal: After this page you can overload a method and spot an ambiguous call.

### Intro
You can give several methods the same name if their parameter lists differ.

### Section: Method signature
The **method signature** is the identifier and the parameter list of a method. You can make unique methods with the same identifier by changing the parameter list. This is called **overloading**.

### Section: Ambiguous calls
If Java cannot decide which overloaded method fits a call, you get a compile error.

```java
public class FunctionCalls {

    public static double sum(int a, double b) {
        return a + b;
    }

    public static double sum(double a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(sum(1, .25));
        System.out.println(sum(1.3, 2));
        System.out.println(sum(5, 6));   // compile time error
    }
}
```

`sum(1, .25)` matches `(int, double)`. `sum(1.3, 2)` matches `(double, int)`. `sum(5, 6)` has two ints. (added note) Each int could be converted to a double, so both methods fit and Java cannot choose. That is an ambiguous call.

### Visual (optional)
table: columns CALL | MATCHES, rows: `sum(1, .25)` | `(int, double)`; `sum(1.3, 2)` | `(double, int)`; `sum(5, 6)` | both, so compile-time error

### Key terms
| Term | Meaning |
|------|---------|
| Method signature | The identifier and parameter list of a method |
| Overloading | Methods with the same name but different parameter lists |
| Ambiguous call | A call that fits more than one method equally well; a compile error |

### Flash quiz

1. What is a method signature?
   - A) The return type only
   - B) The identifier and the parameter list
   - C) The method body
   - D) The class name
   - answer: B
   - why: The slide defines the signature as the identifier and parameter list of a method.

2. What is overloading?
   - A) Calling a method too many times
   - B) Using a method before defining it
   - C) Two classes with one name
   - D) Methods with the same name and different parameter lists
   - answer: D
   - why: Unique methods with identical identifiers can be created by changing the parameter list.

3. Which call causes a compile-time error in the example?
   - A) `sum(1, .25)`
   - B) `sum(1.3, 2)`
   - C) `sum(5, 6)`
   - D) None of them
   - answer: C
   - why: With two int arguments, both `sum` methods fit, so the call is ambiguous.

4. When is an ambiguous call reported?
   - A) At compile time
   - B) While the program runs
   - C) Never
   - D) After the program ends
   - answer: A
   - why: The slide marks it as a compile time error.

---

## L21 · Write Your Own Methods

- type: LAB
- slug: 21-write-your-own-methods
- minutes: 8
- xp: 25
- source pages: 49–57
- practises: L18, L19, L20
- goal: Define, overload and call static methods.

### Brief
Write small static methods and call them from `main`. You will define a method with a return value, a `void` method, and an overloaded pair. (The task is an added example.)

### Starter
```java
public class MethodLab {

    // 1. write rectArea(int w, int h)
    // 2. write rectArea(double w, double h)
    // 3. write printArea(int area) as a void method

    public static void main(String[] args) {
        // call your methods here
    }
}
```

### Tasks
1. Write `public static int rectArea(int w, int h)` that returns `w * h`.
2. Write an overloaded `public static double rectArea(double w, double h)`.
3. Write `public static void printArea(int area)` that prints `Area: ` and the area.
4. In `main`, call `printArea(rectArea(3, 4));` and print `rectArea(1.5, 2.0)`.

### Expected result
The program prints `Area: 12` and then `3.0`.

### Hints
1. A method with a return type must use `return`.
2. The two `rectArea` methods differ in their parameter types, so they are overloaded.
3. A `void` method is called as a statement. A method with a return value can be used inside an expression.

### Solution
```java
public class MethodLab {

    public static int rectArea(int w, int h) {
        return w * h;
    }

    public static double rectArea(double w, double h) {
        return w * h;
    }

    public static void printArea(int area) {
        System.out.println("Area: " + area);
    }

    public static void main(String[] args) {
        printArea(rectArea(3, 4));
        System.out.println(rectArea(1.5, 2.0));
    }
}
```
`rectArea(3, 4)` uses the `int` version and returns 12. `printArea` is a `void` method, so it is called as a statement. `rectArea(1.5, 2.0)` uses the `double` version and returns 3.0.

---

## L22 · Array Basics

- type: LESSON
- slug: 22-array-basics
- minutes: 7
- xp: 15
- source pages: 58–63
- goal: After this page you can create an array, read and write its elements, and use `length`.

### Intro
An array holds many values of the same type under one name. In Java an array is an object, so it has a reference variable too.

### Section: Reference variable and array object
```java
double[] myArray = new double[4];
```
This line makes a reference variable `myArray`. It also makes an array object with 4 elements, numbered 0 to 3. The reference variable holds the address of the array object.

### Section: Accessing elements
Give the array variable an integer subscript (index). Java multiplies the subscript by the size of an element type and adds the result to the address of the first element. This gives the address of the element you want.

```text
array-variable[index]
```

```java
myArray[2] = 3.7;
```
This stores `3.7` in the element at index 2, the third box.

### Section: The length property
Array objects have a read-only property `length`. It holds the number of elements.

```java
for (int i = 0; i < myArray.length; i++)
```

### Section: Array initializers
An **array initializer** declares the reference variable, creates the array object and sets the elements, all in one statement. Syntax:

```text
element-type [ ] arrayReferenceVariable = { value0, value1, value2, ..., valueN };
```

(The PDF syntax line leaves out the `=`. It is added here, as the example has it.)

```java
int[] myNumbers = {100, 200, 50, 75};
```

### Visual (optional)
diagram: box `myArray` → arrow → array object → four boxes labelled index 0, 1, 2, 3; the box at index 2 holds `3.7`

### Key terms
| Term | Meaning |
|------|---------|
| Array | A group of elements of one type, numbered from 0 |
| Index (subscript) | The integer that picks one element |
| `length` | Read-only property: number of elements |
| Array initializer | `{ v0, v1, ... }` that creates and fills an array |

### Flash quiz

1. What is the index of the first element of an array?
   - A) 0
   - B) 1
   - C) -1
   - D) `length`
   - answer: A
   - why: In the diagram, the elements of a 4-element array are numbered 0 to 3.

2. What does `double[] myArray = new double[4];` create?
   - A) Only a reference variable
   - B) Only an array object
   - C) Four reference variables
   - D) A reference variable and an array object with 4 elements
   - answer: D
   - why: It makes the reference variable `myArray` and the array object it points to.

3. Which loop header visits every element of `myArray`?
   - A) `for (int i=0; i<=myArray.length; i++)`
   - B) `for (int i=0; i<myArray.length; i++)`
   - C) `for (int i=1; i<myArray.length; i++)`
   - D) `for (int i=0; i<myArray; i++)`
   - answer: B
   - why: Indexes run from 0 to `length - 1`, so the condition is `i < myArray.length`.

4. What does `int[] myNumbers = {100, 200, 50, 75};` do?
   - A) Creates an array with 4 elements and fills them
   - B) Creates an array with 75 elements
   - C) Creates four arrays
   - D) Causes an error
   - answer: A
   - why: An array initializer creates the reference variable and the array object and sets the values.

---

## L23 · Enhanced For and Copies

- type: LESSON
- slug: 23-enhanced-for-and-copies
- minutes: 5
- xp: 12
- source pages: 64–65
- goal: After this page you can loop over an array with the enhanced `for` and explain what copying an array variable does.

### Intro
Two things surprise new Java programmers. The loop variable is only a copy. And copying an array variable does not copy the array.

### Section: Enhanced for loop
In an enhanced `for` loop (the slide calls it "augmented for"), each array element is copied into the loop variable, one at a time. The loop variable holds a copy of the element's value. Changing the loop variable does not change the element stored in the array.

```java
double[] myArray = {1.2, 3.4, 4.5, 6.7};

for (double d : myArray)
    d = 3;    // d is just a copy of an element of a primitive type;
              // no change to the actual element of the array

for (double e : myArray)
    System.out.print(e + " ");
```
Output: `1.2  3.4  4.5  6.7`

### Section: Shallow copy
Copying an array variable is a **shallow copy**. You get two array variables that reference the same array object.

```java
int[] array1 = {10, 20, 30};

int[] array2 = array1;   // Shallow copy

array2[1] = 99;

System.out.println(array1[1]);
System.out.println(array2[1]);
```
Output: `99` and `99`

### Visual (optional)
diagram: two boxes `array1` and `array2`, both with arrows pointing to one array object `10, 99, 30`

### Key terms
| Term | Meaning |
|------|---------|
| Enhanced `for` | `for (type v : array)`; copies each element into `v` |
| Shallow copy | Copying only the reference; both variables share one object |

### Flash quiz

1. In `for (double d : myArray) d = 3;`, what happens to the array?
   - A) Every element becomes 3
   - B) The first element becomes 3
   - C) The array is deleted
   - D) Nothing changes
   - answer: D
   - why: `d` is just a copy of the element, so changing it does not change the array.

2. After `int[] array2 = array1;`, how many array objects exist?
   - A) Two
   - B) One
   - C) Three
   - D) Zero
   - answer: B
   - why: A shallow copy gives two variables that reference the same array object.

3. What do the two `println` lines print after `array2[1] = 99;`?
   - A) `20` and `99`
   - B) `99` and `20`
   - C) `20` and `20`
   - D) `99` and `99`
   - answer: D
   - why: Both variables point to the same array, so both show 99.

4. What does the loop `for (double e : myArray) System.out.print(e + " ");` do?
   - A) Prints each element in turn
   - B) Changes each element
   - C) Prints only the first element
   - D) Sorts the array
   - answer: A
   - why: Each element is copied into `e` and printed.

---

## L24 · Arrays and Methods

- type: LESSON
- slug: 24-arrays-and-methods
- minutes: 6
- xp: 15
- source pages: 66–68
- goal: After this page you can pass an array to a method, return one, and name useful `java.util.Arrays` methods.

### Intro
Arrays and methods work together. Because an array variable holds an address, the method can change the original array.

### Section: Passing an array to a method
```java
public static void changeArray(double[] a) {
    for (int i = 0; i < a.length; i++)
        a[i]++;
}

public static void main(String[] args) {
    double[] myArray = {1.2, 3.4, 4.5, 6.7};
    for (double d : myArray)
        System.out.printf("%6.2f", d);
    System.out.println();

    changeArray(myArray);

    for (double d : myArray)
        System.out.printf("%6.2f", d);
    System.out.println();
}
```
Output:

```text
1.20 3.40 4.50 6.70
2.20 4.40 5.50 7.70
```

The method received the address of the array, so it changed the same array.

### Section: Returning an array
Returning an array variable returns a copy of the address of the array. The array itself is not copied.

```java
public static double[] makeArray() {
    double[] anArray = {1.2, 3.4, 4.5, 6.7};
    return anArray;
}

public static void main(String[] args) {
    double[] myArray = {-9, -9};
    myArray = makeArray();
    for (double d : myArray)
        System.out.printf("%6.2f", d);
}
```
Output: `1.20 3.40 4.50 6.70`

### Section: Class java.util.Arrays
This class has many methods for working with arrays:
- `binarySearch`: searches a sorted array for a value with the binary search algorithm.
- `copyOf`: creates a new copy of an array with the specified length.
- `copyOfRange`: copies a specific range of elements from an array.
- `fill`: assigns the same value to every element.
- `sort`: sorts the elements into ascending order.

(The slide writes "binary search" and "Sort". The Java method names are `binarySearch` and `sort`.)

### Visual (optional)
table: columns METHOD | WHAT IT DOES, one row per `Arrays` method listed above

### Key terms
| Term | Meaning |
|------|---------|
| Pass an array | The method gets a copy of the address, so it sees the same array |
| Return an array | A copy of the address comes back; the array is not copied |
| `java.util.Arrays` | A class of ready-made array methods |

### Flash quiz

1. After `changeArray(myArray);`, what is the first element printed?
   - A) 1.20
   - B) 2.20
   - C) 0.20
   - D) 3.40
   - answer: B
   - why: The method added 1 to each element of the same array, so 1.2 becomes 2.2.

2. When a method returns an array variable, what is returned?
   - A) A full copy of the array
   - B) Nothing
   - C) A copy of the address of the array
   - D) The array length
   - answer: C
   - why: The slide says the address is copied and the array is not.

3. Which `Arrays` method sorts an array into ascending order?
   - A) `fill`
   - B) `copyOf`
   - C) `binarySearch`
   - D) `sort`
   - answer: D
   - why: `sort` sorts the elements of an array into ascending order.

4. Which `Arrays` method gives every element the same value?
   - A) `fill`
   - B) `sort`
   - C) `copyOfRange`
   - D) `copyOf`
   - answer: A
   - why: `fill` assigns the same value to every element of an array.

---

## L25 · Work with Arrays

- type: LAB
- slug: 25-work-with-arrays
- minutes: 8
- xp: 25
- source pages: 58–68
- practises: L22, L23, L24
- goal: Create arrays, loop over them, pass them to methods and see the effect of a shallow copy.

### Brief
Write code that builds an array, changes it through a method, and proves that copying a variable shares the array. (The task is an added example.)

### Starter
```java
public class ArrayLab {

    // write doubleAll(int[] a) here

    public static void main(String[] args) {
        int[] nums = {4, 8, 15, 16};
        // your code here
    }
}
```

### Tasks
1. Write `public static void doubleAll(int[] a)` that doubles every element.
2. In `main`, call `doubleAll(nums)` and print the elements with an enhanced `for`.
3. Make `int[] other = nums;`, set `other[0] = 0;`, and print `nums[0]`.
4. Use `nums.length` to print how many elements the array has.

### Expected result
The loop prints `8 16 30 32`. After the copy change, `nums[0]` prints `0`. The length prints `4`.

### Hints
1. Use an index loop in `doubleAll`, because you need to change the elements.
2. The enhanced `for` is fine for printing, since you only read the values.
3. `other = nums` copies the address, not the array.

### Solution
```java
public class ArrayLab {

    public static void doubleAll(int[] a) {
        for (int i = 0; i < a.length; i++)
            a[i] = a[i] * 2;
    }

    public static void main(String[] args) {
        int[] nums = {4, 8, 15, 16};

        doubleAll(nums);
        for (int n : nums)
            System.out.print(n + " ");
        System.out.println();

        int[] other = nums;
        other[0] = 0;
        System.out.println(nums[0]);

        System.out.println(nums.length);
    }
}
```
`doubleAll` gets the address of `nums`, so it changes the real array. `other` is a shallow copy, so changing `other[0]` also changes `nums[0]`. `length` is 4.

---

## L26 · Classes as Models

- type: LESSON
- slug: 26-classes-as-models
- minutes: 7
- xp: 15
- source pages: 69–74
- goal: After this page you can say what a Java class can be, and create an object of a class with `new`.

### Intro
So far your classes were whole programs. A class can also model a real-world thing. This is the start of object-oriented programming.

### Section: What a Java class can be
A Java class can be:
- A whole program made only of static methods. Every Java program so far is one.
- A library, which groups static methods. Example: class `Math`.
- A model of a real-world object. A real-world object is a concrete thing or an abstract concept. Such a class is a data type used to create reference variables and objects.

### Section: The object-oriented programming process
1. Understand the problem.
2. Identify all real-world objects needed for the solution.
3. Model each real-world object in a class.
4. Create instance object variables of the class types and use them to write the solution code.

### Section: Dynamic variables
**Dynamic variables** are created as needed and disposed of when no longer needed. All objects in Java are dynamic variables, often called **instance objects**. Dynamic variables in Java have only addresses. So they need a named variable: a **reference variable** is a named variable that holds the address of an unnamed dynamic variable.

### Section: Create an object with new
To make a variable from a class, you almost always need the operator `new`. Typical syntax:

```text
class reference-variable = new class(parameter-list);
```

- `class` is the name of the class that is the data type.
- `reference-variable` is the reference variable that references the new dynamic variable.
- `parameter-list` is the list of parameters passed to the chosen constructor of the class.

The line does two things. It makes a reference variable, and it makes an object. Then it stores the object's address in the reference variable. Variables of class types are called instance object variables, or more often just objects, instance objects or instance variables.

Some classes do not need `new`. The Java compiler calls `new` for them automatically. Java treats them specially. Examples: `String`, `Integer` and `Double`.

### Visual (optional)
diagram: `class reference-variable = new class(parameter-list);` splits into: left part → red box (reference variable); right part → blue circle (object); result: arrow from the box to the circle (the address)

### Key terms
| Term | Meaning |
|------|---------|
| Instance object | An object made from a class; a dynamic variable |
| Dynamic variable | A variable created as needed and disposed of when not needed |
| Reference variable | A named variable that holds the address of an object |
| `new` | The operator that creates an object |

### Flash quiz

1. Which is the first step of the object-oriented programming process?
   - A) Create instance objects
   - B) Model each object in a class
   - C) Understand the problem
   - D) Write the main method
   - answer: C
   - why: The process starts with understanding the problem, then identifying and modelling the real-world objects.

2. What does a reference variable hold?
   - A) The address of an object
   - B) The object itself
   - C) A copy of the class
   - D) The class name
   - answer: A
   - why: A reference variable is a named variable containing the address of an unnamed dynamic variable.

3. Which operator creates an object of a class?
   - A) `make`
   - B) `new`
   - C) `create`
   - D) `this`
   - answer: B
   - why: The syntax is `class reference-variable = new class(parameter-list);`.

4. Which of these classes does the compiler create objects for without `new`?
   - A) `Scanner`
   - B) `Math`
   - C) `String`
   - D) `Bean`
   - answer: C
   - why: The slide lists `String`, `Integer` and `Double` as classes that Java treats specially.

---

## L27 · Class Header and Body

- type: LESSON
- slug: 27-class-header-and-body
- minutes: 6
- xp: 15
- source pages: 75–77
- goal: After this page you can read a class header, name the three kinds of class members, and explain `static` on a member.

### Intro
A class has a header and a body. The header says who can use the class. The body holds its members.

### Section: Class header
```text
[ modifiers ] class class-name [ inheritance-info ]
```

Some modifiers for a class:
- `public`: the class can be referenced outside of its package.
- (nothing): package access. Classes whose files are in the same package can reference it. Classes outside the package cannot.
- `private`: the class is private to the class it is created in.

### Section: Class body
The body is a pair of braces around the class members:

```text
{
    ... class members ...
}
```

Class members are:
- **fields**: data variables or reference identifiers. They hold the state of an instance of the class. They are accessible throughout the class.
- **methods**: functions. They hold the executable code of the class.
- **constructors**: they have the same name as the class. They create instances of the class and initialize data members. They are method-like, but not callable in the usual way.

### Section: The static modifier
- On a variable: it is created only once. A static variable is shared between all instance objects of its class type.
- On a method: it belongs to the class, not to an instance object. You can call it without first creating an object.

### Visual (optional)
table: columns MEMBER | HOLDS, rows: field | state (data); method | executable code; constructor | start-up code; same name as the class

### Key terms
| Term | Meaning |
|------|---------|
| Class header | Modifiers, `class`, the class name and optional inheritance information |
| Field | A variable at class level that holds object state |
| Constructor | Method-like member with the class name; creates and initializes objects |
| Static variable | One copy shared by all instance objects |
| Static method | Belongs to the class; callable without an object |

### Flash quiz

1. Which class modifier lets the class be used outside its package?
   - A) `private`
   - B) `static`
   - C) (nothing)
   - D) `public`
   - answer: D
   - why: A `public` class can be referenced outside of its package.

2. What are the three kinds of class members?
   - A) Fields, methods and constructors
   - B) Packages, classes and imports
   - C) Comments, blocks and statements
   - D) Variables, loops and arrays
   - answer: A
   - why: The slide lists fields, methods and constructors.

3. What does a static variable do?
   - A) It is created for each object
   - B) It cannot be changed
   - C) It is created only once and shared by all objects of the class
   - D) It is private
   - answer: C
   - why: A static variable is created once and shared between all instance objects of its class type.

4. Which statement about a static method is correct?
   - A) It needs an object before it can be called
   - B) It can be called without first creating an object
   - C) It cannot take parameters
   - D) It must be private
   - answer: B
   - why: A static method belongs to the class and can be called without creating an instance object first.

---

## L28 · Access Modifiers

- type: LESSON
- slug: 28-access-modifiers
- minutes: 5
- xp: 12
- source pages: 78–79
- goal: After this page you can decide who can reach a member that is `public`, package or `private`.

### Intro
Access modifiers control who may use a member. This is how a class hides its inside details.

### Section: The three levels
- **`public`**: public members can be accessed from inside and outside of an instance object. Code in the class can use it. Code outside of the class can use it through an instance object.
- **(nothing), package access**: members can be accessed from inside the class and from classes in the same package.
- **`private`**: private members are **encapsulated**. Code in the class can use them. Code outside of the class cannot.

### Section: The summary table
| Member modifier | Accessible in class | Accessible in package | Accessible out of package |
|-----------------|--------------------|-----------------------|---------------------------|
| Public | Yes | Yes | Yes |
| (Package) | Yes | Yes | No |
| Private | Yes | No | No |

### Visual (optional)
table: the table above, with Yes cells highlighted in green and No cells in red

### Key terms
| Term | Meaning |
|------|---------|
| `public` | Accessible everywhere |
| Package access | No modifier; accessible in the class and its package |
| `private` | Accessible only inside the class |
| Encapsulated | Hidden from code outside the class |

### Flash quiz

1. Who can use a `private` member?
   - A) Only code inside the class
   - B) Code in the same package
   - C) Everyone
   - D) Nobody
   - answer: A
   - why: Code in the class may use a private member. Code outside the class cannot.

2. A member has no modifier. Which code can use it?
   - A) Any code anywhere
   - B) Only code in the class
   - C) Code in the class and in the same package
   - D) Only subclasses in other packages
   - answer: C
   - why: Package access means the class and the classes in the same package can use it.

3. According to the table, is a `public` member accessible out of its package?
   - A) No
   - B) Yes
   - C) Only in main
   - D) Only if static
   - answer: B
   - why: The table shows Yes in all three columns for `public`.

4. What does "encapsulated" describe?
   - A) A member that is hidden from code outside the class
   - B) A member shared by all objects
   - C) A member that cannot change
   - D) A member in a package
   - answer: A
   - why: Private members are encapsulated and cannot be accessed outside of an instance object.

---

## L29 · Fields and Constructors

- type: LESSON
- slug: 29-fields-and-constructors
- minutes: 7
- xp: 15
- source pages: 80–83, 87
- goal: After this page you can declare fields and write constructors, including more than one.

### Intro
Fields hold the state of an object. Constructors set that state up when the object is created.

### Section: Field declaration
A field is a variable declared at class level. Syntax:

```text
[modifiers] type identifier [ = expression ] [ , identifier [ = expression ] ];
```

```java
public class FieldDemo {
    int year = 1984;
    private double balance, overdraft = -500;
    public char choice = 'a';
    ...
```

### Section: Constructor
A constructor:
- looks like a method, but has no return type
- uses the same identifier as the class
- is called by `new` when an object of the class is created
- holds "start up code" that initializes the data members of the new object
- can be written more than once in a class. Each one must have a different set of parameters (overloading).

### Section: Method and constructor syntax
Both have a header and a block of code.

```text
modifiers return-type method-name(parameter-list){
    ... statements ...
}

modifiers class-name(parameter-list){
    ... statements ...
}
```

### Section: Fields come first
Fields are created, and initialized if the code is present, before the code in a constructor runs.

### Visual (optional)
table: columns ITEM | METHOD | CONSTRUCTOR, rows: Return type | yes | none; Name | any identifier | same as the class; Called by | a method call | `new`

### Key terms
| Term | Meaning |
|------|---------|
| Field declaration | A variable declared at class level |
| Constructor | Start-up code that runs when `new` creates an object |
| Overloaded constructors | Several constructors with different parameter lists |

### Flash quiz

1. What is different about a constructor header compared with a method header?
   - A) It has no return type and uses the class name
   - B) It must be `static`
   - C) It must be `private`
   - D) It has no parameter list
   - answer: A
   - why: A constructor has no return type and uses the same identifier as the class.

2. What calls a constructor?
   - A) `return`
   - B) `import`
   - C) `new`
   - D) `final`
   - answer: C
   - why: A constructor is called by `new` when an instance object of the class is created.

3. How can a class have several constructors?
   - A) Each has a different class name
   - B) Each has a different return type
   - C) Each is in a different file
   - D) Each has a different set of parameters
   - answer: D
   - why: Multiple constructors must have different parameter sets. This is overloading.

4. What happens first when an object is created?
   - A) The constructor code runs
   - B) Fields are created and initialized
   - C) The program ends
   - D) The object is deleted
   - answer: B
   - why: Fields are created and initialized before the constructor code is executed.

---

## L30 · Example Class ABoat

- type: LESSON
- slug: 30-example-class-aboat
- minutes: 7
- xp: 15
- source pages: 85–88
- goal: After this page you can read a complete class with fields, constructors, getters and setters, and see how making it immutable changes it.

### Intro
This page puts the class parts together in one example: a boat with a length, a width and a draft.

### Section: Class ABoat
```java
public class ABoat {
    private double length, width, draft;

    public ABoat() {
        length = width = draft = 0;
    }
    public ABoat(double l, double w, double d) {
        if (l > 0 && w > 0 && d > 0) {
            length = l;
            width = w;
            draft = d;
        }
        else
            length = width = draft = 0;
    }
```

The fields are `private`, so only the class can change them. There are two constructors. The first sets all values to 0. The second sets the values only if all three are greater than 0. Otherwise it sets all of them to 0.

### Section: Setters and getters
```java
    public void setLength(double l) {
        if (l > 0) length = l;
    }
    public void setWidth(double w) {
        if (w > 0) width = w;
    }
    public void setDraft(double d) {
        if (d > 0) draft = d;
    }
    public double getLength() {
        return length;
    }
    public double getWidth() {
        return width;
    }
    public double getDraft() {
        return draft;
    }
} // end of class ABoat
```

The `set` methods check the new value before storing it. The `get` methods return the values. (added note) Outside code uses these public methods to reach the private fields.

### Section: Immutable version
An **immutable** class has no setters. Once an object is made, it cannot change. Here the fields start at 0 in their declaration, and the no-argument constructor has an empty body.

```java
public class ABoat {
    private double length = 0, width = 0, draft = 0;
    public ABoat(){ }
    public ABoat(double l, double w, double d) {
        if (l > 0 && w > 0 && d > 0) {
            length = l;
            width = w;
            draft = d;
        }
    }
    public double getLength() {
        return length;
    }
    public double getWidth() {
        return width;
    }
    public double getDraft() {
        return draft;
    }
} // end of class ABoat
```

(The PDF names one method `getwidth` with a lowercase `w`. It is written `getWidth` here to match the first version.)

### Visual (optional)
table: columns PART | PURPOSE, rows: private fields | hold the state; constructors | set start values; setters | change a value after checking it; getters | read a value

### Key terms
| Term | Meaning |
|------|---------|
| Getter | A method that returns a field's value |
| Setter | A method that changes a field's value, often after a check |
| Immutable class | A class whose objects cannot change after they are created |

### Flash quiz

1. Why are the fields of `ABoat` private?
   - A) So code outside the class cannot change them directly
   - B) So they run faster
   - C) So they are shared by all boats
   - D) So they have no type
   - answer: A
   - why: Private members can only be used by code in the class. Outside code must use the public methods.

2. What does `new ABoat(10, -2, 3)` give in the first version?
   - A) Length 10, width -2, draft 3
   - B) An error
   - C) Length, width and draft all 0
   - D) Length 10 only
   - answer: C
   - why: The constructor only stores the values if all three are greater than 0. Otherwise it sets all of them to 0.

3. What does `setLength(-5)` do?
   - A) Sets the length to -5
   - B) Does nothing, because `l > 0` is false
   - C) Sets the length to 0
   - D) Throws an error
   - answer: B
   - why: The method has `if (l > 0) length = l;`, so a non-positive value is ignored.

4. What makes the second version of `ABoat` immutable?
   - A) It has two constructors
   - B) The fields are `public`
   - C) It has no `set` methods
   - D) It has no fields
   - answer: C
   - why: Without setters, nothing can change the values after the constructor has run.

---

## L31 · Build a Class

- type: LAB
- slug: 31-build-a-class
- minutes: 10
- xp: 30
- source pages: 75–88
- practises: L27, L28, L29, L30
- goal: Write a class with private fields, constructors, a getter and a checked setter, then use it.

### Brief
Model a real-world object as a class, the way `ABoat` does. Then create objects from it in `main`. (The `Rectangle` class is an added example.)

### Starter
```java
public class Rectangle {
    // fields

    // constructors

    // getters and setter
}

class RectangleDemo {
    public static void main(String[] args) {
        // create objects here
    }
}
```

### Tasks
1. Add private `double` fields `width` and `height`.
2. Write a no-argument constructor that sets both to 0, and a constructor `Rectangle(double w, double h)` that stores the values only if both are greater than 0 (otherwise both are 0).
3. Write `getWidth()`, `getHeight()` and `setWidth(double w)` that ignores values that are not greater than 0.
4. Write `getArea()` that returns `width * height`.
5. In `main`, create `new Rectangle(3, 4)`, change its width to 5, and print the area. Then create `new Rectangle(-1, 2)` and print its area.

### Expected result
The first rectangle prints an area of `20.0`. The second prints `0.0`.

### Hints
1. Copy the shape of `ABoat`: private fields, two constructors, getters and setters.
2. A constructor has the class name and no return type.
3. For the invalid rectangle, the constructor must leave both values at 0.

### Solution
```java
public class Rectangle {
    private double width, height;

    public Rectangle() {
        width = height = 0;
    }

    public Rectangle(double w, double h) {
        if (w > 0 && h > 0) {
            width = w;
            height = h;
        } else
            width = height = 0;
    }

    public double getWidth()  { return width; }
    public double getHeight() { return height; }

    public void setWidth(double w) {
        if (w > 0) width = w;
    }

    public double getArea() {
        return width * height;
    }
}

class RectangleDemo {
    public static void main(String[] args) {
        Rectangle r1 = new Rectangle(3, 4);
        r1.setWidth(5);
        System.out.println(r1.getArea());   // 20.0

        Rectangle r2 = new Rectangle(-1, 2);
        System.out.println(r2.getArea());   // 0.0
    }
}
```
The fields are private, so code outside uses the public getters and the setter. The constructor and setter check values, as in `ABoat`. `r1` has width 5 and height 4, so the area is 20.0. `r2` fails the check, so both values are 0 and the area is 0.0.

---

## L32 · Passing References

- type: LESSON
- slug: 32-passing-references
- minutes: 6
- xp: 15
- source pages: 89–91
- goal: After this page you can explain what happens when you pass an object to a method.

### Intro
You saw an array change inside a method. Objects behave the same way. This page explains why.

### Section: The rule
When you pass a reference variable to a method, the address of the object is copied. The object is not copied. So the method works on the same object as the caller.

This is sometimes wrongly called "passed by reference". It is the reference being passed by value. That means the reference is copied.

### Section: Example
```java
package passingreferences;

public class Bean {

    private int i;

    public Bean() {
        setI(33);
    }

    public int getI() {
        return i;
    }

    public void setI(int i) {
        this.i = i;
    }
}
```

```java
package passingreferences;

public class PassingReferences {

    static void ChangeBean(Bean cb) {
        cb.setI(44);
    }

    public static void main(String[] args) {
        Bean b = new Bean();       // object is created
        System.out.println(b.getI());
        ChangeBean(b);             // address of object is copied to cb in ChangeBean
        System.out.println(b.getI());
    }
}
```
Output: `33` then `44`.

### Visual (optional)
diagram: `b` (in main) and `cb` (in ChangeBean) are two boxes, each with an arrow to the same Bean object

### Key terms
| Term | Meaning |
|------|---------|
| Pass by value | A copy of the argument is given to the method |
| Reference passed by value | The address is copied; both variables point to the same object |

### Flash quiz

1. What is copied when you pass an object to a method?
   - A) The whole object
   - B) The address of the object
   - C) Only its fields
   - D) Nothing
   - answer: B
   - why: The address of the instance object is copied, not the object.

2. What does the example print?
   - A) `33` and `33`
   - B) `44` and `44`
   - C) `33` and `44`
   - D) `44` and `33`
   - answer: C
   - why: `b` starts with 33. `ChangeBean` changes the same object to 44.

3. Why does `b.getI()` change after `ChangeBean(b)`?
   - A) `b` and `cb` refer to the same object
   - B) `b` is static
   - C) `ChangeBean` is a constructor
   - D) The method returns a new object
   - answer: A
   - why: Both references hold the address of the one `Bean` object.

4. What is the precise way to describe Java's argument passing for objects?
   - A) Passed by reference
   - B) The object is cloned
   - C) The reference is passed by value
   - D) The object is moved
   - answer: C
   - why: The slide says "passed by reference" is erroneous. The reference is passed by value, i.e. copied.

---

## L33 · Scope and this

- type: LESSON
- slug: 33-scope-and-this
- minutes: 7
- xp: 15
- source pages: 84, 92–93, 105
- goal: After this page you can say where each identifier is visible, and use `this` to reach a hidden field.

### Intro
Scope tells you where a name can be used. When two names clash, `this` helps you pick the right one.

### Section: Scope rules
- Scope is the range of code where you can access a variable.
- Identifiers declared in a block are visible in that block and in blocks inside it.
- A member of a class is visible throughout the class.
- An identifier declared in a method is local to that method. It is visible only within it.
- A `private` identifier at class level is visible only in the class.
- A package-access identifier at class level is visible throughout the class's package.
- A `public` identifier is visible everywhere.
- Instance objects have no identifiers, only addresses, so they have no scope.

Kinds of scope named in the chapter: **method body scope** (local variables and parameters) and **class definition scope** (instance variables).

### Section: Namespaces
**Namespaces** are named program regions used to limit the scope of variables. They help to avoid conflict with existing definitions. In Java, namespaces are classes and packages.

### Section: The this keyword
The keyword `this` references the current object.
- It can uncover a hidden variable identifier.
- Inside a constructor, it can call another constructor of the same class.

```java
public class Bean {
    private int i;
    public Bean(int i) {
        if (i > 0 && i < 11)
            this.i = i;
    }
    public Bean() {
        this(1);
    }
    ...
```

In `Bean(int i)`, the parameter `i` hides the field `i`. Writing `this.i` reaches the field. In `Bean()`, `this(1);` calls the other constructor with the value 1.

### Visual (optional)
table: columns WHERE DECLARED | VISIBLE IN, rows: inside a block | that block and blocks inside it; inside a method | that method only; class level, private | the class; class level, package | the package; class level, public | everywhere

### Key terms
| Term | Meaning |
|------|---------|
| Method body scope | Local variables and parameters; visible in the method only |
| Class definition scope | Instance variables; visible in the whole class |
| Namespace | A named region that limits scope; classes and packages in Java |
| `this` | Refers to the current object |

### Flash quiz

1. Where is a local variable of a method visible?
   - A) In the whole package
   - B) Only inside that method
   - C) Everywhere
   - D) In every class
   - answer: B
   - why: An identifier declared in a method is visible only within that method.

2. Which identifiers are visible everywhere?
   - A) `private` ones
   - B) Package-access ones
   - C) Local ones
   - D) `public` ones
   - answer: D
   - why: Identifiers declared with public access are visible everywhere.

3. In `Bean(int i)`, what does `this.i` mean?
   - A) The parameter `i`
   - B) The field `i` of the current object
   - C) A new variable
   - D) The class `Bean`
   - answer: B
   - why: `this` references the current object, so `this.i` uncovers the field hidden by the parameter.

4. What does `this(1);` do inside a constructor?
   - A) Deletes the object
   - B) Prints 1
   - C) Calls another constructor of the same class with the value 1
   - D) Returns 1
   - answer: C
   - why: The slide says `this` can be used inside a constructor to call another constructor of the same class.

---

## L34 · Static and Dynamic Typing

- type: LESSON
- slug: 34-static-and-dynamic-typing
- minutes: 8
- xp: 18
- source pages: 95–101
- goal: After this page you can explain type violations, and compare static and dynamic typing.

### Intro
Calling a method on the wrong kind of object is a type error. Languages deal with this in two ways: check before the program runs, or check while it runs.

### Section: Type violation
A run-time **type violation** happens in a call `x.f(arg)`, where `x` is attached to an object `OBJ`, if either:
- **V1.** There is no feature corresponding to `f` that applies to `OBJ`.
- **V2.** There is such a feature, but `arg` is not an acceptable argument for it.

The **typing problem** is the need to avoid such events. The object-oriented typing problem asks: when do we know whether the execution of an object-oriented system may produce a type violation?

### Section: Static typing (Java)
A static type is assigned to every expression at compile time. An object-oriented language is **statically typed** if it has a set of consistency rules, enforceable by compilers. If a program follows them, no execution of it can cause a type violation. Java is statically typed.

- Java also checks some arguments while the program runs. But most checking is done statically by the compiler before the program runs.
- A Java compiler enforces a syntactic discipline on program text called static typing.
- The compiler uses type-checking rules to decide whether a program is well-typed. Programs that are not well-typed are rejected with an explanation of which rules were broken.

Example rules:
1. Every program constant has a type specified by the language definition.
2. Every program variable (field, parameter or local variable) has the type declared in the program.

### Section: Dynamic typing
In a **dynamically typed** language the type of an expression is decided at run time. It is also called an "untyped" language. There are no type declarations. Entities simply become associated with whatever values the program attaches to them. No static type checking is possible. Examples: LISP, Prolog, Python.

### Section: Benefits
| Static type | Dynamic type |
|-------------|--------------|
| More reliable | Results in a more flexible language |
| More readable | Allows for heterogeneous data structures |
| More efficient | Easier to build prototypes |

### Section: Weak and strong typing
A slide compares how languages treat a mix of types, such as `concatenate("8", 6)` and `add(8, "6")`.
- **Weakly typed**: no error. The compiler converts types implicitly. The slide lists Perl and C#.
- **Strongly typed**: throws an error. You must convert explicitly, such as `concatenate("8", str(6))` and `add(8, int("6"))`. The slide lists Java and Python.

### Visual (optional)
table: the Benefits table above, plus a second small table WEAKLY TYPED | STRONGLY TYPED with rows: Mixed types | no error, implicit conversion | error, explicit conversion needed; Examples | Perl, C# | Java, Python

### Key terms
| Term | Meaning |
|------|---------|
| Type violation | A call to a missing feature, or with an unacceptable argument |
| Statically typed | Types are checked by the compiler before running; Java |
| Dynamically typed | Types are decided at run time; Python |
| Well-typed program | A program that follows the compiler's type rules |

### Flash quiz

1. When does a Java compiler check most types?
   - A) At run time
   - B) After the program ends
   - C) Before the program runs
   - D) Never
   - answer: C
   - why: Most argument checking in Java is done statically by the compiler before the program executes.

2. What happens to a program that is not well-typed?
   - A) It runs with warnings
   - B) It is rejected with an explanation of the rules it broke
   - C) It is converted to Python
   - D) It runs slowly
   - answer: B
   - why: The compiler rejects such programs and explains which rules were broken.

3. Which is a benefit of dynamic typing listed in the slide?
   - A) More reliable
   - B) More efficient
   - C) More readable
   - D) Easier to build prototypes
   - answer: D
   - why: Reliable, readable and efficient are the benefits of static typing. Prototypes come easier with dynamic typing.

4. What is a V1 type violation?
   - A) There is no feature `f` that applies to the object
   - B) The argument has too many digits
   - C) The program is too long
   - D) The object has no name
   - answer: A
   - why: V1 means there is no feature corresponding to `f` and applicable to the object.

---

## L35 · Memory Modes

- type: LESSON
- slug: 35-memory-modes
- minutes: 7
- xp: 15
- source pages: 106–110
- goal: After this page you can describe the static, stack-based and heap-based modes of object management.

### Intro
Memory management covers three steps: creating objects, storing them in memory, and releasing memory when objects are no longer needed.

### Section: Creating an object
Creating an object is threefold:
1. create a new object
2. attach it to the reference `x`
3. initialize its fields

### Section: 1. The static mode
An entity may become attached to at most one run-time object during the entire run of the software.
- Memory is allocated once.
- The object stays available throughout the program run.
- The same object is used whenever the entity is accessed.
- It is not repeatedly created and destroyed.

### Section: 2. The stack-based mode
An entity may become attached to several objects in succession. The run-time system allocates and deallocates them in last-in, first-out order.
- Objects are created when a function or method is called.
- Memory is allocated automatically when entering a function.
- Memory is released automatically when the function returns.
- The most recently created object is removed first.

### Section: 3. The free (heap-based) mode
This is the fully dynamic mode. Objects are created dynamically through explicit requests. An entity may be attached to any number of objects in turn. The pattern of creations is usually not predictable at compile time. Objects may also hold references to other objects.

### Section: Example
```java
class Student {
    String name;
}

public class Example {
    public static void main(String[] args) {

        Student s1 = new Student();
        s1.name = "John";

        Student s2 = new Student();
        s2.name = "Kumar";

        s1 = null;
    }
}
```
Both `Student` objects are created on request with `new`. After `s1 = null;`, no variable refers to the "John" object.

### Visual (optional)
table: columns MODE | WHEN CREATED | WHEN RELEASED, rows: static | once | at the end of the program; stack-based | on method call | when the method returns (last in, first out); heap-based | on explicit request | when no longer referenced (garbage collection)

### Key terms
| Term | Meaning |
|------|---------|
| Static mode | One object for the whole run; memory allocated once |
| Stack-based mode | Allocated on call, released on return, last in first out |
| Heap-based mode | Created on request; not predictable at compile time |
| `null` | A reference that refers to no object |

### Flash quiz

1. In which mode are objects released in last-in, first-out order?
   - A) Static
   - B) Stack-based
   - C) Heap-based
   - D) All of them
   - answer: B
   - why: In the stack-based mode, the most recently created object is removed first.

2. Which mode matches objects created with `new` on explicit request?
   - A) Static mode
   - B) Stack-based mode
   - C) Free (heap-based) mode
   - D) None
   - answer: C
   - why: The free (heap-based) mode creates objects dynamically through explicit requests.

3. When is memory allocated in the stack-based mode?
   - A) When the program ends
   - B) When entering a function
   - C) Never
   - D) Only once at the start
   - answer: B
   - why: Memory is automatically allocated when entering a function and released when it returns.

4. After `s1 = null;` in the example, what is true?
   - A) `s2` is deleted
   - B) The "Kumar" object has no reference
   - C) `s1` refers to the "John" object
   - D) No variable refers to the "John" object
   - answer: D
   - why: `s1` was the only reference to that object. Setting it to `null` removes the link.

---

## L36 · Heap and Garbage Collection

- type: LESSON
- slug: 36-heap-and-garbage-collection
- minutes: 8
- xp: 18
- source pages: 111–116
- goal: After this page you can describe the Java heap, its generations, and how garbage collection frees unused objects.

### Intro
In Java, objects live on the heap. The heap does not clean itself up the way the stack does, so Java uses a garbage collector.

### Section: Heap space
Heap space is used for dynamic memory allocation of Java objects and JRE classes at runtime. New objects are always created in heap space. The references to these objects are stored in stack memory. Heap objects have global access, so you can reach them from anywhere in the application.

If heap space is full, Java throws `java.lang.OutOfMemoryError`. Heap memory, unlike the stack, is not deallocated automatically. It needs the **garbage collector** to free unused objects and keep memory use efficient.

### Section: Generations
- **Young Generation**: where all new objects are allocated and aged.
- **Old (Tenured) Generation**: where long-surviving objects are stored. A threshold for an object's age is set. When it is reached, the object moves to the old generation.
- **Permanent Generation**: JVM metadata for the runtime classes and application methods.

(The diagram shows the Young Generation split into `eden`, `S0` and `S1`, the survivor space.)

### Section: Automatic memory management
A good object-oriented environment should offer automatic memory management. It detects and reclaims unreachable objects, so developers can focus on application development. Two major approaches exist: reference counting and garbage collection.

**Reference counting**: every object keeps a count of references to it. When the count reaches zero (the slide says "becomes null"), the object may be recycled.

### Section: Garbage collection
**Garbage collection** is the process of reclaiming unused memory at runtime by destroying unused objects. In C and C++ the programmer must both create and destroy objects. In Java, objects are created on the heap, a portion of memory dedicated to the program. The heap holds two kinds of objects:
- **Live**: used and referenced from somewhere else.
- **Dead**: no longer used or referenced from anywhere.

The basic process:
1. **Marking**: the collector finds which pieces of memory are in use and which are not.
2. **Normal deletion**: removes unreferenced objects, leaving referenced objects and pointers to free space.
3. **Deletion with compacting** (instead of normal deletion): also moves the remaining referenced objects together. This makes new allocation easier and faster.

### Visual (optional)
caption: "Heap generations: Young (eden, S0, S1) | Old (tenured) | Permanent". Steps: mark → delete (or delete + compact).

### Key terms
| Term | Meaning |
|------|---------|
| Heap | Memory for Java objects, created at runtime |
| Young / Old / Permanent generation | Heap regions by age and purpose |
| Garbage collector | Frees objects that are no longer used |
| Live object | An object that is still referenced |
| Dead object | An object that is no longer referenced |
| Compacting | Moving live objects together to make new allocation easier |

### Flash quiz

1. Where does Java create new objects?
   - A) In the heap space
   - B) In the stack only
   - C) In the permanent generation only
   - D) In the compiler
   - answer: A
   - why: New objects are always created in heap space. Their references are stored in stack memory.

2. What does Java throw when the heap is full?
   - A) `NullPointerException`
   - B) `java.lang.OutOfMemoryError`
   - C) `StackOverflow`
   - D) Nothing
   - answer: B
   - why: The slide says that if heap space is full, Java throws `java.lang.OutOfMemoryError`.

3. What is a dead object?
   - A) An object with no fields
   - B) An object in the young generation
   - C) An object that was just created
   - D) An object no longer used or referenced from anywhere
   - answer: D
   - why: Dead objects are the ones the garbage collector can reclaim.

4. What is the first step of garbage collection?
   - A) Compacting
   - B) Marking
   - C) Deleting
   - D) Printing
   - answer: B
   - why: In marking, the collector identifies which memory is in use and which is not. Deletion follows.

---

## L37 · Clean Up Resources

- type: LESSON
- slug: 37-clean-up-resources
- minutes: 6
- xp: 15
- source pages: 117–120
- goal: After this page you can explain why `finalize()` is not recommended and use try-with-resources instead.

### Intro
Memory is not the only thing a program must release. Files and connections also need closing. This page shows the old way and the modern way.

### Section: System.gc and finalize
You can request garbage collection with `System.gc();`. But the request is not guaranteed to be carried out by the garbage collector.

The class `Object` has a `finalize()` method. The slide says it runs once and only once before the garbage collector deletes an object.

```java
class Student {

    @Override
    protected void finalize() {
        System.out.println("Object is being garbage collected");
    }

    public static void main(String[] args) {

        Student s1 = new Student();

        s1 = null;

        System.gc();
    }
}
```

### Section: Recommended approach
`finalize()` was traditionally used for cleanup before an object was garbage collected. But the JVM does not guarantee that it runs. Since Java 9, finalization is **deprecated** and is not recommended for modern Java applications.

(The two slides disagree. One says `finalize()` is guaranteed to run once. The next says its execution is not guaranteed. Follow the later and more careful statement: do not rely on it.)

Instead, Java provides `AutoCloseable` and **try-with-resources** for reliable resource management.

```java
class MyResource implements AutoCloseable {

    public void close() {
        System.out.println("Resource closed");
    }
}

public class Main {
    public static void main(String[] args) {

        try (MyResource r = new MyResource()) {
            System.out.println("Using resource");
        }
    }
}
```

(added note) This prints `Using resource` and then `Resource closed`. Java calls `close()` automatically when the `try` block ends.

### Visual (optional)
steps: open resource in `try (...)` → run the block → `close()` is called automatically

### Key terms
| Term | Meaning |
|------|---------|
| `System.gc()` | Requests garbage collection; not guaranteed |
| `finalize()` | Old cleanup hook; deprecated since Java 9 |
| Deprecated | Still exists, but not recommended |
| `AutoCloseable` | An interface for resources that can be closed |
| try-with-resources | A `try (...)` block that closes the resource automatically |

### Flash quiz

1. Does `System.gc();` force garbage collection?
   - A) Yes, always
   - B) No, it only requests it
   - C) Yes, but only for arrays
   - D) It deletes every object
   - answer: B
   - why: The slide says garbage collection requested by `System.gc()` is not guaranteed to be executed.

2. Why is `finalize()` not recommended?
   - A) It is too fast
   - B) It cannot print
   - C) Its execution is not guaranteed and it is deprecated since Java 9
   - D) It is a keyword
   - answer: C
   - why: The JVM does not guarantee it will run, and finalization has been deprecated since Java 9.

3. What does Java recommend for reliable resource management?
   - A) `System.gc()`
   - B) `AutoCloseable` and try-with-resources
   - C) `finalize()`
   - D) `null`
   - answer: B
   - why: The slide names `AutoCloseable` and try-with-resources.

4. In the try-with-resources example, which method does Java call when the block ends?
   - A) `finalize()`
   - B) `main()`
   - C) `open()`
   - D) `close()`
   - answer: D
   - why: `MyResource` implements `AutoCloseable`, and Java calls its `close()` method automatically at the end of the `try` block.

---

## L38 · Trace the Memory

- type: LAB
- slug: 38-trace-the-memory
- minutes: 7
- xp: 25
- source pages: 106–120
- practises: L35, L36, L37
- goal: Decide which objects are live or dead, and which memory mode each item uses.

### Brief
Read the code and track every object and reference. This shows when an object becomes a candidate for garbage collection. (The code is an added example, based on the `Student` slide.)

### Starter
```java
class Student {
    String name;
}

public class Trace {
    public static void main(String[] args) {
        Student a = new Student();   // line 1
        a.name = "Amal";
        Student b = new Student();   // line 2
        b.name = "Bimal";
        Student c = b;               // line 3
        b = null;                    // line 4
        a = null;                    // line 5
    }
}
```

### Tasks
1. After line 3, how many `Student` objects exist and which variables refer to each?
2. After line 4, is the "Bimal" object live or dead?
3. After line 5, which object is dead?
4. Say where the three variables `a`, `b`, `c` and the two objects live: stack or heap.
5. Say which mode of object management (static, stack-based, heap-based) creates the `Student` objects.

### Expected result
Clear answers for all five questions, with a one-line reason each.

### Hints
1. A shallow copy such as `c = b;` makes two variables refer to one object.
2. An object is dead only when no variable refers to it.
3. Objects are created with `new`.

### Solution
```text
1. Two objects. "Amal" is referenced by a. "Bimal" is referenced by b and c.
2. Live. c still refers to it.
3. The "Amal" object. After line 5 nothing refers to it.
4. The variables a, b and c (references) are in stack memory. The two Student objects are in heap space.
5. Heap-based (free) mode, because the objects are created on request with new.
```
`c = b;` copies the address, so the "Bimal" object has two references. Setting `b` to `null` removes one, but `c` keeps it live. Setting `a` to `null` removes the only reference to "Amal", so it is dead and the garbage collector can reclaim it.
