export const ADAM_DATASETS = [
  {
    code: "ADSL",
    name: "Subject-Level Analysis Dataset",
    type: "Subject Level",
    purpose: "Contains one record per subject with demographics, trial participation dates, population flags, baseline measurements, and treatment variables.",
    keyVariables: ["STUDYID", "USUBJID", "SUBJID", "TRT01P", "TRT01A", "SAFFL", "ITTFL", "EFFFL", "COMPLFL", "TRTSDT", "TRTEDT", "AGE", "SEX", "RACE"],
    derivationSteps: [
      "Merge SDTM.DM with SDTM.EX to derive treatment start (TRTSDT) and end (TRTEDT) dates.",
      "Derive Planned Treatment (TRT01P) from DM.ARM and Actual Treatment (TRT01A) from DM.ACTARM.",
      "Populate Safety Flag (SAFFL = 'Y') if subject received at least 1 dose of study drug.",
      "Populate Intent-to-Treat Flag (ITTFL = 'Y') if subject was randomized."
    ]
  },
  {
    code: "ADAE",
    name: "Adverse Events Analysis Dataset",
    type: "OCCDS (Occurrence Data Structure)",
    purpose: "Analysis dataset for adverse events occurrence summaries, treatment-emergent adverse event (TEAE) determinations, and severity classifications.",
    keyVariables: ["STUDYID", "USUBJID", "TRTA", "TRTP", "AEDECOD", "AEBODSYS", "ASTDT", "AENDT", "TRTEMFL", "CQ01NAM", "AESEV", "AESER"],
    derivationSteps: [
      "Merge SDTM.AE with ADAM.ADSL to inherit treatment arms (TRTA/TRTP) and treatment start date (TRTSDT).",
      "Convert ISO character dates (AESTDTC/AEENDTC) into numeric SAS dates (ASTDT/AENDT).",
      "Derive Treatment-Emergent Flag (TRTEMFL = 'Y') if ASTDT >= TRTSDT and ASTDT <= TRTEDT + 30 days.",
      "Create customized query flags (CQ01NAM) for events of special interest."
    ]
  },
  {
    code: "ADLB",
    name: "Laboratory Analysis Dataset",
    type: "BDS (Basic Data Structure)",
    purpose: "Contains lab measurement values, change from baseline, percent change, toxicity grades, and analysis flags for statistical tables and listings.",
    keyVariables: ["STUDYID", "USUBJID", "PARAM", "PARAMCD", "AVAL", "AVALC", "BASE", "CHG", "PCHG", "ABLFL", "ANL01FL", "AVISIT", "AVISITN", "ATOXGR"],
    derivationSteps: [
      "Merge SDTM.LB with ADAM.ADSL to append population flags and treatment variables.",
      "Standardize lab test codes into PARAMCD and full descriptions into PARAM.",
      "Identify Baseline record (ABLFL = 'Y') as the latest non-missing result prior to first dose (TRTSDT).",
      "Derive Analysis Value (AVAL = LBSTRESN) and Baseline Value (BASE = AVAL where ABLFL='Y').",
      "Compute Change from Baseline (CHG = AVAL - BASE) and Percent Change (PCHG = (CHG / BASE) * 100)."
    ]
  },
  {
    code: "ADVS",
    name: "Vital Signs Analysis Dataset",
    type: "BDS (Basic Data Structure)",
    purpose: "Analysis dataset for vital signs measurements (SYSBP, DIABP, PULSE, TEMP, WEIGHT), changes from baseline, and visit windowing.",
    keyVariables: ["STUDYID", "USUBJID", "PARAM", "PARAMCD", "AVAL", "BASE", "CHG", "PCHG", "ABLFL", "ANL01FL", "AVISIT", "AVISITN"],
    derivationSteps: [
      "Filter SDTM.VS for valid post-baseline and baseline measurements.",
      "Assign numeric visit numbers (AVISITN) based on visit windows (+/- 3 days around target study day).",
      "Derive baseline (ABLFL = 'Y') and compute CHG = AVAL - BASE.",
      "Flag primary analysis records (ANL01FL = 'Y')."
    ]
  },
  {
    code: "ADTTE",
    name: "Time-to-Event Analysis Dataset",
    type: "BDS (Basic Data Structure)",
    purpose: "Supports survival analysis, time to disease progression (PFS), overall survival (OS), and duration of response endpoints.",
    keyVariables: ["STUDYID", "USUBJID", "PARAM", "PARAMCD", "AVAL", "CNSR", "EVNTDESC", "STARTDT", "ADT"],
    derivationSteps: [
      "Define start date (STARTDT = TRTSDT) and event/censoring date (ADT).",
      "Assign AVAL = ADT - STARTDT + 1 (time in days).",
      "Assign CNSR = 0 for subjects experiencing the event and CNSR = 1 for censored subjects.",
      "Populate EVNTDESC detailing event status or censoring reason."
    ]
  }
];
