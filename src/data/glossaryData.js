export const GLOSSARY_TERMS = [
  {
    term: "CDISC",
    fullname: "Clinical Data Interchange Standards Consortium",
    category: "Standards",
    definition: "A global non-profit organization that establishes data standards to support the acquisition, exchange, submission, and archiving of clinical research data.",
    example: "FDA and PMDA require clinical trial submission datasets to adhere to CDISC SDTM and ADaM standards."
  },
  {
    term: "CDASH",
    fullname: "Clinical Data Acquisition Standards Harmonies",
    category: "Standards",
    definition: "CDISC standard defining basic form structure and question standards for Case Report Forms (CRFs).",
    example: "Designing CRFs with CDASH standards simplifies subsequent transformation into SDTM domains."
  },
  {
    term: "SDTM",
    fullname: "Study Data Tabulation Model",
    category: "SDTM",
    definition: "CDISC standard structure for organizing raw clinical trial tabulation data submitted to regulatory agencies.",
    example: "SDTM DM contains demographic records; SDTM AE contains adverse event records."
  },
  {
    term: "SDTMIG",
    fullname: "Study Data Tabulation Model Implementation Guide",
    category: "SDTM",
    definition: "Detailed guide published by CDISC specifying domain rules, variable attributes, and implementation guidance for SDTM.",
    example: "SDTMIG v3.3 introduces updated rules for Subject Elements and Tumor Domains."
  },
  {
    term: "ADaM",
    fullname: "Analysis Data Model",
    category: "ADaM",
    definition: "CDISC standard for statistical analysis datasets designed to ensure clear traceability between tabulation data (SDTM) and summary statistical tables (TLFs).",
    example: "Statistical analysis tables are generated directly from ADaM datasets like ADSL, ADAE, and ADLB."
  },
  {
    term: "TLF",
    fullname: "Tables, Listings, and Figures",
    category: "Outputs",
    definition: "The primary summary statistical outputs (tables, listings, graphs) included in Clinical Study Reports (CSR) for regulatory submission.",
    example: "Table 14.1.1 presents baseline demographic summary statistics across treatment arms."
  },
  {
    term: "CRF",
    fullname: "Case Report Form",
    category: "Clinical Trials",
    definition: "A printed or electronic questionnaire document designed to record all protocol-required information for each study subject.",
    example: "Clinical research coordinators record vital signs and adverse events into electronic CRFs (eCRF)."
  },
  {
    term: "USUBJID",
    fullname: "Unique Subject Identifier",
    category: "SDTM/ADaM",
    definition: "Global identifier string uniquely identifying a single subject across all studies in a submission.",
    example: "USUBJID = 'CLIN-2026-01-101-004'."
  },
  {
    term: "TEAE",
    fullname: "Treatment-Emergent Adverse Event",
    category: "Safety",
    definition: "An adverse event that begins or worsens after the initial administration of study treatment.",
    example: "ADAE derives TRTEMFL = 'Y' for adverse events starting on or after first dose date."
  },
  {
    term: "Pinnacle 21",
    fullname: "Pinnacle 21 Community / Enterprise",
    category: "Validation",
    definition: "Industry-standard software tool used to validate CDISC SDTM, ADaM, and Define-XML datasets against FDA/EMA business rules.",
    example: "Running Pinnacle 21 checks for missing required variables, character length violations, and invalid Controlled Terminology."
  }
];

export const ACRONYMS = [
  { acronym: "ADaM", term: "Analysis Data Model" },
  { acronym: "ADAE", term: "Adverse Events Analysis Dataset" },
  { acronym: "ADLB", term: "Laboratory Analysis Dataset" },
  { acronym: "ADSL", term: "Subject-Level Analysis Dataset" },
  { acronym: "ADVS", term: "Vital Signs Analysis Dataset" },
  { acronym: "BDS", term: "Basic Data Structure (ADaM)" },
  { acronym: "CDASH", term: "Clinical Data Acquisition Standards Harmonies" },
  { acronym: "CDISC", term: "Clinical Data Interchange Standards Consortium" },
  { acronym: "CSR", term: "Clinical Study Report" },
  { acronym: "DM", term: "Demographics Domain" },
  { acronym: "EDC", term: "Electronic Data Capture" },
  { acronym: "ISO", term: "International Organization for Standardization" },
  { acronym: "NCI", term: "National Cancer Institute (Controlled Terminology)" },
  { acronym: "OCCDS", term: "Occurrence Data Structure (ADaM)" },
  { acronym: "PDV", term: "Program Data Vector (SAS)" },
  { acronym: "SDTM", term: "Study Data Tabulation Model" },
  { acronym: "TLF", term: "Tables, Listings, and Figures" },
  { acronym: "USUBJID", term: "Unique Subject Identifier" }
];
