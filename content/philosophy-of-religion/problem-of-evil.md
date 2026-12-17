---
id: problem-of-evil
title: The problem of evil and suffering
type: argument
units: [2]
section: philosophy-of-religion
status: approved
related: [evil, god, omnipotence, omniscience, benevolence, good, valid, sound, modus-tollens, hidden-premise, deductive-vs-inductive, free-will, suffering]
sources: [hume-dialogues, sep-problem-of-evil, iep-logical-problem-of-evil, iep-evidential-problem-of-evil, aquinas-summa, augustine-privation, thinker-dates]
---

# The problem of evil and suffering

**The problem of evil asks how evil and suffering can exist if there is a God who is all-powerful, all-knowing and perfectly good.** It is one of the main arguments *against* the existence of God. Here "evil" is used in the philosophers' broad sense, covering all suffering as well as wrongdoing (see [evil](evil)). It includes **moral evil**, which results from the intentions or negligence of moral agents, such as murder, and **natural evil**, which does not, such as earthquakes and disease.

The problem is old. In the *Dialogues Concerning Natural Religion* (published 1779) by David Hume (1711–1776), the sceptic Philo states it in a form he attributes to Epicurus:

> EPICURUS's old questions are yet unanswered. Is he willing to prevent evil, but not able? then is he impotent. Is he able, but not willing? then is he malevolent. Is he both able and willing? whence then is evil?
>
> — Hume, *Dialogues Concerning Natural Religion*, Part X

The problem arises for God as described in classical theism: [omnipotent](omnipotence), [omniscient](omniscience) and perfectly good ([benevolent](benevolence)). It has two main forms. The **logical** problem claims that God and evil cannot both exist. The **evidential** problem claims only that the evil we find makes God's existence unlikely.

<!-- version: Logical -->
<!-- tab: The argument -->
## Context

In "Evil and Omnipotence" (1955), the Australian philosopher J. L. Mackie (1917–1981) argued that belief in God is not merely unsupported but "positively irrational", because the central claims of theism are inconsistent with one another. The claims are:

1. God is omnipotent.
2. God is omniscient.
3. God is perfectly good.
4. Evil exists.

A set of claims is inconsistent if a contradiction can be deduced from them, so they cannot all be true together. On their own, these four claims do not contradict each other. To get a contradiction, the argument needs further premises about what such a God would do: that an omnipotent being *could* prevent evil, an omniscient being would *know* about it, and a perfectly good being would *want* to prevent it.

<!-- tab: Standard form and map -->
## Standard form

One standard way to set out the argument:

```sf
1. If God exists, then God is omnipotent, omniscient, and morally perfect.
2. If God is omnipotent, then God has the power to eliminate all evil.
3. If God is omniscient, then God knows when evil exists.
4. If God is morally perfect, then God has the desire to eliminate all evil.
5. Evil exists.
6. If evil exists and God exists, then either God doesn't have the power to eliminate all evil, or doesn't know when evil exists, or doesn't have the desire to eliminate all evil.
C. Therefore, God doesn't exist.
```

Dictionary:

- `G = "God exists."`
- `O = "God is omnipotent."`
- `S = "God is omniscient."`
- `M = "God is morally perfect."`
- `P = "God has the power to eliminate all evil."`
- `K = "God knows when evil exists."`
- `D = "God has the desire to eliminate all evil."`
- `E = "Evil exists."`

```sf
1. G ⊃ ((O & S) & M)
2. O ⊃ P
3. S ⊃ K
4. M ⊃ D
5. E
6. (E & G) ⊃ ((~P ∨ ~K) ∨ ~D)
C. ~G
```

**Classification.** Deductive. It is valid, as a *reductio* shows: suppose God exists; then by premises 1–4 God has the power, the knowledge and the desire to eliminate all evil; but by premises 5 and 6 God lacks one of them. That is a contradiction, so God does not exist. A truth table confirms this. Whether the argument is sound is a further question. Many responses target premise 4.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. God would be omnipotent,<br/>omniscient, morally perfect"] --> C["C. God does<br/>not exist"]
  P23["2–3. So God could eliminate<br/>evil and would know of it"] --> C
  P4["4. A morally perfect being<br/>would want to eliminate<br/>all evil"] --> C
  P56["5–6. Evil exists, so God<br/>lacks power, knowledge<br/>or desire"] --> C
  FW["Free will defence:<br/>a greater good<br/>requires the risk of evil"] -.->|rejects| P4
  OM["Omnipotence = power<br/>to do the logically<br/>possible"] -.->|qualifies| P23
```
*Text alternative:* Premises 1–6 together support the conclusion that God does not exist. The free will defence rejects premise 4: a good being might allow evil for a greater good that requires it. Defining omnipotence as the power to do what is logically possible qualifies premise 2.

<!-- tab: Objections and replies -->
## Morally sufficient reasons

Premise 4 says a morally perfect being would want to eliminate *all* evil. But good people sometimes allow suffering for the sake of a greater good. A parent allows a child to have a painful vaccination to protect it from disease. If God could have a **morally sufficient reason** for allowing evil, premise 4 is false, and the argument fails.

To answer the *logical* problem, the theist need not show what God's reason actually is. It is enough to describe a reason that is *possible*. If God and evil could both exist, they are not inconsistent.

## Plantinga's free will defence

Alvin Plantinga (born 1932), in *God, Freedom, and Evil* (1974), gave the best-known response. He suggested this possible reason:

> (MSR1) God's creation of persons with morally significant free will is something of tremendous value.
>
> — Plantinga's reason, as stated by James R. Beebe, "Logical Problem of Evil", §4

Free will here means **libertarian** freedom: being able either to do an action or to refrain, without being determined by prior causes. Creatures with *morally significant* freedom must be able to choose wrongly. So God cannot both give them that freedom and guarantee that they never do wrong. That would be logically impossible, and [omnipotence](omnipotence) is usually understood as the power to do anything logically possible.

*Objection:* Mackie replied that God could have made people who always *freely* choose the good. There is nothing contradictory in someone freely choosing well on every occasion.

*Reply:* Plantinga agrees that such a world is possible. But whether people in it always choose well depends on them, not on God alone. If God *causes* them to choose well, they are not free. So God cannot guarantee such a world.

## Defence and theodicy

Plantinga calls his response a **defence**: it shows only that God and evil are consistent, without claiming to give God's actual reasons. A **theodicy** goes further and tries to explain why God in fact allows evil. Theodicies are discussed under the Evidential tab.

## Natural evil

The free will defence explains moral evil. Natural evil, such as disease and earthquakes, is not caused by human choices. Plantinga suggested that natural evil might ultimately be due to the free actions of supernatural beings. Another possible reason sometimes offered is that natural evil entered the world as part of the punishment for the first human sin. Many find such explanations hard to believe. But for the logical problem, defenders point out, a reason need only be *possible*.

```fig
file: lisbon-1755-engraving.jpg
alt: Engraving of a burning city seen across stormy water crowded with ships, with the banner Destruction de Lisbon.
caption: An engraving of the 1755 Lisbon earthquake, titled “Destruction de Lisbon”.
credit: Engraver unknown; via Wikimedia Commons. Public domain in Australia.
```

## Where the debate stands

James Beebe reports that "all parties admit" Plantinga's defence rebuts the logical problem as atheists formulated it in the mid-twentieth century. Mackie himself later conceded that the problem does not show that theism's central claims are logically inconsistent, though he doubted the defence offered "a real solution". Critics have raised problems for parts of the defence. One is a dilemma about heaven, where the redeemed are thought to be unable to sin. If they lack morally significant freedom, yet their existence is of great value, why was such freedom worth the cost on Earth? If they do have it, then God *can* create free beings who never do wrong. The debate has largely moved to the evidential problem.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** Deductive; valid.
2. **Find the hidden premises.** The four claims alone are consistent. What extra premises are needed for a contradiction, and are they true?
3. **Test premise 4.** Would a perfectly good being want to eliminate *all* evil, or only evil without a morally sufficient reason?
4. **Test the defence.** Is the reason it offers genuinely possible? Does it cover natural evil as well as moral evil?

<!-- version: Evidential -->
<!-- tab: The argument -->
## Context

The **evidential** problem accepts that God and evil may be logically consistent. It claims instead that evil, though consistent with God's existence, counts against it: it makes God's existence improbable. The best-known version is by William Rowe, in "The Problem of Evil and Some Varieties of Atheism" (1979).

Rowe focuses on particular cases of intense suffering that seem to serve no purpose. His first example:

> In some distant forest lightning strikes a dead tree, resulting in a forest fire.
>
> — Rowe (1979), as quoted by Nick Trakakis, "The Evidential Problem of Evil", §2.c.i

A fawn is trapped in the fire and suffers for several days before it dies. Rowe's second example is a girl who is murdered. Rowe asks what greater good could require suffering like this.

<!-- tab: Standard form and map -->
## Standard form

Rowe's argument, in paraphrase:

```sf
1. There exist instances of intense suffering that an omnipotent, omniscient being could have prevented without losing some greater good or allowing some evil equally bad or worse.
2. If an omnipotent, omniscient, wholly good being exists, then there are no such instances of suffering.
C. Therefore, there does not exist an omnipotent, omniscient, wholly good being.
```

Dictionary:

- `S = "There exist instances of intense suffering that an omnipotent, omniscient being could have prevented without losing some greater good or allowing some evil equally bad or worse."`
- `G = "An omnipotent, omniscient, wholly good being exists."`

```sf
1. S
2. G ⊃ ~S
C. ~G
```

**Classification.** The argument itself is deductive and valid: premise 1 denies the consequent of premise 2 (`S` is equivalent to `~~S`), so it is a [modus tollens](modus-tollens). Most of the debate concerns premise 1, and premise 1 is supported *inductively*:

```sf
1. No good that we know of justifies God in permitting the fawn's suffering.
C. Therefore, probably no good at all justifies God in permitting it.
```

The philosopher Stephen Wykstra (1996) calls this a **"noseeum" inference**: from "we can't see one" to "there isn't one".

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  E["No good we know of<br/>justifies the fawn's<br/>suffering"] -->|inductive| P1["1. There is suffering God could<br/>prevent without losing a<br/>greater good"]
  P1 --> C["C. God does<br/>not exist"]
  P2["2. If God exists, there is<br/>no such suffering"] --> C
  ST["Sceptical theism"] -.->|rejects the<br/>inductive step| P1
  TH["Theodicies"] -.->|offer goods<br/>that may justify it| P1
```
*Text alternative:* An inductive step from "no good we know of" supports premise 1. Premises 1 and 2 together support the conclusion. Sceptical theism rejects the inductive step; theodicies propose goods that might justify the suffering, against premise 1.

<!-- tab: Objections and replies -->
## Sceptical theism

**Sceptical theists**, such as Wykstra (1984), reject the noseeum inference. If God exists, God's knowledge vastly exceeds ours. So we should *not* expect to see God's reasons for allowing a particular evil. Our failing to see them is then weak evidence that there are none. Plantinga makes a similar point: why suppose that the theist would be the first to know God's reasons?

*Reply:* Rowe replies that a loving parent, and so a loving God, would have strong reason to help us understand, at least in part, the goods for which we suffer. William Alston also conceded that the comparison with a parent whose reasons a small child cannot grasp has loopholes that can be exploited in this way.

## Theodicies

A theodicy offers reasons God might actually have. Each of the main types answers some evils better than others, so each is followed by the objections critics raise.

**Soul-making.** John Hick (1922–2012), in *Evil and the God of Love* (1966), argued that humans are created unfinished. On his view, the world is designed as a place where people, through their own free choices, can grow spiritually and become fit for communion with God. A world of suffering, trials and temptations is better suited to this "soul-making" than a world of constant pleasure. Someone who has become good by facing and mastering temptation is, Hick argued, good "in a richer and more valuable sense" than someone created good from the start. He called this an "Irenaean" theodicy.

*Objections:* critics ask why growth of character should need suffering as terrible as terminal illness or genocide. Soul-making also seems to say nothing about animal pain, or about young children who suffer and die before they can grow through it. And the world seems poorly arranged for the purpose: some people die young, some suffer too much to develop, and some live lives of ease with no challenge at all.

**Free will.** Libertarian free will is of great value. Since a free action cannot be caused by anything outside the agent, not even God can make someone *freely* do what is right. So it is better that God creates agents who are free, even though some will misuse their freedom, than agents who are not.

*Objections:* most people think we *should* intervene to stop a murder, so the value of freedom does not show that it must never be interfered with. Free will need not include the power to do great harm to others. And many evils, such as earthquakes and diseases, are not caused by anyone's choices.

*Reply:* Richard Swinburne (1988), who holds that "the required theodicy can be provided", argues that how valuable freedom is depends on the range of choices it covers. A world in which no one could seriously harm or help anyone else would be a "toy world", with little real responsibility for others.

**Natural laws.** Bruce Reichenbach (1976) argued as follows. Effective action needs a world in which events happen regularly. Events are regular only if they are governed by natural laws. Laws that operate regularly will sometimes harm people, as when an earthquake strikes. So natural evils come with natural laws, and a world without such laws would be much worse. Swinburne adds that experience of natural evil teaches us how to cause or prevent harm, which gives our free choices their weight.

*Objections:* an occasional miracle would not make effective action impossible, and many of the worst disasters could have been prevented without anyone noticing. Which evils a world contains also depends on its starting conditions and on exactly which laws it has: a world with the same physics could have had no carnivores, or pains that switch off once they serve no purpose. And this theodicy does not explain moral evil.

**Heavenly good.** Marilyn McCord Adams (1999) argued that the vision of God is an incommensurable good: one so great that no earthly good or evil can be weighed against it. This is offered as an answer to the hardest cases, horrendous evils.

**Evil as privation.** Augustine of Hippo (354–430) held that evil is not a thing God created but a lack or loss of good, as disease is a lack of health. On this view everything God creates is good, and evil arises when something falls short of the good it should have. Critics reply that this explains what evil *is* rather than why God allows it, and that some evils, such as pain, seem to be real experiences, not mere absences. See [evil](evil).

## Where the debate stands

Trakakis concludes that it may be premature to declare any side the winner, and that Rowe's argument is harder to refute than is often thought.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it.** A valid deductive argument whose key premise rests on an inductive inference.
2. **Test the inductive step.** Is "no good that we know of" good evidence for "no good at all"? What would we expect to see if God existed?
3. **Test the theodicies.** Does each one cover the cases (the fawn, the girl), or only some evils?
4. **Weigh the evidence.** Is evil the only evidence that bears on God's existence? How should it be weighed against arguments for God, such as the [ontological](ontological-argument), [cosmological](cosmological-argument) and [teleological](teleological-argument) arguments?

<!-- versions-end -->
## Related concepts
[Evil](evil) · [God](god) · [Omnipotence](omnipotence) · [Omniscience](omniscience) · [Benevolence](benevolence) · [Good](good) · [Valid and invalid](valid) · [Sound and unsound](sound) · [Modus tollens](modus-tollens) · [Hidden premise](hidden-premise) · [Deductive and inductive arguments](deductive-vs-inductive) · [Free will](free-will) · [Suffering](suffering)

## Sources
- Hume, D., *Dialogues Concerning Natural Religion* (1779), Part X. Project Gutenberg. Public domain.
- Tooley, M., "The Problem of Evil", *Stanford Encyclopedia of Philosophy* (rev. 3 Mar 2015), §§1.1–1.3, 3.2, 4, 5.1, 7. https://plato.stanford.edu/entries/evil/
- Beebe, J. R., "Logical Problem of Evil", *Internet Encyclopedia of Philosophy*, §§1–10. https://iep.utm.edu/evil-log/
- Trakakis, N., "The Evidential Problem of Evil", *Internet Encyclopedia of Philosophy*, §§1–4, 6. https://iep.utm.edu/evil-evi/
- Mackie, J. L., "Evil and Omnipotence", *Mind* 64 (1955), pp. 200–212; Plantinga, A., *God, Freedom, and Evil* (1974); Rowe, W. L., "The Problem of Evil and Some Varieties of Atheism", *American Philosophical Quarterly* 16 (1979); Hick, J., *Evil and the God of Love* (1966). All as reported in the IEP and SEP entries above.
- Dates: Mackie, *Australian Dictionary of Biography*; Hick, *Internet Encyclopedia of Philosophy*; Plantinga, D.-P. Baker (ed.), *Alvin Plantinga* (Cambridge University Press), introduction; Augustine, *Stanford Encyclopedia of Philosophy* (see the `evil` entry).
