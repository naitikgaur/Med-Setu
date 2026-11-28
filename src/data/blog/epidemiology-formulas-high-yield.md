---
slug: epidemiology-formulas-high-yield
title: Epidemiology Formulas for FMGE: Sensitivity, Specificity and the 2×2 Table
metaTitle: Epidemiology Formulas for FMGE: The 2x2 Table
metaDescription: Epidemiology formulas fmge candidates must own: sensitivity, specificity, predictive values, likelihood ratios, relative risk and odds ratio from one 2x2 table.
category: subject-guides
tags: epidemiology formulas, community medicine fmge, sensitivity specificity, biostatistics, 2x2 table
keyword: epidemiology formulas fmge
excerpt: Every epidemiology formula in the syllabus is a fraction read off one 2×2 table. Learn to build the table from a stem and the formulas stop being memory work.
datePublished: 2026-11-28
dateModified: 2026-11-28
---
**Epidemiology formulas fmge** questions are the most mechanical marks in the entire paper: the stem hands you four numbers, and the answer is one division. Candidates lose these marks not on arithmetic but on orientation — they divide the wrong pair because they memorised formulas as strings instead of reading them off a table. Build the table every time, in the same orientation, and each formula becomes a sentence you can say: of all the truly diseased, how many did the test catch?

## Epidemiology formulas for FMGE: the one table

Draw the disease status across the top and the test result down the side:

| | Disease present | Disease absent |
|---|---|---|
| Test positive | a (true positive) | b (false positive) |
| Test negative | c (false negative) | d (true negative) |

Now the four test properties, read as rows and columns:

- **Sensitivity = a / (a + c)** — of the diseased column, the fraction the test caught. A sensitive test rules OUT when negative (SnNOUT): few false negatives.
- **Specificity = d / (b + d)** — of the healthy column, the fraction the test correctly cleared. A specific test rules IN when positive (SpPIN): few false positives.
- **Positive predictive value = a / (a + b)** — of the positive row, the fraction truly diseased. This is the patient's question: "my test is positive — how likely am I ill?"
- **Negative predictive value = d / (c + d)** — of the negative row, the fraction truly healthy.

The crucial conceptual divide: sensitivity and specificity are properties of the test, read down the columns; predictive values are properties of the test *in a population*, read across the rows — and they move with prevalence. **Raise the prevalence and PPV rises while NPV falls**, with sensitivity and specificity unchanged. That single sentence answers the most common conceptual question in this area.

## Likelihood ratios and the derived quantities

**LR+ = sensitivity / (1 − specificity)** and **LR− = (1 − sensitivity) / specificity**. Likelihood ratios convert pre-test odds to post-test odds — the quantitative version of rule-in and rule-out. Also derived from the same cells: **accuracy = (a + d) / total**, and the false positive rate = 1 − specificity, false negative rate = 1 − sensitivity. Youden's index (sensitivity + specificity − 1) appears in screening discussions as the summary of a test's overall discrimination.

## The study-design fractions: RR, OR and friends

A second table — exposure across the top, outcome down the side — generates the association measures, and the question usually hides which study design produced it:

- **Relative risk (incidence in exposed ÷ incidence in unexposed):** the cohort-study measure. RR of 1 means no association; above 1, harm; below 1, protection.
- **Odds ratio:** the case-control measure, because a case-control study cannot measure incidence. When the disease is rare, the OR approximates the RR — the "rare disease assumption" is itself a tested line.
- **Attributable risk** = incidence in exposed − incidence in unexposed: the excess disease the exposure actually accounts for, and the basis of the population attributable fraction.
- **Number needed to treat (NNT) = 1 / absolute risk reduction** — the trial measure that converts a percentage into patients.

## Rates, ratios and the standardisation idea

The remaining named quantities: **incidence** is new cases over a period among those at risk; **prevalence** is all existing cases at a point — prevalence ≈ incidence × average duration, which is why a treatment that prolongs life without curing raises prevalence. **Case fatality rate** is deaths among diagnosed cases (a severity measure, not a population mortality rate — the distinction is a classic swap). **Standardisation** removes age-structure differences when comparing populations: direct standardisation applies the study rates to a standard population; indirect gives the standardised mortality ratio (SMR), observed ÷ expected deaths, with 100 as the reference point.

## A worked discipline for the exam hall

Take any numbers stem through the same motions: sketch the 2×2, place the four numbers by asking "diseased or not, positive or not" for each, then read the asked fraction off by its sentence. Thirty seconds of drawing replaces five memorised formulas and survives panic. Check the question's wording once more at the end — "proportion of diseased detected" (sensitivity) and "proportion of positives who are diseased" (PPV) sound alike and are the paper's favourite trap pair.

## The ROC curve: where formulas meet judgement

One graph summarises the whole test-evaluation story and appears whenever the paper wants a conceptual item: the **receiver operating characteristic (ROC) curve**. Every possible cut-off of a test generates one (sensitivity, 1 − specificity) pair; plotting them traces a curve from the bottom-left to the top-right corner. A useless test hugs the diagonal — it classifies no better than chance. A good test bows toward the top-left corner, where sensitivity and specificity are both high. The **area under the curve** is the single-number summary of discrimination: 0.5 is chance, 1.0 is perfection. Choosing a working cut-off from the curve is the graphical version of the trade-off — move along the curve toward sensitivity for a rule-out job, toward specificity for a rule-in job.

Companion rates that share stems with the formulas: the **attack rate** is incidence during an outbreak; the **secondary attack rate** counts cases among contacts of a primary case and measures communicability; and **survival rates** in follow-up studies are read off life tables rather than the 2×2 — knowing which numbers do *not* come from your table is part of the discipline.

Build the table habit from the [Community Medicine notes](/notes/community-medicine/), drill the fractions on the [Community Medicine flashcards](/flashcards/community-medicine/), and pair this with the screening framework in the same subject.

**Practise on MedSetu:** solve the biostatistics sets in the [question bank](/qbank/) with a drawn table for every question — no mental arithmetic allowed until the habit is automatic.
<!--faqs-->
Q: What is the difference between sensitivity and positive predictive value?
A: Sensitivity is the proportion of truly diseased people the test detects — a property of the test. PPV is the proportion of positive results that are truly diseased — it depends on the test and on the prevalence of disease in the population tested.
Q: How does prevalence affect predictive values?
A: As prevalence rises, positive predictive value rises and negative predictive value falls, while sensitivity and specificity stay the same. This is why screening low-prevalence populations generates many false positives.
Q: When does the odds ratio approximate the relative risk?
A: When the disease is rare in the population. The odds ratio is the measure available from case-control studies, and under the rare-disease assumption it closely estimates the relative risk a cohort study would give.
Q: How is the number needed to treat calculated?
A: NNT = 1 divided by the absolute risk reduction. If a treatment cuts an event rate from 10% to 6%, the absolute reduction is 0.04 and the NNT is 25 — twenty-five patients treated for one to benefit.
