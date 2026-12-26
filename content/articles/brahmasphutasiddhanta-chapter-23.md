---
title: "Brahmasphutasiddhanta — Chapter 23"
excerpt: >-
  An English translation and mathematical explanation of all twelve verses of
  Chapter 23 (Mānādhyāya) of Brahmagupta's Brahmasphutasiddhanta, classifying
  the four astronomical time-measures (solar, lunar, sidereal, and civil), the
  nine cosmic time scales, the six solar seasons, and the similar-triangle
  derivation of Earth's shadow diameter at the Moon's distance.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 23
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "96aa949a40dc4c3b05adf46ad2cdc8d8af8b91b855944573a94046366fc9c419"
---

In Chapter 23 (*Mānādhyāya*, "Chapter on Time-Measures and Dimensions"), Brahmagupta summarizes the four principal calendrical systems (*mānas*) of Indian astronomy—solar (*saura*), lunar (*cāndra*), sidereal (*ārkṣa*), and civil (*sāvana*)—and specifies the religious, civic, and astronomical applications governed by each. He also lists the traditional nine time-scales (human, divine, ancestral, and Brahmā's days and nights, plus the Jovian measure) and defines the six seasons (*ṛtus*) across two-sign solar arcs starting from Capricorn.

In the second half of the chapter (23.8–23.11), Brahmagupta presents the exact geometric derivation of the diameter of Earth's umbral shadow cone (*bhūcchāyā* / *tamovyāsa*) at the Moon's orbital distance using similar triangles formed by the Sun, Earth, and shadow apex, and reduces it to the daily-motion approximation used in eclipse calculation. Each **Meaning** translates the Sanskrit directly, and each **Explanation** outlines the calendrical and geometric details. [1]

## 23.1

### Meaning

By the solar (*saura*) measure are reckoned years and months; by the lunar (*cāndra*), *tithis*; by the civil (*sāvana*), days; the mean lords of the day, month, and year come [from the civil count], not from those [solar/lunar] day-measures or the diameters of the Sun and Moon.

### Explanation

Distinguishes the roles of the primary time-reckonings and clarifies that weekday lords of days, months, and years follow the *sāvana* (civil) day count rather than solar or lunar months.

## 23.2

### Meaning

The measures are solar (*saura*), lunar (*cāndra*), sidereal (*ārkṣa*), and civil (*sāvana*); planets are computed by them, and worldly affairs are conducted separately through these four measures.

### Explanation

Names the four fundamental astronomical time-standards (*caturmāna*) used simultaneously in Indian calendars (*pañcāṅga*) and planetary treatises.

## 23.3

### Meaning

*Yugas*, years, equinoxes (*viṣuvat*), solstices (*ayana*), seasons (*ṛtu*), and the lengthening and shortening of day and night are known from the solar (*saura*) measure; *tithis*, *karaṇas*, intercalary months (*adhikamāsa*), omitted lunar days (*onarātra*), and syzygy observances (*parvakriyā*) from the lunar (*cāndra*) measure.

### Explanation

Assigns seasonal and annual phenomena to the solar zodiacal calendar, and lunar-phase and intercalation phenomena to the synodic lunar calendar.

## 23.4

### Meaning

Sacrificial *savana* intervals (*yajñasavanapramāṇa*), planetary motions (*grahagati*), fasts (*upavāsa*), ritual impurity periods (*sūtaka*), medical treatments (*cikitsā*), and expiatory rites (*prāyaścitta*) are known from the civil (*sāvana*) measure.

### Explanation

Enumerates the civil, ritual, medical, and astronomical-velocity applications governed by sunrise-to-sunrise civil days (*sāvana*).

## 23.5

### Meaning

Because the planets' own *sāvana* days (interval between consecutive risings of a planet) are derived from sidereal *sāvana* days (*nakṣatrasāvanadina*), the sidereal (*ārkṣa*) measure is difficult to grasp for those of dull intellect.

### Explanation

Notes that a planet's diurnal rising interval equals `R_stars − R_planet` (as shown in 13.36), making the sidereal (*ārkṣa*) frame more subtle than solar, lunar, or civil counting.

## 23.6

### Meaning

The eight measures of formless time (*amūrtakāla*)—human (*mānuṣya*), divine (*divya*), ancestral (*pitrya*), and Brahmā's (*brāhma*, each as day and night)—are taught for knowledge; the ninth is another, the Jovian (*bārhaspatya*) measure.

### Explanation

Lists the classic *nava-māna* (nine time-measures): the day and night of humans, ancestors (*pitṛs* = 1 lunar month), gods (*devas* = 1 solar year), and Brahmā (1 *kalpa* day + 1 *kalpa* night), plus the 60-year/12-year Jovian cycle (*bārhaspatya*).

## 23.7

### Meaning

Two signs each starting from Capricorn (*makarāt*) are to be divided as the six seasons (*ṛtavaḥ*) according to the Sun's motion: *Śiśira* (late winter), *Vasanta* (spring), *Grīṣma* (summer), *Varṣā* (rainy season), *Śarad* (autumn), and *Hemanta* (early winter).

### Explanation

Assigns the six traditional two-month Indian seasons to the tropical/zodiacal signs beginning at winter solstice (Capricorn):
- *Śiśira*: Capricorn–Aquarius
- *Vasanta*: Pisces–Aries
- *Grīṣma*: Taurus–Gemini
- *Varṣā*: Cancer–Leo
- *Śarad*: Virgo–Libra
- *Hemanta*: Scorpio–Sagittarius.

## 23.8

### Meaning

The Sun's distance (*ravikarṇa*) multiplied by the Earth's diameter (*bhūvyāsa*) and divided by the difference between the Sun's and Earth's diameters (`D_Sun − D_Earth`) is the length of Earth's shadow from Earth's center; from this subtract the Moon's distance (*candrakarṇa*).

### Explanation

Applies similar right triangles to the Sun (diameter `D_Sun`, distance `r_Sun`) and Earth (diameter `D_Earth`):
1. Total length of Earth's umbral cone from Earth's center: `L_shadow = (D_Earth · r_Sun) / (D_Sun − D_Earth)`.
2. Remaining length of the shadow cone beyond the Moon's orbit: `L_rem = L_shadow − r_Moon`.

## 23.9

### Meaning

Multiply the remainder (`L_rem`) by the Earth's diameter and divide by the shadow's total length (`L_shadow`): this gives the linear diameter of Earth's shadow (*tamovyāsa*) at the Moon's orbit; dividing by the Moon's distance and multiplying by the radius (*trijyā*) gives its angular measure in arcminutes.

### Explanation

By similar triangles on the umbral cone:
`D_shadow_linear = D_Earth · (L_shadow − r_Moon) / L_shadow`,
and its angular diameter in arcminutes is `D_shadow_ang = (R · D_shadow_linear) / r_Moon` (with `R` in arcminutes or scaled to radians).

## 23.10

### Meaning

The radius (*trijyā*) divided by the Sun's distance (*ravikarṇa*) and multiplied by the difference between the Sun's and Earth's diameters is subtracted from the product of the radius and the Earth's diameter divided by the Moon's distance (*śaśikarṇa*): this gives the angular diameter of Earth's shadow (*tamovyāsa*).

### Explanation

Algebraically eliminates `L_shadow` from 23.8–23.9:
`D_shadow_ang = (R · D_Earth) / r_Moon − R · (D_Sun − D_Earth) / r_Sun`,
showing directly that the angular radius of Earth's shadow equals `(lunar horizontal parallax) − (solar angular radius − solar horizontal parallax)`.

## 23.11

### Meaning

From the product of the Earth's diameter and the Moon's daily motion, subtract the product of the Sun–Earth diameter difference and the Sun's daily motion, and divide by the Moon's mean daily motion multiplied by fifteen (`tithiguṇayā`): this gives the diameter of Earth's shadow.

### Explanation

Replaces `1 / r_Moon` and `1 / r_Sun` with quantities proportional to instantaneous orbital velocities (`v_Moon` and `v_Sun`), yielding the linear-velocity shadow formula used in eclipse calculations (compare Chapter 4, verse 4.6).

## 23.12

### Meaning

He who knows the origin of intercalary months (*adhikamāsa*) and omitted lunar days (*avamarātra*) truly knows the time-measures (*mānāni*). Thus ends this twenty-third chapter, *Mānādhyāya*, in twelve *āryā* verses.

### Explanation

The colophon concludes Chapter 23 in twelve *āryā* verses.

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
