# Section 14, Political philosophy: handoff for the next chat

Written 17 Dec 2026 at the end of the Section 13 (Rights) chat. Read this first, then follow the project instructions.

## Where things stand

- Sections 1–10 and 12 are approved. Section 13 (Rights) is at `checked` and waiting for John's review in the preview, which he will do in the Section 13 chat. Do not change `content/rights/` in this chat unless a Section 14 link requires it (and say so).
- John is scaling the Explorer back to a teaching tool he will trial first. Aim for **detailed but not exhaustive: a manageable amount for a student to get through.**
- Review preview artifact: https://claude.ai/artifact/69doPgZ34TYgy5yASkWhYY (rebuild with `python3 scripts/build_site.py .work/review.html`, then update the artifact with publish_files, slug `29b25279-c99c-4705-b575-34b2bba765dd`; list_files first, base_version from get_artifact). Only `checked`, approved and live entries appear in it.

## John's instruction for this chat (17 Dec 2026)

John is offline until tomorrow morning and wants this chat to **use the time to brief, source and begin drafting** Section 14. This is a deliberate exception to "John approves scope before sourcing":
- Do the Briefed stage fully and write the proposed scope into `briefs/_section-14-political-philosophy.md`, marked **provisional (not yet approved by John)**.
- Then source and draft against that provisional scope, in tracker order. Record every scope decision you take so John can confirm or reverse it.
- Ask questions in plain text at the end of the chat for John to answer tomorrow; do not stop and wait. If a decision cannot be undone or would waste a lot of work if wrong, do the preparatory work and leave that decision for John.
- Do not run the Checked stage unless drafting is finished; never mark anything approved.

## Steps

1. Attach `jbeynonedu/pr-explorer` with push access, clone it, and read `tracker.csv`, `README.md` (items 30–37), `STYLE_GUIDE.md`, `briefs/_section-13-rights.md` (the model to follow) and this file.
2. **Syllabus.** Copy the Unit 4 Topic 2 dot points word for word from the syllabus PDF (Project file `snr_philosophy_reason_25_syll.pdf`; Topic 2 starts on p. 23) into `sources/syllabus/dot-points.md`, plus the **external assessment** specification (p. 38; the exam relates to Topic 2: two political philosophies and "the relationship between the philosophical assumptions of each theory and its conception of the ideal society"). Check the exact wording and pages; do not work from memory or from this file.
3. **John's unit material.** Look in the Project for any Topic 2 / political philosophy material (`project_info`). If there is none, say so and proceed from the syllabus.
4. **Entry list.** Propose it from the dot points, then proceed (see John's instruction above).

## Structure: follow the Section 10, 12 and 13 model

- One **Key terms** bubble (type `term`, no tabs, short, a standard form only where it helps), then a few **theory bubbles** (type `theory` or `argument`, with tabs: Key ideas · The argument / Core idea · Objections and replies · Evaluating it · Questions to explore).
- Bubble order is tracker order, clockwise from the top. Put entries in the order students should read them.
- Current tracker rows (9 terms, 3 theories): `fairness`, `formal-equality`, `substantive-equality`, `equity`, `justice`, `positive-freedom`, `negative-freedom`, `distributive-justice`, `democracy`; `libertarianism` ("e.g. Locke, Nozick"), `social-liberalism` ("e.g. Rawls, Green"), `socialism` ("e.g. Marx, Owen"), each noted "Split into sub-entries". Check all of these against the dot points; the tracker is not authoritative.
- John likes combining paired terms. Suggested starting point (check against the syllabus): **Formal and substantive equality, with equity**; **Positive and negative freedom**; **Justice and fairness, with distributive justice**; **Democracy**. Theory bubbles: one per political philosophy the syllabus names, rather than splitting each into sub-entries, unless the dot points require named thinkers separately.
- **Shared terms already written in Section 13** (do not duplicate; link to them): `human-nature`, `duty-obligation`, `authority-civil-disobedience`, `moral-legal-rights`, `positive-negative-rights`. Section 14's own `rights` row was removed for this reason. Section 13 entries already forward-link to `libertarianism`, `social-liberalism`, `positive-freedom` and `negative-freedom`: keep those ids, or fix the links in `content/rights/` if you merge them (say so in the summary).
- Related approved entries: `veil-of-ignorance` (Rawls: build on it, don't restate it), `social-contract-locke` (property, labour theory), `harm-principle` (Mill), `utilitarianism`, `liberal-feminism`, Section 12 on Pateman/Okin.
- **Assessment note:** Topic 2 is assessed by the external exam, not an internal task, so there is no authentication constraint like Section 13's. Worked applications are allowed. Every contested question is still presented even-handedly with no verdict, and party-political examples are avoided or balanced.

## Sources

- Public-domain texts by script, as in Section 13 (Standard Ebooks / GITenberg clones; see `sources/rights/README.md` and the extraction notes at the top of each pack for method and locator conventions). Likely: Marx and Engels, *The Communist Manifesto* (Samuel Moore translation, 1888); Mill, *On Liberty* and *Considerations on Representative Government*; T. H. Green; Owen; Locke (pack exists: `sources/rights/locke-second-treatise.md`).
- In copyright (short quotations only; ask John for PDFs and list them in the end-of-chat questions): Nozick, *Anarchy, State, and Utopia* (1974); Berlin, "Two Concepts of Liberty" (1958); Rawls is available (John's PDF, uploaded in the Section 13 chat; ask him to add it to the Project if this chat cannot see it: book page = PDF page − 23).
- SEP entries for structure (fetch in the built-in browser and copy EXACT extracts with JavaScript, then verify by script, as in `sources/rights/in-copyright-and-reference.md`).
- Thinker dates: reuse `sources/*/thinker-dates.md`; two sources for anyone new.

## Lessons from Section 13 checking (avoid these at drafting)

- Every standard form must be valid exactly as worded: write hidden premises into the sf block, use "the" not "a" where uniqueness matters, and make the conclusion match the premises' predicates. Test each by truth table or small model before calling it valid.
- No claim about what a whole document leaves out unless the pack holds the whole document.
- No first names, dates or editions that are not in a pack; SEP authors' summaries are attributed "as summarised by X", and their own typos are never silently corrected inside quotation marks.
- No unsourced "critics argue"; name the critic and the source, or frame the point as a question.
- Quote thinkers in context (e.g. Hobbes's "protestation" was about dissent at the founding of the commonwealth).

## End of chat

Update `tracker.csv` statuses, add a README item, commit and push after each stage, and finish with: what was drafted, the provisional scope decisions for John to confirm, the questions for John, and where the next chat picks up.

## Status at the end of the 17 Dec 2026 chat
Briefed (provisional), Sourced and Drafted: see README item 38 and `briefs/_section-14-political-philosophy.md` (decisions 1–14, lengths, flags for Checked). All 8 rows `drafted`. The next chat starts from John's answers to the end-of-chat questions, applies any scope changes, then runs Checked. The SEP and Owen/Green/Rothbard page texts were saved outside the repo in this chat's workspace; the next chat must re-fetch them (built-in browser, as described in `sources/political-philosophy/README.md` and the pack headers) if a checker needs more than the extracts.
