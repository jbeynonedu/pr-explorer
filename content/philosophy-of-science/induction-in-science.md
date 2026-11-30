---
id: induction-in-science
title: The problem of induction and scientific knowledge
type: argument
units: [2]
section: philosophy-of-science
status: approved
related: [problem-of-induction, falsification, hypothetico-deductive, popper-demarcation, proof, fallibility, empiricism, reasoning-in-science, modus-tollens, sound]
sources: [popper-conjectures-refutations, popper-lsd, hempel-pns, sep-confirmation, sep-underdetermination, sep-henderson]
---

# The problem of induction and scientific knowledge

**Many scientific laws are universal statements: they claim to cover every case, observed or not. But observation only ever gives us particular cases. The [problem of induction](problem-of-induction) set out by David Hume (1711–1776) therefore raises a question about science itself: if no number of observations can justify a law, what is the status of scientific knowledge?** This entry assumes Hume's argument and looks at what it means for science, and at the main responses.

<!-- tab: The problem for science -->
## From Hume to science

Karl Popper (1902–1994) called an inference *inductive* if it passes from singular statements, such as reports of observations, to universal statements, such as hypotheses or theories. His illustration: "no matter how many instances of white swans we may have observed, this does not justify the conclusion that all swans are white." (*The Logic of Scientific Discovery* (1959), §1, p. 4)

Popper set out the problem for science as an apparent clash between three principles (*Conjectures and Refutations* (1963), ch. 1, p. 54):

- **(a)** Hume's discovery that a law cannot be justified by observation or experiment, because it goes beyond experience;
- **(b)** the fact that science proposes and uses laws all the time;
- **(c)** the *principle of empiricism*: in science, only observation and experiment may decide whether to accept or reject a statement, including a law or theory.

Put simply: science relies on laws; only experience may decide whether to accept them; and experience cannot justify them. At first sight these cannot all be true.

## The argument

The clash can be set out as an argument whose conclusion contradicts principle (b). "This law" can be any scientific law.

```sf
1. If science accepts this law, then this law is justified by observation and experiment. (principle of empiricism, read as a demand for justification)
2. This law is not justified by observation and experiment. (Hume)
C. Therefore, science does not accept this law.
```

Dictionary:

- `S = "Science accepts this law."`
- `J = "This law is justified by observation and experiment."`

```sf
1. S ⊃ J
2. ~J
C. ~S
```

**Classification.** The argument is deductive and valid: [modus tollens](modus-tollens). But for laws science does accept, its conclusion is false (principle (b)). A valid argument with a false conclusion must have at least one false premise, so the argument is [unsound](sound) and at least one premise must be rejected. The responses differ over which one, and how.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. If science accepts this law,<br/>this law is justified by<br/>observation and experiment"] --> C["C. Science does not<br/>accept this law"]
  P2["2. This law is not justified by<br/>observation and experiment<br/>(Hume)"] --> C
  B["(b) Science does<br/>accept laws"] -.->|contradicts| C
  PO["Response 1. Popper:<br/>acceptance is tentative"] -.->|rejects| P1
  PR["Response 2. Probability:<br/>evidence makes laws<br/>more probable"] -.->|rejects| P2
  IBE["Response 3. Best<br/>explanation"] -.->|rejects| P2
```
*Text alternative:* Premises 1 and 2 together support the conclusion that science does not accept this law (any scientific law), which contradicts principle (b). Popper's response rejects premise 1; the probability and best-explanation responses reject premise 2.

<!-- tab: Responses -->
## 1. Popper: acceptance is tentative, not justified

Popper rejects premise 1. Accepting a law in science, he argued, does not mean it has been justified by experience:

> the acceptance by science of a law or of a theory is tentative only; which is to say that all laws and theories are conjectures, or tentative hypotheses
>
> — Popper, *Conjectures and Refutations*, ch. 1, p. 54

Experience still decides, as principle (c) requires, but only negatively. A theory is kept while it survives the severest tests we can design and rejected when it fails one. Nothing is inferred *in favour* of a theory; only its falsity can be inferred, and that inference is deductive ([modus tollens](modus-tollens); see [falsification](falsification)). A theory that has survived severe tests is, in Popper's term, **corroborated**: it has "proved its mettle" (*The Logic of Scientific Discovery*, §3, p. 10), without being shown true or even probable.

*Reply:* critics argue that this may not avoid induction after all. At any time many theories remain unrefuted, yet scientists judge one better supported than the others. Popper's own idea of being better or worse corroborated arguably goes beyond a strictly deductive view (see objection 4 in [Hume's problem of induction](problem-of-induction)). By contrast, Carl G. Hempel (1905–1997) openly described favourable tests as giving a hypothesis "some partial corroboration or confirmation" (*Philosophy of Natural Science* (1966), ch. 2, p. 8). The two views are compared in [the hypothetico-deductive method](hypothetico-deductive).

## 2. Probability: evidence makes laws more probable

A second response rejects premise 2 as too strong. Evidence cannot make a law *certain*, but it can make it more probable. On the Bayesian approach (a theory of confirmation in terms of probability), evidence confirms a hypothesis when it raises the hypothesis's probability, and disconfirms it when it lowers it. Science's laws would then be justified to a degree, which is all we should expect of [inductive](induction) reasoning.

*Reply:* Popper argued that this changes nothing: "None of this is altered in the least if we say that induction makes theories only probable rather than certain." (*Conjectures and Refutations*, p. 53). Assigning a probability to a law, he argued, would need a new principle of induction, which would need justifying in turn, and so on: "probability logic" leads to an infinite regress (*The Logic of Scientific Discovery*, §1, p. 6). Popper was replying to the probability logic of his own time.

## 3. Inference to the best explanation

A third response says that we are entitled to accept a theory because it is the *best explanation* of the evidence. On this view, defended by Peter Lipton (1954–2007), "observations support the hypothesis precisely because it would explain them" (Lipton 2000, as quoted in Crupi, "Confirmation", *Stanford Encyclopedia of Philosophy*).

*Reply:* for any body of evidence that supports a theory, there might be other theories that the same evidence supports just as well. Then "best explanation" means only the best of the theories we happen to have, and why should that be the true one? This is a form of the *underdetermination* of theory by evidence.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** The argument is deductive and valid. Since its conclusion is false, it is unsound, and the question is which premise fails.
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
- Popper, K. R., *Conjectures and Refutations* (1963; Basic Books edition, © 1962), ch. 1, pp. 53–55. In copyright; short quotations.
- Popper, K., *The Logic of Scientific Discovery* (first English edition 1959, of *Logik der Forschung*, 1935; Routledge Classics, 2002), §1, pp. 3–4 (inductive inference; white swans); §1, p. 6 (probability logic and the regress); §3, p. 10 ("proved its mettle"). In copyright; short quotations.
- Hempel, C. G., *Philosophy of Natural Science* (Prentice-Hall, 1966), ch. 2, p. 8. In copyright; short quotation.
- Henderson, L., "The Problem of Induction", *Stanford Encyclopedia of Philosophy* (rev. 22 Nov 2022), §6 (criticism of Popper's deductivism, crediting Salmon 1981 for part of it).
- Crupi, V., "Confirmation", *Stanford Encyclopedia of Philosophy* (rev. 4 Aug 2025), §§2.4, 3 (Bayesian confirmation; inference to the best explanation, quoting Lipton 2000, p. 185).
- Stanford, K., "Underdetermination of Scientific Theory", *Stanford Encyclopedia of Philosophy* (rev. 4 Apr 2023), §1 (contrastive underdetermination).
- Dates: *Stanford Encyclopedia of Philosophy*, "David Hume", "Karl Popper" and "Carl Hempel"; University of Cambridge, Department of History and Philosophy of Science, "Professor Peter Lipton (9 October 1954 – 25 November 2007)".
