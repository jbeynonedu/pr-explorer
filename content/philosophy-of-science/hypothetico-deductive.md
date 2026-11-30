---
id: hypothetico-deductive
title: The hypothetico-deductive method
type: term
units: [2]
section: philosophy-of-science
status: checked
related: [hypothesis, falsification, modus-tollens, affirming-the-consequent, reasoning-in-science, induction-in-science, popper-demarcation, cause, fallibility]
sources: [hempel-pns, popper-lsd, popper-conjectures-refutations, sep-confirmation]
---

# The hypothetico-deductive method

**The hypothetico-deductive method is a way of testing ideas: propose a [hypothesis](hypothesis), deduce what should be observed if it is true, and check by observation or experiment.** If the prediction fails, the hypothesis is in trouble. If it succeeds, the hypothesis has passed a test, but it has not been [proved](proof). The name combines the two parts: *hypothetico* (the hypothesis) and *deductive* (deriving its consequences).

<!-- tab: The method -->
## The steps

The method can be summarised in four steps:

1. **Identify a problem**: something that needs explaining.
2. **Hypothesise**: propose an explanation.
3. **Deduce** a prediction: if the hypothesis is true, then a certain observable result should occur.
4. **Test** the prediction by observation or experiment, and keep, revise or reject the hypothesis in light of the result.

Karl Popper (1902–1994) described testing this way: "From a new idea, put up tentatively, and not yet justified in any way [...] conclusions are drawn by means of logical deduction." The conclusions are compared with one another and with other statements, and finally tested against experience.

## A contrast: collecting facts first

The method is easiest to see against a different picture of science, which Carl G. Hempel (1905–1997) called the *narrow inductivist conception*: first observe and record all the facts, then classify them, then draw generalisations from them by induction, then test those. Hempel argued that this could never get started. There are endlessly many facts, and the problem alone does not tell you which are relevant. In his words, what data "it is reasonable to collect is not determined by the problem under study, but by a tentative answer to it". So the hypothesis comes first, and it guides observation.

## Where do hypotheses come from?

On Hempel's and Popper's view, step 2 is not itself a matter of logic: Hempel held that there are no general rules for deriving hypotheses from data (see [hypothesis](hypothesis)), and Popper that there is no logical method of having new ideas. Observation and [induction](induction) (for example, a pattern in a sample, or an [analogy](analogy)) may suggest a hypothesis, but imagination proposes it. On this view, what makes the method rational is the testing. How the induction and deduction fit together is set out in [the use of analogy, generalisation and deduction in science](reasoning-in-science).

<!-- tab: Its logic -->
## When the prediction fails

The reasoning has the valid form [modus tollens](modus-tollens):

```sf
1. If the hypothesis is true, then the prediction is observed.
2. The prediction is not observed.
C. Therefore, the hypothesis is not true.
```

Dictionary (H and I are Hempel's letters):

- `H = "The hypothesis is true."`
- `I = "The prediction is observed."`

```sf
1. H ⊃ I
2. ~I
C. ~H
```

In practice the prediction usually depends on auxiliary assumptions as well, so a failed prediction shows only that the hypothesis *or* an assumption is false. This complication, the Duhem–Quine problem, is explained in [falsification](falsification).

## When the prediction succeeds

Concluding that the hypothesis is true would have the invalid form [affirming the consequent](affirming-the-consequent):

```sf
1. If the hypothesis is true, then the prediction is observed.
2. The prediction is observed.
C. Therefore, the hypothesis is true.
```

Dictionary:

- `H = "The hypothesis is true."`
- `I = "The prediction is observed."`

```sf
1. H ⊃ I
2. I
C. H
```

The premises can be true and the conclusion false, because some other hypothesis might predict the same result. So a successful test does not prove a hypothesis. What it does do is the subject of the next tab.

<!-- tab: Confirmation and corroboration -->
## Does passing a test support a hypothesis?

Here the main accounts of the method part company.

**Confirmation (Hempel).** A favourable result is not proof, but it is not nothing either. Each test "might conceivably have had an unfavorable outcome", so a hypothesis that passes several tests has received "some partial corroboration or confirmation". How much support, Hempel says, "will depend on various aspects of the hypothesis and of the test data". On this view, passing tests gives some reason to believe a hypothesis. A related idea, *hypothetico-deductive confirmation*, says roughly that evidence confirms a hypothesis when the hypothesis (with background assumptions) entails the evidence, though the evidence does not entail the hypothesis.

**Corroboration (Popper).** Popper denied that passing tests makes a theory probable or gives it inductive support. So long as a theory withstands severe tests and is not superseded by another theory, it is *corroborated*: it has "proved its mettle", and we may tentatively accept it, but "a positive decision can only temporarily support the theory, for subsequent negative decisions may always overthrow it". For Popper, all the logical work is done by deduction; nothing is inferred in favour of a theory.

Critics doubt that Popper's account can do without some notion of support; see [the problem of induction and scientific knowledge](induction-in-science).

<!-- tab: Limits -->
## What the method cannot settle

- **Auxiliary assumptions.** A failed prediction can be blamed on an assumption instead of the hypothesis. Popper's answer is a rule that an auxiliary hypothesis is acceptable only if it makes the theory more testable, not less. Hempel calls a change made only to save a hypothesis, with no new test implications, *ad hoc*. See [falsification](falsification).
- **Rival hypotheses.** A successful prediction may be predicted equally well by other hypotheses, some not yet thought of. Passing a test does not single out one hypothesis as true.
- **Untestable ideas.** The method applies only to claims that yield testable predictions. A claim compatible with every possible observation cannot be tested this way at all (see [Popper's demarcation problem](popper-demarcation)).

<!-- tab: Worked example -->
## Semmelweis and childbed fever

The physician Ignaz Semmelweis (1818–1865) worked in the First Maternity Division of the Vienna General Hospital in the 1840s. The example is told by Hempel; the figures are his.

**Observation.** Many women in the First Division died of childbed fever: 8.2 per cent in 1844, 6.8 per cent in 1845 and 11.4 per cent in 1846. In the neighbouring Second Division the rates were 2.3, 2.0 and 2.7 per cent.

**Rejected hypotheses.** Some current explanations conflicted with known facts: for example, the Second Division was more crowded, not less. Others he tested. One held that dread at the priest's appearance, preceded by an attendant ringing a bell, made patients ill. *Prediction:* if the priest comes by another route, without the bell, deaths will fall. The priest did so; deaths did not fall, so the hypothesis was rejected (modus tollens). Delivering women on their sides, as in the Second Division, made no difference either.

**A new hypothesis.** In 1847 a colleague, Kolletschka, died after a puncture wound in the finger from a student's scalpel during an autopsy, with symptoms like those of childbed fever. Semmelweis concluded that "cadaveric matter" carried on the hands of doctors and students, who came straight from dissections to examine women, was causing the fever. (The Second Division was staffed by midwives, who did not dissect.)

**Test.** *Prediction:* if this is right, destroying the matter on the hands will cut deaths. He required hand-washing in chlorinated lime before examinations. In 1848 the death rate in the First Division fell to 1.27 per cent, against 1.33 in the Second.

**What the test showed.** The prediction succeeded, but this did not prove the hypothesis. The prediction also assumed that chlorinated lime destroys the infectious matter (an auxiliary assumption). And the first version of the hypothesis, with cadaveric matter as essentially the only source, turned out to be false: Semmelweis later found that putrid matter from living organisms could also cause the fever (see [fallibility](fallibility)). The case shows the method at work: hypotheses proposed, consequences deduced and tested, and some hypotheses rejected and others revised in light of the tests.

<!-- tabs-end -->
## Related concepts
[Hypothesis](hypothesis) · [Falsification (falsifiability)](falsification) · [Modus tollens](modus-tollens) · [Affirming the consequent](affirming-the-consequent) · [The use of analogy, generalisation and deduction in science](reasoning-in-science) · [The problem of induction and scientific knowledge](induction-in-science) · [Popper's demarcation problem](popper-demarcation) · [Cause](cause) · [Fallibility](fallibility)

## Sources
- Hempel, C. G., *Philosophy of Natural Science* (Prentice-Hall, 1966), ch. 2, pp. 3–8 (Semmelweis; test implications; modus tollens and affirming the consequent), pp. 11–13 (the narrow inductivist conception), p. 15 (hypotheses invented); ch. 3, pp. 22–23, 28–29. In copyright; short quotations. Hempel's sources for Semmelweis: W. J. Sinclair (1909) and P. de Kruif (1932).
- Popper, K., *The Logic of Scientific Discovery* (first English edition 1959, of *Logik der Forschung*, 1935; Routledge Classics, 2002), §2, pp. 7–8 (no logical method of having new ideas); §3, pp. 9–10 (deductive testing; corroboration). In copyright; short quotations.
- Popper, K., *The Logic of Scientific Discovery*, §20, pp. 61–62 (auxiliary hypotheses).
- Henderson, L., "The Problem of Induction", *Stanford Encyclopedia of Philosophy* (rev. 22 Nov 2022), §6 (doubts about pure deductivism).
- Crupi, V., "Confirmation", *Stanford Encyclopedia of Philosophy* (rev. 4 Aug 2025), §2 (hypothetico-deductive confirmation).
- Dates: *Stanford Encyclopedia of Philosophy*, "Karl Popper" and "Carl Hempel"; *Encyclopaedia Britannica*, "Ignaz Semmelweis".
