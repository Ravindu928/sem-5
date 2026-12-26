---
module: Database Systems
module_slug: database-systems
lesson: Chapter03
lesson_slug: chapter03
lesson_title: Data Modeling Using the Entity-Relationship (ER) Model
chapter_number: 3
source: class material/Database Systems/Chapter03.pdf
source_pages: 42
sub_lesson_count: 21
created: 2026-12-22
---

# Ch3 · Data Modeling Using the Entity-Relationship (ER) Model

## Overview
This chapter shows how to design a database on paper before you build it, using the Entity-Relationship (ER) model. You learn about entities, attributes, relationships, constraints and weak entity types, using a `COMPANY` database as the running example. After it, you can read an ER diagram and draw one from a list of requirements.

Note: the slide outline also lists Alternative Notations (UML class diagrams and others) and Relationships of Higher Degree. This PDF has no slides for those topics, so they are not planned here.

## Sub-lesson map

| #   | Title                          | Type   | Min | XP | Source pages | Slug |
|-----|--------------------------------|--------|-----|----|--------------|------|
| L1  | The Database Design Process    | LESSON | 6   | 15 | 3–6          | 01-the-database-design-process |
| L2  | The Company Requirements       | LESSON | 6   | 12 | 7–8          | 02-the-company-requirements |
| L3  | Entities and Attributes        | LESSON | 5   | 12 | 9            | 03-entities-and-attributes |
| L4  | Types of Attributes            | LESSON | 7   | 15 | 10–12        | 04-types-of-attributes |
| L5  | Value Sets                     | LESSON | 6   | 15 | 9, 16–17     | 05-value-sets |
| L6  | Classify the Attributes        | LAB    | 7   | 25 | 9–12, 16     | 06-classify-the-attributes |
| L7  | Entity Types and Sets          | LESSON | 6   | 15 | 13, 15, 20   | 07-entity-types-and-sets |
| L8  | Key Attributes                 | LESSON | 6   | 15 | 13–14, 20    | 08-key-attributes |
| L9  | Draw Entity Types              | LESSON | 6   | 15 | 18–20        | 09-draw-entity-types |
| L10 | Sketch a Student Entity        | LAB    | 8   | 25 | 13–20        | 10-sketch-a-student-entity |
| L11 | The First Company Design       | LESSON | 6   | 15 | 21–23        | 11-the-first-company-design |
| L12 | Relationship Types             | LESSON | 6   | 15 | 24–26        | 12-relationship-types |
| L13 | Relationship Sets              | LESSON | 6   | 15 | 25–28        | 13-relationship-sets |
| L14 | Company Relationships          | LESSON | 7   | 15 | 29–31        | 14-company-relationships |
| L15 | Cardinality Ratios             | LESSON | 7   | 15 | 32–34, 42    | 15-cardinality-ratios |
| L16 | Participation Constraints      | LESSON | 6   | 15 | 30, 32, 42   | 16-participation-constraints |
| L17 | Read the Constraints           | LAB    | 8   | 25 | 25–26, 30–34, 42 | 17-read-the-constraints |
| L18 | Recursive Relationships        | LESSON | 7   | 15 | 35–38        | 18-recursive-relationships |
| L19 | Weak Entity Types              | LESSON | 6   | 15 | 39           | 19-weak-entity-types |
| L20 | Relationship Attributes        | LESSON | 6   | 15 | 40–41        | 20-relationship-attributes |
| L21 | Design an ER Schema            | LAB    | 10  | 30 | 18–42        | 21-design-an-er-schema |

---

## L1 · The Database Design Process

- type: LESSON
- slug: 01-the-database-design-process
- minutes: 6
- xp: 15
- source pages: 3–6
- goal: After this page you can put the main phases of database design in order.

### Intro
You do not start a database by typing tables. You start by finding out what it must hold, and then you design it step by step.

### Section: Two main activities
- **Database design** designs the database itself.
- **Applications design** designs the programs and interfaces that use the database. It is generally considered part of software engineering.

This chapter focuses on **conceptual database design**. Its job is to design the **conceptual schema** (a high-level description of the data) for a database application.

### Section: The phases
The **miniworld** is the part of the real world that your database is about.

1. **Requirements collection and analysis** studies the miniworld. It gives you **data requirements** and **functional requirements** (what users need to do).
2. **Conceptual design** turns data requirements into a **conceptual schema** in a high-level data model.
3. **Logical design** (also called data model mapping) turns it into a schema in the data model of a specific DBMS (database management system).
4. **Physical design** produces the **internal schema**.

On the program side, functional requirements go through **functional analysis** (giving a high-level transaction specification), then **application program design**, then **transaction implementation**, which produces the **application programs**.

Everything up to conceptual design is **DBMS-independent**. From logical design on, the work is **DBMS-specific**.

### Section: Ways to do conceptual design
- **ER diagrams** (this chapter).
- **Enhanced ER (EER) diagrams** (Chapter 4).
- **Design tools**, used in industry to design and document large designs.
- **UML (Unified Modeling Language) class diagrams**, popular in industry to document conceptual designs.

### Visual (optional)
- steps (two branches from the first box): `Miniworld` → `Requirements collection and analysis`. Database branch: `Data requirements` → `Conceptual design` → `Conceptual schema` → `Logical design` → `Logical schema` → `Physical design` → `Internal schema`. Program branch: `Functional requirements` → `Functional analysis` → `Transaction specification` → `Application program design` → `Transaction implementation` → `Application programs`. Draw a dashed line at logical design labelled `DBMS-independent` above and `DBMS-specific` below.

### Key terms
| Term | Meaning |
|------|---------|
| Miniworld | The part of the real world the database is about |
| Conceptual design | Designing the high-level schema |
| Logical design | Mapping the design to a specific DBMS data model |
| Physical design | Producing the internal schema |

### Flash quiz
1. Which phase does this chapter focus on?
   - A) Physical design
   - B) Conceptual design
   - C) Transaction implementation
   - D) Functional analysis
   - answer: B
   - why: The chapter is about designing the conceptual schema.
2. Which comes right after conceptual design?
   - A) Physical design
   - B) Requirements collection
   - C) Logical design
   - D) Transaction implementation
   - answer: C
   - why: Logical design maps the conceptual schema to a specific DBMS data model.
3. Which phase does not depend on the DBMS you choose?
   - A) Conceptual design
   - B) Logical design
   - C) Physical design
   - D) Transaction implementation
   - answer: A
   - why: The dividing line falls at logical design. Conceptual design is DBMS-independent.
4. What does applications design focus on?
   - A) Files on disk
   - B) Entity types
   - C) Value sets
   - D) Programs and interfaces that access the database
   - answer: D
   - why: Applications design is about the software around the database.

---

## L2 · The Company Requirements

- type: LESSON
- slug: 02-the-company-requirements
- minutes: 6
- xp: 12
- source pages: 7–8
- goal: After this page you can pick out the things, facts and links in a requirements text.

### Intro
The whole chapter uses one example, a `COMPANY` database. Read its (simplified) requirements now. You will turn them into a design page by page.

### Section: Departments and projects
- The company is organized into `DEPARTMENT`s.
- Each department has a name, a number, and an employee who *manages* it. You keep the start date of the manager.
- A department may have several locations.
- Each department *controls* a number of `PROJECT`s.
- Each project has a unique name, a unique number, and a single location.

### Section: Employees and dependents
- You store each `EMPLOYEE`'s social security number, address, salary, sex and birthdate.
- Each employee *works for* one department, but may *work on* several projects.
- You keep the number of hours per week an employee works on each project.
- You keep the *direct supervisor* of each employee.
- Each employee may *have* a number of `DEPENDENT`s. For each dependent you keep name, sex, birthdate and relationship to the employee.

### Visual (optional)
- table: columns THING | FACTS TO KEEP | LINKS. Rows: DEPARTMENT | name, number, locations, manager start date | managed by an employee, controls projects; PROJECT | name, number, location | controlled by a department; EMPLOYEE | SSN, address, salary, sex, birthdate | works for a department, works on projects, has a supervisor, has dependents; DEPENDENT | name, sex, birthdate, relationship | belongs to an employee
- caption: "Nouns often become things to store. Verbs often become links." (added example)

### Key terms
| Term | Meaning |
|------|---------|
| Requirements | A description of what the database must keep |
| Dependent | A person linked to an employee whom the company keeps a record of |

### Flash quiz
1. How many departments does an employee work for?
   - A) One
   - B) Several
   - C) None
   - D) Exactly two
   - answer: A
   - why: Each employee works for one department, but may work on several projects.
2. Which may a department have several of?
   - A) Numbers
   - B) Names
   - C) Locations
   - D) Manager start dates for one manager
   - answer: C
   - why: The requirements say a department may have several locations.
3. What is true about a project's location?
   - A) It has many locations
   - B) It is located at a single location
   - C) It has no location
   - D) It uses the manager's address
   - answer: B
   - why: Each project is located at a single location.
4. Which fact is kept for each employee on each project?
   - A) Salary
   - B) Start date
   - C) Birthdate
   - D) Hours per week
   - answer: D
   - why: The database tracks the weekly hours an employee works on each project.

---

## L3 · Entities and Attributes

- type: LESSON
- slug: 03-entities-and-attributes
- minutes: 5
- xp: 12
- source pages: 9
- goal: After this page you can tell an entity, an attribute and a value apart.

### Intro
The ER model describes your miniworld with a few simple ideas. The first two are entities and attributes.

### Section: Entities
An **entity** is a specific thing or object in the miniworld that is represented in the database. Examples are the `EMPLOYEE` John Smith, the Research `DEPARTMENT` and the ProductX `PROJECT`.

### Section: Attributes
**Attributes** are properties that describe an entity. An `EMPLOYEE` entity may have `Name`, `SSN`, `Address`, `Sex` and `BirthDate`.

### Section: Values
A specific entity has a **value** for each of its attributes. Each attribute also has a **value set** (data type), such as integer, string, date or an enumerated type (a fixed list of choices).

```text
Name      = 'John Smith'
SSN       = '123456789'
Address   = '731, Fondren, Houston, TX'
Sex       = 'M'
BirthDate = '09-JAN-55'
```

### Visual (optional)
- token-breakdown: `EMPLOYEE John Smith` = entity | `Sex` = attribute | `'M'` = value

### Key terms
| Term | Meaning |
|------|---------|
| Entity | A specific thing in the miniworld |
| Attribute | A property that describes an entity |
| Value set | The data type of an attribute |

### Flash quiz
1. Which is an entity?
   - A) `Salary`
   - B) `'M'`
   - C) The Research department
   - D) String
   - answer: C
   - why: An entity is a specific thing, such as one department.
2. In `Sex='M'`, what is `'M'`?
   - A) A value
   - B) An attribute
   - C) An entity
   - D) A value set
   - answer: A
   - why: `Sex` is the attribute and `'M'` is its value for this entity.
3. What describes an entity?
   - A) Relationships only
   - B) Attributes
   - C) Phases
   - D) Interfaces
   - answer: B
   - why: Attributes are the properties used to describe an entity.
4. What is another name for a value set in this chapter?
   - A) Entity type
   - B) Key
   - C) Schema
   - D) Data type
   - answer: D
   - why: Each attribute has a value set, or data type.

---

## L4 · Types of Attributes

- type: LESSON
- slug: 04-types-of-attributes
- minutes: 7
- xp: 15
- source pages: 10–12
- goal: After this page you can classify an attribute as simple, composite or multi-valued.

### Intro
Not every attribute is a single plain value. Some have parts, and some hold many values.

### Section: Simple
Each entity has a single **atomic** (cannot be split) value for the attribute. Examples are `SSN` and `Sex`.

### Section: Composite
A **composite** attribute is made of several components.

```text
Address(Apt#, House#, Street, City, State, ZipCode, Country)
Name(FirstName, MiddleName, LastName)
```

Components can themselves be composite, which makes a hierarchy. In the figure below, `Address` has `Street_address`, `City`, `State` and `Zip`, and `Street_address` has `Number`, `Street` and `Apartment_number`.

### Section: Multi-valued
An entity may have several values for the attribute. Examples are `{Color}` of a `CAR` and `{PreviousDegrees}` of a `STUDENT`. Curly braces `{ }` mean multi-valued.

### Section: Nesting
Composite and multi-valued attributes can be nested to any number of levels, although this is rare.

```text
{PreviousDegrees(College, Year, Degree, Field)}
```

A student can have several previous degrees, and each one has four parts.

### Visual (optional)
- tree: root `Address`; children `Street_address`, `City`, `State`, `Zip`; `Street_address` has children `Number`, `Street`, `Apartment_number`
- caption: "( ) means parts. { } means many values."

### Key terms
| Term | Meaning |
|------|---------|
| Simple attribute | One atomic value per entity |
| Composite attribute | Made of components |
| Multi-valued attribute | Can have many values per entity |

### Flash quiz
1. Which is a simple attribute?
   - A) `Name(FirstName, LastName)`
   - B) `{Color}`
   - C) `Sex`
   - D) `{PreviousDegrees}`
   - answer: C
   - why: `Sex` holds one atomic value.
2. What do the braces in `{Color}` mean?
   - A) Multi-valued
   - B) Composite
   - C) Key
   - D) Optional
   - answer: A
   - why: Multi-valued attributes are written inside `{ }`.
3. What is `{PreviousDegrees(College, Year, Degree, Field)}`?
   - A) Simple
   - B) Composite only
   - C) Multi-valued only
   - D) Composite and multi-valued
   - answer: D
   - why: There can be many degrees, and each has four components.
4. In the `Address` hierarchy, where does `Apartment_number` belong?
   - A) Directly under `Address`
   - B) Under `Street_address`
   - C) Under `City`
   - D) Under `Zip`
   - answer: B
   - why: `Street_address` is composite and holds `Number`, `Street` and `Apartment_number`.

---

## L5 · Value Sets

- type: LESSON
- slug: 05-value-sets
- minutes: 6
- xp: 15
- source pages: 9, 16–17
- goal: After this page you can say what values an attribute is allowed to take.

### Intro
An attribute cannot hold just anything. Its value set says which values are possible.

### Section: What a value set is
A **value set** (also called a **domain**) specifies the set of values associated with an attribute. Each simple attribute has one.
- `Lastname` could be a character string of up to 15 characters.
- `Date` could have the form `MM-DD-YYYY`, where each letter stands for a digit.

Value sets are similar to data types in programming languages, such as `integer`, `character(n)`, `real` and `bit`.

### Section: The formal definition
Take an attribute `A` of an entity type `E` (a group of similar entities, explained soon) with value set `V`. Mathematically, `A` is a function:

```text
A : E -> P(V)
```

`P(V)` is the **power set** of `V`, which means all possible subsets of `V`. So each entity maps to a set of values. This covers both simple attributes (one value) and multi-valued attributes (many values).

The value of attribute `A` for entity `e` is written `A(e)`.

For example, if `car1` is red and black, then `Color(car1) = {red, black}`. (added example)

### Visual (optional)
- steps: entity `e` → attribute `A` → a subset of value set `V`

### Key terms
| Term | Meaning |
|------|---------|
| Value set (domain) | The set of values an attribute can take |
| Power set `P(V)` | All possible subsets of `V` |
| `A(e)` | The value of attribute `A` for entity `e` |

### Flash quiz
1. What is another name for a value set?
   - A) Entity set
   - B) Domain
   - C) Key
   - D) Schema
   - answer: B
   - why: Value sets are also called domains.
2. In `A : E -> P(V)`, what is `P(V)`?
   - A) The number of entities
   - B) The primary key
   - C) The set of all subsets of `V`
   - D) A list of entity types
   - answer: C
   - why: `P(V)` is the power set of `V`.
3. How do you write the value of attribute `A` for entity `e`?
   - A) `A(e)`
   - B) `e(A)`
   - C) `P(A)`
   - D) `V(E)`
   - answer: A
   - why: The chapter writes it as `A(e)`.
4. Why does the definition use a power set?
   - A) To make keys unique
   - B) To allow only one value
   - C) To sort values
   - D) To cover multi-valued attributes as well as simple ones
   - answer: D
   - why: A subset can hold one value or several.

---

## L6 · Classify the Attributes

- type: LAB
- slug: 06-classify-the-attributes
- minutes: 7
- xp: 25
- source pages: 9–12, 16
- practises: L3, L4, L5
- goal: Sort attributes into types and write them in the chapter's notation.

### Brief
You get a list of facts about a `STUDENT` entity. Decide what kind each attribute is, because this changes how you draw it later.

### Starter
```text
(added example)
1. StudentNumber   one number per student
2. Name            first, middle and last name
3. Phones          a student may have several phone numbers
4. Sex             one letter
5. PreviousDegrees several degrees, each with College, Year, Degree, Field
6. Address         street, city, state, zip
```

### Tasks
1. Label each attribute as simple, composite, multi-valued, or composite multi-valued.
2. Rewrite attributes 2, 3, 5 and 6 using `( )` and `{ }`.
3. Suggest a value set for `StudentNumber` and `Sex`.

### Expected result
Six labels, four rewritten attributes and two sensible value sets.

### Hints
1. Ask two questions: does it have parts, and can there be more than one?
2. Parts use `( )`. Many values use `{ }`. Some attributes need both.

### Solution
```text
1. simple
2. composite                 Name(FirstName, MiddleName, LastName)
3. multi-valued              {Phones}
4. simple
5. composite multi-valued    {PreviousDegrees(College, Year, Degree, Field)}
6. composite                 Address(Street, City, State, Zip)

StudentNumber: integer
Sex: enumerated type, for example 'M' or 'F'
```
Braces show many values. Parentheses show components. Other value sets are fine if they fit the data.

---

## L7 · Entity Types and Sets

- type: LESSON
- slug: 07-entity-types-and-sets
- minutes: 6
- xp: 15
- source pages: 13, 15, 20
- goal: After this page you can explain the difference between an entity type and an entity set.

### Intro
A company has many employees. You do not describe each one separately. You describe the group.

### Section: Entity type
Entities with the same basic attributes are grouped into an **entity type**. `EMPLOYEE` and `PROJECT` are entity types.

### Section: Entity set
The collection of entities of one type stored in the database is the **entity set** (sometimes called **entity collection**). It is the current **state** (contents right now) of that type.

The same name, such as `CAR`, is usually used for both the type and the set. They may also be given different names.

### Section: Example with CAR
```text
CAR
Registration(Number, State), Vehicle_id, Make, Model, Year, {Color}

CAR1: ((ABC 123, TEXAS), TK629, Ford Mustang, convertible, 2004, {red, black})
CAR2: ((ABC 123, NEW YORK), WP9872, Nissan Maxima, 4-door, 2005, {blue})
CAR3: ((VSY 720, TEXAS), TD729, Chrysler LeBaron, 4-door, 2002, {white, blue})
```
The first two lines are the entity type. The three cars are entities in the entity set. (A missing comma before `{red, black}` in the slide figure is fixed here.)

### Visual (optional)
- two boxes: left `Entity type: CAR` listing the attribute names; right `Entity set` listing CAR1, CAR2, CAR3
- caption: "Type: the description. Set: what is stored now."

### Key terms
| Term | Meaning |
|------|---------|
| Entity type | A group of entities with the same basic attributes |
| Entity set | The entities of a type currently stored |

### Flash quiz
1. What groups entities into one entity type?
   - A) The same attribute values
   - B) The same basic attributes
   - C) The same database user
   - D) The same creation date
   - answer: B
   - why: Entities with the same basic attributes form a type. Their values can differ.
2. What is the entity set?
   - A) The list of attribute names
   - B) The diagram symbol
   - C) The entities of that type stored now
   - D) The value sets
   - answer: C
   - why: The entity set is the current state.
3. You add a fourth car. What changes?
   - A) The entity set
   - B) The entity type
   - C) The value set of `Year`
   - D) Nothing
   - answer: A
   - why: A new entity joins the set. The description stays the same.
4. What is another name for entity set?
   - A) Entity schema
   - B) Domain
   - C) Weak entity
   - D) Entity collection
   - answer: D
   - why: The slides call it entity set or entity collection.

---

## L8 · Key Attributes

- type: LESSON
- slug: 08-key-attributes
- minutes: 6
- xp: 15
- source pages: 13–14, 20
- goal: After this page you can spot the key attributes of an entity type.

### Intro
You need a way to tell one entity from another. A key does that.

### Section: What a key is
A **key attribute** is an attribute for which each entity must have a unique value. `SSN` is a key of `EMPLOYEE`.

### Section: Composite keys
A key may be composite. `VehicleTagNumber` (`Number`, `State`) is a key of `CAR`. This is the license plate number.

In the `CAR` example, two cars both have the number `ABC 123`, but one is from Texas and one from New York. The pair is still unique. In the figure this attribute is named `Registration`.

### Section: More than one key
An entity type may have more than one key. `CAR` may have:
- `VehicleIdentificationNumber` (VIN), named `Vehicle_id` in the figure,
- `VehicleTagNumber(Number, State)`.

In ER diagrams **each key is underlined**. This differs from a relational schema, where only one "primary key" is underlined.

### Visual (optional)
- table: columns CAR | Registration (Number, State) | Vehicle_id, rows: CAR1 | ABC 123, TEXAS | TK629; CAR2 | ABC 123, NEW YORK | WP9872; CAR3 | VSY 720, TEXAS | TD729

### Key terms
| Term | Meaning |
|------|---------|
| Key attribute | An attribute whose value is unique for each entity |
| Composite key | A key made of components |

### Flash quiz
1. What must be true of a key attribute?
   - A) It is a number
   - B) It is multi-valued
   - C) Each entity has a unique value for it
   - D) Every entity has the same value
   - answer: C
   - why: A key tells entities apart.
2. Why is `Number` alone not enough in `Registration`?
   - A) Two states can use the same number
   - B) Numbers cannot be keys
   - C) It is multi-valued
   - D) It is underlined
   - answer: A
   - why: `ABC 123` exists in both Texas and New York.
3. How many keys can an entity type have in the ER model?
   - A) Exactly one
   - B) One or more
   - C) Always two
   - D) Only composite ones
   - answer: B
   - why: `CAR` has two keys. (Weak entity types, seen later, have none.)
4. Which keys are underlined in an ER diagram?
   - A) Only the primary key
   - B) Only composite keys
   - C) None
   - D) Every key
   - answer: D
   - why: The ER model underlines each key.

---

## L9 · Draw Entity Types

- type: LESSON
- slug: 09-draw-entity-types
- minutes: 6
- xp: 15
- source pages: 18–20
- goal: After this page you can draw an entity type and its attributes.

### Intro
ER diagrams use a few shapes. Learn them once and you can read any diagram in this chapter.

### Section: Boxes and ovals
- An **entity type** is a rectangle.
- An **attribute** is an oval, connected to its entity type.
- The components of a composite attribute connect to the composite attribute's oval.
- A **key attribute** is underlined.
- A **multi-valued** attribute is a double oval.

### Section: CAR as a diagram
The `CAR` rectangle has these ovals around it: `Registration` (underlined, with `State` and `Number` attached), `Vehicle_id` (underlined), `Make`, `Model`, `Year`, and `Color` (double oval).

### Section: The full notation
The chapter summarizes all symbols in one figure. You meet most of them later. The figure also shows a dashed oval for a **derived attribute** and a `(min, max)` label on relationships. These slides show the two symbols but do not explain them further.

### Visual (optional)
- diagram: the `CAR` entity type as described above
- table: columns SYMBOL | MEANING, rows: rectangle | Entity; double rectangle | Weak entity; diamond | Relationship; double diamond | Identifying relationship; oval | Attribute; oval with underlined name | Key attribute; double oval | Multivalued attribute; oval with smaller ovals attached | Composite attribute; dashed oval | Derived attribute; double line from E2 to R | Total participation of E2 in R; 1 and N on the lines | Cardinality ratio 1:N; (min, max) on a line | Structural constraint on participation

### Key terms
| Term | Meaning |
|------|---------|
| ER diagram | A drawing of an ER schema |
| Double oval | A multi-valued attribute |

### Flash quiz
1. What shape is an entity type?
   - A) Oval
   - B) Diamond
   - C) Rectangle
   - D) Circle
   - answer: C
   - why: Entity types are rectangles. Attributes are ovals.
2. How do you show a multi-valued attribute?
   - A) Double oval
   - B) Dashed oval
   - C) Underlined name
   - D) Double rectangle
   - answer: A
   - why: A double oval means many values.
3. Where do the components of a composite attribute connect?
   - A) Straight to the entity type
   - B) To the composite attribute's oval
   - C) To a diamond
   - D) To nothing
   - answer: B
   - why: `State` and `Number` attach to `Registration`.
4. How is a key attribute shown?
   - A) Bold box
   - B) Double line
   - C) Dashed oval
   - D) Underlined name
   - answer: D
   - why: Each key attribute is underlined.

---

## L10 · Sketch a Student Entity

- type: LAB
- slug: 10-sketch-a-student-entity
- minutes: 8
- xp: 25
- source pages: 13–20
- practises: L7, L8, L9
- goal: Draw an entity type with the correct symbols and write two entities for it.

### Brief
Turn a short description into an entity type. Then show a small entity set.

### Starter
```text
(added example)
A STUDENT has:
- a student number (different for every student)
- an email (different for every student)
- a name made of first name and last name
- one birthdate
- one or more phone numbers
```

### Tasks
1. Name the entity type and list its keys.
2. For each attribute, say which shape you draw and how it connects.
3. Write two entities that would be in the entity set.

### Expected result
One rectangle, correctly styled ovals, and two entities that do not share any key value.

### Hints
1. "Different for every student" tells you something special.
2. There are two keys, one composite attribute and one multi-valued attribute.

### Solution
```text
Rectangle: STUDENT
  Student_number   oval, underlined (key)
  Email            oval, underlined (key)
  Name             oval, with ovals First_name and Last_name attached
  Birthdate        oval
  Phone            double oval

(1001, amy@uni.edu, (Amy, Perera), 04-12-2003, {0711111111})
(1002, ben@uni.edu, (Ben, Silva), 09-30-2002, {0722222222, 0112222222})
```
Both keys are underlined, and the two entities differ in both of them.

---

## L11 · The First Company Design

- type: LESSON
- slug: 11-the-first-company-design
- minutes: 6
- xp: 15
- source pages: 21–23
- goal: After this page you can find entity types in a requirements text.

### Intro
Now apply what you know to `COMPANY`. The first draft uses only entity types and attributes.

### Section: Four entity types
From the requirements you can identify `DEPARTMENT`, `PROJECT`, `EMPLOYEE` and `DEPENDENT`. Their attributes come from the requirements description.

### Section: The draft
```text
DEPARTMENT: Name (key), Number (key), {Locations}, Manager, Manager_start_date
PROJECT:    Name (key), Number (key), Location, Controlling_department
EMPLOYEE:   Name(Fname, Minit, Lname), Ssn (key), Sex, Salary, Birth_date,
            Address, Department, Supervisor, {Works_on(Project, Hours)}
DEPENDENT:  Employee, Dependent_name, Sex, Birth_date, Relationship
```

### Section: It is not finished
The first design is typically not complete. Some things in the requirements are better shown as **relationships** (links between entities). The ER model has three main concepts:
- **entities** (with entity types and entity sets),
- **attributes** (simple, composite, multivalued),
- **relationships** (with relationship types and relationship sets).

### Visual (optional)
- four entity boxes with their ovals as listed above; `Locations` and `Works_on` as double ovals; `Project` and `Hours` attached to `Works_on`

### Key terms
| Term | Meaning |
|------|---------|
| Initial design | A first draft made of entity types and attributes |
| Relationship | A link between entities |

### Flash quiz
1. Which is not one of the four initial entity types?
   - A) `PROJECT`
   - B) `DEPENDENT`
   - C) `SALARY`
   - D) `DEPARTMENT`
   - answer: C
   - why: `Salary` is an attribute of `EMPLOYEE`.
2. In the draft, what is `Works_on`?
   - A) A composite multi-valued attribute
   - B) A key
   - C) An entity type
   - D) A simple attribute
   - answer: A
   - why: An employee can work on many projects, each with `Project` and `Hours`.
3. Why is `Locations` multi-valued?
   - A) Projects move often
   - B) A department may have several locations
   - C) It is a key
   - D) It has parts
   - answer: B
   - why: The requirements say a department may have several locations.
4. What is added next to refine the design?
   - A) Physical files
   - B) Programs
   - C) Value sets only
   - D) Relationships
   - answer: D
   - why: Some attributes will be replaced by relationships.

---

## L12 · Relationship Types

- type: LESSON
- slug: 12-relationship-types
- minutes: 6
- xp: 15
- source pages: 24–26
- goal: After this page you can name a relationship type, its participants and its degree.

### Intro
Entities are connected. John Smith works on a project. Franklin Wong manages a department. The ER model calls these links relationships.

### Section: Relationships
A **relationship** relates two or more distinct entities with a specific meaning.
- `EMPLOYEE` John Smith *works on* the ProductX `PROJECT`.
- `EMPLOYEE` Franklin Wong *manages* the Research `DEPARTMENT`.

### Section: Relationship types
Relationships of the same type are grouped into a **relationship type**. In `WORKS_ON`, employees and projects participate. In `MANAGES`, employees and departments participate.

### Section: Degree
The **degree** of a relationship type is the number of participating entity types. `MANAGES` and `WORKS_ON` are both **binary** (degree 2).

### Visual (optional)
- instance diagram: left set `e1, e2, e3, e4` (EMPLOYEE), middle squares `r1`–`r7` (WORKS_ON), right set `p1`–`p4` (PROJECT). Links: r1 = e1–p1, r2 = e2–p1, r3 = e2–p4, r4 = e3–p2, r5 = e3–p3, r6 = e3–p4, r7 = e4–p3

### Key terms
| Term | Meaning |
|------|---------|
| Relationship | A meaningful link between distinct entities |
| Relationship type | A group of relationships of the same kind |
| Degree | The number of participating entity types |
| Binary | Degree 2 |

### Flash quiz
1. Which is a relationship, not a relationship type?
   - A) `WORKS_ON`
   - B) `MANAGES`
   - C) Franklin Wong manages the Research department
   - D) `EMPLOYEE`
   - answer: C
   - why: It links two specific entities.
2. What is the degree of a relationship type?
   - A) The number of participating entity types
   - B) The number of stored relationships
   - C) The number of attributes
   - D) The number of keys
   - answer: A
   - why: Degree counts the participating entity types.
3. `WORKS_ON` is between which entity types?
   - A) `EMPLOYEE` and `DEPARTMENT`
   - B) `EMPLOYEE` and `PROJECT`
   - C) `PROJECT` and `DEPARTMENT`
   - D) `EMPLOYEE` and `DEPENDENT`
   - answer: B
   - why: Employees work on projects.
4. What is a relationship type with degree 2 called?
   - A) Unary
   - B) Weak
   - C) Composite
   - D) Binary
   - answer: D
   - why: Binary means two participating entity types.

---

## L13 · Relationship Sets

- type: LESSON
- slug: 13-relationship-sets
- minutes: 6
- xp: 15
- source pages: 25–28
- goal: After this page you can separate a relationship type from its set and draw the type.

### Intro
Just like entities, relationships have a description and a current content.

### Section: Type and set
A **relationship type** is the schema description. It identifies the relationship name, the participating entity types and certain constraints.

A **relationship set** is the current set of relationship instances in the database. It is the current **state** of the type.

### Section: Instances
Each **instance** in the set relates individual entities, one from each participating entity type. In `WORKS_FOR`:

```text
r1: e1 - d1     r2: e2 - d2     r3: e3 - d1     r4: e4 - d2
r5: e5 - d3     r6: e6 - d1     r7: e7 - d3
```
`e` is an employee and `d` is a department.

### Section: Drawing a relationship type
- Use a **diamond**.
- Connect it to the participating entity types with straight lines.
- Do not use arrows. The name should typically read from left to right and top to bottom.

### Visual (optional)
- instance diagram of `WORKS_FOR` using the seven instances above
- diagram: `[EMPLOYEE] —— <WORKS_FOR> —— [DEPARTMENT]`

### Key terms
| Term | Meaning |
|------|---------|
| Relationship type | The description of a relationship |
| Relationship set | The instances stored now |
| Relationship instance | One link between specific entities |

### Flash quiz
1. What does a relationship type identify?
   - A) Only the stored links
   - B) The name, participating entity types and certain constraints
   - C) Only the attribute values
   - D) The programs that use it
   - answer: B
   - why: It is the schema description.
2. What is a relationship set?
   - A) The diamond symbol
   - B) The list of entity types
   - C) A group of constraints
   - D) The current instances of the type
   - answer: D
   - why: It is the current state of the relationship type.
3. Which shape shows a relationship type?
   - A) Diamond
   - B) Rectangle
   - C) Oval
   - D) Double oval
   - answer: A
   - why: Relationship types are diamonds.
4. In `r3: e3 - d1`, what does `r3` relate?
   - A) Two departments
   - B) Two employees
   - C) One employee and one department
   - D) All employees of `d1`
   - answer: C
   - why: An instance takes one entity from each participating type.

---

## L14 · Company Relationships

- type: LESSON
- slug: 14-company-relationships
- minutes: 7
- xp: 15
- source pages: 29–31
- goal: After this page you can list the six `COMPANY` relationship types and say which attributes they replace.

### Intro
Read the requirements again, looking for links. You find six relationship types, all binary.

### Section: The six types
- `WORKS_FOR`: `EMPLOYEE`, `DEPARTMENT`
- `MANAGES`: `EMPLOYEE`, `DEPARTMENT`
- `CONTROLS`: `DEPARTMENT`, `PROJECT`
- `WORKS_ON`: `EMPLOYEE`, `PROJECT`
- `SUPERVISION`: `EMPLOYEE` (as subordinate), `EMPLOYEE` (as supervisor)
- `DEPENDENTS_OF`: `EMPLOYEE`, `DEPENDENT`

### Section: Attributes become relationships
Some attributes from the first draft are now relationships:
- `Manager` of `DEPARTMENT` becomes `MANAGES`.
- `Works_on` of `EMPLOYEE` becomes `WORKS_ON`.
- `Department` of `EMPLOYEE` becomes `WORKS_FOR`.
- The others follow the same way.

### Section: Same pair, different meaning
More than one relationship type can exist between the same entity types. `MANAGES` and `WORKS_FOR` both join `EMPLOYEE` and `DEPARTMENT`. They have different meanings and different instances.

### Section: The refined diagram
Lines, numbers and double borders are explained in the next pages.

```text
(Figure 3.2 of the slides, written as a list)
EMPLOYEE: Ssn (key), Bdate, Name(Fname, Minit, Lname), Address, Salary, Sex
DEPARTMENT: Name (key), Number (key), {Locations}, Number_of_employees (derived)
PROJECT: Name (key), Number (key), Location
DEPENDENT (weak): Name (partial key), Sex, Birth_date, Relationship

WORKS_FOR      EMPLOYEE N (total)    - DEPARTMENT 1 (total)
MANAGES        EMPLOYEE 1 (partial)  - DEPARTMENT 1 (total)    attribute Start_date
CONTROLS       DEPARTMENT 1 (partial) - PROJECT N (total)
WORKS_ON       EMPLOYEE M (total)    - PROJECT N (total)       attribute Hours
SUPERVISION    Supervisor 1 (partial) - Supervisee N (partial)
DEPENDENTS_OF  EMPLOYEE 1 (partial)  - DEPENDENT N (total)     identifying
```

### Visual (optional)
- diagram: the full `COMPANY` ER diagram built from the list above. Total = double line, partial = single line, `DEPENDENT` as double rectangle, `DEPENDENTS_OF` as double diamond, `Number_of_employees` as dashed oval, `Name` of `DEPENDENT` with a dashed underline. This same diagram is reused in L16, L18, L19 and L20.

### Key terms
| Term | Meaning |
|------|---------|
| `WORKS_FOR` | Links an employee to the department they work for |
| `MANAGES` | Links a manager to a department |
| `SUPERVISION` | Links a supervisor to a supervisee |

### Flash quiz
1. How many relationship types are identified?
   - A) Four
   - B) Five
   - C) Seven
   - D) Six
   - answer: D
   - why: `WORKS_FOR`, `MANAGES`, `CONTROLS`, `WORKS_ON`, `SUPERVISION` and `DEPENDENTS_OF`.
2. Which replaces the `Department` attribute of `EMPLOYEE`?
   - A) `WORKS_FOR`
   - B) `MANAGES`
   - C) `CONTROLS`
   - D) `WORKS_ON`
   - answer: A
   - why: `WORKS_FOR` records the department an employee belongs to.
3. Why keep both `MANAGES` and `WORKS_FOR`?
   - A) Every relationship needs a copy
   - B) One is for weak entities
   - C) They have different meanings and instances
   - D) One is ternary
   - answer: C
   - why: Managing a department differs from working in it.
4. Which relationship type joins `DEPARTMENT` and `PROJECT`?
   - A) `WORKS_ON`
   - B) `CONTROLS`
   - C) `SUPERVISION`
   - D) `DEPENDENTS_OF`
   - answer: B
   - why: Each department controls a number of projects.

---

## L15 · Cardinality Ratios

- type: LESSON
- slug: 15-cardinality-ratios
- minutes: 7
- xp: 15
- source pages: 32–34, 42
- goal: After this page you can choose between 1:1, 1:N, N:1 and M:N.

### Intro
Constraints say what links are allowed. The first kind limits how many. The slides call these relationship constraints "ratio constraints".

### Section: Maximum participation
The **cardinality ratio** of a binary relationship specifies the *maximum* participation.
- **1:1** one-to-one
- **1:N** one-to-many, or **N:1** many-to-one
- **M:N** many-to-many

### Section: N:1 example
In `WORKS_FOR`, many employees can work for one department, but each employee works for only one. In the instance figure, `d1` is linked to `e1`, `e3` and `e6`.

### Section: M:N example
In `WORKS_ON`, one employee can work on many projects, and one project can have many employees. `e3` works on `p2`, `p3` and `p4`. `p1` has `e1` and `e2`.

### Section: How to draw it
Put the numbers on the relationship lines. These constraints are easy to specify for binary relationship types.

In `COMPANY`, `MANAGES` is 1:1: an employee manages at most one department, and a department has one manager.

### Visual (optional)
- instance diagrams: `WORKS_FOR` (r1 e1–d1, r2 e2–d2, r3 e3–d1, r4 e4–d2, r5 e5–d3, r6 e6–d1, r7 e7–d3) and `WORKS_ON` (r1 e1–p1, r2 e2–p1, r3 e2–p4, r4 e3–p2, r5 e3–p3, r6 e3–p4, r7 e4–p3)
- diagram: `[EMPLOYEE] —N— <WORKS_FOR> —1— [DEPARTMENT]`

### Key terms
| Term | Meaning |
|------|---------|
| Cardinality ratio | The maximum participation in a relationship |
| M:N | Many on both sides |

### Flash quiz
1. What does a cardinality ratio specify?
   - A) Minimum participation
   - B) Maximum participation
   - C) The degree
   - D) The number of attributes
   - answer: B
   - why: It limits the most links an entity can have.
2. What is the ratio of `WORKS_ON`?
   - A) M:N
   - B) 1:1
   - C) 1:N
   - D) N:1
   - answer: A
   - why: Both sides can have many.
3. A person has at most one passport, and a passport belongs to one person. (added example) What is the ratio?
   - A) 1:N
   - B) M:N
   - C) 1:1
   - D) N:1
   - answer: C
   - why: Each side links to at most one.
4. Reading `EMPLOYEE` to `DEPARTMENT`, what is `WORKS_FOR`?
   - A) 1:1
   - B) M:N
   - C) 1:N
   - D) N:1
   - answer: D
   - why: Many employees work for one department.

---

## L16 · Participation Constraints

- type: LESSON
- slug: 16-participation-constraints
- minutes: 6
- xp: 15
- source pages: 30, 32, 42
- goal: After this page you can decide if participation is total or partial.

### Intro
The second constraint asks: must an entity take part at all?

### Section: Minimum participation
The **participation constraint** (also called **existence dependency constraint**) specifies the *minimum* participation. It is set for each participating entity type.
- **Zero:** optional. This is **partial** participation. The entity is not existence-dependent.
- **One or more:** mandatory. This is **total** participation. The entity is existence-dependent.

### Section: How to draw it
Total participation is a **double line**. Partial participation is a **single line**.

### Section: COMPANY examples
In `MANAGES`, every department must have a manager, so `DEPARTMENT` is total. Not every employee manages a department, so `EMPLOYEE` is partial.

In `WORKS_FOR`, both sides are total.

### Visual (optional)
- diagram: `[EMPLOYEE] —1— <MANAGES> =1= [DEPARTMENT]` with the double line labelled "total" and the single line labelled "partial"

### Key terms
| Term | Meaning |
|------|---------|
| Total participation | Every entity must take part (existence dependency) |
| Partial participation | Taking part is optional |

### Flash quiz
1. What does a participation constraint specify?
   - A) Maximum participation
   - B) Minimum participation
   - C) The key
   - D) The value set
   - answer: B
   - why: It says whether zero links are allowed.
2. How is total participation drawn?
   - A) Single line
   - B) Arrow
   - C) Double line
   - D) Dashed oval
   - answer: C
   - why: Total is a double line. Partial is a single line.
3. In `MANAGES`, why is `EMPLOYEE` partial?
   - A) Not every employee manages a department
   - B) Every employee is a manager
   - C) It is a weak entity type
   - D) The ratio is M:N
   - answer: A
   - why: Managing is optional for employees.
4. Another name for total participation is
   - A) Cardinality ratio
   - B) Degree
   - C) Partial key
   - D) Existence dependency
   - answer: D
   - why: The entity depends on the relationship to exist.

---

## L17 · Read the Constraints

- type: LAB
- slug: 17-read-the-constraints
- minutes: 8
- xp: 25
- source pages: 25–26, 30–34, 42
- practises: L15, L16
- goal: Turn sentences into cardinality ratios and participation constraints.

### Brief
Decide the two constraints for each rule. This is how you go from words to lines and numbers.

### Starter
```text
(added example; the rules follow the COMPANY diagram except rule 4)
1. CONTROLS: a department may control many projects or none.
   Every project is controlled by exactly one department.
2. WORKS_ON: every employee works on at least one project, possibly many.
   Every project has at least one employee, possibly many.
3. DEPENDENTS_OF: an employee may have many dependents or none.
   Every dependent belongs to exactly one employee.
4. HAS_LOCKER: a student may have one locker or none.
   A locker is used by at most one student.
```

### Tasks
1. Give the cardinality ratio of each rule (first entity type : second).
2. Say total or partial for each side.
3. Say which lines are double.

### Expected result
Four ratios and eight participation choices.

### Hints
1. "How many at most?" gives the ratio. "Can it be none?" gives participation.
2. "Every ... " usually means total. "may ... or none" means partial.

### Solution
```text
1. DEPARTMENT:PROJECT = 1:N    DEPARTMENT partial, PROJECT total
2. EMPLOYEE:PROJECT  = M:N     both total
3. EMPLOYEE:DEPENDENT = 1:N    EMPLOYEE partial, DEPENDENT total
4. STUDENT:LOCKER    = 1:1     both partial

Double lines: PROJECT in 1; EMPLOYEE and PROJECT in 2; DEPENDENT in 3; none in 4.
```
The ratio comes from the maximum. The line style comes from the minimum.

---

## L18 · Recursive Relationships

- type: LESSON
- slug: 18-recursive-relationships
- minutes: 7
- xp: 15
- source pages: 35–38
- goal: After this page you can read a recursive relationship using role names.

### Intro
A supervisor is an employee. The person they supervise is also an employee. So one entity type takes part twice.

### Section: Definition
A **recursive** (or **self-referencing**) relationship type is between the same entity type in **distinct roles**. A **role** is the part an entity plays in the relationship.

### Section: SUPERVISION
`EMPLOYEE` participates twice:
- the **supervisor** (boss) role,
- the **supervisee** (subordinate or worker) role.

Each instance relates two distinct employees, one in each role.

### Section: Reading the instances
The figure labels the supervisor link `1` and the supervisee link `2`.

```text
instance   supervisor (1)   supervisee (2)
r1         e5               e1
r2         e1               e2
r3         e1               e3
r4         e5               e4
r5         e4               e6
r6         e4               e7
```

### Section: Drawing it
Draw both lines from `EMPLOYEE` to the `SUPERVISION` diamond. Write the **role names** on the lines to tell them apart. In `COMPANY`, `Supervisor` is on the `1` side and `Supervisee` is on the `N` side. Both lines are single (partial).

Here `1` and `N` are cardinality numbers. In the instance figure above, `1` and `2` are only role labels.

### Visual (optional)
- tree: e5 → e1, e4; e1 → e2, e3; e4 → e6, e7
- diagram: `EMPLOYEE` with two lines to diamond `SUPERVISION`, labelled `Supervisor 1` and `Supervisee N`

### Key terms
| Term | Meaning |
|------|---------|
| Recursive relationship type | Same entity type participates in distinct roles |
| Role | The part an entity plays |

### Flash quiz
1. Another name for a recursive relationship type is
   - A) Identifying
   - B) Weak
   - C) Self-referencing
   - D) Ternary
   - answer: C
   - why: The entity type refers to itself.
2. Why are role names needed?
   - A) To tell the two participations apart
   - B) To make keys unique
   - C) To replace the diamond
   - D) To show multi-valued attributes
   - answer: A
   - why: Both lines go to the same entity type.
3. In the table, who supervises `e2`?
   - A) `e5`
   - B) `e1`
   - C) `e3`
   - D) `e4`
   - answer: B
   - why: `r2` has `e1` as supervisor and `e2` as supervisee.
4. What is the ratio of supervisor to supervisee?
   - A) M:N
   - B) 1:1
   - C) N:1
   - D) 1:N
   - answer: D
   - why: One supervisor can have many supervisees.

---

## L19 · Weak Entity Types

- type: LESSON
- slug: 19-weak-entity-types
- minutes: 6
- xp: 15
- source pages: 39
- goal: After this page you can identify a weak entity type, its owner and its partial key.

### Intro
Two employees can each have a child called Alice. The name alone cannot tell the two apart. (added example)

### Section: Definition
A **weak entity type** has no key attribute and is **identification-dependent** on another entity type. It must participate in an **identifying relationship type** with an **owner** (or identifying) entity type.

### Section: How entities are identified
By the combination of:
- a **partial key** of the weak entity type, and
- the particular owner entity it is related to.

### Section: DEPENDENT
- `DEPENDENT` is a weak entity type.
- Its partial key is the dependent's first name, `Name`.
- Its owner is `EMPLOYEE`, through the identifying relationship `DEPENDENTS_OF`.

### Section: How to draw it
Use a **double rectangle** for the weak entity type and a **double diamond** for the identifying relationship. In the `COMPANY` diagram, the partial key `Name` has a dashed underline, and `DEPENDENT` has a double (total) line.

### Visual (optional)
- diagram: `[EMPLOYEE] —1— <<DEPENDENTS_OF>> =N= [[DEPENDENT]]`, `Name` with dashed underline
- table: columns OWNER Ssn | PARTIAL KEY Name | unique together? rows: 111111111 | Alice | yes; 222222222 | Alice | yes (added example)

### Key terms
| Term | Meaning |
|------|---------|
| Weak entity type | Has no key of its own |
| Owner entity type | The type that helps identify it |
| Identifying relationship | The link to the owner |
| Partial key | Tells apart weak entities of the same owner |

### Flash quiz
1. What does a weak entity type lack?
   - A) Attributes
   - B) A key attribute
   - C) Relationships
   - D) A name
   - answer: B
   - why: It cannot be identified by its own attributes alone.
2. How is a `DEPENDENT` identified?
   - A) By `Sex` only
   - B) By first name only
   - C) By first name and the related employee
   - D) By birthdate only
   - answer: C
   - why: Partial key plus owner entity.
3. Which symbol shows an identifying relationship?
   - A) Double diamond
   - B) Single diamond
   - C) Double oval
   - D) Dashed oval
   - answer: A
   - why: The identifying relationship is a double diamond.
4. Which is the owner of `DEPENDENT`?
   - A) `PROJECT`
   - B) `DEPARTMENT`
   - C) `WORKS_ON`
   - D) `EMPLOYEE`
   - answer: D
   - why: `EMPLOYEE` is the identifying entity type.

---

## L20 · Relationship Attributes

- type: LESSON
- slug: 20-relationship-attributes
- minutes: 6
- xp: 15
- source pages: 40–41
- goal: After this page you can decide where an attribute belongs.

### Intro
Some facts do not belong to one entity. They belong to the link.

### Section: An example
A relationship type can have attributes. `WORKS_ON` has `HoursPerWeek` (shown as `Hours` in the diagram). Its value is the number of hours per week that an employee works on a project.

The value depends on a particular (employee, project) pair. It is not a fact about the employee alone, or the project alone.

### Section: Where they are used
Most relationship attributes are used with **M:N** relationships. In a **1:N** relationship, the attribute can be moved to the entity type on the **N side**.

For example, a date when an employee joined a department (`WORKS_FOR`, N:1) could be stored on `EMPLOYEE`. (added example)

The `COMPANY` diagram also shows `Start_date` on `MANAGES`.

### Visual (optional)
- diagram: `[EMPLOYEE] =M= <WORKS_ON (Hours)> =N= [PROJECT]`
- table: columns EMPLOYEE | PROJECT | Hours, rows: e2 | p1 | 10; e2 | p4 | 30; e1 | p1 | 40 (added example)

### Key terms
| Term | Meaning |
|------|---------|
| Relationship attribute | A fact about a relationship instance |

### Flash quiz
1. Why is `Hours` on `WORKS_ON`?
   - A) Projects have one fixed number of hours
   - B) It depends on the employee and project pair
   - C) Entities cannot have numbers
   - D) It is a key
   - answer: B
   - why: One employee can work different hours on different projects.
2. Which relationships mostly use attributes?
   - A) 1:1
   - B) 1:N
   - C) M:N
   - D) Identifying only
   - answer: C
   - why: Most relationship attributes are used with M:N.
3. In a 1:N relationship, where can the attribute move?
   - A) To the entity type on the N side
   - B) To the entity type on the 1 side
   - C) To both sides
   - D) Nowhere
   - answer: A
   - why: Each N-side entity has at most one such link.
4. In the diagram, where is `Start_date` attached?
   - A) `EMPLOYEE`
   - B) `DEPARTMENT`
   - C) `WORKS_FOR`
   - D) `MANAGES`
   - answer: D
   - why: It is the date the manager started managing.

---

## L21 · Design an ER Schema

- type: LAB
- slug: 21-design-an-er-schema
- minutes: 10
- xp: 30
- source pages: 18–42
- practises: L9, L12–L20
- goal: Turn a set of requirements into a complete ER design.

### Brief
Do for a small college what the chapter did for `COMPANY`. Find entity types, attributes, relationships and constraints.

### Starter
```text
(added example)
- Each course has a unique code and a title.
- Each instructor has a unique staff number, a name (first and last),
  and one or more phone numbers.
- Each student has a unique student number and a name.
- Every course is taught by exactly one instructor.
  An instructor may teach many courses or none.
- Every student takes at least one course. A course may have no students.
  A grade is kept for each student in each course.
- An instructor may mentor other instructors.
  Each instructor has at most one mentor.
- A course may have assignments. They are numbered 1, 2, 3 ... inside each
  course, and each has a due date.
```

### Tasks
1. List the entity types and their attributes. Mark keys, composite and multi-valued attributes.
2. Find any weak entity type, its owner and its partial key.
3. List the relationship types with cardinality ratios.
4. Mark total or partial participation on each side.
5. Add role names and relationship attributes where needed.

### Expected result
Three regular entity types, one weak entity type and four relationship types, one of them recursive and one identifying.

### Hints
1. Assignment numbers repeat from course to course. What does that tell you?
2. A grade depends on two things. A mentor is also an instructor.

### Solution
```text
COURSE:      Code (key), Title
INSTRUCTOR:  Staff_number (key), Name(First, Last), {Phone}
STUDENT:     Student_number (key), Name
ASSIGNMENT (weak): Number (partial key), Due_date

TEACHES         INSTRUCTOR 1 (partial) - COURSE N (total)
ENROLLED_IN     STUDENT M (total)      - COURSE N (partial)     attribute Grade
MENTORS         Mentor 1 (partial)     - Mentee N (partial)     recursive on INSTRUCTOR
HAS_ASSIGNMENT  COURSE 1 (partial)     - ASSIGNMENT N (total)   identifying
```
`ASSIGNMENT` is weak because its number is unique only within one course. `Grade` sits on the M:N relationship because it depends on the student and the course together.
