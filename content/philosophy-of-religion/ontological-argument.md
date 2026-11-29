---
id: ontological-argument
title: Ontological arguments
type: argument
units: [2]
section: philosophy-of-religion
status: drafted
related: [god, omnipotence, cosmological-argument, teleological-argument, valid, sound, begging-the-question, hidden-premise, faulty-analogy, deductive-vs-inductive]
sources: [anselm-gaunilo, descartes-meditation-v, kant-ontological, sep-ontological-arguments, aquinas-summa, thinker-dates]
---

# Ontological arguments

**Ontological arguments try to show that God exists from the concept of God alone.** They do not start from anything observed in the world. Their premises are meant to come from reason alone, by thinking about what "God" means. Arguments of this kind are called *a priori*. Arguments that start from experience, such as the [cosmological](cosmological-argument) and [teleological](teleological-argument) arguments, are called *a posteriori*.

There is no single ontological argument but a family of them. This entry sets out three: Anselm's, Descartes's, and the modern modal version. All three are deductive, so the question for each is whether it is [valid](valid) and [sound](sound).

<!-- version: Anselm -->
<!-- tab: The argument -->
## Context

Saint Anselm of Canterbury (1033–1109) gave the first ontological argument in his *Proslogion* (1077–78), which addresses God directly as "you". He begins from a description of God that he takes believers to accept:

> And indeed, we believe that you are a being than which nothing greater can be conceived.
>
> — Anselm, *Proslogion*, ch. II, trans. S. N. Deane (1903)

Anselm's opponent is "the fool", who "has said in his heart, There is no God". Anselm argues that even the fool understands this description, so the being it describes exists at least "in the understanding" (in the mind). The question is whether it also exists in reality.

## The argument in Anselm's words

Anselm distinguishes having an idea of something from understanding that it exists. A painter has a picture in mind before painting it, but does not yet understand it to exist. Then:

> And whatever is understood, exists in the understanding. And assuredly that, than which nothing greater can be conceived, cannot exist in the understanding alone. For, suppose it exists in the understanding alone: then it can be conceived to exist in reality; which is greater.
>
> — Anselm, *Proslogion*, ch. II, trans. Deane

In other words: if the greatest conceivable being existed only in the mind, you could conceive of something greater, namely the same being existing in reality. But then it would not be the greatest conceivable being after all. That is a contradiction. So it must exist in reality as well as in the mind.

This is a *reductio ad absurdum*: Anselm supposes the opposite of his conclusion and shows that the supposition leads to a contradiction.

In chapter III he goes further. A being that cannot even be *conceived* not to exist is greater than one that can. So God "cannot be conceived not to exist" (ch. III heading). Scholars disagree about whether the argument is in chapter II, in chapter III, or across both.

<!-- tab: Standard form and map -->
## Standard form

```sf
1. That than which nothing greater can be conceived exists in the understanding.
2. If that than which nothing greater can be conceived exists in the understanding but not in reality, then something greater than it can be conceived (because existing in reality is greater than existing in the understanding alone).
3. Nothing greater than that than which nothing greater can be conceived can be conceived.
C. Therefore, that than which nothing greater can be conceived exists in reality.
```

Dictionary:

- `U = "That than which nothing greater can be conceived exists in the understanding."`
- `R = "That than which nothing greater can be conceived exists in reality."`
- `G = "Something greater than that than which nothing greater can be conceived can be conceived."`

```sf
1. U
2. (U & ~R) ⊃ G
3. ~G
C. R
```

**Classification.** The argument is deductive and a priori. It is valid: from 3 and 2 by [modus tollens](modus-tollens), it is not the case that U is true and R is false; since U is true (premise 1), R must be true. A truth table confirms this. So anyone who rejects the conclusion must reject a premise.

Premise 3 follows from the definition, provided the description is coherent. Most of the debate is about premises 1 and 2. Commentators note that it is unclear exactly how Anselm's conclusion follows from his own steps, so this is one reconstruction among several. Premise 2 rests on the claim that existing in reality is "greater" than existing only in the mind. That claim is the main target of the objections.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. The greatest conceivable<br/>being exists in<br/>the understanding"] --> C["C. The greatest conceivable<br/>being exists in reality"]
  P2["2. If it existed only in<br/>the understanding, something<br/>greater could be conceived"] --> C
  P3["3. Nothing greater than it<br/>can be conceived<br/>(by definition)"] --> C
  GA["Gaunilo's island"] -.->|same form proves<br/>too much| C
  KA["Kant: existence is<br/>not a real predicate"] -.->|rejects| P2
  AQ["Aquinas: understanding<br/>the words is not enough"] -.->|rejects the step<br/>to reality| C
```
*Text alternative:* Premises 1–3 together support the conclusion. Gaunilo's island attacks the form of the argument as a whole. Kant rejects premise 2. Aquinas grants premise 1 but denies that the conclusion follows from understanding the words.

<!-- tab: Objections and replies -->
## Gaunilo: the lost island

The earliest objection came from Gaunilo, an eleventh-century monk of Marmoutier, in a reply called *In Behalf of the Fool*. He imagines an island "more excellent than all lands", lost somewhere in the ocean:

> If a man should try to prove to me by such reasoning that this island truly exists, and that its existence should no longer be doubted, either I should believe that he was jesting, or I know not which I ought to regard as the greater fool: myself, supposing that I should allow this proof; or him, if he should suppose that he had established with any certainty the existence of this island.
>
> — Gaunilo, *In Behalf of the Fool* §6, trans. Deane

Gaunilo's point is about the argument's *form*. An argument with exactly the same form "proves" that the most excellent island exists, which is absurd. The two arguments stand or fall together: if the island argument fails, something in the shared reasoning must fail too, even if we cannot yet say what. An argument used this way is called a *parody*.

*Reply:* Anselm answered that his reasoning applies only to "that than which a greater cannot be conceived", not to anything else. Much later, Alvin Plantinga (born 1932) developed the point. An island has no *intrinsic maximum*: however many palm trees it has, one more could always be added. Greatness for a being can have a maximum, for example knowing everything. So "the greatest conceivable island" may not name a coherent idea, while "the greatest conceivable being" does.

*Response:* critics such as Graham Oppy (2024) reply that more palm trees do not always make an island greater, and that greatness in islands involves trade-offs. They add that the parody can be rebuilt with something that *does* have a maximum, such as a perfect test score.

## Kant: existence is not a real predicate

Immanuel Kant (1724–1804) argued, in the *Critique of Pure Reason* (1781), that existence is not a "real predicate". A real predicate adds something to the concept of a thing, as "omnipotent" adds to "God". "Exists" does not; it only says that something answers to the concept:

> A hundred real dollars contain no more than a hundred possible dollars.
>
> — Kant, *Critique of Pure Reason*, "Of the Impossibility of an Ontological Proof of the Existence of God", trans. J. M. D. Meiklejohn

In other words: the concept of a hundred dollars is the same whether or not you have them in your pocket. Critics apply this to Anselm: if existing adds nothing to the concept of a thing, it is hard to see how existing in reality could make a being "greater", as premise 2 claims.

*Reply:* whether existence is a predicate is itself disputed, and Kant's claim has been defended and challenged since. Plantinga's modal version (see the Modal tab) does not rely on existence in general being a perfection; it relies instead on *necessary* existence being part of maximal greatness.

## Aquinas: knowing the meaning is not enough

Aquinas set out an Anselm-style argument as an objection to his own view, and rejected it:

> Yet, granted that everyone understands that by this word "God" is signified something than which nothing greater can be thought, nevertheless, it does not therefore follow that he understands that what the word signifies exists actually, but only that it exists mentally.
>
> — Aquinas, *Summa Theologiae* I q. 2 a. 1, Reply to Objection 2

In other words: Aquinas grants that the description is understood, so the being "exists mentally". What he denies is that this settles whether it exists in reality.

## Does it beg the question?

Some critics, such as William Rowe (1989), argue that ontological arguments [beg the question](begging-the-question): a premise can be accepted only by someone who already accepts the conclusion. Whether this applies to Anselm's premises is part of the debate.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** Deductive and a priori, so ask whether it is valid and sound.
2. **Check validity.** The reconstruction above is valid. Parodies such as Gaunilo's do not show it invalid; they claim that some premise in the shared form must be false.
3. **Test the premises.**
   - Premise 1: does understanding a description put the thing "in the understanding" in Anselm's sense? And does that tell us anything about reality? (Aquinas.)
   - Premise 2: is existing in reality greater than existing only in the mind? Is existence a property at all? (Kant.)
   - Is "that than which nothing greater can be conceived" a coherent idea? (Gaunilo, Plantinga's reply.)
4. **Check the reconstruction.** Anselm's text can be set out in more than one way. Ask whether a criticism targets Anselm or only one reconstruction of him.

The Explorer gives no verdict. Oppy reports a "fairly widespread consensus, even amongst theists," that no known ontological argument gives reasonable non-theists reason to believe. He also notes that no one has shown that no ontological argument could succeed.

<!-- version: Descartes -->
<!-- tab: The argument -->
## Context

René Descartes (1596–1650) gave his version in the fifth of his *Meditations on First Philosophy* (1641). He starts from ideas with "true and immutable natures", such as the idea of a triangle. You can work out properties of a triangle, such as that its angles equal two right angles, whether or not any triangle exists. Descartes argues that the idea of God is like this, and that existence belongs to its nature:

> the existence can no more be separated from the essence of God, than the idea of a mountain from that of a valley, or the equality of its three angles to two right angles, from the essence of a [rectilinear] triangle; so that it is not less impossible to conceive a God, that is, a being supremely perfect, to whom existence is awanting, or who is devoid of a certain perfection, than to conceive a mountain without a valley.
>
> — Descartes, *Meditations*, V, trans. John Veitch

In other words: God is defined as the being with every perfection. Existence is a perfection. So thinking of God as not existing is like thinking of a triangle whose angles do not add up to two right angles. (A "mountain without a valley" means an uphill slope with no downhill side.)

## Standard form

```sf
1. God has every perfection.
2. Existence is a perfection.
3. If God has every perfection and existence is a perfection, then God exists. (HP)
C. Therefore, God exists.
```

Dictionary:

- `P = "God has every perfection."`
- `E = "Existence is a perfection."`
- `X = "God exists."`

```sf
1. P
2. E
3. (P & E) ⊃ X
C. X
```

**Classification.** Deductive and a priori. It is valid ([modus ponens](modus-ponens)). Premise 3 only spells out what "every perfection" includes.

<!-- tab: Objections and replies -->
## Does premise 1 assume God exists?

Critics set out the main difficulty as a dilemma. If premise 1 says that God, an existing being, has every perfection, it already assumes God exists, so the argument cannot move an atheist or agnostic. If it says only that *by definition* God has every perfection, then the most that follows is that *by definition* God exists. That shows what the concept contains, not that anything answers to it.

Descartes raised a similar worry himself: perhaps God must exist only once we have *supposed* God has all perfections. His reply was that the idea of God is not one he made up. Like the idea of a triangle, it has a fixed nature that he discovers rather than invents.

## Kant: denying subject and predicate together

Kant called this version "Cartesian" and aimed his criticism partly at it. If you keep a triangle but deny that it has three angles, you contradict yourself. But if you reject the triangle together with its three angles, there is no contradiction. In the same way, "God does not exist" rejects God together with all God's properties, so it is not self-contradictory. Kant added that existence is not a real predicate, so it is not one of the perfections in premise 2.

*Reply:* Descartes's own position is that existence belongs to the *essence* of God, as having three angles belongs to the essence of a triangle. Whether that comparison holds is the point in dispute.

<!-- tab: Evaluating it -->
## How to evaluate it

1. Deductive, a priori and valid, so the debate is about the premises.
2. Is existence a perfection, or a property at all? (Premise 2; Kant.)
3. Does premise 1 describe a real being or only a definition? If only a definition, does the conclusion follow in the sense needed?
4. Is Descartes's comparison with the triangle a good one? (See [faulty analogy](faulty-analogy).)

It is now quite common to claim that Descartes was not offering an argument in these passages at all. That is a further question of interpretation.

<!-- version: Modal -->
<!-- tab: The argument -->
## Context

In the twentieth century, several philosophers, including Alvin Plantinga in *The Nature of Necessity* (1974), gave **modal** ontological arguments. "Modal" refers to the modes of truth: what is *possibly* true and what is *necessarily* true. These versions do not rely on existence being a perfection. Plantinga's version does not rely on existence in general being a perfection. It uses the idea of a **maximally great being**: one that exists *necessarily* and is essentially omnipotent, omniscient and morally perfect.

The key idea is that a necessary being could not exist merely by chance. Given a widely used system of modal logic (S5), if it is even possible that such a being exists, then it exists necessarily. That system can itself be challenged.

## Standard form

```sf
1. Possibly, God exists.
2. Necessarily, if God exists, then it is necessary that God exists.
C. Therefore, it is necessary that God exists.
```

Here "God" means a maximally great being. Premise 2 follows from what a maximally great being is: it would exist necessarily.

**Classification.** Deductive and a priori. Whether it is valid cannot be shown with the four logical operators ~, &, ∨ and ⊃. Checking it needs **modal logic**, the logic of "necessarily" and "possibly". In the widely used modal system called S5, the argument is valid. So the debate is about the premises, and above all about premise 1.

<!-- tab: Objections and replies -->
## The mirror argument

Critics point out that a parallel argument is just as valid in S5:

```sf
1. Possibly, God does not exist.
2. Necessarily, if God exists, then it is necessary that God exists.
C. Therefore, it is necessary that God does not exist.
```

Given premise 2 and S5, the two possibility premises cannot both be true. So the possibility premise is not as harmless as it looks: accepting "possibly, God exists" in this sense is accepting that God necessarily exists. Without some independent reason to prefer one possibility premise over the other, critics argue, the argument cannot persuade someone who does not already accept its conclusion.

*Reply:* Plantinga himself said that such arguments may not prove their conclusion, but can show that it is *rational* to accept it. A person who finds the possibility premise plausible on reflection may reasonably believe it. Defenders have also searched for independent reasons to favour the first premise.

<!-- tab: Evaluating it -->
## How to evaluate it

1. Deductive and a priori. Validity depends on modal logic (valid in S5).
2. Premise 2: does the concept of a maximally great being make sense? Can "necessary existence" be given a clear meaning?
3. Premise 1: what reason is there to accept "possibly, God exists" rather than "possibly, God does not exist"? Is the answer independent of the conclusion?
4. Ask what the argument is meant to do: persuade a non-believer, or show that belief is rational for someone who already finds the premise plausible?

The debate on these questions continues; the Explorer gives no verdict.

<!-- versions-end -->
## Related concepts
[God](god) · [Omnipotence](omnipotence) · [Cosmological arguments](cosmological-argument) · [Teleological arguments](teleological-argument) · [Valid and invalid](valid) · [Sound and unsound](sound) · [Begging the question](begging-the-question) · [Hidden premise](hidden-premise) · [Faulty analogy](faulty-analogy) · [Deductive and inductive arguments](deductive-vs-inductive)

## Sources
- Anselm, *Proslogion* (1077–78), chs II–III; Gaunilo, *In Behalf of the Fool* §6; Anselm's reply ch. III. Trans. Sidney Norton Deane, *St. Anselm: Proslogium; Monologium; An Appendix In Behalf Of The Fool By Gaunilo; And Cur Deus Homo* (Open Court, 1903). Internet Medieval Sourcebook (Fordham University). Public domain.
- Descartes, R., *Meditations on the First Philosophy* (1641), Meditation V, trans. John Veitch. Standard Ebooks, *Philosophical Works*. Public domain.
- Kant, I., *Critique of Pure Reason* (1781; 2nd edn 1787), Transcendental Dialectic, Book II, ch. III, §4, trans. J. M. D. Meiklejohn. Project Gutenberg. Public domain.
- Aquinas, T., *Summa Theologiae* I q. 2 aa. 1–2, trans. Fathers of the English Dominican Province (2nd edn 1920). New Advent. Public domain.
- Oppy, G., "Ontological Arguments", *Stanford Encyclopedia of Philosophy* (rev. 3 Jun 2024), §§1–2, 5–6, 8, 11–13. https://plato.stanford.edu/entries/ontological-arguments/
- Plantinga, A., *The Nature of Necessity* (1974), as reported in Oppy §§8, 11.
- Dates: *Stanford Encyclopedia of Philosophy* entries on Anselm, Aquinas, Descartes and Kant; *Encyclopaedia Britannica*, "Gaunilo"; Plantinga's birth year from D.-P. Baker (ed.), *Alvin Plantinga* (Cambridge University Press), introduction.
