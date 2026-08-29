export const PROJECTS = [
  {
    id: "p1",
    title: "Project 1: SDTM Demographics (DM) Domain Construction",
    category: "SDTM",
    difficulty: "Beginner",
    duration: "4 Hours",
    description: "Map raw Case Report Form (CRF) demography data into an FDA-compliant SDTM DM dataset with ISO 8601 timestamps and NCI Controlled Terminology.",
    objective: "Transform raw CRF demog variables into SDTM DM standards including USUBJID, RFSTDTC, AGE, AGEU, SEX, RACE, and ARMCD.",
    inputData: "raw.crf_demographics (columns: study, site, subjid, dob, raw_sex, raw_race, rand_arm, first_dose_date)",
    solutionSnippet: `data sdtm.dm;
    set raw.crf_demographics;
    length studyid $12 domain $2 usubjid $30 sex $1 race $50 armcd $8;
    
    studyid = "CLIN-2026-01";
    domain = "DM";
    usubjid = catx("-", studyid, site, subjid);
    
    if raw_sex = "Male" then sex = "M";
    else if raw_sex = "Female" then sex = "F";
    else sex = "U";
    
    rfstdtc = put(first_dose_date, is8601da.);
run;`
  },
  {
    id: "p2",
    title: "Project 2: SDTM Adverse Events (AE) Mapping & MedDRA Integration",
    category: "SDTM",
    difficulty: "Intermediate",
    duration: "5 Hours",
    description: "Process raw AE logs, assign sequence numbers (AESEQ), standard MedDRA dictionary terms (AEDECOD, AEBODSYS), and format ISO start/end dates.",
    objective: "Generate standard SDTM AE domain with proper MedDRA coding linkages and severity qualifiers.",
    inputData: "raw.ae_log (verbatim, meddra_code, body_system, onset_date, resolve_date, severity)",
    solutionSnippet: `proc sort data=raw.ae_log out=ae_sorted;
    by subjid onset_date;
run;

data sdtm.ae;
    set ae_sorted;
    by subjid;
    retain aeseq 0;
    if first.subjid then aeseq = 0;
    aeseq + 1;
    domain = "AE";
run;`
  },
  {
    id: "p3",
    title: "Project 3: ADSL Subject-Level Analysis Dataset Engineering",
    category: "ADaM",
    difficulty: "Intermediate",
    duration: "6 Hours",
    description: "Derive baseline treatment flags (TRT01P, TRT01A), population flags (SAFFL, ITTFL), and treatment duration in days from SDTM DM, EX, and DS.",
    objective: "Create ADSL dataset containing core population flags and demographics for downstream statistical modeling.",
    inputData: "SDTM.DM, SDTM.EX, SDTM.DS",
    solutionSnippet: `data adam.adsl;
    merge sdtm.dm(in=a) ex_summary(in=b);
    by usubjid;
    if a;
    
    trt01p = arm;
    trt01a = actarm;
    if missing(trt01a) then trt01a = "Not Dosed";
    
    if first_dose_dt ne . then saffl = "Y";
    else saffl = "N";
run;`
  },
  {
    id: "p4",
    title: "Project 4: ADAE Analysis Dataset & TEAE Flag Derivation",
    category: "ADaM",
    difficulty: "Advanced",
    duration: "6 Hours",
    description: "Build ADAE dataset adhering to OCCDS specifications. Compute treatment-emergent adverse event flags (TRTEMFL) and link to ADSL treatment arms.",
    objective: "Generate ADAE dataset with ASTDT, AENDT, TRTEMFL, and Customized Query Flags.",
    inputData: "SDTM.AE, ADAM.ADSL",
    solutionSnippet: `data adam.adae;
    merge sdtm.ae(in=a) adam.adsl(in=b keep=usubjid trt01a trtsdt trtedt saffl);
    by usubjid;
    if a and saffl = "Y";
    
    astdt = input(aestdtc, yymmdd10.);
    if astdt >= trtsdt and astdt <= trtedt + 30 then trtemfl = "Y";
    else trtemfl = "N";
run;`
  },
  {
    id: "p5",
    title: "Project 5: ADLB Laboratory BDS Dataset & Toxicity Grading",
    category: "ADaM",
    difficulty: "Advanced",
    duration: "7 Hours",
    description: "Develop ADLB basic data structure. Identify baseline records (ABLFL = 'Y'), calculate CHG and PCHG, and assign CTCAE toxicity grades.",
    objective: "Produce ADLB BDS dataset supporting shift table generation and CTCAE lab safety evaluation.",
    inputData: "SDTM.LB, ADAM.ADSL",
    solutionSnippet: `data adam.adlb;
    set lb_merged;
    by usubjid paramcd;
    if ablfl = 'Y' then base = aval;
    retain base;
    if not missing(aval) and not missing(base) then chg = aval - base;
run;`
  },
  {
    id: "p6",
    title: "Project 6: Demographics & Baseline Summary Table 14.1.1",
    category: "TLF",
    difficulty: "Intermediate",
    duration: "5 Hours",
    description: "Program PROC REPORT script to generate a summary table displaying N, Mean, SD, Median, Min, and Max for continuous variables and Count (%) for categorical variables.",
    objective: "Output production RTF/PDF demographic summary table matching protocol TLF specifications.",
    inputData: "ADAM.ADSL",
    solutionSnippet: `proc report data=final_summary nowd headskip split='|';
    column var_order label ("Placebo (N=50)" pbo) ("Drug 100mg (N=50)" d100) ("All (N=100)" total);
    define var_order / order noprint;
    define label / display "Characteristic" style=[cellwidth=3.5in];
run;`
  }
];

export const FLAGSHIP_PROJECT = {
  title: "Flagship Clinical Trial Project Simulator: Protocol to Final CSR TLFs",
  description: "Experience the complete end-to-end clinical trial programming pipeline for Study CLIN-2026-ONC (Oncology Phase II Trial).",
  stages: [
    { step: 1, name: "Protocol & CRF Analysis", detail: "Review clinical protocol endpoints, treatment arms, visit schedules, and CRF specs." },
    { step: 2, name: "Raw Data Extraction & Validation", detail: "Inspect raw EDC extracts for formatting issues, missing values, and duplicate records." },
    { step: 3, name: "SDTM Domain Programming", detail: "Program DM, AE, LB, VS, and EX domains adhering to SDTMIG v3.3." },
    { step: 4, name: "ADaM Analysis Dataset Derivations", detail: "Derive ADSL, ADAE, ADLB, and ADTTE analysis datasets adhering to ADaMIG v1.3." },
    { step: 5, name: "TLF Production & Quality Control", detail: "Produce Table 14.1.1 Demographics, Table 14.2.1 AE Summary, and Figure 14.1 Kaplan-Meier PFS Plot with 100% independent double programming QC." }
  ]
};
