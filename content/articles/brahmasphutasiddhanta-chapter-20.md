---
title: "Brahmasphutasiddhanta — Chapter 20"
excerpt: >-
  An English translation and mathematical explanation of all nineteen verses of
  Chapter 20 (Chandaścityuttarādhyāya) of Brahmagupta's Brahmasphutasiddhanta,
  covering the combinatorics of Sanskrit prosody: prastāra enumeration of
  meters, naṣṭa and uddiṣṭa index conversions, binomial meru triangles,
  ardhasama and viṣama meter counts, and adhvayoga table spacing.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 20
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "8454d07d8a76c3fe35d88e0b7d0c1e9719d4dcd00edd8a5dd864e7e6f26a12dc"
---

In Chapter 20 (*Chandaścityuttarādhyāya*, "Supplementary Chapter on Prosody and Combinatorial Arrangement"), Brahmagupta treats the mathematical combinatorics of Sanskrit meters (*chandas*). Traditional Indian metrics analyzes sequences of light (*laghu*, short) and heavy (*guru*, long) syllables across regular (*sama*), half-regular (*ardhasama*), and irregular (*viṣama*) four-quarter (*pāda*) stanzas, alongside *mātrā* (moraic) meters.

Building on the classical *prastāra* algorithms of Piṅgala's *Chandaḥśāstra*, Brahmagupta formulates compact rules for counting total meter combinations (`2^n`, `2^(2n) − 2^n`, `2^(4n) − 2^(2n)`), enumerating symmetric *yavamadhya* ("barley-bellied") and *meru* (Pascal triangle / binomial coefficient) arrays, inverting between a meter's pattern and its ordinal index (*naṣṭa* and *uddiṣṭa*), and measuring the physical layout space (*adhvayoga*) in *aṅgulas*. Each **Meaning** translates the compact Sanskrit directly, and each **Explanation** clarifies the combinatorial algorithm. [1]

## 20.1

### Meaning

The *ṛk*-class (*ṛgvarga*), alternation (*paryāya*), and group sums (*samūhayoga*) in odd and even counts: from what was obtained before, groups of four (*catuṣkakāḥ*) and the final remainder-sum—

### Explanation

Introduces the classification of Vedic and classical syllable-count meters (*varga*, *paryāya*) and the grouping of even and odd *pāda* counts into fours and remainders.

## 20.2

### Meaning

—the first and last are increased and diminished by one, etc., up to their reversal; in the classes (*varga*), for odd-and-even pairs, one should increase the *pādas* in direct and reverse order.

### Explanation

Describes generating symmetric variations of metrical *pāda* syllable counts by incrementing and decrementing endpoints across odd and even groupings.

## 20.3

### Meaning

From two onward by one each, resting upon the larger terms, the arrangement (*prastāra*) of the *vargas* up to any desired limit becomes *yavamadhya* ("barley-shaped in the middle").

### Explanation

Constructs the *yavamadhya* sequence/triangle, which expands from both ends toward a maximum in the middle (like the row of binomial coefficients `C(n, r)` or a symmetric stanza expanding at the center).

## 20.4

### Meaning

Diminished by one at the end, the tip of two-term combinations; below the three-term and higher combinations are the separate counts; subtracting one from each end, the unit (`rūpa`) is added above.

### Explanation

Builds recursive combinatorial tables (*prastāra* / *khaṇḍameru*) by taking cumulative differences and adding `1` along the upper boundary.

## 20.5

### Meaning

Up to the number of *pādas* from a series diminished by one, among syllables increased by one, the product starting from unity (`1`) gives the higher count (*parā saṅkhyā*) of the *vargas*, etc.

### Explanation

Expresses the factorial/multiplicative binomial product `n(n − 1)⋯ / (1 · 2⋯)` for counting combinations of syllables across *vargas*.

## 20.6

### Meaning

In odd counts at half of `(pāda + 1)`, and in even counts at half the *pāda*, [place] above; below all of them are the *aṅgulas* equal to twice [the count] minus one (`2 · N − 1`) from half.

### Explanation

Locates the peak entry of odd and even rows and states the *adhvayoga* layout-space rule: `N` rows separated by `(N − 1)` spaces require `2N − 1` *aṅgula* units.

## 20.7

### Meaning

With the middle terms, and likewise those diminished by half, in direct *pāda* order and reverse equal-*pāda* order: for odd terms, removing one in the middle, one should form the first and the rest from that.

### Explanation

Handles parity and symmetry decomposition in *mātrā*/*varṇa* meter counts for odd-length verses.

## 20.8

### Meaning

By the direct equal terms increased by one, the placement (*nyāsa*) is greater and subtracted below; the sum of the numbers is such that the first, diminished by three, is used in *naṣṭa* (recovering a pattern from its index).

### Explanation

Prepares the cumulative count array used to decode an index (`naṣṭa`) into its *laghu*–*guru* sequence.

## 20.9

### Meaning

With the middle terms formed and halved, in an even count add in direct and reverse order; in an odd count diminished by one, add half in direct order and half plus one in reverse order.

### Explanation

Defines the recursive halving step (`N/2` when even; `(N − 1)/2` and `(N + 1)/2` when odd) for locating positions in symmetric and Fibonacci-like metrical tables.

## 20.10

### Meaning

In an even count by direct and reverse staircase (*sopāna*) order, and likewise in odd counts, having determined the *kalpya* (candidate term) from the observed sum (*pacite dṛṣṭe*), the first is placed and the remaining syllables at the end.

### Explanation

Completes the *sopāna* ("staircase") decomposition for reconstructing a metrical sequence from a given index or weight.

## 20.11

### Meaning

For *sama* (regular), *ardhasama* (half-regular), and *viṣama* (irregular) meters, the counts are the single-quarter, half (square), and full (fourth-power) products of the arrangements (`k`, `k²`, `k⁴`); [pure] *ardhasama* is `k` subtracted from `k²`, and [pure] *viṣama* is `k²` subtracted from `k⁴` (or multiplied by `pāda + 1`).

### Explanation

Gives the exact enumeration of four-*pāda* meters where each *pāda* has `k = 2^n` patterns:
- *Sama* (all 4 *pādas* identical): `k`
- *Ardhasama* (total with `pāda 1 = 3` and `2 = 4`): `k²` (or strictly non-*sama*: `k² − k`)
- *Viṣama* (all 4 *pādas* independent): `k⁴` (or strictly non-*ardhasama*: `k⁴ − k²`).

## 20.12

### Meaning

Placed below the first is the next arrangement, and the first equal to another stands before; the placement (*nyāsa*) is the square (`k²`) and mutually paired: this is the *prastāra* (enumeration table) of *ardhasama* and *viṣama* meters.

### Explanation

Constructs the explicit *prastāra* enumeration of *ardhasama* (2-tuple) and *viṣama* (4-tuple) meters as Cartesian products of the single-*pāda* *prastāra*.

## 20.13

### Meaning

In *naṣṭa* (finding the meter from its serial number), from the final index the product of the arrangements below its own place—for *ardhatulya* (*ardhasama*) and *viṣama*, diminish by one and divide separately by its square (`k²`) or `k`: the quotient gives the *kalpa* indices of the equal *pādas*.

### Explanation

Inverts the Cartesian-product enumeration of 20.12 by base-`k` (or base-`k²`) division: subtracting `1` from the 1-based serial number and dividing repeatedly by `k` (or `k²`) extracts each *pāda*'s index.

## 20.14

### Meaning

In *uddiṣṭa* (finding the serial number from a given meter), multiply by the *kalpa* count (`k`) using the elapsed patterns for the first, add one (`sarūpe`) for the next, and iterate with the squared factor (`k²`) plus one for *ardhasama* and *viṣama* meters.

### Explanation

Inverts 20.13: evaluates the mixed-radix / base-`k` polynomial of the *pāda* indices (Horner's method) plus `1` to return the serial index (*uddiṣṭa*) of any *ardhasama* or *viṣama* stanza.

## 20.15

### Meaning

Among the *kalpas*, the separate counts of *guru* and *laghu* are divided sequentially by `1, 2, 3, ...` as before; in *viṣama* meters, subtracting the first *laghu* [terms] gives the *meru* (Pascal triangle) by *laghus* for *sama* and the rest.

### Explanation

Computes the binomial coefficients `C(n, r)` of the *meru* triangle using `C(n, r) = C(n, r − 1) · (n − r + 1) / r`, classifying meters by their number of *laghu* syllables.

## 20.16

### Meaning

After one and two, multiply by two; from the next, subtract two below; [with] squares, etc. diminished: this is the *dhvaja* ("banner") diagram by *laghus* for *sama*, *ardhasama*, and *viṣama* meters.

### Explanation

Constructs the *dhvaja* auxiliary table (powers of 2 and their differences/squares) for counting *laghu* distributions across *sama*, *ardhasama*, and *viṣama* stanzas.

## 20.17

### Meaning

Halving the *laghu* count by the *pāda*, and subtracting successively below by those divisors, with doubled ends subtracted and squares afterward: this is the *mandara* diagram by *laghus*.

### Explanation

Describes the *mandara* combinatorial table (named after Mount Mandara, parallel to Mount Meru) for enumerating *laghu* counts in four-*pāda* meters.

## 20.18

### Meaning

Placing `1, 2, 3, ...` (`ekādyekottarān`) one below another beneath the *kalpyas*, and summing each entry with the preceding ones below it, gives the *prastāra* rules here from the first terms onward as stated.

### Explanation

Generates cumulative *meru* / *prastāra* arrays iteratively by running partial sums down columns.

## 20.19

### Meaning

For *gurus* sixty-one *ghaṭīs* (or multiplied by two, one *aṅgula* each) is the count (*adhvayoga*). Thus ends the twentieth chapter, *Chandaścityuttara*, in twenty-two *āryā* verses.

### Explanation

Gives the physical spacing count (*adhvayoga*, in *aṅgulas* / *ghaṭīs*) for laying out the full *prastāra* table, and closes with the colophon; while the verse states twenty-two *āryā* verses, the printed edition preserves nineteen verses (20.1–20.19).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
