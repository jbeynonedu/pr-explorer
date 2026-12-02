---
id: wollstonecraft
title: Mary Wollstonecraft
type: argument
units: [3]
section: feminist-philosophy
status: drafted
related: [liberal-feminism, feminist-philosophy, virtue, flourishing, hypothetical-syllogism, valid, sound, mackinnon, care-ethics]
sources: [wollstonecraft-1792, sep-wollstonecraft, mackinnon-1987, gilligan-1982, thinker-dates]
---

# Mary Wollstonecraft

**Mary Wollstonecraft (1759–1797) argued in *A Vindication of the Rights of Woman* (1792) that virtue depends on reason, that women are as capable of reason as men, and that the apparent weakness of women's minds is the product of a false education. So women should be educated as rational human beings.** The book is often treated as a founding text of [liberal feminism](liberal-feminism).

## Context

The *Vindication* criticises existing ideas about educating women, "most notably Rousseau's Emile (1762)", as the *Stanford Encyclopedia of Philosophy* puts it. Wollstonecraft quotes Jean-Jacques Rousseau (1712–1778) and turns his words against him:

> "Educate women like men," says Rousseau, "and the more they resemble our sex the less power will they have over us." This is the very point I aim at. I do not wish them to have power over men; but over themselves.
>
> — Mary Wollstonecraft, *A Vindication of the Rights of Woman* (1792), ch. IV

In other words: Rousseau warns that educated women would lose their power to charm men. Wollstonecraft replies that charm is the wrong kind of power. What women need is self-command.

## The argument in her words

Wollstonecraft states her aim in the Introduction:

> I wish to show that elegance is inferior to virtue, that the first object of laudable ambition is to obtain a character as a human being, regardless of the distinction of sex [...]
>
> — *Vindication*, Introduction

Her central premise is that virtue requires reason:

> In fact, it is a farce to call any being virtuous whose virtues do not result from the exercise of its own reason.
>
> — *Vindication*, ch. II

Reason may not be the whole of her account of virtue. The *Stanford Encyclopedia of Philosophy* notes a passage in which she calls "the heart", not the faculty of reason, "the source of all real dignity, honour, virtue, and every noble quality of mind". Her argument for women's education, though, rests on the link between virtue and reason.

And she locates the cause of women's apparent weakness in their upbringing:

> One cause of this barren blooming I attribute to a false system of education, gathered from the books written on this subject by men, who, considering females rather as women than human creatures, have been more anxious to make them alluring mistresses than rational wives [...]
>
> — *Vindication*, Introduction

## Standard form

The core argument needs a [hidden premise](hidden-premise): that women are to be virtuous, which Wollstonecraft takes for granted. There is also a second, supporting argument about the cause of women's apparent weakness.

```sf
1. If women are to be virtuous, then they must exercise their own reason.
2. If women must exercise their own reason, then they must be educated to do so.
3. (HP) Women are to be virtuous.
C. Therefore, women must be educated to exercise their own reason.
```

Dictionary:

- `V = "Women are to be virtuous."`
- `R = "Women must exercise their own reason."`
- `E = "Women must be educated to exercise their own reason."`

```sf
1. V ⊃ R
2. R ⊃ E
3. V
C. E
```

The argument is [valid](valid): premises 1 and 2 give `V ⊃ E` by [hypothetical syllogism](hypothetical-syllogism), and with premise 3 [modus ponens](modus-ponens) gives `E`. Without the hidden premise, only the conditional `V ⊃ E` follows. Its force depends on a further claim Wollstonecraft argues for throughout the book: that women *can* reason as well as men, and that their present weakness is caused by education, not by nature.

```sf
1. Women are brought up from childhood to value beauty, charm and sensibility rather than understanding.
2. Other groups given a similarly superficial education, sent into the world before their minds are stored with knowledge, show the same weakness of understanding, whatever their sex.
C. Therefore, women's apparent weakness of understanding is (probably) caused by their education, not their nature.
```

This supporting argument is inductive: it draws a causal conclusion from evidence about upbringing, and premise 2 rests on an [analogy](analogy). Wollstonecraft supports it by comparison: "As a proof that education gives this appearance of weakness to females, we may instance the example of military men", who are also "sent into the world before their minds have been stored with knowledge or fortified by principles. The consequences are similar" (ch. II). She asks: "Where is then the sexual difference, when the education has been the same". The argument's strength depends on how close the analogy is and how good the evidence is.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. If women are to be virtuous, they must exercise their own reason"] --> C["C. Women must be educated to exercise their own reason"]
  P2["2. If women must exercise their own reason, they must be educated to do so"] --> C
  HP["3. (HP) Women are to be virtuous"] --> C
  S["Women's apparent weakness comes from education, not nature"] --> W["Women can reason as well as men"]
  W -.->|shows C can be met| C
  S1["Girls are raised for charm, not understanding"] --> S
  S2["Soldiers educated the same way show the same faults"] --> S
  O1["Objection: reason is a male standard"] -.->|objects to| P1
  O2["Objection: nature, not education, explains the difference"] -.->|objects to| S
```

## Objections and replies

**1. Nature, not education.** Wollstonecraft's opponents argued that "the two sexes, in the acquirement of virtue, ought to aim at attaining a very different character" (ch. II).
*Reply:* her comparison with soldiers is meant to show that the faults blamed on women's nature appear wherever the same upbringing does. John Stuart Mill (1806–1873) later pressed the point that no one can know women's nature while it is shaped by their subordination: "What is now called the nature of women is an eminently artificial thing" (*The Subjection of Women*, 1869, ch. I; see [liberal feminism](liberal-feminism)).

**2. A male standard.** Later feminists have asked whether Wollstonecraft's ideal of the independent, reasoning individual is itself modelled on men. Neither of the following writers is discussing Wollstonecraft, but their critiques can be applied to her. Catharine MacKinnon argues that asking women to be "the same as men" makes manhood the measure, so that women are judged by their "proximity to his measure" ([MacKinnon](mackinnon), *Feminism Unmodified*, 1987, pp. 33–34). Carol Gilligan argues that psychology "implicitly adopt[ed] the male life as the norm" ([ethics of care](care-ethics)).
*Reply:* Wollstonecraft can answer that reason and virtue are human, not male, capacities: her aim is "a character as a human being, regardless of the distinction of sex". Whether reason and independence are neutral ideals, or ideals shaped by men's lives, is still disputed.

**3. Too narrow.** Wollstonecraft says that she pays "particular attention to those in the middle class" (Introduction), and much of her argument concerns their education and marriage. Critics in the intersectional tradition ask how far an analysis built on one group's experience applies to women of other classes and races (see [feminist philosophy](feminist-philosophy)).

## How to evaluate it

1. **Classify it.** The core argument is deductive (a hypothetical syllogism, then modus ponens, with a hidden premise); the supporting argument about the cause of women's weakness is inductive.
2. **Check validity.** The core argument is valid, so ask whether it is [sound](sound).
3. **Test the premises.**
   - Premise 1: must virtue come from one's own reason? A virtue ethicist would agree that virtue needs practical wisdom (see [virtue](virtue)); others might say kindness or courage do not depend on reasoning.
   - Premise 2: is formal education the only route to exercising reason?
   - The supporting argument: how strong is the evidence that education, not nature, explains the differences Wollstonecraft observed? Would the evidence of her time be enough today?
4. **Consider the standard.** Even if the argument is sound, is the ideal it aims at (rational independence) the right one for everyone?

## Related concepts
[Liberal feminism](liberal-feminism) · [Feminist philosophy](feminist-philosophy) · [Virtue](virtue) · [Flourishing](flourishing) · [Hypothetical syllogism](hypothetical-syllogism) · [Modus ponens](modus-ponens) · [Hidden premise](hidden-premise) · [Analogy](analogy) · [Valid](valid) · [Sound](sound) · [Catharine MacKinnon](mackinnon) · [Ethics of care](care-ethics)

## Sources
- Wollstonecraft, M., *A Vindication of the Rights of Woman* (1792), Introduction and chs II, IV. Text: Standard Ebooks edition (based on a 2002 transcription of the 1792 text); spelling to be checked against a facsimile-based text.
- Mill, J. S., *The Subjection of Women* (1869), ch. I (Standard Ebooks).
- Tomaselli, S., "Mary Wollstonecraft", *Stanford Encyclopedia of Philosophy* (rev. 22 Feb 2025) (dates; Rousseau's *Emile*; "the heart").
- MacKinnon, C. A., *Feminism Unmodified* (Cambridge, MA: Harvard University Press, 1987), ch. 2, pp. 33–34.
- Gilligan, C., *In a Different Voice* (Cambridge, MA: Harvard University Press, 1982), p. 6.
