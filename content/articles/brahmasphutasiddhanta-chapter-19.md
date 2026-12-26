---
title: "Brahmasphutasiddhanta — Chapter 19"
excerpt: >-
  An English translation and mathematical explanation of all twenty verses of
  Chapter 19 (Śaṅkucchāyādijñāna) of Brahmagupta's Brahmasphutasiddhanta,
  covering latitude from midday ghaṭikās, planetary longitudes and Kalpa
  revolutions from rising and setting differences, shadow-cone sizes from eclipse
  duration, and terrestrial surveying via lamp shadows and water reflections.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 19
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "b1025e3f2d41dc58c143e2ffd3d8a449b22f3f52e1bb69cb19294e06a918ca0f"
---

In Chapter 19 (*Śaṅkucchāyādijñāna*, "Knowledge of the Gnomon, Shadow, and Related Matters"), Brahmagupta gathers twenty *āryā* verses of mixed observational astronomy and practical geometric surveying. Verses 19.1–19.8 pose the problems: deriving terrestrial latitude from half-day duration, determining an unknown planet's longitude and *kalpa* revolution count from rising or setting time differences relative to a known planet, recovering shadow-cone and luminary diameters from eclipse or rising durations, and measuring heights and distances of lamps, buildings, trees, and walls using gnomon shadows and reflections in water or a mirror.

Verses 19.9–19.20 supply the exact proportional and similar-triangle formulas—including the single-observation and two-position water-reflection surveying methods (19.17–19.19) and wall-reflection calculation (19.20). Each **Meaning** translates the Sanskrit directly, and each **Explanation** sets out the algebraic and geometric formulas. [1]

## 19.1

### Meaning

He who, knowing the Sun and observing the half-day *ghaṭikās* (*dinārdhaghaṭikā*), knows the degrees of latitude (*akṣāṃśaka*), or knows an unknown planet from a known one by the *ghaṭikās* between their risings (*udayāntaraghaṭikā*), is a knower of the treatise (*tantrajña*).

### Explanation

Poses two observational problems: finding local latitude from daytime length, and finding an unknown planet's longitude from the elapsed time between its rising and that of a known planet (answered in 19.9–19.10).

## 19.2

### Meaning

He who derives an unknown planet from a known one by the *ghaṭikās* between their settings (*astāntaraghaṭikā*), and from that derives its mean motion and *yuga* (*kalpa*) revolutions, is a knower of the treatise.

### Explanation

Extends 19.1 to setting-time differences and asks how to infer a planet's mean daily motion and *kalpa* revolution number from repeated observations (answered in 19.11–19.12).

## 19.3

### Meaning

He who derives the angular diameters of Earth's shadow (*tamas*), the Sun, and the Moon [from durations], or derives a gnomon's shadow from the height of a lamp-flame and the ground distance between their bases, is a knower of the treatise.

### Explanation

Poses inverse eclipse-diameter/rising-duration problems and the basic lamp-and-gnomon shadow problem (answered in 19.13–19.14).

## 19.4

### Meaning

He who, knowing the height of a desired building and its distance, observes in water—or shows in a mirror (*darpaṇa*)—the top of the building wall, is a knower of the treatise.

### Explanation

Introduces catoptric surveying problems using reflection in a horizontal water vessel or mirror (answered in 19.17).

## 19.5

### Meaning

He who knows the height of a lamp from knowing the distance between two shadow-tips, or knows the ground distance from knowing the gnomon and its shadow, is a knower of the treatise.

### Explanation

Poses the two-shadow lamp height and distance problem (answered in 19.15–19.16).

## 19.6

### Meaning

He who, observing the top of a building from the ground in water—or in oil (*tailastham*)—placed between the building and the observer (*gṛhapuruṣāntarasalile*), knows the height of the building, is a knower of the treatise.

### Explanation

Asks how to calculate a building's height from a single reflection observation (answered in 19.18).

## 19.7

### Meaning

He who, having observed the top of a building in water, shifts the water vessel (*prasārya salilam*) and, knowing his own ground shift, derives the building's distance from the water or its height, is a knower of the treatise.

### Explanation

Poses the two-station water-reflection problem where the distance to the base of the inaccessible building is unknown (answered in 19.19).

## 19.8

### Meaning

He who, with a known shadow and gnomon (*chāyāpuruṣa*) and a known interval between the water and a wall (*toyakuḍyayor vivare*), knows the height climbed by the Sun's light on the wall (*ārūḍhi*), is a knower of the treatise.

### Explanation

Poses the solar-reflection-on-a-wall problem (answered in 19.20).

## 19.9

### Meaning

The difference in *prāṇas* between the half-day *ghaṭikās* of a desired day and fifteen *ghaṭikās* gives the *caraprāṇas* (ascensional difference) of that day; from those one should determine the latitude (*akṣa*) as before.

### Explanation

Since half-day = `15 ghaṭikās ± cara` (`1 ghaṭikā = 360 prāṇas`), `|half_day − 15 ghaṭikās|` gives `cara` in *prāṇas*, from which `tan φ = sin(cara) / tan δ` yields terrestrial latitude `φ`.

## 19.10

### Meaning

A known planet, increased or diminished by its rising times using the *nāḍikās* (*ghaṭikās*) between the risings of the known and unknown planets, gives the unknown planet from the known one (as it rises after or before).

### Explanation

Advances or subtracts the oblique ascension of the known planet by the elapsed rising-time *prāṇas* (`nāḍikās × 360`) to recover the ecliptic longitude of the unknown planet.

## 19.11

### Meaning

Add six signs (`180°`, *sabhārdha*) to the known planet, increase or diminish it by its rising times using the *nāḍikās* between their settings, and then subtract six signs (*bhārdhonake*): thus the unknown planet is found from the known one, east or west.

### Explanation

Uses the horizon duality that a point `λ` sets when its opposite point `λ + 180°` rises, reducing setting-time differences to the rising-time rule of 19.10.

## 19.12

### Meaning

Having thus computed the mean position, and doing so again on another day, their difference [divided by elapsed days] is the daily motion (*bhukti*); by the rule of three (*trairāśika*) from the daily motion comes the planet's *kalpa* revolution count.

### Explanation

Determines empirical mean motion `v = Δλ / Δt` from two spaced observations and scales by the *kalpa* civil days (`R = v · K_kalpa / 360°`).

## 19.13

### Meaning

In an eclipse, the true measure of Earth's shadow (*tamaḥpramāṇa*) is found inversely from the half-duration (*sthityardha*); and the angular diameters of the Sun and Moon are found from their rising times via the *ghaṭikā*-fraction of star-risings (*bhodayataḥ*).

### Explanation

Inverts the half-duration formula `(R_Moon + R_shadow)² = (sthityardha · Δv / 60)² + vikṣepa²` to recover `D_shadow`, and finds `D_Sun` or `D_Moon` from the time `Δt` it takes the disk to clear the eastern horizon (`D = Δt · local_rising_rate`).

## 19.14

### Meaning

Multiply the ground distance between the lamp-base and the gnomon-base by the chosen gnomon height, and divide by the height of the lamp-flame minus the gnomon height: the quotient is the shadow.

### Explanation

Applies similar right triangles to a lamp of height `H`, a gnomon of height `g` at distance `d`:
`shadow = (d · g) / (H − g)`.

## 19.15

### Meaning

The shadow multiplied by the interval between gnomons (or positions) and divided by the difference of the two shadows is the ground distance; the ground distance plus shadow, multiplied by the gnomon height and divided by the shadow, is the lamp height.

### Explanation

For two gnomon shadows `s_1, s_2` separated by base shift `Δd`:
1. `d_1 = (Δd · s_1) / (s_2 − s_1)` (distance from lamp-base to the first gnomon-tip/base).
2. `H = ((d_1 + s_1) · g) / s_1`.

## 19.16

### Meaning

Knowing the gnomon and its shadow, one should determine by proportion (*anupātāt*) the heights of houses, shrines (*caitya*), trees, and mountains—or, knowing their height, determine their shadow.

### Explanation

Applies solar-ray similar triangles: `height = g · object_shadow / gnomon_shadow`, and `object_shadow = height · gnomon_shadow / g`.

## 19.17

### Meaning

The distance between the observer and the building, multiplied by the eye-height (*dṛgaucchrya*) and divided by the sum of the eye-height and building height, gives the ground distance from the observer to the placed water where the top of the building is seen reflected.

### Explanation

By the law of reflection (`angle of incidence = angle of reflection`), `d_obs / h_eye = (D − d_obs) / H_wall`, giving:
`d_obs = (D · h_eye) / (h_eye + H_wall)`.

## 19.18

### Meaning

Observing the top of the building in water placed between the building and the observer, the distance between the building and the water multiplied by the eye-height and divided by the distance between the observer and the water gives the height of the building.

### Explanation

Inverts the reflection proportion `H_wall / d_wall = h_eye / d_obs` to obtain:
`H_wall = (d_wall · h_eye) / d_obs`.

## 19.19

### Meaning

The shift of the water vessel (*jalāpasṛti*) divided by the difference between the first and second observer-to-water distances and multiplied by the eye-height is the building's height; and multiplied by the observer-to-water distance [and divided by that difference] is the ground distance from the water [to the building].

### Explanation

Eliminates an unknown building distance `D` using two water-reflection stations shifted by `Δw` with corresponding observer-to-water distances `d_1, d_2`:
- `H_wall = (Δw · h_eye) / (d_2 − d_1)`
- `D = (Δw · d_1) / (d_2 − d_1)`.

## 19.20

### Meaning

The distance between the water and the wall, multiplied by the gnomon (*puruṣa*) and divided by its shadow (*chāyā*), gives the height climbed (*ārūḍhi*) [by the reflected sunlight on the wall]. Thus ends this nineteenth chapter in twenty *āryā* verses.

### Explanation

When sunlight reflects off horizontal water at distance `d_w` from a wall, the reflected beam rises at the solar altitude angle (`tan a = g / s`), reaching height `h_wall = (d_w · g) / s`. The final half-verse serves as the colophon for Chapter 19.

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
