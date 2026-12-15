---
module: Softwear Construction
module_slug: softwear-construction
lesson: Chapter03
lesson_slug: chapter03
lesson_title: Input/Output, Error Handling and Parsing Textual Formats
chapter_number: 3
source: class material/Softwear Construction/Chapter03_IO_error_handling_and_parsing_textual_formats.pdf
source_pages: 63
sub_lesson_count: 28
created: 2026-12-16
---

# Ch3 · Input/Output, Error Handling and Parsing Textual Formats

## Overview
This chapter shows how a Java program takes data in and sends data out: command-line arguments, files and the different kinds of streams. It then covers program errors and Java exceptions (try, catch, finally, throws, throw), and finally text processing: regular expressions with `Pattern` and `Matcher`, and parsing XML with SAX and DOM. After it, you can read input from the command line and from files, handle failures safely, find patterns in text, and explain how XML is parsed.

Note: the PDF is a lecture slide deck (adapted from slides by Dr. (Mrs.) J. Jananie, University of Jaffna) with 63 slides, for EC5080 Software Construction. Many slides are code screenshots. The planner has 28 sub-lessons, more than the usual 8 to 16, because the deck covers many separate ideas. Each page still teaches one idea. All code is Java. The slide title mentions HTML and JSON, but the slides only teach XML (SAX and DOM). The planner follows the slides and does not add HTML or JSON content.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | Command-Line Arguments         | LESSON | 6   | 15 | 2–4          | 01-command-line-arguments |
| L2  | Argument Conventions           | LESSON | 5   | 12 | 5            | 02-argument-conventions |
| L3  | Read Your Arguments            | LAB    | 6   | 22 | 3–5          | 03-read-your-arguments |
| L4  | Files and Streams              | LESSON | 5   | 12 | 6–9          | 04-files-and-streams |
| L5  | Text and Binary Files          | LESSON | 5   | 12 | 10–11        | 05-text-and-binary-files |
| L6  | The File Class and Paths       | LESSON | 6   | 15 | 12–13, 21    | 06-the-file-class-and-paths |
| L7  | Byte Streams                   | LESSON | 6   | 15 | 14–16        | 07-byte-streams |
| L8  | Character Streams              | LESSON | 5   | 12 | 17–18        | 08-character-streams |
| L9  | Buffered Streams               | LESSON | 6   | 15 | 19–20        | 09-buffered-streams |
| L10 | Pick the Right Stream          | LAB    | 7   | 25 | 14–20        | 10-pick-the-right-stream |
| L11 | Types of Errors                | LESSON | 6   | 15 | 22–25        | 11-types-of-errors |
| L12 | Compile-Time and Run-Time      | LESSON | 5   | 12 | 26–27        | 12-compile-time-and-run-time |
| L13 | Try and Catch                  | LESSON | 7   | 15 | 28–29, 37–39 | 13-try-and-catch |
| L14 | The Exception Hierarchy        | LESSON | 5   | 12 | 30, 32       | 14-the-exception-hierarchy |
| L15 | Many Catches and Finally       | LESSON | 6   | 15 | 36, 39–40    | 15-many-catches-and-finally |
| L16 | The throws Clause              | LESSON | 6   | 15 | 31, 33–34    | 16-the-throws-clause |
| L17 | Throw Your Own Exception       | LESSON | 7   | 15 | 35, 41       | 17-throw-your-own-exception |
| L18 | Handle Bad Input               | LAB    | 8   | 28 | 28–41        | 18-handle-bad-input |
| L19 | What Is a Regex                | LESSON | 5   | 12 | 42–44        | 19-what-is-a-regex |
| L20 | Pattern and Matcher            | LESSON | 7   | 15 | 45–48        | 20-pattern-and-matcher |
| L21 | Regex Building Blocks          | LESSON | 6   | 15 | 49–51        | 21-regex-building-blocks |
| L22 | Quantifiers                    | LESSON | 6   | 15 | 52–53        | 22-quantifiers |
| L23 | Write Your Own Regex           | LAB    | 8   | 28 | 49–53        | 23-write-your-own-regex |
| L24 | Capturing Groups               | LESSON | 7   | 15 | 54–56        | 24-capturing-groups |
| L25 | Structured Data and XML        | LESSON | 6   | 15 | 57–59        | 25-structured-data-and-xml |
| L26 | SAX Events                     | LESSON | 5   | 12 | 58, 60       | 26-sax-events |
| L27 | The DOM Tree                   | LESSON | 7   | 15 | 58, 61–63    | 27-the-dom-tree |
| L28 | Read an XML Tree               | LAB    | 7   | 25 | 57–63        | 28-read-an-xml-tree |

---

## L1 · Command-Line Arguments

- type: LESSON
- slug: 01-command-line-arguments
- minutes: 6
- xp: 15
- source pages: 2–4
- goal: After this page you can read command-line arguments in `main` and convert them to numbers.

### Intro
This chapter has three big parts: command-line arguments, files and streams, and errors and exceptions. We start with the simplest way to give a program input: the command line.

### Section: What a command-line argument is
A command-line argument is a value you pass to a program at the time you run it. The program can receive the values from the console and use them as input.

In Java, the arguments arrive in the `String[] args` parameter of `main`. `args.length` tells you how many there are.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Number of arguments: " + args.length);

        for (String arg : args) {
            System.out.println(arg);
        }
    }
}
```

### Section: Arguments are Strings
Every argument is stored as a `String`. If you need a number, you must convert it. This conversion is called parsing.

```java
int age = Integer.parseInt(args[0]);
double salary = Double.parseDouble(args[1]);
```

`Integer.parseInt` turns text into an `int`. `Double.parseDouble` turns text into a `double`.

### Section: Trace the example (added example)
If you run `java Main 25 5000.50`, then `args.length` is `2`, `args[0]` is the text `"25"` and `args[1]` is the text `"5000.50"`. After parsing, `age` is the number `25` and `salary` is the number `5000.5`.

### Visual (optional)
steps: `java Main 25 5000.50` → `args[0]` = "25", `args[1]` = "5000.50" (both String) → `parseInt` / `parseDouble` → `int age`, `double salary`

### Key terms
| Term | Meaning |
|------|---------|
| Command-line argument | A value passed to a program when it is run. |
| `args` | The `String[]` parameter of `main` that holds the arguments. |
| Parsing | Converting a String into another type, such as a number. |

### Flash quiz

1. Where does a Java program receive its command-line arguments?
   - A) In a global variable called `input`
   - B) In the `String[] args` parameter of `main`
   - C) In the return value of `main`
   - D) In a file called `args.txt`
   - answer: B
   - why: The arguments passed at run time arrive as an array of Strings in the `args` parameter of `main`.

2. What is the type of every command-line argument?
   - A) `int`
   - B) `double`
   - C) `String`
   - D) `char`
   - answer: C
   - why: Arguments are always stored as `String`. You convert them if you need another type.

3. Which line turns the first argument into an `int`?
   - A) `int age = args[0];`
   - B) `int age = Integer.parseInt(args[0]);`
   - C) `int age = Double.parseDouble(args[0]);`
   - D) `int age = args.length;`
   - answer: B
   - why: `Integer.parseInt` parses a String into an `int`. Assigning a String directly to an `int` is a type error.

4. What does `args.length` give you?
   - A) The length of the first argument
   - B) The number of characters in all arguments
   - C) The number of arguments passed
   - D) The index of the last argument
   - answer: C
   - why: `args` is an array, so `args.length` is the number of elements, which is the number of arguments.

---

## L2 · Argument Conventions

- type: LESSON
- slug: 02-argument-conventions
- minutes: 5
- xp: 12
- source pages: 5
- goal: After this page you can tell the four common kinds of command-line arguments apart.

### Intro
Programs do not take arguments in a random way. There are common habits, called conventions. If you follow them, other people can use your program without surprise.

### Section: The four conventions
- A word argument is a simple value passed to the program, such as a file name.
- Verbose mode shows detailed information about what the program does.
- An argument with a value is an option followed by a required value.
- A flag is a switch that turns a feature on or off. It needs no value.

```text
java Main input.txt output.txt
java Main --verbose
java Main -v
java Main --file data.txt
java Main -n 100
java Main --debug
java Main --help
```

### Section: Value or no value
Compare `--file data.txt` with `--debug`. The first needs a value (`data.txt`). The second is only a switch. `-v` and `--verbose` are two spellings of the same verbose option.

### Visual (optional)
table: columns CONVENTION | DESCRIPTION | EXAMPLE, rows: Word Argument | A simple value passed to the program | `java Main input.txt output.txt`; Verbose Mode | Displays detailed execution information | `java Main --verbose` or `-v`; Argument with Value | An option followed by a required value | `java Main --file data.txt`, `-n 100`; Flag | A switch that enables/disables a feature; no value required | `java Main --debug`, `--help`, `-v`

### Key terms
| Term | Meaning |
|------|---------|
| Word argument | A plain value such as a file name. |
| Verbose mode | An option that prints detailed execution information (`--verbose` or `-v`). |
| Argument with value | An option followed by a required value, such as `-n 100`. |
| Flag | A switch that enables or disables a feature and needs no value. |

### Flash quiz

1. Which command uses an argument with a value?
   - A) `java Main --debug`
   - B) `java Main --help`
   - C) `java Main --file data.txt`
   - D) `java Main -v`
   - answer: C
   - why: `--file` is followed by the required value `data.txt`. The others are switches with no value.

2. What is a flag?
   - A) A switch that enables or disables a feature and needs no value
   - B) A required file name
   - C) A number that must be parsed
   - D) A kind of exception
   - answer: A
   - why: A flag such as `--debug` only turns something on or off.

3. What does verbose mode do?
   - A) Hides all output
   - B) Displays detailed execution information
   - C) Deletes temporary files
   - D) Compiles the program again
   - answer: B
   - why: Verbose mode (`--verbose` or `-v`) shows detailed information about what the program is doing.

4. In `java Main input.txt output.txt`, what are `input.txt` and `output.txt`?
   - A) Flags
   - B) Verbose options
   - C) Word arguments
   - D) Exceptions
   - answer: C
   - why: They are simple values passed to the program, which the PDF calls word arguments.

---

## L3 · Read Your Arguments

- type: LAB
- slug: 03-read-your-arguments
- minutes: 6
- xp: 22
- source pages: 3–5
- practises: L1, L2
- goal: Write a program that reads a name and an age from the command line and understands a `-v` flag.

### Brief
You will write a small program that reads command-line arguments. It must print how many arguments it got, parse the age as a number, and print extra details only when the flag `-v` is given.

### Starter
```java
public class Greeter {
    public static void main(String[] args) {
        // TODO
    }
}
```

### Tasks
1. Print `Number of arguments: ` followed by `args.length`.
2. Treat `args[0]` as a name (a word argument) and `args[1]` as an age. Convert the age with `Integer.parseInt`.
3. Print `Hello <name>, you are <age>`.
4. If `args.length` is 3 and `args[2]` equals `-v`, also print `Verbose mode is on`. (Use `args[2].equals("-v")`.)

### Expected result
Running `java Greeter Nimal 21 -v` prints:
```text
Number of arguments: 3
Hello Nimal, you are 21
Verbose mode is on
```
Running `java Greeter Nimal 21` prints the first two lines only.

### Hints
1. Arguments are Strings. Only the age needs parsing.
2. Check `args.length` before you read `args[2]`, or the array index will be out of range.

### Solution
```java
public class Greeter {
    public static void main(String[] args) {
        System.out.println("Number of arguments: " + args.length);

        String name = args[0];
        int age = Integer.parseInt(args[1]);
        System.out.println("Hello " + name + ", you are " + age);

        if (args.length == 3 && args[2].equals("-v")) {
            System.out.println("Verbose mode is on");
        }
    }
}
```
`args[0]` is used as a plain String. `args[1]` is parsed to an `int`. The `-v` flag is a switch with no value, so we only test whether it is present. (added example: the whole solution is a new example built from the slide ideas.)

---

## L4 · Files and Streams

- type: LESSON
- slug: 04-files-and-streams
- minutes: 5
- xp: 12
- source pages: 6–9
- goal: After this page you can explain what a stream is and why programs use files for input and output.

### Intro
In Java, files and streams are used to store, read and write data permanently, or to transfer data between programs and devices.

### Section: What files are used for
Files can store Java classes and programs, pictures, music and videos. You can also use files to store the input and output of a program.

### Section: What a stream is
A stream is a flow of input or output data. The data can be characters, numbers or bytes. Streams are implemented as objects of special stream classes. Two you already know are the class `Scanner` and the object `System.out`.

An input stream carries data into the program (from a keyboard or a disc). An output stream carries data out of the program (to a monitor or a hard disk).

### Section: Why use files for I/O
Keyboard input and screen output deal with temporary data. When the program ends, the data is gone. Data in a file remains after the program ends. It can be used the next time the program runs, or by another program.

### Visual (optional)
diagram: Keyboard and Compact disc with arrows labelled "Input stream" into a box "Program"; from Program, arrows labelled "Output stream" to Monitor and Hard disk.

### Key terms
| Term | Meaning |
|------|---------|
| Stream | A flow of input or output data (characters, numbers or bytes). |
| Input stream | A stream that carries data into a program. |
| Output stream | A stream that carries data out of a program. |
| I/O | Input/Output: reading data from a source and writing data to a destination. |

### Flash quiz

1. What is a stream?
   - A) A flow of input or output data
   - B) A Java keyword for loops
   - C) A type of compiler error
   - D) A file that cannot be edited
   - answer: A
   - why: A stream is a flow of input or output data, such as characters, numbers or bytes.

2. Why use a file for output instead of only the screen?
   - A) Files run faster than the screen
   - B) Screen output cannot contain text
   - C) Data in a file remains after the program ends
   - D) Files do not need a program to read them
   - answer: C
   - why: Screen output is temporary. File data stays and can be used the next time or by another program.

3. Which is an output stream in the diagram?
   - A) Keyboard to program
   - B) Compact disc to program
   - C) Program to monitor
   - D) Program to compiler
   - answer: C
   - why: Output streams carry data out of the program, for example to the monitor or the hard disk.

4. Which of these is an example of a stream object from the slides?
   - A) `System.out`
   - B) `args`
   - C) `parseInt`
   - D) `main`
   - answer: A
   - why: The slides give the class `Scanner` and the object `System.out` as examples of streams.

---

## L5 · Text and Binary Files

- type: LESSON
- slug: 05-text-and-binary-files
- minutes: 5
- xp: 12
- source pages: 10–11
- goal: After this page you can tell a text file from a binary file.

### Intro
All data in files is stored as binary digits, a long series of zeros and ones. But Java treats files in two groups: text files and binary files.

### Section: Text files
Files treated as a sequence of characters are called text files. Java program source code is an example. You can view and edit a text file with a text editor.

### Section: Binary files
All other files are called binary files, for example movie and music files. You need a specialized program to access them.

In the slide picture, a text file stores the number `12345` as the separate characters 1, 2, 3, 4, 5. A binary file stores `12345` as one number.

### Section: Compare them
```text
Text file            Binary file
Human-readable       Not human-readable
Stores characters    Stores raw bytes
Editable in Notepad  Requires special software
Example: .txt, .java Example: .jpg, .mp3, .pdf
```

### Visual (optional)
table: columns TEXT FILE | BINARY FILE, four rows as in the block above.

### Key terms
| Term | Meaning |
|------|---------|
| Text file | A file treated as a sequence of characters; human-readable. |
| Binary file | Any other file; stores raw bytes and needs special software. |

### Flash quiz

1. Which file is a text file?
   - A) `photo.jpg`
   - B) `song.mp3`
   - C) `Main.java`
   - D) `report.pdf`
   - answer: C
   - why: `.java` source code is a sequence of characters. `.jpg`, `.mp3` and `.pdf` are binary files.

2. What does a binary file store?
   - A) Raw bytes
   - B) Only letters
   - C) Only comments
   - D) Only file names
   - answer: A
   - why: Binary files store raw bytes and are not human-readable.

3. Which is true of text files?
   - A) They cannot be edited
   - B) They need special software
   - C) They store pictures only
   - D) They are human-readable and can be edited in Notepad
   - answer: D
   - why: Text files store characters, so a text editor can show and edit them.

4. How is data stored in all files at the lowest level?
   - A) As binary digits (zeros and ones)
   - B) As Java objects
   - C) As Strings only
   - D) As compiler messages
   - answer: A
   - why: The slides say all data in files is stored as binary digits.

---

## L6 · The File Class and Paths

- type: LESSON
- slug: 06-the-file-class-and-paths
- minutes: 6
- xp: 15
- source pages: 12–13, 21
- goal: After this page you can create a `File` object and explain absolute and relative paths.

### Intro
Before you read a file, you need a way to name it. Java uses the `File` class for that.

### Section: The File class
The `File` class represents a file name in a general way. A `File` object represents the path and name of a file. It does not mean the actual file is opened or loaded into memory.

`new File("treasure.txt")` is not simply a String. It is an object that knows it is supposed to name a file. It only stores information about the file name and location, and gives you methods to work with files.

```java
File file = new File("treasure.txt");
```

### Section: What a File object can do
- check whether the file exists: `exists()`
- get the file name: `getName()`
- get the file path: `getPath()`
- create a new file: `createNewFile()`
- delete a file: `delete()`

### Section: Paths
A path is either relative or absolute. An absolute path always contains the root element and the complete directory list needed to find the file. A relative path must be combined with another path to access a file.

### Visual (optional)
caption: "A File object is a name tag, not the file itself."

### Key terms
| Term | Meaning |
|------|---------|
| `File` | A class that represents the path and name of a file. |
| Absolute path | A path with the root element and the full directory list. |
| Relative path | A path that must be combined with another path to find a file. |

### Flash quiz

1. What does `new File("treasure.txt")` do?
   - A) Opens the file and loads it into memory
   - B) Creates an object that represents the file name and location
   - C) Deletes the file
   - D) Reads the first line of the file
   - answer: B
   - why: A `File` object only stores the name and location. It does not open or load the file.

2. Which method checks whether a file exists?
   - A) `getName()`
   - B) `delete()`
   - C) `getPath()`
   - D) `exists()`
   - answer: D
   - why: `exists()` returns whether the file exists. The others get information or delete.

3. What is an absolute path?
   - A) A path that always contains the root element and the complete directory list
   - B) A path with only a file name
   - C) A path that must be combined with another path
   - D) A path to a binary file only
   - answer: A
   - why: An absolute path has everything needed to locate the file.

4. Which method creates a new file?
   - A) `createNewFile()`
   - B) `exists()`
   - C) `getName()`
   - D) `parseInt()`
   - answer: A
   - why: `createNewFile()` creates a new file. `exists()` and `getName()` only inspect.

---

## L7 · Byte Streams

- type: LESSON
- slug: 07-byte-streams
- minutes: 6
- xp: 15
- source pages: 14–16
- goal: After this page you can say when to use byte streams and read a file with `FileInputStream`.

### Intro
Java has three kinds of streams: byte streams, character streams and buffered streams. I/O means reading data from a source and writing data to a destination. Input reads data into a program. Output sends data out of a program. We start with byte streams.

### Section: When to use byte streams
Byte streams handle binary data (data stored as bytes). They suit images (`.jpg`, `.png`), audio (`.mp3`), videos (`.mp4`), PDF files and executable files.

### Section: The main classes
- Input: `InputStream` (an abstract class) and `FileInputStream`
- Output: `OutputStream` (an abstract class) and `FileOutputStream`

### Section: Read bytes from a file
`read()` returns one byte at a time as an `int`. It returns `-1` at the end of the file. Close the stream when you finish.

```java
FileInputStream input = new FileInputStream("image.jpg");

int data;

while ((data = input.read()) != -1) {
    System.out.print(data);
}

input.close();
```

### Visual (optional)
table: columns DIRECTION | ABSTRACT CLASS | FILE CLASS, rows: Input | `InputStream` | `FileInputStream`; Output | `OutputStream` | `FileOutputStream`

### Key terms
| Term | Meaning |
|------|---------|
| Byte stream | A stream that handles binary data as bytes. |
| `FileInputStream` | Reads bytes from a file. |
| `FileOutputStream` | Writes bytes to a file. |
| `-1` | The value `read()` returns at the end of the stream. |

### Flash quiz

1. Which files suit byte streams?
   - A) Images, audio and PDF files
   - B) Only `.txt` files
   - C) Only Java source code
   - D) Only `.csv` files
   - answer: A
   - why: Byte streams handle binary data such as images, audio, video, PDFs and executables.

2. What does `read()` return at the end of the file?
   - A) `0`
   - B) `-1`
   - C) `null`
   - D) `true`
   - answer: B
   - why: The loop `while ((data = input.read()) != -1)` stops when `read()` returns `-1`.

3. Which class writes bytes to a file?
   - A) `InputStream`
   - B) `FileInputStream`
   - C) `FileOutputStream`
   - D) `FileReader`
   - answer: C
   - why: `FileOutputStream` is the file output class for byte streams.

4. What should you do when you finish with a stream?
   - A) Call `close()`
   - B) Call `main()`
   - C) Call `parseInt()`
   - D) Nothing; Java never needs it
   - answer: A
   - why: The example ends with `input.close();` to close the stream.

---

## L8 · Character Streams

- type: LESSON
- slug: 08-character-streams
- minutes: 5
- xp: 12
- source pages: 17–18
- goal: After this page you can read a text file with `FileReader`.

### Intro
Character streams are for text. They are designed for reading and writing text files such as `.txt`, `.java` and `.csv`.

### Section: Why character streams
The Java platform stores character values using Unicode conventions. Character stream I/O automatically translates this internal format to and from the local character set.

### Section: The main classes
- Input: `Reader` and `FileReader`
- Output: `Writer` and `FileWriter`

### Section: Read characters from a file
This looks like the byte example, but we cast the value to `char` to print it as a character.

```java
FileReader reader = new FileReader("data.txt");

int character;

while ((character = reader.read()) != -1) {
    System.out.print((char) character);
}

reader.close();
```

### Visual (optional)
table: columns DIRECTION | ABSTRACT CLASS | FILE CLASS, rows: Input | `Reader` | `FileReader`; Output | `Writer` | `FileWriter`

### Key terms
| Term | Meaning |
|------|---------|
| Character stream | A stream for reading and writing text data. |
| Unicode | The convention Java uses to store character values. |
| `FileReader` | Reads characters from a text file. |
| `FileWriter` | Writes characters to a text file. |

### Flash quiz

1. Which stream type is made for text files?
   - A) Byte stream
   - B) Character stream
   - C) Binary stream
   - D) Image stream
   - answer: B
   - why: Character streams handle text data such as `.txt`, `.java` and `.csv`.

2. Which class reads characters from a file?
   - A) `FileInputStream`
   - B) `FileWriter`
   - C) `OutputStream`
   - D) `FileReader`
   - answer: D
   - why: `FileReader` is the file input class for character streams.

3. Why does the example write `(char) character`?
   - A) `read()` returns an `int`, so we cast it to print it as a character
   - B) To close the file
   - C) To convert it to a binary number
   - D) To skip the first character
   - answer: A
   - why: `read()` returns an `int`. Casting to `char` prints the actual character.

4. What does character stream I/O do automatically?
   - A) Compresses the file
   - B) Deletes blank lines
   - C) Encrypts the text
   - D) Translates between Java's internal Unicode format and the local character set
   - answer: D
   - why: The slides say it automatically translates the internal format to and from the local character set.

---

## L9 · Buffered Streams

- type: LESSON
- slug: 09-buffered-streams
- minutes: 6
- xp: 15
- source pages: 19–20
- goal: After this page you can wrap a stream in a buffered stream and read a whole line.

### Intro
Reading one byte or one character at a time is slow. Buffered streams fix this.

### Section: What a buffer does
Buffered streams improve performance by using a temporary memory area called a buffer. Instead of reading or writing one byte or character at a time, they read or write a block of data.

### Section: The four buffered classes
They wrap unbuffered streams:
- `BufferedInputStream` and `BufferedOutputStream` create buffered byte streams.
- `BufferedReader` and `BufferedWriter` create buffered character streams.

```java
BufferedInputStream input =
    new BufferedInputStream(
        new FileInputStream("data.txt"));

BufferedReader reader =
    new BufferedReader(
        new FileReader("data.txt"));

String line = reader.readLine(); //allows reading a complete line at once
```

### Section: Read a line
`readLine()` on a `BufferedReader` reads a complete line at once.

### Visual (optional)
steps: `new FileReader("data.txt")` → wrapped by `new BufferedReader(...)` → `readLine()` returns one whole line

### Key terms
| Term | Meaning |
|------|---------|
| Buffer | A temporary memory area used to read or write a block of data. |
| Buffered stream | A stream that wraps another stream and uses a buffer. |
| `readLine()` | A `BufferedReader` method that reads a complete line. |

### Flash quiz

1. Why use a buffered stream?
   - A) It improves performance by reading or writing blocks of data
   - B) It makes binary files readable
   - C) It deletes the file after reading
   - D) It converts text to numbers
   - answer: A
   - why: A buffer lets the stream work with a block of data instead of one byte or character at a time.

2. Which class creates a buffered character input stream?
   - A) `BufferedInputStream`
   - B) `BufferedReader`
   - C) `BufferedOutputStream`
   - D) `FileOutputStream`
   - answer: B
   - why: `BufferedReader` and `BufferedWriter` are the buffered character streams.

3. Which method reads a complete line?
   - A) `read()`
   - B) `close()`
   - C) `readLine()`
   - D) `exists()`
   - answer: C
   - why: `readLine()` reads one full line at once.

4. How many buffered stream classes does the PDF list, and what do they do?
   - A) One; it reads lines
   - B) Four; they wrap unbuffered streams
   - C) Two; they replace `File`
   - D) Three; they create files
   - answer: B
   - why: There are four: two for bytes and two for characters, all used to wrap unbuffered streams.

---

## L10 · Pick the Right Stream

- type: LAB
- slug: 10-pick-the-right-stream
- minutes: 7
- xp: 25
- source pages: 14–20
- practises: L7, L8, L9
- goal: Choose the correct stream class for each job and complete a read loop.

### Brief
For each job below, pick a stream class from this chapter. Then finish a loop that reads a text file line by line.

### Starter
```text
Job A: copy the file photo.jpg
Job B: print the characters of notes.txt
Job C: read notes.txt one full line at a time, fast
```

```java
BufferedReader reader = new BufferedReader(new FileReader("notes.txt"));
String line;
// TODO: loop until there are no more lines
reader.close();
```

### Tasks
1. For Job A, name the input class and the output class.
2. For Job B, name the class you would use.
3. For Job C, name the class you would use.
4. Complete the loop so it prints each line. Remember that `readLine()` returns `null` at the end of the file (added example: the slides show `readLine()` but not this end value).

### Expected result
Job A uses byte streams, Job B a character stream, Job C a buffered character stream. The loop prints every line of the file.

### Hints
1. A `.jpg` is a binary file. A `.txt` file is text.
2. A `BufferedReader` wraps a `FileReader`.

### Solution
```text
Job A: FileInputStream and FileOutputStream (byte streams, binary data)
Job B: FileReader (character stream, text data)
Job C: BufferedReader wrapped around FileReader (readLine)
```

```java
BufferedReader reader = new BufferedReader(new FileReader("notes.txt"));
String line;
while ((line = reader.readLine()) != null) {
    System.out.println(line);
}
reader.close();
```
Binary files use byte streams, text files use character streams, and a buffered stream gives you `readLine()` and better performance.

---

## L11 · Types of Errors

- type: LESSON
- slug: 11-types-of-errors
- minutes: 6
- xp: 15
- source pages: 22–25
- goal: After this page you can tell syntax, semantic and logical errors apart.

### Intro
Programs go wrong in different ways. Knowing the type of an error tells you where to look.

### Section: Syntax errors
Syntax errors happen when the rules of the language are not followed. The statement is written in an incorrect format. The compiler can easily detect these errors.

```text
int a = 5
X = (3+5;
Y = 3+*5;
```

### Section: Semantic errors
Semantic errors happen when statements are used incorrectly, even though the syntax is correct. The program can compile, but the meaning of the statement is wrong. Some are detected by the compiler, others appear during execution.

```text
Use of a non-initialized variable:  int i; i++;
Type incompatibility:               int a="hello";
Errors in expressions:              String s="..."; int a=5-s;
Unknown references:                 String x; System.out.println("hello"); String s; s.println();
Array index out of range (dynamic): int [] v = new int [10]; v[10] = 100;
```

### Section: Logical errors
Logical errors happen when the program does not implement the required logic or specification. The program runs successfully but gives incorrect results. They are usually found through testing and debugging.

```text
Non termination:
String s=br.readLine(); while (s!=null){System.out.println(s);}
```
Here `s` is never changed in the loop, so the loop never ends.

### Visual (optional)
table: columns TYPE | CAUSE | EXAMPLE, rows: Syntax | language rules not respected | `int a = 5`; Semantic | statements used wrongly | `int a="hello";`; Logical | specification not respected | loop that never ends

### Key terms
| Term | Meaning |
|------|---------|
| Syntax error | The syntax of the language is not respected. |
| Semantic error | A statement is used improperly, though the syntax is correct. |
| Logical error | The program runs but does not follow the specification. |

### Flash quiz

1. Which line is a syntax error?
   - A) `int a = 5`
   - B) `int[] v = new int[10]; v[10] = 100;`
   - C) `int a = "hello";`
   - D) `while (s != null) { ... }` that never ends
   - answer: A
   - why: The semicolon is missing, so the language rules are broken. That is a syntax error.

2. A program compiles and runs but prints the wrong total. What type of error is it?
   - A) Syntax error
   - B) Logical error
   - C) Compiler error
   - D) Static semantic error
   - answer: B
   - why: The specification is not respected and the program runs. That is a logical error, found by testing.

3. Which is a semantic error?
   - A) `X = (3+5;`
   - B) `Y = 3+*5;`
   - C) `int a = 5`
   - D) `int a = "hello";`
   - answer: D
   - why: The syntax is fine, but a String cannot be stored in an `int`. This is type incompatibility.

4. Why is the loop `while (s!=null){System.out.println(s);}` a logical error?
   - A) It has a missing semicolon
   - B) It never changes `s`, so it never stops
   - C) It uses the wrong type
   - D) It cannot be compiled
   - answer: B
   - why: This is the PDF's "non termination" example. The code is valid but does not do what it should.

---

## L12 · Compile-Time and Run-Time

- type: LESSON
- slug: 12-compile-time-and-run-time
- minutes: 5
- xp: 12
- source pages: 26–27
- goal: After this page you can say which errors are found before the program runs and which are found while it runs.

### Intro
The same errors can also be grouped by when they are detected.

### Section: Compile-time errors
Compile-time errors are detected by the compiler before the program runs. They include syntax errors and static semantic errors. Examples: a missing semicolon, wrong data type usage, undeclared variables.

### Section: Run-time errors
Run-time errors occur while the program is executing. They include dynamic semantic errors and logical errors. Examples: division by zero, accessing an invalid array index, wrong calculation results, a file that does not exist.

The compiler cannot always detect these errors. They require testing and debugging.

### Visual (optional)
table: columns WHEN | INCLUDES | EXAMPLES, rows: Compile time | syntax errors, static semantic errors | missing semicolon, wrong type, undeclared variable; Run time | dynamic semantic errors, logical errors | division by zero, invalid array index, wrong results, missing file

### Key terms
| Term | Meaning |
|------|---------|
| Compile-time error | An error the compiler finds before the program runs. |
| Run-time error | An error that happens while the program is executing. |

### Flash quiz

1. When are compile-time errors detected?
   - A) While the program is executing
   - B) Before the program runs
   - C) Only during testing
   - D) After the program ends
   - answer: B
   - why: The compiler detects them before the program runs.

2. Which is a run-time error?
   - A) A missing semicolon
   - B) An undeclared variable
   - C) Opening a file that does not exist
   - D) Wrong data type usage
   - answer: C
   - why: A missing file only shows up while the program runs. The others are caught by the compiler.

3. Which errors does the compiler usually catch?
   - A) Logical errors
   - B) Syntax errors and static semantic errors
   - C) Division by zero
   - D) Wrong calculation results
   - answer: B
   - why: Compile-time errors include syntax errors and static semantic errors.

4. How are run-time errors usually found?
   - A) By testing and debugging
   - B) By the compiler alone
   - C) By renaming variables
   - D) By closing the program
   - answer: A
   - why: The compiler cannot always detect them, so they require testing and debugging.

---

## L13 · Try and Catch

- type: LESSON
- slug: 13-try-and-catch
- minutes: 7
- xp: 15
- source pages: 28–29, 37–39
- goal: After this page you can use `try` and `catch` so a program keeps running after an error.

### Intro
An error at run time stops your program, unless you handle it. Java reports such errors as exceptions.

### Section: What happens without handling
This program tries to parse the text `"OK"` as a number.

```java
public class TestException {
    public static void main(String[] args) {
        int falseNumber = Integer.parseInt("OK");
        System.out.println("this println statement is not executed");
    }
}
```
It stops with an error message, and the `println` line never runs:
```text
Exception in thread "main" java.lang.NumberFormatException: For input string: "OK"
at java.lang.NumberFormatException.forInputString(NumberFormatException.java:48)
at java.lang.Integer.parseInt(Integer.java:468)
at java.lang.Integer.parseInt(Integer.java:518)
at TestException.main(TestException.java:3)
```
The first line names the exception and the reason. The last line shows where in your code it happened (`TestException.java:3`).

### Section: Handle it with try-catch
Put the risky code in a `try` block. Put the handling code in a `catch` block for the exception type.

```java
try {
    // Code that may cause an exception
} catch (ExceptionType e) {
    // Code to handle the exception
}
```

```java
public class Test {
    public static void main(String[] args) {

        try {
            int num = Integer.parseInt("ABC");
            System.out.println(num);
        } catch (NumberFormatException e) {
            System.out.println("Invalid number.");
        }

        System.out.println("Program continues...");
    }
}
```
Output: `Invalid number.` then `Program continues...`. The program does not stop.

### Section: Another example
```java
try {
    int number = 10 / 0;   // Error occurs here
    System.out.println(number);
}
catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
}

System.out.println("Program continues...");
```
As soon as the error occurs, Java jumps to the `catch` block. The `println(number)` line is skipped.

### Section: The parts
- try-block: the statements that run under the control of the following catch clauses.
- catch-block: the statements that run if a statement in the try-block throws an exception of the type in that catch clause.

### Visual (optional)
steps: `try` runs → exception happens → jump to matching `catch` → program continues after the block

### Key terms
| Term | Meaning |
|------|---------|
| Exception | An error that happens while the program runs. |
| `try` block | The code that may cause an exception. |
| `catch` block | The code that handles an exception of a given type. |
| `NumberFormatException` | Thrown when a String cannot be parsed as a number. |
| `ArithmeticException` | Thrown here by division by zero. |

### Flash quiz

1. What does `Integer.parseInt("ABC")` cause?
   - A) A compile-time error
   - B) A `NumberFormatException` at run time
   - C) The value `0`
   - D) A `NullPointerException`
   - answer: B
   - why: The text is not a number, so the program throws `NumberFormatException` while running.

2. In `try { int n = 10 / 0; System.out.println(n); } catch (ArithmeticException e) {...}`, what happens to the `println`?
   - A) It prints `0`
   - B) It prints `10`
   - C) It is skipped because the exception jumps to the catch block
   - D) It runs twice
   - answer: C
   - why: Once the exception occurs, Java leaves the try-block and runs the matching catch block.

3. Where do you put code that may cause an exception?
   - A) In the `catch` block
   - B) In the `try` block
   - C) In the method name
   - D) In a comment
   - answer: B
   - why: The try-block holds the risky statements. The catch-block holds the handling code.

4. In the `"ABC"` example, what prints after the catch block finishes?
   - A) Nothing; the program has ended
   - B) A stack trace
   - C) `Invalid number.` again
   - D) `Program continues...`
   - answer: D
   - why: The exception was handled, so the statement after the try-catch still runs.

---

## L14 · The Exception Hierarchy

- type: LESSON
- slug: 14-the-exception-hierarchy
- minutes: 5
- xp: 12
- source pages: 30, 32
- goal: After this page you can place the common exceptions in the Java exception tree.

### Intro
Exceptions are classes, and they form a family tree. Knowing the tree helps you choose the right type in a `catch`.

### Section: The tree
All exceptions come from `Throwable`. It has two branches:
- `Error` (for example `VirtualMachineError`, which has the child `OutOfMemoryError`)
- `Exception`, which splits into `IOException` (with child `FileNotFoundException`) and `RuntimeException` (with children such as `NullPointerException`, `ArrayIndexOutOfBoundsException` and `NumberFormatException`)

```text
Throwable
├── Error
│   └── VirtualMachineError
│       └── OutOfMemoryError
└── Exception
    ├── IOException
    │   └── FileNotFoundException
    └── RuntimeException
        ├── NullPointerException
        ├── ArrayIndexOutOfBoundsException
        └── NumberFormatException
```

### Section: The most common exceptions
- `NullPointerException`
- `ArrayIndexOutOfBoundsException`
- `IOException`
- `FileNotFoundException`
- `NumberFormatException`

(The slide diagram spells one name as `ArrayIndexOutOfBoundException`. The correct class name is `ArrayIndexOutOfBoundsException`, as on the list slide.)

### Visual (optional)
tree: the diagram above, with `Error` and `Exception` as the two main branches under `Throwable`.

### Key terms
| Term | Meaning |
|------|---------|
| `Throwable` | The top class of everything that can be thrown. |
| `Error` | The branch for serious problems such as `OutOfMemoryError`. |
| `Exception` | The branch for problems a program can handle. |
| `IOException` | An input/output problem; parent of `FileNotFoundException`. |
| `RuntimeException` | Parent of `NullPointerException`, `ArrayIndexOutOfBoundsException` and `NumberFormatException`. |

### Flash quiz

1. Which class is at the top of the exception tree?
   - A) `Exception`
   - B) `Error`
   - C) `Throwable`
   - D) `IOException`
   - answer: C
   - why: `Throwable` is the root. `Error` and `Exception` are its two branches.

2. Which exception is a child of `IOException`?
   - A) `FileNotFoundException`
   - B) `NumberFormatException`
   - C) `NullPointerException`
   - D) `OutOfMemoryError`
   - answer: A
   - why: In the diagram, `FileNotFoundException` sits under `IOException`.

3. `NumberFormatException` belongs under which class?
   - A) `Error`
   - B) `IOException`
   - C) `VirtualMachineError`
   - D) `RuntimeException`
   - answer: D
   - why: It is one of the children of `RuntimeException`, together with `NullPointerException` and `ArrayIndexOutOfBoundsException`.

4. `OutOfMemoryError` is part of which branch?
   - A) `Error`
   - B) `Exception`
   - C) `RuntimeException`
   - D) `IOException`
   - answer: A
   - why: It comes from `VirtualMachineError`, which is under `Error`.

---

## L15 · Many Catches and Finally

- type: LESSON
- slug: 15-many-catches-and-finally
- minutes: 6
- xp: 15
- source pages: 36, 39–40
- goal: After this page you can write a `try` with several `catch` blocks and a `finally` block.

### Intro
One piece of code can fail in more than one way. You can add several `catch` blocks, and a `finally` block for code that must always run.

### Section: The full form
```text
try {
    try-block }
catch (ExceptionClass1 e) {
    catch-block }
catch (ExceptionClass2 e) {
    catch-block }
...
finally {
    finally-block }
```

### Section: What each block does
- try-block: statements that run under the control of the catch clauses.
- catch-block: statements that run if the try-block throws an exception of the type in that clause.
- finally-block: statements that are always executed. They run both when the try-block ends without exceptions and when a catch-block ran.

### Section: Example
```java
try {
    System.out.println(Integer.parseInt(br.readLine()));
}
catch (IOException e1) {
    System.out.println("An IO error occurred.");
}
catch (NumberFormatException e2) {
    System.out.println("The string read does not contain an integer.");
}
finally {
    System.out.println("Block executed.");
}
```
(The slide prints `IOExceptione1` and `NumberFormatExceptione2` because the space before the variable names was lost. They are fixed here to `IOException e1` and `NumberFormatException e2`. `br` is a `BufferedReader`, as on the throw slide.)

If `readLine()` has an I/O problem, the first catch runs. If the text is not a number, the second catch runs. In every case, `Block executed.` prints at the end.

### Visual (optional)
steps: try → (exception? yes: matching catch / no: skip) → finally always runs

### Key terms
| Term | Meaning |
|------|---------|
| Multiple catch | Several catch blocks, one per exception type. |
| `finally` | A block that always runs, with or without an exception. |

### Flash quiz

1. When does a `finally` block run?
   - A) Only when an exception happens
   - B) Only when no exception happens
   - C) Never
   - D) Always
   - answer: D
   - why: It runs after a normal try-block and after a catch-block that handled an exception.

2. In the example, which catch runs if the user types `abc`?
   - A) The `NumberFormatException` catch
   - B) The `IOException` catch
   - C) Both catches
   - D) Neither
   - answer: A
   - why: `abc` is not an integer, so `parseInt` throws `NumberFormatException`.

3. Why would you write two `catch` blocks?
   - A) To run the code twice
   - B) To handle different exception types in different ways
   - C) To skip the try-block
   - D) To avoid using `finally`
   - answer: B
   - why: Each catch clause handles one exception type.

4. If no exception happens in the example, what prints?
   - A) Only `An IO error occurred.`
   - B) Only the number read
   - C) The number read and then `Block executed.`
   - D) Nothing
   - answer: C
   - why: The try-block prints the number, both catches are skipped, and `finally` still runs.

---

## L16 · The throws Clause

- type: LESSON
- slug: 16-the-throws-clause
- minutes: 6
- xp: 15
- source pages: 31, 33–34
- goal: After this page you can pass an exception to the caller with `throws`.

### Intro
There are two ways to handle an exception. You can handle it where it is generated, with `try-catch`. Or you can pass (propagate) it to another method, using the `throws` keyword.

### Section: Declare it in the method header
All Java methods can use the `throws` clause to handle the exceptions generated by the methods they call. The `throws` clause is added to the header of the method definition.

```java
public static void main (String[] args) throws IOException {
    ...
}
```

### Section: Pass it up, catch it later
Here `readFile` does not catch the error. It declares `throws FileNotFoundException`. The caller `main` handles it.

```java
import java.io.*;

public class Test {

    public static void readFile() throws FileNotFoundException {
        FileReader file = new FileReader("data.txt");
    }

    public static void main(String[] args) {

        try {
            readFile();
        } catch (FileNotFoundException e) {
            System.out.println("File not found.");
        }
    }
}
```
If `data.txt` does not exist, `readFile` passes the exception to `main`, and `main` prints `File not found.`.

### Visual (optional)
steps: `readFile()` fails → exception passed up by `throws` → `main` catches it

### Key terms
| Term | Meaning |
|------|---------|
| `throws` | A clause in a method header that passes exceptions to the caller. |
| Propagate | Pass an exception to another method instead of handling it here. |

### Flash quiz

1. What does `throws` do?
   - A) Creates a new exception
   - B) Catches an exception
   - C) Passes the exception to the calling method
   - D) Closes a file
   - answer: C
   - why: `throws` lets the exception propagate to the method that called this one.

2. Where is the `throws` clause written?
   - A) In the header of the method definition
   - B) Inside the catch block
   - C) After the last `}`
   - D) In the import line
   - answer: A
   - why: The slide says it is added to the header of the method definition.

3. In the `readFile` example, who handles `FileNotFoundException`?
   - A) `readFile`
   - B) `main`
   - C) `FileReader`
   - D) The compiler
   - answer: B
   - why: `readFile` only declares the exception. `main` catches it in a try-catch.

4. Which are the two ways to handle an exception?
   - A) Compile it or run it
   - B) Ignore it or delete it
   - C) Parse it or buffer it
   - D) Handle it where it occurs or propagate it with `throws`
   - answer: D
   - why: These are the two possibilities given in the PDF.

---

## L17 · Throw Your Own Exception

- type: LESSON
- slug: 17-throw-your-own-exception
- minutes: 7
- xp: 15
- source pages: 35, 41
- goal: After this page you can create your own exception class and raise it with `throw`.

### Intro
Sometimes the code is valid but the data breaks a rule of your program, such as an age that is too low. You can raise an exception yourself with `throw`.

### Section: The throw statement
`throw` raises an exception at a chosen point. In this example, a number outside 10 to 30 raises a `MyException`. The method must list it in `throws`.

```java
import java.io.*;

public class UseMyException {
    public static void main(String[] args) throws MyException, IOException {

        int min = 10, max = 30;

        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        System.out.println("Input a number between " + min + " and " + max + " included");

        int value = Integer.parseInt(br.readLine());

        if (value < min || value > max)
            throw new MyException("The value is not in the allowed interval");

        System.out.println("The value is in the allowed interval");
    }
}
```
(The slide does not show the class `MyException`. It must be defined like the class in the next section.)

### Section: Make your own exception class
An own exception class extends `Exception` and passes the message to `super`.

```java
class AgeException extends Exception {
    public AgeException(String message) {
        super(message);
    }
}
```

### Section: Use it
```java
public class VoteCheck {
    public static void main(String[] args) {

        int age = 15;

        try {
            if (age < 18) {
                throw new AgeException("Age is not enough for voting");
            }

            System.out.println("You can vote");
        }

        catch (AgeException e) {
            System.out.println(e.getMessage());
        }

        System.out.println("Program continues...");
    }
}
```
Output: `Age is not enough for voting`, then `Program continues...`. `e.getMessage()` returns the text you gave the exception.

### Visual (optional)
steps: `if (age < 18)` → `throw new AgeException("...")` → `catch (AgeException e)` → `e.getMessage()`

### Key terms
| Term | Meaning |
|------|---------|
| `throw` | A statement that raises an exception object. |
| Own exception class | A class that extends `Exception` for your own rule. |
| `getMessage()` | Returns the message stored in the exception. |

### Flash quiz

1. What does `throw new AgeException("...")` do?
   - A) Declares an exception in the header
   - B) Raises an exception at that point
   - C) Catches an exception
   - D) Deletes the exception class
   - answer: B
   - why: `throw` creates and raises the exception object.

2. How do you create your own exception class?
   - A) Extend `Exception` and call `super(message)`
   - B) Extend `File`
   - C) Use `new Exception()` only
   - D) Write it inside `main`
   - answer: A
   - why: `AgeException extends Exception` and passes the message to the parent with `super(message)`.

3. With `age = 15`, what does `VoteCheck` print first?
   - A) `You can vote`
   - B) `Program continues...`
   - C) `15`
   - D) `Age is not enough for voting`
   - answer: D
   - why: `15 < 18`, so the exception is thrown and the catch block prints `e.getMessage()`.

4. What is the difference between `throw` and `throws`?
   - A) None; they are the same
   - B) `throw` is in a method header; `throws` raises an exception
   - C) `throw` raises an exception; `throws` is in the method header
   - D) `throw` closes files; `throws` opens files
   - answer: C
   - why: `throw` is a statement that raises one. `throws` is a header clause that lets exceptions pass to the caller.

---

## L18 · Handle Bad Input

- type: LAB
- slug: 18-handle-bad-input
- minutes: 8
- xp: 28
- source pages: 28–41
- practises: L13, L15, L17
- goal: Make a program that survives bad input and rejects out-of-range numbers.

### Brief
You will read a number from the command line, handle text that is not a number, and reject numbers outside 1 to 100 with your own exception.

### Starter
```java
class RangeException extends Exception {
    // TODO: constructor with a message
}

public class Check {
    public static void main(String[] args) {
        int value = Integer.parseInt(args[0]);
        // TODO
    }
}
```

### Tasks
1. Finish `RangeException` so it extends `Exception` and passes its message to `super`.
2. Put the parse and the range check in a `try` block. If `value` is below 1 or above 100, throw `new RangeException("Out of range")`.
3. Add a `catch` for `NumberFormatException` that prints `Not a number`.
4. Add a `catch` for `RangeException` that prints `e.getMessage()`.
5. Add a `finally` block that prints `Done`.

### Expected result
- `java Check 50` prints `Valid` then `Done`.
- `java Check abc` prints `Not a number` then `Done`.
- `java Check 500` prints `Out of range` then `Done`.

### Hints
1. The parse line belongs inside the `try`, because that is where `NumberFormatException` happens.
2. Use `if (value < 1 || value > 100)` as in the slide example.

### Solution
```java
class RangeException extends Exception {
    public RangeException(String message) {
        super(message);
    }
}

public class Check {
    public static void main(String[] args) {
        try {
            int value = Integer.parseInt(args[0]);
            if (value < 1 || value > 100) {
                throw new RangeException("Out of range");
            }
            System.out.println("Valid");
        }
        catch (NumberFormatException e) {
            System.out.println("Not a number");
        }
        catch (RangeException e) {
            System.out.println(e.getMessage());
        }
        finally {
            System.out.println("Done");
        }
    }
}
```
`parseInt` can throw `NumberFormatException`. The `if` throws our own `RangeException`. Each has its own `catch`, and `finally` always prints `Done`. (added example: this solution is built from the slide ideas.)

---

## L19 · What Is a Regex

- type: LESSON
- slug: 19-what-is-a-regex
- minutes: 5
- xp: 12
- source pages: 42–44
- goal: After this page you can say what pattern matching and a regular expression are.

### Intro
The last part of this chapter is about text. How do you find a phone number, an ID or a word shape inside a long string? You describe it with a pattern.

### Section: Pattern matching
Pattern matching is the process of finding specific text patterns inside a string. A Regular Expression (Regex) is a special sequence of characters used to describe a search pattern.

### Section: Where regex comes from and where it is used
Perl is a server-side language well known for powerful text manipulation, and regular expressions are built into it. Since Java 1.4, Java provides regex support through the `java.util.regex` package. Java's regex syntax is very similar to Perl's.

Regular expressions are widely used in automatic web page generation, input validation, text searching and data extraction.

### Section: Be patient with regex
Regular expressions are not easy to use at first:
- It is a bunch of punctuation, not words.
- The individual pieces are not hard, but it takes practice to put them together correctly.
- Regular expressions form a miniature programming language, different from Java, that needs new thought patterns.
- In Java you cannot just use a regular expression. You first create `Pattern`s and `Matcher`s.

### Visual (optional)
caption: "Regex = a small language for describing text. In Java: Pattern, then Matcher."

### Key terms
| Term | Meaning |
|------|---------|
| Pattern matching | Finding specific text patterns inside a string. |
| Regular expression (regex) | A special sequence of characters that describes a search pattern. |
| `java.util.regex` | The Java package that provides regex support (since Java 1.4). |

### Flash quiz

1. What is a regular expression?
   - A) A sequence of characters that describes a search pattern
   - B) A kind of exception
   - C) A way to open files
   - D) A Java loop
   - answer: A
   - why: A regex is a special sequence of characters used to describe a search pattern.

2. Which package provides regex support in Java?
   - A) `java.io`
   - B) `java.util.regex`
   - C) `java.lang.regex`
   - D) `java.net`
   - answer: B
   - why: Since Java 1.4, regex support is in `java.util.regex`.

3. Which is a common use of regex?
   - A) Compiling Java code
   - B) Input validation and data extraction
   - C) Drawing graphics
   - D) Closing files
   - answer: B
   - why: The slides name input validation, text searching, data extraction and web page generation.

4. What must you create in Java before you can use a regex?
   - A) A `File` and a `Scanner`
   - B) A `Throwable`
   - C) A `Pattern` and a `Matcher`
   - D) A `BufferedReader` only
   - answer: C
   - why: In Java you cannot just use a regular expression. You first create Patterns and Matchers.

---

## L20 · Pattern and Matcher

- type: LESSON
- slug: 20-pattern-and-matcher
- minutes: 7
- xp: 15
- source pages: 45–48
- goal: After this page you can compile a pattern, create a matcher and use `find()`, `matches()` and `start()`/`end()`.

### Intro
Java uses two classes for regex work: `Pattern` and `Matcher`. Both are in `java.util.regex`.

### Section: Make a pattern, then a matcher
First compile the pattern. Then create a matcher for a specific piece of text by sending a message to your pattern.

```java
import java.util.regex.*;

Pattern p = Pattern.compile("[a-z]+");
Matcher m = p.matcher("Now is the time");
```
Neither `Pattern` nor `Matcher` has a public constructor. You create them with methods of the `Pattern` class. The matcher holds both the pattern and the text to which it is applied.

```java
Pattern p = new Pattern();   // Not allowed
Matcher m = new Matcher();   // Not allowed
```

### Section: Matcher methods
- `m.matches()` is true if the pattern matches the entire text string.
- `m.lookingAt()` is true if the pattern matches at the beginning of the text.
- `m.find()` is true if the pattern matches any part of the text.
- After a successful match, `m.start()` returns the index of the first character matched.
- After a successful match, `m.end()` returns the index of the last character matched, plus one.
- If no match was attempted, or it failed, `m.start()` and `m.end()` throw an `IllegalStateException`.

### Section: Example
```java
import java.util.regex.*;

public class RegexTest {
    public static void main(String args[]) {
        String pattern = "[a-z]+";
        String text = "Now is the time";

        Pattern p = Pattern.compile(pattern);
        Matcher m = p.matcher(text);

        while (m.find()) {
            System.out.print(text.substring(m.start(), m.end()) + "*");
        }
    }
}
```
`[a-z]+` means one or more lowercase letters. `find()` runs again each time round the loop and finds the next match. The capital `N` does not match, so the output is `ow*is*the*time*`.

### Visual (optional)
table: columns METHOD | RETURNS TRUE WHEN, rows: `matches()` | pattern matches the entire text; `lookingAt()` | pattern matches at the beginning; `find()` | pattern matches any part

### Key terms
| Term | Meaning |
|------|---------|
| `Pattern` | A compiled regex, made with `Pattern.compile(...)`. |
| `Matcher` | An object that applies a pattern to a specific text. |
| `find()` | Looks for the next match anywhere in the text. |
| `matches()` | True only if the whole text matches. |
| `lookingAt()` | True if the beginning of the text matches. |

### Flash quiz

1. How do you create a `Pattern`?
   - A) `new Pattern()`
   - B) `Pattern.compile("[a-z]+")`
   - C) `Matcher.create()`
   - D) `new Matcher("[a-z]+")`
   - answer: B
   - why: `Pattern` has no public constructor. You use `Pattern.compile`.

2. Which method is true if the pattern matches any part of the text?
   - A) `find()`
   - B) `matches()`
   - C) `lookingAt()`
   - D) `end()`
   - answer: A
   - why: `find()` looks for a match anywhere. `matches()` needs the whole text, `lookingAt()` the beginning.

3. What does `m.end()` return after a successful match?
   - A) The index of the first character matched
   - B) The index of the last character matched, plus one
   - C) The length of the text
   - D) The matched String
   - answer: B
   - why: `end()` is one past the last matched character, which is why `substring(m.start(), m.end())` gives the match.

4. What happens if you call `m.start()` before any successful match?
   - A) It returns `0`
   - B) It returns `-1`
   - C) It throws `IllegalStateException`
   - D) It returns `null`
   - answer: C
   - why: If no match was attempted or it failed, `start()` and `end()` throw an `IllegalStateException`.

---

## L21 · Regex Building Blocks

- type: LESSON
- slug: 21-regex-building-blocks
- minutes: 6
- xp: 15
- source pages: 49–51
- goal: After this page you can read basic patterns and the predefined classes `\d`, `\s` and `\w`.

### Intro
A regex is built from a few small pieces. Learn the pieces and you can read most patterns.

### Section: Basic patterns
```text
Regex        Meaning                   Example matches
abc          Exact sequence            abc
[abc]        One of a, b, or c         a, b, c
[^abc]       Anything except a, b, c   d, x, 1
[a-z]        Any lowercase letter      a, m, z
[A-Za-z0-9]  Any letter or digit       A, b, 5
[A-Za-z]+[0-9]  One or more letters followed by one digit   Java8, A1
abc | xyz    Either abc or xyz         cat|dog
```
(The slide writes the last row's example as `cat|dog`. It is an example of the `|` "or" form.)

### Section: Predefined character classes
These are shortcuts for commonly used character sets.

```text
Regex  Meaning                              Equivalent
.      Any single character except newline  Any character except \n
\d     One digit                            [0-9]
\D     One non-digit                        [^0-9]
\s     One whitespace character             [ \t\n\x0B\f\r]
\S     One non-whitespace character         [^\s]
\w     One word character (letter, digit, _)  [a-zA-Z0-9_]
\W     One non-word character               [^\w]
```

### Section: Backslash in Java strings
Inside a Java String, a backslash is written twice. So the regex `\w` is written `"\\w"`.

```java
import java.util.regex.*;

public class RegexDemo {
    public static void main(String[] args) {
        String text = "Java_17 @2026";

        Pattern p = Pattern.compile("\\w");
        Matcher m = p.matcher(text);

        while (m.find()) {
            System.out.print(m.group() + " ");
        }
    }
}
```
`m.group()` returns the text that matched. `\w` matches one word character at a time. It matches every letter, digit and `_`, but not the space or `@`. Output: `J a v a _ 1 7 2 0 2 6 `.

### Visual (optional)
table: columns REGEX | MEANING, one row per regex in the two tables above.

### Key terms
| Term | Meaning |
|------|---------|
| Character class | A set of characters in `[]`, such as `[a-z]`. |
| `[^...]` | Any character except those listed. |
| `\d` / `\s` / `\w` | Shortcut for a digit / whitespace / word character. |
| `.` | Any single character except newline. |

### Flash quiz

1. What does `[^abc]` match?
   - A) Only a, b or c
   - B) The text `^abc`
   - C) Any character except a, b or c
   - D) Any digit
   - answer: C
   - why: `^` at the start inside `[]` means "not".

2. What does `\d` match?
   - A) One digit
   - B) One letter
   - C) One whitespace character
   - D) Any character
   - answer: A
   - why: `\d` is the same as `[0-9]`.

3. How do you write the regex `\w` in a Java String?
   - A) `"\w"`
   - B) `"/w"`
   - C) `"\\w"`
   - D) `"w"`
   - answer: C
   - why: The backslash must be doubled in a Java string, as in the slide's `Pattern.compile("\\w")`.

4. Which characters does `\w` match in `"Java_17 @2026"`?
   - A) Only letters
   - B) Only digits
   - C) Everything, including the space and `@`
   - D) Letters, digits and `_`, but not the space or `@`
   - answer: D
   - why: A word character is a letter, digit or `_`.

---

## L22 · Quantifiers

- type: LESSON
- slug: 22-quantifiers
- minutes: 6
- xp: 15
- source pages: 52–53
- goal: After this page you can say how many times a pattern must repeat using `?`, `*`, `+` and `{}`.

### Intro
So far each piece matched one character. Quantifiers say how many times a pattern should occur.

### Section: The greedy quantifiers
Let `X` stand for any regex pattern.

```text
Quantifier  Meaning               Example    Matches
X?          0 or 1 occurrence     colou?r    color, colour
X*          0 or more             a*         "", a, aa, aaa
X+          1 or more             a+         a, aa, aaa
X{n}        Exactly n times       \d{4}      2026
X{n,}       n or more times       \d{3,}     123, 1234
X{n,m}      Between n and m times \d{2,4}    12, 123, 1234
```

### Section: Run them all
This program tries each pattern on the same text.

```java
import java.util.regex.*;

public class RegexQuantifierDemo {
    public static void main(String[] args) {
        String text = "color colour aa aaa 1234 12345 12 Java Java8";
        testPattern("colou?r", text);
        testPattern("a*", text);
        testPattern("a+", text);
        testPattern("\\d{4}", text);
        testPattern("\\d{3,}", text);
        testPattern("\\d{2,4}", text);
    }

    public static void testPattern(String pattern, String text) {

        System.out.println("\nPattern: " + pattern);

        Pattern p = Pattern.compile(pattern);
        Matcher m = p.matcher(text);

        while (m.find()) {
            System.out.println("Match: " + m.group());
        }
    }
}
```
For example, `colou?r` finds `color` and `colour`. `\d{4}` finds `1234` and, inside `12345`, another `1234`. `a*` can match zero characters, so it also reports empty matches. (added example: reading of the output)

### Visual (optional)
table: columns QUANTIFIER | MEANING | EXAMPLE | MATCHES, one row per quantifier above.

### Key terms
| Term | Meaning |
|------|---------|
| Quantifier | A symbol that says how many times a pattern should occur. |
| `?` | 0 or 1 time. |
| `*` | 0 or more times. |
| `+` | 1 or more times. |
| `{n,m}` | Between n and m times. |

### Flash quiz

1. Which pattern matches both `color` and `colour`?
   - A) `colo+r`
   - B) `colou?r`
   - C) `colou*r` only
   - D) `colou{2}r`
   - answer: B
   - why: `u?` means zero or one `u`.

2. What is the difference between `a*` and `a+`?
   - A) `a*` needs at least one `a`; `a+` allows none
   - B) There is none
   - C) `a*` allows zero `a`s; `a+` needs at least one
   - D) `a+` matches exactly two
   - answer: C
   - why: `*` is 0 or more. `+` is 1 or more.

3. What does `\d{4}` match?
   - A) Exactly four digits
   - B) Four or more digits
   - C) One to four digits
   - D) The text `d4`
   - answer: A
   - why: `{n}` means exactly n times.

4. Which pattern matches `12`, `123` and `1234`?
   - A) `\d{4}`
   - B) `\d{3,}`
   - C) `\d{2,4}`
   - D) `\d?`
   - answer: C
   - why: `{2,4}` means between 2 and 4 times.

---

## L23 · Write Your Own Regex

- type: LAB
- slug: 23-write-your-own-regex
- minutes: 8
- xp: 28
- source pages: 49–53
- practises: L20, L21, L22
- goal: Write regex patterns for three small jobs and test them with `find()`.

### Brief
For each job, write a regex and then test it in a Java program with `Pattern` and `Matcher`.

### Starter
```java
import java.util.regex.*;

public class RegexLab {
    public static void main(String[] args) {
        String text = "Call 0771234567 or 011234 today. Codes: AB12, xy7, 99.";
        // TODO: use each pattern below and print every match
    }
}
```

### Tasks
1. Pattern 1: match a run of exactly 10 digits.
2. Pattern 2: match letters followed by digits, such as `AB12` or `xy7`. Use `[A-Za-z]` and `[0-9]`.
3. Pattern 3: match any run of 2 to 3 digits.
4. In Java, write a helper `testPattern(String pattern, String text)` that prints each `m.group()`. Remember to double each backslash.

### Expected result
- Pattern 1 finds `0771234567`.
- Pattern 2 finds `AB12` and `xy7`.
- Pattern 3 finds runs such as `077`, `123`, `456` (it splits long digit runs), `011`, `234` and `99`, `12`.

### Hints
1. `{n}` means exactly n times. `{n,m}` means between n and m.
2. For Pattern 2, use `+` after each class.

### Solution
```java
import java.util.regex.*;

public class RegexLab {
    public static void main(String[] args) {
        String text = "Call 0771234567 or 011234 today. Codes: AB12, xy7, 99.";
        testPattern("\\d{10}", text);
        testPattern("[A-Za-z]+[0-9]+", text);
        testPattern("\\d{2,3}", text);
    }

    public static void testPattern(String pattern, String text) {
        System.out.println("\nPattern: " + pattern);
        Matcher m = Pattern.compile(pattern).matcher(text);
        while (m.find()) {
            System.out.println("Match: " + m.group());
        }
    }
}
```
`\d{10}` means exactly ten digits. `[A-Za-z]+[0-9]+` means letters then digits. `\d{2,3}` takes digits in chunks of up to three, so long runs split into several matches. (added example: this lab is new and built from the slide ideas.)

---

## L24 · Capturing Groups

- type: LESSON
- slug: 24-capturing-groups
- minutes: 7
- xp: 15
- source pages: 54–56
- goal: After this page you can pull parts out of a match with `group()` and `group(n)`.

### Intro
Often you do not want the whole match. You want pieces of it, such as the letters and the number inside an ID. Capturing groups do this.

### Section: group()
The `Matcher` class provides `group()` methods to retrieve the text that was matched.
- `m.group()` returns the String matched by the entire pattern. It is the same as `m.group(0)`. It could be an empty string.
- `m.group(n)` returns the String matched by capturing group `n`. It could be an empty string. It is `null` if the pattern as a whole matched but this group matched nothing.
- If `m` did not match, or was not tried, these methods throw an `IllegalStateException`.

```java
String text = "Java2026";

Pattern p = Pattern.compile("[A-Za-z]+[0-9]+");
Matcher m = p.matcher(text);

if (m.find()) {
    System.out.println("group(): " + m.group());
    System.out.println("group(0): " + m.group(0));
}
```
Output: `group(): Java2026` and `group(0): Java2026`.

### Section: Make groups with parentheses
Put part of the pattern in `( )` to make a group. Groups are numbered by their opening parenthesis from left to right, starting at 1.

```java
String text = "Student ID: CE123";

Pattern p = Pattern.compile("(\\w+) (\\w+): (\\w+)(\\d+)");
Matcher m = p.matcher(text);

if (m.find()) {
    System.out.println("Entire match: " + m.group(0));
    System.out.println("Group 1: " + m.group(1));
    System.out.println("Group 2: " + m.group(2));
    System.out.println("Group 3: " + m.group(3));
    System.out.println("Group 4: " + m.group(4));
}
```
```text
Entire match: Student ID: CE123
Group 1: Student
Group 2: ID
Group 3: CE
Group 4: 123
```
Note that the slide's output shows `CE` and `123` as the last two groups. The greedy `\w+` in group 3 would normally take as much as it can, so the real Java output can differ. Group 3 would take `CE12` and group 4 would take `3`, because `\d` is also matched by `\w`. Treat the slide output as the intended idea, and check your own output by running it (added note).

### Visual (optional)
diagram: the text "Student ID: CE123" with brackets labelled group 1, group 2, group 3, group 4 and one bracket around everything labelled group 0.

### Key terms
| Term | Meaning |
|------|---------|
| Capturing group | Part of a pattern in `( )` whose matched text you can retrieve. |
| `group(0)` / `group()` | The text matched by the entire pattern. |
| `group(n)` | The text matched by group number n. |

### Flash quiz

1. What does `m.group()` return?
   - A) The text matched by the entire pattern
   - B) The index of the match
   - C) The first group only
   - D) The pattern
   - answer: A
   - why: `group()` is the same as `group(0)`: the whole match.

2. What is `m.group(1)` for the pattern `(\\w+) (\\w+)` on `"Hello World"`?
   - A) `Hello World`
   - B) `World`
   - C) `Hello`
   - D) `1`
   - answer: C
   - why: Group 1 is the first pair of parentheses, which matches `Hello`.

3. What happens if you call `m.group()` before any match?
   - A) It returns an empty string
   - B) It returns `null`
   - C) It returns `0`
   - D) It throws `IllegalStateException`
   - answer: D
   - why: If the matcher did not match or was not tried, the group methods throw `IllegalStateException`.

4. How are capturing groups numbered?
   - A) From 0 by alphabet
   - B) From 1, left to right by opening parenthesis (0 is the whole match)
   - C) From 10 downward
   - D) They have no numbers
   - answer: B
   - why: Group 0 is the entire match. Numbered groups start at 1.

---

## L25 · Structured Data and XML

- type: LESSON
- slug: 25-structured-data-and-xml
- minutes: 6
- xp: 15
- source pages: 57–59
- goal: After this page you can say what structured data and a parser are, and read a small XML document.

### Intro
Regex is good for finding patterns. But some data has a fixed format that a program should read properly. We call it structured data.

### Section: Structured data and parsers
Structured data is organized in a fixed format so computers can easily read, process and exchange it. Examples: XML, JSON, CSV, database records.

A parser is a program that reads structured data and converts it into a form that a program can understand.

### Section: XML
XML (eXtensible Markup Language) is a markup language used to store and transport structured data. Here is a small XML document:

```text
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE Student>
<Student id="101">
    <Name>John Mathew</Name>
    <Age>22</Age>
    <Department>Computer Engineering</Department>
    <Email>john@example.com</Email>
</Student>
```
- `<?xml ... ?>` is the XML declaration (version and encoding).
- `<!DOCTYPE Student>` is the document type declaration.
- `<Student id="101">` ... `</Student>` is an element. `id="101"` is an attribute of that element.
- Inside it, `<Name>`, `<Age>`, `<Department>` and `<Email>` are child elements with text.

### Section: Two ways to parse XML
- SAX reads the document from beginning to end and generates events.
- DOM loads the entire document into memory as a tree.

The next two pages explain each.

### Visual (optional)
annotated-code: the XML above with red boxes around: the declaration, the DOCTYPE, the opening tag, the child elements and the closing tag.

### Key terms
| Term | Meaning |
|------|---------|
| Structured data | Data in a fixed format that computers can easily read and exchange. |
| Parser | A program that reads structured data and converts it for a program to use. |
| XML | eXtensible Markup Language, used to store and transport structured data. |
| Element | A tag pair with content, such as `<Student>...</Student>`. |
| Attribute | A name and value inside an element's start tag, such as `id="101"`. |

### Flash quiz

1. What is a parser?
   - A) A program that reads structured data and converts it into a form a program can understand
   - B) A type of file
   - C) A kind of loop
   - D) A compiler error
   - answer: A
   - why: This is the definition given in the PDF.

2. In `<Student id="101">`, what is `id="101"`?
   - A) A child element
   - B) The DOCTYPE
   - C) A comment
   - D) An attribute
   - answer: D
   - why: It is a name and value inside the start tag of the `Student` element.

3. Which is an example of structured data?
   - A) JSON
   - B) A photo of a cat
   - C) Random notes
   - D) A running program
   - answer: A
   - why: XML, JSON, CSV and database records are the given examples.

4. What are the two common ways to parse XML?
   - A) HTML and CSS
   - B) `try` and `catch`
   - C) SAX and DOM
   - D) `File` and `Scanner`
   - answer: C
   - why: The PDF names SAX and DOM.

---

## L26 · SAX Events

- type: LESSON
- slug: 26-sax-events
- minutes: 5
- xp: 12
- source pages: 58, 60
- goal: After this page you can explain how SAX reads XML and name its main events.

### Intro
SAX is the first way to parse XML. Think of it as reading a document from top to bottom, calling out what you see.

### Section: What SAX is
SAX stands for Simple API for XML. It started out as a Java API but now exists for other languages too. It reads the XML document sequentially from beginning to end. When it finds something, it generates an event.

### Section: The most used events
- `StartDocument`
- `EndDocument`
- `StartElement`
- `EndElement`
- `characters`

### Section: Follow the events
On the slide, a bibliography document is read like this:

```text
<?xml version="1.0"?>             -> startDocument
<bibliography>                    -> startElement
  <book ISBN="ISBN-10" price="80.00">   -> startElement
    <title>Foundations of Databases</title>
        <title>                   -> startElement
        Foundations of Databases  -> characters
        </title>                  -> endElement
  </book>                         -> endElement
</bibliography>                   -> endElement
(end of file)                     -> endDocument
```
You write code that reacts to each event, for example "when a `title` element starts, get ready to save the text".

### Visual (optional)
steps: the XML top to bottom with the event name beside each tag, as in the code block above.

### Key terms
| Term | Meaning |
|------|---------|
| SAX | Simple API for XML; reads the document in order and generates events. |
| Event | A signal raised when the parser finds something. |
| `StartElement` / `EndElement` | Raised at an opening / closing tag. |
| `characters` | Raised for the text inside an element. |

### Flash quiz

1. How does SAX read an XML document?
   - A) It loads everything into a tree first
   - B) Sequentially from beginning to end, generating events
   - C) Only the last line
   - D) Randomly
   - answer: B
   - why: SAX reads in order and generates an event whenever it finds something.

2. Which event is raised for the text inside `<title>...</title>`?
   - A) `StartDocument`
   - B) `EndElement`
   - C) `characters`
   - D) `StartElement`
   - answer: C
   - why: The text content between tags is reported as `characters`.

3. Which event is raised when the parser meets `</book>`?
   - A) `EndElement`
   - B) `EndDocument`
   - C) `StartElement`
   - D) `characters`
   - answer: A
   - why: A closing tag raises `EndElement`. `EndDocument` is only for the end of the whole file.

4. What does SAX stand for?
   - A) Standard Array for XML
   - B) Simple API for XML
   - C) Sequential Attribute eXchange
   - D) Structured API for XHTML
   - answer: B
   - why: The slide gives "Simple API for XML".

---

## L27 · The DOM Tree

- type: LESSON
- slug: 27-the-dom-tree
- minutes: 7
- xp: 15
- source pages: 58, 61–63
- goal: After this page you can explain how DOM turns XML into a tree of nodes.

### Intro
DOM is the second way to parse XML. Instead of reacting to events, you load the whole document and then walk around it.

### Section: What DOM is
DOM stands for Document Object Model. It is a language-neutral API, with implementations in Java, C++, Python and others. DOM loads the entire XML document into memory and represents it as a tree structure. A parser converts the XML into an in-memory DOM tree.

### Section: What the DOM API lets you do
- construct a DOM tree from an XML document
- traverse and read a DOM tree
- construct a new, empty DOM tree from scratch
- modify an existing DOM tree
- copy subtrees from one DOM tree to another

### Section: Nodes
In a DOM tree, every part of an XML document is a `Node` object. Different parts are different node types.

```text
Node Type     Represents               Example
Document      Entire XML document      Whole file
DocumentType  DOCTYPE declaration      <!DOCTYPE Student>
Element       XML elements/tags        <Student>
Attr          Element attributes       id="101"
Text          Text inside elements     John
```

### Section: A tree picture
For the bibliography example, the tree has a `Document` at the top, then `DocumentType` and the root `Element` (`bibliography`). Under it come `Element`s for each `book`, with `Attr` nodes for `ISBN` and `price`, and `Element`s for `title` and `author`, each with a `Text` node holding the words. The blue `Text` nodes in the picture are the white space between tags.

### Visual (optional)
tree: Document → DocumentType, Element (bibliography) → Text, Element (book) with Attr, Attr → Element (title) → Text, Element (author) → Text, ...

### Key terms
| Term | Meaning |
|------|---------|
| DOM | Document Object Model; the whole XML document as an in-memory tree. |
| Node | An object that represents one part of the XML document. |
| `Element` node | Represents a tag such as `<Student>`. |
| `Attr` node | Represents an attribute such as `id="101"`. |
| `Text` node | Represents text inside an element. |

### Flash quiz

1. How does DOM hold an XML document?
   - A) As a stream of events that are thrown away
   - B) As one long String
   - C) As a regex
   - D) As a tree in memory
   - answer: D
   - why: DOM loads the entire document into memory and represents it as a tree.

2. Which node type represents `id="101"`?
   - A) `Attr`
   - B) `Text`
   - C) `Element`
   - D) `Document`
   - answer: A
   - why: `Attr` nodes represent element attributes.

3. Which node represents the text `John` inside `<Name>John</Name>`?
   - A) `Element`
   - B) `Text`
   - C) `DocumentType`
   - D) `Document`
   - answer: B
   - why: Text inside elements is represented by `Text` nodes.

4. Which can the DOM API do that SAX events alone are not described as doing on the slides?
   - A) Read a file from top to bottom
   - B) Raise `StartElement`
   - C) Modify an existing tree and copy subtrees
   - D) Report `characters`
   - answer: C
   - why: The DOM slide lists modifying a tree and copying subtrees. SAX is described as reading in order and generating events.

---

## L28 · Read an XML Tree

- type: LAB
- slug: 28-read-an-xml-tree
- minutes: 7
- xp: 25
- source pages: 57–63
- practises: L25, L26, L27
- goal: Label XML with SAX events and DOM node types.

### Brief
Take the small XML document below. First list the SAX events in the order they happen. Then label each part with its DOM node type.

### Starter
```text
<?xml version="1.0" encoding="UTF-8"?>
<Student id="101">
    <Name>John</Name>
</Student>
```

### Tasks
1. List the SAX events in order, from the start of the file to the end. Ignore white space between tags.
2. Give the DOM node type of: the whole file, `<Student>`, `id="101"`, `<Name>`, and the word `John`.
3. State which method (SAX or DOM) you would choose to modify the age of a student already loaded in memory, and why.

### Expected result
A correct event list starts with `startDocument` and ends with `endDocument`. The node types match the table on the DOM page.

### Hints
1. Every opening tag gives a `startElement` and every closing tag an `endElement`.
2. Text between tags gives one `characters` event.

### Solution
```text
SAX events:
1. startDocument
2. startElement   (Student)
3. startElement   (Name)
4. characters     (John)
5. endElement     (Name)
6. endElement     (Student)
7. endDocument

DOM node types:
whole file   -> Document
<Student>    -> Element
id="101"     -> Attr
<Name>       -> Element
John         -> Text

Modify in memory: DOM
```
SAX only reads the file in order and raises events. DOM loads the whole document as a tree in memory, and its API can traverse and modify that tree. (added example: this lab uses a new, shorter XML sample.)
