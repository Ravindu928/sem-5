---
module: Database Systems
module_slug: database-systems
lesson: Chapter02
lesson_slug: chapter02
lesson_title: Database System Concepts and Architecture
chapter_number: 2
source: class material/Database Systems/Chapter02.pdf
source_pages: 25
sub_lesson_count: 16
created: 2026-12-22
---

# Ch2 · Database System Concepts and Architecture

## Overview
This chapter explains how a database is described: data models, schemas and states. It then shows the three-schema architecture, data independence, and the languages and interfaces of a DBMS. After it, you can say which level a change happens on and pick the right language or interface for a job.

Note: the slide outline also lists History of Data Models, Database System Utilities and Tools, Centralized and Client-Server Architectures, and Classification of DBMSs. This PDF has no slides for those topics, so they are not planned here.

## Sub-lesson map

| #   | Title                        | Type   | Min | XP | Source pages | Slug |
|-----|------------------------------|--------|-----|----|--------------|------|
| L1  | What a Data Model Is         | LESSON | 6   | 15 | 4            | 01-what-a-data-model-is |
| L2  | Data Model Operations        | LESSON | 4   | 10 | 5            | 02-data-model-operations |
| L3  | Kinds of Data Models         | LESSON | 7   | 15 | 6            | 03-kinds-of-data-models |
| L4  | Sort the Data Model Ideas    | LAB    | 6   | 20 | 4–6          | 04-sort-the-data-model-ideas |
| L5  | Database Schemas             | LESSON | 6   | 15 | 7, 11        | 05-database-schemas |
| L6  | Database States              | LESSON | 7   | 15 | 8–10, 12     | 06-database-states |
| L7  | Check the Database State     | LAB    | 8   | 25 | 9–12         | 07-check-the-database-state |
| L8  | Three Schema Levels          | LESSON | 7   | 15 | 13–15        | 08-three-schema-levels |
| L9  | Mappings Between Levels      | LESSON | 5   | 12 | 15–16        | 09-mappings-between-levels |
| L10 | Data Independence            | LESSON | 7   | 15 | 17–18        | 10-data-independence |
| L11 | Which Level Changed          | LAB    | 7   | 25 | 14–18        | 11-which-level-changed |
| L12 | Data Definition Languages    | LESSON | 6   | 15 | 19–20        | 12-data-definition-languages |
| L13 | Data Manipulation Languages  | LESSON | 8   | 20 | 19, 21–22    | 13-data-manipulation-languages |
| L14 | DBMS Interfaces              | LESSON | 6   | 15 | 23, 25       | 14-dbms-interfaces |
| L15 | Programming Language Access  | LESSON | 7   | 15 | 24           | 15-programming-language-access |
| L16 | Pick the Right Tool          | LAB    | 8   | 25 | 19–25        | 16-pick-the-right-tool |

---

## L1 · What a Data Model Is

- type: LESSON
- slug: 01-what-a-data-model-is
- minutes: 6
- xp: 15
- source pages: 4
- goal: After this page you can name the three things a data model describes.

### Intro
Before you build a database, you need a way to describe it. That way is called a data model.

### Section: The definition
A **data model** is a set of concepts that describes three things:
- the **structure** of a database,
- the **operations** that work on that structure,
- certain **constraints** that the database should obey.

### Section: Structure
**Constructs** are the building blocks you use to define the structure. They typically include:
- **elements**, and their **data types**,
- groups of elements, such as an **entity**, a **record** or a **table**,
- **relationships** among these groups.

For example, `Name` and `Class` are elements. Together with other elements they form a `STUDENT` group. (added example)

### Section: Constraints
A **constraint** is a restriction on what data is valid. Constraints must be enforced at all times.

For example, "a grade must be one of `A`, `B`, `C`, `D` or `F`" is a constraint. (added example)

### Visual (optional)
- token-breakdown: `Data model` = `Structure` (elements, data types, groups, relationships) + `Operations` (retrieve, update) + `Constraints` (rules for valid data)

### Key terms
| Term | Meaning |
|------|---------|
| Data model | Concepts that describe structure, operations and constraints of a database |
| Construct | A building block used to define the structure |
| Element | A single item of data, with a data type |
| Relationship | A link among groups of elements |
| Constraint | A restriction on valid data |

### Flash quiz
1. Which three things does a data model describe?
   - A) Structure, operations and constraints
   - B) Users, programs and files
   - C) Tables, screens and reports
   - D) Storage, network and backup
   - answer: A
   - why: A data model describes the structure, the operations on it, and the constraints it must obey.
2. Which of these is a group of elements?
   - A) A data type
   - B) A record
   - C) A constraint
   - D) An operation
   - answer: B
   - why: Entity, record and table are examples of groups of elements.
3. When must constraints be enforced?
   - A) Only when data is first loaded
   - B) Only when the DBA checks
   - C) At all times
   - D) Only during retrievals
   - answer: C
   - why: Constraints restrict valid data, and they must always hold.
4. What are constructs used for?
   - A) To speed up the computer
   - B) To print the data
   - C) To create user accounts
   - D) To define the database structure
   - answer: D
   - why: Constructs are the building blocks of the structure.

---

## L2 · Data Model Operations

- type: LESSON
- slug: 02-data-model-operations
- minutes: 4
- xp: 10
- source pages: 5
- goal: After this page you can tell a basic operation from a user-defined one.

### Intro
A data model does more than describe shapes. It also says what you can do with the data.

### Section: What operations do
Operations are used to specify **retrievals** (reading data) and **updates** (changing data). They do this by referring to the constructs of the data model, such as a record or a table.

### Section: Two kinds of operations
- **Basic model operations** are generic. Examples are `insert`, `delete` and `update`. They work on any data.
- **User-defined operations** are made for one job. Examples are `compute_student_gpa` and `update_inventory`.

### Visual (optional)
- table: columns KIND | EXAMPLES, rows: Basic model operation | `insert`, `delete`, `update`; User-defined operation | `compute_student_gpa`, `update_inventory`

### Key terms
| Term | Meaning |
|------|---------|
| Retrieval | Reading data from the database |
| Update | Changing data in the database |
| Basic model operation | A generic operation, such as `insert` |
| User-defined operation | An operation written for a specific job |

### Flash quiz
1. Which is a user-defined operation?
   - A) `insert`
   - B) `delete`
   - C) `compute_student_gpa`
   - D) `update`
   - answer: C
   - why: It is built for one specific job. The others are basic model operations.
2. What are data model operations used to specify?
   - A) Retrievals and updates
   - B) Screen colours and fonts
   - C) Disk sizes and speeds
   - D) Job titles and duties
   - answer: A
   - why: Operations say how data is read and changed.
3. How do operations point at the data?
   - A) By giving disk addresses only
   - B) By referring to the constructs of the data model
   - C) By naming the computer
   - D) By asking the DBA each time
   - answer: B
   - why: Operations are written in terms of the model's constructs.
4. Which set holds only basic model operations?
   - A) `insert`, `update_inventory`
   - B) `compute_student_gpa`, `delete`
   - C) `update_inventory`, `compute_student_gpa`
   - D) `insert`, `delete`, `update`
   - answer: D
   - why: These three are generic operations.

---

## L3 · Kinds of Data Models

- type: LESSON
- slug: 03-kinds-of-data-models
- minutes: 7
- xp: 15
- source pages: 6
- goal: After this page you can match a description to one of four categories of data models.

### Intro
Data models differ in how close they are to people or to the machine.

### Section: Conceptual data models
**Conceptual** models (also called high-level or semantic) use concepts that are close to the way many users see data. They are also called **entity-based** or **object-based** data models.

### Section: Physical data models
**Physical** models (also called low-level or internal) describe how data is stored in the computer. These details are usually specified in an ad-hoc way, through DBMS design and administration manuals. **Ad-hoc** means each system does it its own way. (added example)

### Section: Implementation data models
**Implementation** models (also called representational) sit between the two above. Many commercial DBMSs use them. The **relational** data model is an example.

### Section: Self-describing data models
**Self-describing** models keep the description of the data together with the data values. Examples are **XML**, **key-value stores** and some **NOSQL** systems.

```xml
<student>
  <name>Smith</name>
  <class>1</class>
</student>
```
Here the tags describe the values next to them. (added example)

### Visual (optional)
- steps: Conceptual (close to users) → Implementation (in between, e.g. relational) → Physical (close to storage). Show Self-describing as a separate box: description + values together.

### Key terms
| Term | Meaning |
|------|---------|
| Conceptual data model | Close to how users see data |
| Physical data model | Describes how data is stored |
| Implementation data model | In between; used by many commercial DBMSs |
| Self-describing data model | Description and values are kept together |

### Flash quiz
1. Which category is closest to the way users see data?
   - A) Physical
   - B) Conceptual
   - C) Internal
   - D) Low-level
   - answer: B
   - why: Conceptual models use concepts close to users. The other three names all mean the storage level.
2. The relational model is usually an example of which category?
   - A) Implementation
   - B) Physical
   - C) Self-describing
   - D) Low-level
   - answer: A
   - why: Implementation models, such as the relational model, are used in many commercial systems.
3. XML and key-value stores are examples of:
   - A) Physical data models
   - B) Entity-based data models
   - C) Schema diagrams
   - D) Self-describing data models
   - answer: D
   - why: They combine the description of data with the data values.
4. Which is another name for a physical data model?
   - A) Semantic
   - B) Representational
   - C) Internal
   - D) Object-based
   - answer: C
   - why: Physical models are also called low-level or internal.

---

## L4 · Sort the Data Model Ideas

- type: LAB
- slug: 04-sort-the-data-model-ideas
- minutes: 6
- xp: 20
- source pages: 4–6
- practises: L1, L2, L3
- goal: You sort examples into parts of a data model and into model categories.

### Brief
You will sort short items into the right groups. This checks that you can tell the parts and the kinds of data models apart.

### Starter
```text
Part A: Structure, Operation or Constraint?
 1. A STUDENT table with a Name element
 2. delete a record
 3. Credit_hours must be greater than 0
 4. compute_student_gpa
 5. A relationship between students and sections

Part B: Conceptual, Implementation, Physical or Self-describing?
 6. Relational model
 7. A description of which files and indexes hold the data on disk
 8. A key-value store
 9. An entity-based model that matches how users think
```
(added example)

### Tasks
1. Label items 1 to 5 as Structure, Operation or Constraint.
2. For each operation, say if it is basic or user-defined.
3. Label items 6 to 9 with a data model category.

### Expected result
Each item has exactly one label, and both operations are also marked basic or user-defined.

### Hints
1. A rule about which values are allowed is a constraint. An action is an operation.
2. Ask who the description is closest to: the user, the DBMS product, or the disk. If the data carries its own description, it is self-describing.

### Solution
```text
1. Structure
2. Operation (basic)
3. Constraint
4. Operation (user-defined)
5. Structure
6. Implementation
7. Physical
8. Self-describing
9. Conceptual
```
Structure is what the data looks like, operations are what you do, and constraints are the rules. Model categories differ by how close they are to users or to storage.

---

## L5 · Database Schemas

- type: LESSON
- slug: 05-database-schemas
- minutes: 6
- xp: 15
- source pages: 7, 11
- goal: After this page you can read a schema diagram and name its schema constructs.

### Intro
A database has a description and it has data. This page is about the description.

### Section: Schema
A **database schema** is the description of a database. It includes descriptions of the structure, the data types and the constraints.

### Section: Schema diagram and schema construct
A **schema diagram** is a drawing that shows most aspects of a schema. "Most" matters: a diagram does not show everything.

A **schema construct** is one component of the schema, or an object within it. `STUDENT` and `COURSE` are schema constructs.

### Section: A university schema
This is the schema diagram from the slides (Figure 2.1).

```text
STUDENT       | Name | Student_number | Class | Major |
COURSE        | Course_name | Course_number | Credit_hours | Department |
PREREQUISITE  | Course_number | Prerequisite_number |
SECTION       | Section_identifier | Course_number | Semester | Year | Instructor |
GRADE_REPORT  | Student_number | Section_identifier | Grade |
```
The diagram shows names only. It has no data in it.

### Visual (optional)
- schema diagram: five labelled rows of boxes, one box per column name, exactly as in the block above. Caption: "A schema diagram: names and structure, no data."

### Key terms
| Term | Meaning |
|------|---------|
| Database schema | The description of a database |
| Schema diagram | A drawing of most aspects of a schema |
| Schema construct | A component of the schema, such as `STUDENT` |

### Flash quiz
1. What is a database schema?
   - A) The data stored right now
   - B) A program that reads the database
   - C) The description of a database
   - D) A copy of the database
   - answer: C
   - why: The schema describes structure, data types and constraints.
2. Which is a schema construct?
   - A) `COURSE`
   - B) `CS1310`
   - C) `Anderson`
   - D) The grade `A`
   - answer: A
   - why: `COURSE` is a component of the schema. The others are data values.
3. What does a schema diagram show?
   - A) Every row of every table
   - B) Most aspects of a database schema
   - C) The disk layout only
   - D) The list of users
   - answer: B
   - why: It is an illustrative display of most aspects of a schema, not the data.
4. In Figure 2.1, which construct has `Prerequisite_number`?
   - A) `COURSE`
   - B) `SECTION`
   - C) `GRADE_REPORT`
   - D) `PREREQUISITE`
   - answer: D
   - why: `PREREQUISITE` holds `Course_number` and `Prerequisite_number`.

---

## L6 · Database States

- type: LESSON
- slug: 06-database-states
- minutes: 7
- xp: 15
- source pages: 8–10, 12
- goal: After this page you can explain how a schema differs from a state.

### Intro
The schema is the description. The **state** is the data that is actually there.

### Section: What a state is
A **database state** is the actual data stored in the database at a particular moment in time. It is all the data, its content.

A state is also called a **database instance**, **occurrence** or **snapshot**. The word *instance* is also used for single parts: a record instance, a table instance, an entity instance.

### Section: Initial and valid states
- The **initial database state** is the state when the database is first loaded into the system.
- A **valid state** is a state that satisfies the structure and constraints of the database.

### Section: An example state
Part of the state shown in the slides (Figure 1.2):

```text
COURSE
Course_name                 Course_number  Credit_hours  Department
Intro to Computer Science   CS1310         4             CS
Data Structures             CS3320         4             CS
Discrete Mathematics        MATH2410       3             MATH
Database                    CS3380         3             CS

SECTION
Section_identifier  Course_number  Semester  Year  Instructor
85                  MATH2410       Fall      04    King
92                  CS1310         Fall      04    Anderson
102                 CS3320         Spring    05    Knuth
112                 MATH2410       Fall      05    Chang
119                 CS1310         Fall      05    Anderson
135                 CS3380         Fall      05    Stone

GRADE_REPORT
Student_number  Section_identifier  Grade
17              112                 B
17              119                 C
8               85                  A
8               92                  A
8               102                 B
8               135                 A

PREREQUISITE
Course_number  Prerequisite_number
CS3380         CS3320
CS3380         MATH2410
CS3320         CS1310
```

### Section: Schema versus state
The schema changes very rarely. The state changes every time the database is updated.

The schema is also called the **intension**. The state is also called the **extension**.

### Visual (optional)
- table: columns SCHEMA | STATE, rows: What it is | description / actual data; How often it changes | very rarely / every update; Other name | intension / extension

### Key terms
| Term | Meaning |
|------|---------|
| Database state | The data in the database at one moment |
| Instance, occurrence, snapshot | Other names for a state |
| Initial state | The state when first loaded |
| Valid state | A state that obeys structure and constraints |
| Intension | Another name for schema |
| Extension | Another name for state |

### Flash quiz
1. You add a new row to `SECTION`. What changes?
   - A) The schema
   - B) The state
   - C) The data model
   - D) Nothing
   - answer: B
   - why: The state changes every time the database is updated. The structure stays the same.
2. Another name for the schema is:
   - A) Extension
   - B) Snapshot
   - C) Intension
   - D) Occurrence
   - answer: C
   - why: Schema is the intension, and state is the extension.
3. What is a valid state?
   - A) A state that satisfies the structure and constraints
   - B) Any state saved on disk
   - C) Only the first state
   - D) A state with no empty tables
   - answer: A
   - why: Validity means the data follows the database's structure and rules.
4. What is the initial database state?
   - A) The empty schema diagram
   - B) The state after the last update
   - C) The state before any design
   - D) The state when the database is first loaded
   - answer: D
   - why: It is the state at the time the data is initially loaded into the system.

---

## L7 · Check the Database State

- type: LAB
- slug: 07-check-the-database-state
- minutes: 8
- xp: 25
- source pages: 9–12
- practises: L5, L6
- goal: You decide whether changes touch the schema or the state, and whether the new state is valid.

### Brief
You will look at changes to the university database. For each one, say what changes and whether the result is still valid.

### Starter
```text
COURSE has: CS1310, CS3320, MATH2410, CS3380
SECTION has sections: 85, 92, 102, 112, 119, 135

Constraints (added example):
  C1. A SECTION must use a Course_number that exists in COURSE.
  C2. A Grade must be A, B, C, D or F.

Changes:
  1. Insert into SECTION: (140, CS3320, Spring, 06, Knuth)
  2. Insert into SECTION: (141, CS9999, Spring, 06, Stone)
  3. Add a new column Email to STUDENT
  4. Insert into GRADE_REPORT: (17, 135, Z)
  5. Change the grade of student 17 in section 119 from C to B
```

### Tasks
1. For each change, say if it changes the schema or the state.
2. For each state change, say if the new state is valid.
3. For each invalid state, name the constraint it breaks.

### Expected result
One change affects the schema. Four try to change the state, and two of those would make an invalid state.

### Hints
1. New rows and new values change the state. A new column changes the description.
2. Check change 2 against C1 and change 4 against C2.

### Solution
```text
1. State, valid
2. State, invalid (breaks C1: CS9999 is not in COURSE)
3. Schema
4. State, invalid (breaks C2: Z is not an allowed grade)
5. State, valid
```
Data changes make new states. Changing the description changes the schema. Since constraints must be enforced at all times, the system should not accept changes 2 and 4.

---

## L8 · Three Schema Levels

- type: LESSON
- slug: 08-three-schema-levels
- minutes: 7
- xp: 15
- source pages: 13–15
- goal: After this page you can name the three schema levels and say what each one describes.

### Intro
One database can be described at three levels. This idea is called the **three-schema architecture**.

### Section: Why it was proposed
It was proposed to support two DBMS features:
- **program-data independence** (programs do not depend on how data is stored),
- **multiple views** of the data.

Commercial DBMS products do not use it explicitly. It is still useful to explain how database systems are organised.

### Section: The three levels
- The **internal schema** describes physical storage structures and access paths, such as **indexes**. It typically uses a physical data model.
- The **conceptual schema** describes the structure and constraints of the whole database, for a community of users. It uses a conceptual or an implementation data model.
- The **external schemas** describe the various **user views**. They usually use the same data model as the conceptual schema.

An **index** is an extra structure that helps find data faster. (added example)

### Section: The picture
End users look at external views. Those views connect to one conceptual schema. That connects to one internal schema, which sits on the stored database.

### Visual (optional)
- three layers, top to bottom: `End users` → `External level: External view ... External view` → `Conceptual level: Conceptual schema` → `Internal level: Internal schema` → `Stored database` (three disk cylinders). Double arrows between levels, labelled "External/Conceptual mapping" and "Conceptual/Internal mapping".

### Key terms
| Term | Meaning |
|------|---------|
| Three-schema architecture | Describing a database at internal, conceptual and external levels |
| Internal schema | Physical storage and access paths |
| Conceptual schema | Structure and constraints of the whole database |
| External schema | A user view |
| Access path | A way to reach stored data, such as an index |

### Flash quiz
1. Which schema describes indexes?
   - A) External schema
   - B) Conceptual schema
   - C) Internal schema
   - D) View schema
   - answer: C
   - why: The internal schema describes physical storage structures and access paths.
2. Which schema describes the whole database for a community of users?
   - A) Conceptual schema
   - B) Internal schema
   - C) One external schema
   - D) Physical schema
   - answer: A
   - why: The conceptual schema covers the structure and constraints of the whole database.
3. Which is a goal of the three-schema architecture?
   - A) Faster processors
   - B) Support of multiple views of the data
   - C) Removing all constraints
   - D) Storing data without a schema
   - answer: B
   - why: It supports program-data independence and multiple views.
4. Which statement is true?
   - A) Every commercial DBMS uses it exactly
   - B) It has only one external schema
   - C) It describes only disk storage
   - D) It is not explicitly used in commercial products but helps explain database organisation
   - answer: D
   - why: It is mainly a useful way to explain how a database system is organised.

---

## L9 · Mappings Between Levels

- type: LESSON
- slug: 09-mappings-between-levels
- minutes: 5
- xp: 12
- source pages: 15–16
- goal: After this page you can trace a request and its result through the three levels.

### Intro
The three levels describe the same data in different ways. The DBMS needs a way to move between them.

### Section: What a mapping does
**Mappings** among the schema levels transform requests and data. There are two:
- the **external/conceptual** mapping,
- the **conceptual/internal** mapping.

### Section: Going down and coming back
A program refers to an external schema. The DBMS maps its request down to the internal schema to run it.

The data found at the internal level is then reformatted to match the user's external view. For example, the results of an SQL query are formatted for display in a Web page.

### Visual (optional)
- steps: 1 Program asks using an external view → 2 DBMS maps to conceptual schema → 3 DBMS maps to internal schema and runs it → 4 Data is read → 5 Data is reformatted to the external view

### Key terms
| Term | Meaning |
|------|---------|
| Mapping | A translation of requests and data between two schema levels |
| External view | The data as one group of users sees it |

### Flash quiz
1. Why are mappings needed?
   - A) To transform requests and data between schema levels
   - B) To draw maps of the servers
   - C) To delete old data
   - D) To create new users
   - answer: A
   - why: Each level describes data differently, so requests and results must be translated.
2. Which schema do programs refer to?
   - A) Internal
   - B) External
   - C) Physical
   - D) None
   - answer: B
   - why: Programs work with an external schema, and the DBMS maps the request down.
3. What happens to data read from the internal level?
   - A) It becomes the new conceptual schema
   - B) It is shown exactly as stored
   - C) It is reformatted to match the user's external view
   - D) It is moved to another disk
   - answer: C
   - why: The result must look the way the user's view expects.
4. Which pair names the two mappings?
   - A) External/internal and user/disk
   - B) Schema/state and state/instance
   - C) DDL/DML and SDL/VDL
   - D) External/conceptual and conceptual/internal
   - answer: D
   - why: Each mapping joins two neighbouring levels.

---

## L10 · Data Independence

- type: LESSON
- slug: 10-data-independence
- minutes: 7
- xp: 15
- source pages: 17–18
- goal: After this page you can tell logical data independence from physical data independence.

### Intro
Databases change over time. **Data independence** means you can change one level without rewriting the level above it.

### Section: Logical data independence
This is the ability to change the **conceptual** schema without changing the **external** schemas and their application programs.

### Section: Physical data independence
This is the ability to change the **internal** schema without changing the **conceptual** schema.

For example, you may reorganise file structures or create new indexes to improve performance.

### Section: Only the mappings change
In a DBMS that fully supports data independence, when a lower-level schema changes, only the **mappings** to the higher levels must change. The higher-level schemas stay the same.

So application programs do not need to change, because they refer to the external schemas.

### Visual (optional)
- table: columns TYPE | YOU CHANGE | STAYS THE SAME, rows: Logical | conceptual schema | external schemas and programs; Physical | internal schema | conceptual schema

### Key terms
| Term | Meaning |
|------|---------|
| Logical data independence | Change the conceptual schema without changing external schemas |
| Physical data independence | Change the internal schema without changing the conceptual schema |

### Flash quiz
1. You add a new index to speed up searches, and the conceptual schema stays the same. This is:
   - A) Logical data independence
   - B) Physical data independence
   - C) A new external view
   - D) A new data model
   - answer: B
   - why: The index is in the internal schema, and the level above does not change.
2. Logical data independence protects which of these from change?
   - A) External schemas and application programs
   - B) The internal schema
   - C) The stored files
   - D) The database state
   - answer: A
   - why: You change the conceptual schema and the external level stays the same.
3. In a DBMS with full data independence, what changes when a lower-level schema changes?
   - A) All application programs
   - B) All external schemas
   - C) Only the mappings to the higher levels
   - D) Nothing at all, including mappings
   - answer: C
   - why: The mappings absorb the change.
4. Why can application programs stay unchanged?
   - A) They refer to the internal schema
   - B) They never read data
   - C) They are rewritten automatically
   - D) They refer to the external schemas
   - answer: D
   - why: The external schemas are unchanged, so the programs that use them still work.

---

## L11 · Which Level Changed

- type: LAB
- slug: 11-which-level-changed
- minutes: 7
- xp: 25
- source pages: 14–18
- practises: L8, L9, L10
- goal: You decide which schema level a change touches and which kind of data independence helps.

### Brief
You are looking after the university database. For each change, find the level and decide what should stay the same.

### Starter
```text
1. Create a new index on Student_number in STUDENT.
2. Add a Phone element to STUDENT for the whole database. Existing user views do not show it.
3. Reorganise the files that store GRADE_REPORT.
4. Make a new view that shows only Name and Major to one group of users.
```
(added example)

### Tasks
1. For each item, name the schema level that changes: internal, conceptual or external.
2. For items 1 to 3, name the type of data independence that protects the level above.
3. For items 1 to 3, say which mapping may need to change.

### Expected result
Each item has a level. Items 1 to 3 also have an independence type and a mapping.

### Hints
1. Files and indexes are storage. A new element for the whole database is about structure. A view is for users.
2. Internal changes relate to physical independence. Conceptual changes relate to logical independence.

### Solution
```text
1. Internal   | Physical independence | Conceptual/Internal mapping
2. Conceptual | Logical independence  | External/Conceptual mapping
3. Internal   | Physical independence | Conceptual/Internal mapping
4. External
```
When a lower level changes, the mapping just above it absorbs the change, so the higher schema and the programs can stay as they are. Item 4 only adds a new external schema.

---

## L12 · Data Definition Languages

- type: LESSON
- slug: 12-data-definition-languages
- minutes: 6
- xp: 15
- source pages: 19–20
- goal: After this page you can say what DDL, SDL and VDL are used for.

### Intro
A DBMS has languages for two main jobs. A **Data Definition Language (DDL)** describes the database. A **Data Manipulation Language (DML)** works with the data. This page covers definition.

### Section: DDL
The DBA (database administrator) and database designers use the DDL to specify the **conceptual schema**. In many DBMSs, the DDL also defines the internal and external schemas (views).

```sql
CREATE TABLE PREREQUISITE (
  Course_number        CHAR(8),
  Prerequisite_number  CHAR(8)
);
```
This SQL command defines a structure. It adds no data. (added example)

### Section: SDL and VDL
Some DBMSs have separate languages:
- **Storage Definition Language (SDL)** defines the internal schema.
- **View Definition Language (VDL)** defines the external schemas.

SDL is typically provided as DBMS commands for the DBA and database designers.

### Visual (optional)
- table: columns LANGUAGE | DEFINES, rows: DDL | conceptual schema (often internal and external too); SDL | internal schema; VDL | external schemas (views)

### Key terms
| Term | Meaning |
|------|---------|
| DDL | Data Definition Language |
| SDL | Storage Definition Language, for the internal schema |
| VDL | View Definition Language, for external schemas |
| DBA | Database administrator |

### Flash quiz
1. What does the DDL mainly specify?
   - A) The conceptual schema
   - B) The rows to delete
   - C) The layout of Web pages
   - D) The user's password
   - answer: A
   - why: The DBA and designers use it to specify the conceptual schema.
2. Which language defines the internal schema in some DBMSs?
   - A) VDL
   - B) DML
   - C) SDL
   - D) PHP
   - answer: C
   - why: SDL is the storage definition language.
3. Which language defines user views in some DBMSs?
   - A) SDL
   - B) VDL
   - C) DML
   - D) COBOL
   - answer: B
   - why: VDL is the view definition language.
4. Who typically uses the DDL?
   - A) Only end users
   - B) Only mobile app users
   - C) Only the computer operator
   - D) The DBA and database designers
   - answer: D
   - why: They are the people who define the database.

---

## L13 · Data Manipulation Languages

- type: LESSON
- slug: 13-data-manipulation-languages
- minutes: 8
- xp: 20
- source pages: 19, 21–22
- goal: After this page you can tell a declarative DML from a procedural one.

### Intro
A **Data Manipulation Language (DML)** specifies retrievals and updates.

### Section: Two ways to use DML
- **Stand-alone:** you apply DML commands directly. This is called a **query language**.
- **Embedded:** DML commands (a **data sublanguage**) sit inside a general-purpose programming language, called the **host language**. Examples are COBOL, C, C++ and Java.

A library of functions can also be provided so a program can access the DBMS.

### Section: High-level (non-procedural) DML
SQL is an example. It is **set-oriented**: it works on a set of records at once. You say **what** data you want, not **how** to get it. These are also called **declarative** languages. They can be used stand-alone or embedded.

```sql
SELECT Course_name
FROM COURSE
WHERE Department = 'CS';
```
On the example data, this returns `Intro to Computer Science`, `Data Structures` and `Database`. (added example)

### Section: Low-level (procedural) DML
It retrieves data **one record at a time**. To get many records you need constructs such as loops, plus pointers that keep your position. It must be embedded in a programming language.

```text
go to the first COURSE record
while there is a record:
    if Department is CS: output Course_name
    move to the next record
```
(added example, pseudocode)

### Visual (optional)
- table: columns FEATURE | HIGH-LEVEL | LOW-LEVEL, one row per line:
  - Also called | non-procedural, declarative | procedural
  - Works on | sets of records | one record at a time
  - You say | what | how
  - Use | stand-alone or embedded | embedded only

### Key terms
| Term | Meaning |
|------|---------|
| DML | Data Manipulation Language |
| Host language | The programming language that holds DML commands |
| Data sublanguage | The DML embedded in a host language |
| Query language | Stand-alone DML used directly |
| Declarative | You say what you want, not how |
| Procedural | You work record by record and say how |

### Flash quiz
1. What does a declarative language specify?
   - A) How to move pointers
   - B) What data to retrieve
   - C) Where the disk is
   - D) How to loop over records
   - answer: B
   - why: Declarative languages say what you want rather than how to get it.
2. Which DML must be embedded in a programming language?
   - A) High-level DML
   - B) A query language
   - C) SQL
   - D) Low-level DML
   - answer: D
   - why: Procedural DML needs loops and other constructs from a host language.
3. You put SQL commands inside a Java program. What is Java here?
   - A) The host language
   - B) The data sublanguage
   - C) The storage definition language
   - D) The query language
   - answer: A
   - why: The general-purpose language holding the DML is the host language.
4. A procedural DML retrieves data:
   - A) As whole sets in one command
   - B) Only as drawings
   - C) One record at a time
   - D) Only from views
   - answer: C
   - why: It needs loops and positioning pointers to get several records.

---

## L14 · DBMS Interfaces

- type: LESSON
- slug: 14-dbms-interfaces
- minutes: 6
- xp: 15
- source pages: 23, 25
- goal: After this page you can choose a suitable interface for a given user.

### Intro
An **interface** is the way a person or program talks to the DBMS. Different users need different ones.

### Section: Main kinds
- **Stand-alone query language interfaces.** You type SQL at an interactive prompt, such as `SQL*Plus` in Oracle.
- **Programmer interfaces** for embedding DML in programming languages.
- **User-friendly interfaces.**
- **Mobile interfaces**, which let users do transactions with mobile apps.

### Section: User-friendly interfaces
- **Menu-based** (Web-based): popular for browsing on the web.
- **Forms-based:** designed for naive users, who are used to filling in entries on a form. A **naive** user is one without database training. (added example)
- **Graphics-based:** point and click, drag and drop, or building a query on a schema diagram.
- **Natural language:** requests written in English.
- **Combinations:** for example, Web database interfaces use both menus and forms a lot.

### Visual (optional)
- table: columns INTERFACE | HOW YOU USE IT, one row each for: query language, programmer, menu-based, forms-based, graphics-based, natural language, mobile

### Key terms
| Term | Meaning |
|------|---------|
| Interface | The way you interact with the DBMS |
| Forms-based interface | You fill in entries on a form |
| Graphics-based interface | You point, click, drag or use a diagram |
| Natural language interface | You write requests in English |

### Flash quiz
1. Which is a stand-alone query language interface?
   - A) `SQL*Plus`
   - B) A paper form
   - C) A C++ compiler
   - D) A schema diagram printout
   - answer: A
   - why: You enter SQL directly at its interactive prompt.
2. Which interface suits naive users who are used to filling in entries?
   - A) Procedural DML
   - B) SDL commands
   - C) Forms-based
   - D) Embedded SQL
   - answer: C
   - why: Forms-based interfaces are designed for this group.
3. Specifying a query on a schema diagram belongs to which interface?
   - A) Natural language
   - B) Graphics-based
   - C) Stand-alone SQL
   - D) Procedure call
   - answer: B
   - why: It uses a visual diagram, like point and click.
4. A user types "Show me all CS courses" in English. This is:
   - A) A menu-based interface
   - B) A forms-based interface
   - C) A programmer interface
   - D) A natural language interface
   - answer: D
   - why: Natural language interfaces accept written English requests.

---

## L15 · Programming Language Access

- type: LESSON
- slug: 15-programming-language-access
- minutes: 7
- xp: 15
- source pages: 24
- goal: After this page you can name four ways a program can work with a database, with an example of each.

### Intro
Programmers need to use DML from inside their programs. There are several approaches.

### Section: Embedded approach
You write database commands inside the program code. Examples are **embedded SQL** for C and C++, and **SQLJ** for Java.

### Section: Procedure call approach
The program calls functions from an **API** (application programming interface). Examples are **JDBC** for Java, and **ODBC** (Open Database Connectivity) for other programming languages.

### Section: Database programming language approach
The language is built around the database. Oracle has **PL/SQL**, a programming language based on SQL. SQL and its data types are built-in parts of it.

### Section: Scripting languages
**PHP** and **Python** are used to write database programs.

The slide calls PHP "client-side scripting" and Python "server-side scripting". Note: PHP normally runs on the server, so check this point with your lecturer.

### Visual (optional)
- table: columns APPROACH | EXAMPLES, rows: Embedded | embedded SQL, SQLJ; Procedure call | JDBC, ODBC; Database programming language | PL/SQL; Scripting | PHP, Python

### Key terms
| Term | Meaning |
|------|---------|
| Embedded SQL | SQL written inside program code |
| API | Application programming interface: functions a program can call |
| JDBC | API for database access from Java |
| ODBC | Open Database Connectivity |
| PL/SQL | Oracle's programming language based on SQL |

### Flash quiz
1. JDBC is an example of which approach?
   - A) Procedure call
   - B) Embedded
   - C) Database programming language
   - D) Scripting
   - answer: A
   - why: A Java program calls JDBC functions through an API.
2. Which is used for the embedded approach in Java?
   - A) PL/SQL
   - B) ODBC
   - C) SQLJ
   - D) PHP
   - answer: C
   - why: SQLJ embeds SQL in Java.
3. What is PL/SQL?
   - A) A Web browser
   - B) Oracle's programming language based on SQL
   - C) A storage device
   - D) A forms-based interface
   - answer: B
   - why: It includes SQL and its data types as integral components.
4. What does ODBC stand for?
   - A) Online Data Backup Centre
   - B) Object Database Command
   - C) Open Disk Block Control
   - D) Open Database Connectivity
   - answer: D
   - why: ODBC is an API for database access.

---

## L16 · Pick the Right Tool

- type: LAB
- slug: 16-pick-the-right-tool
- minutes: 8
- xp: 25
- source pages: 19–25
- practises: L12, L13, L14, L15
- goal: You choose the right language, interface or approach for each job.

### Brief
Each job below needs one tool. Pick it and give a short reason.

### Starter
```text
Jobs:
1. A designer defines the tables of the conceptual schema.
2. A DBA defines storage details, in a DBMS with a separate language for it.
3. A designer defines a user view, in a DBMS with a separate language for it.
4. A Java program calls functions to access the database.
5. An analyst types a query directly and gets the answer.
6. A clerk with no database training enters new student details.
7. A developer writes a program inside Oracle using a language based on SQL.
8. A customer pays for something using a phone app.

Choices:
DDL, SDL, VDL, JDBC, PL/SQL, Stand-alone query interface,
Forms-based interface, Mobile interface
```
(added example)

### Tasks
1. Match each job to one choice. Use each choice once.
2. For jobs 4 and 7, name the programming approach.
3. For job 5, say if SQL here is declarative or procedural, and why.

### Expected result
Eight matches, two approach names and one short explanation.

### Hints
1. Start with the definition jobs: which level does each one describe?
2. Calling functions is the procedure call approach. A language built on SQL is the database programming language approach.

### Solution
```text
1. DDL
2. SDL
3. VDL
4. JDBC (procedure call approach)
5. Stand-alone query interface
6. Forms-based interface
7. PL/SQL (database programming language approach)
8. Mobile interface
```
SQL in job 5 is declarative: the analyst says what data is wanted, not how to retrieve it. Definition languages match schema levels: DDL for conceptual, SDL for internal, VDL for external.
