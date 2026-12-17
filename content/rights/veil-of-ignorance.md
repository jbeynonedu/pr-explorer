---
id: veil-of-ignorance
title: "Rawls's veil of ignorance"
type: argument
units: [4]
section: rights
status: drafted
related: [social-contract-hobbes, social-contract-locke, natural-rights, positive-negative-rights, authority-civil-disobedience, duty-obligation, utilitarianism, liberal-feminism, social-liberalism, hidden-premise]
sources: [rawls-tj, sep-original-position, okin-1989, thinker-dates]
---

# Rawls's veil of ignorance

**John Rawls (1921–2002) argued in *A Theory of Justice* (1971) that the fair way to choose the basic principles of a society is to imagine choosing them behind a "veil of ignorance": not knowing your place in society, your natural talents or even your own values. Principles chosen this way are fair because no one can tilt them in their own favour. Rawls argued that rational people in this position would choose two principles: equal basic liberties for all, and social and economic inequalities only where they benefit the least advantaged.**

Rawls called his theory "justice as fairness". It is a modern form of [social contract theory](social-contract-locke), but the contract is hypothetical. Page references are to the revised edition (1999).

<!-- tab: Key ideas -->
## 1. A hypothetical contract

Rawls's "original position" takes the place of the state of nature in Hobbes and Locke:

> In justice as fairness the original position of equality corresponds to the state of nature in the traditional theory of the social contract. This original position is not, of course, thought of as an actual historical state of affairs [...] It is understood as a purely hypothetical situation characterized so as to lead to a certain conception of justice.
>
> — John Rawls, *A Theory of Justice*, rev. edn (1999), p. 11

In other words, the question is not what people once agreed to, but what they *would* agree to under fair conditions. That avoids the objection that no one ever signed a social contract (see [Hobbes](social-contract-hobbes) and [Locke](social-contract-locke)), though it raises the question of why a hypothetical agreement should bind anyone.

## 2. The veil of ignorance

Behind the veil, the parties know general facts about society and human psychology, but not facts about themselves:

> First of all, no one knows his place in society, his class position or social status; nor does he know his fortune in the distribution of natural assets and abilities, his intelligence and strength, and the like. Nor, again, does anyone know his conception of the good, the particulars of his rational plan of life, or even the special features of his psychology such as his aversion to risk or liability to optimism or pessimism.
>
> — Rawls, *A Theory of Justice*, p. 118

The point is fairness: "Since all are similarly situated and no one is able to design principles to favor his particular condition, the principles of justice are the result of a fair agreement or bargain" (p. 11). "The idea of the original position is to set up a fair procedure so that any principles agreed to will be just" (p. 118).

## 3. The two principles

Rawls's final statement of the principles (p. 266):

> FIRST PRINCIPLE Each person is to have an equal right to the most extensive total system of equal basic liberties compatible with a similar system of liberty for all.
>
> SECOND PRINCIPLE Social and economic inequalities are to be arranged so that they are both: (a) to the greatest benefit of the least advantaged, consistent with the just savings principle, and (b) attached to offices and positions open to all under conditions of fair equality of opportunity.

Part (a) of the second principle is known as the *difference principle*. The first principle has priority: "infringements of the basic equal liberties protected by the first principle cannot be justified, or compensated for, by greater social and economic advantages" (pp. 53–54). Even so, "none of these liberties is absolute": they may be limited when they clash with one another (p. 54).

## 4. Why these principles? Maximin

The parties do not know which position they will occupy, and the choice is permanent. Rawls argues that they would reason by the *maximin* rule, which "tells us to rank alternatives by their worst possible outcomes: we are to adopt the alternative the worst outcome of which is superior to the worst outcomes of the others" (p. 133). If you might end up in the worst-off position, you will want the worst-off position to be as good as possible, and your basic liberties to be secure.

## 5. What the veil leaves out

Rawls limits his theory to relations between persons. He writes that "no account is given of right conduct in regard to animals and the rest of nature" (p. 448). He holds that "it is wrong to be cruel to animals" and that animals' capacity for pleasure and pain "clearly imposes duties of compassion and humanity in their case", but that these beliefs, which he does not attempt to explain, "are outside the scope of the theory of justice, and it does not seem possible to extend the contract doctrine so as to include them in a natural way" (p. 448).

<!-- tab: The argument -->
## Standard form

```sf
1. The principles of justice are the principles that would be agreed to in the fair initial situation for choosing them.
2. The original position, with its veil of ignorance, is the fair initial situation for choosing them.
IC. The principles of justice are the principles that would be agreed to in the original position. (1, 2)
3. Rational parties in the original position would agree to these principles and no others: equal basic liberties for all, and inequalities only where they benefit the least advantaged, with fair equality of opportunity.
C. The principles of justice are equal basic liberties for all and inequalities only where they benefit the least advantaged, with fair equality of opportunity. (IC, 3)
```

**Classification.** Deductive and valid: if justice is whatever would be agreed in the fair situation for choosing it, the original position is that situation, and the two principles (and no others) are what would be agreed there, the conclusion follows. The work is done by the premises:

- **Premise 1** is the contract idea itself: justice as what fair procedure produces (Rawls's "pure procedural justice", p. 118).
- **Premise 2** assumes that hiding self-knowledge removes bias and that nothing relevant is hidden.
- **Premise 3** rests on a further argument about rational choice under uncertainty (maximin), which carries [hidden premises](hidden-premise) about how rational people choose when the stakes are high and permanent.

## Argument map

<!-- diagram: argument-map, branch: philosophy -->
```mermaid
flowchart TD
  P1["1. Justice = what would be agreed<br/>in a fair initial situation"] --> IC["IC. Justice = what would be agreed<br/>in the original position"]
  P2["2. The original position (veil of<br/>ignorance) is a fair situation"] --> IC
  IC --> C["C. The two principles<br/>are the principles of justice"]
  P3["3. Rational parties would choose<br/>the two principles"] --> C
  M["Maximin: secure the<br/>worst outcome"] --> P3
  O1["Harsanyi: they would choose<br/>average utility"] -.->|rejects| P3
  O2["Sandel, MacIntyre: no rational choice<br/>without knowing your ends"] -.->|rejects| P2
  O3["Nozick: rights are pre-social;<br/>start from the state of nature"] -.->|rejects| P1
```
*Text alternative:* Premises 1 and 2 support the intermediate conclusion that justice is what would be agreed in the original position; with premise 3, supported by the maximin argument, this gives the two principles. Harsanyi rejects premise 3; Sandel and MacIntyre challenge premise 2; Nozick rejects premise 1.

<!-- tab: Objections and replies -->
## 1. Rational parties would choose average utility (Harsanyi)

John Harsanyi (1920–2000) argued that under complete uncertainty it is more rational to assume an equal chance of being anyone in society. On that assumption, the parties would choose to maximise average utility, not the two principles (as summarised by Freeman in the *Stanford Encyclopedia of Philosophy*). Rawls himself notes that Harsanyi used a similar restriction on information "to develop a utilitarian theory" (p. 118 n. 11). On this view, maximin is too cautious: it suits only a person who is unusually averse to risk.

*Reply:* Rawls denies that the parties are risk-averse by temperament; they do not know their attitudes to risk. He argues that it is rational to choose cautiously in the special circumstances of the original position (as summarised by Freeman), because "Once the principles of justice are decided, they apply in perpetuity, and there is no opportunity to renegotiate or escape the situation" (Freeman's words). Compare the [utilitarian](utilitarianism) approach to impartiality.

## 2. No one can choose without knowing their ends (communitarian critics)

Alasdair MacIntyre (1929–2025) and Michael Sandel are among critics (in works of 1981 and 1982) who argue that the parties could not make a rational choice at all, "since we cannot decide upon ethical principles without knowing our primary purposes in life, the values of community, or certain other final ends and commitments" (Freeman's summary). On this view the person behind the veil is too thin to be a chooser.

*Reply:* Rawls holds that the parties know they have a plan of life even though they do not know what it is: "while they know that they have some rational plan of life, they do not know the details of this plan" (p. 123). They also know general facts about society, and assume that they prefer more of the basic goods any plan needs rather than less (p. 123).

## 3. Rights come before society (Nozick)

Robert Nozick (1938–2002) argued that the state of nature, not the original position, "is the appropriate perspective from which to ascertain fundamental principles of justice", since "individuals moral and property rights are pre-social" (Freeman's summary). On this view, Rawls's method can only produce "patterned" principles of distribution and ignores how people actually came to hold what they have.

*Reply:* Rawls replies that the difference principle does not fit any fixed pattern but grounds fair distributions in a fair social process (as summarised by Freeman).

## 4. The family is left out (Okin)

Susan Moller Okin (1946–2004) argued that, because "those in the original position are the heads or representatives of families, they are not in a position to determine questions of justice within families" (*Justice, Gender, and the Family*, 1989, p. 94). Her own view is that the veil, applied consistently, would require justice within the family too (see [liberal feminism](liberal-feminism)).

## 5. Who counts? Animals and nature

Rawls himself excludes "animals and the rest of nature" from the theory of justice (p. 448). This raises a question about the veil's logic: if you did not know whether you would be born human, what would you choose? Rawls's own answer is that the contract doctrine cannot "in a natural way" be extended to include them (p. 448). Whether that is a limit of his theory or a weakness in it is a question for [natural rights and human rights](natural-rights).

<!-- tab: Evaluating it -->
## How to evaluate the argument

1. **Classify it.** Deductive and valid as set out.
2. **Premise 1.** Is justice whatever fair procedure produces? Does a hypothetical agreement bind real people?
3. **Premise 2.** Is the original position fair? Does hiding self-knowledge remove bias, or does it remove things that matter morally (communitarian critics)? Who is represented behind the veil (Okin; animals)?
4. **Premise 3.** Would rational parties choose by maximin? Test it against Harsanyi's alternative. What hidden premises about risk does each side rely on?
5. **The principles.** Even if the method is fair, do the two principles follow? Could the parties agree on something else, such as a guaranteed minimum with average utility above it?

## Questions to explore

- Would you choose the difference principle from behind the veil? What does your answer assume about risk?
- If you did not know whether you would be born human, another animal or a part of nature, what principles would you choose? Does the veil's logic require Rawls to include them, or is his exclusion justified?
- Rawls gives the equal basic liberties priority over economic gains. Which liberties should count as basic, and why?
- Does a hypothetical agreement give anyone a reason to obey real laws?

<!-- tabs-end -->
## Related concepts
[Social contract theory: Hobbes](social-contract-hobbes) · [Social contract theory: Locke](social-contract-locke) · [Natural rights and human rights](natural-rights) · [Positive and negative rights](positive-negative-rights) · [Authority and civil disobedience](authority-civil-disobedience) · [Duty and obligation](duty-obligation) · [Utilitarianism](utilitarianism) · [Liberal feminism](liberal-feminism) · [Social liberalism](social-liberalism) · [Hidden premise](hidden-premise)

## Sources
- Rawls, J., *A Theory of Justice*, rev. edn (Cambridge, MA: Harvard University Press, 1999), pp. 11, 53–54, 118 (and n. 11), 123, 133, 266, 448 (§§3, 11, 24, 25, 26, 46, 77). First published 1971.
- Freeman, S., "Original Position", *Stanford Encyclopedia of Philosophy* (rev. 24 Oct 2023): Harsanyi; MacIntyre and Sandel; Nozick; Rawls's replies.
- Okin, S. M., *Justice, Gender, and the Family* (New York: Basic Books, 1989), p. 94.
