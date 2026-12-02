---
module: Database Systems
module_slug: database-systems
lesson: Chapter01
lesson_slug: chapter01
lesson_title: Databases and Database Users
chapter_number: 1
source: class material/Database Systems/Chapter01.pdf
source_pages: 25
sub_lesson_count: 14
created: 2026-12-02
---

# Ch1 · Databases and Database Users

## Overview
This chapter introduces what a database is, what a Database Management System (DBMS) does, and how a database is described and shared. It ends with the people who work with databases. After it, you can define the basic terms, name the main DBMS jobs, read a small example database, and say who does what around a database.

Note: the slide deck (Elmasri/Navathe, Fundamentals of Database Systems, 7th ed.) lists more topics in its outline (advantages, history, extending capabilities, when not to use databases). Those slides are not in this PDF, so they are not planned here.

## Sub-lesson map

| #   | Title                        | Type   | Min | XP | Source pages | Slug |
|-----|------------------------------|--------|-----|----|--------------|------|
| L1  | Kinds of Databases           | LESSON | 5   | 10 | 4–6          | 01-kinds-of-databases |
| L2  | Basic Definitions            | LESSON | 6   | 15 | 7–8          | 02-basic-definitions |
| L3  | The Database System Picture  | LESSON | 5   | 15 | 9            | 03-the-database-system-picture |
| L4  | What a DBMS Does             | LESSON | 7   | 15 | 10–12        | 04-what-a-dbms-does |
| L5  | Sort the DBMS Jobs           | LAB    | 6   | 20 | 10–12        | 05-sort-the-dbms-jobs |
| L6  | The University Mini-World    | LESSON | 7   | 15 | 13–15        | 06-the-university-mini-world |
| L7  | Read the Tables              | LAB    | 8   | 25 | 15           | 07-read-the-tables |
| L8  | Self-Describing Databases    | LESSON | 7   | 15 | 16–17        | 08-self-describing-databases |
| L9  | Abstraction and Views        | LESSON | 5   | 15 | 18           | 09-abstraction-and-views |
| L10 | Sharing and Transactions     | LESSON | 6   | 15 | 19           | 10-sharing-and-transactions |
| L11 | Who Runs the Database        | LESSON | 5   | 12 | 20–21        | 11-who-runs-the-database |
| L12 | End Users                    | LESSON | 6   | 15 | 22–23        | 12-end-users |
| L13 | Analysts and Behind the Scene| LESSON | 6   | 15 | 24–25        | 13-analysts-and-behind-the-scene |
| L14 | Match Person to Role         | LAB    | 6   | 20 | 20–25        | 14-match-person-to-role |

---

## L1 · Kinds of Databases

- type: LESSON
- slug: 01-kinds-of-databases
- minutes: 5
- xp: 10
- source pages: 4–6
- goal: After this page you can name traditional and newer kinds of databases and the big recent changes in data.

### Intro
Databases are not all the same. Early ones stored simple numbers and text. Newer ones store much richer things. This page gives you a quick map.

### Section: Traditional and recent applications
Traditional applications use **numeric and textual databases**. These hold numbers and words, such as names and amounts.

More recent applications include:
- Multimedia databases
- Geographic Information Systems (GIS)
- Biological and genome databases
- Data warehouses
- Mobile databases
- Real-time and active databases

The first part of the book focuses on traditional applications. Recent ones come later (for example Chapters 24 to 29).

### Section: Recent developments (1): social networks and search
Social networks such as Facebook, Twitter and Linked-In capture a lot of information about people. This includes posts, tweets, photos, videos and the communication between people. All of this is data.

Search engines such as Google, Bing and Yahoo collect their own repository (a store) of web pages so they can search them.

### Section: Recent developments (2): big data and the cloud
New technologies are coming from so-called non-database software vendors. They manage the huge amount of data created on the web:
- **Big Data** storage systems use large clusters of distributed computers (Chapter 25).
- **NOSQL** (Not Only SQL) systems (Chapter 24).
- A large amount of data now lives in the **cloud**. This means huge data centers that use thousands of machines.

### Visual (optional)
table: columns GROUP | EXAMPLES, rows: Traditional | numeric and textual; Recent | multimedia, GIS, genome, data warehouse, mobile, real-time and active; Web era | social networks, search engines, Big Data, NOSQL, cloud

### Key terms
| Term | Meaning |
|------|---------|
| Multimedia database | A database for things like images, audio and video |
| Big Data | Very large data stored on big clusters of distributed computers |
| NOSQL | "Not Only SQL"; newer systems for managing web-scale data |
| Cloud | Data kept in huge data centers with thousands of machines |

### Flash quiz

1. Which one is a traditional database application?
   - A) Numeric and textual databases
   - B) Genome databases
   - C) Mobile databases
   - D) Multimedia databases
   - answer: A
   - why: The slides call numeric and textual databases the traditional kind. The others are listed as more recent applications.

2. What does NOSQL stand for?
   - A) No SQL allowed
   - B) New Object SQL
   - C) Not Only SQL
   - D) Network Oriented SQL
   - answer: C
   - why: The slides define NOSQL as "Not Only SQL".

3. Why do search engines like Google and Bing keep their own repository of web pages?
   - A) To let users post photos
   - B) For searching purposes
   - C) To replace social networks
   - D) To store bank accounts
   - answer: B
   - why: The slides say search engines collect their own repository of web pages for searching purposes.

4. What does "the cloud" mean in this chapter?
   - A) Data in huge data centers using thousands of machines
   - B) Data stored only on a phone
   - C) A weather database
   - D) Data that has no structure
   - answer: A
   - why: The slides describe the cloud as huge data centers using thousands of machines.

---

## L2 · Basic Definitions

- type: LESSON
- slug: 02-basic-definitions
- minutes: 6
- xp: 15
- source pages: 7–8
- goal: After this page you can define database, data, mini-world, DBMS and database system, and name areas where databases matter.

### Intro
Five words come up all the time in this course. Learn them now. They sound close to each other, so keep them apart.

### Section: Five key definitions
- **Database**: a collection of related data.
- **Data**: known facts that can be recorded and have an implicit meaning.
- **Mini-world**: some part of the real world about which data is stored in a database. For example, student grades and transcripts at a university.
- **Database Management System (DBMS)**: a software package or system that helps create and maintain a computerized database.
- **Database system**: the DBMS software together with the data itself. Sometimes the applications are also included.

### Section: Where databases are used
Databases have a big impact on many fields:
- Businesses: banking, insurance, retail, transportation, healthcare, manufacturing.
- Service industries: financial, real-estate, legal, electronic commerce, small businesses.
- Education: resources for content and delivery.
- More recently: social networks, environmental and scientific applications, medicine and genetics.
- Personalized applications based on smart mobile devices.

### Visual (optional)
table: columns TERM | ONE-LINE MEANING, one row per definition.

### Key terms
| Term | Meaning |
|------|---------|
| Database | A collection of related data |
| Data | Known facts that can be recorded and have an implicit meaning |
| Mini-world | The part of the real world a database describes |
| DBMS | Software that helps create and maintain a computerized database |
| Database system | DBMS plus the data (sometimes plus the applications) |

### Flash quiz

1. Which is the best definition of a DBMS?
   - A) A collection of related data
   - B) Software to help create and maintain a computerized database
   - C) A part of the real world
   - D) A person who manages data
   - answer: B
   - why: A DBMS is a software package or system. A collection of related data is a database.

2. Student grades and transcripts at a university are an example of a:
   - A) DBMS
   - B) Mini-world
   - C) Catalog
   - D) Transaction
   - answer: B
   - why: The slide uses this as its example of a mini-world.

3. What does a "database system" include?
   - A) Only the data
   - B) Only the DBMS software
   - C) The DBMS software together with the data (and sometimes the applications)
   - D) Only the users
   - answer: C
   - why: The slide defines it as the DBMS software together with the data, sometimes with applications too.

4. In this chapter, "data" means:
   - A) Any random symbols
   - B) Only numbers
   - C) Known facts that can be recorded and have an implicit meaning
   - D) Only files on a disk
   - answer: C
   - why: That is the definition on the slide.

---

## L3 · The Database System Picture

- type: LESSON
- slug: 03-the-database-system-picture
- minutes: 5
- xp: 15
- source pages: 9
- goal: After this page you can describe the parts of a simplified database system and how a request flows through them.

### Intro
Figure 1.1 shows a simplified database system. Read it from top to bottom.

### Section: The flow of a request
1. **Users or programmers** send requests through **application programs or queries**.
2. The **DBMS software** handles them. First, "software to process queries/programs".
3. Then "software to access stored data" reads or writes the data.
4. The data lives in two stores: the **stored database** and the **stored database definition (meta-data)**.

Everything inside the outer box is the **database system**. The grey inner box is the **DBMS software**.

### Section: Two stores, two jobs
The stored database holds the data itself. The stored definition (meta-data) describes that data. You will meet meta-data again in L8.

### Visual (optional)
steps: Users/Programmers → Application programs/Queries → Software to process queries/programs → Software to access stored data → (Stored database definition (meta-data) | Stored database). Highlight the DBMS software as a box around the middle two steps, and the database system as a box around everything below the users. Caption: "Figure 1.1: A simplified database system environment."

### Key terms
| Term | Meaning |
|------|---------|
| Meta-data | The stored definition (description) of the database |
| Stored database | The actual data |
| Application program / query | What users and programmers use to send requests to the DBMS |

### Flash quiz

1. In Figure 1.1, who sends requests to the application programs and queries?
   - A) The stored database
   - B) Users and programmers
   - C) The meta-data
   - D) The catalog
   - answer: B
   - why: The arrow starts at "Users/Programmers" and goes into application programs and queries.

2. Which part touches the stored data directly?
   - A) Software to access stored data
   - B) The users
   - C) The application program
   - D) The outer box label
   - answer: A
   - why: The DBMS has software to access stored data, which connects to both stores.

3. What is the "stored database definition" also called?
   - A) Query
   - B) Transaction
   - C) Meta-data
   - D) Mini-world
   - answer: C
   - why: The figure labels it "Stored Database Definition (Meta-Data)".

4. What does the large outer box in the figure represent?
   - A) The database system
   - B) Only the users
   - C) Only the disk
   - D) A single query
   - answer: A
   - why: The outer box is labelled "Database System". The grey box inside is the DBMS software.

---

## L4 · What a DBMS Does

- type: LESSON
- slug: 04-what-a-dbms-does
- minutes: 7
- xp: 15
- source pages: 10–12
- goal: After this page you can list the typical and additional functions of a DBMS and the two ways applications use a database.

### Intro
A DBMS is more than storage. It has a set of jobs. Some are typical (almost every DBMS does them). Others are extras.

### Section: Typical DBMS functions
- **Define** a database: its data types, structures and constraints.
- **Construct** (load) the initial contents onto a secondary storage medium.
- **Manipulate** the database:
  - Retrieval: querying and generating reports.
  - Modification: insertions, deletions and updates.
  - Access through web applications.
- **Process and share** the data among many concurrent users and programs, while keeping all data valid and consistent.

### Section: How applications use a database
Applications interact with a database by generating:
- **Queries**: they access different parts of the data and build the result of a request.
- **Transactions**: they may read some data and update values, or create new data and store it in the database.

Applications must also:
- Not allow unauthorized users to access data.
- Keep up with changing user requirements.

### Section: Additional DBMS functions
A DBMS may also provide:
- Protection or security to prevent unauthorized access.
- "Active" processing that takes internal actions on data.
- Presentation and visualization of data.
- Maintenance of the database and its programs over the life of the application. This is called database, software and system maintenance.

### Visual (optional)
table: columns GROUP | FUNCTIONS. Rows: Typical | define, construct, manipulate, process and share; Additional | security, active processing, presentation and visualization, maintenance.

### Key terms
| Term | Meaning |
|------|---------|
| Define | Specify data types, structures and constraints |
| Construct | Load the initial data onto storage |
| Query | A request that reads parts of the data and forms a result |
| Transaction | An action that may read data and update or add data |
| Constraint | A rule the data must obey (used when defining a database) |

### Flash quiz

1. Which DBMS function means loading the initial data onto storage?
   - A) Define
   - B) Construct
   - C) Retrieve
   - D) Share
   - answer: B
   - why: "Construct or load the initial database contents on a secondary storage medium."

2. Inserting, deleting and updating data are examples of:
   - A) Retrieval
   - B) Defining
   - C) Modification
   - D) Visualization
   - answer: C
   - why: The slide lists insertions, deletions and updates under modification.

3. What is the difference between a query and a transaction?
   - A) A query only reads and builds a result; a transaction may also update or add data
   - B) A query changes the structure; a transaction never changes anything
   - C) They are the same thing
   - D) A query is only for administrators
   - answer: A
   - why: Queries access data and form the result of a request. Transactions may read data and also update values or store new data.

4. Which is an additional (not typical) DBMS function?
   - A) Defining data types
   - B) Loading the initial data
   - C) Security to prevent unauthorized access
   - D) Retrieving data with queries
   - answer: C
   - why: Protection and security is listed under "Additional DBMS functionality".

---

## L5 · Sort the DBMS Jobs

- type: LAB
- slug: 05-sort-the-dbms-jobs
- minutes: 6
- xp: 20
- source pages: 10–12
- practises: L4
- goal: Classify real situations as one of the DBMS functions.

### Brief
Each situation below describes one DBMS job. Name the job. This checks that you can tell the functions apart.

### Starter
```text
S1. A designer states that Course_number must be four letters followed by four digits.
S2. An admin copies the first set of student records into the database.
S3. A clerk looks up the grade of student 17 in section 112.
S4. A registrar changes a student's major.
S5. The system blocks a person who has no permission from opening grades.
S6. 200 students register at the same time and no data gets mixed up.
S7. The DBMS shows grade counts as a chart.
```

### Tasks
1. For each of S1 to S7, write the function: Define, Construct, Manipulate (retrieval), Manipulate (modification), Process and share, Security, or Presentation and visualization.
2. For S3 and S4, say whether it is a query or a transaction that changes data.
3. Mark each function as Typical or Additional.

### Expected result
Seven correct labels, and a Typical/Additional mark for each.

### Hints
1. Look for key verbs: states a rule, copies first data, looks up, changes, blocks, many at once, chart.
2. "Many users at once while data stays valid" is the share/consistency function.

### Solution
```text
S1 Define                         (Typical)
S2 Construct                      (Typical)
S3 Manipulate - retrieval (query) (Typical)
S4 Manipulate - modification      (Typical)  (a transaction that updates data)
S5 Security / protection          (Additional)
S6 Process and share              (Typical)
S7 Presentation and visualization (Additional)
```
S1 sets a constraint, which belongs to defining. S2 loads initial contents. S3 only reads, so it is retrieval. S4 updates data. S5 is protection. S6 is sharing among concurrent users while keeping data consistent. S7 is presentation of data. (The situations are added examples.)

---

## L6 · The University Mini-World

- type: LESSON
- slug: 06-the-university-mini-world
- minutes: 7
- xp: 15
- source pages: 13–15
- goal: After this page you can name the entities and relationships of the UNIVERSITY example and read its sample tables.

### Intro
The chapter uses one running example: a part of a UNIVERSITY. This is the mini-world. You first describe it in plain terms, then you store it in tables.

### Section: Entities
**Entities** are the "things" of the mini-world:
- STUDENTs
- COURSEs
- SECTIONs (of COURSEs)
- (academic) DEPARTMENTs
- INSTRUCTORs

### Section: Relationships
**Relationships** connect entities:
- SECTIONs are of specific COURSEs
- STUDENTs take SECTIONs
- COURSEs have prerequisite COURSEs
- INSTRUCTORs teach SECTIONs
- COURSEs are offered by DEPARTMENTs
- STUDENTs major in DEPARTMENTs

Entities and relationships like these are usually written in a **conceptual data model**, such as the ENTITY-RELATIONSHIP model (Chapters 3 and 4).

### Section: The simple database (Figure 1.2)
The data is stored in tables. Four are shown:

```text
COURSE: Course_name | Course_number | Credit_hours | Department
  Intro to Computer Science | CS1310   | 4 | CS
  Data Structures           | CS3320   | 4 | CS
  Discrete Mathematics      | MATH2410 | 3 | MATH
  Database                  | CS3380   | 3 | CS

SECTION: Section_identifier | Course_number | Semester | Year | Instructor
  85  | MATH2410 | Fall   | 04 | King
  92  | CS1310   | Fall   | 04 | Anderson
  102 | CS3320   | Spring | 05 | Knuth
  112 | MATH2410 | Fall   | 05 | Chang
  119 | CS1310   | Fall   | 05 | Anderson
  135 | CS3380   | Fall   | 05 | Stone

GRADE_REPORT: Student_number | Section_identifier | Grade
  17 | 112 | B
  17 | 119 | C
  8  | 85  | A
  8  | 92  | A
  8  | 102 | B
  8  | 135 | A

PREREQUISITE: Course_number | Prerequisite_number
  CS3380 | CS3320
  CS3380 | MATH2410
  CS3320 | CS1310
```
Note: the figure also has a STUDENT table in the book (the catalog on page 17 lists it with 4 columns), but it is not shown on this slide.

### Visual (optional)
table: two columns ENTITY | RELATIONSHIP LINKS (for example: STUDENT: takes SECTION, majors in DEPARTMENT). Plus the four tables above rendered as simple tables.

### Key terms
| Term | Meaning |
|------|---------|
| Entity | A "thing" in the mini-world, such as a student or course |
| Relationship | A link between entities, such as "students take sections" |
| Conceptual data model | A way to describe entities and relationships, such as the Entity-Relationship model |
| Prerequisite | A course you must take before another |

### Flash quiz

1. Which one is a relationship in the UNIVERSITY example?
   - A) INSTRUCTORs
   - B) DEPARTMENTs
   - C) INSTRUCTORs teach SECTIONs
   - D) COURSEs
   - answer: C
   - why: The others are entities. A relationship links entities with a verb.

2. Which conceptual data model is named in the slides?
   - A) Entity-Relationship model
   - B) Spreadsheet model
   - C) Flat-file model
   - D) Cloud model
   - answer: A
   - why: The slides say entities and relationships are typically expressed in the ENTITY-RELATIONSHIP data model.

3. In Figure 1.2, which instructor teaches section 135?
   - A) King
   - B) Stone
   - C) Chang
   - D) Knuth
   - answer: B
   - why: The SECTION table lists section 135 with instructor Stone.

4. Which table records that CS3380 needs CS3320?
   - A) COURSE
   - B) SECTION
   - C) GRADE_REPORT
   - D) PREREQUISITE
   - answer: D
   - why: PREREQUISITE has the row CS3380 | CS3320.

---

## L7 · Read the Tables

- type: LAB
- slug: 07-read-the-tables
- minutes: 8
- xp: 25
- source pages: 15
- practises: L6
- goal: Answer questions by following links between the four tables of Figure 1.2.

### Brief
Data in one table often points to another table through a shared value, like `Course_number` or `Section_identifier`. You will answer questions by following those links.

### Starter
```text
COURSE:       Course_name | Course_number | Credit_hours | Department
SECTION:      Section_identifier | Course_number | Semester | Year | Instructor
GRADE_REPORT: Student_number | Section_identifier | Grade
PREREQUISITE: Course_number | Prerequisite_number
(Use the rows shown in L6.)
```

### Tasks
1. What grade did student 17 get in section 112?
2. What is the course number and course name of section 112?
3. Who taught that section, and in which semester and year?
4. List every grade of student 8 with the course number of each section.
5. Which courses are prerequisites of CS3380, and what are their names?

### Expected result
Short answers for all five questions that match the rows in the tables.

### Hints
1. Start in GRADE_REPORT, then jump to SECTION using `Section_identifier`.
2. To get a course name, jump from SECTION to COURSE using `Course_number`.
3. For task 5, filter PREREQUISITE on `Course_number = CS3380`, then look the results up in COURSE.

### Solution
```text
1. B
2. MATH2410, Discrete Mathematics
3. Chang, Fall 05
4. Section 85 (MATH2410) = A; 92 (CS1310) = A; 102 (CS3320) = B; 135 (CS3380) = A
5. CS3320 (Data Structures) and MATH2410 (Discrete Mathematics)
```
Each answer comes from following a shared column: Section_identifier links GRADE_REPORT to SECTION, and Course_number links SECTION and PREREQUISITE to COURSE.
(The scan of the slide shows "CS3360" in the last SECTION row. It is read here as CS3380, since that is the Database course.)

---

## L8 · Self-Describing Databases

- type: LESSON
- slug: 08-self-describing-databases
- minutes: 7
- xp: 15
- source pages: 16–17
- goal: After this page you can explain the catalog, meta-data and program-data independence.

### Intro
A database does not only hold data. It also holds a description of itself. This is one of the main features of the database approach.

### Section: Self-describing: the catalog and meta-data
A DBMS **catalog** stores the description of a particular database, such as its data structures, types and constraints. This description is called **meta-data**. Because of the catalog, the same DBMS software can work with many different database applications.

Note: some newer systems, such as a few NOSQL systems, need no meta-data. They store the data definition within the data structure itself, which makes them self-describing too.

### Section: A simplified catalog (Figure 1.3)
The catalog for the university database has two tables.

```text
RELATIONS: Relation_name | No_of_columns
  STUDENT 4 | COURSE 4 | SECTION 5 | GRADE_REPORT 3 | PREREQUISITE 2

COLUMNS: Column_name | Data_type | Belongs_to_relation
  Name | Character (30) | STUDENT
  Student_number | Character (4) | STUDENT
  Class | Integer (1) | STUDENT
  Major | Major_type | STUDENT
  Course_name | Character (10) | COURSE
  Course_number | XXXXNNNN | COURSE
  ...
  Prerequisite_number | XXXXNNNN | PREREQUISITE
```
`Major_type` is an enumerated type with all known majors. `XXXXNNNN` is a type with four alpha characters followed by four digits.

### Section: Program-data independence
Programs and data are kept apart. This insulation is called **program-data independence**. You can change data structures and storage organization without changing the DBMS access programs.

### Visual (optional)
table: show the RELATIONS and COLUMNS catalog tables. Caption: "The catalog is data about data."

### Key terms
| Term | Meaning |
|------|---------|
| Catalog | The place where the DBMS stores the description of a database |
| Meta-data | The description of the database: structures, types, constraints |
| Self-describing | The database holds its own description |
| Program-data independence | Changing data structures or storage without changing the access programs |

### Flash quiz

1. What is meta-data?
   - A) The description of a database stored in the catalog
   - B) Extra-large data
   - C) Data from social networks
   - D) A backup copy
   - answer: A
   - why: The slide says the description of the database stored in the catalog is called meta-data.

2. What does program-data independence allow?
   - A) Programs never need to run
   - B) Changing data structures and storage without changing the DBMS access programs
   - C) Users to skip passwords
   - D) Data to have no types
   - answer: B
   - why: That is exactly how the slide defines it.

3. In Figure 1.3, the COLUMNS table says Course_number has the type `XXXXNNNN`. What does that mean?
   - A) Eight digits
   - B) Eight letters
   - C) Four alpha characters followed by four digits
   - D) A name up to 10 characters
   - answer: C
   - why: The note under the figure says XXXXNNNN is a type with four alpha characters followed by four digits.

4. Why can one DBMS work with many different applications?
   - A) Because it stores the description of each database in a catalog
   - B) Because it deletes old data
   - C) Because all databases have the same tables
   - D) Because it has no constraints
   - answer: A
   - why: The catalog meta-data lets the DBMS software work with different database applications.

---

## L9 · Abstraction and Views

- type: LESSON
- slug: 09-abstraction-and-views
- minutes: 5
- xp: 15
- source pages: 18
- goal: After this page you can explain data abstraction, data models and multiple views.

### Intro
Users do not want to know how bytes sit on a disk. A database system hides those details. It also lets each user see only what they need.

### Section: Data abstraction
A **data model** is used to hide storage details. It gives users a **conceptual view** of the database. Programs refer to data model constructs, not to storage details.

### Section: Multiple views
A database can support **multiple views** of the data. Each user may see a different view, which describes **only** the data of interest to that user.

(added example) In the university database, an instructor might see only their sections and grades, while a registrar sees courses, sections and all grade reports.

### Visual (optional)
caption: "One database, many views." Draw one database box with three arrows to User A view, User B view, User C view.

### Key terms
| Term | Meaning |
|------|---------|
| Data model | A set of concepts used to hide storage details and give a conceptual view |
| Data abstraction | Hiding storage details behind a conceptual view |
| View | The part of the database one user sees, with only the data of interest |

### Flash quiz

1. What is a data model used for here?
   - A) To hide storage details and give a conceptual view
   - B) To speed up the network
   - C) To delete old data
   - D) To store passwords
   - answer: A
   - why: The slide says a data model hides storage details and presents a conceptual view.

2. Programs refer to:
   - A) Disk addresses
   - B) Data model constructs rather than storage details
   - C) Only meta-data
   - D) Only users
   - answer: B
   - why: This is the second point under data abstraction.

3. What does "multiple views" mean?
   - A) Each user may see a different view with only the data they care about
   - B) The database is copied many times
   - C) Every user sees all data
   - D) Many DBMSs run at once
   - answer: A
   - why: Each user may see a different view describing only the data of interest to that user.

4. Which approach lets the DBMS present a conceptual view to users?
   - A) Data abstraction
   - B) Concurrency control
   - C) Recovery
   - D) Maintenance
   - answer: A
   - why: Data abstraction through a data model gives the conceptual view.

---

## L10 · Sharing and Transactions

- type: LESSON
- slug: 10-sharing-and-transactions
- minutes: 6
- xp: 15
- source pages: 19
- goal: After this page you can explain concurrent users, concurrency control, recovery and OLTP.

### Intro
Many people use a database at the same time. A DBMS has to make that safe.

### Section: Concurrent users
A database lets a set of **concurrent users** (users at the same time) retrieve from and update it.

### Section: Concurrency control and recovery
- **Concurrency control** inside the DBMS guarantees that each **transaction** is correctly executed or aborted (cancelled).
- The **recovery** subsystem ensures that each completed transaction has its effect permanently recorded in the database.

### Section: OLTP
**OLTP** (Online Transaction Processing) is a major part of database applications. It allows hundreds of concurrent transactions to run per second.

### Visual (optional)
steps: Many users → Transactions → Concurrency control (run correctly or abort) → Recovery (completed effects are permanent).

### Key terms
| Term | Meaning |
|------|---------|
| Concurrent users | Users who use the database at the same time |
| Concurrency control | DBMS part that makes sure each transaction runs correctly or is aborted |
| Recovery | DBMS part that makes sure completed transactions are permanently recorded |
| OLTP | Online Transaction Processing: hundreds of concurrent transactions per second |

### Flash quiz

1. What does concurrency control guarantee?
   - A) That every user has the same view
   - B) That each transaction is correctly executed or aborted
   - C) That the catalog is empty
   - D) That data is never read
   - answer: B
   - why: This is the guarantee stated on the slide.

2. Which subsystem makes sure a completed transaction is permanently recorded?
   - A) Recovery
   - B) Presentation
   - C) Catalog
   - D) Data model
   - answer: A
   - why: The recovery subsystem records the effects of completed transactions permanently.

3. What does OLTP stand for?
   - A) Open Language Transfer Protocol
   - B) Online Transaction Processing
   - C) Object Level Table Processing
   - D) Offline Transaction Planning
   - answer: B
   - why: The slide gives the expansion directly.

4. How many concurrent transactions can OLTP handle?
   - A) One per minute
   - B) Only one at a time
   - C) Hundreds per second
   - D) None
   - answer: C
   - why: The slide says hundreds of concurrent transactions per second.

---

## L11 · Who Runs the Database

- type: LESSON
- slug: 11-who-runs-the-database
- minutes: 5
- xp: 12
- source pages: 20–21
- goal: After this page you can split database people into two groups and describe the administrator and designer.

### Intro
Many people work with a database. The slides split them into two groups by where they stand.

### Section: Two groups
- **Actors on the scene**: those who actually use and control the database content, and those who design, develop and maintain database applications.
- **Workers behind the scene**: those who design and develop the DBMS software and related tools, and the computer systems operators.

### Section: Database administrators
They are responsible for authorizing access to the database, coordinating and monitoring its use, acquiring software and hardware resources, controlling its use and monitoring the efficiency of operations.

### Section: Database designers
They are responsible for defining the content, the structure, the constraints, and the functions or transactions against the database. They must talk with the end users and understand their needs.

### Visual (optional)
table: columns GROUP | ROLES. Actors on the scene: database administrators, database designers, end users, system analysts and application developers. Workers behind the scene: system designers and implementors, tool developers, operators and maintenance personnel.

### Key terms
| Term | Meaning |
|------|---------|
| Actors on the scene | People who use the database or build its applications |
| Workers behind the scene | People who build the DBMS and its tools, and run the systems |
| Database administrator | Authorizes access, coordinates and monitors use, acquires resources |
| Database designer | Defines content, structure, constraints and transactions |

### Flash quiz

1. Who authorizes access to the database?
   - A) The database administrator
   - B) The tool developer
   - C) The end user
   - D) The application programmer
   - answer: A
   - why: Authorizing access is the first listed duty of the database administrator.

2. Who defines the structure and constraints and must talk to end users?
   - A) Database administrator
   - B) Database designer
   - C) Operator
   - D) Casual user
   - answer: B
   - why: The designers define content, structure, constraints and transactions, and must understand end-user needs.

3. Which group builds the DBMS software and tools?
   - A) Actors on the scene
   - B) Workers behind the scene
   - C) Casual users
   - D) Stand-alone users
   - answer: B
   - why: Workers behind the scene design and develop the DBMS software and related tools.

4. Which duty belongs to the database administrator?
   - A) Writing the DBMS compiler interface
   - B) Monitoring the efficiency of operations
   - C) Posting on social media
   - D) Designing mobile app screens
   - answer: B
   - why: Monitoring the efficiency of operations is listed for the administrator.

---

## L12 · End Users

- type: LESSON
- slug: 12-end-users
- minutes: 6
- xp: 15
- source pages: 22–23
- goal: After this page you can tell the four kinds of end users apart.

### Intro
**End users** use the data for queries and reports, and some update the database. The slides sort them into four kinds.

### Section: Casual and naive (parametric) users
- **Casual** users access the database occasionally, when needed.
- **Naive or parametric** users are a large part of all end users. They use well-defined functions called **canned transactions**. Mobile app users mostly fall in this group. So do bank tellers and reservation clerks, who do this for a whole shift. Social media users who post and read information from websites also fit.

### Section: Sophisticated and stand-alone users
- **Sophisticated** users include business analysts, scientists, engineers and others who know the system capabilities very well. Many use software packages that work closely with the stored database.
- **Stand-alone** users mostly maintain personal databases using ready-to-use packaged applications. Examples: a user of a tax program that creates its own internal database, or a user who keeps a database of personal photos and videos.

### Visual (optional)
table: columns TYPE | HOW THEY USE THE DATABASE | EXAMPLE. Rows: Casual | occasionally | (none given); Naive/parametric | canned transactions | bank teller, reservation clerk, mobile app user; Sophisticated | deep knowledge, software tools | business analyst, scientist, engineer; Stand-alone | personal database in packaged app | tax program, photo collection.

### Key terms
| Term | Meaning |
|------|---------|
| End user | A person who uses the data for queries, reports or updates |
| Casual user | Accesses the database occasionally when needed |
| Naive (parametric) user | Uses predefined canned transactions |
| Canned transaction | A previously well-defined function run against the database |
| Sophisticated user | Knows system capabilities thoroughly, often uses tools |
| Stand-alone user | Maintains a personal database with a packaged application |

### Flash quiz

1. A bank teller who runs fixed, predefined operations all shift is a:
   - A) Casual user
   - B) Naive (parametric) user
   - C) Sophisticated user
   - D) Database designer
   - answer: B
   - why: The slides name bank tellers and reservation clerks as parametric users.

2. What is a canned transaction?
   - A) A deleted record
   - B) A previously well-defined function used against the database
   - C) A backup
   - D) A type of query written fresh each time
   - answer: B
   - why: Naive users use previously well-defined functions in the form of canned transactions.

3. A scientist who uses software packages that work closely with the database is a:
   - A) Stand-alone user
   - B) Casual user
   - C) Sophisticated user
   - D) Operator
   - answer: C
   - why: Business analysts, scientists and engineers are the examples given for sophisticated users.

4. A person who keeps a database of personal photos using a ready-made app is a:
   - A) Stand-alone user
   - B) System analyst
   - C) Tool developer
   - D) Database administrator
   - answer: A
   - why: Stand-alone users maintain personal databases with packaged applications.

---

## L13 · Analysts and Behind the Scene

- type: LESSON
- slug: 13-analysts-and-behind-the-scene
- minutes: 6
- xp: 15
- source pages: 24–25
- goal: After this page you can describe the roles of analysts, programmers and the workers behind the scene.

### Intro
The last people in the list build applications, or build the DBMS itself. This group is a large share of the IT work force.

### Section: Analysts and developers (actors on the scene)
- **System analysts** understand the needs of naive and sophisticated users. They design applications, including canned transactions, to meet those needs.
- **Application programmers** implement the analysts' specifications, then test and debug them before deployment.
- **Business analysts** are increasingly needed to analyze vast business data and real-time data ("Big Data") for better decisions about planning, advertising, marketing and more.

### Section: Workers behind the scene
- **System designers and implementors** design and implement DBMS packages as modules and interfaces, and test and debug them. The DBMS must work with applications, language compilers, operating system components and more.
- **Tool developers** build tools for modeling and designing databases, performance monitoring, prototyping, test data generation, user interface creation, simulation and so on. These help build applications and use the database effectively.
- **Operators and maintenance personnel** manage the actual running and maintenance of the database system hardware and software environment.

### Visual (optional)
steps: User needs → System analyst (design) → Application programmer (implement, test, debug) → Deployment. Next to it, a separate box: Behind the scene: DBMS builders, tool developers, operators.

### Key terms
| Term | Meaning |
|------|---------|
| System analyst | Turns user requirements into application designs |
| Application programmer | Implements, tests and debugs the analysts' specifications |
| Business analyst | Analyzes business and real-time data for decisions |
| System designers and implementors | Build the DBMS software |
| Tool developers | Build tools that help create applications and use databases |
| Operators and maintenance personnel | Run and maintain the hardware and software environment |

### Flash quiz

1. Who implements the specifications written by analysts?
   - A) Application programmers
   - B) Operators
   - C) Casual users
   - D) Tool developers
   - answer: A
   - why: Application programmers implement the specifications, then test and debug them before deployment.

2. Who understands user requirements and designs applications and canned transactions?
   - A) System analysts
   - B) Business analysts
   - C) Stand-alone users
   - D) Maintenance personnel
   - answer: A
   - why: System analysts understand naive and sophisticated user requirements and design applications to meet them.

3. Which role builds tools for database design, performance monitoring and test data generation?
   - A) Database administrator
   - B) System analyst
   - C) Tool developer
   - D) End user
   - answer: C
   - why: These are listed as examples of what tool developers build.

4. Who manages the actual running and maintenance of the database system hardware and software?
   - A) Database designers
   - B) Business analysts
   - C) Application programmers
   - D) Operators and maintenance personnel
   - answer: D
   - why: That is the stated job of operators and maintenance personnel.

---

## L14 · Match Person to Role

- type: LAB
- slug: 14-match-person-to-role
- minutes: 6
- xp: 20
- source pages: 20–25
- practises: L11, L12, L13
- goal: Name the correct database role for each short scenario.

### Brief
Each scenario describes a person at work. Pick the role from the chapter. Also say if they are "on the scene" or "behind the scene".

### Starter
```text
P1. Gives a new employee permission to open the payroll database.
P2. Talks to staff and decides which tables and constraints are needed.
P3. Uses a mobile app to run the same few fixed actions all day.
P4. Writes code from a specification, then tests and debugs it.
P5. Builds a tool that generates test data for databases.
P6. Looks at a database once a month to check a figure.
P7. A scientist who uses a software package that works closely with the stored database.
P8. Keeps the servers and database software running.
P9. Studies what users need and designs the canned transactions.
P10. Uses a tax program that makes its own internal database.
```

### Tasks
1. Name the role for each of P1 to P10.
2. Mark each as "on the scene" or "behind the scene".
3. For the end users (P3, P6, P7, P10), name the end-user type.

### Expected result
Ten roles with correct group marks, and four end-user types.

### Hints
1. Admins authorize and monitor. Designers define structure. Analysts design applications. Programmers implement them.
2. Anyone who builds the DBMS or its tools, or keeps the systems running, is behind the scene.

### Solution
```text
P1  Database administrator              - on the scene
P2  Database designer                   - on the scene
P3  End user: naive (parametric)        - on the scene
P4  Application programmer              - on the scene
P5  Tool developer                      - behind the scene
P6  End user: casual                    - on the scene
P7  End user: sophisticated             - on the scene
P8  Operators and maintenance personnel - behind the scene
P9  System analyst                      - on the scene
P10 End user: stand-alone               - on the scene
```
Each role matches its definition in L11 to L13. (The scenarios are added examples.)
