---
title: "Brahmasphutasiddhanta — Chapter 9"
excerpt: >-
  An English translation and mathematical explanation of all twenty-six verses
  of Chapter 9 (Grahayutyadhikāra) of Brahmagupta's Brahmasphutasiddhanta,
  covering planetary angular diameters, ecliptic conjunctions (samalipta),
  retrograde conjunctions, horizon/diurnal conjunctions (udayāsta-yuti), and
  occultations.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 9
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "35eaaa8055d001ab6e9eb14aa5cfe5fa95da1c015efd3650afb31c783ca47d94"
---

In Chapter 9 (*Grahayutyadhikāra*, "Section on Conjunctions of the Planets"), Brahmagupta treats planetary conjunctions (*grahayuti* / *grahamelana*) and mutual occultations (*bheda*). He begins by assigning apparent angular diameters (*viṣkambhakalā* / *māna*) to the five star-planets—Mars, Mercury, Jupiter, Venus, and Saturn—scaled by their geocentric distances (*karṇa*) and visibility thresholds.

He then distinguishes between two fundamentally different types of planetary conjunction: first, conjunction in equal ecliptic longitude (*samaliptaka*), calculated from their relative direct or retrograde daily motions and ecliptic latitudes (*vikṣepa*); and second, simultaneous rising or setting conjunction (*udayāsta-yuti*, illustrated by the stars Citrā and Svātī), which accounts for *dṛk-karma*, local latitude, and parallax (*lambana* and *avanati*) to determine when two planets genuinely appear aligned on the observer's sky. Each **Meaning** translates the Sanskrit directly, and each **Explanation** outlines the kinematics and geometry. [1]

## 9.1

### Meaning

The diameter measures (*viṣkambhakalā*) of Mars, Mercury, Jupiter, Venus, and Saturn are respectively 110 (*śūnyeśā*, 0 and 11), 152 (*yamatithayaḥ*, 2 and 15), 76 (*ṣaḍagāḥ*, 6 and 7), 136 (*ṣaṭtrīndavaḥ*, 6, 3, 1), and 130 (*khaguṇacandrāḥ*, 0, 3, 1).

### Explanation

Brahmagupta gives the baseline angular-size parameters (in arcseconds or scaled *māna* units—compare Verse 9.2's mean-diameter scaling) for the five planets in order: Mars, Mercury, Jupiter, Venus, and Saturn.

## 9.2

### Meaning

Or dividing 81 arcminutes (*bhūgajaliptā* = 1, 8 → 81, or 18) by the visibility arcs (*kālāṃśas*) of Mars and the rest—since they are visible at those arcs—gives the mean apparent diameters (*madhyamamānakalāḥ*) of Mars, Mercury, Jupiter, Venus, and Saturn to be written down.

### Explanation

Relates a planet's mean apparent diameter inversely to its heliacal visibility threshold *kālāṃśa* (17°, 13°, 11°, 9°, 15° from Verse 6.6): brighter, larger-appearing planets (like Venus at 9°) require a smaller solar depression to be seen, while fainter/smaller ones (like Mars at 17°) require a larger depression.

## 9.3

### Meaning

Add three times the greatest *śīghra* equation-sine (*antyaphalajyā*) to the radius (*vyāsārdha*), subtract the greatest *śīghra-karṇa* (*antyakarṇa*), multiply by the true *śīghra-karṇa* and its visibility degree factor (*svadṛgaṃśaiḥ* / *svaradaghnaṃ*), and divide by the greatest equation-sine (*antyaphalajyā*).

### Explanation

Scales a planet's mean apparent diameter to its instantaneous true apparent diameter (*sphuṭa-māna*, Verse 9.4) according to its varying geocentric distance (*śīghra-karṇa*).

## 9.4

### Meaning

This yields the true angular diameters in arcminutes (*sphuṭamānakalā*) of Mars, Mercury, Jupiter, Venus, and Saturn. For Mercury and Venus, which stand below the Sun, their closeness to the Sun leaves part of their disc unilluminated (*āsannatvād raver asitam*).

### Explanation

Gives the true distance-adjusted apparent diameters of the five planets and notes the phase/proximity effect for the two inferior planets (Mercury and Venus) orbiting closer to the Sun than Earth does.

## 9.5

### Meaning

Divide the longitudinal separation between the two planets by the difference of their daily motions: this gives the days until or since conjunction—past if the faster-moving planet has the greater longitude, future if the slower-moving one does, when both move direct (*prāggati*); if both are retrograde (*vakriṇi*), the rule is reversed.

### Explanation

When two planets move prograde with speeds *v₁ > v₂* and longitudes *λ₁, λ₂*, the faster planet overtakes the slower one when *λ₁ = λ₂*. Thus the time to/from conjunction is Δ*t* = (*λ₂ − λ₁*) / (*v₁ − v₂*). If both move retrograde, signs reverse.

## 9.6

### Meaning

If one planet is retrograde and the other direct, divide the longitudinal separation by the sum of their daily motions: the conjunction is past if the direct planet has the greater longitude, and future if the retrograde planet does (or vice versa as they approach). Multiply each planet's daily motion by the resulting days to find its displacement.

### Explanation

When one planet moves eastward (*+v₁*) and the other westward (*−v₂*), their relative closing speed is *v₁ + v₂*. Multiplying the time interval Δ*t* by each body's daily velocity yields its change in longitude to the conjunction instant.

## 9.7

### Meaning

For a direct-moving planet, subtract this displacement when the conjunction is past and add it when future, and reverse for a retrograde planet; apply the same rule to Mercury's and Venus's *śīghroccas* and to the lunar/planetary nodes (*pāta*) so that the two planets stand at equal arcminutes (*samalipta*).

### Explanation

Interpolates the true longitudes of the two planets—as well as the *śīghroccas* of Mercury/Venus and the nodal positions needed for latitude—to the exact instant of equal ecliptic longitude (*samaliptaka*).

## 9.8

### Meaning

In the nodes (*pāta*) of Mercury and Venus, apply the *manda-phala* directly (unreversed) and the penultimate *śīghra-phala*; for the remaining planets (Mars, Jupiter, Saturn), compute latitude (*vikṣepa*) from the true node and the planet's *manda*-corrected mean/true sum, or—

### Explanation

Specifies how to compute the ecliptic latitude (*vikṣepa*) of both inferior and superior planets at conjunction: for Mars, Jupiter, and Saturn, orbital inclination is centered at the Sun/epicycle center, so latitude is evaluated using the heliocentric (*manda*-corrected) longitude before the *śīghra* projection onto the geocentric sphere.

## 9.9

### Meaning

Compute the latitude of Mars, Jupiter, and Saturn using the *manda-phala*-rectified *śīghra* (*mandaphalasphuṭaśīghre*, i.e., *manda*-corrected longitude), and for Mercury and Venus using the *śīghra* longitude corrected inversely by *mandaphala*; or—

### Explanation

Distinguishes the latitude argument for superior planets (where Earth's orbit is the *śīghra* circle, so the planet's heliocentric longitude is *λ_manda*) from inferior planets (where the planet's own heliocentric orbit is the *śīghra* circle, so its heliocentric longitude uses the *śīghrocca* adjusted by *manda-phala*).

## 9.10

### Meaning

For Mercury and Venus, take the sine of their *śīghra* (adjusted by the *manda*-rectified mean) combined with their node (*pāta*), multiply by the planet's maximum latitude (*vikṣepa*), and divide by the instantaneous geocentric distance (*karṇa*, here *antyakarṇa* / *śīghra-karṇa*): this yields the true geocentric latitude (*vikṣepa*).

### Explanation

In the geocentric frame, a planet's physical height *z = r sin i sin(λ_helio − Ω)* above the ecliptic projects to an apparent geocentric latitude *β = z / K*, where *K* (*karṇa*) is the Earth–planet distance! Thus dividing (*R* sin(*u*) × *vikṣepa_max*) by *K* gives the exact geocentric latitude.

## 9.11

### Meaning

When the two planets' latitudes lie in the same direction (both north or both south), their difference is the north-south separation (*grahāntara*); when in opposite directions, their sum is the separation. In the systems of Āryabhaṭa and others, conjunction is treated merely as equal ecliptic longitude (*samaliptika*).

### Explanation

Finds the north-south separation Δ*β* between the two planets at equal longitude, and notes that earlier treatises stop at ecliptic-longitude conjunction (*samalipta*) without checking true horizon or vertical alignment.

## 9.12

### Meaning

Just as the stars Citrā (Spica) and Svātī (Arcturus) appear aligned in one way at rising and differently at setting, so too is a conjunction of two planets; because ecliptic-longitude conjunction fails to match observation (*dṛg-gaṇita-aikya*), I now explain true observed conjunction.

### Explanation

Brahmagupta illustrates why ecliptic longitude alone does not determine observed conjunctions: Citrā (at ~180° longitude, 2° S latitude) and Svātī (at ~180° longitude, +31° N latitude) have nearly the same ecliptic longitude, yet because of Svātī's huge northern latitude they rise far apart in time on the eastern horizon and set in a completely different relative order on the western horizon!

## 9.13

### Meaning

Compute the rising longitudes (*udayalagna*) of both planets when they are at equal ecliptic longitude, and also their setting longitudes (*astalagna*); using the local rising times (*svodaya*), check the rising longitudes against the setting longitudes increased by six signs (180°).

### Explanation

Applies the *dṛk-karma* corrections (Chapter 6) to find when each planet crosses the eastern or western horizon, establishing horizon-based conjunction (*udaya-yuti* / *asta-yuti*).

## 9.14

### Meaning

Having converted the rising longitudes (*udayavilagna*) and setting longitudes (*astavilagna*) into daytime *ghaṭikās* (separations in *ghaṭikās*), if the first planet's *udaya* (or *asta*) *lagna* is smaller than the second's, the conjunction is still to come; if larger, the conjunction is already past.

### Explanation

Determines whether the two planets have already crossed the same horizon/hour-circle or have yet to do so.

## 9.15

### Meaning

Take the difference between a planet's *udayalagna* and *astalagna* as negative if smaller and positive if larger, and multiply their separation arcminutes separately by each planet's daytime *nāḍīs* (*dinanāḍī*).

### Explanation

Begins interpolating the exact instant when the two planets share the same vertical/horizon line (*samaprota* / simultaneous rising or setting) between sunrise and sunset.

## 9.16

### Meaning

Divide the longitudinal separation of the two *udayalagnas* by the algebraic difference or sum (according to signs of *dhana*/*ṛṇa*—two positives, two negatives, or opposite) of the time-scaled quantities, to obtain the time *ghaṭikās* to/from conjunction.

### Explanation

Linearly interpolates the zero-crossing of the separation between the two planets' *udayalagnas* / *astalagnas* over the diurnal interval.

## 9.17

### Meaning

Multiply the arcminutes between a planet's *udayalagna* and *astalagna* by the elapsed *ghaṭikās* and divide by its daytime *nāḍīs*; add or subtract the resulting arcminutes between its *astalagna* and *udayalagna* (*svāstavilagnād udayalagnam*).

### Explanation

Finds the instantaneous horizon-interpolated longitude of each planet at any trial time *t* between its rising and setting.

## 9.18

### Meaning

Proceeding thus (iteratively) until the two planets' interpolated horizon longitudes become equal (*samalipta* in *svodaya* / *rātrivilagna* with 6 signs added), that instant gives the horizon or nocturnal conjunction of the two planets.

### Explanation

Extends the interpolation seamlessly to nighttime conjunctions using the nocturnal arc (*rātrivilagna* = setting longitude + 6 signs).

## 9.19

### Meaning

When the separation between their centers at conjunction exceeds half the sum of their apparent angular diameters, it is a close conjunction (*yuti*); when less, an occultation (*bheda*), for which half-duration (*sthityardha*) and half-totality (*vimardārdha*) are computed—both for planet-planet and planet-star (*tārāgrahoḍu*) conjunctions!

### Explanation

Applies the eclipse geometry of Chapter 4 to mutual planetary occultations and planetary occultations of bright stars (*uḍu* / *nakṣatras*): if Δ*β* < ½(*D₁* + *D₂*), one body visibly passes in front of the other.

## 9.20

### Meaning

As in a solar eclipse, compute the longitudinal parallax (*lambana*) iteratively (*asakṛt*) and each planet's latitudinal parallax (*avanati*) in arcminutes; combining the true instantaneous latitudes (*vikṣepa*) with their *avanatis* yields the apparent separation (difference if same direction, sum if opposite).

### Explanation

Since planets closer to Earth (like Venus or Mars at perigee, or the Moon in lunar occultations) have non-negligible parallax relative to more distant planets or fixed stars, Brahmagupta applies the full solar-eclipse parallax theory (*lambana* and *avanati*) to planetary and stellar occultations.

## 9.21

### Meaning

The apparent latitude separation is the center-to-center distance (*madhyāntara*); the higher planet (farther from Earth) is the eclipsed body, and the lower planet (closer to Earth) is the eclipser (*chādaka*). When the separation exceeds half the sum of their diameters, the effect is not very distinct, so the detailed rule applies especially to occultations.

### Explanation

States the correct physical geometry of occultation: the planet with smaller geocentric distance (*adhahstha*, lower/closer) occults the more distant planet (*ūrdhvastha*, upper/farther).

## 9.22

### Meaning

Multiply the rising *ghaṭikās* of the shorter day by the longer day and divide by the shorter day (*ūnadinodita-guṇitād adhikadinād ūnadinahṛtāt*): if larger, the conjunction lies before; if smaller than the rising *ghaṭikās* of the longer day, the conjunction lies after.

### Explanation

In Verses 9.22–9.25, Brahmagupta gives an alternative proportional rule using consecutive days' rising and setting intervals (*dinanāḍī*) to pinpoint the exact *ghaṭikās* of planetary conjunction between two consecutive days.

## 9.23

### Meaning

Take the first separation difference, combine it with the second planet's effect for the desired *ghaṭikās*, and divide the first difference by the difference of those two separations (before or after).

### Explanation

Forms the secant/linear-interpolation quotient for the exact instant of conjunction from two trial instants.

## 9.24

### Meaning

Multiplying the desired *ghaṭikās* by the first difference and dividing appropriately yields the *phala-nāḍikās*, showing whether the true planetary conjunction occurs before or after the instant of equal ecliptic longitudes (*samaliptika*).

### Explanation

Converts the horizon-circle adjustment into a positive or negative time shift relative to the *samaliptika* conjunction time.

## 9.25

### Meaning

Divide the product of the planet's elapsed rising *nāḍikās* and the other planet's next-day *nāḍikās* by its own day-*ghaṭikās*: if that equals the *ghaṭikās* of the other planet's rising, the two planets are in conjunction.

### Explanation

Provides a direct algebraic verification test confirming that two planets align simultaneously on the same diurnal circle at the computed instant.

## 9.26

### Meaning

Thus is completed the ninth chapter on planetary conjunctions (*Grahamelanādhyāya*), in twenty-six *āryā* verses, treating latitude, angular diameters, equal-arcminute conjunction, daytime *ghaṭikās*, and local rising and setting longitudes.

### Explanation

The colophon verse summarizes Chapter 9's twenty-six verses (`9.1`–`9.26`).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
