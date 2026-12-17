---
id: popper-demarcation
title: Popper's demarcation problem
type: argument
units: [2]
section: philosophy-of-science
status: approved
related: [falsification, pseudoscience, hypothetico-deductive, modus-tollens, hypothetical-syllogism, necessary-sufficient, induction-in-science, empiricism, reasoning-in-science]
sources: [popper-conjectures-refutations, popper-lsd, kuhn-1970, lakatos-science-pseudoscience, laudan-1983, sep-pseudo-science, thinker-dates]
---

# Popper's demarcation problem

**The demarcation problem asks what distinguishes science from non-science, and in particular from pseudoscience. Karl Popper (1902–1994) answered that a theory is scientific only if it is *falsifiable*: some possible observation must be able to conflict with it.**

<!-- tab: The argument -->
## Popper's question

Popper says the problem first troubled him in 1919:

> My problem was different. I wished to distinguish between science and pseudo-science; knowing very well that science often errs, and that pseudo-science may happen to stumble on the truth.
>
> — Popper, *Conjectures and Refutations* (1963), ch. 1, p. 33

So the question is not whether a theory is *true*. A scientific theory can be false and a pseudoscientific one can be right by luck. The question is what makes a theory *scientific* at all. Popper later called this the "problem of demarcation".

## The answer he rejected

The most widely accepted answer, Popper says, was that science is marked out by its empirical method, which is essentially inductive, proceeding from observation or experiment. Yet astrology also appeals to observation: it has a huge mass of evidence from horoscopes and biographies. Later, Popper criticised the *verifiability* criterion of Ludwig Wittgenstein (1889–1951), which Popper took to be intended as a criterion of demarcation as well as of meaning: a statement belongs to science if it can be deduced from observation statements. That criterion, Popper argued, is "too narrow (and too wide)". It is too narrow because no scientific theory can be deduced from observations (see [the problem of induction and scientific knowledge](induction-in-science)). It is too wide because it fails, in effect, to exclude astrology.

## Popper's examples

Popper contrasted four theories that interested him in Austria after the collapse of the Austrian Empire: the theory of gravitation of Albert Einstein (1879–1955); the theory of history of Karl Marx (1818–1883); the psychoanalysis of Sigmund Freud (1856–1939); and the "individual psychology" of Alfred Adler (1870–1937).

What struck Popper about the last three was that their admirers found confirmations everywhere. Every case could be interpreted to fit. In 1919, he reported, he told Adler about a case that did not seem to fit Adler's theory; Adler analysed it in its terms at once, without having seen the child. Popper's conclusion:

> It was precisely this fact--that they always fitted, that they were always confirmed--which in the eyes of their admirers constituted the strongest argument in favour of these theories. It began to dawn on me that this apparent strength was in fact their weakness.
>
> — Popper, *Conjectures and Refutations*, ch. 1, p. 35

Einstein's theory was different. It predicted that starlight passing near the sun would be bent, which could be checked during an eclipse (see [the use of analogy, generalisation and deduction in science](reasoning-in-science)). If the effect had been definitely absent, Popper says, the theory would have been refuted. (He notes that this is a slight oversimplification, since about half the effect follows from classical theory, "provided we assume a ballistic theory of light".) The prediction was *risky*.

```fig
file: eclipse-1919-positive.jpg
alt: Photograph of a total solar eclipse, showing the dark disc and the corona, with short white dashes marking the positions of stars.
caption: A photograph of the total solar eclipse of 29 May 1919, taken at Sobral with a 4-inch lens, printed as a positive. Short white dashes mark the positions of stars.
credit: Plate 1 in Dyson, Eddington and Davidson, Philosophical Transactions of the Royal Society A (1920); photograph taken 1919. Via Wikimedia Commons. Public domain in Australia (photograph taken before 1955).
```

## The criterion

> One can sum up all this by saying that the criterion of the scientific status of a theory is its falsifiability, or refutability, or testability.
>
> — Popper, *Conjectures and Refutations*, ch. 1, p. 37

Popper applied it as follows. On his account, astrologers made their prophecies so vague that they could explain away anything that might have refuted them. Marx's theory of history made some testable predictions, which were falsified; but its followers re-interpreted the theory and the evidence to make them agree, which Popper called a "conventionalist twist". The two psychoanalytic theories, he argued, were simply untestable: no conceivable human behaviour could contradict them.

Two clarifications. First, Popper's criterion separates science from non-science, not sense from nonsense: an untestable theory may still be meaningful and important. He thought psychoanalysis contained interesting psychological suggestions, "but not in a testable form". Second, the criterion concerns *method* as well as logical form: rescuing a testable theory from refutation comes "at the price of destroying, or at least lowering, its scientific status" (see [falsification](falsification)).

**The link with the hypothetico-deductive method.** Popper's criterion fits the [hypothetico-deductive method](hypothetico-deductive): a scientific theory is one from which we can deduce predictions that observation could show to be false. On Popper's view, because a failed prediction refutes the theory by modus tollens while a successful one does not prove it, testing can eliminate theories but never verify them.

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

- `S = "This theory is scientific."`
- `F = "This theory is falsifiable."`
- `O = "Some possible observation would conflict with this theory."`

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
  L["Lakatos: scientists<br/>have thick skins"] -.->|rejects| P1
  LA2["Laudan: the problem is<br/>a pseudo-problem"] -.->|rejects| P1
  K["Kuhn: astrology was<br/>testable but not science"] -.->|not sufficient| SUF["Falsifiability is not<br/>enough for science"]
  LA["Laudan: cranks are<br/>falsifiable"] -.->|not sufficient| SUF
  SUF -.->|does not touch| P1
```
*Text alternative:* Premises 1 and 2 give "if scientific, then some possible observation would conflict with it"; with premise 3, the conclusion follows. Lakatos and Laudan (demarcation as a pseudo-problem) reject premise 1. Kuhn's astrology case and Laudan's cranks show that falsifiability is not *sufficient* for science, which leaves premise 1 (a necessary condition) untouched.

<!-- tab: Objections and replies -->
## Objections and replies

**1. Kuhn: science is marked by puzzle-solving, not testing.** Thomas Kuhn (1922–1996) argued that Popper looked at science's rare revolutions, when theories are tested and overthrown. Most science is "normal science", solving puzzles within an accepted framework, and "in which Sir Karl’s sort of testing does not occur". If there is a demarcation criterion, Kuhn suggested, it lies there. His test case was astrology. Astrology did make predictions that failed, and its practitioners knew it, so it cannot be excluded for being untestable. Kuhn argued that astrology was not a science because it was a craft without a puzzle-solving research tradition.
*Reply:* Kuhn agreed with Popper's verdicts on astrology, psychoanalysis and Marxist historiography; he noted that their two lines of demarcation "so frequently coincide". A defender of Popper can take this agreement as support. But Kuhn added that the coincidence is "only in their outcome", and held that puzzle-solving is "the less equivocal and the more fundamental" criterion. Since Kuhn's astrology was testable, his case shows at most that falsifiability is not sufficient for science, not that it is unnecessary.

**2. Lakatos: scientists do not abandon theories when facts contradict them.** Imre Lakatos (1922–1974) said Popper's criterion "ignores the remarkable tenacity of scientific theories". When a planet does not move as Newton's theory predicts, scientists do not reject the theory; they check their other assumptions for an error. Lakatos proposed judging *research programmes* over time instead: a programme is progressive if its theories predict new facts, and degenerating if its theories are "fabricated only in order to accommodate known facts".
*Reply:* Popper allowed auxiliary hypotheses to be introduced, so long as they increase a theory's testability, and ruled out only conventionalist stratagems that save it from refutation. He admitted that his criterion "does not lead to an unambiguous classification" of theories by their logical form alone, but answered that the question can be asked "only with reference to the methods applied" to a theory: whether its defenders expose it to refutation or protect it.

**3. Laudan: falsifiability counts cranks as scientific.** Larry Laudan (1941–2022) argued that, read as a test of scientific status, Popper's criterion counts as scientific "every crank claim which makes ascertainably false assertions", from flat Earthers to astrologers, so long as they name an observation that would change their minds. He also noted that it leaves unclear the scientific status of claims that something exists, such as the claim that there are atoms.
*Reply:* this objection treats falsifiability as a sufficient condition. Popper presents it as what a theory *must* have to be ranked as scientific, and he locates the fault of pseudosciences partly in how their defenders respond to refutations: Marxism, on his account, made falsifiable predictions, and lost its scientific status by re-interpreting them away. Laudan replies that a criterion giving only necessary conditions cannot do the job asked of it: "Without conditions which are both necessary and sufficient, we are never in a position to say "this is scientific: but that is unscientific"."

**4. Laudan: demarcation is a pseudo-problem.** Laudan concluded that no single criterion has worked, because the things we call science have no common set of epistemic features. The real question, he argued, is not "is this scientific?" but "is this belief well founded?", and terms like "pseudo-science" should be dropped.
*Reply:* others argue that the concept still marks a real difference, and that several criteria used together can do what no single criterion does. This reply, and Sven Ove Hansson's account of pseudoscience, are set out in [pseudoscience](pseudoscience).

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** The standard form is deductive and valid, so the questions are about the premises.
2. **Premise 1: is falsifiability necessary for science?** Consider Lakatos's objection. Are there genuine sciences, or parts of sciences, that are not falsifiable in Popper's sense? Kuhn's astrology case and Laudan's cranks bear on a different question: whether falsifiability is *enough* (point 4).
3. **Premise 3: is the particular theory really unfalsifiable?** Look at what its supporters actually say would count against it. Is the claim untestable, or testable but protected from tests?
4. **Necessary or sufficient?** Does the criterion need to say what *is* science, or only what is not? (Objections 1 and 3.)
5. **The purpose.** What is a demarcation criterion for: teaching, funding, law, public health? Does that purpose require a sharp line (Laudan), or is a looser line enough (Kuhn: "we must not, I think, seek a sharp or decisive one"), or a set of criteria (Hansson)?

<!-- tabs-end -->
## Related concepts
[Falsification (falsifiability)](falsification) · [Pseudoscience](pseudoscience) · [The hypothetico-deductive method](hypothetico-deductive) · [Modus tollens](modus-tollens) · [Hypothetical syllogism](hypothetical-syllogism) · [Necessary and sufficient conditions](necessary-sufficient) · [The problem of induction and scientific knowledge](induction-in-science) · [Empiricism](empiricism)

## Sources
- Popper, K. R., *Conjectures and Refutations* (1963; Basic Books edition, © 1962), ch. 1, pp. 33–40. In copyright; short quotations.
- Popper, K., *The Logic of Scientific Discovery* (first English edition 1959, of *Logik der Forschung*, 1935; Routledge Classics, 2002), §6, p. 18 (falsifiability as a criterion of demarcation, not of meaning); §20, pp. 61–62 (no unambiguous classification; methods applied).
- Kuhn, T. S., "Logic of Discovery or Psychology of Research?", in I. Lakatos and A. Musgrave (eds), *Criticism and the Growth of Knowledge* (Cambridge University Press, 1970), pp. 6–10. In copyright; short quotations.
- Lakatos, I., "Science and Pseudoscience" (1973), LSE transcript; published in G. Vesey (ed.), *Philosophy in the Open* (Open University Press, 1974). In copyright; short quotations.
- Laudan, L., "The Demise of the Demarcation Problem", in R. S. Cohen and L. Laudan (eds), *Physics, Philosophy and Psychoanalysis* (Reidel, 1983), pp. 111–127 (pp. 119–125). In copyright; short quotations.
- Hansson, S. O., "Science and Pseudo-Science", *Stanford Encyclopedia of Philosophy* (first published 2008; rev. 28 Jul 2025). Hansson defends a multicriterial view; cited via [pseudoscience](pseudoscience).
- Dates: *Stanford Encyclopedia of Philosophy* (Popper, Kuhn, Lakatos, Einstein, Marx, Wittgenstein); *Internet Encyclopedia of Philosophy* (Freud); *Encyclopaedia Britannica* (Adler); Daily Nous (Laudan).
