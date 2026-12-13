---
title: "Brahmasphutasiddhanta Chapter 5: Solar Eclipses (Sūryagrahaṇādhikāraḥ)"
excerpt: "Verse-by-verse meaning and mathematical explanation of Brahmagupta's rules for parallax in longitude (lambana), parallax in latitude (avanati), apparent latitude, and the phases of a solar eclipse."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 5
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 846001560a4c9a94c8435fdcbdff0df9aafcc2afa01366642d502ab585988e0f
---

In the fifth chapter of the *Brāhmasphuṭasiddhānta* (628 CE), titled *Sūryagrahaṇādhikāraḥ* ("Chapter on Solar Eclipses"), Brahmagupta sets out his computational method for solar eclipses. Unlike a lunar eclipse, where the Earth's shadow falls directly on the Moon regardless of the observer's location, a solar eclipse depends on the observer's position on the Earth's surface. Brahmagupta criticizes the older "five-sine" (*pañcajyā*) method used by Āryabhaṭa and others as failing to produce agreement between observation and calculation (*dṛggaṇitaikya*), and replaces it with a formulation based on the nonagesimal (*vitribhalagna*, the ecliptic point 90° behind the ascendant), its altitude-sine (*śaṅku*), and iterative corrections for parallax in longitude (*lambana*) and parallax in latitude (*avanati*).

## 5.1

### Meaning
Because agreement between observation and calculation (*dṛggaṇitaikya*) does not arise in a solar eclipse from the five-sine method (*pañcajyā*), I shall therefore declare the method by which that agreement is achieved at the end of the *tithi* (new moon).

### Explanation
Brahmagupta opens the chapter by stating his purpose and his critique of earlier *siddhānta* treatises (specifically Āryabhaṭa and the *Paulīśa* tradition). As Sudhākara Dvivedin notes in his commentary, the older method used five sines (*udayajyā*, *madhyajyā*, *śaṅkujyā*, *dṛggatijyā*, and *dṛkkṣepajyā*) to approximate parallax. Brahmagupta promises a streamlined and observationally accurate procedure evaluated initially at the true moment of conjunction (*tithyanta* / *darśānta*, the end of the thirtieth *tithi*).

## 5.2

### Meaning
When the Sun is equal to the *vitribhalagna* (the nonagesimal, three signs less than the ascendant), there is no parallax in longitude (*lambana*); it occurs when the Sun is greater or less than that. When the northern declination-sine of that [nonagesimal] equals the sine of the local latitude (*akṣajīvā*), there is no [parallax in latitude].

### Explanation
This verse states the geometric zero-conditions for the two components of solar parallax. The *vitribhalagna* is the point on the ecliptic 90° (three *rāśi*s) behind the rising point (*lagna*). At that point, the vertical circle through the zenith intersects the ecliptic at right angles, so the longitudinal component of parallax (*lambana*) vanishes; anywhere east or west of the *vitribhalagna*, *lambana* is nonzero. Similarly, when the nonagesimal's northern declination equals the observer's terrestrial latitude ($\phi$), the nonagesimal coincides with the zenith (in Brahmagupta's approximation where *dṛkkṣepa* is taken along the meridian), so the latitudinal parallax (*avanati*) vanishes.

## 5.3

### Meaning
Otherwise, there is parallax in latitude (*avanati*). When [both *lambana* and *avanati*] are possible, having made the [nonagesimal] equal to the ascendant by its own risings (*udaya*), the elapsed *ghaṭikā*s of that [ascendant] give its *śaṅku* (altitude-sine) by means of its own *caraprāṇa*s (ascensional difference).

### Explanation
Whenever the nonagesimal is not at the zenith, *avanati* occurs. To compute the altitude-sine (*śaṅku*) of the *vitribhalagna*, Brahmagupta treats the *vitribhalagna* as if it were an ascendant: using the local oblique ascension (*svadeśīya-rāśyudaya*) and the *caraprāṇa*s (ascensional difference in *prāṇa*s) corresponding to its declination, one determines the time elapsed since its rising and computes its *śaṅku* by the standard *Tripraśnādhikāra* (Chapter 3) rule.

## 5.4

### Meaning
The square of the radius (*trijyā*) multiplied by four and by the *śaṅku*, divided by the result [of that multiplication? No: the square of the radius divided by the product of four and the *śaṅku*], by that result the sine of the difference between the true Sun and the *lagna* minus three signs is divided.

### Explanation
In Sanskrit syntax, `त्रिज्याकृतेश्चतुर्गुणशङ्कुहतायाः फलेन भक्तायाः` gives the divisor (*cheda*): $\text{cheda} = \frac{R^2}{4 \cdot \text{śaṅku}}$, where $R$ is the radius (*trijyā*). Then the sine of the elongation between the true Sun and the *vitribhalagna* ($\text{lagna} - 3\text{ signs}$) is divided by this *cheda*. Equivalently, $\text{lambana} = \frac{4 \cdot \text{śaṅku} \cdot \sin(\lambda_\odot - \lambda_V)}{R^2}$ in *ghaṭikā*s (since $4 \text{ ghaṭikā} = 1/15 \text{ day} = 24^\circ \approx \text{Moon's horizontal parallax}$ in time).

## 5.5

### Meaning
The quotient is the *lambana* in *ghaṭikā*s; [it is] negative when the Sun is greater than the true *lagna* minus three signs, and positive when less, applied repeatedly at the end of the fifteenth *tithi* (new moon).

### Explanation
If the Sun's longitude exceeds the *vitribhalagna*, the Sun is west of the nonagesimal (toward setting), so parallax shifts the apparent Sun eastward and the apparent conjunction occurs earlier—hence the *lambana* is subtracted (*ṛṇa*) from the true conjunction time. If the Sun is less than the *vitribhalagna* (east of the nonagesimal), *lambana* is added (*dhana*). Because the Sun, Moon, and *lagna* all move during the *lambana* interval, the calculation is iterated (*asakṛt*) until convergence.

## 5.6

### Meaning
Or from half the diameter multiplied by the hypotenuse (*karṇa*) and divided by 48 (*asu-veda*), the sine of the difference between the Sun and the *vitribhalagna* divided by that result gives the *lambana* in *nāḍī*s (*ghaṭikā*s).

### Explanation
Brahmagupta provides an alternative, equivalent formula using the gnomon shadow-hypotenuse (*karṇa* of the *vitribha* shadow, *vitribhacchāyākarṇa*). Here *vyāsārdha* is $R$, *asu* = 4 (*prāṇa*s? No, Sudhākara glosses *asu-veda* as 48, reading *vasu-veda*: *vasu* = 8, *veda* = 4, hence 48 in right-to-left digit order, where the printed text has `असुवेद` as a variant/scribal form of `वसुवेद`). Since $\text{śaṅku} = \frac{12 R}{\text{karṇa}}$, substituting into Verse 5.4 gives $\text{cheda} = \frac{R \cdot \text{karṇa}}{48}$, and dividing $\sin(\lambda_\odot - \lambda_V)$ by this *cheda* yields the same *lambana* in *nāḍī*s (*ghaṭikā*s).

## 5.7

### Meaning
The daily motion in minutes of the Sun, Moon, and node (*pāta*) is multiplied by the *lambana* in *ghaṭikā*s and divided by 60; if the *lambana* is negative, they are diminished, and if positive, they are increased by their respective minutes of result.

### Explanation
At the apparent conjunction (*spaṣṭa-darśānta*), which differs from the true conjunction (*tithyanta*) by the converged *lambana* (in *ghaṭikā*s, out of 60 in a day), the longitudes of the Sun, Moon, and lunar node must be updated for that time difference. The change in each body's longitude is $\frac{\text{daily motion} \times \text{lambana}}{60}$, subtracted if *lambana* is negative and added if *lambana* is positive.

## 5.8

### Meaning
If the northern declination of the *vitribhalagna* is greater than the sine of the local latitude (*akṣajyā*), the parallax in latitude (*avanati*) of the Sun or the Moon is northern; otherwise it is southern.

### Explanation
The direction of the latitudinal parallax (*avanati*) depends on whether the *vitribhalagna* lies north or south of the observer's zenith. If the *vitribhalagna* has northern declination whose sine exceeds the local latitude-sine (*akṣajyā*), the *vitribhalagna* is north of the zenith, so the zenith-ward shift of the body—or rather, as Sudhākara explains, the *avanati* defined here—is northern (*saumyā*); otherwise (when south of the zenith, including all southern declinations or northern declinations less than $\phi$), it is southern (*yāmyā*).

## 5.9

### Meaning
The arc of the *śaṅku* [of the *vitribhalagna*] is diminished or increased by the northern or southern latitude [of the Moon]—increased [by northern] and diminished [by southern] when the *avanati* is northern, and the reverse when the *avanati* is southern.

### Explanation
To obtain the Moon's *dṛggati* (altitude-sine on its own orbit, the *vimaṇḍala*), Brahmagupta adjusts the altitude arc (*śaṅku-dhanus*) of the *vitribhalagna* by the Moon's celestial latitude (*vikṣepa*). When *avanati* is northern, northern *vikṣepa* is subtracted from the *śaṅku* arc and southern *vikṣepa* is added; when *avanati* is southern, northern *vikṣepa* is added and southern *vikṣepa* is subtracted.

## 5.10

### Meaning
The sine of that [adjusted arc] is the Moon's *śaṅku*; the first [*śaṅku*] is the Sun's [when] in the vertical circle of the *dṛkkṣepa* joined with the ecliptic (*apamaṇḍala*), and the Moon's when joined with its inclined orbit (*vimaṇḍala*).

### Explanation
Taking the sine (*jyā*) of the adjusted arc from Verse 5.9 gives the Moon's altitude-sine (*indu-śaṅku*) at the point where the *dṛkkṣepa* circle (great circle through the zenith and the *vitribhalagna*) meets the Moon's inclined orbit (*vimaṇḍala*). Meanwhile, the unadjusted *vitribha-śaṅku* is the corresponding altitude-sine where the *dṛkkṣepa* circle meets the ecliptic (*apamaṇḍala*), which serves for the Sun.

## 5.11

### Meaning
The squares of the *trijyā* diminished by the squares of their respective *śaṅku*s, their square roots are the two *dṛgjyā*s (i.e., *dṛkkṣepa*s); these are multiplied by the mean motions of the Sun and Moon and divided by half the diameter multiplied by 15 (*tithi*).

### Explanation
For both the Sun and the Moon, the zenith-distance sine (*dṛkkṣepa*, here called *dṛgjyā*) is $\sqrt{R^2 - \text{śaṅku}^2}$. Multiplying each body's *dṛkkṣepa* by its mean daily motion and dividing by $15 R$ (since $R$ is half the diameter, *vyāsadala*, and 15 is denoted by *tithi*) yields the individual latitudinal parallaxes of the Sun and the Moon in minutes of arc.

## 5.12

### Meaning
Or the two mean motions multiplied by their respective shadows (*tacchāyā*) and divided by 15 (*tithi*) times their respective shadow-hypotenuses (*svakarṇa*); when the two results have the same direction, their difference is the *avanati*, and when opposite, their sum.

### Explanation
Using the gnomon shadow relation $\frac{\text{dṛkkṣepa}}{R} = \frac{\text{chāyā}}{\text{karṇa}}$, Brahmagupta gives the shadow-form of the same formula: $\text{parallax}_i = \frac{\text{motion}_i \times \text{chāyā}_i}{15 \times \text{karṇa}_i}$. Since both the Sun and the Moon are shifted away from the zenith, the relative parallax in latitude (*avanati*) of the Moon with respect to the Sun is the difference of their individual latitudinal parallaxes when both are in the same direction (north or south), and their sum when in opposite directions.

## 5.13

### Meaning
The sum or difference of the *avanati* and the Moon's latitude (*vikṣepa*) according as they are of the same or different directions is the apparent latitude (*sphuṭa-vikṣepa*); like the Moon [in a lunar eclipse], the *nāḍī*s of half-duration (*sthityardha*) and half-totality (*vimardadala*) [are computed from it].

### Explanation
Combining the Moon's true celestial latitude (*vikṣepa*) with the relative latitudinal parallax (*avanati*)—adding when both are north or both south, and taking the difference when opposite—gives the apparent latitude (*sphuṭa-vikṣepa*) at apparent conjunction. Using this *sphuṭa-vikṣepa*, the half-duration of the eclipse (*sthityardha*) and the half-duration of totality/annularity (*vimardadala*) are computed by the exact same geometric formulas given for lunar eclipses in Chapter 4.

## 5.14

### Meaning
As before, the *lambana* is computed repeatedly from the end of the *tithi* diminished and increased by the half-duration (*sthitidala*); [the half-duration] is increased or diminished [relative to] that of the middle: when both are negative, if [the extreme *lambana*] is greater [in magnitude], negative; when both are positive, [if greater, positive].

### Explanation
Because *lambana* varies continuously over the duration of the eclipse, the *lambana* at first contact (*sparśa*) and last contact (*mokṣa*) differs from the *lambana* at mid-eclipse (*madhya*). Brahmagupta instructs computing the *lambana* iteratively at $t_0 - \text{sthitidala}$ and $t_0 + \text{sthitidala}$. Verses 5.14–5.15 give the sign rules for adjusting *sthityardha* by the difference between the contact *lambana* and the mid-eclipse *lambana*.

## 5.15

### Meaning
If the *sthityardha* is greater, it is diminished by their difference; otherwise, if one is negative and the other positive, it is increased by their sum; the same holds for the half-duration of totality (*vimardārdha*).

### Explanation
Continuing Verse 5.14, this completes the algebraic rule for the true half-duration of immersion and emersion (*sparśa* and *mokṣa* *sthityardha*), and states that the same procedure applies to the half-duration of totality (*vimardārdha*, i.e., *sammīlana* and *unmīlana*). Sudhākara Dvivedin illustrates all sign cases explicitly with $l_1, l_2, l_3$ (the *lambana*s at *sparśa*, *madhya*, and *mokṣa*).

## 5.16

### Meaning
Or the *lambana* is computed repeatedly from the true apparent conjunction (*sphuṭa-tithyanta*) diminished or increased by the *sthityardha*, [or] from the *tithyanta* diminished or increased by the *sthityardha* computed from that apparent latitude (*sphuṭa-vikṣepa*).

### Explanation
Brahmagupta presents a second, cleaner iterative method: starting from the apparent conjunction (*sphuṭa-tithyanta*), one subtracts (for *sparśa*) or adds (for *mokṣa*) the *sthityardha*, computes the *lambana* and *avanati* and hence the *sphuṭa-vikṣepa* and new *sthityardha* at that contact time, and repeats using the true *tithyanta* adjusted by that *sthityardha* until the contact time converges.

## 5.17

### Meaning
The differences between those true *tithi* moments and the [converged] *lambana*-adjusted [contact] moments are the two true half-durations (*sthitidala*); similarly, when diminished and increased by its own *vimardārdha* repeatedly, the two true *vimardārdha*s are obtained.

### Explanation
Once the contact times ($t_{\text{sparśa}}$ and $t_{\text{mokṣa}}$) have converged by the iteration in Verse 5.16, the true *sthityardha* for the first half is $t_{\text{madhya}} - t_{\text{sparśa}}$ and for the second half is $t_{\text{mokṣa}} - t_{\text{madhya}}$. Applying the identical iteration with *vimardārdha* yields the true *sammīlana* and *unmīlana* intervals.

## 5.18

### Meaning
Like the Moon [in a lunar eclipse], the *bāhu* multiplied by the *sthitidala* computed from the apparent latitude (*sphuṭa-vikṣepa*) and divided by the true *sthityardha* (*spaṣṭa-sthityardha*) becomes the *bhuja*; the rest is as before.

### Explanation
In a solar eclipse, the *bhuja* (the longitudinal separation at any desired time) found by the lunar-eclipse rule is scaled by the ratio of the *sthitidala* from *sphuṭa-vikṣepa* to the true *lambana*-corrected *spaṣṭa-sthityardha*, because the apparent relative velocity is modified by the change in *lambana*. From this scaled *bhuja* and the *sphuṭa-vikṣepa*, the obscured portion (*grāsa*) is found as in Chapter 4.

## 5.19

### Meaning
From a given obscured portion (*grāsa*), the time [is found] as for the Moon, multiplied by the true *sthitidala* and repeatedly divided by the *sthitidala* computed from the *sphuṭa-vikṣepa*; it is to be subtracted from the *sthitidala*.

### Explanation
This is the inverse operation of Verse 5.18: given a desired *grāsa* (magnitude of eclipse), one computes the corresponding time-interval from mid-eclipse as in a lunar eclipse, scales it by $\frac{\text{spaṣṭa-sthitidala}}{\text{sphuṭa-vikṣepa-sthitidala}}$ iteratively, and subtracts from the *sthitidala* to get the time elapsed since first contact (or remaining until last contact).

## 5.20

### Meaning
The deflection (*valana*) and the rest are as for the Moon; an eclipse of the Sun less than a twelfth part is not to be predicted on account of its brightness, and of the Moon less than a sixteenth part on account of its clearness.

### Explanation
The *valana* (orientation of the eclipse) and graphical projection (*parilekha*) follow the lunar-eclipse rules of Chapter 4. Brahmagupta then states practical visibility thresholds: because of the Sun's dazzling brilliance, a solar eclipse obscuring less than $1/12$ of the solar disc is imperceptible to the naked eye and should not be announced; for the Moon, whose light is gentle and clear, anything less than $1/16$ of the lunar disc is not predicted.

## 5.21

### Meaning
Because a solar eclipse is not accurate in [the works of] Āryabhaṭa and others, therefore a clear, concise [method] has been made by means of the *śaṅkujyā*; thus [even] a more concise [method] for the eclipse of the Sun [is now given].

### Explanation
Having presented his full method in Verses 5.2–20, Brahmagupta reiterates his criticism of Āryabhaṭa's *pañcajyā* approach and introduces an even shorter, simplified approximation (*laghutara*) in Verses 5.22–24.

## 5.22

### Meaning
From the *lagna* diminished by three signs (*vitribhalagna*), [take] the sum or difference of its declination and the local latitude (*akṣāṃśa*); from three signs diminished by that, the sine (*jyā*) is [found]; the divisor (*cheda*) is the result of the square of half the *trijyā* divided by [that sine].

### Explanation
In this simplified method, Brahmagupta approximates the *vitribhalagna* as lying on the meridian: its zenith distance is then simply the algebraic sum or difference of its declination and the observer's latitude $\phi$, and its altitude is $90^\circ$ minus that zenith distance. The sine of that altitude is the *vitribha-śaṅku*, and the divisor is $\text{cheda} = \frac{(R/2)^2}{\text{śaṅku}} = \frac{R^2}{4 \cdot \text{śaṅku}}$, matching Verse 5.4.

## 5.23

### Meaning
The sine of the difference between the *vitribhalagna* and the Sun divided by that [divisor] gives the *lambana* in *ghaṭikā*s; from the sum or difference of the declination of the *vitribhalagna*, the [Moon's] latitude (*vikṣepa*), and the local latitude (*akṣāṃśa*),

### Explanation
Dividing $\sin(\lambda_\odot - \lambda_V)$ by the *cheda* from Verse 5.22 gives the *lambana* in *ghaṭikā*s. For the *avanati*, one combines the *vitribha* zenith distance with the Moon's *vikṣepa* (adding or subtracting by direction) to get the Moon's *dṛkkṣepa* arc.

## 5.24

### Meaning
the sine [of that arc] multiplied by the difference of the mean daily motions of the Moon and the Sun and divided by 15 times the *trijyā* is the *avanati*.

### Explanation
Taking the sine of the arc from Verse 5.23 (which is the Moon's *dṛkkṣepa*, also used as a close approximation for the Sun's *dṛkkṣepa*), multiplying by $(\text{motion}_{\text{Moon}} - \text{motion}_{\text{Sun}})$, and dividing by $15 R$ directly yields the relative *avanati* in a single step, bypassing the separate solar and lunar calculations of Verses 5.11–12.

## 5.25

### Meaning
The rest is clear as before, [when computed] with the true Sun, Moon, and node stated by Brahma [i.e. in this *Brāhmasphuṭasiddhānta*]; because those stated by Āryabhaṭa and others are inaccurate, therefore [their eclipse calculation] is inaccurate.

### Explanation
Brahmagupta stresses that even the best parallax formulas cannot yield accurate eclipses if the underlying longitudes of the Sun, Moon, and lunar node (*pāta*) are flawed, asserting the superiority of the *Brāhmasphuṭasiddhānta* parameters over those of Āryabhaṭa and earlier authors.

## 5.26

### Meaning
When only an *aṅgula* remains [uneclipsed] on the Moon's disc, the colour becomes red; of the Sun, however, the colour is everywhere declared to be black.

### Explanation
Brahmagupta notes the optical difference between total/near-total lunar and solar eclipses: in a lunar eclipse, when the Moon is nearly or completely immersed (within one *aṅgula*), it appears coppery-red (*rakta*) due to Earth's atmospheric refraction; in a solar eclipse, because the dark lunar disc itself is the occulting body, the eclipsed portion of the Sun always appears black (*kṛṣṇa*).

## 5.27

### Meaning
On the desired obscured portion, totality, half-duration, *avanati*, *lambana*, and the rest, this fifth chapter on the solar eclipse consists of twenty-six *Āryā* verses.

### Explanation
This concluding summary verse enumerates the topics of Chapter 5 and counts twenty-six *Āryā* verses preceding this summary verse (twenty-seven verses in total).

## Sources
- Brahmagupta, *Brāhmasphuṭasiddhānta* (628 CE), Chapter 5 (*Sūryagrahaṇādhikāraḥ*), edited with the Sanskrit commentary *Vāsanā* / *Tilaka* by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), pp. 79–92 ([Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976)).
