---
title: "Brahmasphutasiddhanta, Chapter 20: supplement on prosody and combinatorics"
excerpt: "An original meaning and detailed contextual explanation of all 19 extant verses in the twentieth chapter of Brahmagupta's Brahmasphutasiddhanta, covering metrical combinatorics and prosodic algorithms."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 20
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 8454d07d8a76c3fe35d88e0b7d0c1e9719d4dcd00edd8a5dd864e7e6f26a12dc
---

Chapter 20 (*Chandaścityuttarādhyāyaḥ*, the supplement on prosody) treats the combinatorics of Sanskrit meters (*chandas*). It covers the six classical prosodic operations (*pratyayas*): *prastāra* (systematic enumeration of all metrical patterns), *naṣṭa* (finding the pattern at a given index), *uddiṣṭa* (finding the index of a given pattern), *lagakriyā* / *meru* (counting patterns with a given number of light or heavy syllables via Pascal-type arrays), and *saṃkhyā* / *adhvayoga* (total count and space occupied by the table), extended from even meters (*sama-vṛtta*) to half-even (*ardhasama*) and uneven (*viṣama*) meters.

In Sudhākara Dvivedin's 1902 edition, no *Vāsanā* commentary is provided for this chapter due to manuscript corruption, and although verse 20.19 refers to "twenty-two *āryās*," only 19 verses are preserved in the printed edition. Each **Meaning** renders the Sanskrit in English; each **Explanation** explains the combinatorial rule and textual context. [1]

## 20.1

### Meaning

The *ṛg-varga* (or *varga* of syllables) in alternation, the sums of groups in odd and even (positions); those obtained as before, by fours, with the remainder at the end.

### Explanation

The opening verse (whose first word *ṛgvargaḥ* is corrupt in the manuscripts) introduces the grouping of metrical syllables and alternating odd/even (*ayukṣu yugmeṣu*) summation rules used in enumerating *mātrā* and *varṇa* meters.

## 20.2

### Meaning

The first and last are increased and diminished by one, and their reversals as far as needed; in the *vargas* and so on, of odd and even (syllables), one should increase the quarter-verses (*pādas*) in direct and reverse order.

### Explanation

This describes constructing the *prastāra* (ordered table of metrical patterns) by systematically incrementing and decrementing the counts at the beginning and end, advancing in direct order (*krama*) and reverse order (*utkrama*) across the *pādas* for odd and even syllable counts.

## 20.3

### Meaning

One by one, starting with two, in those exceeding by one and established there; the *prastāra* beginning with *varga* and ending as desired becomes *yavamadhya* ("barley-corn shaped," widest in the middle).

### Explanation

When patterns are arranged by the number of light (*laghu*) or heavy (*guru*) syllables, the counts rise from the edges toward the middle and fall again—forming a symmetric *yavamadhya* ("barley-grain") distribution, equivalent to the middle-peaked binomial coefficients.

## 20.4

### Meaning

The last diminished by one is the tip of the two-syllable (table), below the three-syllable and other tables separately is the count; subtracting one from that separately at the end, unity is added above.

### Explanation

This gives the recursive generation of the *saṃkhyā* (count) and *meru* entries: each row's counts are formed from the preceding row's entries by subtracting or adding 1 at the boundary and summing adjacent entries above.

## 20.5

### Meaning

As far as the *pāda* (length), from the *ekāgaccha* (or single-syllable base) in letters increased by one each time; in the product of those beginning with unity, the highest count of the *vargas* and so on is obtained.

### Explanation

For a meter with $n$ syllables per *pāda*, doubling (or multiplying by 2 at each added syllable from the 1-syllable base) yields $2^n$, the total number of binary (*guru*/*laghu*) combinations for a *sama-vṛtta* quarter-verse.

## 20.6

### Meaning

In odd (counts), above is half of the *pāda* increased by one; in even (counts), half of the *pāda*; below that of all of them are twice (the count) minus one *aṅgula* from the half.

### Explanation

This states the rule for *adhvayoga* (the physical length or space in *aṅgulas* required to write out the *prastāra*): for $N$ patterns with a gap between rows, the total span is $2N - 1$ units (compare 20.19), with the midpoint falling at $(n+1)/2$ for odd counts and $n/2$ for even counts.

## 20.7

### Meaning

With the middle ones and those diminished by half, in direct *pādas*, the reversed equal-*pāda* is first; in odd ones, having cast out one in the middle, one should place the first and others elsewhere.

### Explanation

Here Brahmagupta handles *ardhasama* (half-even) and *viṣama* (uneven) meters by pairing or reversing *pāda* structures, and in odd-length sequences setting aside the central element before arranging the remaining positions symmetrically.

## 20.8

### Meaning

With the direct equal-beginning ones increased by one, the placement is exceeded and subtracted below; the sum of the counts is such as the first diminished by three in *naṣṭa*.

### Explanation

This gives a rule for *naṣṭa* (recovering the metrical pattern from its serial number in the *prastāra*) and checking the cumulative count of patterns preceding a given entry.

## 20.9

### Meaning

With the middle ones made and halved, in an even number one should place (the entry) in direct and reverse order; in an odd number, the half of the number diminished by one in direct order, and with one added in reverse order.

### Explanation

This is the halving (*ardha-karaṇa*) step of *naṣṭa*: when the index is even, divide by 2 and record *guru* (or *laghu* depending on convention); when the index is odd, subtract 1 (or add 1 in reverse order) and halve, continuing step by step across the syllables.

## 20.10

### Meaning

In an even number by direct and reverse step-orders (*sopāna*), and likewise in odd ones; having imagined (the step) when the *pacita* is seen, the first (syllable is found), and the remaining syllables at the end.

### Explanation

This continues the *naṣṭa* / *uddiṣṭa* step-ladder (*sopāna*) procedure for determining the first syllable and the remaining syllables of the pattern sequentially.

## 20.11

### Meaning

For *samadala* (half-even) and *viṣama* (uneven) meters, the count is the product of all *kalpas* (arrangements) of the half-*pāda*; the product of its own first with the other *pādas*, and the previous product of its own next with those increased by one.

### Explanation

To count *ardhasama* meters (where odd *pādas* 1 and 3 match, and even *pādas* 2 and 4 match, but 1 ≠ 2) and *viṣama* meters (where all four *pādas* may differ), Brahmagupta multiplies the *kalpa* counts of the independent *pādas* and subtracts the *sama* cases where all *pādas* coincide.

## 20.12

### Meaning

Below the first is the next *kalpa*, equal to the other, the first beforehand; the placement is the square diminished by the other: this is the *prastāra* of half-even and uneven meters.

### Explanation

If a single *pāda* has $K = 2^n$ forms, then two independent *pādas* have $K^2$ pairs, of which $K$ have identical *pādas* (*sama*), leaving $K^2 - K$ *ardhasama* meters—expressed here as "the square diminished by the other" (*vargo 'nyonaḥ*).

## 20.13

### Meaning

In *naṣṭa* from the last, the product of the *kalpa* in its own lower place for half-equal and uneven meters, diminished by one, separately divided by its own square, is the quotient for equal *kalpas*.

### Explanation

This adapts the *naṣṭa* algorithm to *ardhasama* and *viṣama* meters by dividing the index by the number of arrangements (*kalpa*) of a *pāda* (or its square) to isolate which *pāda*-pair is being indexed.

## 20.14

### Meaning

In *uddiṣṭa*, when divided by the *kalpa*, the first (comes) from those passed; when the quotient is with one (or equal), the other; or repeatedly in the *ardhasama* and *viṣama* meters when the square-part is added with one.

### Explanation

This gives the inverse *uddiṣṭa* rule (finding the serial number from a given *ardhasama* or *viṣama* meter) by dividing or multiplying by the *kalpa* count and adding the offset of the preceding classes.

## 20.15

### Meaning

In the *kalpas* separately, the count of *guru* and *laghu* divided by 1, 2, ... as before; in odd ones, diminished by the first *laghu*, the *meru* of *sama* and other meters is formed by *laghus*.

### Explanation

This describes the *meru* (Pascal's triangle / binomial coefficients $\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{1\cdot 2\cdots k}$) for counting how many meters of length $n$ have $k$ light (*laghu*) or heavy (*guru*) syllables, obtained by multiplying and dividing sequentially by $1, 2, 3, \dots$.

## 20.16

### Meaning

After one and two, each doubled, from the next less two below; the square diminished by one in *samadala* and *viṣama* meters is the *dhvaja* (banner) by *laghus*.

### Explanation

This constructs the *dhvaja* (also called *patākā*, a tabular array for *lagakriyā* in *ardhasama* and *viṣama* meters) by doubling and subtracting 2, relating the *laghu* counts to $K^2 - K$.

## 20.17

### Meaning

The *laghu* count halved by the *pada*, and below and below it is cleared by those by which it is divided; with those ending in twice, cleared, after the square, is the *mandara* by *laghus*.

### Explanation

This describes the *mandara* diagram (another classical prosodic array for *ardhasama* and *viṣama* meters), formed by successive halving and division by powers of two.

## 20.18

### Meaning

Having placed them one below another, one should imagine those increasing by one from one below them; the sum of the others from itself onward placed below: here with the first ones, as stated for *prastāra*.

### Explanation

This gives the additive construction of the prosodic triangle: placing $1, 2, 3, \dots$ in sequence and taking cumulative sums from each entry downward to generate the higher-order combinatorial counts.

## 20.19

### Meaning

Twice the *guru* (or *saṃkhyā*) minus one *aṅgula* (from sixty-one?—corrupt) should be the count; in twenty-two *āryās* is the supplement chapter on prosody.

### Explanation

The closing verse summarizes the *adhvayoga* rule (`2N - 1` *aṅgulas*, matching 20.6) and states the chapter colophon as twenty-two *āryā* verses (*dvāviṃśatir āryāṇām*), though only 19 verses survive in the 1902 Benares edition and GRETIL.

## Sources

1. Brahmagupta, *Brāhmasphuṭasiddhānta*, edited with commentary (*Vāsanā*) by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), Chapter 20 (https://archive.org/details/in.ernet.dli.2015.405976).
