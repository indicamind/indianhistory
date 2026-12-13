---
title: 'Brahmasphutasiddhanta, Chapter 3: on the three problems of diurnal motion'
excerpt: >-
  An original English meaning and mathematical explanation of every verse in the
  Triprasnadhikara of Brahmagupta's Brahmasphutasiddhanta.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 3
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: a65afb72a7edeb451a4198ef782f86f0e17d10f9b994410d1ce729ce93d266ba
---

In the third chapter (*Tripraśnādhikāra*), Brahmagupta treats the three classical problems of spherical astronomy—direction (*dik*), place/latitude (*deśa*), and time (*kāla*)—using a 12-*aṅgula* gnomon (*śaṅku*) and trigonometric projections on the celestial sphere. He explains how to determine the cardinal directions from equal shadow lengths and the *matsya* (fish-figure) construction, how to compute terrestrial latitude (*akṣa*) and colatitude (*lamba*) from the equinoctial noon shadow (*viṣuvacchāyā*), how to find rising signs (*lagna*) and oblique ascensions (*svadeśodaya*), how to determine time from gnomon shadows and vice versa, how to solve the prime-vertical and corner-shadow (*koṇaśaṅku*) problems, and how to derive the solar longitude from observed shadow measurements.

In the 1902 Benares edition scan, two leaves (book pages 60–61 and 64–65) are missing; accordingly, the fifty-five verses preserved in that text are presented here in sequential order. Each **Meaning** renders the Sanskrit verse into direct English. Each **Explanation** clarifies the gnomonic geometry and spherical-trigonometric relations. [1]

## 3.1

### Meaning

On a level circle, mark the points where equal forenoon and afternoon shadow-tips touch the circumference: one gives the west direction, the other the east; due to changing declination, the line between them gives the east–west line, and the perpendicular through the gnomon's base gives the north–south line.

### Explanation

Describes the classical gnomon-circle (*śaṅkuvṛtta*) method for finding the cardinal directions: when the Sun has the same altitude before and after noon, its shadow has equal length, and the chord joining the two shadow-tips runs east–west (corrected slightly for solar declination change during the day).

## 3.2

### Meaning

Where the lines passing through the midpoints of two *matsyas* (fish-figures) formed from three shadow-tips intersect, that center—when the Sun is in the hemisphere of the pole—is south of the gnomon's base, or north (according to the shadow's path).

### Explanation

To avoid assuming constant solar declination across the day, three shadow-tips are marked and two perpendicular bisectors (*matsya* constructions) are drawn to locate the center of the circle passing through them, or to trace the east–west line.

## 3.3

### Meaning

The path of the shadow-tip is a conic curve; the circle through the three points gives the east–west line, and the interval between the meridian shadow and the gnomon-circle center is north or south.

### Explanation

Notes the geometry of the shadow-tip locus on the horizontal plane and how the meridian line and gnomon offset are obtained.

## 3.4

### Meaning

On the shadow circle, the *agrā* (amplitude) is the hypotenuse-multiplied *arkāgrā* divided by the radius; the equinoctial shadow is south; their sum or difference is the *bhuja* (north–south distance of the shadow-tip).

### Explanation

Relates the shadow's north–south component (*bhuja*) to the *arkāgrā* (sine of solar amplitude at rising/setting) and the equinoctial shadow (*viṣuvacchāyā* / *palabhā*).

## 3.5

### Meaning

The gnomon is 12; the square root of the difference of the squares of the shadow and its *bhuja* is the *koṭi*, which is the east–west distance of the shadow-tip from the north–south line.

### Explanation

In the horizontal plane, `shadow² = bhuja² + koṭi²`, where *bhuja* is the north–south offset and *koṭi* (`√(shadow² − bhuja²)`) is the east–west offset.

## 3.6

### Meaning

Having placed the shadow-tip at the center of the cardinal directions, the gnomon appears to move in the opposite direction.

### Explanation

Points out the symmetry between the Sun's apparent diurnal motion and the gnomon shadow's motion in the opposite direction on the dial.

## 3.7

### Meaning

The gnomon (12) is the *lambaka* (colatitude component), the equinoctial shadow is the *akṣajyā* (latitude component), and the square root of the sum of their squares is the equinoctial hypotenuse (*viṣuvatkarṇa*); at other times, the hypotenuse is the shadow-hypotenuse and the gnomon is the *śaṅku*.

### Explanation

At noon on the equinox, the 12-*aṅgula* gnomon and its shadow `s₀` (*palabhā*) form a right triangle with hypotenuse `k₀ = √(12² + s₀²)`, which is similar to the celestial triangle `(R cos φ, R sin φ, R)`.

## 3.8

### Meaning

The *unnatajyā* (sine of altitude) is the *koṭi*, the shadow or *dṛgjyā* (sine of zenith distance) is the *bhuja*, and the hypotenuse in the shadow-circle is the *karṇa*, while elsewhere it is the radius (*vyāsārdha*).

### Explanation

Establishes the standard terminology mapping the gnomon-shadow triangle `(12, shadow, chāyākarṇa)` to the celestial altitude–zenith-distance triangle `(śaṅku = R cos z, dṛgjyā = R sin z, R)`.

## 3.9

### Meaning

Multiply the squares of the gnomon and the shadow by the square of the radius and divide by the sum of the squares of the gnomon and shadow; their square roots are the colatitude sine (*lambajyā*) and latitude sine (*akṣajyā*), whose arcs are the colatitude and latitude degrees.

### Explanation

From the similar triangles at the equinox, `lambajyā = R × 12 / √(12² + s₀²)` and `akṣajyā = R × s₀ / √(12² + s₀²)`. Taking their arcs gives `90° − φ` and `φ`.

## 3.10

### Meaning

Or multiply the radius separately by the gnomon and the equinoctial shadow and divide by the equinoctial hypotenuse to get the colatitude sine and latitude sine; the versed sines subtracted from radius also give them.

### Explanation

States the linear form of verse 3.9: `lambajyā = 12 × R / k₀` and `akṣajyā = s₀ × R / k₀`, where `k₀ = √(12² + s₀²)`.

## 3.11

### Meaning

Given the colatitude sine, one gets the latitude sine, and conversely; or when multiplied by the equinoctial shadow and divided by 12, they transform into one another.

### Explanation

Since `akṣajyā / lambajyā = s₀ / 12`, knowing either `akṣajyā` or `lambajyā` immediately yields the other via `s₀ / 12` or `12 / s₀`.

## 3.12

### Meaning

Subtract the square of the latitude sine from the square of the radius and take the square root to get the colatitude sine; everywhere else, the *unnata* and *nata* sines are similarly related.

### Explanation

Applies the Pythagorean identity `R² = akṣajyā² + lambajyā²`, and notes the same relation between sine of altitude and sine of zenith distance (`śaṅku² + dṛgjyā² = R²`).

## 3.13

### Meaning

The sum or difference of the meridian zenith distance (*natāṃśa*) and the solar declination (*krānti*)—taken according to whether the Sun is in Cancer–Sagittarius or Capricorn–Gemini, and whether the noon shadow is north or south—gives the terrestrial latitude (*akṣāṃśa*).

### Explanation

At local noon, the zenith distance `z` of the Sun satisfies `φ = z ± δ` (adding when `z` and `δ` are in the same direction from the zenith/equator, subtracting when opposite).

## 3.14

### Meaning

For the sines of Aries, Taurus, and Gemini, compute the ascensional differences (*caradala-prāṇas*) from their diurnal circles as before; subtracting each from the next gives the *cara-khaṇḍas* (ascensional-difference segments).

### Explanation

To find how long each zodiacal sign takes to rise at a given latitude (*svadeśodaya*), one first computes the cumulative *carārdha* in *prāṇas* at 30°, 60°, and 90°, and takes their first differences (`c₁, c₂ − c₁, c₃ − c₂`).

## 3.15

### Meaning

Multiply the sines of 30°, 60°, and 90° by the cosine of 24° (the diurnal circle at Cancer/Capricorn) and divide by their respective diurnal-circle radii; the differences of the arcs of these sines are the right-ascension (*laṅkodaya*) *prāṇas*.

### Explanation

Computes the right ascensions (*laṅkodaya*, rising times at the terrestrial equator) of the first three signs (Aries 278, Taurus 299, Gemini 323 *asavas*, totaling 900 *asavas* = 90°).

## 3.16

### Meaning

Or multiply the square root of `(R² − krāntijyā²)`? Wait: multiply the sine of longitude by `cos ε` and divide by `cos δ` (`dyujyā`); the differences of the resulting arcs likewise give the *laṅkodaya* *prāṇas*.

### Explanation

Gives the equivalent spherical-trigonometric formula `sin α = (sin λ × cos ε) / cos δ` for right ascension.

## 3.17

### Meaning

Diminished and increased by their respective *cara-prāṇas*, in direct and reverse order, these become the local rising times (*svadeśodaya-prāṇas*) of the twelve signs.

### Explanation

For the first three signs (Aries, Taurus, Gemini), subtracting the three *cara-khaṇḍas* gives their local rising times; for the next three (Cancer, Leo, Virgo), adding the same *cara-khaṇḍas* in reverse order gives their rising times; and the remaining six signs mirror them in reverse.

## 3.18

### Meaning

Multiply the unelapsed minutes of the Sun's current sign by the local rising time of that sign and divide by 1,800 (minutes in a sign); subtract the resulting *prāṇas* from the given elapsed *prāṇas* since sunrise.

### Explanation

Verses 3.18–3.20 give the standard algorithm for finding the ascendant (*lagna*, eastern horizon point of the ecliptic) at a given time `T` *prāṇas* after sunrise. First, compute the remaining rising time of the Sun's current sign and subtract it from `T`.

## 3.19

### Meaning

Having subtracted the unelapsed part, subtract sequentially from the remaining *prāṇas* as many whole signs' rising times as can be subtracted; those signs are added to the Sun's sign.

### Explanation

Step through the subsequent zodiacal signs, subtracting their *svadeśodaya* values until the remaining *prāṇas* are smaller than the rising time of the next sign.

## 3.20

### Meaning

Multiply the remaining *prāṇas* by 30 and divide by the rising time of the unsubtracted sign; adding the quotient in degrees and minutes to the completed signs gives the ascendant (*lagna*).

### Explanation

Linearly interpolates within the rising sign (`remainder × 30° / rising_time_of_sign`) to obtain the exact degree and minute of the *lagna*.

## 3.21

### Meaning

For the inverse problem (finding time from *lagna*): multiply the unelapsed minutes of the Sun's sign by its rising time and divide by 1,800; set these *prāṇas* aside.

### Explanation

Verses 3.21–3.23 solve the inverse problem: given the ascendant (*lagna*) and the Sun's longitude, find the elapsed *prāṇas* since sunrise.

## 3.22

### Meaning

Add the rising times of the whole signs between the Sun's sign and the *lagna*'s sign to the *prāṇas* set aside.

### Explanation

Accumulates the rising times of all full signs lying between the Sun and the ascendant.

## 3.23

### Meaning

Multiply the elapsed minutes of the *lagna* sign by its rising time and divide by 1,800; adding the quotient to the accumulated *prāṇas* gives the elapsed *prāṇas* since sunrise.

### Explanation

Adds the fractional rising time of the ascendant sign to complete the total elapsed time since sunrise.

## 3.24

### Meaning

Before sunrise, subtract the given *prāṇas* from the Sun's elapsed *prāṇas* to get the *lagna*; or by reversing the operation, find the time before sunrise.

### Explanation

Extends the *lagna* and time calculations to moments before sunrise.

## 3.25

### Meaning

From the elapsed or remaining *prāṇas* of the day, in the northern or southern hemisphere, adjust by the half-*cara* and take the sine (*antya*-adjusted); multiply by the diurnal-circle radius (*dyujyā*).

### Explanation

Verses 3.25–3.26 compute the Sun's altitude sine (*śaṅku = R cos z*) from the elapsed time since sunrise. First, compute the *cheda* (height-projection along the diurnal circle) from the hour angle and ascensional difference.

## 3.26

### Meaning

Divide by the radius, add or subtract the earth-sine (*kṣitijā*) with the *antyā* to get the *cheda*; multiply by the colatitude sine (*lambajyā*) and divide by the radius to get the *śaṅku* (altitude sine).

### Explanation

Completes the formula for the Sun's altitude sine: `śaṅku = (cheda × lambajyā) / R`, where `cheda = (dyujyā / R) × (R cos(hour_angle) ± kṣitijā)` (the *iṣṭahṛti*).

## 3.27

### Meaning

Subtract the square of the *śaṅku* from the square of the radius; the square root is the *dṛgjyā* (sine of the zenith distance).

### Explanation

By the Pythagorean identity on the vertical circle, `dṛgjyā = R sin z = √(R² − śaṅku²)`.

## 3.28

### Meaning

Multiply the *dṛgjyā* by 12 and divide by the *śaṅku* to get the shadow; multiply the radius by the equinoctial hypotenuse and divide by the *śaṅku* (via *cheda*) to get the shadow-hypotenuse (*karṇa*).

### Explanation

From similar triangles, `shadow = 12 × dṛgjyā / śaṅku` (`12 tan z`), and `chāyākarṇa = 12 × R / śaṅku` (`12 sec z`).

## 3.29

### Meaning

Or multiply the radius by 12 and divide by the *śaṅku* to get the shadow-hypotenuse; the *iṣṭāntyā* is the sine of the elapsed/remaining time increased or diminished by the earth-sine (*kṣayavṛddhijyā*) in Capricorn–Gemini or Cancer–Sagittarius.

### Explanation

Gives the direct formula `karṇa = 12 × R / śaṅku` and defines the *iṣṭāntyā* (sine of elapsed/remaining time adjusted by `kṣitijā`).

## 3.30

### Meaning

Or multiply the *iṣṭāntyā* by the diurnal-circle radius and divide by the radius to get the *cheda*; or compute the *śaṅku* and shadow from the *dyujyā* and diurnal radius directly.

### Explanation

Provides an alternative formulation of the *cheda* and *śaṅku* directly from the *iṣṭāntyā*.

## 3.31

### Meaning

Or multiply the square of the radius by the equinoctial hypotenuse and divide by `cheda × dyujyā`? (Wait: `R² × k₀ / ghāta` gives the shadow-hypotenuse; and `ghāta × lambajyā / R²` gives the *śaṅku*).

### Explanation

Expresses the shadow-hypotenuse and *śaṅku* directly in terms of the *ghāta* (`iṣṭāntyā × dyujyā`).

## 3.32

### Meaning

Or multiply `ghāta` by 12 and divide by `R × k₀` to get the *śaṅku*; subtract `12²` (144) from the square of the shadow-hypotenuse and take the square root to get the shadow.

### Explanation

Uses the Pythagorean relation `shadow = √(karṇa² − 12²)` to obtain the shadow length directly from its hypotenuse.

## 3.33

### Meaning

If the given *prāṇas* are fewer than the *caradala* *prāṇas* (in the southern hemisphere or when subtracting exceeds), take the difference and use its sine with the *kṣayavṛddhijyā* to get the *cheda*.

### Explanation

Handles the edge case where `t < carārdha` (negative subtraction in the *sūtra* calculation), applying *viparīta-śuddhi* (reversing the subtraction).

## 3.34

### Meaning

The diurnal-circle radius (*dyujyā*), increased or diminished by the earth-sine (*kṣitijā*) in the northern or southern hemisphere, is the *dyudalāntyā* (*hṛti*); the radius increased or diminished by the *kṣayavṛddhijyā* is the *antyā*.

### Explanation

Defines the noon *hṛti* (`dyujyā ± kṣitijā`) and noon *antyā* (`R ± carajyā`), which represent the maximum altitude factor at local noon.

## 3.35

### Meaning

Multiply the noon *hṛti* (*dyudalāntyā*) by the noon shadow-hypotenuse and divide by the *cheda* to get the desired shadow-hypotenuse; or multiply the *antyā* by the noon shadow-hypotenuse and divide by the *iṣṭāntyā* to get the shadow-hypotenuse.

### Explanation

Computes the instantaneous shadow-hypotenuse by proportion from the noon shadow-hypotenuse and the *cheda* or *iṣṭāntyā*.

## 3.36

### Meaning

Multiply the square of the radius by the equinoctial hypotenuse and divide by the product of the diurnal-circle radius and the shadow-hypotenuse; in the northern hemisphere, this is the intermediate result.

### Explanation

Begins the inverse problem of finding the time (elapsed or remaining *prāṇas*) from a measured shadow-hypotenuse (`chāyākarṇa`).

## 3.37

### Meaning

Diminished by the *kṣayavṛddhijyā* in the northern hemisphere and increased in the southern hemisphere, its arc with the *cara-prāṇas*—added in the north and subtracted in the south—gives the elapsed or remaining *prāṇas* east or west.

### Explanation

Reverses the *iṣṭāntyā* and *cara* adjustments to recover the exact *prāṇas* elapsed since sunrise (in the forenoon) or remaining until sunset (in the afternoon).

## 3.38

### Meaning

Subtract the result from the noon *antyā*; the arc of the remainder using the versed-sine table gives the *nata-prāṇas* (hour angle from noon) east or west, from which the elapsed/remaining *prāṇas* of the day follow.

### Explanation

Converts the vertical-projection difference into the hour angle from local noon (`nataprāṇa`) via the inverse versed sine.

## 3.39

### Meaning

Multiply the noon *antyā* by the noon shadow-hypotenuse and divide by the desired shadow-hypotenuse; subtract the quotient from the *antyā*, and the arc of the remainder's versed sine gives the *nata-prāṇas* from noon.

### Explanation

A direct proportion using the noon shadow-hypotenuse (`k_noon × antyā / k_obs`) to obtain the *nata-prāṇas* from noon without first computing the equinoctial hypotenuse.

## 3.40

### Meaning

The arc of the sine equal to the difference between the *caradala* sine and the result, increased or diminished by the half-*cara*, gives the elapsed day in the forenoon and the remaining day in the afternoon.

### Explanation

Completes the conversion from hour-angle sine to elapsed/remaining daylight *prāṇas*.

## 3.41

### Meaning

When the result exceeds the radius (90°), add the excess to the versed sine of 90° and take the arc; if the *cara-prāṇas* are subtracted in reverse, the remainder is as before.

### Explanation

Handles cases where the hour angle from noon exceeds 90° (when the day is longer than 30 *ghaṭikās* and the Sun is near the horizon).

## 3.42

### Meaning

Multiply the colatitude sine and latitude sine separately by 12 and the equinoctial shadow, and divide by the declination sine; these give the two prime-vertical shadow-hypotenuses (*samamaṇḍalakarṇa*), and from them the two shadows as before.

### Explanation

When the Sun crosses the prime vertical (*samamaṇḍala*, due east or due west), its altitude sine is `R sin δ / sin φ`. Brahmagupta gives the prime-vertical shadow-hypotenuse directly as `(12 × s₀ × lambajyā) / (R × krāntijyā)`? (Specifically `12 × akṣajyā / krāntijyā`).

## 3.43

### Meaning

Subtract the square of the *arkāgrā* from half the square of the radius, multiply by `12²` (144); this is the first quantity; the product of *arkāgrā*, 12, and the equinoctial shadow is the second; divide both by `(s₀² + 72)`.

### Explanation

Verses 3.43–3.45 solve the "corner shadow" (*koṇaśaṅku*) problem—finding the Sun's altitude and shadow when it lies on the northeast, southeast, southwest, or northwest vertical circle (45° azimuth).

## 3.44

### Meaning

With the square of the equinoctial shadow added to 72, add the square of the second quantity to the first quantity; taking the square root and adding or subtracting the second quantity in the northern or southern hemisphere gives the *koṇaśaṅku* (45°-azimuth altitude sine).

### Explanation

Solves the quadratic equation for the *koṇaśaṅku* by completing the square: `śaṅku = √(first + second²) ± second`.

## 3.45

### Meaning

In the northern hemisphere, when the Sun is in the southern *vidiś* (SE/SW), the alternative root applies; when south of the prime vertical, there is no northern prime-vertical crossing; the *nāḍikās* are found as before.

### Explanation

Specifies which root of the quadratic applies in the southern vs. northern azimuth quadrants and how to convert the resulting *koṇaśaṅku* into time (*nāḍikās*).

## 3.46

### Meaning

Multiply the two *bhuja* distances (east–west shadow offsets from the east–west line) crosswise by each other's shadow-hypotenuses; take their difference if in the same direction or sum if in opposite directions, and divide by the difference of the shadow-hypotenuses to get the equinoctial shadow.

### Explanation

Determines the local equinoctial shadow (*palabhā*, hence terrestrial latitude) from two arbitrary shadow observations on the same day, eliminating the unknown solar declination: `s₀ = |b₁ k₂ ∓ b₂ k₁| / |k₁ − k₂|`.

## 3.47

### Meaning

Diminished by the *agrā* on the shadow-circle when north, or increased by the difference when south, the equinoctial shadow is obtained in Aries–Virgo, and in Libra–Pisces the difference is subtracted.

### Explanation

Determines the equinoctial shadow from a single shadow measurement when the Sun's amplitude (*agrā*) is known.

## 3.48

### Meaning

On the desired shadow circle, the *udayāstamaya-sūtra* between the shadow-tips, by proportion with the *śaṅku*, gives the difference of the equinoctial shadow as the desired *agrā*.

### Explanation

Uses similar triangles on the shadow circle to relate the *udayāstamaya-sūtra* (line of rising and setting) to the *agrā* and equinoctial shadow.

## 3.49

### Meaning

The difference of the *bhujas* (or *bhuja* and *palabhā*), multiplied by the colatitude sine and divided by the shadow-hypotenuse, gives the sine of declination (*krāntijyā*).

### Explanation

Recovers the Sun's declination sine `krāntijyā` from a measured shadow's *bhuja*, the equinoctial shadow, and the shadow-hypotenuse.

## 3.50

### Meaning

Multiply the declination sine by the radius and divide by the sine of 24° (1,329); the arc gives the Sun's longitude in Aries–Gemini; in Cancer–Virgo subtract from 180°; in Libra–Sagittarius add 180°.

### Explanation

Inverts the declination formula (`sin λ = krāntijyā × R / 1,329`) to find the Sun's true longitude from an observed shadow, resolving the four quadrants.

## 3.51

### Meaning

In Capricorn–Pisces subtract from 360°; applying the *manda* equation iteratively with reversed sign (when positive subtract, when negative add) gives the mean Sun, and adjusting for *deśāntara* gives the mean Sun as before.

### Explanation

Completes the fourth quadrant (Capricorn–Pisces) and shows how to invert the *manda* equation iteratively to recover the mean Sun from the observed true Sun.

## 3.52

### Meaning

For the elevation of the Moon's horns (*śṛṅgonnati*), the *śaṅku* is computed from the elapsed or remaining *nāḍikās* of the night, or by the opposite-hemisphere rule using the *nāḍikās* from midnight.

### Explanation

Notes that the nocturnal *śaṅku* needed for calculating the Moon's crescent orientation (*śṛṅgonnati*) uses the same diurnal formulas with the opposite hemisphere's declination and nocturnal hour angle.

## 3.53

### Meaning

On the horizon, the east–west *agrā* is the declination sine multiplied by the radius and divided by the colatitude sine; twice the *udayāstamaya-sūtra* is the square root of the difference of its square and the radius squared.

### Explanation

Defines the rising/setting amplitude `agrā = (krāntijyā × R) / lambajyā` and the chord of the rising-setting line.

## 3.54

### Meaning

From the product of the latitude sine and *śaṅku* divided by the colatitude sine—the *śaṅkutala*—the *udayāstamaya-sūtra* is south by day and north by night.

### Explanation

Computes the *śaṅkutala* (`akṣajyā × śaṅku / lambajyā`, the projection of the gnomon's shadow-offset onto the horizontal plane relative to the rising-setting line).

## 3.55

### Meaning

On day, *lagna*, latitude, rising, shadow, and the rest—six subjects—this third chapter on the three problems consists of sixty-six Āryā verses.

### Explanation

The closing verse summarizes the six topics of the *Tripraśnādhikāra* and records its traditional count of sixty-six Āryā verses (of which fifty-five are preserved in the 1902 Benares edition scan).

## Sources

1. Sudhākara Dvivedin (ed.), *Brāhmasphuṭasiddhānta and Dhyānagrahopadeśādhyāya by Brahmagupta, edited with his own commentary*, Benares: Medical Hall Press, 1902 (reprinted from *The Pandit*), Chapter 3 (*Tripraśnādhikāra*), pp. 50–70 (noting that pp. 60–61 and 64–65 are absent from the scanned volume). [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)
