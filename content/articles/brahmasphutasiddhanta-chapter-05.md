---
title: "Brahmasphutasiddhanta — Chapter 5"
excerpt: >-
  An English translation and mathematical explanation of all twenty-seven verses
  of Chapter 5 (Sūryagrahaṇādhikāra) of Brahmagupta's Brahmasphutasiddhanta,
  covering longitudinal parallax (lambana), latitudinal parallax (avanati),
  apparent conjunction, eclipse durations, visibility thresholds, and an
  alternative parallax method.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 5
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "846001560a4c9a94c8435fdcbdff0df9aafcc2afa01366642d502ab585988e0f"
---

In Chapter 5 (*Sūryagrahaṇādhikāra*, "Section on Solar Eclipses"), Brahmagupta addresses the central complication that distinguishes a solar eclipse from a lunar eclipse: diurnal parallax. Because the Moon is much closer to the Earth than the Sun, an observer on the Earth's surface sees the Moon displaced away from the zenith along the vertical circle relative to its geocentric position. Consequently, the apparent time of new-moon conjunction (*darśa-tithyanta*), the apparent lunar latitude, and the durations of ingress and egress depend strongly on the observer's local latitude and the hour of the day.

Brahmagupta resolves this parallax into two orthogonal components along and perpendicular to the ecliptic using the *vitribhalagna* (the nonagesimal, 90° behind the rising *lagna*): longitudinal parallax (*lambana*, expressed as a time shift in *ghaṭikās*) and latitudinal parallax (*avanati*, combined with the Moon's true latitude to form apparent latitude). After presenting iterative refinements for apparent mid-eclipse, half-duration, totality/annularity, and instantaneous obscuration, he offers a streamlined second method using the Sun's and Moon's altitude sines (*śaṅku-jyā*) and critiques earlier treatises including Āryabhaṭa's. Each **Meaning** translates the Sanskrit directly, and each **Explanation** explains the spherical-trigonometric parallax formulas. [1]

## 5.1

### Meaning

Since agreement between observation and calculation (*dṛg-gaṇita-aikya*) is not achieved in a solar eclipse using merely the geocentric five-element syzygy (or five-sine rule), I shall now explain how that agreement is obtained at the end of the new-moon *tithi*.

### Explanation

Geocentric *amāvāsyā* (exact new moon) does not coincide with apparent solar-lunar conjunction at a specific locality because lunar parallax shifts both the apparent longitude and apparent latitude of the Moon.

## 5.2

### Meaning

When the Sun equals the nonagesimal (*vitribhalagna*, three signs less than the ascendant), there is no longitudinal parallax (*lambana*); when the Sun is greater or less than it, *lambana* occurs. And when the northern declination sine of the *vitribhalagna* equals the latitude sine (*akṣajyā*), there is no latitudinal parallax (*avanati*).

### Explanation

The *vitribhalagna* (nonagesimal, *λ_L* − 90°) is the highest point of the ecliptic above the horizon. When the Sun is at the *vitribhalagna*, the vertical circle through the Sun is perpendicular to the ecliptic, so parallax has zero longitudinal component (*lambana* = 0). When the *vitribhalagna* passes through the zenith (northern declination = observer's latitude φ), the ecliptic coincides with a vertical circle, so parallax has zero perpendicular component (*avanati* = 0).

## 5.3

### Meaning

Otherwise, latitudinal parallax (*avanati*) occurs. When possible (during daytime), compute the ascendant (*lagna*) equal to the Sun-corrected moment from its rising *prāṇas*, find the elapsed *ghaṭikās* since sunrise, and compute the altitude sine (*śaṅku*) of the *vitribhalagna* using its *caraprāṇas* (as in Chapter 3).

### Explanation

To evaluate parallax at any trial time *t*, one first determines the *lagna* at *t* (using Chapter 3's rising times), subtracts 90° to get the *vitribhalagna*, and finds the altitude sine (*śaṅku*) of the *vitribhalagna* (called *dṛkkṣepa-śaṅku* or *madhyajyā*-complement).

## 5.4

### Meaning

Divide the square of the radius by four times the *śaṅku* of the *vitribhalagna* to obtain the divisor (*cheda*); then divide the sine of the difference between the instantaneous Sun and the *vitribhalagna* by that divisor (*cheda*).

### Explanation

Let *S_v* be the *śaṅku* (altitude sine) of the *vitribhalagna*. The divisor is *cheda* = *R*² / (4 × *S_v*), and the longitudinal parallax in *ghaṭikās* is:
*lambana* = *R* sin(*λ_Sun* − *λ_v*) / *cheda* = (4 × *S_v* × *R* sin(*λ_Sun* − *λ_v*)) / *R*² *ghaṭikās*.
Notice that the maximum horizontal parallax difference between Moon and Sun is ~49' (which at ~12.2'/ghaṭikā relative motion corresponds to ~4 *ghaṭikās*!).

## 5.5

### Meaning

The quotient is the longitudinal parallax (*lambana*) in *ghaṭikās*: subtract it repeatedly (*asakṛt*) at the end of the fifteenth *tithi* (new moon) when the Sun is greater in longitude than the *vitribhalagna* (east of the nonagesimal), and add it when the Sun is less (west of the nonagesimal).

### Explanation

Because parallax pulls the Moon *away* from the zenith (toward the horizon), when the Sun is east of the nonagesimal (morning, *λ_Sun* > *λ_v*), the Moon is displaced further east relative to the Sun, so apparent conjunction happens *earlier* (− *lambana*); when the Sun is west of the nonagesimal (afternoon, *λ_Sun* < *λ_v*), apparent conjunction happens *later* (+ *lambana*). Repeating iteratively (*asakṛt*) converges to the apparent mid-eclipse instant.

## 5.6

### Meaning

Alternatively, multiply the radius by the hypotenuse and divide by the number called *asuveda*. Divide the sine of the difference between the Sun and the *vitribhalagna* by this result. The quotient is the *lambana* in *nāḍīs*.

### Explanation

The first quotient serves as the divisor in the second operation. The factor *asuveda* is uncertain here. The reading does not justify taking *veda* alone as the whole divisor.

## 5.7

### Meaning

Multiply the daily motions in arcminutes of the Sun, Moon, and lunar node by the *lambana* *ghaṭikās* and divide by 60; subtract these arcminutes from the Sun, Moon, and node if the *lambana* is negative, and add if positive (reversing sign for the retrograde node).

### Explanation

Advances or regresses the longitudes of the Sun, Moon, and Rāhu from the geocentric new-moon instant to the apparent mid-eclipse instant (*t_geocentric* ± *lambana*).

## 5.8

### Meaning

If the northern declination of the *vitribhalagna* exceeds the terrestrial latitude (*akṣajyā* vs. *krānti* of *vitribhalagna*), the latitudinal parallax (*avanati*) is northward; otherwise it is southward.

### Explanation

Determines the sign (north or south) of *avanati* (latitudinal parallax perpendicular to the ecliptic) from the relative positions of the zenith and the *vitribhalagna* (and the Moon's orbit).

## 5.9

### Meaning

Add or subtract the lunar latitude (*vikṣepa*, north or south) to the *vitribhalagna* zenith-distance/altitude arc, increasing or decreasing it depending on whether the *avanati* is northward or southward;

### Explanation

Refines the Moon's perpendicular zenith-distance angle (*nata* / *dṛkkṣepa*) by incorporating the Moon's own ecliptic latitude *β* relative to the ecliptic pole of the *vitribhalagna*.

## 5.10

### Meaning

Taking the sine of that adjusted arc gives the Moon's altitude sine (*śaṅku*) on its *dṛkkṣepa* vertical circle—first for the Sun on the ecliptic (*apamaṇḍala*), and then for the Moon on its inclined orbital circle (*vimaṇḍala*).

### Explanation

Computes the perpendicular altitude sines (*dṛkkṣepa-śaṅku*) separately for the Sun on the ecliptic and for the Moon on its slightly inclined lunar orbit (*vimaṇḍala*).

## 5.11

### Meaning

Subtract the squares of those two *śaṅkus* from the square of the radius; the square roots of the remainders are the two zenith-distance sines (*dṛgjyā*, i.e., *dṛkkṣepa-jyā* of Sun and Moon). Multiply each by the mean daily motion of the Sun or Moon respectively and divide by 15 times the radius (*tithiguṇita-vyāsadala*).

### Explanation

Here horizontal parallax is modeled as (*v_planet* / 15) arcminutes:
- For the Moon: *v_Moon* / 15 ≈ 790.6' / 15 = 52.7' (horizontal parallax of the Moon!).
- For the Sun: *v_Sun* / 15 ≈ 59.1' / 15 = 3.9' (ancient/medieval Indian solar horizontal parallax estimate).
Multiplying by (*dṛkkṣepa* / *R*) gives the ecliptic-perpendicular parallax of the Moon and Sun respectively!

## 5.12

### Meaning

Or multiply the mean daily motions by the respective *dṛkkṣepa* shadows and divide by 15 times the respective hypotenuses (*karṇa*). If the two parallax components have the same direction, their difference is the net *avanati*; if opposite directions, their sum is the *avanati*.

### Explanation

Since (*dṛkkṣepa* / *R*) = *shadow* / *karṇa*, the same horizontal-parallax relation can be expressed using shadows. The net differential latitudinal parallax between the Moon and the Sun is Δ*p* = *p_Moon* − *p_Sun* (when both lie on the same side of the zenith) or *p_Moon* + *p_Sun* (if on opposite sides).

## 5.13

### Meaning

Taking the sum (if same direction) or difference (if opposite) of the *avanati* and the Moon's true latitude (*vikṣepa*) yields the apparent lunar latitude (*sphuṭa-vikṣepa*); from this, the half-duration (*sthityardha*) and half-totality (*vimardārdha*) *nāḍikās* are computed just as for a lunar eclipse.

### Explanation

Combines the true latitude *β* with *avanati* to obtain *β_apparent*, then applies the lunar-eclipse formulas of Chapter 4 with the diameters of the Sun (*chādya*) and Moon (*chādaka*) to find *sthityardha* and *vimardārdha* (the latter occurring only when *D_Moon* > *D_Sun* and *D_Moon* − *D_Sun* > 2|*β_apparent*| for a total eclipse, or conversely for an annular eclipse).

## 5.14

### Meaning

Compute the *lambana* iteratively (*asakṛt*) at the new-moon *tithyanta* diminished and increased by the *sthityardha* (i.e., at first contact and last contact); subtract or add to the mid-eclipse time: for two negatives, subtract from mid-eclipse; for two positives, add/subtract according to their difference and signs.

### Explanation

Because *lambana* itself varies between first contact, mid-eclipse, and last contact, the apparent half-durations of ingress and egress change! Brahmagupta instructs recomputing *lambana* at *t_0* − *sthityardha* and *t_0* + *sthityardha*, then combining the contact *lambanas* with the mid-eclipse *lambana* to get the true apparent contact times.

## 5.15

### Meaning

If the *sthityardha* exceeds that difference (or when one *lambana* is negative and the other positive), adjust by their difference or sum as appropriate; and apply the exact same rule to refine the half-totality (*vimardārdha*).

### Explanation

Gives the exact sign logic for combining *lambana(contact)* and *lambana(mid)* to form the parallax-stretched or parallax-compressed apparent *sthityardha* and *vimardārdha*.

## 5.16

### Meaning

Or iterate the *lambana* from the true *tithyanta* diminished and increased by the *sthityardha*, or from the *tithyanta* diminished and increased by the *sthityardha* computed with the apparent latitude (*sphuṭavikṣepa*).

### Explanation

Clarifies the iterative loop between apparent contact time, *lambana* at that contact time, and apparent latitude *β_apparent* at that contact time.

## 5.17

### Meaning

From the difference between the true *tithi* interval and the *lambana*-adjusted *cheda* interval, the true *sthityardha* is established; and iterating similarly with its *vimardārdha* yields the true *vimardārdha*.

### Explanation

Confirms that converging both *sthityardha* and *vimardārdha* to self-consistent fixed points gives accurate ingress and egress times for a solar eclipse.

## 5.18

### Meaning

Like a lunar eclipse, compute the *bāhu* (from the desired time); multiply it by the *sthityardha* computed from the apparent latitude and divide by the parallax-adjusted *sphuṭa-sthityardha* to obtain the scaled *bāhu*; the rest (finding *karṇa* and *grāsa*) is as before.

### Explanation

Because apparent eclipse duration is stretched or compressed by the rate of change of *lambana*, the instantaneous longitudinal separation *bāhu* at any elapsed time *t* is scaled by the ratio (*geocentric-latitude sthityardha*) / (*apparent sthityardha*).

## 5.19

### Meaning

When computing the time of a desired obscuration (*grāsa*) as in a lunar eclipse, multiply it by the parallax-adjusted *sphuṭa-sthityardha* and divide iteratively by the *sthityardha* computed from the apparent latitude, then subtract from the *sthityardha* to get the elapsed time.

### Explanation

Inverts Verse 5.18's scaling ratio so that the time corresponding to a given solar obscuration *g* includes the parallax stretching factor.

## 5.20

### Meaning

The *valana* (orientation angle) and all other details are as in a lunar eclipse; however, because of the Sun's dazzling brilliance, a solar eclipse of less than one-twelfth of the Sun's diameter is not discernible to the eye, whereas for the Moon, due to its mild brightness, an eclipse down to one-sixteenth is observable.

### Explanation

Brahmagupta states practical naked-eye observability thresholds (*anādeśyam* / not to be predicted as visible): 1/12 of the solar disc (1 *aṅgula* out of 12) vs. 1/16 of the lunar disc.

## 5.21

### Meaning

Because solar eclipses in the treatises of Āryabhaṭa and others are not accurate, I have therefore set forth a true, concise, and even simpler method for solar eclipses using the *śaṅku-jyā* (altitude sine).

### Explanation

Introduces a second, shorter parallax algorithm in Verses 5.22–5.24 that uses the *vitribhalagna* altitude sine directly and criticizes Āryabhaṭa's parallax formulation.

## 5.22

### Meaning

Take the *lagna* minus three signs (*vitribhalagna*); find its declination, and combine (add or subtract) with the observer's terrestrial latitude (*akṣāṃśa*); the sine of 90° minus that combined arc (i.e., the *śaṅku* of the *vitribhalagna*) divided into half the square of the radius (specifically *R*²/4, *trijyārdhakṛti*, divided by *śaṅku*) gives the divisor (*cheda*).

### Explanation

This simplified method avoids computing the rising *prāṇas* and *śaṅku* via Chapter 3's full diurnal formula: instead, it directly approximates the meridian zenith distance of the *vitribhalagna* as |φ ± δ(*λ_v*)|, whose cosine is the *vitribhalagna* altitude sine *S_v* = *R* cos(φ ± δ_v)! Dividing (*R*/2)² = *R*²/4 by *S_v* gives *cheda* = *R*² / (4 *S_v*), matching Verse 5.4!

## 5.23

### Meaning

Dividing the sine of the difference between the *vitribhalagna* and the Sun by that *cheda* gives the *lambana* in *ghaṭikās* and fractions; and taking the sine of the sum or difference of the *vitribhalagna* declination, lunar latitude, and terrestrial latitude—

### Explanation

Computes *lambana* = *R* sin(*λ_Sun* − *λ_v*) / *cheda*, and forms the *dṛkkṣepa* zenith distance as |φ ± δ_v ± β| for the *avanati* calculation in the next verse.

## 5.24

### Meaning

Multiplying that sine (*dṛkkṣepa-jyā*) by the difference between the mean daily motions of the Moon and Sun, scaled by 15 (matching the 1/15 parallax ratio of Verse 5.11, printed as *pañcadaśabhirguṇitā*), and dividing by the radius gives the *avanati*.

### Explanation

Calculates the *avanati* (latitudinal parallax in arcminutes) directly from *R* sin(φ ± δ_v ± β) × (*v_Moon* − *v_Sun*) / (15 × *R*), matching the 49' maximum horizontal parallax difference of Verse 5.11 (note that the printed reading *pañcadaśabhirguṇitā* stands for the 15-factor scaling in the denominator/conversion relative to *tithi* or *aṅgula* units).

## 5.25

### Meaning

All remaining steps are accurate as before using the true Sun, Moon, and node taught in the *Brāhma* system; because those taught by Āryabhaṭa and others are inaccurate, their solar eclipses are likewise inaccurate.

### Explanation

Concludes the solar eclipse chapter by reiterating that reliable solar eclipse predictions depend on the underlying accuracy of the true solar, lunar, and nodal longitudes as well as the parallax formulation.

## 5.26

### Meaning

When only one *aṅgula* (or small rim) remains uneclipsed on the lunar disc, its color appears red; whereas the color of an eclipsed Sun is everywhere prescribed as black.

### Explanation

Contrasts the visual appearance of near-total lunar eclipses (reddish hue from Earth's atmosphere) with solar eclipses (dark black silhouette of the unilluminated lunar disc against the Sun).

## 5.27

### Meaning

Thus is completed the fifth chapter on solar eclipses (*Arkagrahaṇa*), in twenty-seven (colophon: twenty-six, *ṣaḍviṃśatyā*) *āryā* verses, treating desired obscuration, totality, half-duration, *avanati*, *lambana*, and the rest.

### Explanation

The colophon verse summarizes Chapter 5's contents; Dvivedin's printed edition numbers twenty-seven verses (`5.1`–`5.27`).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
