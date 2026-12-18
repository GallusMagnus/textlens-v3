# Humanitarian Attention manuscript preview

The Research tab displays a frozen, preliminary view of the 4 December 2026 draft of *Attention Is All You Need*. It is based on the 12 October 2026 PubMed candidate register, not the July pilot dashboard or the live literature monitor.

## Source and calculation

- Local source: `../outputs/humanitarian-attention-dashboard/publication-grade-v2/pubmed/article-matches.csv`
- Study window: 7 October 2023 through 7 October 2026, inclusive.
- Cohort: 15 country or territory contexts with a monthly INFORM Severity Index category of Very High in at least half of measured months from October 2023 to September 2026.
- Journal groups: Core 4 (BMJ, The Lancet, JAMA, NEJM) and the 30 other prespecified journals. The groups do not overlap.
- Each CSV row is one candidate article–crisis pair. Count distinct PMIDs for unique articles. Nine Core 4 contexts have no candidate pair; none of the other 30 contexts do.
- HHI is the sum of squared context shares. Normalized entropy is negative sum of each nonzero share times its natural log, divided by the natural log of 15.

The frozen CSV has 282 pairs from 241 unique articles. Core 4 has 32 pairs from 32 articles; the other 30 have 250 pairs from 209 articles. The preview's per-context counts are in `src/components/HumanitarianManuscriptPreview.tsx` and were checked against that CSV.

## Status

All 282 pairs still await formal human screening. The manuscript also calls for a missed-match audit among records with humanitarian terms but no geography match, plus sensitivity analyses. The preview therefore uses “candidate” throughout and omits need-normalized ratios. It should be rebuilt from the screened, locked dataset before any result is presented as final.

The July 2026 pilot remains available as a collapsed archive. Its 11-crisis cohort, publication window, and single need denominator differ from the manuscript's design. The literature monitor below the preview remains a separate corpus and does not update these frozen counts.
