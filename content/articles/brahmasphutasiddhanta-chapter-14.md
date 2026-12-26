---
title: "Brahmasphutasiddhanta — Chapter 14"
excerpt: >-
  An English translation and mathematical explanation of all fifty-five verses of
  Chapter 14 (Sphuṭagatyuttarādhyāya) of Brahmagupta's Brahmasphutasiddhanta,
  covering eccentric-orbit geometry, quadrants of the pratimaṇḍala, rational
  table-free sine and inverse-sine approximations, iterative inversion of true
  longitudes, vyatīpāta and vaidhṛta computations, and the unequal 28-nakṣatra
  system including Abhijit.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 14
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "c73394e45704085b5de3adfc20c662a5d8cd8ff24cd1a234f92d3e9bf9b80698"
---

In Chapter 14 (*Sphuṭagatyuttarādhyāya*, "Supplementary Chapter on True Motions"), Brahmagupta poses and solves advanced problems in planetary trigonometry and orbital kinematics. Opening with a series of challenges (14.1–14.6), he derives the hypotenuse (*karṇa*) and eccentric-circle (*pratimaṇḍala*) relations, defines the unequal quadrants of the eccentric orbit relative to the Earth, and gives a procedure for recovering mean longitudes iteratively from true longitudes.

Of particular mathematical significance are verses 14.23–14.26, which present rational algebraic approximations for the sine and inverse sine without consulting a sine table (*vinā jyābhiḥ*). The latter half of the chapter sets out Brahmagupta's distinctive iterative algorithm for *vyatīpāta* and *vaidhṛta* times and his detailed exposition of the traditional unequal 28-*nakṣatra* division—including the intercalary *nakṣatra* Abhijit—contrasting it with Āryabhaṭa's uniform 27-fold partition. Several verses (14.29–14.31a and 14.34–14.36) are marked as lost in Sudhākara Dvivedin's 1902 printed edition. Each **Meaning** translates the Sanskrit directly, and each **Explanation** outlines the formulas and historical context. [1]

## 14.1

### Meaning

He who computes *koṭijyā* (cosine) from the *bhuja* degrees, *bāhujyā* (sine) from the *koṭi*, *koṭi* from the *bhuja*, or *bhuja* from the *koṭi*, is a knower of true planetary motions (*sphuṭagatijña*).

### Explanation

Opens the chapter's problem list by asking how to interconvert *bhuja* (`θ`), *koṭi* (`90° − θ`), *bhujajyā* (`R sin θ`), and *koṭijyā* (`R cos θ`), including computing trigonometric values without a table.

## 14.2

### Meaning

He who, knowing the maximum equation (*paramaphala*) and the anomaly (*kendra*), computes the true hypotenuse (*sphuṭa karṇa*) from the *koṭijyā*, or the *koṭi* from the hypotenuse, or the *bāhu* from the *koṭi*, is a knower of true planetary motions.

### Explanation

Poses the inverse problem of the epicyclic/eccentric triangle: computing the geocentric distance (*karṇa*) from `koṭijyā` and maximum equation `r`, and conversely recovering `koṭijyā` and `bhujajyā` from a given *karṇa*.

## 14.3

### Meaning

He who, knowing the anomaly's *bhujajyā*, *koṭijyā*, and maximum equation (*paramaphala*), computes the hypotenuse (*karṇa*), his apogee (*svocca*), and his true equation (*svaphala*), is a knower of true planetary motions.

### Explanation

Asks for the complete determination of *karṇa*, apogee, and true equation of center from anomaly data (answered in 14.13–14.18).

## 14.4

### Meaning

He who computes the true planet from the *ahargaṇa* (*dyugaṇa*), or the *bhujajyā*, *koṭijyā*, and *phala* without sine tables (*vinā jyābhiḥ*), or the arc of the *phala* without sine tables, is a knower of true planetary motions.

### Explanation

Challenges the astronomer to evaluate sines and inverse sines algebraically without a tabular lookup (answered by the rational approximation formulas in 14.23–14.26).

## 14.5

### Meaning

He who computes true longitudes for a desired sunrise (*iṣṭaudayika*) or for the rising of Aśvinī (*aśvinyodayika*) from mean longitudes, or who determines the true longitude from the apogee/true-anomaly (*svoccasphuṭa*), is a knower of true planetary motions.

### Explanation

Tests epoch transformations (*deśāntara*, *bhujāntara*, and *cara*) for true planetary positions and the iterative recovery of mean from true longitude (answered in 14.27–14.28).

## 14.6

### Meaning

He who knows the end times of signs (*rāśi*), *tithis*, and *karaṇas* from the ends of *saṅkrāntis* (sign ingresses) of a planet, or knows the beginning and end of *vyatīpāta* and *vaidhṛta*, is a knower of true planetary motions.

### Explanation

Poses problems on transitional instants (*saṅkrānti*, *tithi*, *karaṇa*) and the exact computation of *vyatīpāta* and *vaidhṛta* spans (answered in 14.31–14.44).

## 14.7

### Meaning

The other sine (*itarajīvā*) equals the radius (*vyāsadala*) diminished by the versed sine (*utkramajyā*) of the complementary degrees (`koṭi` or `bhuja`); or from *koṭijyā* and *bhujajyā*, the other is the square root of the difference of the squares of the radius and the given sine.

### Explanation

Gives two identities relating `R sin θ` and `R cos θ`:
1. `R sin θ = R − utkramajyā(90° − θ)` (and `R cos θ = R − utkramajyā(θ)`).
2. `R sin θ = sqrt(R² − (R cos θ)²)`, and `R cos θ = sqrt(R² − (R sin θ)²)`.

## 14.8

### Meaning

Add to or subtract from the sum of the squares of the radius (*trijyā*) and the maximum-equation sine (*antyaphalajyā*) twice the *koṭijyā* multiplied by the *antyaphalajyā*—adding in Capricorn onward (*mṛgādi*) and subtracting in Cancer onward (*karkyādi*): the square root of this is the hypotenuse (*karṇa*).

### Explanation

Applies the law of cosines to the eccentric/epicyclic triangle with radius `R` and epicycle radius `r = antyaphalajyā`:
`karṇa = sqrt(R² + r² ± 2 r · |koṭijyā|)`,
with `+` in Quadrants IV and I (`270°–90°`, *mṛgādi*) and `−` in Quadrants II and III (`90°–270°`, *karkyādi*).

## 14.9

### Meaning

Take the difference between the sum of the squares of the radius and *antyaphala* (`R² + r²`) and the square of the hypotenuse (*karṇakṛti*); divide this remainder by twice the *antyaphala*: that quotient is the *koṭijyā*, and from it comes the *bāhujyā*.

### Explanation

Inverts 14.8 to recover the *koṭijyā* (cosine of anomaly) from a known *karṇa*:
`koṭijyā = |(R² + r²) − karṇa²| / (2r)`, and then `bāhujyā = sqrt(R² − koṭijyā²)`.

## 14.10

### Meaning

The center of the eccentric circle (*pratimaṇḍala*), which equals the concentric orbit (*kakṣyāmaṇḍala*) in radius, lies in space at a distance from the center of the Earth equal to the radius of its epicycle (*svoccanīcavṛtta*), in the direction of the apogee (*ucca*).

### Explanation

Defines the geometric equivalence between the epicyclic and eccentric (*pratimaṇḍala*) models: shifting the center of a circle of radius `R` by `r` toward the apogee (*mandocca* or *śīghrocca*) reproduces the exact same locus.

## 14.11

### Meaning

The true planet revolves on the circumference of the eccentric circle with mean motion—in direct order from the *mandocca* (apogee), and in reverse order from the *śīghrocca*—while the observer is situated on the Earth (at the center of the concentric circle).

### Explanation

States the kinematic law on the *pratimaṇḍala*: the planet moves uniformly on the eccentric circle, while the Earth-based observer measures its direction along the geocentric line of sight.

## 14.12

### Meaning

Because [the observer] sees the true planet on its own concentric orbit as less or greater than its mean position, the difference-result (*phalāntara*) is subtracted from or added to the mean planet.

### Explanation

Explains why the geometric parallax between the eccentric center and Earth's center produces the equation of center (*mandaphala* or *śīghraphala*) applied to the mean longitude.

## 14.13

### Meaning

From the endpoint of the *antyaphalajyā*, the *koṭi* extends upward (outward) in the first and fourth quadrants (*ādyantayoḥ padayoḥ*), and downward (inward) in the middle two quadrants (*dvitīyayoḥ*); their difference or sum then forms the *koṭi*.

### Explanation

Constructs the effective *koṭi* (`R cos θ ± r`) along the apse line in the eccentric diagram, adding `r` in Quadrants I and IV (toward apogee) and taking the difference in Quadrants II and III (toward perigee).

## 14.14

### Meaning

The sum of *koṭijyā* and *antyaphalajyā* in Capricorn onward (Quadrants IV and I), or their difference in Cancer onward (Quadrants II and III), squared and added to the square of *bāhujyā*, yields the hypotenuse (*karṇa*) upon taking the square root.

### Explanation

Expresses the eccentric hypotenuse by orthogonal coordinates:
`karṇa = sqrt((R cos θ ± r)² + (R sin θ)²)`,
algebraically equivalent to `sqrt(R² + r² ± 2r R cos θ)` in 14.8.

## 14.15

### Meaning

The first quadrant of the eccentric circle traversed by motion is greater by the maximum-equation arc (*antyaphaladhanus*); from that, half the circle (180°) diminished by it forms the second and third quadrants; and the fourth quadrant is equal to the first.

### Explanation

Divides the eccentric circle according to the lines through the Earth perpendicular to the apse line. Because the Earth is offset by `r` toward apogee, the apparent 90° and 270° lines intersect the eccentric at `90° + arcsin(r/R)` and `270° − arcsin(r/R)`.

## 14.16

### Meaning

Three signs (90°) plus the *antyaphaladhanus* is the first (quadrant boundary), nine signs (270°) minus it is the third quadrant boundary, and six (180°) and twelve (360°) signs are the second and fourth: these are the quadrants of the eccentric circle (*pratimaṇḍalapadāni*).

### Explanation

Explicitly lists the cumulative arc boundaries of the four eccentric quadrants measured from the apogee: `90° + φ_max`, `180°`, `270° − φ_max`, and `360°`.

## 14.17

### Meaning

Multiply the radius (*vyāsārdha*) by the *bhujajyā* and divide by the hypotenuse (*karṇa*); taking the arc (*cāpa*) of that quotient, subtract it from six signs (180°) in the second quadrant, add six signs in the third quadrant—

### Explanation

Converts the eccentric anomaly `θ` into the true geocentric anomaly `v` using `R sin v = (R · R sin θ) / karṇa`, then places `v` in the appropriate quadrant (continued in 14.18).

## 14.18

### Meaning

—and subtract it from a full circle (360°) in the fourth quadrant. Adding or subtracting the difference of the true planets with the planet's own *mandocca* gives the true longitude; the rest is as before.

### Explanation

Completes the quadrant reduction for `v` (`360° − v` in Quadrant IV) and combines the true anomaly with the apogee (*mandocca*) to yield the true planetary longitude.

## 14.19

### Meaning

The difference in arcminutes between the mean and true Sun (*tīkṣṇakiraṇa*) is the *bāhuphala*; the *bhujāntara* (equation-of-time correction) for the Sun and other planets, using their true daily motions (*sphuṭabhukti*), is subtractive or additive just as for the Sun.

### Explanation

Applies the *bhujāntara* correction (proportional to the Sun's equation of center in arcminutes) to every planet scaled by that planet's true daily motion.

## 14.20

### Meaning

Subtract the planet's apogee (*svocca*) from the remaining longitude (*maṇḍalaśeṣa*); the quotient upon multiplying by four (i.e., dividing by a quarter-circle) gives the anomaly quadrants (*kendrapadas*). From twenty-four (*jinaguṇa* sine-intervals), the sines are formed by elapsed, remaining, elapsed, and remaining—

### Explanation

Describes computing *kendra* and interpolating the 24-entry sine table (`24` = *jina*) directly from the unreduced fractional *maṇḍalaśeṣa* numerator and denominator (*cheda*) without first converting to signs, degrees, and minutes.

## 14.21

### Meaning

—using quarters of the divisor (*chedacaturthīśaiḥ*), taking elapsed, remaining, elapsed, and remaining, and likewise the *koṭi*; as before, the *bhujaphala* of the Sun and Moon and the *mandaphala* of Mars (*bhūbhṛt*) and the other planets are obtained.

### Explanation

Applies the direct *cheda*-scaled sine and cosine interpolation to compute the *mandaphala* of the Sun, Moon, and star-planets.

## 14.22

### Meaning

Multiply the divisor (*cheda*) by the arcminutes of the equation-arc (*phalacāpa*) and divide by the arcminutes of a circle (`21,600'`); subtracting or adding this quotient to the remaining longitude (*maṇḍalaśeṣa*) as before makes the planet true.

### Explanation

Converts the angular *mandaphala* back into the *cheda* denominator units (`phalacāpa × cheda / 21600`) so the correction can be applied directly before final sexagesimal reduction.

## 14.23

### Meaning

From the *bhuja* and *koṭi* degrees and half the circle (180°), diminished by the [printed term *aṣṭacaturbhanagona*], divided by 10,125 (*pañcadvīndukhacandra*) and multiplied by the radius (*vyāsadala*)—

### Explanation

Gives Brahmagupta's rational approximation for the sine and cosine without a sine table (`vinā jyābhiḥ`, completed in 14.24). The standard algebraic formula (matching the inverse rule in 14.25–14.26) is:
`sin θ ≈ R · θ(180 − θ) / [10125 − θ(180 − θ) / 4] = 4R · θ(180 − θ) / [40500 − θ(180 − θ)]`.
(Note: *aṣṭacaturbhanagonaiḥ* in the 1902 printed edition appears to reflect a manuscript corruption of the subtracted quarter-product term, such as *āptacaturbhāgonaiḥ*, `θ(180 − θ)/4`.)

## 14.24

### Meaning

—those two sines, multiplied by the maximum-equation sine (*paramaphalajyā*) [and divided by the radius], give their two *phalas* without sine tables; the radius of the epicycle (*svoccanīcavṛtta-vyāsārdha*) is the maximum-equation sine (*paramaphalajīvā*).

### Explanation

Completes the table-free computation of the equation of center by scaling the rational sine/cosine values of 14.23 by the epicycle radius `r = paramaphalajīvā`.

## 14.25

### Meaning

Multiply the desired sine (*iṣṭajyā*) by 10,125 (*pañcakayamalaikaśūnyacandramasaḥ*) and divide by the radius increased by one-fourth of the desired sine (`R + iṣṭajyā / 4`); the quotient—

### Explanation

Begins the table-free inverse-sine (*arcsin*) formula by solving `jyā = R · x / (10125 − x/4)` for `x = θ(180 − θ)`:
`x = (10125 × jyā) / (R + jyā / 4)`.

## 14.26

### Meaning

—subtracted from the square of ninety (`90² = 8100`), taking the square root, and subtracting that from ninety leaves the degrees and minutes of the arc: thus the arc of a desired sine is obtained without sine tables (*vinā jyābhiḥ*).

### Explanation

Completes the inversion of 14.25. Using the identity `θ(180 − θ) = 90² − (90 − θ)²`, the arc is recovered as:
`θ = 90° − sqrt(8100 − (10125 × jyā) / (R + jyā / 4))`.

## 14.27

### Meaning

For desired-sunrise longitudes (*iṣṭaudayika*), the *bhujāntara* is like the Sun's using the difference in arcminutes between true and mean longitudes; for Aśvinī-sunrise longitudes (*aśvinyodayika*), there is no correction by one's own *caraprāṇas* (ascensional difference), and one's own *phala* is like the Sun's.

### Explanation

Specifies how the equation-of-time (*bhujāntara*) and *caraphala* corrections apply under local sunrise vs. sidereal Aśvinī-sunrise epochs.

## 14.28

### Meaning

Subtracting from the apogee (*svocca*), computing the *phala* as before, and applying it with reversed sign (additive for subtractive, subtractive for additive) repeatedly in the case of recovering a lost mean from a true planet (*anaṣṭaspaṣṭa*), yields the fixed mean longitude (*niścalo madhyaḥ*).

### Explanation

Answers 14.5 via fixed-point iteration: starting from `λ_mean^(0) = λ_true`, compute `phala(λ_mean^(n))` and set `λ_mean^(n+1) = λ_true ∓ phala(λ_mean^(n))` until convergence.

## 14.29

### Meaning

[This verse is missing on page 247 of the printed edition.]

### Explanation

Marks a lacuna in Sudhākara Dvivedin's 1902 edition; from the chapter's problem list (14.6), verses 14.29–14.31a addressed the determination of *rāśi* (*saṅkrānti*), *tithi*, and *karaṇa* endpoints.

## 14.30

### Meaning

[This verse is missing on page 247 of the printed edition.]

### Explanation

Continuation of the textual lacuna on page 247 of the 1902 printed edition.

## 14.31

### Meaning

[The first half is missing on page 247 of the printed edition.] ...by the *ghaṭikās* obtained from sixty times [the remaining arc] divided by the difference of the daily motions of the Sun and Moon.

### Explanation

The surviving second half gives the standard *ghaṭikā* conversion `(remaining_arc × 60) / (v_Moon − v_Sun)` for *tithi* and *karaṇa* endpoints.

## 14.32

### Meaning

For as long as a planet standing at a sign ingress (*saṅkrānti*) produces a mixed effect, people avoid the beginning and end of an observance (*iṣṭi*).

### Explanation

Notes the finite angular radius of the solar/planetary disk crossing a sign boundary (*saṅkrānti-puṇyakāla*), during which the disk lies simultaneously in two signs.

## 14.33

### Meaning

When the sum of the Sun and Moon equals half a circle (180°), while they are in opposite *ayanas* (courses) and the declinations (*apakrama*) of the Sun and Moon are equal in magnitude, that *vyatīpāta* is destructive like a mixture of equal parts of honey and ghee.

### Explanation

Defines *vyatīpāta* geometrically (`δ_Sun = δ_Moon` in magnitude, with `λ_Sun + λ_Moon ≈ 180°` in opposite *ayanas*, i.e., one increasing and one decreasing in declination) and notes its traditional characterization as inauspicious in ritual astrology.

## 14.34

### Meaning

[This verse is missing on page 249 of the printed edition.]

### Explanation

Marks a lacuna in Sudhākara Dvivedin's 1902 edition; from the surrounding context (14.33 and 14.37), verses 14.34–14.36 treated the definition of *vaidhṛta* (`λ_Sun + λ_Moon ≈ 360°`) and the preliminary true declination calculation.

## 14.35

### Meaning

[This verse is missing on page 249 of the printed edition.]

### Explanation

Continuation of the textual lacuna on page 249 of the 1902 printed edition.

## 14.36

### Meaning

[This verse is missing on page 249 of the printed edition.]

### Explanation

Continuation of the textual lacuna on page 249 of the 1902 printed edition.

## 14.37

### Meaning

*Vyatīpāta* occurs when the two declinations have the same direction (same hemisphere); *vaidhṛta* occurs when they have opposite directions. When the directions differ, the Moon's declination is reckoned as greater or smaller (relative to the Sun's).

### Explanation

Distinguishes the two *pāta* yogas by declination sign: `δ_Moon = +δ_Sun` (same hemisphere, `λ_S + λ_M ≈ 180°`) for *vyatīpāta*, and `δ_Moon = −δ_Sun` (opposite hemispheres, `λ_S + λ_M ≈ 360°`) for *vaidhṛta*.

## 14.38

### Meaning

When, in Aries or Libra onward (Quadrants I or III), the Moon's declination is less than the Sun's declination, the *pāta* is yet to come (*eṣya*); if greater, it is past (*atīta*); the reverse holds in Cancer or Capricorn onward (Quadrants II or IV).

### Explanation

Because `|δ_Moon|` increases with longitude in Quadrants I and III (*meṣatulādau*) and decreases in Quadrants II and IV (*karkamakarādau*), comparing `|δ_Moon|` with `|δ_Sun|` immediately determines whether equality occurs in the future or already occurred in the past.

## 14.39

### Meaning

The sum of the two declinations if of opposite directions, or their difference if of the same direction, in *vyatīpāta*; and their sum if of the same direction, or their difference if of opposite directions, in *vaidhṛta*: this is the first quantity (*prathama*).

### Explanation

Computes the signed declination discrepancy `R_1` at the reference instant:
- For *vyatīpāta* (target `δ_Moon = δ_Sun`): `|δ_Moon − δ_Sun|`.
- For *vaidhṛta* (target `δ_Moon = −δ_Sun`): `|δ_Moon + δ_Sun|`.

## 14.40

### Meaning

In the same way, the second quantity (*dvitīyarāśi*) is formed with the planets increased or diminished by their own motions over a desired number of *nāḍikās* (*ghaṭikās*); if both quantities are alike future or alike past, take their difference—

### Explanation

Evaluates the declination discrepancy `R_2` at a trial offset `Δt` (`iṣṭanāḍikā`) in the direction of the event (backward if past, forward if future), preparing the secant-method interpolation in 14.41.

## 14.41

### Meaning

—otherwise (if one is past and one future), their sum is the divisor (*cheda*) of the product of the desired *ghaṭikās* and the first quantity; by the resulting *ghaṭikās*, the middle instant (*madhya*) of both (*vyatīpāta* and *vaidhṛta*) is found according to the state of the first quantity.

### Explanation

Applies linear interpolation over the interval `iṣṭaghaṭikā`:
`t_mid = iṣṭaghaṭikā × R_1 / |R_1 ∓ R_2|`,
using the difference if `R_1` and `R_2` lie on the same side of the zero-crossing and the sum if they bracket it.

## 14.42

### Meaning

Iterating (*asakṛt*) with the instantaneous planets adjusted by their results for the desired *ghaṭikās* as before, the first quantity serves as the divisor of half the sum of the angular diameters (of the Sun and Moon) in arcminutes (*pramāṇayogārdha*).

### Explanation

Refines `t_mid` iteratively until `R_1 = 0` (`|δ_Moon| = |δ_Sun|`), and uses the rate of change of declination separation over `iṣṭaghaṭikā` to find the half-duration from the sum of the solar and lunar radii `(D_Sun + D_Moon) / 2`.

## 14.43

### Meaning

Multiplying by the desired *ghaṭikās* and iterating gives the *nāḍikās* for the beginning and end (*ādyantau*); this derivation of *vyatīpāta* and *vaidhṛta* is not found in treatises other than the *Brāhma* (*Brāhmasphuṭasiddhānta*).

### Explanation

Computes the exact start and end times of the *pāta* (`t_mid ∓ half_duration`) by iteration, and asserts the originality of this geometric treatment in the *Brāhmasphuṭasiddhānta*.

## 14.44

### Meaning

As long as the Sun's disk remains on the same path (declination band) within the declination of the Moon's disk, so long does that effect (*phala*) last; in the absence of that overlap, there is no such effect.

### Explanation

States the physical duration criterion for *vyatīpāta* and *vaidhṛta*: the phenomenon persists while the declination bands spanned by the finite disks of the Sun and Moon overlap.

## 14.45

### Meaning

Because the declinations of a planet are equal to the orbits (*kakṣā*) of its *mandapātas* (apsides/nodes), one should not posit a separate orbit for them, nor for the *śīghra* (*calāt*) apart from the primary orbit.

### Explanation

Clarifies that planetary declinations and latitudes arise on the single inclined orbital circle rather than from separate concentric spheres for the apogee or *śīghrocca*.

## 14.46

### Meaning

What was taught in the *Pauliśa*, *Romaka*, *Vāsiṣṭha*, *Saura*, and *Paitāmaha* treatises regarding the computation of *nakṣatras* was not taught by Āryabhaṭa; therefore it is stated here.

### Explanation

Introduces the unequal-span 28-*nakṣatra* system (inherited from the five older *siddhāntas* and *Vedāṅga*/*Saṃhitā* traditions), explicitly contrasting it with Āryabhaṭa's uniform 27-fold division (`800'` per *nakṣatra*).

## 14.47

### Meaning

Six *nakṣatras* are of one-and-a-half spans (*adhyardha*), six are of half spans (*ardha*), fifteen have equal spans (*samabhoga*), and one is Abhijit (one in Hari/nine).

### Explanation

Partitions the 28 *nakṣatras* by span weight relative to the standard *nakṣatra* arc `x` (`790' 35"`): `6 × 1.5x + 6 × 0.5x + 15 × 1x = 27x`, with the remaining arc of the 21,600' circle assigned to Abhijit (`254' 15"`).

## 14.48

### Meaning

The six [one-and-a-half-span *nakṣatras*] are Pauṣṇa (Revatī), Āditya (Punarvasu), Viśākhā, Mūlapada/Aśvinī, the Uttaras, and Vaiśvadeva; and the six [half-span *nakṣatras*] are Jyeṣṭhā, Bharaṇī, Svātī, Ārdrā, Vāruṇa (Śatabhiṣak), and Āśleṣā.

### Explanation

Lists the six *adhyardha* (1.5×) and six *ardha* (0.5×) *nakṣatras* as transmitted in the printed verse. (In the standard *Garga*/*Paitāmaha* list, the six 1.5× *nakṣatras* are Rohiṇī, Punarvasu, Uttaraphalgunī, Viśākhā, Uttarāṣāḍhā, and Uttarabhādrapadā, while the six 0.5× *nakṣatras* match Jyeṣṭhā, Bharaṇī, Svātī, Ārdrā, Śatabhiṣak, and Āśleṣā.)

## 14.49

### Meaning

Fifteen are not named here (having equal span), and one is Abhijit, whose *nakṣatra* span is stated separately; because that *nakṣatra* is difficult to grasp for those of dull intellect.

### Explanation

Notes that the remaining 15 *nakṣatras* have the unit span `1x`, while Abhijit's irregular residual span makes the 28-fold system harder to compute than the uniform 27-fold scheme.

## 14.50

### Meaning

For the one-and-a-half-span, half-span, and equal-span *nakṣatras*, the Moon's mean daily motion in arcminutes multiplied respectively by one-and-a-half, one-half, and one gives their *nakṣatra* spans in arcminutes; the sum of those—

### Explanation

Sets the standard unit span `x` equal to the Moon's mean daily motion (`790' 35"`), giving `1,185' 52.5"` for the six *adhyardha* *nakṣatras*, `395' 17.5"` for the six *ardha* *nakṣatras*, and `790' 35"` for the fifteen equal *nakṣatras*.

## 14.51

### Meaning

—subtracted from the arcminutes of a circle (`21,600'`), leaves as remainder the span of Abhijit; or, the revolutions of the Moon multiplied by twenty-seven (`trinavaguṇāḥ`) are subtracted from the *kalpa* days: whatever remains—

### Explanation

Computes Abhijit's residual arc `21,600' − 27 × 790' 35" ≈ 254' 15"`, and gives the exact *kalpa*-day equivalent `K_kalpa − 27 × R_Moon` (`1,577,916,450,000 − 27 × 57,753,300,000 = 18,577,350,000`).

## 14.52

### Meaning

—divided by the Moon's revolutions gives the daily duration (*dinabhoga*) of Abhijit. Within a *nakṣatra* span, the elapsed and remaining portions divided by the planet's daily motion give the elapsed and remaining days.

### Explanation

Dividing `(K_kalpa − 27 × R_Moon)` by `R_Moon` gives Abhijit's duration in civil days (`≈ 0.32167` days, corresponding to `≈ 254.30'` of lunar motion), and dividing elapsed or remaining arc in any *nakṣatra* by a planet's daily motion gives the time spent in or remaining in that *nakṣatra*.

## 14.53

### Meaning

The *nakṣatra* effects in auspicious journeys (*maṅgalayātrā*) were declared by *saṃhitā* authors without Abhijit; those calculators who have not stated its portion are merely *saṃhitā* reciters.

### Explanation

Critiques astrological writers who use *nakṣatra* durations in *muhūrta* and travel treatises without accounting mathematically for Abhijit's fractional span.

## 14.54

### Meaning

Because in the *saṃhitās* too these are described in terms of one-and-a-half spans, etc., and with remaining portions, therefore this computation is not that taught by Āryabhaṭa.

### Explanation

Reiterates that the unequal-span system belongs to the pre-Āryabhaṭan *siddhānta* and *saṃhitā* tradition rather than Āryabhaṭa's uniform 27-*nakṣatra* scheme.

## 14.55

### Meaning

This fourteenth chapter, the Supplementary Chapter on True Motions (*Sphuṭagatyuttara*), consists of fifty-four *āryā* verses; by this method one should infer other questions.

### Explanation

The colophon concludes Chapter 14; the printed edition numbers fifty-five verse entries (including the lacuna markers for missing verses on pages 247 and 249).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
