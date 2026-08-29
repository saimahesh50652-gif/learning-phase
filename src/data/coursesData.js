export const COURSES = [
  {
    id: "sas-foundations",
    title: "SAS Clinical Programming Fundamentals",
    category: "SAS",
    level: "Beginner",
    duration: "12 Hours",
    instructor: "Dr. Aris Vance (Senior Clinical Programmer)",
    rating: 4.9,
    enrolled: "3.4k",
    description: "Master essential SAS DATA Step mechanics, procedures, macros, and clinical data manipulation guidelines for Phase I-IV trials.",
    modules: [
      {
        id: "m1",
        title: "Module 1: SAS Architecture & Data Step Basics",
        lessons: [
          {
            id: "l1-1",
            title: "SAS Environment, Libraries & Datasets",
            duration: "25 min",
            type: "lesson",
            content: `SAS programs rely on libraries to reference datasets stored on disk. A SAS dataset consists of a descriptor portion (metadata) and a data portion (rows/columns).

### SAS Library Types:
1. **WORK Library**: Temporary storage. Datasets in WORK are deleted when the SAS session terminates.
2. **Permanent Libraries**: User-defined libraries created using the \`LIBNAME\` statement.

### Example Libname Syntax:
\`\`\`sas
/* Assign permanent library for raw clinical data */
libname rawdata "/clinical_trials/protocol_001/raw";
libname sdtm "/clinical_trials/protocol_001/sdtm";

/* Read raw data and create temporary work dataset */
data work.demog;
    set rawdata.crf_demographics;
    if age >= 18;
run;
\`\`\``,
            keyPoints: [
              "LIBNAME statement assigns a library reference (libref) up to 8 characters long.",
              "Default library for single-level dataset names is WORK.",
              "PROC CONTENTS displays dataset metadata including variable names, types, lengths, and formats."
            ],
            codeExample: `libname clin "/clinical/data";\n\nproc contents data=clin.adsl;\nrun;`,
            quiz: {
              question: "What happens to a dataset created in the WORK library when the SAS session ends?",
              options: [
                "It is saved automatically to disk",
                "It is deleted automatically",
                "It is moved to the SDTM folder",
                "It causes a syntax error"
              ],
              correctIndex: 1,
              explanation: "The WORK library is temporary. All datasets inside WORK are deleted upon terminating the session."
            }
          },
          {
            id: "l1-2",
            title: "DATA Step Execution: Program Data Vector (PDV)",
            duration: "35 min",
            type: "lesson",
            content: `The DATA Step operates in two phases: **Compilation Phase** and **Execution Phase**.

During compilation, SAS creates the **Program Data Vector (PDV)**, which holds temporary variables in memory during execution.

### Key PDV Concepts:
- \`_N_\`: Internal automatic variable tracking execution loop count.
- \`_ERROR_\`: Internal variable set to 1 if a data error occurs.
- **RETAIN Statement**: Prevents SAS from resetting a variable to missing at the start of a DATA step execution loop.

\`\`\`sas
data work.cumulative_ae;
    set sdtm.ae;
    by usubjid;
    retain ae_count 0;
    if first.usubjid then ae_count = 0;
    ae_count + 1;
run;
\`\`\``,
            keyPoints: [
              "PDV is allocated during Compilation phase.",
              "Automatic variables _N_ and _ERROR_ are not written to the output dataset.",
              "BY-group processing generates FIRST.variable and LAST.variable flags."
            ],
            codeExample: `data work.ae_summary;\n  set sdtm.ae;\n  by usubjid;\n  retain total_ae 0;\n  if first.usubjid then total_ae = 0;\n  total_ae + 1;\nrun;`,
            quiz: {
              question: "Which phase creates the Program Data Vector (PDV)?",
              options: ["Execution Phase", "Compilation Phase", "Procedure Phase", "ODS Output Phase"],
              correctIndex: 1,
              explanation: "During the Compilation Phase, SAS checks syntax, attributes variables, and creates the PDV structure."
            }
          }
        ]
      },
      {
        id: "m2",
        title: "Module 2: Essential SAS Procedures & Macro Logic",
        lessons: [
          {
            id: "l2-1",
            title: "PROC MEANS, PROC FREQ & PROC SQL in Clinical Programming",
            duration: "45 min",
            type: "lesson",
            content: `Clinical statistical summary generation heavily utilizes PROC MEANS, PROC FREQ, and PROC SQL.

\`\`\`sas
/* Continuous variables summary by Treatment Arm */
proc means data=sdtm.vs nway noprint;
    where vstestcd = "SYSBP" and vsblfl = "Y";
    class trt01a;
    var vsval;
    output out=work.sysbp_summary
        n=n_subj
        mean=mean_val
        std=std_val
        median=median_val;
run;
\`\`\``,
            keyPoints: [
              "NWAY option suppresses overall summary rows, keeping only specified class combinations.",
              "NOPRINT option prevents printing to output destination when creating output datasets."
            ],
            codeExample: `proc freq data=sdtm.ae;\n  tables trt01a * aesev / chisq;\nrun;`,
            quiz: {
              question: "What does the NWAY option in PROC MEANS do?",
              options: [
                "Prints only the first 10 rows",
                "Includes only combinations with the highest n-level in CLASS output",
                "Calculates non-parametric statistics only",
                "Sorts the dataset descending"
              ],
              correctIndex: 1,
              explanation: "NWAY restricts the output dataset to rows corresponding to the highest level of interaction among CLASS variables."
            }
          }
        ]
      }
    ]
  },
  {
    id: "sdtm-deepdive",
    title: "SDTM Implementation Masterclass (CDISC Standards)",
    category: "SDTM",
    level: "Intermediate",
    duration: "18 Hours",
    instructor: "Elena Rostova (CDISC Principal Standards SME)",
    rating: 4.95,
    enrolled: "4.1k",
    description: "Complete guide to SDTM v3.3/3.4 domain mapping, Controlled Terminology, RELREC, and SUPPQUAL structures.",
    modules: [
      {
        id: "m1_sdtm",
        title: "Module 1: Special Purpose & Interventions Domains",
        lessons: [
          {
            id: "l_dm",
            title: "Demographics (DM) Domain Standard Specification",
            duration: "40 min",
            type: "lesson",
            content: `The **Demographics (DM)** domain is a required Special Purpose domain containing essential subject identifier and demographic metadata (age, sex, race, ethnicity, treatment arm).

### Key DM Rules:
- **One row per subject** per study.
- \`USUBJID\` must uniquely identify the subject across the whole trial.
- \`RFSTDTC\` represents the Reference Start Date/Time (typically first dose date).

\`\`\`sas
data sdtm.dm;
    length studyid $10 domain $2 usubjid $25 subjid $10 sex $1 race $50 armcd $8;
    set raw.demography;
    studyid = "CLIN-2026-01";
    domain  = "DM";
    usubjid = catx("-", studyid, siteid, subjid);
    
    /* Convert raw sex to CDISC CT */
    if raw_sex = "Male" then sex = "M";
    else if raw_sex = "Female" then sex = "F";
    else sex = "U";
    
    rfstdtc = put(first_dose_dt, is8601da.);
run;
\`\`\``,
            keyPoints: [
              "DM contains exactly 1 record per subject.",
              "Variables must follow CDISC Controlled Terminology (NCI C-codes).",
              "RFSTDTC and RFENDTC format must follow ISO 8601 (YYYY-MM-DDThh:mm:ss)."
            ],
            codeExample: `/* Map Demographics to SDTM DM */\ndata sdtm.dm;\n  set raw.dm;\n  usubjid = catx('-', studyid, siteid, subjid);\n  domain = 'DM';\nrun;`,
            quiz: {
              question: "How many records per subject are allowed in the SDTM DM domain?",
              options: ["One record per visit", "One record per subject per study", "Multiple records per adverse event", "Unlimited records"],
              correctIndex: 1,
              explanation: "The DM domain is a Special Purpose domain with strictly one row per subject in a trial."
            }
          }
        ]
      }
    ]
  },
  {
    id: "adam-foundations",
    title: "ADaM Programming & Derivation Engineering",
    category: "ADaM",
    level: "Advanced",
    duration: "16 Hours",
    instructor: "Markus Thorne (Lead Statistical Programmer)",
    rating: 4.92,
    enrolled: "2.8k",
    description: "Learn to build ADSL, BDS (ADLB, ADVS), and OCCDS (ADAE) analysis datasets adhering to ADaMIG v1.3.",
    modules: [
      {
        id: "m1_adam",
        title: "Module 1: ADSL & Analysis Data Model Foundations",
        lessons: [
          {
            id: "l_adsl",
            title: "Subject-Level Analysis Dataset (ADSL) Construction",
            duration: "50 min",
            type: "lesson",
            content: `ADSL is the mandatory baseline dataset for all statistical analyses in clinical trials.

### Primary ADSL Variables:
- Analysis Flags: \`SAFFL\` (Safety Population), \`ITTFL\` (Intent-to-Treat Population).
- Treatment variables: \`TRT01P\` (Planned Treatment), \`TRT01A\` (Actual Treatment).
- Dates & Timings: \`TRTSDT\` (Treatment Start Date), \`TRTEDT\` (Treatment End Date).

\`\`\`sas
data adam.adsl;
    set sdtm.dm;
    length trt01p trt01a $40 saffl $1;
    
    trt01p = arm;
    trt01a = actarm;
    
    if armcd ne "NOTTRT" and rfstdtc ne "" then saffl = "Y";
    else saffl = "N";
run;
\`\`\``,
            keyPoints: [
              "ADSL is required for every CDISC submission containing ADaM datasets.",
              "TRT01P represents Planned Treatment 01; TRT01A represents Actual Treatment 01.",
              "Contains baseline demographics and population flags for summary calculations."
            ],
            codeExample: `data adam.adsl;\n  set sdtm.dm;\n  saffl = ifc(not missing(rfstdtc), 'Y', 'N');\nrun;`,
            quiz: {
              question: "Which dataset is required as a prerequisite for all other ADaM analysis datasets?",
              options: ["ADAE", "ADLB", "ADSL", "ADVS"],
              correctIndex: 2,
              explanation: "ADSL is the core subject-level analysis dataset required by ADaM specifications."
            }
          }
        ]
      }
    ]
  },
  {
    id: "r-clinical",
    title: "Clinical Data Analysis with R & Tidyverse",
    category: "R",
    level: "Intermediate",
    duration: "14 Hours",
    instructor: "Dr. Sarah Chen (Biostatistician & R package maintainer)",
    rating: 4.88,
    enrolled: "2.1k",
    description: "Build clinical summaries, Kaplan-Meier plots, and CDISC transformations using dplyr, tidyr, and ggplot2.",
    modules: [
      {
        id: "m1_r",
        title: "Module 1: Tidy Clinical Data Wrangling",
        lessons: [
          {
            id: "l_r1",
            title: "Clinical Data Transformations with dplyr & tidyr",
            duration: "30 min",
            type: "lesson",
            content: `The R tidyverse ecosystem provides concise tools for clinical data manipulation and statistical summaries.

\`\`\`r
library(dplyr)
library(tidyr)

# Load synthetic ADSL
adsl <- read.csv("adsl.csv")

# Summarize age by Treatment Arm
age_summary <- adsl %>%
  filter(SAFFL == "Y") %>%
  group_by(TRT01A) %>%
  summarise(
    n = n(),
    mean_age = mean(AGE, na.rm = TRUE),
    sd_age = sd(AGE, na.rm = TRUE),
    median_age = median(AGE, na.rm = TRUE)
  )

print(age_summary)
\`\`\``,
            keyPoints: [
              "dplyr functions filter(), group_by(), and summarise() mirror SQL & SAS PROC MEANS logic.",
              "Use na.rm = TRUE when calculating summary statistics in R to exclude missing values."
            ],
            codeExample: `library(dplyr)\nadsl %>% group_by(TRT01A) %>% summarise(mean_age = mean(AGE, na.rm=TRUE))`,
            quiz: {
              question: "Which dplyr function is used to aggregate data by treatment groups?",
              options: ["filter()", "group_by()", "select()", "mutate()"],
              correctIndex: 1,
              explanation: "group_by() breaks down data into distinct groups (such as TRT01A) before summary operations."
            }
          }
        ]
      }
    ]
  },
  {
    id: "python-clinical",
    title: "Python for Clinical Data Engineering & Pandas",
    category: "Python",
    level: "Intermediate",
    duration: "15 Hours",
    instructor: "David Miller (Principal Data Engineer)",
    rating: 4.85,
    enrolled: "1.9k",
    description: "Use Python and Pandas to clean clinical trial data, build SDTM transformations, and automate quality checks.",
    modules: [
      {
        id: "m1_py",
        title: "Module 1: Pandas Clinical Data Pipelines",
        lessons: [
          {
            id: "l_py1",
            title: "Building Demographics (DM) Dataset with Pandas",
            duration: "35 min",
            type: "lesson",
            content: `Python Pandas provides dataframe capabilities for clinical data processing.

\`\`\`python
import pandas as pd
import numpy as np

# Load raw demographics
raw_dm = pd.read_csv("raw_dm.csv")

# Transform to SDTM DM structure
dm = pd.DataFrame()
dm["STUDYID"] = raw_dm["protocol"]
dm["DOMAIN"] = "DM"
dm["USUBJID"] = dm["STUDYID"] + "-" + raw_dm["site_id"].astype(str) + "-" + raw_dm["subject_id"].astype(str)
dm["AGE"] = raw_dm["age"]
dm["AGEU"] = "YEARS"
dm["SEX"] = raw_dm["sex"].map({"Male": "M", "Female": "F"})

# Assign Safety Flag
dm["SAFFL"] = np.where(dm["AGE"] >= 18, "Y", "N")

print(dm.head())
\`\`\``,
            keyPoints: [
              "Pandas DataFrame columns function similarly to variables in SAS datasets.",
              "np.where() handles conditional vector logic like IF-THEN-ELSE."
            ],
            codeExample: `import pandas as pd\ndf = pd.DataFrame({'AGE': [45, 62, 33]})\ndf['AGE_CAT'] = df['AGE'].apply(lambda x: '<65' if x < 65 else '>=65')`,
            quiz: {
              question: "What function in NumPy serves as a vectorized IF-THEN-ELSE in Python?",
              options: ["np.select()", "np.where()", "np.filter()", "np.if_else()"],
              correctIndex: 1,
              explanation: "np.where(condition, x_if_true, y_if_false) performs conditional vector selection."
            }
          }
        ]
      }
    ]
  }
];
