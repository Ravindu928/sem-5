---
module: Softwear Construction
module_slug: softwear-construction
lesson: Chapter02
lesson_slug: chapter02
lesson_title: Data Collections (Containers)
chapter_number: 2
source: class material/Softwear Construction/Chapter02_Data collections (containers).pdf
source_pages: 50
sub_lesson_count: 20
created: 2026-12-15
---

# Ch2 · Data Collections (Containers)

## Overview
This chapter introduces the Java Collections Framework (JCF): ready-made classes that store and manage groups of objects. It covers generics (type-safe containers and their restrictions), the Set, List and Map families, the ways to walk through a collection (iterators, for-each, streams), and how to pick the right collection. After it, you can store data in the right container, traverse it safely, and filter, transform and sort it with a stream pipeline.

Note: the PDF is a lecture slide deck (adapted from slides by Dr. (Mrs.) J. Jananie, University of Jaffna) with 50 slides. Many slides are code screenshots. The planner has 20 sub-lessons, more than the usual 8 to 16, because the deck covers many separate ideas. Each page still teaches one idea. All code is Java.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | What Is a Collection           | LESSON | 5   | 12 | 1–3          | 01-what-is-a-collection |
| L2  | Core Collection Interfaces     | LESSON | 5   | 12 | 4–5          | 02-core-collection-interfaces |
| L3  | Common Collection Methods      | LESSON | 5   | 12 | 22–23        | 03-common-collection-methods |
| L4  | Why Generics                   | LESSON | 6   | 15 | 6–9          | 04-why-generics |
| L5  | Generic Classes                | LESSON | 7   | 15 | 10–14        | 05-generic-classes |
| L6  | Fix the Raw List               | LAB    | 7   | 25 | 6–14         | 06-fix-the-raw-list |
| L7  | Generic Limits: Types and Fields | LESSON | 6 | 15 | 15–17        | 07-generic-limits-types-and-fields |
| L8  | Generic Limits: Type Erasure   | LESSON | 7   | 15 | 18–21        | 08-generic-limits-type-erasure |
| L9  | Spot Illegal Generics          | LAB    | 7   | 25 | 15–21        | 09-spot-illegal-generics |
| L10 | Sets                           | LESSON | 7   | 15 | 5, 24–27     | 10-sets |
| L11 | Trace a Set                    | LAB    | 6   | 22 | 24–29        | 11-trace-a-set |
| L12 | Lists                          | LESSON | 8   | 18 | 44–47        | 12-lists |
| L13 | Iterator                       | LESSON | 6   | 15 | 30–33        | 13-iterator |
| L14 | For-Each Loop                  | LESSON | 5   | 12 | 34–35        | 14-for-each-loop |
| L15 | Stream Basics                  | LESSON | 7   | 15 | 36–40        | 15-stream-basics |
| L16 | Sort and Collect               | LESSON | 6   | 15 | 41–43        | 16-sort-and-collect |
| L17 | Build a Pipeline               | LAB    | 8   | 28 | 36–43        | 17-build-a-pipeline |
| L18 | Maps                           | LESSON | 7   | 15 | 5, 48–49     | 18-maps |
| L19 | List, Set or Map               | LESSON | 5   | 12 | 50           | 19-list-set-or-map |
| L20 | Choose a Collection            | LAB    | 6   | 25 | 24, 44, 48, 50 | 20-choose-a-collection |

---

## L1 · What Is a Collection

- type: LESSON
- slug: 01-what-is-a-collection
- minutes: 5
- xp: 12
- source pages: 1–3
- goal: After this page you can explain what a collection is and name the three parts of the Java Collections Framework.

### Intro
Real data usually comes in groups. A library has a list of books. A class has a list of students. Java gives you ready-made containers for such groups. They are called collections.

### Section: What a collection is
A collection is an object that represents a group of objects. The objects in one collection are usually of a similar kind, for example all books.

Without a collection, you would have to create `b1`, `b2`, `b3` and so on, one variable per book. With a collection, you create one `ArrayList` for books and put every book in it.

```java
ArrayList<Book> books = new ArrayList<>();
```
(added example: `Book` is a made-up class for this illustration)

### Section: What collections let you do
Collections let you:
- store and retrieve data, and manipulate it.
- transmit data from one method to another (you pass one collection instead of many separate values).

### Section: The Java Collections Framework
The Java Collections Framework (JCF) is a ready-made library. It gives you classes and interfaces to store and manage groups of objects efficiently. It has three parts:
- Interface: describes what a collection can do.
- Implementation: a class that does the work.
- Algorithm: ready-made operations, such as sorting, that work on collections.

### Visual (optional)
steps: Interface → Implementation → Algorithm, with a caption under each: "what it can do", "the class that does it", "ready-made operations".

### Key terms
| Term | Meaning |
|------|---------|
| Collection | An object that represents a group of objects. |
| Java Collections Framework (JCF) | A ready-made library of interfaces, implementations and algorithms for groups of objects. |
| Interface | The part of the JCF that describes what a collection can do. |
| Implementation | A class that provides the real working collection. |

### Flash quiz

1. What is a collection?
   - A) A single number stored in memory
   - B) An object that represents a group of objects
   - C) A loop that repeats code
   - D) A method that prints text
   - answer: B
   - why: A collection is an object that holds and represents a group of objects, such as a list of books.

2. Why is one `ArrayList` for books better than variables `b1`, `b2`, `b3`, ...?
   - A) It stores all books in one container you can store, retrieve and manipulate
   - B) It makes each book smaller in memory
   - C) It stops you from adding books
   - D) It removes the need for a `Book` class
   - answer: A
   - why: One collection replaces many separate variables and gives you ready-made ways to work with the whole group.

3. Which is NOT one of the three parts of the JCF?
   - A) Interface
   - B) Implementation
   - C) Algorithm
   - D) Compiler
   - answer: D
   - why: The JCF has interfaces, implementations and algorithms. The compiler is not part of it.

4. What else do collections help you do besides store and manipulate data?
   - A) Delete the program from disk
   - B) Draw graphics on screen
   - C) Transmit data from one method to another
   - D) Rename variables automatically
   - answer: C
   - why: You can pass a whole collection from one method to another instead of passing many separate values.

---

## L2 · Core Collection Interfaces

- type: LESSON
- slug: 02-core-collection-interfaces
- minutes: 5
- xp: 12
- source pages: 4–5
- goal: After this page you can name the core collection interfaces and say how Set, List and Map differ.

### Intro
The JCF is built around a few core interfaces. Each one describes a different kind of group. Knowing them helps you pick the right container later.

### Section: The interface family
At the top is `Collection`. Under it sit `Set`, `List`, `Queue` and `Dequeue`. `SortedSet` sits under `Set`.

`Map` is a separate family. `SortedMap` sits under `Map`. A `Map` is not a child of `Collection`.

### Section: What each interface means
- `Set`: cannot contain duplicate elements. Order is not important.
- `SortedSet`: a `Set` that keeps its elements in ascending order.
- `List`: an ordered collection, also called a sequence. It can contain duplicates.
- `Map`: maps keys to values. It cannot contain duplicate keys. Each key maps to at most one value. Order is not important.
- `SortedMap`: a `Map` that keeps its entries in ascending key order.

### Visual (optional)
tree: `Collection` at the top with four children `Set` (with child `SortedSet`), `List`, `Queue`, `Dequeue`. Beside it a separate tree: `Map` with child `SortedMap`.

### Key terms
| Term | Meaning |
|------|---------|
| Set | A collection with no duplicates. Order is not important. |
| List | An ordered collection that allows duplicates. |
| Map | Maps keys to values. No duplicate keys. |
| SortedSet / SortedMap | A Set or Map that stays in ascending order. |

### Flash quiz

1. Which interface cannot contain duplicate elements?
   - A) `List`
   - B) `Set`
   - C) `Queue`
   - D) `Dequeue`
   - answer: B
   - why: A `Set` allows no duplicates. A `List` can contain duplicates.

2. What does `SortedMap` add to a `Map`?
   - A) It keeps entries in ascending key order
   - B) It allows duplicate keys
   - C) It stores only numbers
   - D) It removes null values
   - answer: A
   - why: `SortedMap` is a `Map` that maintains its mappings in ascending key order.

3. Which statement about `Map` is true?
   - A) It is a child of `List`
   - B) It allows many values for one key at the same time
   - C) It cannot contain duplicate keys
   - D) It always keeps insertion order
   - answer: C
   - why: Each key maps to at most one value, so duplicate keys are not allowed. Order is not important for a plain `Map`.

4. Which interface is described as "an ordered collection (a sequence)"?
   - A) `Set`
   - B) `SortedSet`
   - C) `Map`
   - D) `List`
   - answer: D
   - why: A `List` is an ordered collection, sometimes called a sequence.

---

## L3 · Common Collection Methods

- type: LESSON
- slug: 03-common-collection-methods
- minutes: 5
- xp: 12
- source pages: 22–23
- goal: After this page you can use the basic methods that every collection offers.

### Intro
Every class that implements the `Collection` interface offers the same core methods. Learn them once and you can use them on lists and sets alike.

### Section: Four basic methods
- `public int size()`: returns the number of elements in the collection.
- `public boolean add(Object obj)`: adds an element. Returns `true` if the element is added.
- `public boolean contains(Object obj)`: checks if the element exists. Returns `true` if found.
- `public boolean isEmpty()`: checks if the collection has no elements. Returns `true` if empty.

### Section: Traversal and conversion
- `public Iterator<E> iterator()`: returns an `Iterator` that steps through the elements.
- `public Object[] toArray()`: returns a new array with all the elements.
- `public <T> T[] toArray(T[] dest)`: returns an array with all the elements. It uses `dest` as that array if it can.

### Section: Bulk operations
The slides call these "very powerful". They work on a whole collection at once:

```java
public boolean containsAll(Collection<?> c);
public boolean addAll(Collection<? extends E> c);
public boolean removeAll(Collection<?> c);
public boolean retainAll(Collection<?> c);
public void clear();
```

### Visual (optional)
table: columns METHOD | WHAT IT DOES, one row per method listed on this page.

### Key terms
| Term | Meaning |
|------|---------|
| `size()` | Returns how many elements are in the collection. |
| `isEmpty()` | Returns `true` when the collection has no elements. |
| `toArray()` | Returns the elements in a new array. |
| Bulk operation | A method that works on a whole collection at once, such as `addAll`. |

### Flash quiz

1. What does `contains(obj)` return when the element is in the collection?
   - A) `0`
   - B) `null`
   - C) `false`
   - D) `true`
   - answer: D
   - why: `contains` returns `true` if the element is found.

2. Which method tells you how many elements a collection holds?
   - A) `size()`
   - B) `isEmpty()`
   - C) `clear()`
   - D) `iterator()`
   - answer: A
   - why: `size()` returns the number of elements.

3. Which method would you use to turn a collection into an array?
   - A) `addAll()`
   - B) `toArray()`
   - C) `retainAll()`
   - D) `contains()`
   - answer: B
   - why: `toArray()` returns a new array that holds all the elements.

4. Which is a bulk operation?
   - A) `size()`
   - B) `isEmpty()`
   - C) `removeAll(c)`
   - D) `contains(obj)`
   - answer: C
   - why: `removeAll` works on a whole collection `c` at once. The others work on a single element or on the collection's state.

---

## L4 · Why Generics

- type: LESSON
- slug: 04-why-generics
- minutes: 6
- xp: 15
- source pages: 6–9
- goal: After this page you can explain the problem with collections of `Object` and how generics solve it.

### Intro
Early collection code stored everything as `Object`. That works for any type, but it is risky. Generics fix this.

### Section: The problem with Object
A collection that stores `Object`:
- stores data as `Object`.
- accepts any data type.
- needs explicit type casting when you read data back.
- may cause `ClassCastException` at runtime.
- gives no compile-time type safety.

The slides show a class `BadLinkedList` with a field `Object[] data`. It can hold anything, which is exactly the problem.

### Section: Why casting is bad
```java
Points p = new Points(i, j);
list.add((Object) p);
```

```java
Points p = (Points) list.get(1);
// ClassCastException if it is a String
```
If the item at index 1 is a `String`, the cast fails when the program runs. The compiler could not warn you.

### Section: Generics to the rescue
Generics mean "types to be specified later". The type is filled in when you need it for a specific case. Two benefits:
- No casting needed.
- Mistakes become compile-time errors.

```java
// Before
ArrayList list = new ArrayList();
list.add("Hello");
String s = (String) list.get(0);

// After
ArrayList<String> list = new ArrayList<>();
list.add("Hello");
String s = list.get(0);
```

### Visual (optional)
two-column compare: BEFORE (`ArrayList`, cast needed, error at runtime) | AFTER (`ArrayList<String>`, no cast, error at compile time). Arrow from left to right.

### Key terms
| Term | Meaning |
|------|---------|
| Generics | Types that are specified later, when the class is used. |
| Type casting | Forcing a value to be treated as another type, such as `(String)`. |
| `ClassCastException` | A runtime error when a cast to the wrong type fails. |
| Compile-time error | A mistake the compiler finds before the program runs. |

### Flash quiz

1. What goes wrong with `Points p = (Points) list.get(1);` if item 1 is a `String`?
   - A) The `String` is converted to `Points` automatically
   - B) A `ClassCastException` happens at runtime
   - C) The compiler stops with an error
   - D) The list deletes the item
   - answer: B
   - why: The compiler allows the cast, but it fails at runtime with `ClassCastException`.

2. What does `ArrayList<String>` give you over a raw `ArrayList`?
   - A) A faster computer
   - B) The ability to store any type
   - C) No casting and compile-time checking
   - D) Automatic sorting
   - answer: C
   - why: With a type given, you do not cast, and wrong types are caught when you compile.

3. Which is a problem of storing data as `Object`?
   - A) It accepts only one type
   - B) It has no compile-time type safety
   - C) It cannot store text
   - D) It needs generics to run
   - answer: B
   - why: Because anything fits in an `Object`, the compiler cannot check that you put in the right type.

4. In `ArrayList<String> list = new ArrayList<>();`, what is `<String>`?
   - A) The type of items the list holds
   - B) A comment
   - C) The name of the list
   - D) A loop
   - answer: A
   - why: The type in angle brackets says what the list stores. Here it stores `String` objects.

---

## L5 · Generic Classes

- type: LESSON
- slug: 05-generic-classes
- minutes: 7
- xp: 15
- source pages: 10–14
- goal: After this page you can read a generic class such as `Stack<T>` and create objects with a chosen type.

### Intro
You can write your own generic classes. You put a type parameter in angle brackets after the class name. When you create an object, you choose the real type.

### Section: A generic Stack
The class `Stack<T>` uses `T` as a stand-in for the real type. Its internal array is `T[]`.

```java
public class Stack<T> {
    private int curr;
    private int max;
    private T[] stack;

    private static final int block_size = 10;

    public Stack() {
        curr = 0;
        max = block_size;
        stack = (T[]) new Object[block_size];
    }
    // ...
}
```
Java does not allow `new T[block_size]`. The common workaround is to create an `Object` array and cast it to `T[]`, as above. (The slide has no semicolon after this line. It was added here as an obvious typo fix.)

The `pop` method returns `T`:

```java
public T pop() {
    if (isEmpty()) return null;
    return stack[--curr];
}
```

### Section: Choose the type when you use it
The same class works for any type:

```java
Stack<Integer> s = new Stack<>();
Integer value = s.pop();

Stack<Points> s = new Stack<>();
Points p = s.pop();
```
(The slide reuses the name `s` in two separate examples.)

You can also make one that holds strings or integers:
```java
Stack<String> strStack = new Stack<String>();
strStack.push("Hello");
Stack<Integer> intStack = new Stack<Integer>();
intStack.push(10);
```

### Section: One or many type parameters
- `class Stack<T>`: one type parameter. `T` is one unknown type.
- `class ClassName<T1, T2, ...>`: many type parameters. Each stands for a different type.
- Example: `class Pair<K, V>`. `Pair<Integer, String> p = new Pair<>();` stores an `Integer` key and a `String` value together, for example key = `101`, value = `"John"`.

### Section: Letters you will see
- `E`: Element (used a lot in the Collections Framework)
- `T`: Type
- `N`: Number
- `K`: Key
- `V`: Value
- `S`, `U`, `V` etc.: 2nd, 3rd, 4th types

### Visual (optional)
token-breakdown for `Pair<Integer, String> p = new Pair<>();`: `Pair` = generic class | `<Integer, String>` = the real types for `K` and `V` (highlight) | `<>` = Java works out the types from the left side (added explanation).

### Key terms
| Term | Meaning |
|------|---------|
| Type parameter | A placeholder such as `T` in `class Stack<T>`. |
| Parameterized type | A generic type with real types filled in, such as `Stack<String>`. |
| `E`, `T`, `K`, `V` | Common letters: Element, Type, Key, Value. |
| Multiple type parameters | A class with several placeholders, such as `Pair<K, V>`. |

### Flash quiz

1. In `class Stack<T>`, what does `T` stand for?
   - A) A fixed type called `T`
   - B) An unknown type chosen when the object is created
   - C) The number of items
   - D) A method name
   - answer: B
   - why: `T` is a placeholder. You choose the real type, such as `Stack<String>`.

2. Which letter is used for a key in a generic class?
   - A) `E`
   - B) `N`
   - C) `T`
   - D) `K`
   - answer: D
   - why: `K` means Key. `V` means Value, and `E` means Element.

3. What does `Pair<Integer, String> p = new Pair<>();` create?
   - A) A pair that holds an `Integer` and a `String` together
   - B) A pair of two `Integer` values
   - C) A pair that holds any two types
   - D) An error, because two types are not allowed
   - answer: A
   - why: A class can have several type parameters. Here `K` is `Integer` and `V` is `String`.

4. How does `Stack<T>` create its internal array, since `new T[size]` is not allowed?
   - A) `new T[size]` anyway
   - B) `(T[]) new Object[size]`
   - C) `new int[size]`
   - D) It does not use an array
   - answer: B
   - why: The slides show the workaround: create an `Object` array and cast it to `T[]`.

---

## L6 · Fix the Raw List

- type: LAB
- slug: 06-fix-the-raw-list
- minutes: 7
- xp: 25
- source pages: 6–14
- practises: L4, L5
- goal: Turn unsafe raw-collection code into type-safe generic code.

### Brief
The code below uses a raw `ArrayList` and casts. You will make it generic so the compiler checks types and no casts are needed. Then you will write a small generic class.

### Starter
```java
import java.util.*;

public class RawDemo {
    public static void main(String[] args) {
        ArrayList names = new ArrayList();
        names.add("Nimal");
        names.add("Kamal");
        String first = (String) names.get(0);
        System.out.println(first);
    }
}
```

### Tasks
1. Change the list so that it is declared as a list of `String`.
2. Remove the cast from `names.get(0)`.
3. Add the line `names.add(42);` and read what the compiler says.
4. Remove that line again. Then write a generic class `Box<T>` with one field `T obj`, a constructor `Box(T obj)` and a method `T get()`.
5. Create a `Box<Integer>` that holds `10` and read it into an `Integer`.

### Expected result
The list code compiles without a cast and prints `Nimal`. Task 3 gives a compile-time error instead of a runtime crash. The `Box<Integer>` example works with no casting.

### Hints
1. Put the type in angle brackets on the left side: `ArrayList<String>`. Use `<>` on the right.
2. For `Box`, replace the real type with `T` everywhere, and write `class Box<T>`.

### Solution
```java
import java.util.*;

public class RawDemo {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Nimal");
        names.add("Kamal");
        String first = names.get(0);
        System.out.println(first);
        // names.add(42);   // compile-time error: 42 is not a String

        Box<Integer> box = new Box<>(10);
        Integer value = box.get();
        System.out.println(value);
    }
}

class Box<T> {
    T obj;

    Box(T obj) {
        this.obj = obj;
    }

    T get() {
        return obj;
    }
}
```
With `ArrayList<String>`, the compiler knows every item is a `String`, so no cast is needed and `names.add(42)` is rejected before the program runs. `Box<T>` works for any type you choose when you create it. (added example: `Box` follows the `Box<T>` class pattern from the slides.)

---

## L7 · Generic Limits: Types and Fields

- type: LESSON
- slug: 07-generic-limits-types-and-fields
- minutes: 6
- xp: 15
- source pages: 15–17
- goal: After this page you can avoid three common generics mistakes: primitive types, `new T()`, and static `T` fields.

### Intro
Generics have rules. Break them and the code will not compile. This page covers the first three.

### Section: Rule 1: no primitive types
Generic type parameters must be reference types. Use wrapper classes such as `Integer`, `Double` and `Character` instead of `int`, `double` and `char`.

```java
// Wrong
Stack<int> s = new Stack<>();

// Correct
Stack<Integer> s = new Stack<>();
Stack<Double> d = new Stack<>();
```

### Section: Rule 2: no new T()
The actual type of `T` is unknown at runtime, so Java cannot create `new T()`. Receive the object instead.

```java
// Wrong
class Box<T> {
    T obj = new T();
}

// Correct
class Box<T> {
    T obj;

    Box(T obj) {
        this.obj = obj;
    }
}
```

### Section: Rule 3: no static T fields
Static members belong to the class, not to a particular generic type such as `Box<String>` or `Box<Integer>`. So a static field cannot have the type `T`.

```java
// Wrong
class Box<T> {
    static T value;
}

// Correct
class Box<T> {
    T value;
}
```

### Visual (optional)
table: columns RULE | WRONG | CORRECT with three rows: primitives (`Stack<int>` | `Stack<Integer>`), instance creation (`new T()` | pass the object in), static field (`static T value;` | `T value;`).

### Key terms
| Term | Meaning |
|------|---------|
| Wrapper class | A class for a primitive, such as `Integer` for `int`. |
| Reference type | A class, interface or array type. Generics need these. |
| Static member | A member that belongs to the class, not to one object. |

### Flash quiz

1. Which declaration is correct?
   - A) `Stack<int> s = new Stack<>();`
   - B) `Stack<Integer> s = new Stack<>();`
   - C) `Stack<double> s = new Stack<>();`
   - D) `Stack<char> s = new Stack<>();`
   - answer: B
   - why: Generic type parameters must be reference types, so use the wrapper `Integer`.

2. Why can Java not run `T obj = new T();`?
   - A) `T` is a reserved word
   - B) Objects cannot be named `obj`
   - C) Only static fields can use `T`
   - D) The actual type of `T` is unknown at runtime
   - answer: D
   - why: Java does not know what `T` really is at runtime, so it cannot create one.

3. Why is `static T value;` not allowed in `Box<T>`?
   - A) Static members belong to the class, not to `Box<String>` or `Box<Integer>`
   - B) `static` fields must be `int`
   - C) `T` cannot be a field
   - D) It is allowed
   - answer: A
   - why: A static field is shared by the whole class, so it cannot depend on one chosen type.

4. What is the correct wrapper class for `double`?
   - A) `Double`
   - B) `Decimal`
   - C) `Number`
   - D) `Float`
   - answer: A
   - why: The slides name `Double` as the wrapper to use instead of `double`.

---

## L8 · Generic Limits: Type Erasure

- type: LESSON
- slug: 08-generic-limits-type-erasure
- minutes: 7
- xp: 15
- source pages: 18–21
- goal: After this page you can explain type erasure and avoid four mistakes that come from it.

### Intro
At runtime, generic type information is erased. This is called type erasure. Java only knows it is a `List`, not a `List<String>`. Four more rules come from this fact.

### Section: Rule 4: no casts or instanceof with a parameterized type
```java
// Wrong
Object obj = new ArrayList<String>();
if (obj instanceof ArrayList<String>) {
    System.out.println("Yes");
}

// Correct
if (obj instanceof ArrayList<?>) {
    System.out.println("Yes");
}
```
Use the wildcard `?` when you only need to check the class.

### Section: Rule 5: no arrays of parameterized types
Arrays keep type information at runtime. Generics do not. Mixing them is unsafe.

```java
// Wrong
List<String>[] names = new List<String>[10];

// Correct
List<String>[] names = (List<String>[]) new List<?>[10];
```

### Section: Rule 6: no generic exceptions
Java does not allow generic exception classes, because exception handling happens at runtime after type erasure.

```java
// Wrong
class MyException<T> extends Exception { }
throw new MyException<String>();

// Correct
class MyException extends Exception { }
throw new MyException();
```

### Section: Rule 7: no overloads that erase to the same type
After erasure, `display(List<String>)` and `display(List<Integer>)` both become `display(List)`. That is a duplicate method error.

```java
// Wrong
public void display(List<String> list) { }
public void display(List<Integer> list) { }

// Correct
public void display(List<String> list) { }
public void display(Set<Integer> set) { }

// or
public void display(List<String> list) { }
public void display(List<String> list, int size) { }
```
(The slide text says both methods become `print(List list)`. The code uses the name `display`, so this page uses `display`. This is probably a slide typo.)

### Visual (optional)
caption-flow: `List<String>` → (type erasure at runtime) → `List`. Under it: "Java cannot tell `List<String>` from `List<Integer>` at runtime."

### Key terms
| Term | Meaning |
|------|---------|
| Type erasure | Generic type details are removed at runtime. Java sees only `List`. |
| Wildcard `?` | An "any type" mark, as in `ArrayList<?>`. |
| Overload | Two methods with the same name and different parameters. |

### Flash quiz

1. What does type erasure mean?
   - A) The compiler deletes your code
   - B) Generic type information is removed at runtime
   - C) Generics become primitive types
   - D) Type names are erased from comments
   - answer: B
   - why: At runtime Java knows only that something is a `List`, not a `List<String>`.

2. Which `instanceof` check is allowed?
   - A) `obj instanceof ArrayList<String>`
   - B) `obj instanceof ArrayList<Integer>`
   - C) `obj instanceof ArrayList<?>`
   - D) None of these
   - answer: C
   - why: Only the wildcard form is allowed, because the real type is erased.

3. Why can you not write `class MyException<T> extends Exception`?
   - A) `Exception` is final
   - B) Exceptions cannot have names
   - C) `T` must be an `int`
   - D) Exception handling happens at runtime after type erasure
   - answer: D
   - why: Generic exception classes are not allowed because the type would be erased when exceptions are handled.

4. Why do `display(List<String>)` and `display(List<Integer>)` clash?
   - A) They have different names
   - B) Both erase to `display(List)`
   - C) `List` cannot be a parameter
   - D) They return different types
   - answer: B
   - why: After erasure the two methods look the same, so Java reports a duplicate method.

---

## L9 · Spot Illegal Generics

- type: LAB
- slug: 09-spot-illegal-generics
- minutes: 7
- xp: 25
- source pages: 15–21
- practises: L7, L8
- goal: Find the illegal generic lines in a program and fix each one.

### Brief
The class below has five lines that break the rules of generics. Find each one, name the rule it breaks, and write a fixed version.

### Starter
```java
import java.util.*;

class Holder<T> {
    static T shared;                       // line A
    T item = new T();                      // line B
}

class Demo {
    void run(Object obj) {
        List<int> numbers = new ArrayList<>();         // line C
        if (obj instanceof List<String>) { }           // line D
    }

    void show(List<String> a) { }
    void show(List<Integer> b) { }                     // line E
}
```
(added example)

### Tasks
1. For each line A to E, write which rule it breaks.
2. Write a corrected version of each line.
3. Write the corrected full program.

### Expected result
Five fixes, each tied to a rule: A static field of type `T`, B `new T()`, C primitive type argument, D `instanceof` with a parameterized type, E overload that erases to the same type.

### Hints
1. Lines C and A can be fixed by changing only one word each.
2. For E, you can change one parameter type or add another parameter.

### Solution
```java
import java.util.*;

class Holder<T> {
    T shared;                              // A: not static
    T item;                                // B: do not create with new T()

    Holder(T item) {
        this.item = item;
    }
}

class Demo {
    void run(Object obj) {
        List<Integer> numbers = new ArrayList<>();     // C: wrapper class
        if (obj instanceof List<?>) { }                // D: wildcard
    }

    void show(List<String> a) { }
    void show(Set<Integer> b) { }                      // E: different erased type
}
```
A static field cannot use `T`. `new T()` is not possible because `T` is unknown at runtime. Generic arguments must be reference types. `instanceof` needs the wildcard because of type erasure. Methods that erase to the same signature clash, so one parameter type was changed.

---

## L10 · Sets

- type: LESSON
- slug: 10-sets
- minutes: 7
- xp: 15
- source pages: 5, 24–27
- goal: After this page you can choose between `HashSet`, `LinkedHashSet` and `TreeSet`.

### Intro
A `Set` stores unique elements. Java has three common set classes. They all drop duplicates, but they differ in ordering and speed.

### Section: Three set classes
| | HashSet | TreeSet | LinkedHashSet |
|---|---|---|---|
| Duplicates | No | No | No |
| Order | No order | Sorted | Insertion order |
| Speed | Fast | Slower | Medium |

### Section: HashSet
The same data array is used in all three demos:
`int[] data = {11, 123, 3, 14, 23, 3, 412, 3, 2};`

```java
import java.util.*;

public class HashSetDemo {
    public static void main(String[] args) {
        int[] data = {11, 123, 3, 14, 23, 3, 412, 3, 2};
        Set<Integer> set = new HashSet<>();
        for (int value : data)
            set.add(value);
        System.out.println(set);
    }
}
```
Output on the slide: `[2, 3, 23, 11, 412, 123, 14]`. The order is unpredictable. It may be different each time or on different JVMs.

### Section: LinkedHashSet
Change only the set class: `Set<Integer> set = new LinkedHashSet<>();`

Output: `[11, 123, 3, 14, 23, 412, 2]`. Duplicates are removed, but the first insertion order is preserved.

### Section: TreeSet
Use `Set<Integer> set = new TreeSet<>();`

Output: `[2, 3, 11, 14, 23, 123, 412]`. The elements are automatically sorted.

### Visual (optional)
three-column compare: HashSet `[2, 3, 23, 11, 412, 123, 14]` "unpredictable" | LinkedHashSet `[11, 123, 3, 14, 23, 412, 2]` "insertion order" | TreeSet `[2, 3, 11, 14, 23, 123, 412]` "sorted".

### Key terms
| Term | Meaning |
|------|---------|
| HashSet | A set with no duplicates, no guaranteed order, and fast operations. |
| LinkedHashSet | A set with no duplicates that remembers insertion order. |
| TreeSet | A set with no duplicates that keeps elements sorted. |
| Unique | Appearing only once. |

### Flash quiz

1. Which set keeps elements sorted automatically?
   - A) `HashSet`
   - B) `LinkedHashSet`
   - C) `TreeSet`
   - D) None of them
   - answer: C
   - why: `TreeSet` keeps its elements in sorted order.

2. You add `3` three times to a `LinkedHashSet`. How many times does `3` appear?
   - A) Once
   - B) Twice
   - C) Three times
   - D) Never
   - answer: A
   - why: A `Set` contains no duplicates. Only the first insertion counts.

3. Which set is the fastest of the three?
   - A) `TreeSet`
   - B) `HashSet`
   - C) `LinkedHashSet`
   - D) They are equal
   - answer: B
   - why: The slides rate `HashSet` as fast, `LinkedHashSet` as medium and `TreeSet` as slower.

4. What can you say about the print order of a `HashSet`?
   - A) It is always sorted
   - B) It is always the insertion order
   - C) It is reverse insertion order
   - D) It is unpredictable and may change on different JVMs
   - answer: D
   - why: `HashSet` has no guaranteed order, so you must not depend on it.

---

## L11 · Trace a Set

- type: LAB
- slug: 11-trace-a-set
- minutes: 6
- xp: 22
- source pages: 24–29
- practises: L10
- goal: Predict the size and contents of a set as values are added.

### Brief
On slides 28 and 29, a `LinkedHashSet` is filled while its size is printed after each add. You will do the same by hand for a new data array, and then compare a `LinkedHashSet` with a `TreeSet`.

### Starter
```java
import java.util.*;

class SampleSet {
    public static void main(String[] args) {
        int[] data = {7, 3, 7, 9, 3, 1};

        Set<Integer> linked = new LinkedHashSet<>();
        Set<Integer> tree = new TreeSet<>();

        for (int value : data) {
            linked.add(value);
            tree.add(value);
            System.out.printf("Inserted %d, Set size = %d%n", value, linked.size());
        }

        System.out.println("LinkedHashSet : " + linked);
        System.out.println("TreeSet       : " + tree);
    }
}
```
(added example: uses the pattern from the "Set Example" slide with new numbers)

### Tasks
1. Write the six lines of output that start with `Inserted`.
2. Write the final line for the `LinkedHashSet`.
3. Write the final line for the `TreeSet`.
4. Explain in one sentence why the size did not change on some lines.

### Expected result
Sizes grow `1, 2, 2, 3, 3, 4`. The `LinkedHashSet` keeps first-seen order. The `TreeSet` is sorted.

### Hints
1. Adding a value that is already in a set does nothing.
2. A `LinkedHashSet` prints in first-insertion order. A `TreeSet` prints smallest to largest.

### Solution
```text
Inserted 7, Set size = 1
Inserted 3, Set size = 2
Inserted 7, Set size = 2
Inserted 9, Set size = 3
Inserted 3, Set size = 3
Inserted 1, Set size = 4
LinkedHashSet : [7, 3, 9, 1]
TreeSet       : [1, 3, 7, 9]
```
The size stayed the same when `7` and `3` were added a second time, because a set ignores duplicates. The `LinkedHashSet` keeps the order in which values first appeared. The `TreeSet` sorts them.

---

## L12 · Lists

- type: LESSON
- slug: 12-lists
- minutes: 8
- xp: 18
- source pages: 44–47
- goal: After this page you can choose between `ArrayList` and `LinkedList`, and use the main `List` operations.

### Intro
A `List` is ordered and allows duplicates. Because you can reach elements by index, it works like an array that can grow. The traversal pages that follow use an `ArrayList`, so learn it first.

### Section: ArrayList and LinkedList
```java
ArrayList<String> fruits = new ArrayList<>();
LinkedList<String> fruits = new LinkedList<>();
```
(The slide shows both lines with the same variable name for comparison.)

| ArrayList | LinkedList |
|---|---|
| Faster random access | Faster insertion and deletion |
| Uses an array | Uses linked nodes |

### Section: Main operations
| Operation | Purpose | Methods |
|---|---|---|
| Positional access | Access using an index | `get()`, `set()`, `add()`, `addAll()`, `remove()` |
| Search | Find the position of an element | `indexOf()`, `lastIndexOf()` |
| Iteration | Walk through the elements | `Iterator`, `ListIterator` |
| Range view | Work with part of a list | `subList()` |

### Section: java.util.List<E>
Access by index, like arrays:
```java
public E get(int index)
public E set(int index, E x)
public void add(int index, E x)
public E remove(int index)
```
Search:
```java
public int indexOf(Object x)
public int lastIndexOf(Object x)
```
Also: a specialised iterator called `ListIterator`, and extraction of a sublist with `subList(int fromIndex, int toIndex)`.
(The slide writes `Public`, `object` and `Object x` with inconsistent capitals. They are fixed here.)

### Section: List algorithms
- `sort`: sorts a list with merge sort. It is fast and stable (equal elements are not reordered).
- `shuffle`: randomly permutes the elements.
- `reverse`: reverses the order.
- `rotate`: rotates all elements by a given distance.
- `swap`: swaps the elements at two positions.
- `replaceAll`: replaces all occurrences of one value with another.
- `fill`: overwrites every element with a value.
- `copy`: copies the source list into the destination list.
- `binarySearch`: searches an ordered list using binary search.
- `indexOfSubList`: index of the first sublist equal to another list.
- `lastIndexOfSubList`: index of the last sublist equal to another list.

### Visual (optional)
table: columns ArrayList | LinkedList, rows "Best at" and "Built with".

### Key terms
| Term | Meaning |
|------|---------|
| List | An ordered collection that allows duplicates. |
| ArrayList | A list built on an array. Fast random access. |
| LinkedList | A list built on linked nodes. Fast insertion and deletion. |
| Stable sort | A sort that does not reorder equal elements. |
| `subList` | A view of part of a list, from one index to another. |

### Flash quiz

1. Which list is better for fast random access by index?
   - A) `LinkedList`
   - B) `TreeSet`
   - C) `ArrayList`
   - D) `HashMap`
   - answer: C
   - why: `ArrayList` uses an array, so access by index is fast.

2. What does `indexOf(x)` do?
   - A) Removes `x`
   - B) Finds the position of `x`
   - C) Counts items
   - D) Sorts the list
   - answer: B
   - why: `indexOf` is a search method that gives the position of an element.

3. What is a stable sort?
   - A) A sort that never fails
   - B) A sort that only works on numbers
   - C) A sort that does not reorder equal elements
   - D) A sort that removes duplicates
   - answer: C
   - why: Stable means equal elements stay in their original relative order.

4. Which list algorithm overwrites every element with one value?
   - A) `fill`
   - B) `rotate`
   - C) `swap`
   - D) `copy`
   - answer: A
   - why: `fill` overwrites every element in the list with the given value.

---

## L13 · Iterator

- type: LESSON
- slug: 13-iterator
- minutes: 6
- xp: 15
- source pages: 30–33
- goal: After this page you can walk through a collection and remove items safely with an `Iterator`.

### Intro
There are three ways to traverse a collection: iterators, the for-each construct, and aggregate operations. This page covers iterators.

### Section: The three ways
- Iterators
- for-each construct
- Aggregate operations

All the examples use this list:
```java
List<String> fruits = new ArrayList<>();
fruits.add("Apple");
fruits.add("Orange");
fruits.add("Mango");
fruits.add("Banana");
```

### Section: What an Iterator does
An `Iterator` is an object that moves through a collection one element at a time.

| Method | Purpose |
|--------|---------|
| `hasNext()` | Is there another element? |
| `next()` | Returns the next element. |
| `remove()` | Removes the current element. |

### Section: Print and remove
```java
Iterator<String> it = fruits.iterator();

while (it.hasNext()) {
    System.out.println(it.next());
}
```
Output: `Apple`, `Orange`, `Mango`, `Banana`, each on its own line.

To remove an item while walking:
```java
Iterator<String> it = fruits.iterator();

while (it.hasNext()) {
    String item = it.next();
    if (item.equals("Orange"))
        it.remove();
}

System.out.println(fruits);
```
Output: `[Apple, Mango, Banana]`. (This is a fresh iterator on the original list.)

### Visual (optional)
steps: `hasNext()?` → yes → `next()` → use the element → back to `hasNext()?`. When no, stop.

### Key terms
| Term | Meaning |
|------|---------|
| Traverse | Visit the elements of a collection one by one. |
| Iterator | An object that steps through a collection one element at a time. |
| `hasNext()` | Asks whether another element exists. |
| `next()` | Returns the next element and moves forward. |

### Flash quiz

1. Which method checks whether there is another element?
   - A) `next()`
   - B) `remove()`
   - C) `hasNext()`
   - D) `iterator()`
   - answer: C
   - why: `hasNext()` answers "is there another element?".

2. How do you get an `Iterator` from `fruits`?
   - A) `fruits.next()`
   - B) `fruits.iterator()`
   - C) `new Iterator(fruits)`
   - D) `fruits.hasNext()`
   - answer: B
   - why: The collection method `iterator()` returns an `Iterator` for it.

3. After the removal loop for `"Orange"`, what does `System.out.println(fruits)` show?
   - A) `[Apple, Orange, Mango, Banana]`
   - B) `[Apple, Mango, Banana]`
   - C) `[Orange]`
   - D) `[]`
   - answer: B
   - why: `it.remove()` removed `Orange`, leaving the other three fruits.

4. What does `remove()` on an iterator remove?
   - A) The first element
   - B) The last element
   - C) All elements
   - D) The current element
   - answer: D
   - why: The table says `remove()` removes the current element, the one last returned by `next()`.

---

## L14 · For-Each Loop

- type: LESSON
- slug: 14-for-each-loop
- minutes: 5
- xp: 12
- source pages: 34–35
- goal: After this page you can use the for-each loop on a collection and explain why you must not remove items in it.

### Intro
The for-each loop is the shortest way to visit every element. It has one limit that you must know.

### Section: Syntax
```java
for (Type variable : collection)
```
Example:
```java
for (String fruit : fruits) {
    System.out.println(fruit);
}
```
Output: `Apple`, `Orange`, `Mango`, `Banana`, each on its own line.

### Section: The limitation
You cannot safely remove elements while traversing with for-each.

```java
for (String fruit : fruits) {
    if (fruit.equals("Orange"))
        fruits.remove(fruit);
}
```
This throws `ConcurrentModificationException`. If you need to remove while walking, use the iterator's `remove()` from the last page.

### Visual (optional)
table: columns NEED | USE, rows "just read every element" | for-each, "remove while walking" | `Iterator` with `it.remove()`.

### Key terms
| Term | Meaning |
|------|---------|
| for-each loop | A loop that visits every element: `for (Type v : collection)`. |
| `ConcurrentModificationException` | An error thrown when a collection is changed during for-each traversal. |

### Flash quiz

1. Which is the correct for-each syntax?
   - A) `for (String fruit in fruits)`
   - B) `for (String fruit; fruits)`
   - C) `foreach fruit of fruits`
   - D) `for (String fruit : fruits)`
   - answer: D
   - why: for-each uses `Type variable : collection`.

2. What happens if you call `fruits.remove(fruit)` inside a for-each over `fruits`?
   - A) A `ConcurrentModificationException` is thrown
   - B) The loop skips that fruit with no error
   - C) The fruit is removed safely
   - D) The program fixes itself
   - answer: A
   - why: for-each cannot safely handle changes to the collection during the loop.

3. How should you remove items while walking a list?
   - A) Use a bigger list
   - B) Use an `Iterator` and call `it.remove()`
   - C) Use `size()`
   - D) You cannot
   - answer: B
   - why: The iterator's `remove()` removes the current element safely.

4. When is for-each a good choice?
   - A) When you only need to visit every element
   - B) When you must delete elements
   - C) When you need to sort
   - D) When you have no collection
   - answer: A
   - why: for-each is simple and fine for reading every element.

---

## L15 · Stream Basics

- type: LESSON
- slug: 15-stream-basics
- minutes: 7
- xp: 15
- source pages: 36–40
- goal: After this page you can start a stream from a collection and use `forEach`, `filter` and `map`.

### Intro
Aggregate operations do work on a whole collection without you writing a loop. You tell Java what you want, not how to loop. The work flows through steps, like a pipeline.

### Section: The pipeline idea
`Collection -> filter -> map -> sort -> collect -> Result`

The example data is a list of fruits: `Apple`, `Orange`, `Mango`, `Banana`.

### Section: forEach: visit every element
`stream()` creates a stream from the collection. `forEach` does something with each element.
```java
fruits.stream()
      .forEach(System.out::println);
```
`System.out::println` means "print each element" (added explanation). The slides need these imports: `import java.util.*;` and `import java.util.stream.Collectors;`.

### Section: filter: select matching elements
`filter` keeps only the elements that match a rule. Here, fruits that start with `M`:
```java
fruits.stream()
      .filter(fruit -> fruit.startsWith("M"))
      .forEach(System.out::println);
```
It checks every fruit. If the fruit starts with `M`, it is kept. Otherwise it is ignored. Output (added example, worked out from the list): `Mango`.

`fruit -> fruit.startsWith("M")` is a short rule: "for each `fruit`, test `fruit.startsWith("M")`" (added explanation).

### Section: map: transform elements
`map` changes every element.
```java
fruits.stream()
      .map(String::toUpperCase)
      .forEach(System.out::println);
```
It converts every fruit to uppercase. Output (added example): `APPLE`, `ORANGE`, `MANGO`, `BANANA`.

### Visual (optional)
steps: `fruits` → `stream()` → `filter` → `map` → `forEach`, with a one-word caption under each: "source", "start", "keep", "change", "use".

### Key terms
| Term | Meaning |
|------|---------|
| Aggregate operation | An operation done on a whole collection without writing a loop. |
| `stream()` | Creates a stream from a collection. |
| `forEach` | Does an action for every element. |
| `filter` | Keeps only matching elements. |
| `map` | Transforms every element. |

### Flash quiz

1. Which call starts a stream from the collection `fruits`?
   - A) `fruits.start()`
   - B) `fruits.stream()`
   - C) `fruits.iterator()`
   - D) `fruits.map()`
   - answer: B
   - why: `stream()` creates a stream from the collection.

2. What does `.filter(fruit -> fruit.startsWith("M"))` keep?
   - A) Fruits that end with `M`
   - B) All fruits
   - C) Fruits that start with `M`
   - D) Fruits that contain no `M`
   - answer: C
   - why: Fruits that start with `M` are kept. The others are ignored.

3. What does `.map(String::toUpperCase)` do?
   - A) Removes uppercase fruits
   - B) Counts the fruits
   - C) Sorts the fruits
   - D) Converts every fruit to uppercase
   - answer: D
   - why: `map` transforms every element. Here it turns each string into uppercase.

4. What do aggregate operations let you avoid?
   - A) Writing explicit loops
   - B) Using collections
   - C) Importing packages
   - D) Using strings
   - answer: A
   - why: You tell Java what you want, and it does the looping.

---

## L16 · Sort and Collect

- type: LESSON
- slug: 16-sort-and-collect
- minutes: 6
- xp: 15
- source pages: 41–43
- goal: After this page you can sort a stream and store the result in a new list.

### Intro
The last two pipeline steps put your results in order and save them in a collection.

### Section: sorted: sort elements
```java
fruits.stream()
      .sorted()
      .forEach(System.out::println);
```
`sorted()` sorts the elements in alphabetical order. Output (added example): `Apple`, `Banana`, `Mango`, `Orange`.

### Section: collect: store the result
`collect` stores the result of the pipeline in a new collection.
```java
List<String> longNames =
    fruits.stream()
          .filter(fruit -> fruit.length() > 5)
          .collect(Collectors.toList());

System.out.println(longNames);
```
This stores the filtered results in a new list. It needs `import java.util.stream.Collectors;`. Output (added example): `[Orange, Banana]`.

### Section: The whole pipeline
```java
List<Integer> numbers = Arrays.asList(5, 8, 2, 11, 14, 7, 10);

List<Integer> result =
    numbers.stream()
           .filter(num -> num % 2 == 0)
           .map(num -> num * 2)
           .sorted()
           .collect(Collectors.toList());

System.out.println(result);
```
Output: `[4, 16, 20, 28]`.

Step by step (added explanation): `filter` keeps the even numbers `8, 2, 14, 10`. `map` doubles them to `16, 4, 28, 20`. `sorted` puts them in order `4, 16, 20, 28`. `collect` stores them in a list.

### Visual (optional)
steps with values: `[5, 8, 2, 11, 14, 7, 10]` → filter even → `[8, 2, 14, 10]` → map ×2 → `[16, 4, 28, 20]` → sorted → `[4, 16, 20, 28]` → collect → List.

### Key terms
| Term | Meaning |
|------|---------|
| `sorted()` | Sorts the stream elements in natural order. |
| `collect()` | Stores the stream result in a collection. |
| `Collectors.toList()` | Collects the results into a new `List`. |
| Pipeline | A chain of steps: filter, map, sorted, collect. |

### Flash quiz

1. What does `.collect(Collectors.toList())` do?
   - A) Stores the result in a new list
   - B) Prints each element
   - C) Deletes the list
   - D) Sorts the elements
   - answer: A
   - why: `collect` with `toList()` gathers the stream into a new `List`.

2. In the numbers pipeline, what does `.filter(num -> num % 2 == 0)` keep?
   - A) Odd numbers
   - B) Numbers greater than 2
   - C) All numbers
   - D) Even numbers
   - answer: D
   - why: `num % 2 == 0` is true for even numbers.

3. What is printed by the full numbers pipeline?
   - A) `[4, 16, 20, 28]`
   - B) `[8, 2, 14, 10]`
   - C) `[16, 4, 28, 20]`
   - D) `[5, 11, 7]`
   - answer: A
   - why: The even numbers are doubled and then sorted, giving `[4, 16, 20, 28]`.

4. Why is `sorted()` placed before `collect()` in the pipeline?
   - A) `collect` cannot run first by accident
   - B) So the results are in order when they are stored
   - C) Because `sorted` creates the list
   - D) It makes no difference
   - answer: B
   - why: The steps run in the order you write them. Sorting first means the collected list is already in order.

---

## L17 · Build a Pipeline

- type: LAB
- slug: 17-build-a-pipeline
- minutes: 8
- xp: 28
- source pages: 36–43
- practises: L15, L16
- goal: Write stream pipelines with `filter`, `map`, `sorted` and `collect`.

### Brief
You will write two pipelines. One works on fruits, the other on numbers. Predict the output before you run each.

### Starter
```java
import java.util.*;
import java.util.stream.Collectors;

public class PipelineLab {
    public static void main(String[] args) {
        List<String> fruits = new ArrayList<>();
        fruits.add("Apple");
        fruits.add("Orange");
        fruits.add("Mango");
        fruits.add("Banana");

        List<Integer> numbers = Arrays.asList(5, 8, 2, 11, 14, 7, 10);

        // TODO: fruit pipeline
        // TODO: number pipeline
    }
}
```

### Tasks
1. Write a pipeline that keeps fruits with more than 5 letters, converts them to uppercase, sorts them, and collects them into a `List<String>`. Print it.
2. Write a pipeline that keeps the odd numbers, multiplies each by 3, sorts them, and collects them into a `List<Integer>`. Print it.
3. Predict both outputs before you run them.

### Expected result
Task 1 prints `[BANANA, ORANGE]`. Task 2 prints `[15, 21, 33]`.

### Hints
1. Use `fruit.length() > 5` inside `filter`, then `String::toUpperCase` in `map`.
2. A number is odd when `num % 2 != 0`.

### Solution
```java
List<String> longFruits =
    fruits.stream()
          .filter(fruit -> fruit.length() > 5)
          .map(String::toUpperCase)
          .sorted()
          .collect(Collectors.toList());
System.out.println(longFruits);   // [BANANA, ORANGE]

List<Integer> result =
    numbers.stream()
           .filter(num -> num % 2 != 0)
           .map(num -> num * 3)
           .sorted()
           .collect(Collectors.toList());
System.out.println(result);       // [15, 21, 33]
```
`Orange` and `Banana` have 6 letters, so they pass the filter. After `map` and `sorted` they are `BANANA` then `ORANGE`. The odd numbers are `5, 11, 7`. Tripled they are `15, 33, 21`, and sorted they are `15, 21, 33`. (added example: the data and rules are new, built from the slide pattern.)

---

## L18 · Maps

- type: LESSON
- slug: 18-maps
- minutes: 7
- xp: 15
- source pages: 5, 48–49
- goal: After this page you can choose a map class and use `put`, `get`, `containsKey` and `containsValue`.

### Intro
A `Map` stores key-value pairs. You look up a value by its key. Keys cannot repeat, and each key maps to at most one value.

### Section: Three map classes
```java
HashMap<Integer, String> map = new HashMap<>();
TreeMap<Integer, String> map = new TreeMap<>();
LinkedHashMap<Integer, String> map = new LinkedHashMap<>();
```
(The slide reuses the name `map` to show the three forms.)

| Feature | HashMap | LinkedHashMap | TreeMap |
|---|---|---|---|
| Ordering | No guaranteed order | Maintains insertion order | Sorted order (ascending by key) |
| Allows null key | Yes (one null key) | Yes (one null key) | No null key |
| Allows null values | Yes | Yes | Yes |
| Use when | Fast searching is needed | You need insertion order | You need sorted keys |

### Section: Map methods
- `V put(K key, V value)`: `map.put(key, value);` adds a key-value pair. It returns the previous value, or `null`.
- `V get(Object key)`: `map.get(key);` looks up the value for the key.
- `boolean containsKey(Object key)`: is this key in the map?
- `boolean containsValue(Object value)`: is this value in the map?

Small example (added example):
```java
Map<Integer, String> map = new HashMap<>();
map.put(101, "John");
String name = map.get(101);        // "John"
boolean has = map.containsKey(101); // true
```

### Visual (optional)
table: columns KEY | VALUE with rows `101 | John`, and a caption "Look up by key. No duplicate keys."

### Key terms
| Term | Meaning |
|------|---------|
| Map | A collection of key-value pairs. |
| Key | The unique label used to find a value. |
| Value | The data stored under a key. |
| `put` | Adds a key-value pair. |
| `get` | Looks up the value for a key. |

### Flash quiz

1. Which map keeps keys in ascending order?
   - A) `HashMap`
   - B) `LinkedHashMap`
   - C) `TreeMap`
   - D) None of them
   - answer: C
   - why: `TreeMap` keeps entries sorted in ascending key order.

2. What does `map.get(key)` do?
   - A) Adds a pair
   - B) Looks up the value for the key
   - C) Removes the key
   - D) Counts the pairs
   - answer: B
   - why: `get` looks up the associated value for the given key.

3. Which map does NOT allow a null key?
   - A) `HashMap`
   - B) `LinkedHashMap`
   - C) All three allow it
   - D) `TreeMap`
   - answer: D
   - why: The table says `TreeMap` has no null key. The other two allow one.

4. Which map would you pick if you need insertion order?
   - A) `LinkedHashMap`
   - B) `HashMap`
   - C) `TreeMap`
   - D) `SortedMap`
   - answer: A
   - why: `LinkedHashMap` maintains insertion order.

---

## L19 · List, Set or Map

- type: LESSON
- slug: 19-list-set-or-map
- minutes: 5
- xp: 12
- source pages: 50
- goal: After this page you can compare List, Set and Map by order, duplicates, index and key-value storage.

### Intro
You have now met three families. This page puts them side by side.

### Section: The comparison table
| Feature | List | Set | Map |
|---|---|---|---|
| Order | Yes | No (depends on implementation) | No (depends on implementation) |
| Duplicate values | Yes | No | Values: Yes |
| Duplicate keys | — | — | No |
| Index | Yes | No | No |
| Key-Value | No | No | Yes |

### Section: Reading the table
- A `List` keeps order, allows duplicates, and gives you access by index.
- A `Set` allows no duplicates. Whether it has an order depends on the class (`HashSet`, `LinkedHashSet` or `TreeSet`).
- A `Map` stores key-value pairs. Keys cannot repeat, but values can. Order depends on the class (`HashMap`, `LinkedHashMap` or `TreeMap`).

### Visual (optional)
table: reproduce the comparison table with a highlighted cell for each "Yes".

### Key terms
| Term | Meaning |
|------|---------|
| Index | A position number used to reach an element. Only `List` has it. |
| Key-value | A pair of a unique key and its value. Only `Map` has it. |

### Flash quiz

1. Which collection gives access by index?
   - A) `Set`
   - B) `Map`
   - C) `List`
   - D) `SortedSet`
   - answer: C
   - why: Only `List` has index access among the three.

2. Which statement about duplicates in a `Map` is true?
   - A) Duplicate keys are allowed
   - B) Duplicate keys are not allowed, but duplicate values are
   - C) Neither is allowed
   - D) Both are allowed
   - answer: B
   - why: Keys must be unique, and values may repeat.

3. Which is true for `Set`?
   - A) It has an index
   - B) It stores key-value pairs
   - C) It allows no duplicate values
   - D) It always keeps insertion order
   - answer: C
   - why: A `Set` allows no duplicates. Order depends on the implementation.

4. Which collection stores key-value pairs?
   - A) `List`
   - B) `Map`
   - C) `Set`
   - D) `TreeSet`
   - answer: B
   - why: `Map` is the only one with key-value storage.

---

## L20 · Choose a Collection

- type: LAB
- slug: 20-choose-a-collection
- minutes: 6
- xp: 25
- source pages: 24, 44, 48, 50
- practises: L10, L12, L18, L19
- goal: Pick the best collection class for each scenario and justify it.

### Brief
For each scenario, choose one class from this list: `ArrayList`, `LinkedList`, `HashSet`, `LinkedHashSet`, `TreeSet`, `HashMap`, `TreeMap`. Say why.

### Starter
```text
A. A list of books where the same title can appear twice and you often read by index.
B. A collection of student IDs with no duplicates, printed from smallest to largest.
C. Visitors to a website, no duplicates, shown in the order they first arrived.
D. A phone book: look up a number by a person's name, as fast as possible.
E. A to-do list where items are inserted and deleted very often.
F. Product codes with prices, always printed in ascending order of code.
```
(added example)

### Tasks
1. Choose a class for each scenario A to F.
2. Write one short reason for each choice.

### Expected result
A `ArrayList`, B `TreeSet`, C `LinkedHashSet`, D `HashMap`, E `LinkedList`, F `TreeMap`.

### Hints
1. Ask yourself: do I need duplicates, an index, a key, or an order?
2. `Tree...` means sorted. `LinkedHash...` means insertion order. `Hash...` means fastest.

### Solution
```text
A. ArrayList     - list allows duplicates and ArrayList is fast for access by index.
B. TreeSet       - no duplicates, and TreeSet keeps elements sorted.
C. LinkedHashSet - no duplicates, and it keeps insertion order.
D. HashMap       - key-value lookup, and HashMap is the fast one.
E. LinkedList    - faster insertion and deletion.
F. TreeMap       - key-value pairs, and it keeps keys in ascending order.
```
Each choice follows the tables in the chapter: List versus Set versus Map decides the family, and then order and speed decide the class.
