---
id: induction-in-science
title: The problem of induction and scientific knowledge
type: argument
units: [2]
section: philosophy-of-science
status: drafted
related: [problem-of-induction, falsification, hypothetico-deductive, popper-demarcation, proof, fallibility, empiricism, reasoning-in-science, modus-tollens]
sources: [popper-conjectures-refutations, popper-lsd, hempel-pns, sep-confirmation, sep-underdetermination, sep-henderson]
---

# The problem of induction and scientific knowledge

**Scientific laws are general: they cover every case, observed or not. But observation only ever gives us particular cases. Hume's [problem of induction](problem-of-induction) therefore raises a question about science itself: if no number of observations can justify a law, what is the status of scientific knowledge?** This entry assumes Hume's argument and looks at what it means for science, and at the main responses.

<!-- tab: The problem for science -->
## From Hume to science

Karl Popper (1902–1994) called an inference *inductive* if it passes from singular statements, such as reports of observations, to universal statements, such as hypotheses or theories. His illustration: "no matter how many instances of white swans we may have observed, this does not justify the conclusion that all swans are white." (*The Logic of Scientific Discovery* (1959), §1, p. 4)

Popper set out the problem for science as an apparent clash between three principles (*Conjectures and Refutations* (1962), ch. 1, p. 54):

- **(a)** Hume's discovery that a law cannot be justified by observation or experiment, because it goes beyond experience;
- **(b)** the fact that science proposes and uses laws all the time;
- **(c)** the *principle of empiricism*: in science, only observation and experiment may decide whether to accept or reject a statement, including a law or theory.

Put simply: science relies on laws; only experience may decide whether to accept them; and experience cannot justify them. At first sight these cannot all be true.

## The argument

The clash can be set out as an argument whose conclusion contradicts principle (b).

```sf
1. If science accepts a law, then that law is justified by observation and experiment. (principle of empiricism, read as a demand for justification)
2. No law is justified by observation and experiment. (Hume)
C. Therefore, science does not accept any law.
```

Dictionary:
- S = "Science accepts this law."
- J = "This law is justified by observation and experiment."

```sf
1. S ⊃ J
2. ~J
C. ~S
```

**Classification.** The argument is deductive and valid: [modus tollens](modus-tollens). But its conclusion is plainly false, since science does accept laws (principle (b)). So at least one premise must be rejected. The responses differ over which one, and how.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. If science accepts a law,<br/>it is justified by<br/>observation and experiment"] --> C["C. Science does not<br/>accept any law"]
  P2["2. No law is justified by<br/>observation and experiment<br/>(Hume)"] --> C
  B["(b) Science does<br/>accept laws"] -.->|contradicts| C
  PO["1. Popper: acceptance<br/>is tentative"] -.->|rejects| P1
  PR["2. Probability:<br/>evidence makes laws<br/>more probable"] -.->|rejects| P2
  IBE["3. Best<br/>explanation"] -.->|rejects| P2
```
*Text alternative:* Premises 1 and 2 together support the conclusion that science accepts no law, which contradicts principle (b). Popper's response rejects premise 1; the probability and best-explanation responses reject premise 2.

<!-- tab: Responses -->
## 1. Popper: acceptance is tentative, not justified

Popper rejects premise 1. Accepting a law in science, he argued, does not mean it has been justified by experience:

> the acceptance by science of a law or of a theory is tentative only; which is to say that all laws and theories are conjectures, or tentative hypotheses
>
> — Popper, *Conjectures and Refutations*, ch. 1, p. 54

Experience still decides, as principle (c) requires, but only negatively. A theory is kept while it survives the severest tests we can design and rejected when it fails one. Nothing is inferred *in favour* of a theory; only its falsity can be inferred, and that inference is deductive ([modus tollens](modus-tollens); see [falsification](falsification)). A theory that has survived severe tests is, in Popper's term, **corroborated**: it has "proved its mettle", without being shown true or even probable.

*Reply:* this may not avoid induction after all. At any time many theories remain unrefuted, yet scientists treat the better-corroborated one as more trustworthy for future predictions. If past survival is a reason to rely on a theory in the future, that looks like an inductive inference (see objection 4 in [Hume's problem of induction](problem-of-induction)). Carl Hempel (1905–1997) described favourable tests as giving a hypothesis "some partial corroboration or confirmation", which suggests a degree of support that Popper denied.

## 2. Probability: evidence makes laws more probable

A second response rejects premise 2 as too strong. Evidence cannot make a law *certain*, but it can make it more probable. On the Bayesian approach, evidence confirms a hypothesis when it raises the hypothesis's probability, and disconfirms it when it lowers it. Science's laws would then be justified to a degree, which is all we should expect of [inductive](induction) reasoning.

*Reply:* Popper argued that this changes nothing: "None of this is altered in the least if we say that induction makes theories only probable rather than certain." (*Conjectures and Refutations*, p. 53). He held that a principle of induction would still be needed to make the induced statement probable, that this principle could itself be only probable, and that "the whole problem of the probability of hypotheses is misconceived" (*The Logic of Scientific Discovery*, p. 248).

## 3. Inference to the best explanation

A third response says that we are entitled to accept a theory because it is the *best explanation* of the evidence. On this view, "observations support the hypothesis precisely because it would explain them" (Lipton 2000, as quoted in the *Stanford Encyclopedia of Philosophy*). Scientists rely on this kind of reasoning all the time: the theory that explains the most, most simply, is the one to accept.

*Reply:* for any body of evidence that supports a theory, there might be other theories, perhaps not yet thought of, that the same evidence supports just as well. Then "best explanation" means only the best of the theories we happen to have, and why should that be the true one? This is a form of the *underdetermination* of theory by evidence.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** The argument is deductive and valid. Since its conclusion is false, the question is which premise fails.
2. **Premise 1.** Does accepting a law in science require that it be *justified* by experience, or only that experience has had the chance to refute it? (Response 1.)
3. **Premise 2.** Is "justified" all-or-nothing? Could evidence justify a law partly, by making it probable, without making it certain? (Response 2.)
4. **Hidden assumptions.** Do the responses really avoid induction, or do they rely on it at another point (in choosing between unrefuted theories, or in assigning probabilities)?
5. **The stakes.** If every response fails, does it follow that scientific knowledge is unjustified, or that justification in science is a different kind of thing from proof (see [proof](proof) and [fallibility](fallibility))?

## Questions to explore

- Is a well-corroborated theory one we have *reason* to believe, or only one we have not yet managed to refute?
- If two theories fit all the evidence equally well, what else could rationally decide between them?
- Does science need a solution to Hume's problem in order to be a rational activity?

<!-- tabs-end -->
## Related concepts
[Hume's problem of induction](problem-of-induction) · [Falsification (falsifiability)](falsification) · [The hypothetico-deductive method](hypothetico-deductive) · [Popper's demarcation problem](popper-demarcation) · [Proof](proof) · [Fallibility](fallibility) · [Empiricism](empiricism) · [The use of analogy, generalisation and deduction in science](reasoning-in-science) · [Modus tollens](modus-tollens)

## Sources
- Popper, K. R., *Conjectures and Refutations* (Basic Books, © 1962), ch. 1, pp. 53–55. In copyright; short quotations.
- Popper, K., *The Logic of Scientific Discovery* (1959; Routledge Classics, 2002), §1, pp. 3–4 (inductive inference; white swans); §3, p. 10 ("proved its mettle"); ch. 10, p. 248 (corroboration). In copyright; short quotations.
- Hempel, C. G., *Philosophy of Natural Science* (Prentice-Hall, 1966), ch. 2, p. 8. In copyright; short quotation.
- Henderson, L., "The Problem of Induction", *Stanford Encyclopedia of Philosophy* (rev. 22 Nov 2022), §6 (criticism of Popper).
- Crupi, V., "Confirmation", *Stanford Encyclopedia of Philosophy* (rev. 4 Aug 2025), §§2.4, 3 (Bayesian confirmation; inference to the best explanation, quoting Lipton 2000, p. 185).
- Stanford, K., "Underdetermination of Scientific Theory", *Stanford Encyclopedia of Philosophy* (rev. 4 Apr 2023), §1 (contrastive underdetermination).
- Dates: *Stanford Encyclopedia of Philosophy*, "Karl Popper" and "Carl Hempel".
