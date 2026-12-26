---
title: "Brahmasphutasiddhanta — Chapter 2"
excerpt: >-
  An English translation and mathematical explanation of all sixty-eight verses of
  Chapter 2 (Spaṣṭādhikāra) of Brahmagupta's Brahmasphutasiddhanta, presenting
  his 3270-radius sine and versed-sine tables, manda and śīghra epicycle
  corrections, true daily motions, declination, daylight equation, and calendar
  elements.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 2
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "4fdd7ad6318fcf913c8addb134113b31dd077dae8135049e94370d145d1b79d8"
---

In Chapter 2 (*Spaṣṭādhikāra*, "Section on True Longitudes"), Brahmagupta explains how to transform the mean planetary longitudes of Chapter 1 into true (*sphuṭa*) longitudes matching observation. He opens with a complete twenty-four-entry table of sines (*ardhajyā*) and versed sines (*utkramajyā*) scaled to a radius of 3,270 arcminutes, along with quadratic/linear interpolation rules for computing sines and inverse sines (arcs).

The remainder of the chapter develops the epicyclic equations of center (*manda-phala*) and conjunction (*śīghra-phala*) for the Sun, Moon, and the five star-planets, including variable epicycle circumferences, true daily velocities (*sphuṭa-bhukti*), retrograde motion conditions (*vakra* and *anuvakra*), solar declination (*krānti*), ascensional difference (*caradala*), daylight duration, and the computation of *nakṣatras*, *tithis*, *yogas*, and *karaṇas*. Each **Meaning** renders the Sanskrit text directly, and each **Explanation** unpacks the trigonometric tables, epicyclic formulas, and astronomical geometry. [1]

## 2.1

### Meaning

Since the planets in the zodiacal sphere are not observed day by day at positions equal to their mean longitudes, I shall now explain the rectification of mean longitudes (*madhyasphuṭīkaraṇa*) that makes them agree with observation.

### Explanation

Because planetary orbits are eccentric/elliptical and Earth is not at the center of planetary motion (for the five planets), observed planetary longitudes depart from uniform mean motion. This verse introduces the epicyclic corrections required to attain observational agreement (*dṛktulyatā*).

## 2.2

### Meaning

The half-chords (sines) are 214 (*manuyamalā*), 427 (*muniyamavedā*), 638 (*vasvanalarasāḥ*), 846 (*rasakṛtavasavaḥ*), 1051 (*śaśiśarakhacandrāḥ*), and 1251 (*candraśararavyaḥ*).

### Explanation

Brahmagupta begins his 24-entry table of Indian sines, *R sin θ*, with radius *R* = 3270 and step size 3°45' (225'). Reading *bhūtasaṅkhyā* digits right-to-left gives the first six values:
- *R* sin(3°45') = 214
- *R* sin(7°30') = 427
- *R* sin(11°15') = 638
- *R* sin(15°00') = 846
- *R* sin(18°45') = 1051
- *R* sin(22°30') = 1251.

## 2.3

### Meaning

Next are 1446 (*ṣaḍabdhimanavo*), 1635 (*bhūtāgnirasaśaśāṅkā*), 1817 (*nagenduvasucandrāḥ*), 1991 (*indunavanandacandrā*), 2156 (*rasatithiyamalā*), and 2312 (*ravitriyamāḥ*).

### Explanation

Continues the sine table for entries 7 through 12 (26°15' to 45°00'):
- *R* sin(26°15') = 1446
- *R* sin(30°00') = 1635 (= 3270 / 2)
- *R* sin(33°45') = 1817
- *R* sin(37°30') = 1991
- *R* sin(41°15') = 2156
- *R* sin(45°00') = 2312.

## 2.4

### Meaning

Next are 2459 (*randhreṣujināḥ*), 2594 (*kṛtanavapañcayamā*), 2719 (*nandacandramunipakṣāḥ*), 2832 (*dantāṣṭayamā*), 2933 (*guṇarāmanavayamāḥ*), and 3021 (*śaśiyamakharāmāḥ*).

### Explanation

Continues the sine table for entries 13 through 18 (48°45' to 67°30'):
- *R* sin(48°45') = 2459
- *R* sin(52°30') = 2594
- *R* sin(56°15') = 2719
- *R* sin(60°00') = 2832
- *R* sin(63°45') = 2933
- *R* sin(67°30') = 3021.

## 2.5

### Meaning

Next are 3096 (*ṛtunavakhaguṇā*), 3159 (*navaśaracandraguṇāḥ*), 3207 (*[sapta]-khayamadahanāḥ*), 3242 (*dvijinaradā*), 3263 (*guṇarasaradāḥ*), and 3270 (*khamuniradā*); and in reverse order (*vyastāḥ*, for the versed sines).

### Explanation

Completes entries 19 through 24 (71°15' to 90°00'):
- *R* sin(71°15') = 3096
- *R* sin(75°00') = 3159
- *R* sin(78°45') = 3207
- *R* sin(82°30') = 3242
- *R* sin(86°15') = 3263
- *R* sin(90°00') = 3270 (*R*).
The last word *vyastāḥ* transitions to the versed sines (*utkramajyā* = *R* − *R* cos θ), listed in Verses 2.6–2.9.

## 2.6

### Meaning

The versed sines are 7 (*munayaḥ*), 28 (*aṣṭāśvinaḥ*), 63 (*agnirasāḥ*), 111 (*rudraśaśāṅkāḥ*), 174 (*samudramunicandrāḥ*), 249 (*navavedayamā*), 337 (*muniguṇadahanā*), and 438 (*vasuguṇavedāḥ*).

### Explanation

Gives the first eight versed sines (*R*(1 − cos θ)), equal to *R* minus entries 23 down to 16 of the sine table:
7, 28, 63, 111, 174, 249, 337, 438.

## 2.7

### Meaning

Next are 551 (*candraśarabāṇā*), 676 (*rasanagartavo*), 811 (*vasuśarāṅkāḥ* / 811), 958 (*vedacandrarudrā* / 958), and 1114 (*navāṅkavasucandrāḥ* / 1114).

### Explanation

Gives entries 9 through 13 of the versed-sine table (for 33°45' to 48°45'), formed by subtracting *R* sin(90° − θ) from 3270: 551, 676, 811, 958, and 1114 (with minor OCR distortion in Dvivedin's compounds for 811, 958, and 1114).

## 2.8

### Meaning

Next are 1279 (*triviṣayavedaśaśāṅkāḥ* / 1279), 1453 (*pañcāgnirasendavo*), 1635 (*abdhiyamadhṛtayaḥ* / 1635), 1824 (*navaśaśikhayamā* / 1824), 2019 (*navaśaśiyamapakṣāḥ*), and 2219 (*sāgaradvijināḥ* / 2219).

### Explanation

Gives entries 14 through 19 of the versed-sine table (52°30' to 71°15'): 1279, 1453, 1635 (= *R*/2), 1824, 2019, and 2219.

## 2.9

### Meaning

Next are 2424 (*radaṣaḍyamā* / 2424), 2632 (*guṇavedavasuyamāḥ*), 2843 (*ṣaḍviṣayaśūnyaguṇāḥ* / 2843), 3056, and 3270 (*khamuniradā*), which is the radius (*vyāsārdha*); and the sine of 24° (*jināṃśajyā*) is 1329 (*navaradacandrā*).

### Explanation

Completes entries 20 through 24 of the versed-sine table (ending at *R* = 3270 for 90°) and records the key astronomical constant *R* sin 24° = 1329 (maximum solar declination sine, corresponding to obliquity ε = 24°).

## 2.10

### Meaning

Divide the arcminutes by 225 (*tattvayama*); take the corresponding tabular sine, and add to it the remainder multiplied by the tabular sine-difference (*jyāntara*) and divided by 225 (*tithikṛti* = 15²). Thus is the sine obtained.

### Explanation

To find *R* sin θ for any angle θ in arcminutes: let *q* = ⌊θ / 225⌋ and *r* = θ mod 225. Linear interpolation between table entries *J[q]* and *J[q+1]* gives:
*R* sin θ = *J[q]* + (*r* × (*J[q+1]* − *J[q]*)) / 225.
Notice *tattva* (25) and *yama* (2) = 225, and *tithi* (15) squared = 225.

## 2.11

### Meaning

Multiply the excess of the given sine over the nearest smaller tabular sine by 225 (*tattvayama*), divide by the tabular sine-difference, and add the quotient to the product of the count of elapsed tabular sines and 225 (*tithikṛti*); this yields the arc (*cāpa*).

### Explanation

This is the inverse sine (*cāpa*) interpolation formula: if *J[q]* ≤ *y* < *J[q+1]*, then
θ = 225*q* + 225 × (*y* − *J[q]*) / (*J[q+1]* − *J[q]*) arcminutes.

## 2.12

### Meaning

Subtract the *mandocca* (apogee) from the mean longitude, and subtract the mean longitude from the *śīghrocca*, to obtain the *manda-kendra* and *śīghra-kendra* (anomalies). In an odd quadrant, take the elapsed arc for *bhuja* and remaining arc for *koṭi*; in an even quadrant, the reverse.

### Explanation

Defines the two orbital anomalies:
- *Manda-kendra* = *λ_mean* − *λ_apogee*
- *Śīghra-kendra* = *λ_śīghra* − *λ_mean*
When an anomaly lies in Quadrant 1 or 3 (*ayuji*, odd), its *bhuja* (base angle from 0° or 180°) is the elapsed angle in the quadrant and its *koṭi* is the complement to 90°; in Quadrant 2 or 4 (even), *bhuja* is the remaining angle to 180° or 360° and *koṭi* is the elapsed angle.

## 2.13

### Meaning

Multiply the sine of the *bhuja* by the difference between the two epicycle circumferences (at the even and odd quadrants) and divide by the radius (*trijyā*); subtract the quotient from the even-quadrant circumference if it is larger, or add if it is smaller, to obtain the true epicycle circumference (*sphuṭa-paridhi*).

### Explanation

In Brahmagupta's pulsating-epicycle model, the epicycle circumference *C* varies linearly with |sin *kendra*| between *C_even* (at 0°/180°) and *C_odd* (at 90°/270°):
*C_true* = *C_even* − (*C_even* − *C_odd*) × (*R* sin *bhuja*) / *R*.

## 2.14

### Meaning

Multiply the *bhuja-jyā* and *koṭi-jyā* by the true epicycle circumference and divide by 360° (*bhāṃśa*): these are *bhujaphala* and *koṭiphala*. Add *koṭiphala* to the radius in the first and fourth quadrants, and subtract it in the second and third quadrants, to obtain the upright (*koṭi*).

### Explanation

Let *b* = (*C_true* / 360) × *R* sin *bhuja* and *k* = (*C_true* / 360) × *R* cos *bhuja*. In the eccentric/epicyclic triangle, the horizontal projection from Earth to the planet is *koṭi* = *R* + *k* when the anomaly is in Quadrants I or IV (near apogee/*śīghrocca*), and *R* − *k* when in Quadrants II or III (near perigee).

## 2.15

### Meaning

The square root of the sum of the squares of *bhujaphala* and *koṭi* is the hypotenuse (*karṇa*) in odd and even quadrants alike; or multiply the direct and versed sines by the epicycle circumference and divide by 360° in the anomaly.

### Explanation

By the Pythagorean theorem, the true geocentric distance (*karṇa*) is *K* = √((*R* ± *k*)² + *b*²). Brahmagupta also notes the alternative formulation using direct and versed sines (*krama-utkrama-jīvā*) scaled by *C_true* / 360.

## 2.16

### Meaning

The corrections are subtract, add, add, subtract (in the four quadrants for *manda*), and the reverse for *śīghra*. For combining signs: the sum of two positive terms is positive, of two negative terms is negative, the difference of opposite signs takes the sign of the larger, and equal opposites yield zero.

### Explanation

Brahmagupta states the quadrant sign rules for *mandaphala* (− in Q1/Q2, + in Q3/Q4) and *śīghraphala* (+ in Q1/Q2, − in Q3/Q4), followed by his famous explicit rules for signed-number addition (consistent with Chapter 18's algebra).

## 2.17

### Meaning

The arc of the *bhujaphala* (or *bhujaphala* × *R* / *K*) is the *manda-phala*, positive or negative according to its half-circle; the *śīghra-phala* is the arc corresponding to (*bhujaphala* × radius) divided by the *karṇa*.

### Explanation

For the *manda* correction, *R* sin(*mandaphala*) = *b* (or *bR/K*); for the *śīghra* correction (where the epicycle radius is large), *R* sin(*śīghraphala*) = (*b* × *R*) / *K*, and taking the inverse sine yields the angle *śīghraphala*.

## 2.18

### Meaning

When the longitudinal correction (*deśāntara*), the *bhujaphala*-arc (*mandaphala*), and the equation-of-time (*bhujāntara*) are applied to their mean longitudes, the Sun and Moon become true on the equinoctial horizon (*unmaṇḍala*), and at the local horizon when half-day/night adjustments are made.

### Explanation

Applying *deśāntara*, *mandaphala*, and *bhujāntara* (the correction due to the Sun's equation of center shifting the true solar noon relative to mean time) gives the true Sun and Moon on the celestial equator/six-o'clock circle (*unmaṇḍala*) before applying the *carārdha* (ascensional difference) for local sunrise.

## 2.19

### Meaning

Without applying the *carārdha* (half ascensional difference) to sunrise and sunset, and without knowing the day and night halves, Āryabhaṭa's rectification of the planets is not accurate, even though he claims his longitudes are true.

### Explanation

Brahmagupta faults Āryabhaṭa for omitting or mishandling the *cara* (ascensional difference) correction between the *unmaṇḍala* (equatorial horizon) and the local oblique horizon (*kṣitija*), which shifts local sunrise time and hence planetary longitudes.

## 2.20

### Meaning

For the Sun, the epicycle circumference at noon (*dinadale*) is 13°40' (*aṅgadvitaya* minus 1/3°, or 14° − 20'), and varies east and west by the hour-angle (*nata*) up to 13°40' minus/plus 20' (with *tithi-ghaṭikās* in the west).

### Explanation

In Verses 2.20–2.22, Brahmagupta introduces a distinctive diurnal variation in the solar and lunar epicycle circumferences depending on the Sun's hour-angle (*nata*) before or after noon, intended to refine computed *tithi*-endings and solar/lunar longitudes.

## 2.21

### Meaning

The circumference at midday is expressed by the pair of *daśana* diminished by the *jina* fraction. Before midday the text gives a reduction of fifty-two minutes, and after midday the number *yugābdhinanda*. The decrease and increase follow the rule for the Sun.

### Explanation

The three figures are for different positions relative to the meridian. The expression *dviśarakalona* gives two and five from the units place, hence a reduction of 52 minutes. The readings for midday and after midday leave the scale of the other numbers uncertain. The next verse describes how to use the difference from the midday value.

## 2.22

### Meaning

Multiply the sine of the hour-angle (*natajīvā*) by the difference between the noon and horizon epicycle circumferences and divide by the radius; add to or subtract from the noon circumference when smaller or larger, to obtain the true epicycle circumference.

### Explanation

Interpolates the diurnal epicycle circumference using *R* sin(*nata*) / *R* between the noon value and the east/west horizon value.

## 2.23

### Meaning

When the anomaly (*kendra*) is less than six signs (0°–180°), the *bhujaphala*-arc is called negative relative to the mean; when greater than six signs (180°–360°), the *bhujaphala*-arc is positive.

### Explanation

Confirms the standard sign convention for the *manda* equation of center: subtracting *mandaphala* from 0° to 180° of *manda-kendra* (*λ_mean* − *λ_apogee*), and adding from 180° to 360°.

## 2.24

### Meaning

At the end of a *tithi* (syzygy), the true longitudes of the Sun and Moon stand halfway between the upper (apogee) and lower (perigee) halves of the circle; the hour-angle correction (*nataphala*) of the Moon is proportional to the *koṭi* degrees.

### Explanation

Brahmagupta notes the correction applied at the end of a *tithi* (especially near full and new moon) based on the hour-angle (*nata*) from midnight or noon, introducing an additional lunar anomaly term related to *evection* / *nataphala*.

## 2.25

### Meaning

By whatever *ghaṭikās* the Sun is distant (*nata*) east or west from noon, at the end of a *tithi* that interval is known from the remainder of thirty *ghaṭikās*.

### Explanation

Because a full civil half-day from sunrise to sunset (equinoctial) is 30 *ghaṭikās* and midnight is 30 *ghaṭikās* from noon, the hour-angle from noon determines the complementary hour-angle from midnight for syzygies.

## 2.26

### Meaning

In a lunar eclipse, the Moon is distant from midnight inversely (to the Sun's distance from noon), and in a solar eclipse, by whatever *ghaṭikās* the Sun is distant from noon, by those very *ghaṭikās* the Moon is also distant.

### Explanation

At a lunar eclipse (full moon, 180° elongation), when the Sun is at hour-angle *H* from nadir/midnight, the Moon is at the same hour-angle *H* from noon/zenith; at a solar eclipse (new moon, 0° elongation), Sun and Moon share the same hour-angle from noon.

## 2.27

### Meaning

Multiply together the noon-epicycle circumference, the sine of the true *tithi*-hour-angle, and the anomaly-sine (*natakendrajyā*) of the Sun and Moon, and divide by 1,199 (or 1,599, *indutithinavanavati*) times the square of the radius scaled by 20 (*veda-śara-vyāsārdha-kṛti*, 4 × 5 × *R*²).

### Explanation

Gives Brahmagupta's remarkable secondary lunar-solar correction formula (*dṛk-karma* / evection-like term) computed from the product of the noon epicycle, sin(*nata*), and sin(*kendra*), normalized by the square of the radius and a numerical divisor.

## 2.28

### Meaning

Or the resulting arcseconds are subtracted in the east and added in the west for the Sun; in the Moon, the anomaly correction is subtracted (or added in the opposite half) to make it true at the end of the *parva* (syzygy).

### Explanation

Specifies the sign of the secondary hour-angle correction from Verse 2.27 for both the Sun and the Moon at syzygies (*parvānta*).

## 2.29

### Meaning

Like the solar *phala*, the *bhujāntara* (equation of time due to solar eccentricity) is computed in arcminutes of daily motion; and the true daily velocity (*sphuṭa-bhukti*) on the current day is the difference between yesterday's and today's true positions (or tomorrow's).

### Explanation

Defines the *bhujāntara* correction—converting the Sun's equation of center into a time interval applied to every planet's motion—and defines true daily velocity as the finite difference of true longitudes over one civil day.

## 2.30

### Meaning

The signs (subtract, add, lose, add) east and west differ for the Sun and Moon; in the Moon's own motion, east and west take add, subtract, subtract, add respectively.

### Explanation

Summarizes the quadrant-by-quadrant and east-vs-west sign rules for the diurnal *nataphala* correction applied to the Sun, the Moon, and their daily velocities.

## 2.31

### Meaning

Having thus rectified the mean Sun and Moon with the apogees and epicycles taught here, one obtains the true *tithi* matching observation (*dṛkpratyaya*)—unlike those computed with parameters taught in other treatises.

### Explanation

Brahmagupta asserts that his *tithi* predictions agree with direct observation, contrasting them with earlier *siddhāntas*.

## 2.32

### Meaning

Or, for ordinary everyday calendar use (*saṃvyavahārārtham*), one may compute the *bhujaphala*-arc of the mean Sun and Moon using simply their noon epicycle circumferences, and obtain the remaining true elements as before.

### Explanation

Provides a practical simplified procedure for routine *pañcāṅga* work: using fixed noon epicycle values rather than applying the full diurnal hour-angle variation.

## 2.33

### Meaning

Because of ignorance of the traditional teaching regarding the mean longitudes, *mandoccas*, and *śīghra* epicycles, Mars and the other star-planets cannot be made accurate by using the mean positions and apogees stated in the older *Brāhma* text.

### Explanation

Explains why the five star-planets (Mars, Mercury, Jupiter, Venus, Saturn) require the revised parameters and multi-step iteration rules that follow in Verses 2.34–2.44.

## 2.34

### Meaning

For Venus, the degrees of the *manda* epicycle circumference are 9° at the end of an odd quadrant and 11° (*rudrāḥ*) at the end of an even quadrant; and for its *śīghra* epicycle at the end of an odd quadrant, 263° (*agni-rasa-yamalāḥ*).

### Explanation

Gives the *manda* epicycle of Venus (varying between 9° and 11°) and its *śīghra* epicycle at 90°/270° anomaly (263°; corresponding to a heliocentric-to-geocentric radius ratio of 263/360 ≈ 0.7306, very close to Venus's true orbital radius of 0.7233 AU).

## 2.35

### Meaning

At the end of an even quadrant, Venus's *śīghra* epicycle is 258° (text: *ap-śara-yamāḥ*, 254°/258°). From the *manda-phala* the mean longitude becomes *manda-corrected*, and from the *śīghra-phala* it becomes true; and similarly by iteration (*asakṛt*) for Mercury, Jupiter, and Saturn with their own equations.

### Explanation

Gives Venus's even-quadrant *śīghra* circumference and describes the iterative procedure for finding true longitudes of Mercury, Jupiter, and Saturn using alternating *manda* and *śīghra* corrections.

## 2.36

### Meaning

The *manda* epicycle degrees are 38° (*vasurāmāḥ*) for Mercury, 33° for Jupiter, and 60° (text: *khārkāḥ*, or 30°/60°) for Saturn; Mercury's *śīghra* epicycle is 132° (*dvikhaṇacandrāḥ* / 132°).

### Explanation

Records the *manda* epicycles for Mercury (38°), Jupiter (33°), and Saturn (60°/30°), and Mercury's *śīghra* epicycle (132°, giving 132/360 ≈ 0.367 AU, close to Mercury's 0.387 AU orbital radius).

## 2.37

### Meaning

For Jupiter, the true *śīghra* epicycle is 68° (*arṇavarasāḥ* = 64° or 68°); for Saturn, 35° (*śaraguṇāḥ*). For Mars, from the *śīghra-kendra* quadrant sum, take the smaller sine diminished by a third (*tribhāgona*).

### Explanation

Gives the *śīghra* epicycles for Jupiter (~68°, i.e., 1/5.29 AU) and Saturn (~35°, i.e., 1/10.3 AU), and begins Mars's specialized *manda*-epicycle correction, which depends on its *śīghra* anomaly because of Mars's large orbital eccentricity.

## 2.38

### Meaning

Multiply the smaller sine by seven halves (7/2), add/divide by the square of half-six (9) or 25 (*dalāṅgavarga*) and divide by the radius (*trijyā*); adding or subtracting this yields Mars's true *manda* epicycle in the half-circles beginning with Capricorn (*mṛga*) and Cancer (*karka*).

### Explanation

Continues the formula adjusting Mars's *manda* epicycle circumference as a function of its anomaly so that Mars's pronounced elliptical eccentricity (0.093) is modeled accurately.

## 2.39

### Meaning

Its true *manda* epicycle circumference (at the cardinal point) is 70° (*khanagāḥ*), and its true *śīghra* epicycle circumference is diminished by an eighth part (of the variation, around 243°): thus is the rectification of Mars's degrees.

### Explanation

States Mars's baseline *manda* circumference (70°) and *śīghra* circumference (~243°, giving 243/360 = 0.675, very close to 1/1.524 = 0.656 AU), with the one-eighth variation rule.

## 2.40

### Meaning

Apply half of the *manda-phala* to the mean longitude, then half of the *śīghra-phala* (computed from that) to the mean longitude, then the full *manda-phala* repeatedly (*asakṛt*) and finally the full *śīghra-phala*; thus Mars becomes true, and its true daily velocity is found like the other planets.

### Explanation

Brahmagupta specifies the classic four-step Indian planetary algorithm for Mars (and planets generally):
1. *λ₁* = *λ_mean* + ½ *śīghraphala*(*λ_mean*) (or ½ *mandaphala* first)
2. Compute *mandaphala* from *λ₁*, apply ½ *mandaphala* to *λ_mean* → *λ₂*
3. Recompute full *mandaphala* from *λ₂*, apply to *λ_mean* → *λ_mandaspasṭa*
4. Compute full *śīghraphala* from *λ_mandaspasṭa* and apply to *λ_mandaspasṭa* → *λ_true*.

## 2.41

### Meaning

Multiply the planet's *manda-kendra* daily motion by the tabular sine-difference (*jyāntara*) and divide by the first sine (214, *ādyajīvā*); multiply the quotient by the true epicycle circumference and divide by 360° (*bhagaṇāṃśa*) to get the velocity correction in arcminutes.

### Explanation

Computes the instantaneous derivative of the *manda* equation of center: since Δ(*R* sin θ) / Δθ ≈ *jyāntara* / 225 (approximated with 214 = *ādyajīvā*), multiplying *v_kendra* × (*jyāntara* / 214) × (*C_true* / 360) gives the daily rate of change of *mandaphala*.

## 2.42

### Meaning

In the half-circle beginning with Capricorn (*mṛgādi*) subtract, and in that beginning with Cancer (*karkādi*) add, this correction to the planet's mean daily motion to obtain the true *manda*-motion (as for the Sun and Moon); for Mars and the other planets, subtract this *manda*-true motion from the *śīghra* daily motion.

### Explanation

Near apogee (Cancer to Sagittarius, i.e., *karkādi* in *manda-kendra* centered at apogee, or Capricorn to Gemini *mṛgādi* depending on anomaly definition), the planet moves slower/faster than its mean speed. Subtracting the *manda*-rectified velocity *v_manda* from the *śīghra* velocity *v_śīghra* gives the relative angular velocity of the *śīghra-kendra*.

## 2.43

### Meaning

Multiply the *śīghra* velocity difference by the *koṭi*-sine difference (or *bhāgya-jyā* difference) and divide by the first sine (214); or multiply the *śīghra-phala* (or radius minus *koṭi* projection) by the radius and divide by the *śīghra-karṇa* (hypotenuse).

### Explanation

Gives the rate of change of the *śīghraphala* with respect to time using the *śīghra-karṇa* (*K*) and the tabular sine difference of the *śīghra-kendra*.

## 2.44

### Meaning

Subtracting this quotient from the *śīghra* motion (or adding/subtracting *manda*-true motion minus the quotient) gives the true daily velocity (*sphuṭa-bhukti*); if the quotient exceeds the forward motion, subtracting the forward motion from the quotient gives the retrograde velocity (*vakragati*).

### Explanation

When the planet passes near perigee/opposition (for superior planets) or inferior conjunction (for Mercury and Venus), the negative rate of change of *śīghraphala* exceeds the prograde motion, turning the net daily velocity negative—producing apparent retrograde motion (*vakra*).

## 2.45

### Meaning

This teaching must never be imparted to a wicked person, even upon solemn oaths, relying on one's store of merit; for it is only through accurate true longitudes that predictions regarding journeys, marriage, and nativities (*jātaka*) become exact.

### Explanation

A traditional pedagogical admonition guarding accurate astronomical computational methods against unworthy students, noting their practical application in *muhūrta* (electional astrology) and *jātaka* (horoscopy).

## 2.46

### Meaning

At the beginning of the *yuga*, Āryabhaṭa's true planets did not start from 0° Aries (*Meṣa*); for Śrīṣeṇa, Mars and the rest did not, and for Viṣṇucandra, none of the planets at all!

### Explanation

Brahmagupta criticizes Āryabhaṭa, Śrīṣeṇa, and Viṣṇucandra for introducing non-zero *kṣepakas* or epoch offsets so that planets do not actually align at 0° Aries at the start of the *yuga*/*kalpa*.

## 2.47

### Meaning

Because the true positions of Mars and the rest in the treatises of Śrīṣeṇa, Āryabhaṭa, and Viṣṇucandra are poorly observed (fail to match observation), learned astronomers hold them in no esteem.

### Explanation

Another sharp polemic targeting his three predecessors, claiming observational discrepancies in their planetary longitude algorithms.

## 2.48

### Meaning

When the *śīghra-kendra* (anomaly from *śīghrocca*) reaches the prescribed station arcs (*aganyaṣṭibhiḥ*, *ripumanubhiḥ*, *śarakhayamaiḥ*, *ripurasendubhiḥ*, *tribhavaiḥ*, approximately 163°, 144°, 125°, 163°, and 113° / 3 signs), Mars and the rest enter retrograde motion (*vakra*).

### Explanation

Brahmagupta lists the approximate *śīghra-kendra* angles (in degrees or signs) at which each of the five planets enters its stationary point and begins retrograde motion (*vakra*): Mars (~163°), Mercury (~144°), Jupiter (~125°), Venus (~163°), and Saturn (~113°–115°, or around 3–4 signs depending on the reading).

## 2.49

### Meaning

Subtracting those degrees from a full circle (360°) gives the anomaly at which retrograde motion ends and direct motion (*anuvakra* / forward) resumes; dividing the degrees/minutes remaining or elapsed by the difference between the *śīghra* motion and *manda*-true motion gives the days to or from station.

### Explanation

Because retrograde motion is symmetric about opposition (superior planets) or inferior conjunction (inferior planets), if retrogradation begins at *śīghra-kendra* = α, it ends at 360° − α. Dividing the angular gap by the relative *kendra* speed yields the number of days until the stationary point.

## 2.50

### Meaning

Or take the difference between the *śīghrocca* and the true planet; adding or subtracting half the difference between the mean and true planet gives the station condition (when larger, add; when smaller, subtract).

### Explanation

Provides an alternate check for retrograde station thresholds using the mean-versus-true longitude difference.

## 2.51

### Meaning

At four signs (*rāśis*) from the *śīghra*, a planet is retrograde (*vakra*); at six signs, maximally retrograde (*ativakra*); and at eight signs, returning to direct motion (*anuvakra*). Dividing the unreached or passed arcminutes by the planet's own daily *kendra* velocity gives the days.

### Explanation

Gives a simple rough rule in terms of whole zodiacal signs (*rāśis*): retrogradation broadly spans *śīghra-kendra* from 4 signs (120°) to 8 signs (240°), peaking in speed around 6 signs (180°).

## 2.52

### Meaning

For Mars, Jupiter and Saturn the arcs for rising in the east are given respectively by *aṣṭayama*, *kṛtacandra* and *manīndu*. For setting in the west, subtract these arcs from the degrees in a full circle.

### Explanation

Reading the word-numerals from the units place, eight and a pair give 28°, and four and the Moon give 14°. The first part of *manīndu* is uncertain in this text. The western limits are reckoned in the opposite direction from the eastern ones.

## 2.53

### Meaning

For Mercury and Venus: Mercury rises and sets at 12°–14° (*kharasairjitaiḥ* / *riputithibhiḥ*), and Venus rises and sets at 9°–10° (*muninagendubhiḥ*), with rising and setting reversed in east and west when subtracted from 360°.

### Explanation

Because Mercury and Venus are inferior planets, their heliacal risings and settings occur both in the western evening sky (after superior conjunction) and in the eastern morning sky (after inferior conjunction), with visibility arcs around 12°–14° for Mercury and 9°–10° for Venus.

## 2.54

### Meaning

True longitudes at sunrise and sunset, and at noon and midnight, are found from the half-day or half-night duration: increasing when the moment is still to come, and decreasing when already passed.

### Explanation

To compute planetary positions at local sunrise, sunset, noon, or midnight from the standard epoch, interpolate using the planet's true daily velocity multiplied by the fraction of the day elapsed or remaining.

## 2.55

### Meaning

Multiply the sine of the Sun's true longitude (*bhuja-jyā*) by the sine of 24° (*jinabhāgajyā* = 1329) and divide by the radius (*vyāsadala* = 3270): the quotient is the sine of the Sun's declination (*iṣṭāpakramajīvā*), north or south of the equator.

### Explanation

In spherical trigonometry, sin δ = sin λ × sin ε, where ε = 24° is the obliquity of the ecliptic and λ is the Sun's tropical longitude (*sāyana* longitude). Multiplying by *R* gives *R* sin δ = (*R* sin λ × *R* sin 24°) / *R*.

## 2.56

### Meaning

Subtract the square of the declination sine from the square of the radius; the square root of the remainder is the radius of the diurnal circle (*svāhorātrārdhaviṣkambha*, day-radius) north or south of the equator.

### Explanation

The day-radius (*dyujyā*) is *r* = *R* cos δ = √(*R*² − (*R* sin δ)²). It measures the radius of the small circle parallel to the celestial equator traced by the Sun on that day.

## 2.57

### Meaning

Multiply the declination sine by the equinoctial shadow (*viṣuvacchāyā*) and divide by 12 (the gnomon height) to obtain the earth-sine (*kṣitijā*); multiply this by the radius and divide by the day-radius (*svāhorātrārdha*).

### Explanation

Here *tan φ* = *s₀* / 12, where *s₀* is the noon equinoctial shadow of a 12-*aṅgula* gnomon at latitude *φ*. Thus:
1. Earth-sine (*kujyā* / *kṣitijā*) = (*R* sin δ × *s₀*) / 12 = *R* sin δ tan φ.
2. Sine of ascensional difference (*carajyā*) = (*kṣitijā* × *R*) / *r* = *R* tan δ tan φ.

## 2.58

### Meaning

The arc of the increase-or-decrease sine (*carajyā* computed with the day-radius) gives the *prāṇas* (of half ascensional difference); dividing those by 6 gives *vināḍīs*, and dividing by 60 gives *nāḍikās* (*ghaṭikās*).

### Explanation

Taking the inverse sine of *carajyā* = *R* tan δ tan φ yields the half ascensional difference (*caradala*) in arcminutes, which equals *prāṇas* (1' = 1 *prāṇa*), and dividing by 6 and 60 converts them to *vināḍīs* and *ghaṭikās* respectively.

## 2.59

### Meaning

Multiply the planet's daily motion (*bhukti*) by the *caradala* *ghaṭikās* and divide by 60 to obtain arcminutes and seconds; subtract this at sunrise and add at sunset in the northern hemisphere (*uttaragola*), and reverse in the southern hemisphere (*yāmya*).

### Explanation

When the Sun has northern declination, sunrise occurs earlier than 6:00 AM equatorial time by *caradala*, so planetary longitudes at local sunrise are smaller (−); sunset occurs later by *caradala*, so longitudes at local sunset are larger (+). In the southern hemisphere (southern declination), the signs reverse.

## 2.60

### Meaning

The lengths of day and night in *ghaṭikās* are found by adding and subtracting the *carārdha* *ghaṭikās* to and from 15 *ghaṭikās* in the northern declination—and subtracting/adding in the southern declination—and doubling the results.

### Explanation

The half-day is 15 ± *caradala* *ghaṭikās* (+ for northern declination, − for southern), and the half-night is 15 ∓ *caradala* *ghaṭikās*. Doubling each gives the total length of daytime and nighttime, summing to 60 *ghaṭikās*.

## 2.61

### Meaning

To find the *nakṣatras* beginning from Aśvinī, divide the planet's longitude in arcminutes by 800 (*khakhavasu*); dividing the elapsed and remaining arcminutes by the daily motion gives days, which multiplied by 60 give *ghaṭikās*.

### Explanation

Since 27 *nakṣatras* span 360° = 21,600', each *nakṣatra* occupies 21,600' / 27 = 800' (13°20'). Dividing the remainder by daily motion yields elapsed and remaining duration in days and *ghaṭikās*.

## 2.62

### Meaning

Divide the longitude of the Moon minus the Sun in arcminutes by 720 (*khayamaśarasvara*, corresponding to 720' per *tithi*): the quotient gives elapsed *tithis*; multiplying the elapsed and remaining arcminutes by 60 and dividing by the difference of daily motions gives *ghaṭikās*.

### Explanation

Each *tithi* spans 12° = 720' of lunar elongation (*λ_Moon* − *λ_Sun*). Dividing the current elongation remainder (or deficit to the next multiple of 720') by (*v_Moon* − *v_Sun*) × (1/60) gives elapsed and remaining *ghaṭikās* of the *tithi*. (Note: *khayamaśarasvara* literally reads 7,520 or is an edition variant for *khayamanaga* = 720.)

## 2.63

### Meaning

Divide the sum of the longitudes of the Sun and Moon in arcminutes by 800 (*khavasusvaravasu* / 800): the quotient gives *yogas*; multiplying the elapsed and remaining arcminutes by 60 and dividing by the sum of daily motions gives *nāḍīs* (*ghaṭikās*).

### Explanation

Each of the 27 *yogas* spans 800' of (*λ_Sun* + *λ_Moon*). Because both luminaries move eastward, the rate of increase of their sum is (*v_Sun* + *v_Moon*).

## 2.64

### Meaning

Signs, degrees, minutes, and seconds are equal at the end of a true solar month (in degrees/minutes/seconds); and at the end of a fortnight (*pakṣānta*) and end of a *tithi* (*tithyanta*), the minutes and seconds of the Sun and Moon are equal (or differ by 0'/12° multiples).

### Explanation

At exact new moon (*amāvāsyā*) and full moon (*pūrṇimā*), the Sun and Moon stand at exact multiples of 180° apart, so their residual arcminutes and arcseconds match; at any *tithyanta*, their elongation is an exact multiple of 12°00'00".

## 2.65

### Meaning

At the end of the fourteenth dark *tithi* (*Kṛṣṇa-caturdaśī*) begins Śakuni; in the first half of the new-moon *tithi* (*parva*), Catuṣpad; in the second half-tithi at the end, Nāga; and Kiṃstughna in the first half of the first bright *tithi* (*pratipad*).

### Explanation

Defines the four fixed (*sthira*) *karaṇas* (half-*tithis*) occurring once per lunar month at the dark fortnight's end: Śakuni (2nd half of Kṛṣṇa 14), Catuṣpad (1st half of Amāvāsyā), Nāga (2nd half of Amāvāsyā), and Kiṃstughna (1st half of Śukla 1).

## 2.66

### Meaning

Divide the Moon-minus-Sun arcminutes by 360 (*kharasaśara* = 360? text *560*/360) and subtract 1 from the quotient: the remainder gives the movable *karaṇas* Bava and the rest; their elapsed and remaining times are computed like *tithis*.

### Explanation

Each *karaṇa* spans half a *tithi* = 6° = 360'. After Kiṃstughna (the 1st half-*tithi* of the lunar month), the seven movable (*cara*) *karaṇas*—Bava, Bālava, Kaulava, Taitila, Gara, Vaṇija, Viṣṭi—cycle eight times (56 half-*tithis*) before the three remaining fixed *karaṇas*.

## 2.67

### Meaning

Because of their great length, the calculations of solar ingresses (*saṅkrānti*), *bhitti*-*karaṇas*, *vyatīpāta*, and *ardhānta* are not stated here; I shall expound them in the supplementary chapter on true motions (*Spaṣṭagati-uttara*).

### Explanation

Brahmagupta defers specialized calendar calculations—such as exact *saṅkrānti* moments and *vyatīpāta*/*vaidhṛti* equal-declination phenomena—to Chapter 14 (*Spaṣṭagatyuttarādhyāya*).

## 2.68

### Meaning

Thus is completed this second chapter on true motion (*Spaṣṭagati*), in sixty-eight (text: *saptaṣaṣṭi*, 67) *āryā* verses, treating sines, epicycle circumferences, planetary rectification, daily velocities, *carārdha*, *nakṣatras*, *tithis*, and *karaṇas*.

### Explanation

The colophon verse summarizes Chapter 2's contents. Although the colophon itself reads *saptaṣaṣṭi* (67), Dvivedin's printed edition numbers sixty-eight verses (`2.1`–`2.68`).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
