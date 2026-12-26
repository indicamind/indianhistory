---
title: "Brahmasphutasiddhanta — Chapter 6"
excerpt: >-
  An English translation and mathematical explanation of all thirteen verses of
  Chapter 6 (Udayāstādhikāra) of Brahmagupta's Brahmasphutasiddhanta, detailing
  the dṛk-karma visibility corrections, time-degree thresholds (kālāṃśa) for
  heliacal rising and setting of the Moon and planets, and Venus's size-based
  asymmetry.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 6
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "a8f3713cb10b1e449839077283ff0fcd92e15e3a29d70f9d706aa4fce873b2b9"
---

In Chapter 6 (*Udayāstādhikāra*, "Section on Heliacal Rising and Setting"), Brahmagupta determines when the Moon and the five star-planets become visible near the eastern horizon before sunrise (heliacal rising, *prāgudaya*) or disappear near the western horizon after sunset (heliacal setting, *paścimāsta*), and conversely when they disappear in the east or emerge in the west.

Because a planet generally possesses ecliptic latitude (*vikṣepa*), the ecliptic point rising or setting simultaneously with the planet (*udayalagna* or *astalagna*) differs from the planet's true ecliptic longitude by two *dṛk-karma* adjustments: *āyana-dṛk-karma* (from the ecliptic's tilt to the equator) and *ākṣa-dṛk-karma* (from the observer's terrestrial latitude). Converting the resulting separation from the Sun into equatorial time-degrees (*kālāṃśas*), Brahmagupta specifies the visibility thresholds for each body and critiques Āryabhaṭa for using ecliptic longitude arcs instead of time-degrees. Each **Meaning** translates the Sanskrit directly, and each **Explanation** explains the astronomical mechanics. [1]

## 6.1

### Meaning

Since planets become visible or invisible by their own prescribed degrees (*kālāṃśa*) according to the separation of the planet behind the Sun in the east (morning) and ahead of the Sun in the west (evening), I shall now explain how to compute those risings and settings.

### Explanation

For a planet to be seen in the morning sky (east), it must rise sufficiently *before* the Sun (*λ_planet* < *λ_Sun* in rising-circle longitude); to be seen in the evening sky (west), it must set sufficiently *after* the Sun (*λ_planet* > *λ_Sun* in setting-circle longitude).

## 6.2

### Meaning

In the east, a planet with smaller longitude than the Sun and slower daily motion is visible (separating into morning visibility), while otherwise (if faster, overtaking the Sun) it becomes invisible; in the west, a planet greater than the Sun with faster motion is visible, while one with slower motion becomes invisible.

### Explanation

Determines whether a planet near the visibility boundary is entering visibility (*udaya*) or disappearing into the solar glare (*asta*) from the relative velocity of the planet and the Sun (accounting for retrograde motion, where a faster-moving Sun overtakes a slower/retrograde planet from behind in the east or moves ahead of it).

## 6.3

### Meaning

Multiply the planet's latitude (*vikṣepa*) by the declination (*krānti*) of the point three signs (90°) ahead of the planet and divide by the radius (*vyāsadala*): the resulting arcminutes (*āyana-dṛk-karma*) are subtracted when the latitude and declination have the same direction, and added when they have opposite directions.

### Explanation

Because a planet with celestial latitude *β* lies off the ecliptic, the hour circle through the planet intersects the ecliptic at an angle determined by the declination of *λ* + 90°. This gives the equatorial-tilt adjustment *āyana-dṛk-karma* ≈ (*β* × *R* sin δ(*λ* + 90°)) / *R* (applied with appropriate sign for rising vs. setting).

## 6.4

### Meaning

Multiply the planet's latitude by the equinoctial shadow (*viṣuvacchāyā*) and divide by 12: the resulting arcminutes (*ākṣa-dṛk-karma*) are subtracted/added when the latitude is north and added/subtracted when south, yielding the planet's rising longitude (*udayalagna*) and setting longitude (*astalagna*) respectively.

### Explanation

At terrestrial latitude φ (where *s₀*/12 = tan φ), a planet at north latitude *β* rises *earlier* (smaller rising *udayalagna*, −) and sets *later* (larger setting *astalagna*, +) than an ecliptic point at the same right ascension, by approximately *β* tan φ. Adding *āyana-dṛk-karma* and *ākṣa-dṛk-karma* to the planet's true longitude produces its *udayalagna* and *astalagna*.

## 6.5

### Meaning

In the east, if the planet's *udayalagna* is less than the Sun's longitude (and in the west, if the planet's *astalagna* + 6 signs is greater than the Sun's longitude + 6 signs—i.e., planet sets after Sun), convert the interval between them using the local rising times (*udayāḥ*) into *ghaṭikās*, whether smaller, larger, or equal.

### Explanation

Measures the exact time separation (in *ghaṭikās*) between the rising of the planet and sunrise in the morning, or between sunset and the setting of the planet in the evening, by finding the rising *prāṇas* of the ecliptic arc between *udayalagna* and *λ_Sun* (or *astalagna* + 180° and *λ_Sun* + 180°).

## 6.6

### Meaning

The Moon becomes visible at 12 *kālāṃśas* (time-degrees); Venus, Jupiter, Mercury, Saturn, and Mars become visible at 9, 11, 13, 15, and 17 degrees respectively (starting from 9 and increasing by 2 each), where the *kālāṃśas* equal six times the interval in *ghaṭikās*.

### Explanation

Since 1 full day = 60 *ghaṭikās* = 360°, 1 *ghaṭikā* = 6° of rotation (*kālāṃśa*). Brahmagupta gives the visibility arcs (*kālāṃśa*): Moon = 12° (2 *ghaṭikās*), Venus = 9°, Jupiter = 11°, Mercury = 13°, Saturn = 15°, and Mars = 17° (faintest, requiring the Sun to be farthest below the horizon).

## 6.7

### Meaning

As in planetary conjunctions, dividing the excess or deficit in arcminutes (from the required visibility arc) by the difference or sum of the daily motions of the planet and Sun gives the days elapsed since or remaining until heliacal rising or setting, refined iteratively (*asakṛt*) with instantaneous positions.

### Explanation

If the current time-degree separation differs from the planet's *kālāṃśa* by Δ*k*, dividing Δ*k* by |*v_planet* − *v_Sun*| (or *v_planet* + *v_Sun* when retrograde) yields the number of days to or from exact heliacal rising or setting.

## 6.8

### Meaning

In the same way, day by day, computing the instantaneous rising and setting longitudes (*udayalagna* and *astalagna*) of the Moon gives the exact times of moonrise and moonset relative to sunrise and sunset, and determines the end of the full-moon *tithi* (*pūrṇimānta* visibility).

### Explanation

Applies the *dṛk-karma* and local rising-time algorithm to compute daily moonrise and moonset times throughout the lunar month.

## 6.9

### Meaning

The heliacal rising and setting of the Moon are computed using its own visibility degrees (12° *kālāṃśa*) measured from the Sun; the difference (excess or deficit) between those boundary moments gives the exact duration/time of visibility (*yogakāla* / crescent appearance).

### Explanation

Determines first and last crescent visibility around *amāvāsyā* (new moon) using the Moon's 12° *kālāṃśa* threshold.

## 6.10

### Meaning

In computing the heliacal rising and setting of Mercury, like the Sun, add or subtract the correction obtained from Mercury's *śīghra*; and because of its brilliance, Jupiter's visibility arc is reduced by one degree of equal arcminutes (i.e., from 11° to 10°, or adjusted accordingly).

### Explanation

Notes refinements for Mercury (whose rapid *śīghra* motion alters its *dṛk-karma* and apparent elongation quickly) and Jupiter (whose high brightness allows visibility slightly closer to the Sun).

## 6.11

### Meaning

Because of its smaller apparent angular size (when farthest from Earth near superior conjunction), Venus rises heliacally in the west (evening) and sets heliacally in the east (morning) at 10°; and because of its large apparent size (when closest to Earth near inferior conjunction), it sets in the west and rises in the east at 8°.

### Explanation

Brahmagupta captures a genuine physical insight: near inferior conjunction Venus is ~6 times closer to Earth than at superior conjunction, making its crescent appear far larger and brighter, so it remains visible closer to the Sun (8° vs. 10°).

## 6.12

### Meaning

Āryabhaṭa taught heliacal visibility and invisibility using spatial ecliptic degrees (*kṣetrāṃśa*); that is wrong because it disagrees with observation—agreement between observation and calculation (*dṛg-gaṇita-aikya*) is achieved only through equatorial time-degrees (*kālāṃśa*).

### Explanation

Explains why ecliptic longitude separation (*kṣetrāṃśa*) fails to predict visibility accurately: oblique rising angles of the ecliptic at different seasons cause the Sun's depression below the horizon for a fixed longitude gap to vary dramatically, whereas time-degrees (*kālāṃśa*) measure the true solar depression.

## 6.13

### Meaning

Thus is completed the sixth chapter on heliacal rising and setting (*Udayāstamayādhyāya*), in thirteen (colophon: twelve, *dvādaśabhirāryābhiḥ*) *āryā* verses, treating *dṛg-lagna*, visibility degrees, and the *nāḍikās* of planetary rising and setting.

### Explanation

The colophon verse summarizes Chapter 6's contents. Dvivedin's printed edition numbers thirteen verses (`6.1`–`6.13`).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
