export const VIDEOS = [
  {
    id: "v1",
    title: "Mastering SAS DATA Step Processing & PDV Mechanics",
    duration: "18:45",
    level: "Beginner",
    category: "SAS",
    views: "8.4k",
    instructor: "Dr. Aris Vance",
    description: "In-depth walkthrough of the SAS Compilation and Execution phases, Program Data Vector (PDV) allocation, and RETAIN statement behavior.",
    chapters: [
      { time: "00:00", title: "Introduction & Session Objectives" },
      { time: "03:12", title: "Compilation Phase & PDV Allocation" },
      { time: "08:40", title: "Execution Loop & _N_ / _ERROR_" },
      { time: "14:10", title: "Practical RETAIN & BY-Group Processing" }
    ],
    transcript: "Welcome to Clinical Code Hub. In this lesson, we break down how the SAS compiler builds the Program Data Vector in memory prior to executing data step iterations..."
  },
  {
    id: "v2",
    title: "SDTM DM & AE Domain Mapping Step-by-Step",
    duration: "24:10",
    level: "Intermediate",
    category: "SDTM",
    views: "11.2k",
    instructor: "Elena Rostova",
    description: "Live coding demonstration of transforming raw CRF tables into SDTM Demographics (DM) and Adverse Events (AE) domains with ISO 8601 formatting.",
    chapters: [
      { time: "00:00", title: "CDISC SDTM Standard Overview" },
      { time: "04:30", title: "Mapping USUBJID and Reference Dates" },
      { time: "12:15", title: "MedDRA Dictionary Term Assignment" },
      { time: "19:00", title: "Pinnacle 21 Validation Run" }
    ],
    transcript: "In this video, we build an SDTM DM mapping program from scratch. We start by assigning libnames, defining variable lengths, and handling sex/race terminology..."
  },
  {
    id: "v3",
    title: "Building ADaM ADSL & ADAE Analysis Datasets",
    duration: "28:30",
    level: "Advanced",
    category: "ADaM",
    views: "7.9k",
    instructor: "Markus Thorne",
    description: "Comprehensive tutorial on ADSL population flags (SAFFL, ITTFL) and ADAE treatment-emergent adverse event (TRTEMFL) derivations.",
    chapters: [
      { time: "00:00", title: "ADaM Fundamental Rules & ADSL Role" },
      { time: "06:20", title: "Deriving TRT01P and TRT01A" },
      { time: "15:45", title: "ADAE OCCDS Structure & TRTEMFL Logic" },
      { time: "23:10", title: "Traceability Check & Baseline Links" }
    ],
    transcript: "Welcome back. Today we tackle ADaM ADSL and ADAE analysis datasets. Traceability is the single most critical aspect required by FDA reviewers..."
  }
];
