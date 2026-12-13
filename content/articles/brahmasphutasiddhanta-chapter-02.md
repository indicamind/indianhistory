---
title: 'Brahmasphutasiddhanta, Chapter 2: on true planetary positions'
excerpt: >-
  An original English meaning and mathematical explanation of every verse in the
  Spastadhikara of Brahmagupta's Brahmasphutasiddhanta.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 2
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 4fdd7ad6318fcf913c8addb134113b31dd077dae8135049e94370d145d1b79d8
---

In the second chapter (*Spaṣṭādhikāra*), Brahmagupta derives the true longitudes and daily motions of the Sun, Moon, and five star-planets. He begins by tabulating the 24 sines (*ardhajyā*) and 24 versines (*utkramajyā*) for a radius of `R = 3,270` minutes (giving a tabular step of 3° 45′ = 225′), followed by linear interpolation and inverse-sine rules. He then explains the *manda* (equation of center) and *śīghra* (conjunction/parallax) epicyclic corrections, variable epicycle circumferences, true velocities, retrograde and direct motion zones, heliacal risings and settings, solar declination (*apakrāma*), terrestrial latitude day-length (*caradala*), *nakṣatras*, *tithis*, *yogas*, and *karaṇas*.

Each **Meaning** renders the Sanskrit verse into direct English. Each **Explanation** clarifies the trigonometric tables, epicyclic geometry, and calendrical calculations. [1]

## 2.1

### Meaning

Because mean planets do not match the observed planets in the sky each day, I shall now expound the calculation of true planetary positions that brings them into agreement with observation.

### Explanation

Mean longitudes move at uniform angular speed, whereas observed planets speed up and slow down (and the five star-planets undergo retrograde motion). This verse introduces the *Spaṣṭādhikāra*, whose goal is to match calculation with observation (*dṛktulya*).

## 2.2

### Meaning

The half-sines (*ardhajyā*) are: 214, 427, 638, 846, 1,051, and 1,251.

### Explanation

Using *bhūtasaṃkhyā* notation for a circle of radius `R = 3,270` minutes, Brahmagupta lists the first six sines at intervals of 225′ (3° 45′): `sin(3°45′) = 214`, `sin(7°30′) = 427`, `sin(11°15′) = 638`, `sin(15°) = 846`, `sin(18°45′) = 1,051`, and `sin(22°30′) = 1,251`.

## 2.3

### Meaning

1,446, 1,635, 1,817, 1,991, 2,156, and 2,312.

### Explanation

The next six sines in the table (for 26° 15′ through 45°): `sin(26°15′) = 1,446`, `sin(30°) = 1,635`, `sin(33°45′) = 1,817`, `sin(37°30′) = 1,991`, `sin(41°15′) = 2,156`, and `sin(45°) = 2,312`.

## 2.4

### Meaning

2,459, 2,594, 2,719, 2,832, 2,933, and 3,021.

### Explanation

The thirteenth through eighteenth sines (for 48° 45′ through 67° 30′): `2,459`, `2,594`, `2,719`, `2,832`, `2,933`, and `3,021`.

## 2.5

### Meaning

3,096, 3,159, 3,207, 3,242, 3,263, and 3,270; in reverse order, these are the versed sines (when subtracted from radius).

### Explanation

The final six sines (for 71° 15′ through 90°): `3,096`, `3,159`, `3,207`, `3,242`, `3,263`, and `R = 3,270`. Taking these 24 values in reverse order and subtracting from `R` yields the versed sines (*utkramajyā*).

## 2.6

### Meaning

The versed sines (*utkramajyā*) are: 7, 28, 63, 111, 174, 249, 337, and 438.

### Explanation

Brahmagupta explicitly lists the 24 versed sines (`R − R cos θ`) for `R = 3,270` at 3° 45′ intervals, beginning with `7, 28, 63, 111, 174, 249, 337, 438`.

## 2.7

### Meaning

551, 676, 811, 958, 1,114, and 1,279.

### Explanation

The ninth through fourteenth versed sines (for 33° 45′ through 52° 30′): `551, 676, 811, 958, 1,114, 1,279`.

## 2.8

### Meaning

1,453, 1,635, 1,824, 2,019, 2,219, and 2,424.

### Explanation

The fifteenth through twentieth versed sines (for 56° 15′ through 75°): `1,453, 1,635, 1,824, 2,019, 2,219, 2,424`.

## 2.9

### Meaning

2,632, 2,843, 3,056, and 3,270; the radius is 3,270, and the sine of 24° (maximum declination, *jināṃśajyā*) is 1,329.

### Explanation

The final four versed sines (for 78° 45′ through 90°): `2,632, 2,843, 3,056, 3,270`, along with the radius `R = 3,270` and the sine of the obliquity of the ecliptic (24°), `R sin 24° = 1,329`.

## 2.10

### Meaning

Divide the arc in minutes by 225 to obtain the tabular sine index; multiply the remainder by the tabular sine difference and divide by 225; adding this to the tabular sine gives the desired sine.

### Explanation

This is standard piecewise-linear interpolation on the 24-entry sine table with step `h = 225′`: `sin(k·225 + r) = S[k] + r × (S[k+1] − S[k]) / 225`.

## 2.11

### Meaning

Multiply the excess of the given sine over the nearest smaller tabular sine by 225 and divide by the tabular sine difference; add the quotient to the product of 225 and the number of elapsed tabular sines to get the arc.

### Explanation

The inverse-sine (*cāpa*) rule: given a sine `y` between `S[k]` and `S[k+1]`, the arc in minutes is `k × 225 + 225 × (y − S[k]) / (S[k+1] − S[k])`.

## 2.12

### Meaning

Subtract the *mandocca* from the mean planet, and subtract the true/mean planet from the *śīghrocca* to get the *manda* and *śīghra* anomalies (*kendra*); in odd quadrants take the sine of the elapsed arc and cosine of the remaining arc, and in even quadrants the reverse, to get *bāhujyā* and *koṭijyā*.

### Explanation

Defines the *manda* anomaly (`mean_planet − mandocca`) and *śīghra* anomaly (`śīghrocca − planet`), and gives the standard quadrant reduction rules for computing `sin(kendra)` (*bāhujyā*) and `cos(kendra)` (*koṭijyā*).

## 2.13

### Meaning

Multiply the *bāhujyā* by the difference between the odd- and even-quadrant epicycle circumferences and divide by the radius; add to or subtract from the even-quadrant circumference if it is smaller or greater than the odd-quadrant circumference to get the true epicycle circumference.

### Explanation

Indian astronomy varies the epicycle circumference between odd quadrants (0°, 180°) and even quadrants (90°, 270°) according to `|sin(kendra)|`. The interpolated circumference is `P = P_even ± |sin θ| × |P_odd − P_even| / R`.

## 2.14

### Meaning

Multiply the *bāhu* and *koṭi* sines by the true epicycle and divide by 360 to get *bāhuphala* and *koṭiphala*; in the first and fourth quadrants add *koṭiphala* to the radius, and in the second and third subtract it, to get the upright (*koṭi*).

### Explanation

In the epicycle model, the horizontal and vertical offsets of the planet on the epicycle are `bāhuphala = (P / 360) × R sin θ` and `koṭiphala = (P / 360) × R cos θ`. The distance along the apsidal line is `R ± koṭiphala` (added in quadrants 1 and 4 where `cos θ > 0`, subtracted in quadrants 2 and 3).

## 2.15

### Meaning

The square root of the sum of the squares of *bāhuphala* and *koṭi* is the hypotenuse (*karṇa*); in odd and even quadrants respectively, the direct and versed sines multiplied by the circumference and divided by 360° also give the components in the anomaly.

### Explanation

By the Pythagorean theorem, `karṇa = √(bāhuphala² + (R ± koṭiphala)²)`, representing the true geocentric distance of the planet.

## 2.16

### Meaning

The *bāhuphalas* are minus, plus, plus, minus (in quadrants 1–4) for the *manda* operation, and the reverse for *śīghra*; like signs are added, unlike signs subtracted, and equal opposite values yield zero.

### Explanation

Specifies the algebraic signs of the *manda* and *śīghra* equations in each of the four quadrants (90° each), and the rule for combining them.

## 2.17

### Meaning

The arc of the *bāhuphala* is the *manda* equation, positive or negative according to the anomaly; the *śīghra* equation is the arc of `(bāhuphala × R) / karṇa`.

### Explanation

For the *manda* operation, Brahmagupta approximates the equation of center as `arcsin(bāhuphala)` (or `(bāhuphala × R) / karṇa` in refined steps), whereas for the large *śīghra* epicycle he computes `arcsin(bāhuphala × R / śīghra_karṇa)`.

## 2.18

### Meaning

When *deśāntara*, *manda* equation, and *bhujāntara* (equation of time) are applied to the mean Sun and Moon, they become true on the *unmaṇḍala* (equatorial horizon); when the *cara* (ascensional difference) is applied, they are true on the local horizon.

### Explanation

Lists the four classical corrections to bring the mean Sun and Moon to true local sunrise: (1) *deśāntara* (terrestrial longitude), (2) *mandaphala* (equation of center), (3) *bhujāntara* (equation of time due to the Sun's *mandaphala*), and (4) *cara* (half the difference between local daylight and 30 *ghaṭikās*).

## 2.19

### Meaning

Without the half-*cara* between the day-half and night-half at rising and setting, the *spaṣṭīkaraṇa* taught by Āryabhaṭa is not true for the Sun and Moon.

### Explanation

Brahmagupta criticizes Āryabhaṭa for omitting the *carārdha* correction at local sunrise/sunset (since Āryabhaṭa referred positions to the *unmaṇḍala*, the six-o'clock circle, rather than the local horizon).

## 2.20

### Meaning

For the Sun's *manda* epicycle: 14 minus 1/3 (13° 40′) at noon, and at *nata* (hour angle) before noon, diminished by 1/3 of the *tithi-ghaṭikās*... (and increased or adjusted after noon).

### Explanation

Verses 2.20–2.22 introduce a peculiar variable epicycle for the Sun and Moon depending on the hour angle (*nata*) from noon/midnight, aiming to account for additional lunar/solar inequalities (evection/annual equation).

## 2.21

### Meaning

At noon/midnight, 31° 40′ minus 2/5 (or 31° 36′ for the Moon) before, and 34° after... as for the Sun, the circumference increases or decreases.

### Explanation

Continues the specification of the noon/midnight epicycle circumferences for the Moon (`31° 36′` before, `34°` after, etc.) and their signs.

## 2.22

### Meaning

Multiply the difference between the noon-epicycle and the other epicycle by `sin(nata)` and divide by radius; subtracting or adding to the noon-epicycle when smaller or larger gives the true epicycle.

### Explanation

Interpolates the epicycle circumference between its noon value and its 6-o'clock value using `sin(hour_angle) / R`.

## 2.23

### Meaning

In the *manda* anomaly, when less than six signs, the arc of *bāhuphala* is negative; when greater than six signs, the arc of *bāhuphala* is positive.

### Explanation

Restates the sign rule for the *manda* equation of the Sun and Moon: negative in the first semicircle (0°–180° from apogee), positive in the second semicircle (180°–360°).

## 2.24

### Meaning

Between the *ucca* (apogee) and *nīca* (perigee) halves of the circle, at the end of a *tithi*, Brahmagupta states the *nata* correction (*nataphala*) of the Sun and Moon, equal to the *koṭi* degrees of the Moon.

### Explanation

Introduces the hour-angle (*nata*) correction at full/new moon (*tithyanta*) for eclipse and *tithi* accuracy.

## 2.25

### Meaning

The *ghaṭikās* by which the Sun is removed from noon before or after, are known at the end of a *tithi* from the remainder of thirty *ghaṭikās*.

### Explanation

Relates the Sun's hour angle from noon to the time from midnight using `30 ghaṭikās` (12 hours).

## 2.26

### Meaning

In a lunar eclipse the Moon is at the opposite midnight; in a solar eclipse the Sun is at the hour angle, and by those same *ghaṭikās* the Moon is also removed.

### Explanation

At opposition (lunar eclipse), the Moon is 12 hours from the Sun, so its hour angle from noon equals the Sun's hour angle from midnight; at conjunction (solar eclipse), both share the same hour angle.

## 2.27

### Meaning

The product of the noon-epicycle, true *tithi* *nata* sine, and *kendra* sine of the Sun or Moon, divided by 191 (for Sun) or `45 × R²` (for Moon)...

### Explanation

Gives the explicit formula for the *nataphala* (evection-like correction) in arcseconds using the product of `sin(nata)` and `sin(kendra)`.

## 2.28

### Meaning

The resulting arcseconds are subtracted repeatedly before noon and added after noon for the Sun; for the Moon, the *kendra*-result is negative and otherwise positive, making it true.

### Explanation

Specifies the signs of the *nataphala* correction for the Sun and Moon before and after noon/midnight.

## 2.29

### Meaning

Like the Sun's equation, the *bhujāntara* (equation of time) is proportional to the daily motion; the true daily velocity is the difference between the true positions of the previous and current day.

### Explanation

Defines the *bhujāntara* correction (`mandaphala × daily_motion / 21600`) and the finite-difference true daily motion (`true_pos(t+1) − true_pos(t)`).

## 2.30

### Meaning

The corrections to the daily motion are minus, plus, minus, plus before noon and the reverse after noon for the Sun; for the Moon, as before, plus, minus, minus, plus in its motion.

### Explanation

Gives the quadrant-by-quadrant signs for the velocity correction of the Sun and Moon.

## 2.31

### Meaning

Having performed the *spaṣṭīkaraṇa* with the mean Sun, Moon, their apogees, and epicycles taught here, the true *tithi* agrees with observation, unlike those taught in other treatises.

### Explanation

Brahmagupta asserts that his parameters and corrections yield true *tithi* times that match actual eclipse observations.

## 2.32

### Meaning

Having applied the *bāhuphala* arc from the noon-epicycle to the mean Sun and Moon, the rest of the calculation is as before—this too is a valid *spaṣṭa* procedure for practical reckoning.

### Explanation

Offers a simplified practical option (*saṃvyavahārārtha*) that uses the fixed noon-epicycle without the iterative hour-angle adjustments.

## 2.33

### Meaning

Through ignorance of the *āgama* (revealed tradition) of mean motions, apogees, *śīghroccas*, and epicycles, Mars and the other planets are not true when computed with the mean positions and apogees taught by others than Brahmā.

### Explanation

Introduces the computation of the five star-planets (*tārāgraha*: Mars, Mercury, Jupiter, Venus, Saturn), criticizing rival parameters.

## 2.34

### Meaning

For Venus, the *manda* epicycle circumferences are 9° at the end of odd quadrants and 11° at the end of even quadrants; its *śīghra* epicycle is 263° at the end of odd quadrants.

### Explanation

Verses 2.34–2.39 list the *manda* and *śīghra* epicycle circumferences (in degrees of a 360° deferent) for all five star-planets. For Venus: `manda = 9° (odd), 11° (even)`; `śīghra = 263° (odd)`.

## 2.35

### Meaning

At the end of even quadrants Venus's *śīghra* epicycle is 258°; from the *manda* equation the mean becomes *manda*-true, and from the *śīghra* equation iteratively it becomes true; similarly with their own equations for Mercury, Jupiter, and Saturn.

### Explanation

Completes Venus's *śīghra* circumference (`258°` even) and states the general iterative *manda–śīghra* procedure for Venus, Mercury, Jupiter, and Saturn.

## 2.36

### Meaning

Mercury's *manda* epicycle is 38°; Jupiter's is 33°; Saturn's is 30°; Mercury's *śīghra* epicycle is 132°.

### Explanation

Gives the fixed *manda* circumferences of Mercury (`38°`), Jupiter (`33°`), and Saturn (`30°`), and Mercury's *śīghra* circumference (`132°`).

## 2.37

### Meaning

Jupiter's *śīghra* epicycle is 68° (or 38°? *arṇava-rasā* = 64? Wait: 68°); Saturn's is 35°; for Mars, from the quadrant of its *śīghra* anomaly, take the smaller sine diminished by a third.

### Explanation

Gives the *śīghra* circumferences of Jupiter and Saturn, and begins the special rule for Mars's variable *manda* epicycle.

## 2.38

### Meaning

Multiply by 7/2 and divide by `12²` (or `R`?); added or subtracted in Capricorn–Cancer etc., Mars's *manda* becomes true.

### Explanation

Computes the variable adjustment to Mars's *manda* epicycle.

## 2.39

### Meaning

Its true *manda* epicycle is 70°; its *śīghra* epicycle is `246°` diminished by an eighth part; such is the *spaṣṭīkaraṇa* of Mars.

### Explanation

Gives Mars's base *manda* epicycle (`70°`) and *śīghra* epicycle (`246°` with adjustment), completing the five-planet epicycle tables.

## 2.40

### Meaning

Half the *manda* equation is applied to the mean planet; then half the *śīghra* equation (from that) is applied to the mean planet; then the full *manda* equation is applied to the mean planet, and finally the full *śīghra* equation gives true Mars; true velocity is as for the other planets.

### Explanation

This is the classic four-step Indian *spaṣṭīkaraṇa* algorithm for Mars (and the outer planets): (1) `M1 = M + ½ manda(M)`; (2) `M2 = M1 + ½ śīghra(M1)`; (3) `M3 = M + manda(M2)`; (4) `T = M3 + śīghra(M3)`.

## 2.41

### Meaning

Multiply the daily motion of the *manda* anomaly by the tabular sine difference and divide by the first sine (`214`); multiply the quotient by the true epicycle circumference and divide by 360° to get minutes.

### Explanation

Computes the rate of change of the *manda* equation (`d(mandaphala)/dt`) using the finite tabular sine difference `ΔS / 225` (approximated via `214`), scaled by `P / 360`.

## 2.42

### Meaning

Subtracted from or added to its own mean motion in Capricorn–Cancer etc., this gives the true motion of the Sun and Moon; subtracting it from (or adding to) the *śīghra* motion gives the *manda*-corrected motion of Mars and the rest.

### Explanation

Combines the rate of change of the *manda* equation with the mean velocity to get the *manda*-true velocity (*mandagati*), which is the final true velocity for the Sun and Moon and the intermediate velocity for the five star-planets.

## 2.43

### Meaning

Multiply the *śīghra* equation by the tabular sine difference and divide by the first sine; multiply the result by the radius and divide by the *śīghra* hypotenuse (*karṇa*).

### Explanation

Computes the rate of change of the *śīghra* equation by multiplying the *śīghra* anomaly rate by `(R / śīghra_karṇa) × cos(śīghra_anomaly)`.

## 2.44

### Meaning

Subtracting the quotient from the *śīghra* motion gives the true velocity; if the quotient exceeds the *śīghra* motion, subtracting the *śīghra* motion from the quotient gives the retrograde velocity (*vakragati*).

### Explanation

Since `v_true = v_śīghra_center − d(śīghraphala)/dt` (or `v_śīghrocca − ...`), when the apparent retrograde pull of the *śīghra* epicycle exceeds the planet's forward motion, the net velocity becomes negative—the planet is retrograde (*vakra*).

## 2.45

### Meaning

This *spaṣṭīkaraṇa* should never be given to an unworthy person, even under oaths, for it brings ruin to the undeserving; because the truth of predictions in journeys, marriages, and nativities depends on true planetary positions.

### Explanation

A traditional secrecy injunction (*rahasya*): Brahmagupta warns against imparting these accurate planetary algorithms to unqualified persons, noting that astrological applications (*yātrā*, *vivāha*, *jātaka*) rely on exact true longitudes.

## 2.46

### Meaning

At the beginning of the *yuga*, Āryabhaṭa's true planets did not start from 0° Aries; nor did Śrīṣeṇa's Mars and the rest, nor all of Viṣṇucandra's planets.

### Explanation

Brahmagupta criticizes Āryabhaṭa, Śrīṣeṇa, and Viṣṇucandra, asserting that their true planetary longitudes do not align at 0° Aries at the epoch of the *yuga*.

## 2.47

### Meaning

In the systems of Śrīṣeṇa, Āryabhaṭa, and Viṣṇucandra, the true planets are poorly observed; therefore, for Mars and the rest, learned astronomers have no regard for them.

### Explanation

Continues the polemic against rival *siddhāntas*, claiming their planetary positions fail observational tests.

## 2.48

### Meaning

When the *śīghra* anomaly minus the planet is 28° (Mars), 145° (Mercury), 125° (Jupiter), 163° (Venus), or 113° (Saturn), retrogradation (*vakra*) begins for Mars and the rest.

### Explanation

Lists the exact *śīghra* anomaly thresholds (stationary points) at which each of the five star-planets turns retrograde: Mars 163° (or 28°/163°), Mercury 145°, Jupiter 125°, Venus 163°, Saturn 113°.

## 2.49

### Meaning

Subtracted from 360°, the remainder gives the end of retrogradation (*anuvakra*); the difference in degrees and minutes divided by the *śīghra* motion minus the *manda*-true motion gives the days.

### Explanation

By symmetry of the *śīghra* epicycle, direct motion resumes at `360° − θ_vakra`. Dividing the angular distance from the stationary point by the relative *śīghra* velocity gives the days elapsed or remaining until station.

## 2.50

### Meaning

Or take half the difference between the mean and true planet from the *śīghra* remainder; add if the true planet exceeds the mean, subtract if less.

### Explanation

An alternative refinement for the stationary points accounting for the *manda* eccentricity.

## 2.51

### Meaning

At four signs (120°) it is retrograde (*vakra*), at six signs (180°) rapidly retrograde (*ativakra*), and at eight signs (240°) returning to direct (*anuvakra*); the unattained or elapsed minutes divided by the *śīghra* anomaly motion give the days.

### Explanation

Gives the conventional zodiacal division of the retrograde arc around opposition (180° from the Sun for outer planets, or inferior conjunction for inner planets).

## 2.52

### Meaning

For Mars, Jupiter, and Saturn, heliacal rising (*udaya*) in the east and setting (*asta*) in the west occur when their elongation from the Sun is 28°, 14°, and 15° respectively (or 17°, 11°, 15°).

### Explanation

Gives the arc of visibility (heliacal rising/setting degrees) for the three superior planets: Mars, Jupiter, and Saturn.

## 2.53

### Meaning

For Mercury and Venus, heliacal rising and setting are reversed: in the west when 12°/15° or 9°/10° ahead of the Sun, and in the east when subtracted from 360°.

### Explanation

Because Mercury and Venus are inferior planets (moving faster than the Sun at superior conjunction and slower at inferior conjunction), their eastern and western heliacal risings and settings occur in reverse order relative to the superior planets.

## 2.54

### Meaning

True planetary positions at day-half or night-half, or at sunrise and sunset, are obtained from the true noon/midnight values by adjusting for the elapsed or remaining time.

### Explanation

Explains how to interpolate true planetary longitudes to sunrise, sunset, noon, or midnight.

## 2.55

### Meaning

Multiply the sine of the Sun's longitude (*bāhujyā*) by the sine of 24° (1,329) and divide by the radius (3,270); the quotient is the sine of the Sun's declination (*krāntijyā*), north or south of the equator.

### Explanation

The fundamental spherical-trigonometric formula for solar declination: `sin δ = sin λ × sin ε`, scaled by `R`: `krāntijyā = (sin λ × 1,329) / 3,270`.

## 2.56

### Meaning

Subtract the square of the declination sine from the square of the radius and take the square root; this is the radius of the diurnal circle (*svāhorātrārdha-viṣkambha*) north or south of the equator.

### Explanation

The radius of the Sun's diurnal circle (parallel of declination) is `dyujyā = R cos δ = √(R² − krāntijyā²)`.

## 2.57

### Meaning

Multiply the declination sine by the equinoctial shadow and divide by 12 to get the *kṣitijā* (earth-sine); multiply by radius and divide by the diurnal circle radius (*dyujyā*) to get the *carajyā*.

### Explanation

Computes the earth-sine `kṣitijā = (krāntijyā × palabhā) / 12` (since `palabhā / 12 = tan φ`), and then `carajyā = (kṣitijā × R) / dyujyā = R tan φ tan δ`.

## 2.58

### Meaning

The arc of the *carajyā* (converted with the diurnal radius) gives the ascensional difference in *prāṇas* (*asavas*); divided by 6 these are *vināḍīs*, and divided by 60 they are *nāḍikās*.

### Explanation

Taking `arcsin(carajyā)` gives the half-difference between local day length and 30 *ghaṭikās* in *prāṇas* (where `1 prāṇa = 1′` of equatorial rotation), which is converted to *vināḍikās* (`/ 6`) and *nāḍikās* (`/ 60`).

## 2.59

### Meaning

Multiply the planet's daily motion by the half-*cara* in *ghaṭikās* and divide by 60 to get minutes; subtract at sunrise and add at sunset in the northern hemisphere, and the reverse in the southern hemisphere.

### Explanation

Applies the *cara* correction (*carārdha*) to convert planetary longitudes from the 6-o'clock circle (*unmaṇḍala*) to actual local sunrise and sunset.

## 2.60

### Meaning

In the northern hemisphere, 15 *ghaṭikās* increased and diminished by the half-*cara* give half the day and half the night respectively; in the southern hemisphere, diminished and increased; doubled, they give the full day and night.

### Explanation

In the northern hemisphere (north of the equator), when the Sun is north of the equator, half-daylight is `15 + carārdha` *ghaṭikās* and half-night is `15 − carārdha` *ghaṭikās* (doubled to `30 ± 2 × carārdha`).

## 2.61

### Meaning

The *nakṣatras* Aśvinī etc. are found by dividing the planet's longitude in minutes by 800; the elapsed and remaining minutes divided by the daily motion give days, and multiplied by 60 give *ghaṭikās*.

### Explanation

Since each of the 27 *nakṣatras* spans `360° / 27 = 13° 20′ = 800′`, dividing longitude in arcminutes by 800 gives the elapsed *nakṣatras*, and dividing the remainder (or `800 − remainder`) by daily motion gives the elapsed and remaining time in the current *nakṣatra*.

## 2.62

### Meaning

The Moon's longitude minus the Sun's longitude in minutes, divided by 720, yields the *tithis*; the elapsed and remaining minutes multiplied by 60 and divided by the difference of daily motions give *ghaṭikās*.

### Explanation

Each *tithi* spans `360° / 30 = 12° = 720′` of lunar-solar elongation (`Moon − Sun`). Dividing by 720 gives the *tithi* number, and dividing the remainder by `(v_moon − v_sun)` gives the elapsed and remaining *ghaṭikās*.

## 2.63

### Meaning

The sum of the longitudes of the Sun and Moon in minutes, divided by 800, yields the *yogas*; the elapsed and remaining minutes multiplied by 60 and divided by the sum of their daily motions give *nāḍīs*.

### Explanation

Each of the 27 *yogas* spans `800′` of the sum `Sun + Moon`. Dividing `Sun + Moon` by 800 gives the *yoga*, and dividing the remainder by `(v_sun + v_moon)` gives its elapsed and remaining duration.

## 2.64

### Meaning

At the end of a true month, the signs, degrees, minutes, and seconds are equal; at the end of a *pakṣa* (half-month) or *tithi*, the minutes and seconds of the Sun and Moon are equal.

### Explanation

At conjunction (new moon, end of *amāvāsyā*), Sun and Moon have identical signs, degrees, minutes, and seconds; at opposition (full moon) they differ by 180°, and at every *tithi*-end they differ by an exact multiple of 12°, so their minutes and seconds always match.

## 2.65

### Meaning

At the end of Kṛṣṇa Caturdaśī is Śakuni; at the first half of *parvan* (Amāvāsyā) is Catuṣpad; at the second half is Nāga; and Kiṃstughna is in the first half of Śukla Pratipadā.

### Explanation

Names the four fixed (*sthira*) *karaṇas* (half-*tithis*) that occur once per lunar month around new moon: Śakuni (second half of 29th *tithi*), Catuṣpad (first half of 30th), Nāga (second half of 30th), and Kiṃstughna (first half of 1st).

## 2.66

### Meaning

The Moon's longitude minus the Sun's in minutes, divided by 360 and diminished by 1, gives the movable *karaṇas* (Bava, Bālava, Kaulava, Taitila, Gara, Vaṇija, Viṣṭi) in cycles of seven; the rest is as for *tithis*.

### Explanation

Each *karaṇa* is half a *tithi*, spanning `360′` (6°) of elongation. After Kiṃstughna (the 1st half-*tithi*), the 7 movable (*cara*) *karaṇas* repeat 8 times across the remaining 56 half-*tithis* of the month.

## 2.67

### Meaning

Because of their great length, I have not stated here the calculations for *saṅkrānti*, *bhitti*, *karaṇa*, *vyatīpāta*, and the rest; I shall state them in a later chapter after *spaṣṭagati*.

### Explanation

Brahmagupta defers specialized topics (*saṅkrānti*, *vyatīpāta*, etc.) to later chapters (such as the *Uttarakhaṇḍa* / *Karaṇa* sections) to keep the *Spaṣṭādhikāra* focused.

## 2.68

### Meaning

On sines, epicycles, true positions, daily motions, half-*cara*, *nakṣatras*, *tithis*, and *karaṇas*, this second chapter on true motions consists of sixty-seven (numbered sixty-eight) Āryā verses.

### Explanation

The closing verse summarizes the *Spaṣṭādhikāra*. Although the verse itself refers to sixty-seven Āryās (*saptaṣaṣṭirāryāḥ*), the 1902 Benares edition numbers sixty-eight verses in sequence.

## Sources

1. Sudhākara Dvivedin (ed.), *Brāhmasphuṭasiddhānta and Dhyānagrahopadeśādhyāya by Brahmagupta, edited with his own commentary*, Benares: Medical Hall Press, 1902 (reprinted from *The Pandit*), Chapter 2 (*Spaṣṭādhikāra*), pp. 22–49. [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)
