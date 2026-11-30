---
id: descartes-dualism
title: Descartes's mind-body dualism
type: argument
units: [2]
section: philosophy-of-mind
status: drafted
related: [dualism, mind, physicalism, chalmers-zombie, ontological-argument, modus-ponens, valid, sound, hidden-premise, begging-the-question]
sources: [descartes-meditations-discourse, elisabeth-bohemia, sep-dualism, sep-qualia-knowledge, thinker-dates]
---

# Descartes's mind–body dualism

**René Descartes (1596–1650) argued that the mind is a thinking, non-physical substance, really distinct from the body, which is an extended, unthinking one.** This is *substance dualism* (see [dualism](dualism)). Descartes gave more than one argument for it. This entry sets out three: the conceivability argument, the argument from doubt and the divisibility argument. All three are deductive, so the question for each is whether it is [valid](valid) and [sound](sound).

Two terms are needed throughout. For Descartes, a **substance** is something that can exist by itself. The essence of mind is **thought**, which for him includes doubting, understanding, willing, imagining and perceiving. The essence of body is **extension**: taking up space, with size, shape and motion.

<!-- version: Conceivability -->
<!-- tab: The argument -->
## Context

In Meditation VI of his *Meditations on the First Philosophy* (1641), having argued earlier that God exists (see [the ontological argument](ontological-argument)), Descartes uses God's power to move from what he can *conceive* to what is *possible*.

## In Descartes's words

> because I know that all which I clearly and distinctly conceive can be produced by God exactly as I conceive it, it is sufficient that I am able clearly and distinctly to conceive one thing apart from another, in order to be certain that the one is different from the other [...]. And although I may, or rather, as I will shortly say, although I certainly do possess a body with which I am very closely conjoined; nevertheless, because, on the one hand, I have a clear and distinct idea of myself, in as far as I am only a thinking and unextended thing, and as, on the other hand, I possess a distinct idea of body, in as far as it is only an extended and unthinking thing, it is certain that I, [that is, my mind, by which I am what I am], is entirely and truly distinct from my body, and may exist without it.
>
> — Descartes, *Meditations*, VI, trans. John Veitch

In other words: whatever I can clearly and distinctly conceive apart, God could make exist apart. I can clearly and distinctly conceive my mind (thinking, unextended) apart from my body (extended, unthinking). So my mind could exist without my body, and is therefore a different thing from it.

<!-- tab: Standard form and map -->
## Standard form

```sf
1. If I clearly and distinctly conceive my mind apart from my body, then God can make my mind exist apart from my body.
2. I clearly and distinctly conceive my mind (a thinking, unextended thing) apart from my body (an extended, unthinking thing).
3. (HP) If God can make my mind exist apart from my body, then my mind is really distinct from my body.
C. Therefore, my mind is really distinct from my body.
```

Premise 1 applies Descartes's general principle (whatever I clearly and distinctly conceive, God can produce exactly as I conceive it) to this case.

Dictionary:

- `K = "I clearly and distinctly conceive my mind apart from my body."`
- `G = "God can make my mind exist apart from my body."`
- `D = "My mind is really distinct from my body."`

```sf
K ⊃ G, K, G ⊃ D ∴ D
```

The argument is [modus ponens](modus-ponens) twice, so it is valid. Note what it does *not* conclude: not that the mind ever does exist without the body, only that it is distinct and could.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. If I clearly conceive mind<br/>apart from body, God can<br/>make it exist apart"] --> C["C. My mind is really distinct<br/>from my body"]
  P2["2. I clearly and distinctly<br/>conceive mind apart<br/>from body"] --> C
  P3["3. (HP) If God can make it<br/>exist apart, it is<br/>really distinct"] --> C
  O1["Conceivability may not<br/>show possibility"] -.->|rejects| P1
  O2["Is the idea of mind<br/>really complete?"] -.->|questions| P2
```

<!-- tab: Objections and replies -->
## Does conceivability show possibility?

Premise 1 is Descartes's version of a principle that also drives the [zombie argument](chalmers-zombie): if something is conceivable (in a demanding sense), it is possible. That entry sets out the main objection, that some things seem conceivable but are not possible, and the replies to it. Descartes's version adds a further dependence: it rests on his earlier arguments that God exists (see the [ontological argument](ontological-argument)). A critic who rejects those arguments loses Descartes's guarantee for premise 1.

## Is my idea of mind complete?

Premise 2 says Descartes conceives his mind *only* as a thinking, unextended thing. A critic can grant that he conceives himself without thinking *about* his body, and still ask whether he has shown that his mind *is not* extended. Not noticing a property is different from conceiving that something lacks it. Descartes's reply is that his idea of mind is clear and distinct, and nothing about extension belongs to it.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it:** deductive.
2. **Check validity:** valid once the hidden premise is added.
3. **Test each premise:** premise 1 depends on God's guarantee and on the step from conceivability to possibility; premise 2 depends on whether Descartes's idea of mind is really complete. Most of the debate is here.
4. **Separate what is claimed from what is not:** the conclusion is that mind and body are distinct things. For Descartes, showing that they *could* exist apart is enough to show this; that the mind ever *does* exist without the body is not claimed.

<!-- version: Doubt -->
<!-- tab: The argument -->
## Context

In Part IV of the *Discourse on the Method* (1637), Descartes describes deciding to reject as false every opinion he could find the least ground to doubt. He found that he could suppose he had no body and that there was no world, but not that he did not exist while he was thinking.

## In Descartes's words

> I attentively examined what I was and as I observed that I could suppose that I had no body, and that there was no world nor any place in which I might be; but that I could not therefore suppose that I was not [...] I thence concluded that I was a substance whose whole essence or nature consists only in thinking, and which, that it may exist, has need of no place, nor is dependent on any material thing; so that “I,” that is to say, the mind by which I am what I am, is wholly distinct from the body
>
> — Descartes, *Discourse on the Method*, IV, trans. John Veitch

<!-- tab: Standard form and map -->
## Standard form

```sf
1. I can doubt that my body exists.
2. I cannot doubt that I exist (while I am thinking).
3. (HP) If one thing has a property that another lacks, they are not the same thing.
C. Therefore, I (my mind) am not the same thing as my body.
```

The reasoning: my body has the property *being something I can doubt exists*; I lack it. By premise 3, I am not my body. The argument is valid.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. I can doubt that<br/>my body exists"] --> C["C. I am not the same<br/>thing as my body"]
  P2["2. I cannot doubt<br/>that I exist"] --> C
  P3["3. (HP) Different properties,<br/>different things"] --> C
  O["Being doubted is not<br/>a real property"] -.->|rejects applying| P3
```

<!-- tab: Objections and replies -->
## Is *being doubted* a real property?

Premise 3 is a true principle for real properties, such as size or shape. The objection is that *being something I can doubt exists* is not a property of the thing itself but of my state of knowledge about it. Compare: a person may know that the morning star is a planet without knowing that the evening star is a planet, yet both are the planet Venus. What a person can or cannot doubt about a thing can differ even when the thing is one and the same. If so, premises 1 and 2 show something about Descartes's knowledge, not about the nature of mind and body, and the argument fails to support its conclusion.

A defender may reply that what Descartes's doubt really shows is that he can *conceive* of himself existing without a body. Read that way, the argument becomes the Conceivability version.

<!-- tab: Evaluating it -->
## How to evaluate it

The form is valid. The dispute is whether premise 3 can be applied to a property like *being doubted*. If it cannot, the argument equivocates between a real difference in things and a difference in what someone knows.

<!-- version: Divisibility -->
<!-- tab: The argument -->
## In Descartes's words

Later in Meditation VI, Descartes gives a second, shorter argument:

> there is a vast difference between mind and body, in respect that body, from its nature, is always divisible, and that mind is entirely indivisible. For in truth, when I consider the mind, that is, when I consider myself in so far only as I am a thinking thing, I can distinguish in myself no parts [...]; and although the whole mind seems to be united to the whole body, yet, when a foot, an arm, or any other part is cut off, I am conscious that nothing has been taken from my mind
>
> — Descartes, *Meditations*, VI, trans. John Veitch

He adds that willing, perceiving and conceiving are not *parts* of the mind: it is the same whole mind that wills, perceives and conceives.

<!-- tab: Standard form and map -->
## Standard form

```sf
1. Every body is divisible.
2. The mind is not divisible.
C. Therefore, the mind is not a body.
```

The argument is valid as it stands: if every body were divisible and the mind were a body, the mind would be divisible.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. Every body is<br/>divisible"] --> C["C. The mind is<br/>not a body"]
  P2["2. The mind is<br/>not divisible"] --> C
  O["Finding no parts may not<br/>show there are none"] -.->|questions| P2
```

<!-- tab: Objections and replies -->
## Is the mind really indivisible?

Descartes's evidence for premise 2 is that, considering himself as a thinking thing, he "can distinguish in [himself] no parts". The objection has the same shape as the one against the argument from doubt: failing to find parts by introspection does not show that there are none. The mind might have parts, or depend on a divisible brain, in ways introspection cannot reveal. A physicalist will also question whether premise 2 assumes what is to be proved, since if the mind *is* the brain, it is divisible (see [begging the question](begging-the-question)).

<!-- tab: Evaluating it -->
## How to evaluate it

The form is valid. Premise 1 is plausible for bodies as Descartes understood them. The argument stands or falls on premise 2, and on whether introspection is good evidence for it.

<!-- versions-end -->
## Mind–body interaction

All three arguments conclude that mind and body are distinct substances. Descartes also held that they are closely united and act on each other:

> I am not only lodged in my body as a pilot in a vessel, but that I am besides so intimately conjoined, and as it were intermixed with it, that my mind and body compose a certain unity.
>
> — Descartes, *Meditations*, VI, trans. John Veitch

That raises the **interaction problem**, which became the leading objection to dualism.

### Elisabeth's objection

In 1643 Princess Elisabeth of Bohemia (1618–1680) wrote to Descartes with a question:

> Given that the soul of a human being is only a thinking substance, how can it affect the bodily spirits, in order to bring about voluntary actions?
>
> — Elisabeth to Descartes, 6 May 1643, in Jonathan Bennett's version (earlymoderntexts.com)

(On the physiology of the time, the "bodily spirits" were components of the body that passed the soul's thoughts on and caused bodily movements.) Her reason: it seems that a thing is moved only by being pushed, and the ways of pushing require either contact or an extended thing doing the pushing. Descartes's mind has no extension. In a later letter she wrote that she "would find it easier to concede matter and extension to the soul than to concede that an immaterial thing could move and be moved by a body" (10 June 1643, Bennett's version).

Descartes replied that the union of mind and body is a basic notion of its own, understood through the senses and everyday life rather than by the intellect. He invited her to attribute "matter and extension to the soul" as a way of conceiving the union, while still holding that mind and body are distinct. Lisa Shapiro (2021) argues that his response "is not only evasive but opens up further issues", such as whether the union of mind and body is a third substance.

### Later forms of the objection

- **Causal closure and conservation:** if the mind moves the body, energy or causal power seems to enter the physical world from outside it, in apparent conflict with physical laws such as the conservation of energy. Dualists' replies are set out in [dualism](dualism); the argument from closure is discussed under [physicalism](physicalism).
- **A category mistake:** Gilbert Ryle (1900–1976) called Descartes's picture "the dogma of the Ghost in the Machine" and argued that it rests on "a category-mistake": the picture of the mind as an invisible, ghostlike thing inside the body rests on treating mind as belonging to the wrong logical category (see [physicalism](physicalism)).

## Related concepts
[Dualism](dualism) · [Mind, brain and consciousness](mind) · [Physicalism](physicalism) · [Chalmers's philosophical zombie](chalmers-zombie) · [The ontological argument](ontological-argument) · [Modus ponens](modus-ponens) · [Valid and invalid](valid) · [Sound and unsound](sound) · [Hidden premise](hidden-premise) · [Begging the question](begging-the-question)

## Sources
- Descartes, R., *Meditations on the First Philosophy* (1641), Meditation VI, and *Discourse on the Method* (1637), Part IV, trans. John Veitch. Standard Ebooks, *Philosophical Works*. Public domain. (Date of the *Discourse*: Descartes's preface to the *Meditations*.)
- *Correspondence between Descartes and Princess Elisabeth*, version by Jonathan Bennett (Early Modern Texts, 2017; earlymoderntexts.com): Elisabeth, 6 May and 10 June 1643; Descartes, 21 May and 28 June 1643. In copyright; short quotations.
- Shapiro, L., "Elisabeth, Princess of Bohemia", *Stanford Encyclopedia of Philosophy* (rev. 17 Aug 2021), §4.2.
- Robinson, H. and Weir, R., "Dualism", *Stanford Encyclopedia of Philosophy* (rev. 17 Oct 2025), §§2.4, 3.1, 3.3, 4.2 (substance; the interaction problem; conservation and closure; Ryle's "official doctrine"; the disembodiment argument).
- Nida-Rümelin, M. and O Conaill, D., "Qualia: The Knowledge Argument", *Stanford Encyclopedia of Philosophy* (rev. 1 Mar 2024), §4.8 (the morning star and evening star).
- Ryle, G., *The Concept of Mind* (1949), ch. 1, "Descartes' Myth" (MIT 24.09x excerpt). In copyright; short quotations. *Encyclopaedia Britannica*, "The Concept of Mind" (summary of Ryle's argument).
- Dates: *Stanford Encyclopedia of Philosophy* ("René Descartes"; "Elisabeth, Princess of Bohemia"); Wikipedia (Ryle; a second source still to be found).
