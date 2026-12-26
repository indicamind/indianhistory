---
title: "Brahmasphutasiddhanta — Chapter 7"
excerpt: >-
  An English translation and mathematical explanation of all fourteen verses of
  Chapter 7 (Candraśṛṅgonnatyadhikāra) of Brahmagupta's Brahmasphutasiddhanta,
  explaining the cause of lunar phases, the Moon's altitude and azimuth
  geometry relative to the Sun, the illuminated crescent width, and the
  terminators' graphical construction.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 7
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "05a4869324abe7a680a140cf2a3e9160b48e8bcad30a4fb792fcf8b1c8e975e7"
---

In Chapter 7 (*Candraśṛṅgonnatyadhikāra*, "Section on the Elevation of the Lunar Horns"), Brahmagupta explains both the physical origin of the Moon's phases and the three-dimensional spherical geometry required to predict the tilt and width of the lunar crescent (*śṛṅgonnati*) at any hour of the day or night.

Because the Moon revolves below the Sun and shines by reflected sunlight—like an earthen pot standing in sunshine—the half of the Moon facing the Sun is illuminated while the opposite half stays dark; consequently, whichever lunar horn lies closer to the Sun's direction appears elevated. Brahmagupta computes the horizontal and vertical coordinates (*bhuja*, *koṭi*, and *tiryak-karṇa*) connecting the Moon and Sun on the celestial sphere, derives the illuminated crescent width (*sita*) from the elongation, and concludes with a geometric formula (*parilekhasūtra*) for drawing the crescent's curved terminator arc. Each **Meaning** translates the Sanskrit directly, and each **Explanation** explains the geometric formulas. [1]

## 7.1

### Meaning

How are the waxing, waning, lengthening, and elevation of the bright crescent of the Moon known from mathematical astronomy? If the Moon were above the Sun, the near hemisphere facing Earth (*arvāgardha*) would always be illuminated (*sadā śuklam*).

### Explanation

Brahmagupta gives a sharp optical proof that the Moon orbits closer to Earth than the Sun: if the Moon were farther than the Sun, the Sun—always shining down onto the Moon from between Earth and the Moon—would illuminate the entire Earth-facing hemisphere (*arvāgardhaṃ sadā śuklam*), making crescent and new-moon phases impossible.

## 7.2

### Meaning

Just as one half of a water-pot standing in sunlight is sunlit (bright) and the other half unlit (dark), so it is with the Moon standing closer to Earth below the Sun.

### Explanation

Uses the classic spherical-illumination analogy of a pot (*kumbha*) placed in sunlight: the observer sees varying fractions of the illuminated hemisphere depending on the Sun–Moon–Earth elongation angle.

## 7.3

### Meaning

Because the Moon's illuminated part is elevated toward the direction of the Sun, and the Moon appears half-bright/half-dark (or fully bright at the end of the bright fortnight), the near half lies westward (toward the setting Sun in the waxing crescent); therefore the elevation of the lunar horns (*śṛṅgonnati*) is determined mathematically.

### Explanation

The line bisecting the lunar crescent always points perpendicular to the great-circle arc toward the Sun, so the horn closer to the Sun's azimuth/altitude tilts upward.

## 7.4

### Meaning

From the longitudes of the Sun, Moon, and lunar node, compute their declinations and rising times (*udaya*), and determine the elapsed or remaining *ghaṭikās* to the meridian/horizon from the ascendant (*lagna*) and half-day (*khacarārdha*), fixing the Sun and Moon at the desired moment.

### Explanation

Sets up the diurnal coordinates of both the Sun and the Moon at the observation instant (whether at sunset, during the night, or in daytime).

## 7.5

### Meaning

Take the sum (if same direction) or difference (if opposite) of the arcs of the Moon's latitude (*vikṣepa*) and ecliptic declination (*apakrama*); the sine of that arc gives the Moon's true declination sine (*indūpakramajyā*), from which its day-radius (*svāhorātrārdha*) is found like the Sun's.

### Explanation

Because the Moon is displaced from the ecliptic by latitude *β*, its true declination δ_Moon is approximated as δ(*λ_Moon*) ± *β*, and its day-radius is √(*R*² − (*R* sin δ_Moon)²).

## 7.6

### Meaning

Multiply the declination sines of the Sun and Moon separately by the radius (*trijyā*) and divide by the colatitude sine (*lambaka*) to get their two *agrās* (amplitudes); take the sum (if same direction) or difference (if opposite) of each *agrā* with its respective *śaṅkutala* (gnomon-foot offset).

### Explanation

For both the Sun and the Moon, the horizontal north-south coordinate relative to the east-west prime vertical is *bhuja* = *agrā* ± *śaṅkutala*, where *agrā* = (*R* sin δ × *R*) / (*R* cos φ) and *śaṅkutala* = (*śaṅku* × *R* sin φ) / (*R* cos φ) (as in Chapter 3).

## 7.7

### Meaning

The difference (if same direction) or sum (if opposite) of those two north-south projections gives the north-south *bhuja* between the Sun and the Moon; and subtracting the squares of those two projections from the squares of their respective zenith-distance sines (*dṛgjyā*) and taking the square roots gives their two east-west coordinates.

### Explanation

In horizontal projection on the local horizon circle:
- North-south separation *Δy* = |*y_Moon* ± *y_Sun*|.
- East-west coordinate of each luminary = *x* = √((*R* sin *z*)² − *y*²).

## 7.8

### Meaning

Taking the difference (if both are in the same eastern or western hemisphere) or sum (if in opposite hemispheres) of their two east-west coordinates gives the first quantity (*ādya* = *Δx*); and the difference of their altitude sines (*śaṅku*) when both are above the horizon—or the sum of the visible *śaṅku* and invisible depression *śaṅku*—gives the second quantity (*anya* = *Δz*).

### Explanation

Obtains the remaining two orthogonal Cartesian coordinates between the Moon and the Sun in the observer's local horizon frame:
- East-west separation *Δx* = |*x_Moon* ± *x_Sun*|
- Vertical separation *Δz* = |*z_Moon* ± *z_Sun*| (adding when the Sun is below the horizon and the Moon is above it).

## 7.9

### Meaning

The square root of the sum of the squares of *Δx* and *Δz* (*ādyānyavargayoryutimūlam*, the east-west-vertical projection) gives the *koṭi* relative to the north-south *bhuja* (*Δy*); and the square root of the sum of the squares of *bhuja* and *koṭi* is the oblique hypotenuse (*tiryak-karṇa*), with the Moon at its tip.

### Explanation

Notice the remarkable 3D Euclidean geometry! Having found the three orthogonal Cartesian differences (*Δx*, *Δy*, *Δz*) between the Moon and Sun on the celestial sphere of radius *R*:
1. *koṭi* = √(*Δx*² + *Δz*²) (the projection onto the east-west vertical plane, or *base* in the observer's view plane).
2. *tiryak-karṇa* = √(*Δy*² + *koṭi*²) = √(*Δx*² + *Δy*² + *Δz*²) (the 3D chord distance between Moon and Sun!).

## 7.10

### Meaning

This procedure holds as long as the Moon is within the first or fourth quadrants (within 90°) from the Sun; when the Moon lies in the second or third quadrants (90°–270° from the Sun), add half a circle (180°) to the Sun (i.e., use the point opposite the Sun).

### Explanation

During the waning or gibbous phases when elongation exceeds 90°, the point opposite the Sun (antisolar point, corresponding to the center of the dark side) replaces the Sun as the reference point for orienting the dark crescent/defect.

## 7.11

### Meaning

Multiply the degrees of the *bhuja* of half the elongation (Moon minus Sun, *vyarkendu-dala*) by the Moon's angular diameter and divide by 90 (for a linear estimate); or use the versed sine (*utkramajīvā*) of the doubled half-angle (i.e., full elongation) so long as the elongation is up to 90°.

### Explanation

Gives two ways to measure the illuminated width (*sita* / *śukla*) across the Moon's diameter *D*: a simple linear proportion (*D* × *E*/180), and the exact spherical illumination formula using the versed sine of the elongation *E*: *sita* = (*D* × *utkramajyā(E)*) / (2*R*) = (*D*/2)(1 − cos *E*).

## 7.12

### Meaning

For elongation degrees exceeding 90°, add the direct sine (*kramajyā*) of the excess over 90° to the radius (*trijyā*, equal to the versed sine of 90°), multiply by the Moon's diameter, and divide by twice the radius (*dviguṇa-vyāsārdha*) to obtain the illuminated width (*sita*).

### Explanation

For *E* > 90° (gibbous to full Moon), 1 − cos *E* = 1 + sin(*E* − 90°), so:
*sita* = *D* × (*R* + *R* sin(*E* − 90°)) / (2*R*).
This is exact across all 0°–180° of phase!

## 7.13

### Meaning

The first (direct/dark-arc) bright width applies by night, the other (inverted) by day, and half their sum at twilight (or specifically *śukla* is aligned along the *karṇa* / vertical direction toward the Sun); the hypotenuse (*karṇa*) defines the direction of the Sun, and the bright crescent follows the direction of that hypotenuse (*śravaṇa*).

### Explanation

Orienting the graphical diagram (*parilekha*): the line of symmetry of the illuminated crescent points directly along the *tiryak-karṇa* vector toward the Sun, showing how much one lunar horn rises higher than the other.

## 7.14

### Meaning

Take a quarter of the square of the Moon’s diameter. Divide by the difference between the radius and the bright width, add the same difference and halve the result. This is the length of the cord for drawing the arc when less than half the disc is bright.

### Explanation

Let r be the radius and x the difference between r and the width of the crescent. The arc through the two tips of the crescent has half-chord r and height x. If its radius is ρ, then ρ² = r² + (ρ − x)². Solving gives the cord length ρ = (r²/x + x)/2.

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
