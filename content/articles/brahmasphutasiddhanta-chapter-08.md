---
title: "Brahmasphutasiddhanta — Chapter 8"
excerpt: >-
  An English translation and mathematical explanation of all nine verses of
  Chapter 8 (Candracchāyādhikāra) of Brahmagupta's Brahmasphutasiddhanta,
  computing the Moon's visibility above the horizon, parallax-corrected
  lunar altitude, and nocturnal gnomon shadow.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 8
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "23ad399f0a88b7c55963a2725229b2389b1dfbf4d28462a8eede466bc87ada6f"
---

In Chapter 8 (*Candracchāyādhikāra*, "Section on the Moon's Shadow"), Brahmagupta extends the diurnal gnomon-shadow theory of Chapter 3 from the Sun to the Moon (and briefly to the star-planets and fixed stars). Because the Moon's orbital plane is inclined to the ecliptic and its motion is rapid, determining whether the Moon is above the horizon at a given moment requires its *dṛk-karma*-corrected rising and setting longitudes (*udayalagna* and *astalagna*).

Once the Moon's elapsed or remaining *ghaṭikās* above the horizon are known, its geocentric altitude sine (*śaṅku*) is computed by the standard diurnal formula. Crucially, however, Brahmagupta accounts for lunar parallax—noting that a gnomon on the Earth's surface sees the Moon lower than its geocentric altitude—before computing the nocturnal shadow length of a twelve-*aṅgula* gnomon. Each **Meaning** translates the Sanskrit directly, and each **Explanation** explains the geometric and parallax adjustments. [1]

## 8.1

### Meaning

Since the Moon's shadow appears day by day according to the interval between the Moon and its rising longitude (*candralagna*) in the east, or between the setting longitude (*astalagna*) and the Moon in the west, I shall now explain how to compute the Moon's shadow.

### Explanation

Introduces the lunar gnomon-shadow problem: just as the Sun casts a shadow governed by its elapsed/remaining time above the horizon, the Moon casts a measurable shadow at night (or in daytime when bright enough) governed by its local altitude.

## 8.2

### Meaning

Compute the Moon's rising longitude (*udayalagna*) and setting longitude (*astalagna*), as well as its own half ascensional difference (*caraprāṇas*), using the longitudes of the Sun, ascendant (*lagna*), and lunar node at the time of eclipse contact or any desired instant.

### Explanation

Applies the *dṛk-karma* corrections (Chapter 6) and the Moon's true declination (incorporating its latitude *vikṣepa*, Chapter 7) to find the exact ecliptic points rising and setting with the Moon and its nocturnal/diurnal half-arc.

## 8.3

### Meaning

If the instantaneous ascendant (*lagna*) is greater than the Moon's *udayalagna* and less than the Moon's *astalagna* increased by six signs (180°), then the Moon is above the horizon (visible), and when visible it casts a shadow.

### Explanation

The eastern horizon is *lagna* and the western horizon is *lagna* + 180°. Hence the Moon is above the horizon precisely when the eastern horizon (*lagna*) lies ahead of the Moon's rising point (*udayalagna*) and behind the point 180° opposite its setting point (*astalagna* + 180°).

## 8.4

### Meaning

By setting the ascendant (*lagna*) equal to the Moon's *udayalagna* in the east, and equal to the *astalagna* plus six signs in the west, convert the interval from the current *lagna* into elapsed or remaining *ghaṭikās* using the local rising times (*svodayas*).

### Explanation

Uses Chapter 3's rising-time (*svodaya*) conversion to find the exact *ghaṭikās* elapsed since moonrise (when east of meridian) or remaining before moonset (when west of meridian).

## 8.5

### Meaning

Comparing the elapsed or remaining *ghaṭikās* with the Moon's own half-day (half-duration above the horizon) when the Moon is in the eastern or western half, compute the Moon's altitude sine (*śaṅku*) from the elapsed/remaining *nāḍikās* or hour-angle (*nata*) just like the Sun's.

### Explanation

Once the Moon's diurnal half-arc (15 ± *caradala_Moon*) and elapsed/remaining *ghaṭikās* above the horizon are known, Chapter 3's diurnal altitude formula gives the geocentric *śaṅku* (*R* sin *a*) of the Moon.

## 8.6

### Meaning

Take the sine of the *śaṅku*-altitude arc increased by half the Moon's apparent diameter (*sphuṭapramāṇārdhaliptikābhirjyā*), and divide the difference of the mean daily motions of the Moon and Sun by 15 (*tithyaṃśenonitā* / 1/15 parallax divisor *cheda*) to obtain the parallax correction.

### Explanation

Because the Moon's horizontal parallax (~52.7', or differential parallax *v_Moon* / 15 − *v_Sun* / 15 ≈ 49') depresses the Moon's apparent altitude below its geocentric altitude, Brahmagupta introduces the parallax correction (using the 1/15 daily-motion horizontal parallax scale from Chapter 5) before computing the shadow on the ground.

## 8.7

### Meaning

Multiply the zenith-distance sine (*dṛgjyā*) by 12 and divide by that parallax-corrected *śaṅku* (in *aṅgulas*/units): this gives the true shadow of the Moon at an eclipse or desired time; otherwise (without parallax correction) it is only approximate (*āsanna*).

### Explanation

Since gnomon shadow *s* = (12 × *R* cos *a_apparent*) / (*R* sin *a_apparent*), omitting lunar parallax produces a small systematic error (~1° in altitude near the horizon) in the Moon's shadow.

## 8.8

### Meaning

From the Moon's true declination degrees, its meridian shadow is computed like the Sun's; and similarly for Mars and the other star-planets as well as the fixed stars (*ṛkṣas*), according to their own declination directions.

### Explanation

Extends the shadow and altitude formulas to meridian transit of the Moon, the five star-planets, and bright stars (for which parallax is negligible), using their true declinations (ecliptic declination ± celestial latitude).

## 8.9

### Meaning

What has not been detailed here regarding the Moon's shadow is omitted because of its great length (or treated in the supplement on elapsed/remaining *nāḍikās*). Thus is completed the eighth chapter on the Moon's shadow (*Candracchāyā*), in nine *āryā* verses.

### Explanation

The colophon verse closes Chapter 8 (`8.1`–`8.9`), noting that additional details are deferred to the supplementary chapters (specifically Chapter 17 / *Grahacchāyā* and *Śṛṅgonnati-uttara*).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
