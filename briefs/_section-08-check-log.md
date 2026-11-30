# Section 8 check log — philosophy of science, 12 entries (30 Nov 2026)

Checked with `briefs/_checker-prompt.md`: one checker per entry in parallel, then one re-checker over all twelve (against `git diff cfbadd7`). Checkers had no Projects tool or browser; they verified against the packs, the raw texts and page images in `/tmp/s8/`, Bland and Hume. Before checking, two missing pack sources were added: SEP "Rationalism vs. Empiricism" (snippets) and Bland pp. 10–11.

## Round 1 (main fixes)
- **realism:** sourced the unobservable examples (SEP §1.1) and van Fraassen, *The Scientific Image* (1980), via SEP "Constructive Empiricism". Added the miracle argument's explanatory step and a reply (van Fraassen's selectionism), the pessimistic induction in its strong form, and a reply (Psillos, SEP). Corrected the instrumentalism wording. Locators fixed.
- **cause:** lead is now a neutral working definition, with the dispute flagged. Hume's two definitions are both given; "two ideas" is reported as a reading, not as Hume's own claim. Semmelweis details corrected to Hempel (Hungarian-born, Vienna General Hospital, the priest's route); the unsourced controlled-trial line was cut. The cause / necessary-condition point is now about kinds.
- **empiricism:** definition tightened to the SEP wording ("ultimate source"). The analytic/*a priori* pairing is marked as part of the dispute. Hume's terms now match `problem-of-induction`. Example replaced with Bland's speed of sound. Popper is no longer presented as coining the principle.
- **fallibility:** IEP wording restored ("well justified"), and the majority-fallibilist claim sourced (IEP snippet added to the pack). The Popper quotation is now discussed. The self-correction point is attributed to Popper, with Kuhn noted. Semmelweis wording aligned with Hempel.
- **hypothesis:** Hempel's "some support" and Popper's corroboration are now separated. "Popper held the same view". C&R locator corrected; unsourced usage line cut.
- **falsification:** single-proposition layout fixed. Black-swan modus tollens set out in standard form. Semmelweis named, dated and linked. Duhem edition (2nd French ed. 1914, as cited) given. Quine quoted rather than overstated. The ad hoc definition is credited to Hempel.
- **reasoning-in-science:** Salmon attribution removed (the objection is now in `induction-in-science`). Einstein worked example added as modus tollens in standard form, with the auxiliary caveat and the affirming-the-consequent contrast. Popper quotation grammar fixed. Hempel wording as on p. 15.
- **proof:** contested "evidence makes probable" replaced with the Hempel/Popper contrast. Definition adds "known to be true". Unsourced metals example replaced with Bland's sunrise/Pythagoras contrast in standard form. Standard of proof now sourced to the Queensland Criminal Directions Benchbook.
- **pseudoscience:** the seven-item list was cut, because its original source is unidentified. Unsourced harm/courts/schools and "Pseudo- means false" were also cut. The 2014–15 review is now named, with "controversial" attached to it. Popper's three cases and Lakatos's "research programme" added. Kuhn's "nothing unscientific" and his concurrence on psychoanalysis/Marxism added. Asimov's counterpoint ("the scientific process that is certain") added.
- **induction-in-science:** Popper's regress argument re-sourced to LSD §1, p. 6, and scoped to the probability logic of his time. Unsourced IBE sentence cut. Hume and Lipton (1954–2007) named and dated. Inline citations added. English and dictionary aligned ("this law"). "Unsound" named. Map labels now "Response 1–3".
- **popper-demarcation:** Kuhn's astrology and Laudan's cranks are re-mapped as sufficiency objections that leave premise 1 untouched. The verifiability passage is re-attributed to Wittgenstein's criterion (C&R p. 40). Popper's reply to Lakatos is sourced to LSD §20, p. 61 ("methods applied"). Duhem and Quine dated. Link to the hypothetico-deductive method added. Hansson moved to `pseudoscience` to avoid repetition.
- **hypothetico-deductive:** relevance sentence corrected to Hempel's (hypothesis, not problem). "Putrid matter from living organisms". The ad hoc rule is split between Popper (more testable) and Hempel (definition). The "disputed" claim is sourced to Henderson §6. Dictionary wording matched; second block given "as above". The step 1 label is now "Identify a problem".
- **All:** dictionary format (backticks, blank line) and "C. Therefore," aligned with the approved `modus-tollens`. LSD cited as "first English edition 1959, of *Logik der Forschung*, 1934/35".
- **Packs:** new EXACT lines added to the Hempel, C&R, LSD, Kuhn, Laudan, reference-works, australian-context and thinker-dates packs (Wittgenstein, Lipton, van Fraassen).

## Logic verified by code
Modus tollens valid; affirming the consequent invalid. (H & A) ⊃ I, ~I ∴ ~(H & A) valid, but ∴ ~H invalid. S ⊃ F, F ⊃ O, ~O ∴ ~S valid. S ⊃ F, F ∴ S invalid (the basis for the sufficiency re-mapping). R ∨ ~R a tautology.

## Re-check (one re-checker over `git diff cfbadd7`; interrupted by a usage limit, then resumed)
- All quotations in changed text verified word for word by code; all logic claims re-verified by truth table.
- Fixed after re-check: LSD year now 1935 (imprint page; the 1934/35 form was unsourced); induction-in-science map and text alternative aligned with "this law"; hypothesis dictionary wording; hypothetico-deductive second dictionary written out; cause "many readers" line replaced by Hume's own "in other words"; empiricism "pairing" line folded into the rationalist sentence; realism unsourced examples cut; fallibility "tend not to be" sceptics, Kuhn dated; pseudoscience Lakatos dated at first mention, 70 criteria, NICM named; popper-demarcation ballistic-light proviso quoted, Wittgenstein date source listed; Duhem cited "[1914] 1954, as cited"; Bayesian "still debated" clause cut; Related concepts lists brought into line with front matter; three pack extensions (C&R p. 34, LSD p. 9, Bland Pythagoras).
- Left as is: inline citations after quotations in `induction-in-science` (house practice in other entries).

## Open for John
- **Lengths:** all term entries are over the style guide's 150–350 typical range (about 450–750 words). Approximate counts against briefs:

  | Entry | Words | Brief |
  | --- | --- | --- |
  | `realism` | ~450 | ~350 |
  | `reasoning-in-science` | ~470 | 300–450 |
  | `pseudoscience` | ~1,050 | 500–800, with tabs |
  | `hypothetico-deductive` | ~1,300, with tabs | |
  | `popper-demarcation` | ~1,860 | |
  | `induction-in-science` | ~1,190 | |

- **Popper years:** *Conjectures and Refutations* is cited as 1962 (copyright year of the Basic Books edition supplied). Kuhn cites it as [1963]. LSD is now given as "1959, of *Logik der Forschung*, 1934/35".
- **Hansson** (SEP author who argues one side) is quoted once in `pseudoscience` ("immunizing strategies"), attributed as his view.
- **Van Fraassen's birth year** (1941) rests on Wikipedia only; his selectionist reply rests on a secondary abstract (Park, PhilArchive).
- **Duhem:** year of first publication of *The Aim and Structure of Physical Theory* not sourced; cited as "[1914] 1954" from Stanford.
- The SEP "Rationalism vs. Empiricism" byline was not confirmed, so the entry cites it without author names.
- Questions to explore in `induction-in-science`, `fallibility` and `pseudoscience`, as approved.

## Approval (1 Dec 2026)
John reviewed the preview and approved all 12 after three removals: the auxiliary-assumption / Duhem–Quine material in `falsification` ("This entry should just explain falsifiability and show how falsification works - its fine if it is shorter"); the Limits tab in `hypothetico-deductive`; objection 3 (Duhem–Quine) in `popper-demarcation`. Decisions: C&R cited as 1963; Hansson quotation acceptable. Remaining open items above accepted as they stand.
