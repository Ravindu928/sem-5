window.SITE = {
  modules: [
    {
      name: "Analogue and Digital Communications",
      slug: "analogue-and-digital-communications",
      lessons: [
        {
          ch: 1, title: "Course Outline of Analogue and Digital Communications", slug: "lecture-1",
          pages: [
            { n: 1,  title: "The Course at a Glance",      slug: "01-the-course-at-a-glance",      type: "LESSON", min: 4, xp: 10 },
            { n: 2,  title: "Four Learning Outcomes",      slug: "02-four-learning-outcomes",      type: "LESSON", min: 4, xp: 10 },
            { n: 3,  title: "Analogue Modulation Topics",  slug: "03-analogue-modulation-topics",  type: "LESSON", min: 5, xp: 12 },
            { n: 4,  title: "Digital Transmission Topics", slug: "04-digital-transmission-topics", type: "LESSON", min: 6, xp: 15 },
            { n: 5,  title: "Random Signals and Noise",    slug: "05-random-signals-and-noise",    type: "LESSON", min: 5, xp: 12 },
            { n: 6,  title: "Communication Under Noise",   slug: "06-communication-under-noise",   type: "LESSON", min: 5, xp: 12 },
            { n: 7,  title: "Information Theory Topics",   slug: "07-information-theory-topics",   type: "LESSON", min: 4, xp: 10 },
            { n: 8,  title: "Place Each Topic",            slug: "08-place-each-topic",            type: "LAB",    min: 7, xp: 22 },
            { n: 9,  title: "Read the Hours Table",        slug: "09-read-the-hours-table",        type: "LESSON", min: 5, xp: 12 },
            { n: 10, title: "How You Are Assessed",        slug: "10-how-you-are-assessed",        type: "LESSON", min: 4, xp: 10 },
            { n: 11, title: "Work Out Your Mark",          slug: "11-work-out-your-mark",          type: "LAB",    min: 7, xp: 22 },
            { n: 12, title: "Books for the Course",        slug: "12-books-for-the-course",        type: "LESSON", min: 4, xp: 10 }
          ]
        },
        {
          ch: 2, title: "Amplitude Modulation", slug: "lecture-2",
          pages: [
            { n: 1,  title: "What Is Modulation",           slug: "01-what-is-modulation",           type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "Carrier and Message",          slug: "02-carrier-and-message",          type: "LESSON", min: 4,  xp: 10 },
            { n: 3,  title: "The AM Equation",              slug: "03-the-am-equation",              type: "LESSON", min: 7,  xp: 15 },
            { n: 4,  title: "Build an AM Wave",             slug: "04-build-an-am-wave",             type: "LAB",    min: 8,  xp: 25 },
            { n: 5,  title: "Follow the Envelope",          slug: "05-follow-the-envelope",          type: "LESSON", min: 7,  xp: 15 },
            { n: 6,  title: "Overmodulation",               slug: "06-overmodulation",               type: "LESSON", min: 7,  xp: 15 },
            { n: 7,  title: "Spot Overmodulation",          slug: "07-spot-overmodulation",          type: "LAB",    min: 8,  xp: 25 },
            { n: 8,  title: "Sidebands and Bandwidth",      slug: "08-sidebands-and-bandwidth",      type: "LESSON", min: 8,  xp: 20 },
            { n: 9,  title: "Single-Tone Modulation",       slug: "09-single-tone-modulation",       type: "LESSON", min: 7,  xp: 15 },
            { n: 10, title: "Measure the Modulation Index", slug: "10-measure-the-modulation-index", type: "LESSON", min: 6,  xp: 15 },
            { n: 11, title: "Three Frequencies",            slug: "11-three-frequencies",            type: "LESSON", min: 6,  xp: 15 },
            { n: 12, title: "Read a Tone Signal",           slug: "12-read-a-tone-signal",           type: "LAB",    min: 10, xp: 30 },
            { n: 13, title: "Power in AM",                  slug: "13-power-in-am",                  type: "LESSON", min: 7,  xp: 15 },
            { n: 14, title: "Depth and Power",              slug: "14-depth-and-power",              type: "LESSON", min: 5,  xp: 15 },
            { n: 15, title: "Split the Power",              slug: "15-split-the-power",              type: "LAB",    min: 9,  xp: 30 }
          ]
        },
        {
          ch: 3, title: "AM Demodulation Using an Envelope Detector", slug: "lecture-3",
          pages: [
            { n: 1,  title: "Recover the Message",      slug: "01-recover-the-message",         type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "When Detection Works",     slug: "02-when-detection-works",        type: "LESSON", min: 4,  xp: 10 },
            { n: 3,  title: "Meet the Circuit",         slug: "03-meet-the-circuit",            type: "LESSON", min: 5,  xp: 10 },
            { n: 4,  title: "Charge and Discharge",     slug: "04-charge-and-discharge",        type: "LESSON", min: 7,  xp: 15 },
            { n: 5,  title: "Trace the Capacitor",      slug: "05-trace-the-capacitor",         type: "LAB",    min: 8,  xp: 25 },
            { n: 6,  title: "Charge Fast Enough",       slug: "06-charge-fast-enough",          type: "LESSON", min: 5,  xp: 15 },
            { n: 7,  title: "Discharge Just Right",     slug: "07-discharge-just-right",        type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Ripple and Clipping",      slug: "08-ripple-and-clipping",         type: "LESSON", min: 7,  xp: 15 },
            { n: 9,  title: "Diagnose the Output",      slug: "09-diagnose-the-output",         type: "LAB",    min: 8,  xp: 25 },
            { n: 10, title: "Check the Charging Path",  slug: "10-check-the-charging-path",     type: "LESSON", min: 5,  xp: 15 },
            { n: 11, title: "Check the Discharge Path", slug: "11-check-the-discharge-path",    type: "LESSON", min: 6,  xp: 15 },
            { n: 12, title: "Test a New Detector",      slug: "12-test-a-new-detector",         type: "LAB",    min: 10, xp: 30 }
          ]
        },
        {
          ch: 4, title: "AM Limitations and DSB-SC Modulation", slug: "lecture-4",
          pages: [
            { n: 1,  title: "Recover the AM Message",     slug: "01-recover-the-am-message",     type: "LESSON", min: 6,  xp: 15 },
            { n: 2,  title: "The Carrier Wastes Power",   slug: "02-the-carrier-wastes-power",   type: "LESSON", min: 7,  xp: 18 },
            { n: 3,  title: "AM Wastes Bandwidth",        slug: "03-am-wastes-bandwidth",        type: "LESSON", min: 5,  xp: 12 },
            { n: 4,  title: "Measure AM's Waste",         slug: "04-measure-ams-waste",          type: "LAB",    min: 9,  xp: 28 },
            { n: 5,  title: "Suppress the Carrier",       slug: "05-suppress-the-carrier",       type: "LESSON", min: 6,  xp: 15 },
            { n: 6,  title: "Phase Reversals",            slug: "06-phase-reversals",            type: "LESSON", min: 8,  xp: 20 },
            { n: 7,  title: "The DSB-SC Spectrum",        slug: "07-the-dsb-sc-spectrum",        type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Analyse a DSB-SC Signal",    slug: "08-analyse-a-dsb-sc-signal",    type: "LAB",    min: 9,  xp: 28 },
            { n: 9,  title: "Coherent Detection",         slug: "09-coherent-detection",         type: "LESSON", min: 6,  xp: 15 },
            { n: 10, title: "Filter Out the Message",     slug: "10-filter-out-the-message",     type: "LESSON", min: 7,  xp: 18 },
            { n: 11, title: "Carrier Phase Error",        slug: "11-carrier-phase-error",        type: "LESSON", min: 5,  xp: 12 },
            { n: 12, title: "Design a Coherent Receiver", slug: "12-design-a-coherent-receiver", type: "LAB",    min: 10, xp: 30 }
          ]
        },
        {
          ch: 5, title: "Single-Sideband and Vestigial-Sideband Modulation", slug: "lecture-5",
          pages: [
            { n: 1,  title: "One Sideband Is Enough",     slug: "01-one-sideband-is-enough",     type: "LESSON", min: 5, xp: 10 },
            { n: 2,  title: "The Filter Method",          slug: "02-the-filter-method",          type: "LESSON", min: 7, xp: 15 },
            { n: 3,  title: "SSB Frequency Ranges",       slug: "03-ssb-frequency-ranges",       type: "LESSON", min: 7, xp: 15 },
            { n: 4,  title: "Find the Sidebands",         slug: "04-find-the-sidebands",         type: "LAB",    min: 8, xp: 25 },
            { n: 5,  title: "Coherent Detection",         slug: "05-coherent-detection",         type: "LESSON", min: 7, xp: 15 },
            { n: 6,  title: "Recover the Message",        slug: "06-recover-the-message",        type: "LAB",    min: 8, xp: 25 },
            { n: 7,  title: "Frequency Translation",      slug: "07-frequency-translation",      type: "LESSON", min: 7, xp: 15 },
            { n: 8,  title: "Choose the Local Frequency", slug: "08-choose-the-local-frequency", type: "LAB",    min: 8, xp: 25 },
            { n: 9,  title: "Why Use VSB",                slug: "09-why-use-vsb",                type: "LESSON", min: 5, xp: 10 },
            { n: 10, title: "The Vestige and Bandwidth",  slug: "10-the-vestige-and-bandwidth",  type: "LESSON", min: 6, xp: 15 },
            { n: 11, title: "Shape a VSB Signal",         slug: "11-shape-a-vsb-signal",         type: "LESSON", min: 8, xp: 20 },
            { n: 12, title: "Plan a VSB Channel",         slug: "12-plan-a-vsb-channel",         type: "LAB",    min: 9, xp: 30 }
          ]
        }
      ]
    },
    {
      name: "Control systems",
      slug: "control-systems",
      lessons: [
        {
          ch: 1, title: "Introduction to Control Systems", slug: "lecture-1-intro",
          pages: [
            { n: 1,  title: "Your Course Plan",            slug: "01-your-course-plan",            type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "The Syllabus Topics",         slug: "02-the-syllabus-topics",         type: "LESSON", min: 5,  xp: 10 },
            { n: 3,  title: "MATLAB and the Labs",         slug: "03-matlab-and-the-labs",         type: "LESSON", min: 4,  xp: 10 },
            { n: 4,  title: "What Is a Control System",    slug: "04-what-is-a-control-system",    type: "LESSON", min: 6,  xp: 15 },
            { n: 5,  title: "Parts of the Loop",           slug: "05-parts-of-the-loop",           type: "LESSON", min: 7,  xp: 15 },
            { n: 6,  title: "Build the Control Loop",      slug: "06-build-the-control-loop",      type: "LAB",    min: 7,  xp: 25 },
            { n: 7,  title: "Open Loop or Closed Loop",    slug: "07-open-loop-or-closed-loop",    type: "LESSON", min: 7,  xp: 15 },
            { n: 8,  title: "Fix the Toaster",             slug: "08-fix-the-toaster",             type: "LAB",    min: 7,  xp: 25 },
            { n: 9,  title: "Linear or Nonlinear",         slug: "09-linear-or-nonlinear",         type: "LESSON", min: 7,  xp: 15 },
            { n: 10, title: "Do Parameters Change",        slug: "10-do-parameters-change",        type: "LESSON", min: 6,  xp: 15 },
            { n: 11, title: "Continuous or Discrete Time", slug: "11-continuous-or-discrete-time", type: "LESSON", min: 7,  xp: 15 },
            { n: 12, title: "SISO and MIMO",               slug: "12-siso-and-mimo",               type: "LESSON", min: 5,  xp: 12 },
            { n: 13, title: "Feedback and Feedforward",    slug: "13-feedback-and-feedforward",    type: "LESSON", min: 7,  xp: 15 },
            { n: 14, title: "Digital Control Systems",     slug: "14-digital-control-systems",     type: "LESSON", min: 6,  xp: 15 },
            { n: 15, title: "Classify Real Systems",       slug: "15-classify-real-systems",       type: "LAB",    min: 10, xp: 30 },
            { n: 16, title: "The Laplace Transform",       slug: "16-the-laplace-transform",       type: "LESSON", min: 6,  xp: 15 },
            { n: 17, title: "Read the Laplace Table",      slug: "17-read-the-laplace-table",      type: "LESSON", min: 7,  xp: 15 },
            { n: 18, title: "Impulse, Step and Ramp",      slug: "18-impulse-step-and-ramp",       type: "LESSON", min: 6,  xp: 15 },
            { n: 19, title: "Transform These Signals",     slug: "19-transform-these-signals",     type: "LAB",    min: 10, xp: 30 }
          ]
        },
        {
          ch: 2, title: "The Concept of a Control System and Its Components", slug: "lecture-2",
          pages: [
            { n: 1,  title: "What a Control System Is",      slug: "01-what-a-control-system-is",      type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "Open and Closed Loops",         slug: "02-open-and-closed-loops",         type: "LESSON", min: 6,  xp: 15 },
            { n: 3,  title: "Control a Turntable",           slug: "03-control-a-turntable",           type: "LESSON", min: 6,  xp: 15 },
            { n: 4,  title: "When to Use Feedback",          slug: "04-when-to-use-feedback",          type: "LESSON", min: 5,  xp: 12 },
            { n: 5,  title: "Sort Real Systems",             slug: "05-sort-real-systems",             type: "LAB",    min: 7,  xp: 22 },
            { n: 6,  title: "Error and the Comparator",      slug: "06-error-and-the-comparator",      type: "LESSON", min: 7,  xp: 18 },
            { n: 7,  title: "Blocks in Two Domains",         slug: "07-blocks-in-two-domains",         type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Blocks in Series",              slug: "08-blocks-in-series",              type: "LESSON", min: 5,  xp: 12 },
            { n: 9,  title: "Blocks in Parallel",            slug: "09-blocks-in-parallel",            type: "LESSON", min: 5,  xp: 12 },
            { n: 10, title: "Combine the Blocks",            slug: "10-combine-the-blocks",            type: "LAB",    min: 7,  xp: 22 },
            { n: 11, title: "Parts of a Feedback Loop",      slug: "11-parts-of-a-feedback-loop",      type: "LESSON", min: 7,  xp: 18 },
            { n: 12, title: "Closed-Loop Transfer Function", slug: "12-closed-loop-transfer-function", type: "LESSON", min: 8,  xp: 20 },
            { n: 13, title: "Solve Feedback Loops",          slug: "13-solve-feedback-loops",          type: "LAB",    min: 9,  xp: 25 },
            { n: 14, title: "From Equation to Diagram",      slug: "14-from-equation-to-diagram",      type: "LESSON", min: 8,  xp: 20 },
            { n: 15, title: "Move Points Past Blocks",       slug: "15-move-points-past-blocks",       type: "LESSON", min: 8,  xp: 20 },
            { n: 16, title: "Reduce a Block Diagram",        slug: "16-reduce-a-block-diagram",        type: "LESSON", min: 8,  xp: 20 },
            { n: 17, title: "Reduce One Yourself",           slug: "17-reduce-one-yourself",           type: "LAB",    min: 10, xp: 30 }
          ]
        }
      ]
    },
    {
      name: "Database Systems",
      slug: "database-systems",
      lessons: [
        {
          ch: 1, title: "Databases and Database Users", slug: "chapter01",
          pages: [
            { n: 1,  title: "Kinds of Databases",            slug: "01-kinds-of-databases",            type: "LESSON", min: 5, xp: 10 },
            { n: 2,  title: "Basic Definitions",             slug: "02-basic-definitions",             type: "LESSON", min: 6, xp: 15 },
            { n: 3,  title: "The Database System Picture",   slug: "03-the-database-system-picture",   type: "LESSON", min: 5, xp: 15 },
            { n: 4,  title: "What a DBMS Does",              slug: "04-what-a-dbms-does",              type: "LESSON", min: 7, xp: 15 },
            { n: 5,  title: "Sort the DBMS Jobs",            slug: "05-sort-the-dbms-jobs",            type: "LAB",    min: 6, xp: 20 },
            { n: 6,  title: "The University Mini-World",     slug: "06-the-university-mini-world",     type: "LESSON", min: 7, xp: 15 },
            { n: 7,  title: "Read the Tables",               slug: "07-read-the-tables",               type: "LAB",    min: 8, xp: 25 },
            { n: 8,  title: "Self-Describing Databases",     slug: "08-self-describing-databases",     type: "LESSON", min: 7, xp: 15 },
            { n: 9,  title: "Abstraction and Views",         slug: "09-abstraction-and-views",         type: "LESSON", min: 5, xp: 15 },
            { n: 10, title: "Sharing and Transactions",      slug: "10-sharing-and-transactions",      type: "LESSON", min: 6, xp: 15 },
            { n: 11, title: "Who Runs the Database",         slug: "11-who-runs-the-database",         type: "LESSON", min: 5, xp: 12 },
            { n: 12, title: "End Users",                     slug: "12-end-users",                     type: "LESSON", min: 6, xp: 15 },
            { n: 13, title: "Analysts and Behind the Scene", slug: "13-analysts-and-behind-the-scene", type: "LESSON", min: 6, xp: 15 },
            { n: 14, title: "Match Person to Role",          slug: "14-match-person-to-role",          type: "LAB",    min: 6, xp: 20 }
          ]
        },
        {
          ch: 2, title: "Database System Concepts and Architecture", slug: "chapter02",
          pages: [
            { n: 1,  title: "What a Data Model Is",        slug: "01-what-a-data-model-is",        type: "LESSON", min: 6, xp: 15 },
            { n: 2,  title: "Data Model Operations",       slug: "02-data-model-operations",       type: "LESSON", min: 4, xp: 10 },
            { n: 3,  title: "Kinds of Data Models",        slug: "03-kinds-of-data-models",        type: "LESSON", min: 7, xp: 15 },
            { n: 4,  title: "Sort the Data Model Ideas",   slug: "04-sort-the-data-model-ideas",   type: "LAB",    min: 6, xp: 20 },
            { n: 5,  title: "Database Schemas",            slug: "05-database-schemas",            type: "LESSON", min: 6, xp: 15 },
            { n: 6,  title: "Database States",             slug: "06-database-states",             type: "LESSON", min: 7, xp: 15 },
            { n: 7,  title: "Check the Database State",    slug: "07-check-the-database-state",    type: "LAB",    min: 8, xp: 25 },
            { n: 8,  title: "Three Schema Levels",         slug: "08-three-schema-levels",         type: "LESSON", min: 7, xp: 15 },
            { n: 9,  title: "Mappings Between Levels",     slug: "09-mappings-between-levels",     type: "LESSON", min: 5, xp: 12 },
            { n: 10, title: "Data Independence",           slug: "10-data-independence",           type: "LESSON", min: 7, xp: 15 },
            { n: 11, title: "Which Level Changed",         slug: "11-which-level-changed",         type: "LAB",    min: 7, xp: 25 },
            { n: 12, title: "Data Definition Languages",   slug: "12-data-definition-languages",   type: "LESSON", min: 6, xp: 15 },
            { n: 13, title: "Data Manipulation Languages", slug: "13-data-manipulation-languages", type: "LESSON", min: 8, xp: 20 },
            { n: 14, title: "DBMS Interfaces",             slug: "14-dbms-interfaces",             type: "LESSON", min: 6, xp: 15 },
            { n: 15, title: "Programming Language Access", slug: "15-programming-language-access", type: "LESSON", min: 7, xp: 15 },
            { n: 16, title: "Pick the Right Tool",         slug: "16-pick-the-right-tool",         type: "LAB",    min: 8, xp: 25 }
          ]
        }
      ]
    },
    {
      name: "Digital Signal Processing",
      slug: "digital-signal-processing",
      lessons: [
        {
          ch: 1, title: "Signals and Systems", slug: "chapter-1",
          pages: [
            { n: 1,  title: "Signals and Systems",          slug: "01-signals-and-systems",          type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "Continuous and Discrete Time", slug: "02-continuous-and-discrete-time", type: "LESSON", min: 5,  xp: 12 },
            { n: 3,  title: "Sample a Signal",              slug: "03-sample-a-signal",              type: "LESSON", min: 7,  xp: 15 },
            { n: 4,  title: "The Sampling Theorem",         slug: "04-the-sampling-theorem",         type: "LESSON", min: 5,  xp: 15 },
            { n: 5,  title: "Practise Sampling",            slug: "05-practise-sampling",            type: "LAB",    min: 8,  xp: 25 },
            { n: 6,  title: "The Unit Step",                slug: "06-the-unit-step",                type: "LESSON", min: 5,  xp: 12 },
            { n: 7,  title: "Shift a Signal",               slug: "07-shift-a-signal",               type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Build Signals From Steps",     slug: "08-build-signals-from-steps",     type: "LESSON", min: 7,  xp: 18 },
            { n: 9,  title: "Sketch Step Signals",          slug: "09-sketch-step-signals",          type: "LAB",    min: 10, xp: 30 },
            { n: 10, title: "Periodic Signals",             slug: "10-periodic-signals",             type: "LESSON", min: 5,  xp: 12 },
            { n: 11, title: "Digital Frequency",            slug: "11-digital-frequency",            type: "LESSON", min: 7,  xp: 18 },
            { n: 12, title: "Period of a Sinusoid",         slug: "12-period-of-a-sinusoid",         type: "LESSON", min: 8,  xp: 20 },
            { n: 13, title: "Find Periods and Frequencies", slug: "13-find-periods-and-frequencies", type: "LAB",    min: 9,  xp: 28 },
            { n: 14, title: "Exponential Signals",          slug: "14-exponential-signals",          type: "LESSON", min: 5,  xp: 12 },
            { n: 15, title: "The Unit Impulse",             slug: "15-the-unit-impulse",             type: "LESSON", min: 6,  xp: 15 },
            { n: 16, title: "Two Kinds of Systems",         slug: "16-two-kinds-of-systems",         type: "LESSON", min: 5,  xp: 12 },
            { n: 17, title: "Make a Difference Equation",   slug: "17-make-a-difference-equation",   type: "LESSON", min: 8,  xp: 20 },
            { n: 18, title: "Derive a High-Pass Filter",    slug: "18-derive-a-high-pass-filter",    type: "LAB",    min: 10, xp: 30 }
          ]
        },
        {
          ch: 2, title: "Digital Signal Processing Fundamentals", slug: "chapter-2-section-01",
          pages: [
            { n: 1,  title: "Why Use DSP",                  slug: "01-why-use-dsp",                  type: "LESSON", min: 4,  xp: 10 },
            { n: 2,  title: "The DSP Signal Chain",         slug: "02-the-dsp-signal-chain",         type: "LESSON", min: 7,  xp: 15 },
            { n: 3,  title: "Sample, Quantise, Encode",     slug: "03-sample-quantise-encode",       type: "LESSON", min: 6,  xp: 15 },
            { n: 4,  title: "Quantiser Types and Codes",    slug: "04-quantiser-types-and-codes",    type: "LESSON", min: 7,  xp: 18 },
            { n: 5,  title: "Step Size and Error",          slug: "05-step-size-and-error",          type: "LESSON", min: 7,  xp: 18 },
            { n: 6,  title: "Quantisation Noise and SQNR",  slug: "06-quantisation-noise-and-sqnr",  type: "LESSON", min: 8,  xp: 20 },
            { n: 7,  title: "Six Decibels Per Bit",         slug: "07-six-decibels-per-bit",         type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Measure a Quantiser",          slug: "08-measure-a-quantiser",          type: "LAB",    min: 10, xp: 30 },
            { n: 9,  title: "The Fourier Transform",        slug: "09-the-fourier-transform",        type: "LESSON", min: 7,  xp: 18 },
            { n: 10, title: "Common Transform Pairs",       slug: "10-common-transform-pairs",       type: "LESSON", min: 7,  xp: 18 },
            { n: 11, title: "Practise Fourier Transforms",  slug: "11-practise-fourier-transforms",  type: "LAB",    min: 9,  xp: 25 },
            { n: 12, title: "Spectrum of a Sampled Signal", slug: "12-spectrum-of-a-sampled-signal", type: "LESSON", min: 8,  xp: 20 },
            { n: 13, title: "Aliasing and Nyquist",         slug: "13-aliasing-and-nyquist",         type: "LESSON", min: 8,  xp: 20 },
            { n: 14, title: "Find the Nyquist Rate",        slug: "14-find-the-nyquist-rate",        type: "LESSON", min: 7,  xp: 18 },
            { n: 15, title: "Find Aliased Frequencies",     slug: "15-find-aliased-frequencies",     type: "LESSON", min: 8,  xp: 20 },
            { n: 16, title: "Sketch Aliased Spectra",       slug: "16-sketch-aliased-spectra",       type: "LESSON", min: 8,  xp: 20 },
            { n: 17, title: "Solve Aliasing Problems",      slug: "17-solve-aliasing-problems",      type: "LAB",    min: 10, xp: 30 },
            { n: 18, title: "Digital to Analogue",          slug: "18-digital-to-analogue",          type: "LESSON", min: 5,  xp: 12 },
            { n: 19, title: "Aperture Distortion",          slug: "19-aperture-distortion",          type: "LESSON", min: 8,  xp: 20 },
            { n: 20, title: "The Reconstruction Filter",    slug: "20-the-reconstruction-filter",    type: "LESSON", min: 4,  xp: 10 },
            { n: 21, title: "Calculate Bit Rates",          slug: "21-calculate-bit-rates",          type: "LESSON", min: 6,  xp: 15 },
            { n: 22, title: "Recover the Signal",           slug: "22-recover-the-signal",           type: "LAB",    min: 10, xp: 30 }
          ]
        },
        {
          ch: 3, title: "Discrete-Time Systems", slug: "chapter-3-section-01",
          pages: [
            { n: 1,  title: "What a System Does",            slug: "01-what-a-system-does",              type: "LESSON", min: 4,  xp: 10 },
            { n: 2,  title: "Three Building Blocks",         slug: "02-three-building-blocks",           type: "LESSON", min: 7,  xp: 15 },
            { n: 3,  title: "Draw Difference Equations",     slug: "03-draw-difference-equations",       type: "LESSON", min: 7,  xp: 16 },
            { n: 4,  title: "Three Structure Forms",         slug: "04-three-structure-forms",           type: "LESSON", min: 8,  xp: 20 },
            { n: 5,  title: "Diagrams and Equations",        slug: "05-diagrams-and-equations",          type: "LAB",    min: 10, xp: 30 },
            { n: 6,  title: "Static or Dynamic",             slug: "06-static-or-dynamic",               type: "LESSON", min: 5,  xp: 12 },
            { n: 7,  title: "Time Invariance",               slug: "07-time-invariance",                 type: "LESSON", min: 7,  xp: 18 },
            { n: 8,  title: "Linear Systems",                slug: "08-linear-systems",                  type: "LESSON", min: 8,  xp: 20 },
            { n: 9,  title: "Causal Systems",                slug: "09-causal-systems",                  type: "LESSON", min: 6,  xp: 15 },
            { n: 10, title: "Bounded Input, Bounded Output", slug: "10-bounded-input-bounded-output",    type: "LESSON", min: 6,  xp: 15 },
            { n: 11, title: "Classify Systems",              slug: "11-classify-systems",                type: "LAB",    min: 10, xp: 30 },
            { n: 12, title: "Signals as Impulses",           slug: "12-signals-as-impulses",             type: "LESSON", min: 7,  xp: 18 },
            { n: 13, title: "The Impulse Response",          slug: "13-the-impulse-response",            type: "LESSON", min: 8,  xp: 20 },
            { n: 14, title: "Output by Convolution",         slug: "14-output-by-convolution",           type: "LESSON", min: 7,  xp: 18 },
            { n: 15, title: "Finite Impulse Response",       slug: "15-finite-impulse-response",         type: "LESSON", min: 7,  xp: 15 },
            { n: 16, title: "Infinite Impulse Response",     slug: "16-infinite-impulse-response",       type: "LESSON", min: 7,  xp: 18 },
            { n: 17, title: "Find Impulse Responses",        slug: "17-find-impulse-responses",          type: "LAB",    min: 9,  xp: 28 },
            { n: 18, title: "Convolve Short Sequences",      slug: "18-convolve-short-sequences",        type: "LESSON", min: 8,  xp: 20 },
            { n: 19, title: "Convolution in Pictures",       slug: "19-convolution-in-pictures",         type: "LESSON", min: 7,  xp: 18 },
            { n: 20, title: "Compute Convolutions",          slug: "20-compute-convolutions",            type: "LAB",    min: 9,  xp: 28 },
            { n: 21, title: "Laws of Convolution",           slug: "21-laws-of-convolution",             type: "LESSON", min: 6,  xp: 15 },
            { n: 22, title: "Cascade Two Systems",           slug: "22-cascade-two-systems",             type: "LESSON", min: 8,  xp: 20 },
            { n: 23, title: "Solve a System Response",       slug: "23-solve-a-system-response",         type: "LAB",    min: 10, xp: 30 },
            { n: 24, title: "Stability From h[n]",           slug: "24-stability-from-impulse-response", type: "LESSON", min: 8,  xp: 20 },
            { n: 25, title: "Check for Stability",           slug: "25-check-for-stability",             type: "LAB",    min: 9,  xp: 28 }
          ]
        },
        {
          ch: 4, title: "Introduction to z-Transform", slug: "chapter-4-section-02",
          pages: [
            { n: 1,  title: "Meet the z-Transform",               slug: "01-meet-the-z-transform",                type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "The z-Transform Sum",                slug: "02-the-z-transform-sum",                 type: "LESSON", min: 5,  xp: 12 },
            { n: 3,  title: "Region of Convergence",              slug: "03-region-of-convergence",               type: "LESSON", min: 7,  xp: 18 },
            { n: 4,  title: "Delta and Geometric Signals",        slug: "04-delta-and-geometric-signals",         type: "LESSON", min: 6,  xp: 15 },
            { n: 5,  title: "Cosine and Sine",                    slug: "05-cosine-and-sine",                     type: "LESSON", min: 7,  xp: 18 },
            { n: 6,  title: "The Delay Theorem",                  slug: "06-the-delay-theorem",                   type: "LESSON", min: 6,  xp: 15 },
            { n: 7,  title: "Left-Sided Signals",                 slug: "07-left-sided-signals",                  type: "LESSON", min: 8,  xp: 20 },
            { n: 8,  title: "Build z-Transforms",                 slug: "08-build-z-transforms",                  type: "LAB",    min: 10, xp: 30 },
            { n: 9,  title: "Multiply by a Sequence",             slug: "09-multiply-by-a-sequence",              type: "LESSON", min: 7,  xp: 18 },
            { n: 10, title: "Convolution Becomes Multiplication", slug: "10-convolution-becomes-multiplication",  type: "LESSON", min: 7,  xp: 18 },
            { n: 11, title: "The Transfer Function",              slug: "11-the-transfer-function",               type: "LESSON", min: 7,  xp: 18 },
            { n: 12, title: "Convolve and Read Diagrams",         slug: "12-convolve-and-read-diagrams",          type: "LAB",    min: 10, xp: 30 },
            { n: 13, title: "The Transform Tables",               slug: "13-the-transform-tables",                type: "LESSON", min: 6,  xp: 15 },
            { n: 14, title: "The Inverse z-Transform",            slug: "14-the-inverse-z-transform",             type: "LESSON", min: 7,  xp: 18 },
            { n: 15, title: "Invert a z-Transform",               slug: "15-invert-a-z-transform",                type: "LAB",    min: 9,  xp: 28 },
            { n: 16, title: "From s-Plane to z-Plane",            slug: "16-from-s-plane-to-z-plane",             type: "LESSON", min: 6,  xp: 15 },
            { n: 17, title: "Frequency Response",                 slug: "17-frequency-response",                  type: "LESSON", min: 8,  xp: 20 },
            { n: 18, title: "Find Frequency Responses",           slug: "18-find-frequency-responses",            type: "LAB",    min: 10, xp: 30 },
            { n: 19, title: "Poles and Zeros",                    slug: "19-poles-and-zeros",                     type: "LESSON", min: 8,  xp: 20 },
            { n: 20, title: "Poles and Stability",                slug: "20-poles-and-stability",                 type: "LESSON", min: 5,  xp: 15 },
            { n: 21, title: "Complex Pole Pairs",                 slug: "21-complex-pole-pairs",                  type: "LESSON", min: 8,  xp: 20 },
            { n: 22, title: "Test for Stability",                 slug: "22-test-for-stability",                  type: "LAB",    min: 10, xp: 30 },
            { n: 23, title: "The Resonant System",                slug: "23-the-resonant-system",                 type: "LESSON", min: 8,  xp: 20 },
            { n: 24, title: "Sketch Magnitude Responses",         slug: "24-sketch-magnitude-responses",          type: "LESSON", min: 8,  xp: 20 },
            { n: 25, title: "Sketch From Pole-Zero Maps",         slug: "25-sketch-from-pole-zero-maps",          type: "LAB",    min: 10, xp: 30 }
          ]
        }
      ]
    },
    {
      name: "Probability",
      slug: "probability",
      lessons: [
        {
          ch: 1, title: "Basic Concepts of Probability", slug: "lect-1-e25",
          pages: [
            { n: 1,  title: "From Sample to Population",     slug: "01-from-sample-to-population",     type: "LESSON", min: 7,  xp: 15 },
            { n: 2,  title: "Experiments and Sample Spaces", slug: "02-experiments-and-sample-spaces", type: "LESSON", min: 6,  xp: 15 },
            { n: 3,  title: "Events and Probability Rules",  slug: "03-events-and-probability-rules",  type: "LESSON", min: 5,  xp: 10 },
            { n: 4,  title: "Judgment or Data",              slug: "04-judgment-or-data",              type: "LESSON", min: 6,  xp: 15 },
            { n: 5,  title: "Classical Probability",         slug: "05-classical-probability",         type: "LESSON", min: 5,  xp: 15 },
            { n: 6,  title: "Calculate Basic Probabilities", slug: "06-calculate-basic-probabilities", type: "LAB",    min: 10, xp: 30 },
            { n: 7,  title: "Subsets and Complements",       slug: "07-subsets-and-complements",       type: "LESSON", min: 5,  xp: 15 },
            { n: 8,  title: "Union and Intersection",        slug: "08-union-and-intersection",        type: "LESSON", min: 6,  xp: 15 },
            { n: 9,  title: "The Addition Rule",             slug: "09-the-addition-rule",             type: "LESSON", min: 5,  xp: 15 },
            { n: 10, title: "Combine Events",                slug: "10-combine-events",                type: "LAB",    min: 7,  xp: 20 },
            { n: 11, title: "Conditional Probability",       slug: "11-conditional-probability",       type: "LESSON", min: 7,  xp: 20 },
            { n: 12, title: "Shrink the Sample Space",       slug: "12-shrink-the-sample-space",       type: "LAB",    min: 6,  xp: 20 },
            { n: 13, title: "Multiplication and Factorials", slug: "13-multiplication-and-factorials", type: "LESSON", min: 5,  xp: 15 },
            { n: 14, title: "Permutations",                  slug: "14-permutations",                  type: "LESSON", min: 7,  xp: 20 },
            { n: 15, title: "Combinations",                  slug: "15-combinations",                  type: "LESSON", min: 8,  xp: 20 },
            { n: 16, title: "Count the Arrangements",        slug: "16-count-the-arrangements",        type: "LAB",    min: 8,  xp: 25 },
            { n: 17, title: "Independent Events",            slug: "17-independent-events",            type: "LESSON", min: 6,  xp: 15 },
            { n: 18, title: "Test for Independence",         slug: "18-test-for-independence",         type: "LAB",    min: 8,  xp: 25 },
            { n: 19, title: "Total Probability",             slug: "19-total-probability",             type: "LESSON", min: 6,  xp: 15 },
            { n: 20, title: "Bayes' Theorem",                slug: "20-bayes-theorem",                 type: "LESSON", min: 8,  xp: 20 },
            { n: 21, title: "Trace Faults with Bayes",       slug: "21-trace-faults-with-bayes",       type: "LAB",    min: 10, xp: 30 }
          ]
        },
        {
          ch: 2, title: "Discrete Probability Distributions", slug: "lect-2-e25",
          pages: [
            { n: 1,  title: "Random Variables",              slug: "01-random-variables",              type: "LESSON", min: 5,  xp: 10 },
            { n: 2,  title: "Discrete or Continuous",        slug: "02-discrete-or-continuous",        type: "LESSON", min: 4,  xp: 10 },
            { n: 3,  title: "The Probability Mass Function", slug: "03-the-probability-mass-function", type: "LESSON", min: 6,  xp: 15 },
            { n: 4,  title: "Check a Distribution",          slug: "04-check-a-distribution",          type: "LAB",    min: 7,  xp: 20 },
            { n: 5,  title: "Expected Value",                slug: "05-expected-value",                type: "LESSON", min: 6,  xp: 15 },
            { n: 6,  title: "Variance and Spread",           slug: "06-variance-and-spread",           type: "LESSON", min: 7,  xp: 15 },
            { n: 7,  title: "Breakdowns and Power Surges",   slug: "07-breakdowns-and-power-surges",   type: "LAB",    min: 10, xp: 30 },
            { n: 8,  title: "Bernoulli Trials",              slug: "08-bernoulli-trials",              type: "LESSON", min: 8,  xp: 20 },
            { n: 9,  title: "Practise Bernoulli",            slug: "09-practise-bernoulli",            type: "LAB",    min: 6,  xp: 20 },
            { n: 10, title: "When Binomial Fits",            slug: "10-when-binomial-fits",            type: "LESSON", min: 7,  xp: 15 },
            { n: 11, title: "The Binomial Formula",          slug: "11-the-binomial-formula",          type: "LESSON", min: 8,  xp: 20 },
            { n: 12, title: "Solve Binomial Questions",      slug: "12-solve-binomial-questions",      type: "LESSON", min: 7,  xp: 15 },
            { n: 13, title: "Packets and Cables",            slug: "13-packets-and-cables",            type: "LAB",    min: 10, xp: 30 },
            { n: 14, title: "Catch Proxy Signatures",        slug: "14-catch-proxy-signatures",        type: "LAB",    min: 10, xp: 30 },
            { n: 15, title: "Sensors and Concrete Cubes",    slug: "15-sensors-and-concrete-cubes",    type: "LAB",    min: 10, xp: 30 },
            { n: 16, title: "The Poisson Distribution",      slug: "16-the-poisson-distribution",      type: "LESSON", min: 8,  xp: 20 },
            { n: 17, title: "Scale the Poisson Rate",        slug: "17-scale-the-poisson-rate",        type: "LESSON", min: 5,  xp: 10 },
            { n: 18, title: "Count Calls and Errors",        slug: "18-count-calls-and-errors",        type: "LAB",    min: 10, xp: 30 },
            { n: 19, title: "Defects and Pump Failures",     slug: "19-defects-and-pump-failures",     type: "LAB",    min: 9,  xp: 25 },
            { n: 20, title: "Sampling Without Replacement",  slug: "20-sampling-without-replacement",  type: "LESSON", min: 8,  xp: 20 },
            { n: 21, title: "Inspect a Batch",               slug: "21-inspect-a-batch",               type: "LAB",    min: 9,  xp: 25 },
            { n: 22, title: "Choose the Right Distribution", slug: "22-choose-the-right-distribution", type: "LESSON", min: 7,  xp: 15 }
          ]
        }
      ]
    },
    {
      name: "Softwear Construction",
      slug: "softwear-construction",
      lessons: [
        {
          ch: 1, title: "Introduction of Features of a Selected Language", slug: "chapter01",
          pages: [
            { n: 1,  title: "What Is Java",                    slug: "01-what-is-java",                    type: "LESSON", min: 4,  xp: 10 },
            { n: 2,  title: "Statements and Identifiers",      slug: "02-statements-and-identifiers",      type: "LESSON", min: 6,  xp: 15 },
            { n: 3,  title: "Classes and Packages",            slug: "03-classes-and-packages",            type: "LESSON", min: 7,  xp: 15 },
            { n: 4,  title: "Blocks and Comments",             slug: "04-blocks-and-comments",             type: "LESSON", min: 5,  xp: 12 },
            { n: 5,  title: "Data Types and Constants",        slug: "05-data-types-and-constants",        type: "LESSON", min: 6,  xp: 15 },
            { n: 6,  title: "Operators and Precedence",        slug: "06-operators-and-precedence",        type: "LESSON", min: 7,  xp: 15 },
            { n: 7,  title: "Evaluate Expressions",            slug: "07-evaluate-expressions",            type: "LAB",    min: 6,  xp: 20 },
            { n: 8,  title: "Casting",                         slug: "08-casting",                         type: "LESSON", min: 5,  xp: 12 },
            { n: 9,  title: "Print to the Console",            slug: "09-print-to-the-console",            type: "LESSON", min: 6,  xp: 15 },
            { n: 10, title: "Read from the Keyboard",          slug: "10-read-from-the-keyboard",          type: "LESSON", min: 6,  xp: 15 },
            { n: 11, title: "Circle Calculator",               slug: "11-circle-calculator",               type: "LAB",    min: 8,  xp: 25 },
            { n: 12, title: "Logic and Decisions",             slug: "12-logic-and-decisions",             type: "LESSON", min: 8,  xp: 18 },
            { n: 13, title: "Strings Are Objects",             slug: "13-strings-are-objects",             type: "LESSON", min: 7,  xp: 15 },
            { n: 14, title: "Switch and Break",                slug: "14-switch-and-break",                type: "LESSON", min: 6,  xp: 15 },
            { n: 15, title: "Loops",                           slug: "15-loops",                           type: "LESSON", min: 7,  xp: 15 },
            { n: 16, title: "Break and Continue",              slug: "16-break-and-continue",              type: "LESSON", min: 5,  xp: 12 },
            { n: 17, title: "Trace the Control Flow",          slug: "17-trace-the-control-flow",          type: "LAB",    min: 9,  xp: 25 },
            { n: 18, title: "Define and Call Methods",         slug: "18-define-and-call-methods",         type: "LESSON", min: 7,  xp: 15 },
            { n: 19, title: "Static Methods in Other Classes", slug: "19-static-methods-in-other-classes", type: "LESSON", min: 5,  xp: 12 },
            { n: 20, title: "Overloading Methods",             slug: "20-overloading-methods",             type: "LESSON", min: 5,  xp: 12 },
            { n: 21, title: "Write Your Own Methods",          slug: "21-write-your-own-methods",          type: "LAB",    min: 8,  xp: 25 },
            { n: 22, title: "Array Basics",                    slug: "22-array-basics",                    type: "LESSON", min: 7,  xp: 15 },
            { n: 23, title: "Enhanced For and Copies",         slug: "23-enhanced-for-and-copies",         type: "LESSON", min: 5,  xp: 12 },
            { n: 24, title: "Arrays and Methods",              slug: "24-arrays-and-methods",              type: "LESSON", min: 6,  xp: 15 },
            { n: 25, title: "Work with Arrays",                slug: "25-work-with-arrays",                type: "LAB",    min: 8,  xp: 25 },
            { n: 26, title: "Classes as Models",               slug: "26-classes-as-models",               type: "LESSON", min: 7,  xp: 15 },
            { n: 27, title: "Class Header and Body",           slug: "27-class-header-and-body",           type: "LESSON", min: 6,  xp: 15 },
            { n: 28, title: "Access Modifiers",                slug: "28-access-modifiers",                type: "LESSON", min: 5,  xp: 12 },
            { n: 29, title: "Fields and Constructors",         slug: "29-fields-and-constructors",         type: "LESSON", min: 7,  xp: 15 },
            { n: 30, title: "Example Class ABoat",             slug: "30-example-class-aboat",             type: "LESSON", min: 7,  xp: 15 },
            { n: 31, title: "Build a Class",                   slug: "31-build-a-class",                   type: "LAB",    min: 10, xp: 30 },
            { n: 32, title: "Passing References",              slug: "32-passing-references",              type: "LESSON", min: 6,  xp: 15 },
            { n: 33, title: "Scope and this",                  slug: "33-scope-and-this",                  type: "LESSON", min: 7,  xp: 15 },
            { n: 34, title: "Static and Dynamic Typing",       slug: "34-static-and-dynamic-typing",       type: "LESSON", min: 8,  xp: 18 },
            { n: 35, title: "Memory Modes",                    slug: "35-memory-modes",                    type: "LESSON", min: 7,  xp: 15 },
            { n: 36, title: "Heap and Garbage Collection",     slug: "36-heap-and-garbage-collection",     type: "LESSON", min: 8,  xp: 18 },
            { n: 37, title: "Clean Up Resources",              slug: "37-clean-up-resources",              type: "LESSON", min: 6,  xp: 15 },
            { n: 38, title: "Trace the Memory",                slug: "38-trace-the-memory",                type: "LAB",    min: 7,  xp: 25 }
          ]
        },
        {
          ch: 2, title: "Data Collections (Containers)", slug: "chapter02",
          pages: [
            { n: 1,  title: "What Is a Collection",              slug: "01-what-is-a-collection",            type: "LESSON", min: 5,  xp: 12 },
            { n: 2,  title: "Core Collection Interfaces",        slug: "02-core-collection-interfaces",      type: "LESSON", min: 5,  xp: 12 },
            { n: 3,  title: "Common Collection Methods",         slug: "03-common-collection-methods",       type: "LESSON", min: 5,  xp: 12 },
            { n: 4,  title: "Why Generics",                      slug: "04-why-generics",                    type: "LESSON", min: 6,  xp: 15 },
            { n: 5,  title: "Generic Classes",                   slug: "05-generic-classes",                 type: "LESSON", min: 7,  xp: 15 },
            { n: 6,  title: "Fix the Raw List",                  slug: "06-fix-the-raw-list",                type: "LAB",    min: 7,  xp: 25 },
            { n: 7,  title: "Generic Limits: Types and Fields",  slug: "07-generic-limits-types-and-fields", type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Generic Limits: Type Erasure",      slug: "08-generic-limits-type-erasure",     type: "LESSON", min: 7,  xp: 15 },
            { n: 9,  title: "Spot Illegal Generics",             slug: "09-spot-illegal-generics",           type: "LAB",    min: 7,  xp: 25 },
            { n: 10, title: "Sets",                              slug: "10-sets",                            type: "LESSON", min: 7,  xp: 15 },
            { n: 11, title: "Trace a Set",                       slug: "11-trace-a-set",                     type: "LAB",    min: 6,  xp: 22 },
            { n: 12, title: "Lists",                             slug: "12-lists",                           type: "LESSON", min: 8,  xp: 18 },
            { n: 13, title: "Iterator",                          slug: "13-iterator",                        type: "LESSON", min: 6,  xp: 15 },
            { n: 14, title: "For-Each Loop",                     slug: "14-for-each-loop",                   type: "LESSON", min: 5,  xp: 12 },
            { n: 15, title: "Stream Basics",                     slug: "15-stream-basics",                   type: "LESSON", min: 7,  xp: 15 },
            { n: 16, title: "Sort and Collect",                  slug: "16-sort-and-collect",                type: "LESSON", min: 6,  xp: 15 },
            { n: 17, title: "Build a Pipeline",                  slug: "17-build-a-pipeline",                type: "LAB",    min: 8,  xp: 28 },
            { n: 18, title: "Maps",                              slug: "18-maps",                            type: "LESSON", min: 7,  xp: 15 },
            { n: 19, title: "List, Set or Map",                  slug: "19-list-set-or-map",                 type: "LESSON", min: 5,  xp: 12 },
            { n: 20, title: "Choose a Collection",               slug: "20-choose-a-collection",             type: "LAB",    min: 6,  xp: 25 }
          ]
        },
        {
          ch: 3, title: "Input/Output, Error Handling and Parsing Textual Formats", slug: "chapter03",
          pages: [
            { n: 1,  title: "Command-Line Arguments",    slug: "01-command-line-arguments",    type: "LESSON", min: 6,  xp: 15 },
            { n: 2,  title: "Argument Conventions",      slug: "02-argument-conventions",      type: "LESSON", min: 5,  xp: 12 },
            { n: 3,  title: "Read Your Arguments",       slug: "03-read-your-arguments",       type: "LAB",    min: 6,  xp: 22 },
            { n: 4,  title: "Files and Streams",         slug: "04-files-and-streams",         type: "LESSON", min: 5,  xp: 12 },
            { n: 5,  title: "Text and Binary Files",     slug: "05-text-and-binary-files",     type: "LESSON", min: 5,  xp: 12 },
            { n: 6,  title: "The File Class and Paths",  slug: "06-the-file-class-and-paths",  type: "LESSON", min: 6,  xp: 15 },
            { n: 7,  title: "Byte Streams",              slug: "07-byte-streams",              type: "LESSON", min: 6,  xp: 15 },
            { n: 8,  title: "Character Streams",         slug: "08-character-streams",         type: "LESSON", min: 5,  xp: 12 },
            { n: 9,  title: "Buffered Streams",          slug: "09-buffered-streams",          type: "LESSON", min: 6,  xp: 15 },
            { n: 10, title: "Pick the Right Stream",     slug: "10-pick-the-right-stream",     type: "LAB",    min: 7,  xp: 25 },
            { n: 11, title: "Types of Errors",           slug: "11-types-of-errors",           type: "LESSON", min: 6,  xp: 15 },
            { n: 12, title: "Compile-Time and Run-Time", slug: "12-compile-time-and-run-time", type: "LESSON", min: 5,  xp: 12 },
            { n: 13, title: "Try and Catch",             slug: "13-try-and-catch",             type: "LESSON", min: 7,  xp: 15 },
            { n: 14, title: "The Exception Hierarchy",   slug: "14-the-exception-hierarchy",   type: "LESSON", min: 5,  xp: 12 },
            { n: 15, title: "Many Catches and Finally",  slug: "15-many-catches-and-finally",  type: "LESSON", min: 6,  xp: 15 },
            { n: 16, title: "The throws Clause",         slug: "16-the-throws-clause",         type: "LESSON", min: 6,  xp: 15 },
            { n: 17, title: "Throw Your Own Exception",  slug: "17-throw-your-own-exception",  type: "LESSON", min: 7,  xp: 15 },
            { n: 18, title: "Handle Bad Input",          slug: "18-handle-bad-input",          type: "LAB",    min: 8,  xp: 28 },
            { n: 19, title: "What Is a Regex",           slug: "19-what-is-a-regex",           type: "LESSON", min: 5,  xp: 12 },
            { n: 20, title: "Pattern and Matcher",       slug: "20-pattern-and-matcher",       type: "LESSON", min: 7,  xp: 15 },
            { n: 21, title: "Regex Building Blocks",     slug: "21-regex-building-blocks",     type: "LESSON", min: 6,  xp: 15 },
            { n: 22, title: "Quantifiers",               slug: "22-quantifiers",               type: "LESSON", min: 6,  xp: 15 },
            { n: 23, title: "Write Your Own Regex",      slug: "23-write-your-own-regex",      type: "LAB",    min: 8,  xp: 28 },
            { n: 24, title: "Capturing Groups",          slug: "24-capturing-groups",          type: "LESSON", min: 7,  xp: 15 },
            { n: 25, title: "Structured Data and XML",   slug: "25-structured-data-and-xml",   type: "LESSON", min: 6,  xp: 15 },
            { n: 26, title: "SAX Events",                slug: "26-sax-events",                type: "LESSON", min: 5,  xp: 12 },
            { n: 27, title: "The DOM Tree",              slug: "27-the-dom-tree",              type: "LESSON", min: 7,  xp: 15 },
            { n: 28, title: "Read an XML Tree",          slug: "28-read-an-xml-tree",          type: "LAB",    min: 7,  xp: 25 }
          ]
        }
      ]
    }
  ]
};
