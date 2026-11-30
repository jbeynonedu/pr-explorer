---
id: falsification
title: Falsification (falsifiability)
type: term
units: [2]
section: philosophy-of-science
status: drafted
related: [modus-tollens, popper-demarcation, hypothetico-deductive, hypothesis, pseudoscience, proof, religion, induction-in-science]
sources: [popper-lsd, popper-conjectures-refutations, hempel-pns, sep-underdetermination]
---

# Falsification (falsifiability)

**A claim is falsifiable if some possible observation would show it to be false. Falsification is what happens when such an observation is actually made: a test result contradicts what the claim predicted.** Falsifiability is a property of the claim; falsification is an event.

Karl Popper (1902–1994) made falsifiability the mark of a scientific theory:

> it must be possible for an empirical scientific system to be refuted by experience.
>
> — Popper, *The Logic of Scientific Discovery* (1959), §6, p. 18

## What makes a claim falsifiable

Popper's own example: *It will rain here tomorrow* is falsifiable, because tomorrow might be dry. *It will rain or not rain here tomorrow* is not, because no weather could conflict with it. In symbols:

Dictionary:
- R = "It will rain here tomorrow."

Symbolic form: R ∨ ~R

This is true whatever happens, so it tells us nothing about tomorrow. On Popper's view, a scientific claim is informative precisely because it rules things out: "the more they prohibit the more they say". A claim that rules nothing out cannot be tested. (Antony Flew (1923–2010) put a similar challenge to religious claims; see [religion](religion).)

## The asymmetry

No number of observations can prove a universal claim such as *all swans are white*, but a single genuine counter-instance (one black swan) shows it false (see [induction](induction)). The falsifying step is [modus tollens](modus-tollens), a valid form. Popper built his account of science on this asymmetry: theories cannot be verified, but they can be falsified, so science advances by testing theories and discarding those that fail.

## Is falsification ever conclusive?

There is a complication. A hypothesis rarely yields a prediction on its own. The prediction also depends on **auxiliary assumptions**: that the instruments work, that background conditions are as believed, and so on. Carl Hempel (1905–1997) used the Semmelweis case: the prediction that handwashing would cut deaths assumed that chlorinated lime destroys the infectious matter. If deaths had not fallen, the fault might have been in that assumption rather than in the hypothesis.

So the reasoning is:

```sf
1. If both the hypothesis and the auxiliary assumption are true, then the prediction is observed.
2. The prediction is not observed.
C. The hypothesis and the auxiliary assumption are not both true.
```

Dictionary:
- H = "The hypothesis is true."
- A = "The auxiliary assumption is true."
- I = "The prediction is observed."

```sf
1. (H & A) ⊃ I
2. ~I
C. ~(H & A)
```

This is valid, but it does not say *which* of H and A is false. The physicist and philosopher Pierre Duhem (1861–1916) put the point this way:

> the physicist can never subject an isolated hypothesis to experimental test, but only a whole group of hypotheses
>
> — Duhem, *The Aim and Structure of Physical Theory*, as quoted in Stanford, "Underdetermination of Scientific Theory", §2.1

This is often called the **Duhem–Quine problem**, after Duhem and the later philosopher Willard Van Orman Quine (1908–2000), who extended it beyond physics to all knowledge. It means a failed prediction can always, in principle, be blamed on something other than the hypothesis.

## Popper's reply: no ad hoc rescues

Popper accepted that this is logically possible. His answer was a methodological decision:

> We decide that if our system is threatened we will never save it by any kind of conventionalist stratagem.
>
> — Popper, *The Logic of Scientific Discovery*, §20, p. 61

An auxiliary hypothesis is acceptable, on his rule, only if it makes the theory *more* testable, not less. A change introduced only to save a theory from a failed test, with no new testable consequences, is **ad hoc**. Whether this rule can be applied clearly is one of the questions taken up in [Popper's demarcation problem](popper-demarcation).

## Related concepts
[Modus tollens](modus-tollens) · [Popper's demarcation problem](popper-demarcation) · [The hypothetico-deductive method](hypothetico-deductive) · [Hypothesis](hypothesis) · [Pseudoscience](pseudoscience) · [Proof](proof) · [Religion](religion) · [The problem of induction and scientific knowledge](induction-in-science)

## Sources
- Popper, K., *The Logic of Scientific Discovery* (1959; Routledge Classics, 2002), §6, pp. 18–20; §20, pp. 61–62. In copyright; short quotations.
- Popper, K. R., *Conjectures and Refutations* (Basic Books, © 1962), ch. 1, pp. 36–39.
- Hempel, C. G., *Philosophy of Natural Science* (Prentice-Hall, 1966), ch. 3, pp. 22–23 (auxiliary hypotheses; schema 3b), pp. 28–29 (ad hoc hypotheses). In copyright; paraphrased.
- Stanford, K., "Underdetermination of Scientific Theory", *Stanford Encyclopedia of Philosophy* (rev. 4 Apr 2023), §§1, 2.1 (Duhem, quoting Duhem [1914] 1954, p. 187; Quine).
- Dates: *Stanford Encyclopedia of Philosophy*, "Karl Popper", "Carl Hempel", "Pierre Duhem", "Willard Van Orman Quine"; *Encyclopaedia Britannica*, "Antony Flew" (as in `religion`).
