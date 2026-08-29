import React from "react";
import { SiR } from "react-icons/si";
import { FaCode, FaTerminal } from "react-icons/fa";

function RAcademyPage({ onOpenCodeLab }) {
  const rSnippets = [
    {
      title: "Clinical Data Summaries with dplyr & tidyr",
      code: `library(dplyr)
library(tidyr)

adsl <- read.csv("adsl.csv")

# Generate continuous baseline age summary table
age_summary <- adsl %>%
  filter(SAFFL == "Y") %>%
  group_by(TRT01A) %>%
  summarise(
    n = n(),
    mean_age = mean(AGE, na.rm = TRUE),
    sd_age = sd(AGE, na.rm = TRUE),
    median_age = median(AGE, na.rm = TRUE)
  )

print(age_summary)`
    },
    {
      title: "Kaplan-Meier Survival Analysis with survival & survminer",
      code: `library(survival)
library(survminer)

adtte <- read.csv("adtte.csv")

# Fit Kaplan-Meier survival model for PFS
km_fit <- survfit(Surv(AVAL, 1 - CNSR) ~ TRT01P, data = adtte)

# Plot publication-ready KM curve
ggsurvplot(
  km_fit,
  data = adtte,
  risk.table = TRUE,
  pval = TRUE,
  palette = c("#06b6d4", "#8b5cf6"),
  title = "Kaplan-Meier Plot of Progression-Free Survival"
)`
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 text-2xl">
            <SiR />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">R Clinical Academy</h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              dplyr, tidyr, ggplot2, clinical summary tables &amp; Kaplan-Meier survival curves.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenCodeLab}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center gap-2"
        >
          <FaTerminal /> Open R Code Lab
        </button>
      </div>

      <div className="space-y-6">
        {rSnippets.map((s, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-6 space-y-4">
            <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
              <FaCode className="text-cyan-400" /> {s.title}
            </h3>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
              <pre>{s.code}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RAcademyPage;
