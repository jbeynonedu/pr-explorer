# Section 13, Rights: handoff for the next chat

Written 17 Dec 2026 at the end of the Section 12 chat. Read this first, then follow the project instructions.

## Where things stand

- Sections 1–10 and 12 are approved. Section 12 (Feminist philosophy) was approved on 17 Dec 2026 after a restructure (README items 31–33).
- Searle's Chinese room was approved on 17 Dec 2026 ("for now").
- Section 11 (Consequentialism) was removed from the tracker; see `archive/README.md`.
- John is scaling the Explorer back to a teaching tool he will trial first, then build out. Aim for **detailed but not exhaustive: a manageable amount for a student to get through.**
- Review preview artifact: https://claude.ai/artifact/69doPgZ34TYgy5yASkWhYY (rebuild with `python3 scripts/build_site.py .work/review.html`, then update the artifact with publish_files, slug `29b25279-c99c-4705-b575-34b2bba765dd`).

## This chat: Section 13, Rights (Unit 4 Topic 1), Briefed stage

1. Attach `jbeynonedu/pr-explorer` with push access, clone it, and read `tracker.csv`, `README.md` (items 26–33), `STYLE_GUIDE.md`, `briefs/_section-12-feminist-philosophy.md` and this file.
2. Copy the Unit 4 Topic 1 (Rights) dot points word for word from the syllabus PDF (pp. 21–23; check the page numbers) into `sources/syllabus/dot-points.md`. Also copy the Unit 4 assessment specifications that bear on Rights (check which IA and EA apply). Do not work from memory or from the tracker notes.
3. Ask John for his Rights unit material and any assessment task; summarise it.
4. Propose the entry list (below is a starting proposal), with each entry's type, then stop for John's approval.

## Structure: follow the Section 10 and 12 model

- One **Key terms** bubble (entries of type `term`, no tabs, about 500–900 words each, with a standard form only where it genuinely helps), then a small number of **theory/thinker bubbles** (type `theory` or `argument`, with tabs).
- Bubble order is tracker order, starting at the top and running clockwise; on a phone the bubbles drop into rows in the same order. So put entries in the tracker in the order students should read them.
- John asked to combine paired terms. Starting proposal for Key terms (5 entries, replacing 9 tracker rows):
  1. **Moral and legal rights** (merge `moral-right`, `legal-right`): what a right is; the two kinds; how they can come apart.
  2. **Positive and negative rights** (merge `positive-right`, `negative-right`).
  3. **Duty and obligation** (rename `obligation`; "duty" is also a syllabus term and is not yet in the tracker).
  4. **Authority and civil disobedience** (merge `authority`, `civil-disobedience`): legitimate authority, the obligation to obey, when disobedience may be justified.
  5. **Human nature** (shared with Unit 4 Topic 2).
  - `property` folds into the Locke bubble (with the labour theory), unless John wants it kept separate.
- Starting proposal for theory bubbles (5):
  1. **Natural rights and human rights** (`natural-rights`), with **non-human rights** as a section within it rather than its own bubble.
  2. **Social contract theory: Hobbes**.
  3. **Social contract theory: Locke**, absorbing `labour-theory-of-property` and the property term.
  4. **Mill's harm principle**.
  5. **Rawls's veil of ignorance**.
- John's own words: "Consider combining moral and legal [rights] into one bubble and positive and negative [rights] into one bubble. Potentially the same thing with authority, civil disobedience, and property. And obligation." Put the proposal to him and let him decide the groupings, especially for authority, civil disobedience, property and obligation.
- When merging rows, delete the old rows, add the merged row (new id), and fix any links to the old ids across `content/`. Section 12's `liberal-feminism` and the archived `public-private` link to `social-contract-hobbes`, `social-contract-locke` and `veil-of-ignorance`; keep those ids.

## Sources

- Public domain (died before 1955): Hobbes, *Leviathan*; Locke, *Second Treatise of Government*; Mill, *On Liberty*. Use Standard Ebooks (clone with git; `git clone https://github.com/standardebooks/<repo>`) or another text you actually fetch. Gutenberg blocks WebFetch, and it was down at times; the Chrome extension can read pages WebFetch cannot.
- In copyright: Rawls, *A Theory of Justice*. Ask John for a PDF; quote only from it.
- Dates already sourced: Hobbes, Locke, Rawls (`sources/feminist-philosophy/thinker-dates.md`); J. S. Mill (`sources/moral-philosophy/thinker-dates.md`). Each needs two sources; living authors take no dates.
- `archive/feminist-philosophy/social-contract-critique.md` and `public-private.md` hold checked material on Pateman and on Okin's critique of Rawls, which may be useful for objections.

## Lessons from Section 12 (apply from the start)

- No quotation, date, page or attribution from memory. Check every page number against the page itself (Section 12 found two wrong pages and one quotation that matched only an anthology reprint, not the book).
- Name the source of every view attributed to critics or defenders; unsourced "critics argue" lines were the most common checker finding.
- Even-handedness: give each side's strongest appeal in its own words; avoid putting one side's wording in the Explorer's voice.
- Australian spelling; syllabus terminology and notation exactly; `[...]` for omissions.
- Checked stage: independent subagents get only the source pack, draft, style guide and dot points; every validity claim verified by code; then a re-check of the fixes. Only John approves.
- Commit after each stage; update the tracker; end the chat by stating where the next one picks up.
