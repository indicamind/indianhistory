---
title: "Brahmasphutasiddhanta — Chapter 16"
excerpt: >-
  An English translation and mathematical explanation of all forty-seven verses of
  Chapter 16 (Grahaṇottarādhyāya) of Brahmagupta's Brahmasphutasiddhanta,
  covering eclipse diagram projection (chedyaka), scale conversion into aṅgulas,
  contact-point plotting via valana and vikṣepa, determining terrestrial longitude
  (deśāntara) from observed eclipse contacts, and three-point graphical
  interpolation (matsya).
scriptureChapterFor: brahmasphutasiddhanta
chapter: 16
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "c7a0797be4e04cf07cc7bfccfd06827aebb4aae8bea2c493939664e13743be1a"
---

In Chapter 16 (*Grahaṇottarādhyāya*, "Supplementary Chapter on Eclipses"), Brahmagupta presents the theory and practice of *chedyaka*—the graphical projection and geometric reconstruction of solar and lunar eclipses on a flat board or ground (*bhūmi* or *phalaka*). Opening with a solemn injunction restricting instruction in *chedyaka* to worthy, dedicated students (16.1–16.3), he sets out problems on plotting first contact (*pragraha*), immersion (*nimīlana*), emersion (*unmīlana*), release (*mokṣa*), and intermediate obscuration (*iṣṭagrāsa*), as well as inverse problems such as deducing terrestrial longitude (*deśāntara*) from observed versus computed eclipse times.

In the solutions (16.10–16.47), Brahmagupta gives rules for converting angular arcminutes into *aṅgulas* (digits) on the drawing plane, rotating contact points by the *valana* angle, constructing the path of the eclipsing disk using three *vikṣepa* points and intersecting "fish" (*matsya*) arcs, and refining obscuration and contact time iteratively. Along the way, he defends his *Brāhmasphuṭasiddhānta* eclipse algorithm against earlier astronomers (Āryabhaṭa, Śrīṣeṇa, and Viṣṇucandra), dismissing coincidental agreement in their works as accidental (*kākatālīya*). Each **Meaning** translates the Sanskrit directly, and each **Explanation** explains the geometry and astronomical method. [1]

## 16.1

### Meaning

Among all experts in eclipses, planetary conjunctions, and the elevation of the lunar horns (*śṛṅgonnati*), he alone is an *ācārya* who knows *chedyaka* (graphical projection); therefore I shall now expound *chedyaka*.

### Explanation

Introduces *chedyaka* (geometric projection and diagramming) as the crowning practical discipline connecting spherical calculation with visual eclipse prediction.

## 16.2

### Meaning

*Chedyaka* must not be imparted to the wicked, the ungrateful, those hostile to their teacher, evildoers, the fallen, or fools; for one who gives it to such persons, merit and lifespan are destroyed.

### Explanation

Follows classical Sanskrit technical tradition in warning against transmitting advanced graphical astronomical methods to unworthy recipients.

## 16.3

### Meaning

*Chedyaka* should be given only to a disciple who has resided long [with the teacher], is rich in virtues, and is devoted, or to a worthy recipient, a friend, or a son.

### Explanation

Specifies the traditional qualifications of the student authorized to receive *chedyaka* instruction.

## 16.4

### Meaning

He who knows the directions in the middle circle by means of *valanajyās*, or the obscuration (*grāsa*) at the end or at contact (*samparka*), is a knower of *chedyaka* (*chedyakajña*).

### Explanation

Opens the eclipse-diagram problem list by asking how to orient cardinal directions on the celestial disk using *valana* sines and determine obscuration at contact.

## 16.5

### Meaning

He who draws first contact (*pragraha*) and release (*mokṣa*) in the sum-circle (*samparkamaṇḍala*) from his own latitude (*vikṣepa*), and draws maximum obscuration (*madhyagrāsa*) from mid-eclipse, is a knower of *chedyaka*.

### Explanation

Poses the graphical plotting of the three principal eclipse phases on the concentric diagram whose radius equals `(D_eclipsed + D_eclipsing) / 2`.

## 16.6

### Meaning

He who draws the desired obscuration (*iṣṭagrāsa*) using the instantaneous *bāhu*, *koṭi*, and *karṇa*, or draws the two phases of immersion (*nimīlana*) and emersion (*unmīlana*), is a knower of *chedyaka*.

### Explanation

Asks how to project the overlapping disks at any arbitrary instant during a partial eclipse and at the inner contacts of a total eclipse.

## 16.7

### Meaning

He who, having drawn the eclipsed body (*grāhya*) and the sum-circle (*aikya*), draws first contact and the other phases on the ground or on a board (*bhūmau phalake vā*) as a complete projection, is a knower of *chedyaka*.

### Explanation

Describes the physical execution of the *parilekha* (eclipse projection diagram) on a leveled floor or dusted wooden board (*phalaka*).

## 16.8

### Meaning

He who knows the terrestrial longitude (*deśāntara*) from the difference between an observed (*dṛg*) and computed (*gaṇita*) eclipse, or knows the distance from the prime meridian (*rekhā*) from the day of entry, is a knower of the treatise (*tantrajña*).

### Explanation

Poses the empirical longitude problem: determining a city's east-west distance from the Ujjayinī prime meridian by timing an eclipse locally (answered in 16.27–16.28).

## 16.9

### Meaning

He who knows the measure of Rāhu (the eclipsing disk/shadow, *rāhumāna*), and from it knows the desired obscuration from a desired time, or the time from a given obscuration, is a knower of *chedyaka*.

### Explanation

Asks how to interconvert elapsed eclipse time and linear depth of obscuration using the geometry of the shadow/Moon disk.

## 16.10

### Meaning

Required [for the projection] are the obscuration (*grāsa*), sum of diameters (*pramāṇayoga*), halves of the eclipsed and eclipsing bodies (*grāhya-grāhaka-dalāni*), *valanajyā*, *vikṣepa*, and parallax (*avanati*), with the Sun's [directions] in the west and the Moon's in the east.

### Explanation

Lists the computed inputs needed to construct an eclipse diagram and notes the opposite orientational conventions for solar eclipses (west-to-east apparent solar transit / lunar overtaking from west) vs. lunar eclipses (Moon entering Earth's shadow from the east).

## 16.11

### Meaning

The product of the sine of the elapsed or remaining portion of the day (`dinagataśeṣālpajīva`) and `jinaśara` (`524` / `24,5`) divided by half the day, increased by the radius-derived declination (`trijyāpam`) in *aṅgula*-arcminutes, divided by the fixed *dṛgjyā* (*sthiradṛgjyā*)—

### Explanation

Begins the rule for converting arcminutes on the celestial sphere into *aṅgulas* (digits) on the eclipse diagram according to the luminary's zenith distance (*dṛgjyā*), accounting for the apparent magnification/foreshortening near the horizon (continued in 16.12).

## 16.12

### Meaning

—or, when the two sines are subtracted, the *aṅgula*-arcminutes come from `3 × 3 + 3` (or three plus thrice-multiplied) divided by the sum of the two sines, or from twice the radius divided by six.

### Explanation

Gives the alternative/horizon-adjusted formula for the *aṅgula*-to-arcminute scale factor (`1 aṅgula` in arcminutes, conventionally around `3'` near the zenith and varying with *dṛgjyā*).

## 16.13

### Meaning

Reduction (*apavartana*) of the diameters and *valana* by a single chosen factor should be performed for the remaining items; thus the diagrams of the Moon, Venus (*sita*), and other bodies are drawn in *aṅgulas* and arcminutes.

### Explanation

Permits uniform scaling (*apavartana*) of all linear radii, *vikṣepas*, and *valana* offsets by a convenient factor so the diagram fits cleanly on the drawing board.

## 16.14

### Meaning

In the first circle, mark the cardinal directions using the *valanajyās*; in the second circle, lay off the arrows (*bāṇa* = *vikṣepa*) in their proper directions; at the middle semicircle, lay off the Moon's instantaneous *vikṣepa* (and reversed for the Moon vs. Sun).

### Explanation

Constructs the rotated ecliptic-north/east axes on the *parilekha* by rotating the horizon directions by the *valana* angle and plotting the *vikṣepa* perpendiculars for first contact, mid-eclipse, and last contact.

## 16.15

### Meaning

Drawing circles from the tips of the Moon's *vikṣepas* with radius equal to the eclipsing body (*grāhakapramāṇa*), first contact (*pragraha*) and the rest appear thus in the terrestrial projection (*bhūparilekha*).

### Explanation

Drawing a circle of radius `R_eclipsing` centered at each *vikṣepa* tip directly visualizes the eclipsed portion of the central disk (`R_eclipsed`) at each phase.

## 16.16

### Meaning

At western first contact or eastern first contact, the *bāhu* is drawn from the center of the Sun's disk in the direction of the sine derived from its own *valana*, and in the opposite direction from the center of the Moon's disk.

### Explanation

Specifies the orientation of the *bāhu* component along the rotated coordinate frame for solar vs. lunar eclipses.

## 16.17

### Meaning

Above the star/circle (`bhāt`), the *bāhu* is laid off in the reverse direction, and the *koṭi* otherwise for the Moon; from the center of the Sun or Moon, the transverse *karṇa* joins the tips (of *bāhu* and *koṭi* / *vikṣepa*).

### Explanation

Completes the right-triangle vector placement (`karṇa = sqrt(bāhu² + koṭi²)`) locating the center of the eclipsing disk relative to the center of the eclipsed disk.

## 16.18

### Meaning

Having placed the diagram on the center of the eclipsed body (*grāhya*) and drawn with the radius of the eclipsing body (*grāhaka*) as before, the instantaneous configuration—and likewise immersion (*nimīlana*) and emersion (*unmīlana*)—is depicted in this way.

### Explanation

Applies the same *bāhu*–*koṭi*–*karṇa* plotting rule to draw any intermediate phase or the inner-contact points of a total eclipse.

## 16.19

### Meaning

Multiply the *vikṣepa* by the radius (*trijyā*) and divide by half the sum of the diameters (`mānaikyārdha`); the arc of the quotient in degrees is taken directly in its direction at first and last contact for the Sun, and reversed for the Moon.

### Explanation

Computes the angle `ψ` between the relative path and the line of centers at contact (`sin ψ = vikṣepa / (R_1 + R_2)`), orienting it appropriately for solar vs. lunar eclipses.

## 16.20

### Meaning

From the product of the sine of the sum or difference of that angle and its own *valana* degrees (`svavalanāṃśa`), multiplied by half the diameter of the eclipsed body (`grāhyamānadala`) and divided by the radius (*trijyā*), the sine-tips locate first contact and release (*pragraha-mokṣa*) for the Sun and Moon as before.

### Explanation

Combines the contact angle `ψ` from 16.19 with the *valana* angle `v` (`sin(v ± ψ) · R_eclipsed`), projecting the exact contact point directly onto the circumference of the eclipsed disk.

## 16.21

### Meaning

Multiplied by the radius and [scaled] by half the arcminutes of the Sun and Moon's diameters, the middle *valanajyā* in the direction of observation is placed at mid-eclipse by the directions.

### Explanation

Orients the mid-eclipse contact direction (*madhyamavalanajyā*) scaled to the disk radius to mark maximum obscuration.

## 16.22

### Meaning

Extending the *vikṣepa* arcminutes as before with the radius of the eclipsing body (*grāhakapramāṇa*), and drawing the eclipsed body from the tip of the *vikṣepa*, gives the initial configuration.

### Explanation

Alternative construction centering the eclipsing disk at the *vikṣepa* endpoint to trace the overlapping geometry.

## 16.23

### Meaning

Multiply the radius (*trijyā*) by the *vikṣepa* and divide by the arcminutes of the instantaneous obscuration-hypotenuse (*grāsakarṇaliptā*); the arc-result in degrees is combined (added or subtracted) with its own *valana* degrees, and its sine is taken—

### Explanation

Generalizes 16.19–16.20 to any arbitrary instant during the eclipse by replacing `(R_1 + R_2)` with the instantaneous center-to-center distance `karṇa = (R_1 + R_2) − grāsa_instant`, yielding the angle `ψ(t)` (continued in 16.24).

## 16.24

### Meaning

—which, scaled by the disk and divided by the radius (*vyāsārdha*), is plotted as before; having determined the *karṇa* from the center, [draw] from the junction-tip minus the *karṇa*.

### Explanation

Plots the instantaneous position angle `v(t) ± ψ(t)` on the eclipsed disk for any intermediate phase.

## 16.25

### Meaning

Drawing the instantaneous configuration with the radius of the eclipsing body (*grāhakapramāṇa*), immersion (*nimīlana*) and emersion (*unmīlana*) are also drawn in this manner.

### Explanation

Applies the general instantaneous angle-plotting rule of 16.23–16.24 specifically to the inner-contact instants (`karṇa = |R_eclipsing − R_eclipsed|`).

## 16.26

### Meaning

East and west are reversed, and the middle *valana* is reversed between the Sun and the Moon; everything else on the drawing board constitutes all the eclipse projections (*grahaṇaparilekhas*).

### Explanation

Summarizes the complete symmetry between solar and lunar eclipse diagrams when drawn on the *phalaka* board.

## 16.27

### Meaning

The correction in *ghaṭikās* corresponding to the difference between the observed (*dṛg*) and computed (*gaṇita*) first contact (*pragraha*), applied to the mean planet, is the *deśāntara* (terrestrial longitude correction)—positive when first contact is observed earlier, and negative when later.

### Explanation

Answers 16.8: if local sunrise/meridian lies east of the prime meridian (Ujjayinī), a lunar eclipse begins at a later local *ghaṭikā* (or earlier relative to computed Ujjayinī time, depending on sign convention), directly measuring the longitude time-offset `Δt` between the observer and Ujjayinī.

## 16.28

### Meaning

Multiply the *ghaṭikās* of difference in first contact by the circumference of the Earth (*bhūparidhi*) and divide by sixty (`ghaṭikās × C_Earth / 60`): combining the result with Ujjayinī (*avantī*) as before gives the distance of the place east or west of the prime meridian.

### Explanation

Converts the eclipse timing offset `Δt` (in *ghaṭikās*, out of 60 per day) into linear terrestrial distance along the local parallel/equator:
`distance = (Δt / 60) × bhūparidhi`.

## 16.29

### Meaning

When the sum of the node (*pāta*) and the Sun is less or greater than half a circle (`180°`) or a full circle (`360°`), divide those arcminutes by the sum of their daily motions (`v_Sun + v_node`): the resulting days give the approach to [an eclipse] at the end of the solar/lunar month.

### Explanation

Estimates how many days remain until the Sun reaches a lunar node (`λ_Sun + λ_Rāhu_retro = 0°` or `180°`), identifying months in which an eclipse season (*parva*) occurs.

## 16.30

### Meaning

At the end of a *pakṣa* (half-month, syzygy), the sum becomes greater or less afterward; if an eclipse of the Sun occurs near its middle, those are the *parva* days.

### Explanation

Notes that syzygies falling within the eclipse limit around nodal passage produce eclipses.

## 16.31

### Meaning

For the Moon, `225` (*viṣayā dviyamā*); for the Sun, `52` (*aśviviṣayāḥ*) and of its apogee; `1,218,200` (*vyomāśvidhṛtirdvinduḥ*—or `121820`); and `56` (*rasaśarāḥ*) for the lunar node (*candrapāta*)—

### Explanation

Records numerical *bhūtasaṅkhyā* constants used in eclipse-limit and *parva* periodicity tests (continued in 16.32).

## 16.32

### Meaning

—`0, 9, 2, 2, 0` (`khaṃ nandā dviyamāḥ kham`) and the *aṅgulas* of the Moon, and `17` and `8`: these are to be subtracted when the *parva* is future, and added at mid-eclipse when past.

### Explanation

Completes the numerical constants and sign rules for *parva* and *rāhumāna* adjustments.

## 16.33

### Meaning

Knowing what has been stated for making the Sun and Moon true in an eclipse, thus knowledge of *parva* (syzygy) and knowledge of eclipses become exact from calculation (*gaṇitāt*).

### Explanation

Affirms that reliable eclipse prediction rests on accurate computation of true longitudes, motions, and parallax at syzygy.

## 16.34

### Meaning

Here there are four *apavarta* (reduced) eclipses of the Sun and Moon, and likewise the risings and settings (*udayāstamaya*), and the [equations] of the Sun at midnight/half-night of the anomaly (*kendra*).

### Explanation

Enumerates key reduced-scale test cases and applications covered by Brahmagupta's *Brāhmasphuṭasiddhānta* methods.

## 16.35

### Meaning

At the ends of all quadrants (*sarvapadānām ante*), at the end of a *tithi*, and in an eclipse, accurate knowledge of the Moon and Sun has been established by Brahmagupta, son of Jiṣṇu.

### Explanation

Asserts that Brahmagupta's planetary equations agree with observation across all quadrants, syzygies, and eclipses.

## 16.36

### Meaning

Having seen an eclipse, any agreement between computation and observation in the works of Śrīṣeṇa, Āryabhaṭa, and Viṣṇucandra—amidst the inconsistency of their planetary mathematics—is purely accidental, like the crow and the palm-fruit (*kākatālīya*).

### Explanation

Delivers a sharp polemic against earlier astronomers (Āryabhaṭa, Śrīṣeṇa of the *Romaka*, and Viṣṇucandra of the *Vāsiṣṭha*), attributing any occasional match with observed eclipses in their systems to chance cancellation of errors.

## 16.37

### Meaning

The accurate knowledge of the end of a *tithi* (*sphuṭatithyanta*), which was not achieved by Āryabhaṭa and others of old, has been made exact in the *Brāhma* (*Brāhmasphuṭasiddhānta*) by Brahmagupta, son of Jiṣṇu.

### Explanation

Claims superiority for the *Brāhmasphuṭasiddhānta* in predicting exact syzygy times (*tithyanta*).

## 16.38

### Meaning

Through the true corrections of the Sun, Moon, their apogees, nodes, and terrestrial longitude (*deśāntara*) taught in the *Brāhma*, both lunar and solar eclipses become exact—unlike what was taught in older works.

### Explanation

Summarizes the combined orbital and terrestrial corrections responsible for accurate eclipse prediction.

## 16.39

### Meaning

Placing three points at the tips of the *vikṣepas* for first contact (*pragrahaṇa*), mid-eclipse (*madhya*), and release (*mokṣa*), construct two "fish" (*matsya*) figures and join the middle lines—

### Explanation

Describes the compass-and-straightedge *matsya* (vesica piscis perpendicular bisector) construction to pass a smooth circular arc through the three plotted positions of the eclipsing center (continued in 16.40).

## 16.40

### Meaning

—the curve drawn through the points on the *parilekha* line is the path of the eclipsing body (*grāhaka*) aligned on the thread; or, covering the middle point from the beginning and end points gives an approximate path in this way.

### Explanation

Explains that the circular arc passing through the three *vikṣepa* tips (or a straight chord connecting first and last contact as a rough approximation) traces the center of the Moon/shadow across the eclipse diagram.

## 16.41

### Meaning

The interval between two points divided by half the duration (*sthitidala*) and multiplied by the desired *nāḍikās*, drawn upon the eclipsed disk with the radius of the eclipsing body in *aṅgulas* of the result—

### Explanation

Interpolates the position of the eclipsing disk center along the trajectory for any desired time `t` (`distance = total_span × t / sthityardha`) and draws the overlapping circle of radius `R_eclipsing`.

## 16.42

### Meaning

—gives the desired obscuration (*iṣṭagrāsa*) of the Sun or Moon, and likewise immersion (*nimīlana*) and emersion (*unmīlana*) of the luminaries, both before mid-eclipse (in the east) and after mid-eclipse (in the west), in *aṅgulas*.

### Explanation

Confirms that the interpolated disk drawing immediately yields linear obscuration depth in *aṅgulas* at any phase before or after mid-eclipse.

## 16.43

### Meaning

Or multiply the difference between mid-eclipse and first contact (or last contact) by the desired *ghaṭikās* and divide by the half-duration *nāḍikās* (`sthityardhanāḍikā`); apply this negatively or positively to mid-eclipse when lesser or greater—

### Explanation

Gives a direct linear interpolation rule for instantaneous obscuration/latitude between mid-eclipse and contact times (refined in 16.44–16.45).

## 16.44

### Meaning

—and at first and last contact, *vikṣepa* is the *koṭi* and obscuration is as stated; thus the *vikṣepa* difference is diminished by the arcminutes of desired obscuration (*iṣṭagrāsaliptā*).

### Explanation

Relates instantaneous obscuration `grāsa(t) = (R_1 + R_2) − karṇa(t)` to the instantaneous right triangle `(bāhu(t), vikṣepa(t))`.

## 16.45

### Meaning

Multiplied by the arcminutes of maximum obscuration (*madhyagrāsa*) and applied positively, the true *vikṣepa* is obtained as before; thus from obscuration comes time, and from time iteratively (*asakṛt*) comes *vikṣepa*.

### Explanation

Completes the iterative loop connecting elapsed time `t`, instantaneous *vikṣepa(t)*, and obscuration `grāsa(t)` (answering 16.9).

## 16.46

### Meaning

This *Grahaṇottara* must not be given even under oath, for giving it [to the unworthy] destroys merit; here it has been made exact beyond Āryabhaṭa and Śrīṣeṇa.

### Explanation

Reiterates the traditional injunction of secrecy from 16.2–16.3 and claims greater accuracy than Āryabhaṭa and Śrīṣeṇa.

## 16.47

### Meaning

Thus ends the sixteenth chapter, *Grahaṇottara* (Supplementary Chapter on Eclipses of the Sun and Moon), on *parilekha*, *valana*, *jīvā*, etc., consisting of forty-six *āryā* verses.

### Explanation

The colophon concludes Chapter 16; while the verse counts forty-six *āryā* verses, the printed edition numbers forty-seven verses (16.1–16.47).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
