---
id: chalmers-zombie
title: Chalmers's philosophical zombie
type: argument
units: [2]
section: philosophy-of-mind
status: approved
related: [mind, physicalism, dualism, jackson-qualia, descartes-dualism, artificial-intelligence, valid, sound, begging-the-question]
sources: [chalmers-2003, chalmers-1995, sep-zombies, sep-functionalism, sep-dualism, thinker-dates]
---

# Chalmers's philosophical zombie

**A philosophical zombie is an imagined being exactly like a human in every physical respect, but with no conscious experience at all.** The Australian philosopher David Chalmers (born 1966) argued that zombies are conceivable, that what is conceivable is possible, and that if zombies are possible, consciousness is not physical. This **zombie argument** is one of the main arguments against [physicalism](physicalism).

<!-- tab: The argument -->
## Context

Chalmers distinguished the "easy" problems of consciousness, which concern functions, from the "hard problem" of experience (see [Mind, brain and consciousness](mind)). The zombie argument is one of his main arguments that consciousness is not physical. He set it out at length in *The Conscious Mind* (1996).

The idea did not begin with Chalmers. Similar beings were discussed in the 1970s, including an "imitation man" (1970) whose brain states matched ours but who felt no pains and saw no colours, and Robert Kirk (1974) put forward zombies as a counterexample to physicalism. Chalmers's contribution was the most systematic use of the idea, and a detailed defence of the step from conceivability to possibility.

## The zombie

> Such a system might be a zombie: a system that is physically identical to a conscious being but that lacks consciousness entirely. [...] These systems will look identical to a normal conscious being from the third-person perspective: in particular, their brain processes will be molecule-for-molecule identical with the original, and their behavior will be indistinguishable. But things will be different from the first-person point of view. [...] And there is nothing it is like to be a zombie.
>
> — Chalmers, "Consciousness and its Place in Nature" (2002), §3 ("The Conceivability Argument")

A zombie twin of you would say it was conscious, describe its "experiences" and argue about consciousness, just as you do. The difference is entirely on the inside, where, for the zombie, there is nothing.

Chalmers does not claim that zombies exist, or even that they could exist given the laws of nature in our world. His claim is that they *could have existed*, perhaps in a very different universe: that a zombie world is **metaphysically possible**.

<!-- tab: Standard form and map -->
## Standard form

Chalmers gives the argument "in its simplest form" in his own words:

```sf
1. It is conceivable that there be zombies.
2. If it is conceivable that there be zombies, it is metaphysically possible that there be zombies.
3. If it is metaphysically possible that there be zombies, then consciousness is nonphysical.
C. Consciousness is nonphysical.
```

Dictionary:

- `K = "It is conceivable that there be zombies."`
- `M = "It is metaphysically possible that there be zombies."`
- `N = "Consciousness is nonphysical."`

```sf
K, K ⊃ M, M ⊃ N ∴ N
```

The argument uses [modus ponens](modus-ponens) twice, so it is [valid](valid). The debate is over premises 1 and 2.

**Why premise 3?** If a world could be physically identical to ours and yet contain no consciousness, then fixing all the physical facts does not fix the facts about consciousness. Consciousness must be something further. Chalmers puts it this way, borrowing another philosopher's image: if God could have created a zombie world, then "after creating the physical processes in our world, he had to do more work to ensure that it contained consciousness" (§3). The conclusion is usually developed as a form of property dualism (see [dualism](dualism)).

**Conceivability and possibility.** Premise 2 states a principle used by several arguments in this section: if something is conceivable (in a demanding sense: coherently imaginable, with no contradiction appearing even on reflection), then it is possible. The conceivability argument of René Descartes (1596–1650) relies on a version of it (see [Descartes's mind–body dualism](descartes-dualism)). This entry is where the principle is discussed.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. Zombies are<br/>conceivable"] --> C["C. Consciousness is<br/>nonphysical"]
  P2["2. If conceivable,<br/>then possible"] --> C
  P3["3. If zombies are possible,<br/>consciousness is nonphysical"] --> C
  O1["Zombies are not really<br/>conceivable"] -.->|rejects| P1
  O2["Conceivability does not<br/>entail possibility"] -.->|rejects| P2
  O3["Phenomenal concepts<br/>explain the illusion"] -.->|rejects| P2
```

<!-- tab: Objections and replies -->
## Are zombies really conceivable? (premise 1)

It is easy to *say* *physical duplicate with no experience*. The question is whether we can really conceive of it coherently. Daniel Dennett (1942–2024) argued that zombies are not really conceivable: if we paid full attention to everything a physical duplicate of a person would involve, including all its functions, it would no longer seem that it could lack experience. On this view, zombies seem possible only because we imagine something far simpler than a real duplicate.

*Reply:* Chalmers holds that zombies are conceivable in a strong, "positive" sense: we can coherently imagine them, and no contradiction appears even on careful reflection. He also recognises that this intuition cannot simply be relied on. Kirk adds that those who claim zombies are conceivable must give reasons, since the claim could turn out to be mistaken.

## Does conceivability show possibility? (premise 2)

Many identities are discovered by investigation, not by reflection: that water is H₂O was found out by chemistry. Before the discovery, it seemed conceivable that water was not H₂O; yet, given that water *is* H₂O, it is not possible that water is something else. Conceivability concerns what we can know or imagine; possibility concerns how things could be. On this view, the identity of consciousness with brain processes could be like the identity of water with H₂O: necessary, but not knowable by reflection, so zombies would be conceivable but impossible.

*Reply:* Chalmers answers with a distinction between two senses of conceivability and possibility (using "two-dimensional semantics"). In the water case, what we really conceive is a world where some *other* watery-seeming stuff fills the rivers. But in the case of consciousness, Chalmers argues, there is no gap between seeming and being: anything that *feels* conscious is conscious. So the water analogy does not carry over. Chalmers presents his opponents with a dilemma: either the argument works, or a view called Russellian monism is true, on which consciousness is built into the basic nature of the physical world. Whether this reply succeeds is still disputed.

## Phenomenal concepts (premise 2)

A related physicalist reply says that we think about our experiences using special **phenomenal concepts**, first-person ways of picking out experiences that are quite unlike the third-person concepts of science. Because the two kinds of concept are so different, zombies *seem* possible even if conscious states just are physical states. The same strategy is used against the knowledge argument of Frank Jackson (born 1943) (see [Jackson's epiphenomenal qualia](jackson-qualia)).

*Reply:* Chalmers argues that the strategy faces a dilemma. Either the special features of phenomenal concepts can themselves be explained physically, in which case a zombie would have them too and they cannot explain the difference between us and zombies; or they cannot be explained physically, in which case something nonphysical has come back in.

## Mental causation

If consciousness is something further than the physical, and the physical world is causally closed, then consciousness seems to make no difference to what happens: your zombie twin says and does everything you do. This seems to push the friend of zombies towards parallelism or epiphenomenalism (see [dualism](dualism) and [Jackson's epiphenomenal qualia](jackson-qualia)). Not necessarily, though: they may instead be interactionists who deny that our world is physically closed, or adopt a form of panpsychism. Chalmers has since expressed a preference for substance dualism over property dualism.

<!-- tab: Evaluating it -->
## How to evaluate it

1. **Classify it:** deductive.
2. **Check validity:** valid (two applications of modus ponens).
3. **Test each premise:**
   - Premise 1: are zombies conceivable, or does the appearance come from not imagining a full physical duplicate?
   - Premise 2: does conceivability entail possibility? Much of the debate is here.
   - Premise 3: Chalmers treats the corresponding step as close to a definition of materialism; the Russellian-monist response comes in at premise 2.
4. **Watch for question-begging:** each side can be accused of [begging the question](begging-the-question). A physicalist who simply denies premise 1 because physicalism is true assumes the conclusion in dispute; so does a dualist who accepts it only because they already think consciousness is nonphysical.
5. **Relate it to other arguments:** compare Descartes's argument that mind could exist without body, the reverse case (body without mind), and Jackson's knowledge argument. All three try to show that the physical facts leave something out. A related question is whether an [AI](artificial-intelligence) that functioned exactly like us could lack experience.

<!-- tabs-end -->
## Related concepts
[Mind, brain and consciousness](mind) · [Physicalism](physicalism) · [Dualism](dualism) · [Jackson's epiphenomenal qualia](jackson-qualia) · [Descartes's mind–body dualism](descartes-dualism) · [Artificial intelligence (AI)](artificial-intelligence) · [Modus ponens](modus-ponens) · [Valid and invalid](valid) · [Sound and unsound](sound) · [Begging the question](begging-the-question)

## Sources
- Chalmers, D. J., "Consciousness and its Place in Nature", in S. Stich and F. Warfield (eds), *Blackwell Guide to the Philosophy of Mind* (Blackwell, 2003), and in D. Chalmers (ed.), *Philosophy of Mind: Classical and Contemporary Readings* (Oxford, 2002); online version at consc.net, §3 ("The Conceivability Argument"). In copyright; short quotations. The standard form is Chalmers's own. Kripke's image of God's extra work is quoted there.
- Chalmers, D. J., *The Conscious Mind* (1996), chs 3–4 (cited as the original full treatment, via the SEP entries below).
- Kirk, R., "Zombies", *Stanford Encyclopedia of Philosophy* (first published 2003; rev. 25 Mar 2023): §§1, 4, 4.2, 5.1–5.3, 6.1 (the "imitation man", Campbell 1970; Kirk 1974; Chalmers 1996; justification for conceivability; Dennett; a posteriori necessity; two-dimensional semantics; water and H₂O; phenomenal concepts and Chalmers's dilemma; Russellian monism; mental causation). Kirk argues against the possibility of zombies; used for structure.
- Levin, J., "Functionalism", *Stanford Encyclopedia of Philosophy* (rev. 4 Apr 2023), §5.5.2 (positive conceivability; the phenomenal concept strategy).
- Robinson, H. and Weir, R., "Dualism", *Stanford Encyclopedia of Philosophy* (rev. 17 Oct 2025), §§3.2, 4.2 (Chalmers's preference for substance dualism, Chalmers 2016).
- Dates: Cavanna and Nani (Springer, 2014) (Chalmers); *Nature* obituary (Dennett).
