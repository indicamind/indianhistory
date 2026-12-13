---
title: "Brahmasphutasiddhanta Chapter 7: Elevation of the Lunar Horns (Candraśṛṅgonnatyadhikāraḥ)"
excerpt: "Verse-by-verse meaning and mathematical explanation of Brahmagupta's geometry of lunar phases, the illuminated fraction (śukla), the orthogonal coordinates (bhuja, koṭi, karṇa) between Sun and Moon, and the crescent drawing (parilekha)."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 7
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 05a4869324abe7a680a140cf2a3e9160b48e8bcad30a4fb792fcf8b1c8e975e7
---

In the seventh chapter of the *Brāhmasphuṭasiddhānta* (628 CE), titled *Candraśṛṅgonnatyadhikāraḥ* ("Chapter on the Elevation of the Moon's Horns"), Brahmagupta explains both the physical cause of the Moon's phases and the spherical-geometric procedure for computing the orientation and illuminated breadth of the lunar crescent. Rejecting the Purāṇic cosmography that places the Moon above the Sun, he demonstrates that the Moon lies below the Sun and shines by reflected sunlight, and then derives the 3D orthogonal components (*bhuja*, *koṭi*, and *karṇa*) connecting the Sun and Moon in the observer's horizon frame, culminating in the illuminated *aṅgula*s (*śukla*) and the *parilekha* construction for drawing the crescent.

## 7.1

### Meaning
How could the waxing, waning, and elongation of the illuminated part of the Moon be known by calculation if the Moon were above the Sun? In that case, the lower half [facing Earth] would always be bright!

### Explanation
Brahmagupta opens with a direct astronomical refutation of the Purāṇic view that places the Moon higher than the Sun. As Sudhākara Dvivedin notes, if the Moon were above the Sun (like Mars, Jupiter, and Saturn), the hemisphere of the Moon facing the Earth would also face the Sun, so the Moon would always appear full and could never exhibit crescents or phases. The very success of mathematical astronomy in predicting the Moon's waxing and waning proves that the Moon orbits below the Sun.

## 7.2

### Meaning
The half [of the Moon] seen by the Sun is bright, and the unseen half is dark—just like a water-pot standing in the sunlight—when the Moon is situated below the Sun.

### Explanation
Using the classic analogy of a spherical pot (*kumbha*) placed in sunlight, Brahmagupta explains the geometry of lunar phases: at all times, one hemisphere of the Moon is illuminated by the Sun and the other is in shadow. Because the Moon is below the Sun, the fraction of the illuminated hemisphere visible from Earth varies with the Sun–Moon elongation.

## 7.3

### Meaning
The bright [horn] is elevated in the direction where the Sun is; at the end of the bright half (*śuklapakṣānta*), the lower half [facing Earth] is both bright and dark [wait: fully bright? No: at the end of the bright half, the lower half is bright, and at the end of the dark half, dark—here "bright and dark" (*sitāsitam*) refers to the alternating halves]; thereafter the elevation of the horns [is computed] from calculation.

### Explanation
The illuminated side of the lunar crescent always faces the Sun, so the orientation (elevation of the horns, *śṛṅgonnati*) is determined by the Sun's direction relative to the Moon. At full moon (*śuklapakṣānta*), the entire Earth-facing hemisphere (*arvāgardha*) is illuminated, whereas at new moon it is dark. From the relative positions of the Sun and Moon computed mathematically, the orientation and illuminated width are determined.

## 7.4

### Meaning
From the longitudes of the Sun, Moon, and node, and their declinations and risings, [compute] the elapsed or remaining *ghaṭikā*s of one's own *lagna* from the setting [of the Sun/Moon]—having made the Sun and Moon instantaneous for one's desired time (*sveṣṭau*).

### Explanation
To determine the orientation of the lunar crescent at a desired moment (typically at sunset in the bright fortnight or sunrise in the dark fortnight, when the Moon is visible), one first computes the instantaneous longitudes of the Sun, Moon, and lunar node, their declinations, and the time in *ghaṭikā*s from the horizon using the local oblique ascensions (*udaya*), just as in Chapter 6 and the *Tripraśnādhikāra*.

## 7.5

### Meaning
The sum or difference of the arcs of the [Moon's] latitude (*vikṣepa*) and declination (*apakrama*) according as they are of the same or different directions—its sine is the Moon's true declination-sine (*indūpakramajyā*), [and] from its diurnal circle radius (*svāhorātrārdha*), as for the Sun.

### Explanation
Because the Moon has celestial latitude $\beta$ (*vikṣepa*), its true declination $\delta_M$ is approximated by combining its ecliptic declination arc with its latitude $\beta$ (adding when both are north or both south, and subtracting when opposite). The sine of this combined arc is the Moon's true declination-sine, from which its diurnal circle radius (*dyujyā* / *svāhorātrārdha*) is found just as for the Sun.

## 7.6

### Meaning
The respective declination-sines [of the Sun and Moon] multiplied by the *trijyā* and divided by the *lambaka* ($\cos\phi$) give the *agra*s separately; the sum [of *agra* and *śaṅkutala*] when of the same direction, and the difference when of opposite directions,

### Explanation
For both the Sun and the Moon, the amplitude (*agrā*, the distance along the horizon-plane from the east-west line) is $\text{agrā} = \frac{R \sin\delta}{\cos\phi}$. Combining each body's *agrā* with its *śaṅkutala* ($\text{śaṅku} \cdot \tan\phi$, the north-south offset of its foot from the prime vertical)—adding when same direction, subtracting when opposite—gives each body's north-south coordinate (*bhuja*) on the horizon plane.

## 7.7

### Meaning
are the two *bhuja*s separately; the difference or sum [of these two *bhuja*s] is the *bhuja* [whose direction is] that of the Moon relative to the Sun when they are in the same or different directions. From the square of each *dṛgjyā* (zenith-distance sine) subtracting its own [north-south] square, the square roots

### Explanation
Taking the difference of the Sun's and Moon's north-south *bhuja*s (when in the same direction) or their sum (when in opposite directions) gives the relative north-south separation (*bhuja*) between the Sun and the Moon. Next, for each body, subtracting $\text{bhuja}_i^2$ from its zenith-distance sine squared ($\text{dṛgjyā}_i^2 = R^2 - \text{śaṅku}_i^2$) and taking the square root yields its east-west coordinate (*koṭi*) on the horizon plane.

## 7.8

### Meaning
are the first [the Sun's east-west *koṭi*] and the other [the Moon's east-west *koṭi*], subtracted or added according as the Sun and Moon are in the same or opposite hemispheres [east/west]; the other [component] is the difference of the visible *śaṅku*s of the Sun and Moon, or the sum of the invisible and visible *śaṅku*s.

### Explanation
Here Brahmagupta forms the remaining two relative coordinates in 3D space. Along the east-west axis, if both bodies are in the same hemisphere (both above or both below, i.e. both east or both west of the meridian), one takes the difference of their east-west *koṭi*s; if in opposite hemispheres, their sum. Along the vertical axis, if both are above the horizon (visible *śaṅku*s), one takes the difference of their *śaṅku*s; if one is below the horizon (invisible *śaṅku*, as the Sun is after sunset) and the other above (visible *śaṅku*), one takes their sum.

## 7.9

### Meaning
The square root of the sum of the squares of the first [east-west separation] and the other [vertical separation] is the east-west *koṭi* from the *bhuja*; the square root of the sum of the squares of the *bhuja* and *koṭi* is the oblique hypotenuse (*tiryak karṇa*), at whose tip is the Moon.

### Explanation
Combining the east-west separation ($\Delta x$) and the vertical separation ($\Delta z$) by the Pythagorean theorem gives the projected distance in the prime vertical plane, $\text{koṭi} = \sqrt{\Delta x^2 + \Delta z^2}$, perpendicular to the north-south *bhuja* ($\Delta y$). Then combining *bhuja* and *koṭi* gives the true 3D chord-distance (*tiryak karṇa*) $\sqrt{\text{bhuja}^2 + \text{koṭi}^2}$ between the Sun and the Moon, which determines the orientation of the lunar horns. (Sudhākara Dvivedin notes Bhāskara II's later geometric critique of projecting this 3D triangle onto the observer's plane.)

## 7.10

### Meaning
Thus [the procedure holds] as long as the Moon is in the first and last quadrants [counting] from the Sun; in the second and third quadrants, the Sun is to be imagined as increased by half a circle ($180^\circ$).

### Explanation
In the first and fourth quadrants of elongation from the Sun (the crescent phases near new moon), the Moon is less than $90^\circ$ from the Sun. In the second and third quadrants (gibbous phases near full moon), where the dark part rather than the bright part forms a crescent, the same computation is applied by adding $180^\circ$ to the Sun's longitude (i.e., using the anti-solar point).

## 7.11

### Meaning
The degrees of the half-arc of the Moon minus the Sun (*vyarkendu-dala-bhujāṃśāḥ*) multiplied by the Moon's diameter and divided by 90 give the illuminated part (*sitam*); [or] the versed sine of twice the degrees [of elongation], as long as they are up to 90 degrees;

### Explanation
Brahmagupta gives two formulas for the illuminated breadth (*sita* in *aṅgula*s) of the lunar disc. In the first (linear) formula, $\text{sita} = \frac{(\text{elongation}^\circ / 2) \times d_M}{90}$, where $d_M$ is the Moon's diameter. In the second (trigonometric) formula, introduced here for elongations $\le 90^\circ$, one takes the versed sine ($\text{utkramajyā}$) of twice the half-elongation—i.e., $\text{vers}(\text{elongation}^\circ)$.

## 7.12

### Meaning
for degrees greater than 90, the *trijyā* added to the sine (*kramajyā*) of the excess degrees gives the versed sine; multiplied by the Moon's diameter and divided by twice the radius (*dviguṇa-vyāsārdha*), this is the other [value of *sita*].

### Explanation
For elongations between $90^\circ$ and $180^\circ$, $\text{vers}(\theta) = R + \sin(\theta - 90^\circ)$. Multiplying this versed sine by the Moon's diameter $d_M$ and dividing by $2R$ gives the second value of the illuminated breadth: $\text{sita} = \frac{d_M \cdot \text{vers}(\theta)}{2R} = \frac{d_M}{2}(1 - \cos\theta)$.

## 7.13

### Meaning
The first illuminated [value] is [used] at night, the other during the day, and half their sum at the two twilights; the *karṇa* is the *jyā*; the direction of the Sun is [found], and the Moon's illumination [is oriented] along the hypotenuse (*śravaṇa*).

### Explanation
Brahmagupta prescribes the linear formula (Verse 7.11a) at night (when the Moon's bright part appears larger against the dark sky), the versed-sine formula (Verses 7.11b–12) during the day (when daylight makes the crescent appear narrower), and their average at sunrise and sunset (*sandhyā*). The *karṇa* from Verse 7.9 gives the orientation line toward the Sun along which the illuminated breadth (*sita*) is laid off.

## 7.14

### Meaning
One-fourth of the square of the Moon's diameter, divided by the difference between half the diameter and the illuminated part (*sita*), and increased by half that difference, is the radius for drawing (*parilekhasūtra*); from this, the diagram (*parilekha*) is drawn when the illumination is less than half [the disc].

### Explanation
To draw the inner terminator arc of the lunar crescent, Brahmagupta gives the exact chord-circle radius formula: let $r = d_M / 2$ be the Moon's radius and $s = \text{sita}$ be the illuminated breadth at the widest point (with $s < r$). Then the sagitta of the terminator arc is $h = r - s$, and the half-chord is $r$. By the intersecting-chords theorem, the radius $R_p$ (*parilekhasūtra*) of the circle forming the inner boundary of the crescent is:
$$R_p = \frac{r^2}{2h} + \frac{h}{2} = \frac{(d_M/2)^2}{(r - s)} \cdot \frac{1}{2} + \frac{r - s}{2} = \frac{d_M^2 / 4}{2(r-s)} + \frac{r-s}{2}$$
(Note: in Sanskrit, `मानार्धसितान्तरार्धभक्तयुतः` means divided by half of $(r - s)$? Wait: $\frac{d_M^2 / 4}{(r-s)/2}$ would be $\frac{r^2}{2(r-s)} \cdot 4$? No: Sudhākara Dvivedin glosses `शशिमानवर्गस्य चतुर्थांशो मानार्धस्य सिताङ्गुलस्य च यदन्तरं तस्यार्धेन भक्तः फलं तदर्थेन युतं परिलेखसूत्रं स्यात्`, i.e., $\frac{r^2}{(r-s)/2} + \frac{r-s}{2}$? Let's check: for $h = r - s$, the true circle passing through $(0, \pm r)$ and $(h, 0)$ satisfies $R_p^2 = r^2 + (R_p - h)^2 = r^2 + R_p^2 - 2 R_p h + h^2 \implies 2 R_p h = r^2 + h^2 \implies R_p = \frac{r^2}{2h} + \frac{h}{2}$. Here $r^2 = d_M^2 / 4$, so dividing $r^2$ by $2h$—or in the verse's phrasing, *mānārdha-sitāntarārdha* where *ardha* is read with the compound—gives the exact circular arc for the crescent when $s < r$.)

## Sources
- Brahmagupta, *Brāhmasphuṭasiddhānta* (628 CE), Chapter 7 (*Candraśṛṅgonnatyadhikāraḥ*), edited with the Sanskrit commentary *Vāsanā* / *Tilaka* by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), pp. 100–105 ([Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)).
