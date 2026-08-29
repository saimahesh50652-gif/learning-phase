export const TLF_ITEMS = [
  {
    id: "t-14.1.1",
    code: "Table 14.1.1",
    title: "Demographic and Baseline Characteristics",
    category: "Demographics",
    type: "Table",
    population: "Safety Population (SAFFL = 'Y')",
    parameters: ["Age (Years)", "Sex [n (%)]", "Race [n (%)]", "Baseline Weight (kg)", "Baseline BMI (kg/m²)"],
    statistics: ["n", "Mean", "SD", "Median", "Min", "Max", "Count (%)"],
    sasSnippet: `proc report data=adam.adsl nowd split='|';
  column trt01a_n var_order param_name ("Treatment Group" n_1 n_2 n_3);
  define trt01a_n / order noprint;
  define var_order / order noprint;
  define param_name / display "Characteristic";
run;`
  },
  {
    id: "t-14.2.1",
    code: "Table 14.2.1",
    title: "Summary of Treatment-Emergent Adverse Events (TEAEs)",
    category: "Adverse Events",
    type: "Table",
    population: "Safety Population",
    parameters: ["Any TEAE", "Severe TEAE", "Serious TEAE (SAE)", "TEAE Leading to Discontinuation", "TEAE Related to Study Drug"],
    statistics: ["n (Subject Count)", "% (Percentage)", "Events (Total Occurrence Count)"],
    sasSnippet: `proc freq data=adam.adae;
  where trtemfl = 'Y';
  tables aedecod * trta / nopercent norow nocol;
run;`
  },
  {
    id: "t-14.3.1",
    code: "Table 14.3.1",
    title: "Laboratory Shift Table from Baseline to Worst Post-Baseline Toxicity",
    category: "Laboratory",
    type: "Table",
    population: "Safety Population",
    parameters: ["ALT (Alanine Aminotransferase)", "AST (Aspartate Aminotransferase)", "Bilirubin", "Creatinine"],
    statistics: ["Baseline Grade (0-4) vs Maximum Post-Baseline Grade (0-4) Cross-tabulation"],
    sasSnippet: `proc freq data=adam.adlb;
  where anl01fl = 'Y' and paramcd = 'ALT';
  tables btoxgr * atoxgr / nopercent norow nocol;
run;`
  },
  {
    id: "l-16.2.1",
    code: "Listing 16.2.1",
    title: "Discontinued Subjects Data Listing",
    category: "Disposition",
    type: "Listing",
    population: "All Screened Subjects",
    parameters: ["USUBJID", "TRT01A", "Discontinuation Reason", "Primary Cause", "Last Dose Date", "Study Day"],
    statistics: ["Row-level observation listing"],
    sasSnippet: `proc print data=adam.adsl double;
  where complfl = 'N';
  var usubjid trt01a dscat dsdecod trtedt;
run;`
  },
  {
    id: "f-14.1",
    code: "Figure 14.1",
    title: "Kaplan-Meier Plot of Progression-Free Survival (PFS)",
    category: "Efficacy Figures",
    type: "Figure",
    population: "Intent-to-Treat Population (ITTFL = 'Y')",
    parameters: ["PFS Duration (Months)", "Censoring Indicator (CNSR)"],
    statistics: ["Survival Probability (95% CI)", "Median PFS", "Log-Rank P-Value", "Number at Risk Table"],
    sasSnippet: `proc sgplot data=adam.adtte;
  where paramcd = 'PFS';
  step x=aval y=survival / group=trt01p name='km';
  keylegend 'km' / location=inside position=topright;
  xaxis label='Time (Months)';
  yaxis label='Progression-Free Survival Probability';
run;`
  }
];
