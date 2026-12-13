---
title: "Brahmasphutasiddhanta Chapter 8: The Moon's Shadow (Candracchāyādhikāraḥ)"
excerpt: "Verse-by-verse meaning and mathematical explanation of Brahmagupta's rules for computing the gnomon shadow cast by the Moon, lunar visibility windows, apparent altitude-sine (śaṅku) corrected for disc radius and parallax, and meridian shadows of planets and stars."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 8
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 23ad399f0a88b7c55963a2725229b2389b1dfbf4d28462a8eede466bc87ada6f
---

In the eighth chapter of the *Brāhmasphuṭasiddhānta* (628 CE), titled *Candracchāyādhikāraḥ* ("Chapter on the Moon's Shadow"), Brahmagupta extends the gnomon-shadow calculations of Chapter 3 (*Tripraśnādhikāra*) from the Sun to the Moon, the planets, and the fixed stars. Because the Moon has significant celestial latitude and parallax, and because its shadow is practically observable at night or during eclipses, Brahmagupta explains how to determine whether the Moon is above the horizon, how to find its elapsed or remaining time above the horizon, how to correct its altitude-sine (*śaṅku*) for disc semi-diameter and parallax, and how to compute the meridian shadow of the Moon, planets, and stars.

## 8.1

### Meaning
Because the shadow of the Moon [occurs] daily from the interval between the Moon and the *lagna* in the east and between the setting *lagna* and the Moon in the west, therefore I shall declare its computation.

### Explanation
Brahmagupta introduces the subject of the chapter: computing the gnomon shadow cast by the Moon on any given day or night. Just as the solar shadow depends on the Sun's hour-angle from the eastern or western horizon, the lunar shadow depends on the Moon's position relative to the eastern (*udayalagna*) and western (*astamayalagna*) horizons.

## 8.2

### Meaning
Having computed the rising and setting *lagna*s (*udayāstalagna*) and one's own *caraprāṇa*s (ascensional difference) of the Moon by means of the Sun, *lagna*, and lunar node at the time of eclipse-immersion (*pragrahaṇa*) or at any desired time (*iṣṭakāla*),

### Explanation
To find the Moon's shadow either at a specific desired instant (*iṣṭakāla*) or at the first contact of a lunar eclipse (*pragrahaṇakāla*), one first computes the true longitudes of the Sun, *lagna*, and lunar node at that moment, and determines the Moon's rising and setting *lagna*s (corrected for lunar latitude as in Chapter 6) along with its *caraprāṇa*s.

## 8.3

### Meaning
if the *lagna* is greater than the rising *lagna* (*udayalagna*) and less than the setting *lagna* (*astamayalagna*) increased by six signs, then the Moon is visible; when there is visibility, there is a shadow.

### Explanation
This verse gives the horizon test for whether the Moon is above the horizon. The *lagna* is the ecliptic point currently on the eastern horizon. The Moon is above the horizon if and only if the *lagna* lies between the Moon's *udayalagna* (eastern horizon point when the Moon rises) and its *astamayalagna* $+ 180^\circ$ (eastern horizon point when the Moon sets). Only when the Moon is above the horizon can it cast a gnomon shadow.

## 8.4

### Meaning
Having made the rising *lagna* equal to the *lagna* and the setting *lagna* increased by six signs equal to the *lagna*, the elapsed and remaining *ghaṭikā*s [are found] by one's own [oblique] risings in the east and west.

### Explanation
Converting the ecliptic arc from the Moon's *udayalagna* to the current *lagna* into time using the local oblique ascensions (*svadeśīya-udaya*) gives the *ghaṭikā*s elapsed since moonrise (*gata-ghaṭikā*). Similarly, converting the arc from the current *lagna* to the Moon's *astamayalagna* $+ 180^\circ$ gives the *ghaṭikā*s remaining until moonset (*śeṣa-ghaṭikā*).

## 8.5

### Meaning
When the elapsed or remaining *ghaṭikā*s equal half its own day (*svadinārdha*), the Moon is at the meridian (*astyardha*); from the elapsed or remaining *nāḍikā*s, or from the hour-angle (*nata*), the *śaṅku* [is computed] as for the Sun.

### Explanation
The sum of the elapsed and remaining *ghaṭikā*s equals the Moon's diurnal duration above the horizon (*candra-dinamāna*), and half of that is *svadinārdha*. When the elapsed (or remaining) *ghaṭikā*s equal *svadinārdha*, the Moon is on the meridian. At any time, using the *gata*/*śeṣa* *nāḍikā*s (or the meridian hour-angle *nata* = $|svadinārdha - gata|$), the Moon's altitude-sine (*śaṅku*) is computed by the exact same *Tripraśnādhikāra* formula used for the Sun in Chapter 3.

## 8.6

### Meaning
The sine of the *śaṅku*-arc increased by the minutes of the true semi-diameter (*sphuṭa-pramāṇārdha-liptikā*), diminished by one-fifteenth of the minutes of mean daily motion of the Sun or Moon, is the divisor (*cheda*).

### Explanation
To obtain the apparent *śaṅku* (altitude-sine) of the upper limb of the Sun or Moon—which determines the edge of the gnomon shadow—Brahmagupta applies two corrections to the centre's altitude arc ($\arcsin(\text{śaṅku})$): first, he adds the apparent angular radius (*sphuṭa-pramāṇārdha*) in minutes of arc; second, he takes the sine of that increased arc and subtracts the body's horizontal parallax in altitude, approximated as $\frac{1}{15}$ (*tithyaṃśa*) of its mean daily motion in minutes. This parallax- and radius-corrected *śaṅku* is the divisor (*cheda*) for the shadow formula.

## 8.7

### Meaning
The *dṛgjyā* (zenith-distance sine) multiplied by 12 and divided by that [divisor], whatever *aṅgula*s are obtained: that is the true shadow of the Moon at the time of an eclipse (*pragrahaṇe*); otherwise it is approximate (*āsannā*).

### Explanation
By similar triangles for a 12-*aṅgula* gnomon, the shadow length in *aṅgula*s is $\frac{12 \times \text{dṛgjyā}}{\text{cheda}}$, where $\text{dṛgjyā} = \sqrt{R^2 - \text{śaṅku}^2}$. Brahmagupta notes a subtle optical point: during a lunar eclipse (*pragrahaṇe*), when the Moon is fully or nearly immersed and its light comes from the upper limb, the formula gives the exact (*sphuṭa*) shadow; at other times, because the shadow is cast by the disc's centre or brightest region rather than strictly the upper limb, the result is close/approximate (*āsannā*).

## 8.8

### Meaning
With the degrees of true declination (*spaṣṭāpakrama*), the meridian shadow (*madhyacchāyā*) of the Moon is [computed] like that of the Sun; of Mars and the rest [of the planets] and of the stars (*ṛkṣa*s), [it is computed] like the Moon according to their own directions.

### Explanation
When the Moon is on the meridian, its meridian shadow (*madhyacchāyā*) is computed from its true declination ($\delta_M$) by the solar noon-shadow rule of Chapter 3. The same method applies to the five star-planets (Mars, Mercury, Jupiter, Venus, Saturn) and the fixed stars (*nakṣatra*s), using their respective true declinations and northern/southern directions.

## 8.9

### Meaning
Whatever has not been stated here [is to be found] in the *glavi* (the Moon-shadow supplement) at length, in [matters of] elapsed and remaining *nāḍikā*s and the rest; this eighth chapter on the Moon's shadow consists of nine *Āryā* verses.

### Explanation
Brahmagupta closes Chapter 8 by referring readers to the *glavi* (or *candracchāyottarādhikāra*, the supplementary/later section on the Moon's shadow, as Sudhākara Dvivedin notes) for additional details on elapsed/remaining *nāḍikā*s and related problems, and states that the chapter comprises nine *Āryā* verses.

## Sources
- Brahmagupta, *Brāhmasphuṭasiddhānta* (628 CE), Chapter 8 (*Candracchāyādhikāraḥ*), edited with the Sanskrit commentary *Vāsanā* / *Tilaka* by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), pp. 106–111 ([Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)).
