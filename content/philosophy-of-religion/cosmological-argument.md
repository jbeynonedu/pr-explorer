---
id: cosmological-argument
title: Cosmological arguments
type: argument
units: [2]
section: philosophy-of-religion
status: checked
related: [god, ontological-argument, teleological-argument, composition-division, valid, sound, modus-ponens, hidden-premise, deductive-vs-inductive]
sources: [aquinas-summa, hume-dialogues, sep-cosmological-argument, thinker-dates]
---

# Cosmological arguments

**Cosmological arguments reason from facts about the world, such as change, causes and dependence, to a first cause or necessary being.** There is no single cosmological argument but a family of them. Most versions start from experience: like the [teleological](teleological-argument) argument, they are *a posteriori*, while the [ontological](ontological-argument) argument is *a priori*. (Some versions, such as the one Demea defends in the *Dialogues Concerning Natural Religion* of David Hume (1711–1776), have been presented as a priori.) Most are set out deductively, though some philosophers give inductive versions, on which the argument makes God's existence more probable as part of a wider case.

The arguments have a long history across traditions. A version appears in the *Laws* of Plato (429?–347 BCE). Arabic philosophers such as Ibn Sina (c. 980–1037) developed an argument from contingency, later taken up by Thomas Aquinas (c. 1225–1274). Muslim theologians developed an argument from the impossibility of an infinite past, now called the **kalām** argument. A short version, from dependence, also appears in the Indian Nyāya tradition.

This entry sets out three versions. They are worth keeping apart, because an objection to one may not touch another.

| Version | Starts from | Concludes |
| --- | --- | --- |
| Aquinas (Ways 1–3) | motion, causes, things that can cease to exist | a first mover, first cause, necessary being |
| Kalām | the universe began to exist | the universe has a cause |
| Leibniz | the principle of sufficient reason | a necessary being outside the universe |

<!-- version: Aquinas -->
<!-- tab: The argument -->
## Context

In the *Summa Theologiae* (1265–1274), Aquinas gave "five ways" to show that God exists. The first three are cosmological. (The fifth is a [teleological argument](teleological-argument).) Here is the second, from efficient causes. An efficient cause is what brings something about, as a builder brings about a house.

> In the world of sense we find there is an order of efficient causes. There is no case known (neither is it, indeed, possible) in which a thing is found to be the efficient cause of itself; for so it would be prior to itself, which is impossible. Now in efficient causes it is not possible to go on to infinity [...]. Therefore it is necessary to admit a first efficient cause, to which everyone gives the name of God.
>
> — Aquinas, *Summa Theologiae* I q. 2 a. 3, trans. Fathers of the English Dominican Province (1920)

In other words: we observe that things in the world are caused by other things. Nothing causes itself. The chain of causes cannot go back forever. So there is a first cause, which is God.

The first way runs the same way for motion (change): "as the staff moves only because it is put in motion by the hand". The third way starts from things that can come into existence and cease to exist, and concludes that there is a being whose existence "is necessary".

**Not a chain in time.** On a common reading, Aquinas is not arguing that the universe had a beginning. His chains are *essentially ordered*: each link depends on the one above it *right now*, as the staff moves the stone only while the hand moves the staff. The first cause is a *sustaining* cause, which Aquinas thought compatible with a universe that had always existed. The kalām argument (next tab) is different: its chain runs back in time.

<!-- tab: Standard form and map -->
## Standard form

```sf
1. Some things in the world are caused.
2. Nothing is the cause of itself.
3. If some things are caused and nothing is the cause of itself, then either the chain of causes goes on to infinity or there is a first cause.
4. The chain of causes does not go on to infinity.
IC. Therefore, there is a first cause. (1–4)
5. If there is a first cause, then God exists. (HP)
C. Therefore, God exists. (IC, 5)
```

Dictionary:

- `S = "Some things in the world are caused."`
- `N = "Nothing is the cause of itself."`
- `I = "The chain of causes goes on to infinity."`
- `F = "There is a first cause."`
- `G = "God exists."`

```sf
1. S
2. N
3. (S & N) ⊃ (I ∨ F)
4. ~I
IC. F
5. F ⊃ G
C. G
```

**Classification.** Deductive and a posteriori (premise 1 comes from experience). It is valid: premises 1–3 give "infinite chain or first cause"; premise 4 rules out the first option; and modus ponens takes IC and premise 5 to C. Aquinas does not state premise 5; his "everyone gives the name of God" stands in for it. It is a [hidden premise](hidden-premise).

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P12["1–2. Some things are caused;<br/>nothing causes itself"] --> IC["IC. There is a<br/>first cause"]
  P3["3. Either an infinite chain<br/>or a first cause"] --> IC
  P4["4. No infinite chain<br/>of causes"] --> IC
  IC --> C["C. God exists"]
  P5["5. (HP) If there is a first<br/>cause, God exists"] --> C
  RG["Infinite regress<br/>is possible"] -.->|rejects| P4
  GG["Gap to God"] -.->|rejects| P5
```
*Text alternative:* Premises 1–4 support the intermediate conclusion that there is a first cause. With the hidden premise 5, this supports the conclusion. One objection rejects premise 4; the "gap to God" objection rejects premise 5.

<!-- tab: Objections and replies -->
## Why can't the chain go on forever?

Critics ask why an infinite chain of causes is impossible. Defenders reply that Aquinas's point concerns essentially ordered series, in which each link acts only because the one above it acts, like the staff moved by the hand. Without a first cause, they argue, nothing in the series would act at all. Whether such a series could nonetheless be infinite is still debated.

## What caused God?

A natural question is: if everything has a cause, what caused God? The argument does not, however, claim that *everything* has a cause. Its premises concern things in the world that *are* caused, or that can cease to exist. Aquinas's first cause is, by definition, not caused by anything. Critics reply that this raises a different question: why should the chain stop at God rather than at something else, such as the universe itself? Bede Rundle (2004), for example, argues that matter and energy might themselves be the uncaused, necessary being.

## The gap to God

Even if the argument shows that there is a first cause or necessary being, a further step is needed to show that it is God: all-powerful, all-knowing, perfectly good, and a person. This is premise 5. William Rowe (1975), following Kant, divides the argument into two parts: first, that there is a first cause or necessary being; second, that this being is God. The second part needs its own argument, and even then it is a further question which religion's God it is. Some defenders try to derive God's attributes from the idea of a necessary first cause; others treat the cosmological argument as one part of a larger case for God's existence.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** Deductive and a posteriori.
2. **Check validity.** Valid as reconstructed, once the hidden premise is added.
3. **Test the premises.**
   - Premise 4: is an infinite chain impossible? Does it matter whether the chain is in time or essentially ordered?
   - Premise 5: does a first cause have to be God? (The gap to God.)
4. **Check the reconstruction.** Make sure the objection you use fits the version: an infinite past is a problem for the kalām argument, not necessarily for Aquinas.

<!-- version: Kalām -->
<!-- tab: The argument -->
## Context

The kalām argument takes its name from *kalām*, the tradition of Islamic theologians who used reasoned argument to support their beliefs. Al-Ghāzāli (1058–1111) argued that everything that begins to exist needs a cause; that the world is a series of events in time; that an actual infinite is impossible, so the series had a beginning; and so the world has a cause, called Allah or God. The argument passed into Christian thought through Bonaventure (1221–1274). In recent decades it has been defended by William Lane Craig (1979).

## Standard form

Craig's version:

```sf
1. Everything that begins to exist has a cause of its existence.
2. The universe began to exist.
C. Therefore, the universe has a cause of its existence.
```

Dictionary:

- `B = "The universe began to exist."`
- `K = "The universe has a cause of its existence."`

Premise 1 is general, so symbolising it with our operators needs a step: applied to the universe, it says `B ⊃ K`.

```sf
1. B ⊃ K
2. B
C. K
```

**Classification.** Deductive, and valid ([modus ponens](modus-ponens)). Premise 2 is supported in two ways: by philosophical arguments against an infinite past, and by scientific evidence. A further argument (below) is needed to show that the cause is a person, and God.

<!-- tab: Objections and replies -->
## Is premise 1 true?

Craig holds that premise 1 rests on the intuition that something cannot come from nothing. Critics such as Graham Oppy (2006) and Wes Morriston (2000) reply that it is neither obvious nor known *a priori*. Some critics point to quantum events, which seem to happen without a determining cause. Craig replies that not all physicists agree that such events are uncaused, and that being unable to predict an event is not the same as its having no cause. Morriston questions this reply. Whether it succeeds depends on deeper questions about how quantum indeterminacy should be understood.

## Could the past be infinite?

One argument for premise 2 of the kalām argument runs:

```sf
1. An actual infinite cannot exist.
2. A beginningless temporal series of events is an actual infinite.
C. Therefore, a beginningless temporal series of events cannot exist.
```

Craig supports the first premise of this sub-argument with puzzles. Imagine a library with an actually infinite number of red books and an actually infinite number of black books, one black book for every red one. It would contain as many red books as books in total, and removing books would not make the collection smaller. He argues that such results are absurd in reality.

*Reply:* critics answer that modern set theory treats actual infinities as consistent. It was noticed centuries ago that there are as many square numbers as whole numbers (pair 1 with 1, 2 with 4, 3 with 9, and so on). What looks absurd may only be unfamiliar.

## The Big Bang

Craig and others also appeal to Big Bang cosmology, on which the universe began about 13.8 billion years ago. Critics such as Adolf Grünbaum (1994) reply that, on general relativity, the Big Bang is not an event at all, since there was no earlier time and no space in which it happened, so it may not be the kind of thing that needs a cause. Stephen Hawking (1988) suggested that the universe may have no boundary in time, and so no beginning that needs a cause. Defenders respond by broadening the notions of "event" and "cause". The scientific debate continues.

## Who or what is the cause?

Hawking also asked "Who created God?" Theists answer that premise 1 applies only to what *begins* to exist, so it does not ask for a cause of God, who on their view has no beginning. Defenders argue further that the cause must be personal. Since there were no earlier physical events or laws to explain the beginning, they say, the explanation must lie in the intentional action of an agent. Critics such as Morriston question whether this step works, and it faces the same gap-to-God questions as Aquinas's argument.

<!-- tab: Evaluating it -->
## How to evaluate it

1. Deductive and valid, so the debate is about the two premises.
2. Premise 1: is it an *a priori* truth, a generalisation from experience, or neither? Does it apply to the universe as a whole?
3. Premise 2: are the philosophical arguments against an infinite past successful? What exactly does the scientific evidence show?
4. The conclusion: what more is needed to reach God?

<!-- version: Leibniz -->
<!-- tab: The argument -->
## Context

Gottfried Wilhelm Leibniz (1646–1716) based his argument on the **principle of sufficient reason**: nothing is true or exists without a sufficient reason why it is so and not otherwise (*Monadology* §32, 1714). Things in the universe are **contingent**: each might not have existed. Leibniz argued that the sufficient reason for the whole series of contingent things cannot lie inside the series. It must lie outside it, in a **necessary being**, one that cannot fail to exist. This, he held, is God (*Monadology* §§36–38).

## Standard form

A modern reconstruction of this line of argument:

```sf
1. Every contingent being has an explanation of its existence.
2. The universe (the whole collection of contingent beings) is contingent.
3. If the universe is contingent and every contingent being has an explanation, then the universe has an explanation of its existence.
4. If the universe has an explanation of its existence, then that explanation is a necessary being outside it.
C. Therefore, a necessary being exists outside the universe.
```

Dictionary:

- `E = "Every contingent being has an explanation of its existence."`
- `U = "The universe is contingent."`
- `X = "The universe has an explanation of its existence."`
- `N = "A necessary being exists outside the universe."`

```sf
1. E
2. U
3. (U & E) ⊃ X
4. X ⊃ N
C. N
```

**Classification.** Deductive and valid. The debate is about premise 1 (the principle of sufficient reason) and premise 2 (whether the universe as a whole is contingent).

<!-- tab: Objections and replies -->
## The universe is just there

Bertrand Russell (1872–1970), in a debate with the philosopher Frederick Copleston (1948), denied that the universe needs an explanation at all. It is, in his words, "just there, and that's all". Following Hume, he argued that we get the idea of a cause from observing particular things, so we cannot ask for the cause of the universe as a whole. This rejects premise 1 as applied to the universe.

*Reply:* Robert Koons (1997) answers that we need not have experienced every kind of thing to know that a contingent thing needs an explanation, just as we know a dropped ball will fall without having seen that exact case. Morriston responds that the universe is very unlike the ordinary things from which we learn about causes. Defenders answer that the universe and its contents share the feature that matters: both are contingent.

A separate objection targets the principle of sufficient reason itself. Peter van Inwagen (1983) argues that it must be rejected: whatever explained the whole collection of contingent truths could be neither contingent nor necessary.

## The fallacy of composition

Russell also charged the argument with the [fallacy of composition](composition-division): reasoning from a property of the parts (each is contingent) to the same property of the whole (the universe is contingent).

*Reply:* composition is not always a fallacy; it depends on the property. A wall made entirely of clay bricks is itself made of clay. Defenders argue that contingency is such a property: if every contingent thing ceased to exist, so would the universe.

## Explaining the parts explains the whole

In Hume's *Dialogues Concerning Natural Religion* (published 1779), the character Cleanthes argues that once each part has been explained, nothing is left over to explain:

> Did I show you the particular causes of each individual in a collection of twenty particles of matter, I should think it very unreasonable, should you afterwards ask me, what was the cause of the whole twenty. This is sufficiently explained in explaining the cause of the parts.
>
> — Hume, *Dialogues Concerning Natural Religion*, Part IX

*Reply:* Rowe argued that explaining each member of a series by an earlier member does not explain why there are any such beings at all, rather than none.

<!-- tab: Evaluating it -->
## How to evaluate it

1. Deductive and valid, so focus on the premises.
2. Premise 1: is the principle of sufficient reason true? Is it known, or assumed?
3. Premise 2: is the move from parts to whole fallacious here, or justified for this property? (See [composition and division](composition-division).)
4. Cleanthes's challenge in Hume's *Dialogues* (Part IX): can there be a being whose non-existence "implies a contradiction"? If not, is "necessary being" coherent?
5. As with every version: does a necessary being have to be God?

<!-- versions-end -->
The Explorer gives no verdict. Most discussions hold that, even if a cosmological argument succeeds, more must be said to show that the first cause or necessary being has the attributes of God; some defenders argue that those attributes follow (see the gap to God, in the Aquinas tab).

## Related concepts
[God](god) · [Ontological arguments](ontological-argument) · [Teleological arguments](teleological-argument) · [Composition and division](composition-division) · [Valid and invalid](valid) · [Sound and unsound](sound) · [Modus ponens](modus-ponens) · [Hidden premise](hidden-premise) · [Deductive and inductive arguments](deductive-vs-inductive)

## Sources
- Aquinas, T., *Summa Theologiae* I q. 2 a. 3, trans. Fathers of the English Dominican Province (2nd edn 1920). New Advent. Public domain.
- Hume, D., *Dialogues Concerning Natural Religion* (1779), Part IX. Project Gutenberg. Public domain.
- Reichenbach, B., "Cosmological Argument", *Stanford Encyclopedia of Philosophy* (rev. 1 Jul 2026), §§1–2, 4, 5.1–5.5, 8, 10, including Craig's formulation of the kalām argument (§8), Russell's words from the 1948 debate (§5.2) and Leibniz's *Monadology* §§32–38 (§1). https://plato.stanford.edu/entries/cosmological-argument/
- Dates: *Stanford Encyclopedia of Philosophy* entries "Cosmological Argument" (Ibn Sina, al-Ghāzāli, Bonaventure), "Thomas Aquinas", "Gottfried Wilhelm Leibniz" and "Bertrand Russell".
