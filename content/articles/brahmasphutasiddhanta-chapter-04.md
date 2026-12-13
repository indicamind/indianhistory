---
title: 'Brahmasphutasiddhanta, Chapter 4: on lunar eclipses'
excerpt: >-
  An original English meaning and mathematical explanation of every verse in the
  Candragrahanadhikara of Brahmagupta's Brahmasphutasiddhanta.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 4
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 62e5b4c2f4e1e41376174c049d5f45a5024ec62ce15924eb476d6381870cc916
---

In the fourth chapter (*Candragrahaṇādhikāra*), Brahmagupta sets out the complete procedure for calculating lunar eclipses. He begins by listing the fourteen distinct elements of eclipse computation—direction, color, orientation (*valana*), times of contact, immersion, emersion, half-duration, half-totality, shadow, end, obscuration, desired obscuration, and graphical projection—and then derives instantaneous positions at full moon, lunar latitude, angular diameters of the Moon and Earth's shadow, half-durations, iterative corrections for motion during the eclipse, obscuration at any given moment, orientation angles (*ākṣa* and *āyana valana*), and the color of the eclipsed Moon.

Each **Meaning** renders the Sanskrit verse into direct English. Each **Explanation** clarifies the astronomical terms, ratios, and geometric steps. [1]

## 4.1

### Meaning

Time-reckoning is generally desired by the learned for the sake of knowing the *parvan* (conjunction and opposition); the real differences between lunar and solar eclipses become clear through these distinctions.

### Explanation

Astronomers compute time primarily to determine the exact moments of *parvan*—the new and full moons when solar and lunar eclipses occur. While both types of eclipse share the same geometric framework, their real differences in parallax, duration, and direction are made clear by the fourteen specific elements introduced in the next verse.

## 4.2

### Meaning

Direction, color, orientation (*valana*), time (*velā*), immersion (*nimīlana*), emersion (*unmīlana*), duration (*sthiti*), totality (*vimarda*), first contact (*sparśa*), shadow (*chāyā*), release (*mokṣa*), obscuration (*grāsa*), desired obscuration (*iṣṭagrāsa*), and graphical projection (*parilekha*).

### Explanation

This verse enumerates the fourteen standard quantities to be determined in eclipse theory. *Valana* is the deflection of the ecliptic relative to the east–west circle; *nimīlana* and *unmīlana* mark the start and end of total obscuration; *sthiti* is the total duration from first contact to release; *vimarda* is the duration of totality; *iṣṭagrāsa* is the eclipsed portion at any chosen time; and *parilekha* is the scaled diagram of the eclipse.

## 4.3

### Meaning

There are fourteen distinctions from the knowledge of lunar and solar eclipses; because knowledge of these distinctions is needed, I shall expound the eclipse.

### Explanation

Having listed the fourteen quantities in the previous verse, Brahmagupta states the purpose of the chapter: because an astronomer must know all fourteen aspects for both lunar and solar eclipses, he now begins the detailed exposition starting with lunar eclipses.

## 4.4

### Meaning

The elapsed or remaining minutes of the *tithi*, multiplied by the respective daily motions and divided by the difference of daily motions, are subtracted from or added to the Sun and Moon; thus they have equal longitudes, and the node becomes instantaneous.

### Explanation

At the moment of true full moon (the end of the fifteenth *tithi*), the Moon and Sun are separated by 180°. If the *tithi* has just ended or is about to end, the elapsed or remaining arc in minutes is multiplied by each body's daily motion and divided by their relative daily motion (`v_moon − v_sun`). Subtracting this correction (if elapsed) or adding it (if remaining) brings the Sun and Moon to exact opposition, and applying the same time interval to the lunar node gives the node's instantaneous longitude at opposition.

## 4.5

### Meaning

The sine of the sum of the Moon and its node, multiplied by 270 and divided by the radius, gives the minutes of lunar latitude; they are northern when the sum is less than six signs, and southern when greater.

### Explanation

The Moon's orbital inclination to the ecliptic is taken as 270′ (4° 30′). Since the ascending node (*pāta*) is measured in the direction of motion or with its sign adjusted so that `Moon + node` gives the argument of latitude, `sin(Moon + node) × 270 / R` yields the lunar latitude (*vikṣepa*) in arcminutes. For arguments between 0° and 180° (less than 6 signs), the latitude is north; between 180° and 360°, it is south.

## 4.6

### Meaning

The daily motions of the Sun and Moon multiplied by 19 and divided by 20 and 247 respectively give their angular diameters; the difference between 25 times the Moon's motion and 8 times the Sun's motion, divided by 60, gives the diameter of the shadow.

### Explanation

Brahmagupta models the apparent angular diameters of the Sun, Moon, and Earth's shadow cone at the Moon's distance directly from the true daily motions (`v_sun` and `v_moon`, in arcminutes per day). The Sun's diameter is `(19 / 20) × v_sun`, the Moon's diameter is `(19 / 247) × v_moon`, and the Earth's shadow diameter is `(25 × v_moon − 8 × v_sun) / 60`.

## 4.7

### Meaning

Half the sum of the diameters of the eclipsed and eclipsing bodies, diminished by the latitude, is the obscuration; if it exceeds the eclipsed body's diameter, there is a total eclipse; if less, a partial eclipse.

### Explanation

At the middle of the eclipse, the distance between the centers of the Moon and the shadow is the lunar latitude (*vikṣepa*). The maximum obscuration (*grāsa*) is `(D_moon + D_shadow) / 2 − |vikṣepa|`. When this exceeds the Moon's diameter (`D_moon`), the Moon is completely immersed in the shadow (*sarvagrahaṇa*); when it is smaller than `D_moon`, only part of the Moon is eclipsed (*khaṇḍagrahaṇa*).

## 4.8

### Meaning

From the squares of half the sum and difference of the eclipsing and eclipsed diameters, subtract the square of the latitude; the square roots, treated like a *tithi*, give the half-duration and half-totality.

### Explanation

Using the right triangle formed by the Moon's center, the shadow's center, and the line of relative motion: at first contact (*sparśa*) or release (*mokṣa*), the center-to-center distance is `(D_shadow + D_moon) / 2`; at immersion (*nimīlana*) or emersion (*unmīlana*), it is `(D_shadow − D_moon) / 2`. Subtracting `vikṣepa²` from each square and taking the square root gives the horizontal arc traveled along the ecliptic. Multiplying by 60 and dividing by the relative daily motion (`v_moon − v_sun`, just as in *tithi* calculation) converts this arc into *ghaṭikās* of half-duration (*sthityardha*) and half-totality (*vimardārdha*).

## 4.9

### Meaning

The half-duration or half-totality in *nāḍikās*, multiplied by each body's daily motion and divided by 60, is subtracted from the Sun, Moon, and node at the beginning, and added at the end, iteratively.

### Explanation

Because the Moon's latitude changes as the Moon and node move during the eclipse, the first-approximation half-durations are not exact. By multiplying the *nāḍikās* of half-duration by the daily motions of the Sun, Moon, and node and dividing by 60, one obtains their positions at first contact (by subtracting) and at release (by adding). Recomputing the latitude and half-duration from these updated positions and repeating until convergence yields the true asymmetric half-durations for the first and second halves of the eclipse.

## 4.10

### Meaning

Immersion occurs after first contact by the half-duration diminished by half-totality; emersion occurs before release by the second half-duration diminished by half-totality.

### Explanation

Since totality begins at `t_mid − vimardārdha` and first contact is at `t_mid − sthityardha_1`, the interval from first contact to immersion is `sthityardha_1 − vimardārdha`. Symmetrically, emersion precedes final release by `sthityardha_2 − vimardārdha`.

## 4.11

### Meaning

The difference of daily motions, multiplied by the desired time subtracted from the half-duration in *ghaṭikās* and divided by 60, is the *bāhu*; as before, the Sun, Moon, and node are diminished or increased by their corresponding motions.

### Explanation

To find the obscuration at an arbitrary elapsed time `t_elapsed` after first contact (or before release), the time from mid-eclipse is `Δt = sthityardha − t_elapsed`. The relative longitudinal separation (*bāhu*) at that instant is `(v_moon − v_sun) × Δt / 60`. The corresponding positions of the Sun, Moon, and node are adjusted by their motions over `Δt` to find the instantaneous latitude at that moment.

## 4.12

### Meaning

The instantaneous latitude is the *koṭi*, and the square root of the sum of their squares is the hypotenuse (*karṇa*); subtracting the hypotenuse from half the sum of the diameters gives the instantaneous obscuration.

### Explanation

With the longitudinal separation as the base (*bāhu*) and the instantaneous latitude as the perpendicular (*koṭi*), the center-to-center distance is `karṇa = √(bāhu² + koṭi²)`. Subtracting this distance from `(D_moon + D_shadow) / 2` gives the eclipsed portion (*iṣṭagrāsa*) at that instant.

## 4.13

### Meaning

Subtract the square of the instantaneous latitude from the square of half the sum of the diameters diminished by the desired obscuration in minutes; the square root of the remainder is treated like a *tithi*.

### Explanation

This solves the inverse problem: given a desired obscuration *grāsa*, the center-to-center distance is `d = (D_moon + D_shadow)/2 − grāsa`. By the Pythagorean theorem, the longitudinal separation is `√(d² − vikṣepa²)`. Converting this arc into *ghaṭikās* using `× 60 / (v_moon − v_sun)` gives the time interval from mid-eclipse.

## 4.14

### Meaning

Subtracting this from the half-duration of first contact gives the time after first contact; computing it for release and subtracting from the half-duration of release gives the time before release.

### Explanation

Because the two halves of the eclipse may have slightly different half-durations due to changing latitude, the time from mid-eclipse found in the previous verse is subtracted from `sthityardha_1` to get the time elapsed since first contact, and subtracted from `sthityardha_2` to get the time remaining before final release.

## 4.15

### Meaning

Mid-eclipse is at the end of the true *tithi*; first contact and release are at that time diminished and increased by their half-durations; immersion and emersion are at that time diminished and increased by their half-totalities.

### Explanation

This summarizes the five key phases of a lunar eclipse: mid-eclipse (`t_mid`) coincides with true opposition; first contact is `t_mid − sthityardha_1`; release is `t_mid + sthityardha_2`; immersion is `t_mid − vimardārdha_1`; and emersion is `t_mid + vimardārdha_2`.

## 4.16

### Meaning

From the product of the sine of the hour angle east or west and the equinoctial shadow, divided by the radius, take the arc in degrees; in the east this is north or south of the prime vertical, and in the west, three signs from the east point.

### Explanation

To draw the eclipse diagram (*parilekha*), one needs the *ākṣavalana* (deflection due to terrestrial latitude, i.e., the angle between the celestial equator and the local prime vertical). Brahmagupta approximates `sin(ākṣavalana)` as `sin(hour_angle) × sin(latitude) / R`, using the equinoctial shadow (*viṣuvajjyā*, i.e., `R sin φ`) as the latitude sine, and specifies the north/south direction according to whether the Moon is in the eastern or western hemisphere.

## 4.17

### Meaning

From the prime vertical to the equator, by the degrees of declination of the eclipsed body increased by three signs, north or south, is the *āyana* deflection of the Moon's latitude from the ecliptic in the east.

### Explanation

The second component of orientation is the *āyanavalana* (angle between the ecliptic and the celestial equator at the Moon's longitude). Adding 90° (three signs) to the Moon's longitude and taking its declination gives the *āyanavalana* angle, whose north/south direction depends on the quadrant of `Moon + 90°`.

## 4.18

### Meaning

The sine of the sum (if of like direction) or difference (if of opposite direction) of these two is the resultant deflection at mid-eclipse, release, immersion, emersion, and desired times; hence the other directions follow.

### Explanation

Combining the *ākṣavalana* and *āyanavalana* arcs—by adding them when both are north or both south, and subtracting when opposite—gives the total *valana* angle. Taking the sine of this combined angle gives the deflection at each phase, from which the remaining cardinal directions on the Moon's disk are laid out.

## 4.19

### Meaning

At the beginning and end it is smoky; dark when less than half eclipsed; reddish-black when more than half eclipsed; and tawny-brown during a total eclipse.

### Explanation

Brahmagupta describes the observed coloration of the eclipsed Moon as a function of eclipse depth: smoky gray at first and last contact, dark black when the obscuration is less than half, coppery-black (*kṛṣṇatāmra*) when more than half, and a dusky tawny-brown (*kapila*) during total immersion in Earth's umbra.

## 4.20

### Meaning

On diameters, totality, half-duration, orientation, desired obscuration, equal minutes, and the rest, this fourth chapter on lunar eclipses consists of twenty Āryā verses.

### Explanation

The closing verse summarizes the topics of the *Candragrahaṇādhikāra* and records its length as twenty verses in the Āryā meter.

## Sources

1. Sudhākara Dvivedin (ed.), *Brāhmasphuṭasiddhānta and Dhyānagrahopadeśādhyāya by Brahmagupta, edited with his own commentary*, Benares: Medical Hall Press, 1902 (reprinted from *The Pandit*), Chapter 4 (*Candragrahaṇādhikāra*), pp. 71–80. [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)
