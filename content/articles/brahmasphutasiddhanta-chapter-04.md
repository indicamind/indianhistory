---
title: "Brahmasphutasiddhanta — Chapter 4"
excerpt: >-
  An English translation and mathematical explanation of all twenty verses of
  Chapter 4 (Candragrahaṇādhikāra) of Brahmagupta's Brahmasphutasiddhanta,
  covering lunar latitude, angular diameters of the Sun, Moon, and Earth's
  shadow, half-durations of eclipse and totality, valana orientation, and
  eclipse colors.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 4
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "62e5b4c2f4e1e41376174c049d5f45a5024ec62ce15924eb476d6381870cc916"
---

In Chapter 4 (*Candragrahaṇādhikāra*, "Section on Lunar Eclipses"), Brahmagupta sets forth the complete geometric and kinematic theory of lunar eclipses. He begins by enumerating fourteen distinct phenomena (*bhedas*) that characterize both lunar and solar eclipses—including contact directions, color, orientation angle (*valana*), first and last contact times, immersion and emersion, total duration, totality duration, and obscuration at any instant.

Because the Earth's shadow cone always lies directly opposite the Sun, a lunar eclipse is independent of the observer's terrestrial parallax. Brahmagupta computes the instantaneous longitudes of the luminaries and the ascending node at exact opposition (*pūrṇimānta*), determines the Moon's ecliptic latitude (*vikṣepa*) and the angular diameters of the Moon and Earth's shadow from their daily motions, and uses iterative right-triangle geometry to refine the half-duration (*sthityardha*) and half-totality (*vimardārdha*). Each **Meaning** translates the Sanskrit directly, and each **Explanation** outlines the geometry and formulas. [1]

## 4.1

### Meaning

Knowledge of astronomical time-reckoning is sought by the wise chiefly for the sake of predicting syzygies (*parva*); and the true distinctions (*bhedas*) of lunar and solar eclipses become clear through their fourteen aspects.

### Explanation

In classical Indian astronomy, eclipse prediction served as the supreme empirical test of an astronomical system (*dṛg-gaṇita-aikya*).

## 4.2

### Meaning

Direction, color, orientation angle (*valana*), contact times, immersion (*nimīlana*), emersion (*unmīlana*), total duration (*sthiti*), totality (*vimarda*), first contact (*sparśa*), shadow, release (*mokṣa*), maximum obscuration (*grāsa*), obscuration at a given time (*iṣṭagrāsa*), and diagram projection (*parilekha*):

### Explanation

Enumerates the technical elements that an astronomer must calculate and depict graphically for any eclipse.

## 4.3

### Meaning

These fourteen distinctions pertain to eclipses of the Moon and the Sun; since knowledge of these distinctions comes from mastering the eclipse theory, I shall now expound eclipses.

### Explanation

Introduces the step-by-step eclipse computation algorithm starting with lunar eclipses, which are free of parallax.

## 4.4

### Meaning

Multiply the elapsed or remaining part of the *tithi* (at syzygy) by each body's daily motion and divide by the difference of daily motions of the Moon and Sun; subtract or add the quotient to the Sun, Moon, and lunar node (subtracting for the retrograde node when adding to Sun/Moon, and vice versa), so that the Sun and Moon stand at equal arcminutes (180° apart) and the instantaneous node (*pāta*) is obtained.

### Explanation

Interpolates the true longitudes of the Sun, Moon, and Rāhu (ascending node) from sunrise/midnight to the exact instant of full moon (*pūrṇimānta*). Since Rāhu moves retrograde, its correction has the opposite sign to those of the Sun and Moon.

## 4.5

### Meaning

Multiply the sine of the sum of the Moon and its node (*candrapātayoga*, with retrograde node counted positively so *λ_Moon* + *λ_Rāhu* measures distance from the node) by 270 (*khatrighana* = 10 × 3³ = 270') and divide by the radius (*vyāsārdha* = 3270): this yields the lunar latitude (*vikṣepa*) in arcminutes, northern when the elongation from the node is less than six signs (0°–180°) and southern when greater (180°–360°).

### Explanation

Brahmagupta takes the Moon's maximum ecliptic latitude as 270' = 4°30' (modern mean inclination ~5°09'). Note that in Indian treatises where the retrograde longitude of Rāhu is kept as a positive forward-subtracted quantity, *λ_Moon* + *λ_Rāhu_retro* measures the Moon's distance from the ascending node; when it lies in 0°–180°, the Moon is north of the ecliptic, and in 180°–360°, south.

## 4.6

### Meaning

Multiplying the daily motions of the Sun and Moon by 11 and 10 (text: *navadaśaguṇe*, 9 and 10, or 11 and 10) and dividing by 20 (*nakhaiḥ*) and 247 (*svarajinaiḥ*) respectively gives the angular diameters (*māna*) of the Sun and Moon; and taking the difference between 8 times the Moon's daily motion and 25 times the Sun's daily motion, divided by 60, gives the angular diameter of Earth's shadow (*tamas*).

### Explanation

Angular diameters scale linearly with instantaneous orbital speed (inversely with geocentric distance):
- *D_Sun* ≈ (*v_Sun* × 11) / 20 ≈ 32.5' (text prints *nava-daśa* for the two multipliers 11/9 and 10)
- *D_Moon* = (*v_Moon* × 10) / 247 ≈ 32.0'
- *D_shadow* = (8 × *v_Moon* − 25 × *v_Sun*) / 60 ≈ 80.8'.
(Here *tattva* = 25, *aṣṭa* = 8, *nakha* = 20, *svara-jina* = 247.)

## 4.7

### Meaning

Subtract the lunar latitude (*vikṣepa*) from half the sum of the diameters of the eclipsed body (*chādya*) and the eclipsing body (*chādaka*): this result is the maximum obscuration (*grāsa*). If it exceeds the diameter of the eclipsed body, there is a total eclipse (*sarvagrahaṇa*); if less, a partial eclipse (*khaṇḍagrahaṇa*).

### Explanation

Let *R_sum* = (*D_Moon* + *D_shadow*) / 2. The maximum obscuration (depth of immersion) at middle eclipse is *G* = *R_sum* − |*β*|. If *G* ≤ 0, no eclipse occurs; if 0 < *G* < *D_Moon*, the eclipse is partial; if *G* ≥ *D_Moon*, the Moon is completely immersed in Earth's umbra (total lunar eclipse).

## 4.8

### Meaning

From the square of half the sum of the diameters of the eclipsed and eclipsing bodies, and from the square of half their difference, subtract the square of the lunar latitude (*vikṣepa*), take the square roots, and divide like a *tithi* (i.e., multiply by 60 and divide by *v_Moon* − *v_Sun*) to obtain the half-duration (*sthityardha*) and half-totality (*vimardārdha*).

### Explanation

Approximating the Moon's path relative to the shadow center as a locally planar right triangle:
- *sthityardha* (half-duration from first contact to mid-eclipse) = 60 × √((*R_sum*)² − *β*²) / (*v_Moon* − *v_Sun*) *ghaṭikās*
- *vimardārdha* (half-totality from immersion to mid-eclipse, when *D_shadow* − *D_Moon* > 2|*β*|) = 60 × √((*R_diff*)² − *β*²) / (*v_Moon* − *v_Sun*) *ghaṭikās*, where *R_diff* = (*D_shadow* − *D_Moon*) / 2.

## 4.9

### Meaning

Divide each body's daily motion by 60 and multiply by the half-duration (*sthityardha*) or half-totality (*vimardārdha*) *nāḍikās*; subtract these iteratively from the Sun, Moon, and node for the beginning (first contact / immersion), and add them for the end (emersion / last contact).

### Explanation

Because the Moon's latitude *β* changes continuously during an eclipse, the half-duration before mid-eclipse (at *sparśa* / *nimīlana*) generally differs slightly from the half-duration after mid-eclipse (at *unmīlana* / *mokṣa*). Brahmagupta instructs computing true positions at the tentative start and end instants, recomputing *β* at those instants, and repeating the right-triangle calculation iteratively (*asakṛt*) until the contact times converge.

## 4.10

### Meaning

Immersion (*nimīlana*) occurs after first contact (*sparśa*) by an interval equal to the *sthityardha* diminished by the *vimardārdha*; emersion (*unmīlana*) occurs before last contact (*mokṣa*) by the *sthityardha* diminished by that *vimardārdha*.

### Explanation

Since first contact (*sparśa*) is at *t_mid* − *sthityardha*₁ and immersion (*nimīlana*) is at *t_mid* − *vimardārdha*₁, the partial ingress phase lasts (*sthityardha*₁ − *vimardārdha*₁), and symmetrically the partial egress phase lasts (*sthityardha*₂ − *vimardārdha*₂).

## 4.11

### Meaning

Multiply the difference of daily motions (*v_Moon* − *v_Sun*) by the elapsed time from first contact (or remaining time before last contact) subtracted from the half-duration, and divide by 60: this gives the east-west leg (*bāhu*); and adjust the Sun, Moon, and node by the motion during that elapsed/remaining time as before.

### Explanation

At any desired instant *t* separated from mid-eclipse by Δ*t* = *sthityardha* − *t_elapsed* *ghaṭikās*, the longitudinal separation between the Moon and shadow center is *bāhu* = (Δ*t* × (*v_Moon* − *v_Sun*)) / 60.

## 4.12

### Meaning

The instantaneous lunar latitude at that moment is the perpendicular leg (*koṭi*); the square root of the sum of the squares of *bāhu* and *koṭi* is the center-to-center distance (*karṇa*); subtracting this *karṇa* from half the sum of the diameters yields the instantaneous obscuration (*tātkālika grāsa*).

### Explanation

At time *t*, center-to-center angular separation is *d* = √(*bāhu*² + *β(t)*²), and the eclipsed depth along the Moon's diameter is *grāsa(t)* = ½(*D_shadow* + *D_Moon*) − *d*.

## 4.13

### Meaning

Conversely, to find the time of a desired obscuration (*iṣṭagrāsa*): subtract the desired obscuration from half the sum of the diameters, square that difference, subtract the square of the instantaneous lunar latitude, take the square root, and convert to *ghaṭikās* like a *tithi* (multiplying by 60 and dividing by *v_Moon* − *v_Sun*).

### Explanation

For a specified obscuration *g*, the corresponding center-to-center distance is *d* = *R_sum* − *g*, so the longitudinal separation is *bāhu* = √(*d*² − *β*²), giving the time interval Δ*t* = 60 × *bāhu* / (*v_Moon* − *v_Sun*) from mid-eclipse.

## 4.14

### Meaning

Subtracting this interval (the longitudinal time from mid-eclipse) from the first-contact *sthityardha* gives the elapsed time since first contact (*pragrahaṇa*); similarly, computing for last contact and subtracting from the last-contact *sthityardha* gives the time remaining before release (*mokṣa*).

### Explanation

Converts the mid-eclipse time offset Δ*t* into elapsed time after first contact (during ingress) or remaining time before last contact (during egress).

## 4.15

### Meaning

Mid-eclipse occurs at the end of the true *tithi* (*sphuṭa-tithyanta*); first contact (*pragrahaṇa*) and last contact (*mokṣa*) occur earlier and later by the respective half-durations (*sthityardha*); and immersion (*nimīlana*) and emersion (*unmīlana*) occur earlier and later by the respective half-totalities (*vimardārdha*).

### Explanation

Summarizes the five canonical contact instants of a lunar eclipse anchored around the true full-moon instant *t_0*.

## 4.16

### Meaning

Multiply the sine of the east or west hour-angle (*nata*) by the latitude sine (*viṣuvajjyā* / *akṣajyā*) and divide by the radius: the arc of this sine gives the degrees of *ākṣa-valana*, directed north or south of the east point (of the celestial equator) in the east or west respectively, for a point three signs (90°) ahead on the ecliptic.

### Explanation

In Verses 4.16–4.18, Brahmagupta computes the *valana* (the angle between the ecliptic north-south direction and the observer's local north-south horizon meridian) needed to orient the contact points on the lunar disc. *Ākṣa-valana* (latitudinal deflection) depends on the observer's latitude φ and the Moon's hour-angle *h*: sin *v_ākṣa* ≈ sin φ × sin *h*.

## 4.17

### Meaning

From the prime vertical (or equator), add three signs (90°) to the eclipsed body's longitude (*grāhya*); its declination (*krānti*) degrees give the *āyana-valana* (deflection between the ecliptic and celestial equator, north or south); and combine with the Moon's latitude direction (*candravikṣepa* / *parilekha* shift).

### Explanation

*Āyana-valana* measures the angle between the ecliptic pole and the celestial pole at longitude λ, equal to the declination of λ + 90°: *R* sin *v_āyana* = *R* sin(λ + 90°) × *R* sin 24° / *R*.

## 4.18

### Meaning

If the *ākṣa* and *āyana* deflections have the same direction, take their sum; if opposite, their difference; its sine (multiplied by the Moon's/sum radius) gives the *valana* at mid-eclipse, last contact, immersion, emersion, and any desired instant (with first-contact orientation reversed).

### Explanation

Combines *v_ākṣa* and *v_āyana* algebraically at each eclipse contact instant to locate the exact points on the lunar limb where contact and release occur relative to the local horizon.

## 4.19

### Meaning

At the beginning and end of an eclipse, the eclipsed Moon appears smoky (*dhūmra*); in a partial eclipse it is dark/black (*kṛṣṇa*); when more than half eclipsed, dark coppery (*kṛṣṇa-tāmra*); and in a total eclipse, tawny-red (*kapilavarṇa*).

### Explanation

Records accurate empirical descriptions of the Moon's appearance during partial and total lunar eclipses—caused by atmospheric refraction and scattering of red sunlight into Earth's umbral cone.

## 4.20

### Meaning

Thus has been composed the fourth chapter on lunar eclipses (*Candragrahaṇādhyāya*), in twenty *āryā* verses, treating angular diameters, totality, half-duration, *valana*, desired obscuration, equal-arcminute syzygy, and the rest.

### Explanation

The colophon verse summarizes Chapter 4's twenty verses.

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
