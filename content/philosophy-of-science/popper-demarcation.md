---
id: popper-demarcation
title: Popper's demarcation problem
type: argument
units: [2]
section: philosophy-of-science
status: drafted
related: [falsification, pseudoscience, hypothetico-deductive, modus-tollens, hypothetical-syllogism, necessary-sufficient, induction-in-science, empiricism]
sources: [popper-conjectures-refutations, popper-lsd, kuhn-1970, lakatos-science-pseudoscience, laudan-1983, sep-pseudo-science, thinker-dates]
---

# Popper's demarcation problem

**The demarcation problem asks what distinguishes science from non-science, and in particular from pseudoscience. Karl Popper (1902–1994) answered that a theory is scientific only if it is *falsifiable*: it must be possible, in principle, for some observation to show it false.**

<!-- tab: The argument -->
## Popper's question

Popper says the problem first troubled him in 1919:

> My problem was different. I wished to distinguish between science and pseudo-science; knowing very well that science often errs, and that pseudo-science may happen to stumble on the truth.
>
> — Popper, *Conjectures and Refutations* (1962), ch. 1, p. 33

So the question is not whether a theory is *true*. A scientific theory can be false and a pseudo-scientific one can be right by luck. The question is what makes a theory *scientific* at all. Popper later called this the "problem of demarcation".

## The answer he rejected

The usual answer at the time was that science is marked out by its empirical, inductive method: it starts from observations and builds up to theories. The logical positivists of the Vienna Circle put this as a test of *verifiability*: a statement belongs to science if observation could verify it. Popper argued that this criterion is "too narrow (and too wide)". It is too narrow because no universal scientific law can be verified by any number of observations (see [the problem of induction and scientific knowledge](induction-in-science)). It is too wide because astrology, for example, has an enormous mass of observations it can claim in its favour.

## Popper's examples

Popper contrasted four theories that were widely discussed in Vienna after the First World War: the theory of gravitation of Albert Einstein (1879–1955); the theory of history of Karl Marx (1818–1883); the psychoanalysis of Sigmund Freud (1856–1939); and the "individual psychology" of Alfred Adler (1870–1937).

What struck Popper about the last three was that their admirers found confirmations everywhere. Every case could be interpreted to fit. He reported telling Adler about a case that did not seem to fit Adler's theory, which Adler analysed in its terms at once, without having seen the child. Popper's conclusion:

> It was precisely this fact--that they always fitted, that they were always confirmed--which in the eyes of their admirers constituted the strongest argument in favour of these theories. It began to dawn on me that this apparent strength was in fact their weakness.
>
> — Popper, *Conjectures and Refutations*, ch. 1, p. 35

Einstein's theory was different. It predicted that starlight passing near the sun would be bent, which could be checked during an eclipse (see [the use of analogy, generalisation and deduction in science](reasoning-in-science)). If the effect had been absent, the theory would have been refuted. The prediction was *risky*.

## The criterion

> One can sum up all this by saying that the criterion of the scientific status of a theory is its falsifiability, or refutability, or testability.
>
> — Popper, *Conjectures and Refutations*, ch. 1, p. 37

Popper applied it as follows. On his account, astrologers made their prophecies so vague that they could explain away any failure. Marx's theory of history made some testable predictions, which were falsified; but its followers re-interpreted the theory and the evidence to make them agree, which Popper called a "conventionalist twist". The two psychoanalytic theories, he argued, were simply untestable: no conceivable human behaviour could contradict them.

Two clarifications. First, Popper's criterion separates science from non-science, not sense from nonsense: an untestable theory may still be meaningful and important. He thought psychoanalysis contained interesting psychological suggestions, "but not in a testable form". Second, the criterion concerns *method* as well as logical form: a testable theory loses its scientific status if its defenders protect it from every refutation (see [falsification](falsification)).

<!-- tab: Standard form and map -->
## Standard form

Applied to a theory that fits every possible observation:

```sf
1. If a theory is scientific, then it is falsifiable.
2. If a theory is falsifiable, then some possible observation would conflict with it.
3. No possible observation would conflict with this theory.
C. Therefore, this theory is not scientific.
```

Dictionary:
- S = "This theory is scientific."
- F = "This theory is falsifiable."
- O = "Some possible observation would conflict with this theory."

```sf
1. S ⊃ F
2. F ⊃ O
3. ~O
C. ~S
```

**Classification.** Deductive and valid: premises 1 and 2 give S ⊃ O by [hypothetical syllogism](hypothetical-syllogism), and with premise 3 the conclusion follows by [modus tollens](modus-tollens). Premise 2 is the definition of falsifiability. So the argument stands or falls with premise 1, Popper's criterion, and with premise 3, the claim about a particular theory.

**Necessary or sufficient?** Premise 1 makes falsifiability a [necessary condition](necessary-sufficient) for science. That is how Popper states it: statements, "in order to be ranked as scientific, must be capable of conflicting with possible, or conceivable, observations" (p. 39). The argument can show that a theory is *not* scientific. It cannot show that a theory *is* scientific, because being falsifiable may not be enough. Whether falsifiability is also sufficient matters to several of the objections.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. If scientific,<br/>then falsifiable<br/>(Popper's criterion)"] --> IC["S ⊃ O"]
  P2["2. If falsifiable, then some<br/>possible observation<br/>would conflict with it"] --> IC
  IC --> C["C. This theory is<br/>not scientific"]
  P3["3. No possible observation<br/>would conflict with<br/>this theory"] --> C
  K["Kuhn: puzzle-solving,<br/>not testing"] -.->|rejects| P1
  L["Lakatos: scientists<br/>have thick skins"] -.->|rejects| P1
  DQ["Duhem–Quine:<br/>no isolated tests"] -.->|challenges| P2
  LA["Laudan: no criterion<br/>works; the problem is<br/>a pseudo-problem"] -.->|rejects| P1
```
*Text alternative:* Premises 1 and 2 give "if scientific, then some possible observation would conflict with it"; with premise 3, the conclusion follows. Kuhn, Lakatos and Laudan reject premise 1 as the right criterion; the Duhem–Quine problem challenges whether a single theory can conflict with an observation on its own.

<!-- tab: Objections and replies -->
## Objections and replies

**1. Kuhn: science is marked by puzzle-solving, not testing.** Thomas Kuhn (1922–1996) argued that Popper looked at science's rare revolutions, when theories are tested and overthrown. Most science is "normal science", solving puzzles within an accepted framework, and "in which Sir Karl’s sort of testing does not occur". If there is a demarcation criterion, Kuhn suggested, it lies there. His test case was astrology. Astrology did make predictions that failed, and its practitioners knew it, so it cannot be excluded for being untestable. Kuhn argued that astrology was not a science because it was a craft without a puzzle-solving research tradition.
*Reply:* Kuhn agreed with Popper's verdict on astrology, psychoanalysis and Marxist history; his dispute was about the *reason*. Kuhn himself noted that the two criteria "so frequently coincide" in their outcome.

**2. Lakatos: scientists do not abandon theories when facts contradict them.** Imre Lakatos (1922–1974) said Popper's criterion "ignores the remarkable tenacity of scientific theories". When a planet does not move as Newton's theory predicts, scientists do not reject the theory; they check their other assumptions for an error. Lakatos proposed judging *research programmes* over time instead: a programme is progressive if its theories predict new facts, and degenerating if its theories are "fabricated only in order to accommodate known facts".
*Reply:* Popper did not require abandoning a theory at the first conflicting observation. He allowed changes to auxiliary hypotheses that make a theory more testable, and ruled out only changes made purely to save it (see [falsification](falsification)). But Popper himself admitted that his criterion "does not lead to an unambiguous classification" of theories by their form alone; it depends on how scientists treat them.

**3. Duhem–Quine: no hypothesis is tested on its own.** A prediction depends on auxiliary assumptions, so a failed test never shows which part is false. This is set out in [falsification](falsification), with Popper's reply.

**4. Laudan: falsifiability counts cranks as scientific.** Larry Laudan (1941–2022) argued that, read as a test of scientific status, Popper's criterion makes "every crank claim which makes ascertainably false assertions" scientific, from flat Earthers to astrologers, so long as they name an observation that would change their minds. He also noted that it leaves unclear the scientific status of claims that something exists, such as the claim that there are atoms.
*Reply:* this objection treats falsifiability as a sufficient condition. Popper presents it as what a theory *must* have to be ranked as scientific, and he locates the fault of pseudosciences partly in how their defenders respond to refutations: Marxism, on his account, made falsifiable predictions, and lost its scientific status by re-interpreting them away. Laudan replies that a criterion giving only necessary conditions cannot do the job asked of it: "Without conditions which are both necessary and sufficient, we are never in a position to say "this is scientific: but that is unscientific"."

**5. Laudan: demarcation is a pseudo-problem.** Laudan concluded that no single criterion has worked, because the things we call science have no common set of epistemic features. The real question, he argued, is not "is this scientific?" but "is this belief well founded?", and terms like "pseudo-science" should be dropped.
*Reply:* others argue that the concept still marks a real difference. Pseudoscience, Sven Ove Hansson argues (2008/2025), is distinguished from ordinary error by "immunizing strategies and defence mechanisms that protect it against counterevidence". He also observes that there is much more agreement on particular cases than on the general criteria for them. Multicriterial approaches use several criteria together rather than one (see [pseudoscience](pseudoscience)).

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** The standard form is deductive and valid, so the questions are about the premises.
2. **Premise 1: is falsifiability necessary for science?** Consider Kuhn's and Lakatos's objections. Are there genuine sciences, or parts of sciences, that are not falsifiable in Popper's sense?
3. **Premise 3: is the particular theory really unfalsifiable?** Look at what its supporters actually say would count against it. Is the claim untestable, or testable but protected from tests?
4. **Necessary or sufficient?** Does the criterion need to say what *is* science, or only what is not? (Objection 4.)
5. **The purpose.** What is a demarcation criterion for: teaching, funding, law, public health? Does that purpose require a sharp line (Laudan), or is a set of criteria enough (Hansson)?

<!-- tabs-end -->
## Related concepts
[Falsification (falsifiability)](falsification) · [Pseudoscience](pseudoscience) · [The hypothetico-deductive method](hypothetico-deductive) · [Modus tollens](modus-tollens) · [Hypothetical syllogism](hypothetical-syllogism) · [Necessary and sufficient conditions](necessary-sufficient) · [The problem of induction and scientific knowledge](induction-in-science) · [Empiricism](empiricism)

## Sources
- Popper, K. R., *Conjectures and Refutations* (Basic Books, © 1962), ch. 1, pp. 33–40. In copyright; short quotations.
- Popper, K., *The Logic of Scientific Discovery* (1959; Routledge Classics, 2002), §6, p. 18 (falsifiability as a criterion of demarcation, not of meaning); §20, pp. 61–62.
- Kuhn, T. S., "Logic of Discovery or Psychology of Research?", in I. Lakatos and A. Musgrave (eds), *Criticism and the Growth of Knowledge* (Cambridge University Press, 1970), pp. 6–10. In copyright; short quotations.
- Lakatos, I., "Science and Pseudoscience" (1973), LSE transcript; published in G. Vesey (ed.), *Philosophy in the Open* (Open University Press, 1974). In copyright; short quotations.
- Laudan, L., "The Demise of the Demarcation Problem", in R. S. Cohen and L. Laudan (eds), *Physics, Philosophy and Psychoanalysis* (Reidel, 1983), pp. 111–127 (pp. 119–125). In copyright; short quotations.
- Hansson, S. O., "Science and Pseudo-Science", *Stanford Encyclopedia of Philosophy* (first published 2008; rev. 28 Jul 2025), §§1, 4.3–4.5, abstract. Hansson defends a multicriterial view; used for structure and as one side.
- Dates: *Stanford Encyclopedia of Philosophy* (Popper, Kuhn, Lakatos, Einstein, Marx); *Internet Encyclopedia of Philosophy* (Freud); *Encyclopaedia Britannica* (Adler); Daily Nous (Laudan).
