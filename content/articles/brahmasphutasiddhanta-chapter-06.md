---
title: "Brahmasphutasiddhanta Chapter 6: Heliacal Rising and Setting (Udayāstādhikāraḥ)"
excerpt: "Verse-by-verse meaning and mathematical explanation of Brahmagupta's rules for planetary visibility, heliacal rising and setting (udaya and asta), time-degrees (kālāṃśa), and daily lunar rising and setting."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 6
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: a8f3713cb10b1e449839077283ff0fcd92e15e3a29d70f9d706aa4fce873b2b9
---

In the sixth chapter of the *Brāhmasphuṭasiddhānta* (628 CE), titled *Udayāstādhikāraḥ* ("Chapter on Heliacal Rising and Setting"), Brahmagupta explains how to determine when the Moon and the five star-planets (Mercury, Venus, Mars, Jupiter, and Saturn) become visible or invisible near the Sun. Because a planet's visibility depends on the Sun's depression below the horizon at the moment the planet rises or sets, Brahmagupta transforms the planet's ecliptic longitude into its true rising and setting points (*dṛkkarma*: *āyana* and *ākṣa* corrections for latitude and declination), converts the arc between the planet and the Sun into time-degrees (*kālāṃśa*), and compares it with each planet's visibility threshold.

## 6.1

### Meaning
Because [planets] become visible and invisible in the east by the intervals between the planet and the Sun, and in the west by the intervals between the Sun and the planet, [measured] in their own [time-]degrees (*svāṃśa*s), therefore I shall declare their computation in [the chapter on] rising and setting.

### Explanation
Brahmagupta states the physical and computational principle of heliacal rising (*udaya*) and setting (*asta*): a planet is visible in the east before sunrise when it rises sufficiently ahead of the Sun, and visible in the west after sunset when it sets sufficiently after the Sun. Visibility is governed by the arc of time (*kālāṃśa*, or *svāṃśa*) separating the planet and the Sun along the equator, not merely by ecliptic longitude difference.

## 6.2

### Meaning
In the east, [a planet] of slower motion [than the Sun] is visible when less [in longitude than the Sun], and invisible otherwise [i.e. when greater]; [a planet] of faster motion is visible when greater [than the Sun] and invisible [when less]; in the west, [a planet] of slower motion [is visible when greater and invisible when less].

### Explanation
This verse gives the qualitative conditions for morning (east) and evening (west) visibility based on relative angular speed. A planet slower than the Sun (Mars, Jupiter, Saturn, or a retrograde inner planet) approaches the Sun from ahead: it sets in the west while still ahead of the Sun, passes conjunction, and rises in the east before the Sun when its longitude is less than the Sun's. Conversely, a planet faster than the Sun (the Moon, or Mercury/Venus in direct motion) overtakes the Sun from behind: it rises in the east only when retrograde/slower while less than the Sun, and when faster it is visible in the west when its longitude exceeds the Sun's.

## 6.3

### Meaning
The product of the [planet's] latitude (*vikṣepa*) and the declination of the [planet] increased by three signs, divided by half the diameter (*trijyā*), gives minutes [of arc]; they are to be subtracted [from the planet] when the two have the same direction, and added when they have opposite directions.

### Explanation
This is the *āyana-dṛkkarma* (equatorial-declination visibility correction). Because a planet has celestial latitude $\beta$ (*vikṣepa*), the point on the ecliptic that shares the same hour-circle (declination circle) as the planet differs from the planet's ecliptic longitude $\lambda$. Using the declination $\delta(\lambda + 90^\circ)$ of the point three signs ahead of the planet, Brahmagupta approximates this longitudinal shift as $\frac{\beta \cdot \delta(\lambda + 90^\circ)}{R}$ minutes of arc, subtracted from $\lambda$ when $\beta$ and $\delta(\lambda + 90^\circ)$ have the same direction and added when opposite.

## 6.4

### Meaning
From the latitude multiplied by the equinoctial shadow (*viṣuvacchāyā*) and divided by 12, when northern, the result is negative [for the rising point] and positive [for the setting point]; when southern, positive [for the rising point] and negative [for the setting point] in the rising and setting *lagna*s.

### Explanation
This is the *ākṣa-dṛkkarma* (terrestrial-latitude visibility correction). Because the horizon is tilted relative to the equator by the observer's latitude $\phi$ (where $\tan\phi = \frac{\text{viṣuvacchāyā}}{12}$), a planet with latitude $\beta$ rises or sets at a different time than the ecliptic point of the same hour-circle. The longitudinal shift is $\frac{\beta \cdot \text{viṣuvacchāyā}}{12}$. When $\beta$ is northern, the planet rises earlier (so the rising *lagna*, *udayalagna*, is diminished) and sets later (so the setting *lagna*, *astamayalagna*, is increased); when $\beta$ is southern, the signs reverse.

## 6.5

### Meaning
In the east, when the first [the planet's *udayalagna*] is less [than the Sun's longitude], and in the west, when the other [the planet's *astamayalagna*] increased by six signs is greater than the *lagna* [i.e. the Sun], there is rising or setting; having made [the lesser] equal to [the greater] by the [oblique] risings, the *ghaṭikā*s [are obtained].

### Explanation
To test visibility and find the time-interval between the planet and the Sun: in the east (morning), the planet's *udayalagna* must be less than the Sun's longitude (both treated on the eastern horizon); in the west (evening), the planet's *astamayalagna* plus $180^\circ$ (which is the point on the eastern horizon when the planet sets on the western horizon) must exceed the Sun's longitude plus $180^\circ$ (or equivalently the Sun's *lagna* on the western horizon). Converting the arc between them into time using the local oblique ascensions (*svadeśīya-udaya*) by the standard *lagna*-to-time rule gives the interval in *ghaṭikā*s.

## 6.6

### Meaning
The Moon [becomes visible/invisible] at twelve [time-degrees]; Venus, Jupiter, Mercury, Saturn, and Mars at nine increased successively by two, with the interval *ghaṭikā*s multiplied by six as the *kālāṃśa*s.

### Explanation
Since 60 *ghaṭikā*s equal $360^\circ$, multiplying the time-interval in *ghaṭikā*s by 6 converts it into *kālāṃśa*s (time-degrees, $1 \text{ ghaṭikā} = 6^\circ$). Brahmagupta lists the standard visibility thresholds (*kālāṃśa*s) for each body: Moon $12^\circ$, Venus $9^\circ$, Jupiter $11^\circ$, Mercury $13^\circ$, Saturn $15^\circ$, and Mars $17^\circ$.

## 6.7

### Meaning
From the visible and invisible [time-degrees]—like planetary conjunction—by the days obtained from the difference or sum of the daily motions of the planet and the Sun, [and] from the minutes of deficit or excess, [recomputed] repeatedly with instantaneous [longitudes] as before.

### Explanation
To find the exact date of heliacal rising or setting, Brahmagupta compares the computed *kālāṃśa* with the planet's threshold from Verse 6.6. The difference in minutes of arc is divided by the relative daily motion of the planet and the Sun (the difference of motions when both move in the same direction, or the sum when the planet is retrograde) to yield the elapsed or remaining days. Just as in planetary conjunctions (*yutivat*), the longitudes and *kālāṃśa* are recomputed at that epoch repeatedly (*asakṛt*) until convergence.

## 6.8

### Meaning
Day by day, the risings and settings [are computed] repeatedly from the instantaneous planets and *lagna*s; for the Moon, [those] occurring at sunset and sunrise [are computed] up to the end of the full moon (*pūrṇimāsyanta*).

### Explanation
Brahmagupta generalizes the *lagna*-interval method to find the daily rising and setting times of any planet by iterating the instantaneous longitudes and *lagna*s. For the Moon specifically, during the bright half of the lunar month up to full moon, one computes how many *ghaṭikā*s before or after sunset or sunrise the Moon rises or sets.

## 6.9

### Meaning
The rising and setting of the Moon are to be computed with *kālāṃśa*s equal to twelve (*arka-saṃmita*); [when there is] a deficit or excess [relative to them], in that interval is the time of conjunction [i.e., heliacal rising/setting].

### Explanation
Using $12^\circ$ (*arka*, the twelve Ādityas / signs) as the Moon's *kālāṃśa*, the exact epoch of the Moon's first visibility after new moon or last visibility before new moon is found by the same iterative day-calculation rule given in Verse 6.7.

## 6.10

### Meaning
In the rule of rising and setting, Mercury is increased or diminished by the [equation of centre] obtained from Mercury's *śīghra* [treated] like the Sun; Jupiter, on account of its brilliance, is diminished by a degree with its corresponding minutes.

### Explanation
Brahmagupta adds two empirical refinements for Mercury and Jupiter. For Mercury, because its *kālāṃśa* varies significantly with its anomaly, its *śīghra* apex is treated as the mean Sun to compute a *manda* equation, which is applied to Mercury before the visibility test. For Jupiter, because of its brightness (*taikṣṇya*), $1^\circ$ (with its proportional minutes, i.e., reducing its effective *kālāṃśa* from $11^\circ$ to $10^\circ$ or adjusting its longitude accordingly) is subtracted in the rising-and-setting computation.

## 6.11

### Meaning
On account of the smallness of its disc, the setting in the west [and] rising [in the east] of Venus [occur] at ten [time-degrees]; on account of the greatness of its disc, the setting in the west and rising in the east [occur] at eight [time-degrees].

### Explanation
Venus exhibits the greatest variation in apparent angular diameter between superior conjunction (farther from Earth, smaller disc, direct motion) and inferior conjunction (closer to Earth, larger disc, retrograde motion). Accordingly, Brahmagupta refines Venus's standard $9^\circ$ threshold of Verse 6.6: near superior conjunction (small disc), visibility occurs at $10^\circ$, whereas near inferior conjunction (large disc), Venus is visible closer to the Sun at $8^\circ$.

## 6.12

### Meaning
Āryabhaṭa stated something else for visibility and invisibility using ecliptic degrees (*kṣetrāṃśa*s)—that is false, because of disagreement with observation and calculation (*dṛggaṇita-visaṃvāda*); agreement between observation and calculation is [achieved] by one's own *kālāṃśa*s.

### Explanation
Brahmagupta explicitly criticizes Āryabhaṭa's rule (*Āryabhaṭīya*, *Golapāda* 4), which used fixed ecliptic-longitude intervals (*kṣetrāṃśa*s: $12^\circ$ for the Moon, $9^\circ$ for Venus, etc.) rather than equatorial time-degrees (*kālāṃśa*s). Because the ecliptic is inclined to the horizon, equal ecliptic arcs correspond to very different solar depressions at different seasons and latitudes; thus Brahmagupta insists that only *kālāṃśa*s produce *dṛggaṇitaikya*.

## 6.13

### Meaning
On the true *lagna*, degrees of visibility, rising and setting of planets, *nāḍikā*s, and the rest, this sixth chapter on rising and setting consists of twelve *Āryā* verses.

### Explanation
This concluding summary verse lists the topics of Chapter 6 and counts twelve *Āryā* verses preceding this summary verse (thirteen verses in total).

## Sources
- Brahmagupta, *Brāhmasphuṭasiddhānta* (628 CE), Chapter 6 (*Udayāstādhikāraḥ*), edited with the Sanskrit commentary *Vāsanā* / *Tilaka* by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), pp. 93–99 ([Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)).
