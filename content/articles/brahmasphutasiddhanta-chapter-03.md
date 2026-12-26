---
title: "Brahmasphutasiddhanta — Chapter 3"
excerpt: >-
  An English translation and mathematical explanation of all fifty-five verses of
  Chapter 3 (Tripraśnādhikāra) of Brahmagupta's Brahmasphutasiddhanta, covering
  cardinal direction determination, gnomon shadows, terrestrial latitude,
  ascensions, the ascendant (lagna), and diurnal altitude-time calculations.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 3
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "a65afb72a7edeb451a4198ef782f86f0e17d10f9b994410d1ce729ce93d266ba"
---

Chapter 3 (*Tripraśnādhikāra*, "Section on the Three Problems of Direction, Place, and Time") develops the spherical astronomy of the diurnal sky and gnomon measurements. Beginning on a leveled observation surface with a twelve-*aṅgula* vertical gnomon (*śaṅku*), Brahmagupta explains how to establish the true east-west and north-south meridian lines from two or three shadow tips while correcting for the Sun's changing declination (*krānti*) over the course of the day.

He then relates shadow length and equinoctial noon shadow (*viṣuvacchāyā*) to local terrestrial latitude (*akṣa*), derives the rising times (*udayaprāṇas*) of the twelve zodiacal signs for computing the rising sign (*lagna*) and elapsed daytime, and gives both direct and inverse trigonometric solutions connecting solar altitude (*śaṅku*), zenith-distance sine (*dṛgjyā*), prime-vertical transit, azimuth (*agrā*), and solar longitude. Each **Meaning** translates the Sanskrit directly, and each **Explanation** outlines the underlying spherical geometry. [1]

## 3.1

### Meaning

On the east-west circle, the point where the afternoon shadow meets the circle (of the morning shadow) gives the western-to-eastern line, and the other gives the eastern point; from the midpoint of the shadow-motion line, adjusting for the change in declination, the true east-west line is established relative to the gnomon base (*śaṅkutala*).

### Explanation

Using a vertical gnomon centered in a circle on a leveled floor, two equal shadows before and after noon define two points on the circle. Their chord approximates the east-west line, which must be shifted slightly north or south to account for the Sun's shift in declination between morning and afternoon.

## 3.2

### Meaning

Where the two perpendicular lines bisecting the two "fish-figures" (*matsya*) formed from three shadow-tips intersect—within the same solar hemisphere—there lies the south or north direction from the gnomon base (south when in northern declination, and north when south of the gnomon base).

### Explanation

By marking three shadow-tips at different times of day and drawing intersecting arcs (*matsya*, vesica piscis) between adjacent pairs, the intersection of their perpendicular bisectors locates the center of the shadow-tip circle (which is offset north or south due to declination).

## 3.3

### Meaning

A circle centered at the intersection of those perpendiculars with radius reaching the shadow-tips traces the shadow-tip path (*chāyāgra-bhrama-rekhā*); the segment between the midday shadow-tip and the gnomon base is north or south, giving the meridian line and the gnomon-circle intersection.

### Explanation

Because three non-collinear shadow-tips approximately lie on a circle (approximating the conic-section shadow curve over short intervals), its center lies on the true meridian passing through the gnomon foot, establishing the north-south axis.

## 3.4

### Meaning

On the shadow circle, the Sun's amplitude (*arkāgrā*) is the solar *agrā* multiplied by the shadow hypotenuse and divided by the radius (*vyāsadala*); the sum or difference of this and the equinoctial shadow (which always points south in northern latitudes) is the shadow's north-south *bhuja* (offset from the east-west line).

### Explanation

Let *A* = (*R* sin δ) / cos φ be the Sun's rising amplitude on the celestial sphere, *K* the shadow hypotenuse (*chāyākarṇa*), and *s₀* the noon equinoctial shadow. Scaling *A* to the ground plane gives *a* = (*A × K*) / *R*. Combining *a* with *s₀* (which lies due north of the gnomon, corresponding to southern *viṣuvacchāyā* direction conventions) yields the shadow-tip's north-south coordinate (*bhuja*) relative to the east-west line passing through the gnomon foot.

## 3.5

### Meaning

The gnomon (length 12) or the square root of the difference between the squares of the shadow and its north-south *bhuja*—no, the east-west coordinate is the square root of the difference between the squares of the shadow and the *bhuja*; and the difference between the east-west shadow-tip coordinate and the *bhuja* line gives the *koṭi*.

### Explanation

Since the horizontal shadow length *s* has components (*x*, *y*) where *y* is the north-south *bhuja*, the east-west projection (*koṭi*) is *x* = √(*s*² − *y*²).

## 3.6

### Meaning

Having fixed the cardinal directions at the center of the circle from the shadow-tip, as the Sun moves eastward/westward along its course, the shadow-tip revolves in the opposite direction.

### Explanation

Because light travels in straight lines through the gnomon tip, the shadow moves from west to east as the Sun moves from east to west, and northward when the Sun moves southward.

## 3.7

### Meaning

From the gnomon (12) and the equinoctial shadow (or colatitude sine *lambaka* and latitude sine *akṣajyā*), the square root of the sum of their squares is the equinoctial hypotenuse (*viṣuvatkarṇa*) at the equinox, and the shadow hypotenuse (*chāyākarṇa*) at any other time (or *R* for *lambaka* and *akṣajyā*).

### Explanation

In the right triangle formed by the 12-*aṅgula* gnomon (*g* = 12) and horizontal shadow (*s*), the hypotenuse is *K* = √(12² + *s*²). At the equinoxes, *K₀* = √(12² + *s₀*²); on the celestial sphere, *R* = √((*R* cos φ)² + (*R* sin φ)²).

## 3.8

### Meaning

The altitude sine (*unnatajīvā*, *mahāśaṅku*) is the *koṭi* (vertical leg), the shadow or zenith-distance sine (*dṛgjyā*) is the *bhuja* (horizontal leg)—or the zenith-angle sine (*natajyā*)—and the hypotenuse is the radius (*vyāsārdha*) in the celestial sphere, or the shadow hypotenuse in the shadow circle.

### Explanation

Establishes the similar-triangle correspondence between the gnomon shadow triangle (legs 12 and *s*, hypotenuse *K*) and the celestial altitude triangle (legs *R* sin *a* and *R* cos *a* = *R* sin *z*, hypotenuse *R*).

## 3.9

### Meaning

Multiply the squares of the gnomon and the shadow (at equinox) by the square of the radius (*trijyā*) and divide by the sum of their squares; the square roots of the quotients are the colatitude sine (*lambajyā*) and latitude sine (*akṣajyā*) for that locality, whose arcs are colatitude and latitude (*palabhāga*).

### Explanation

Equivalently, (*R* cos φ)² = (12² × *R*²) / (12² + *s₀*²) and (*R* sin φ)² = (*s₀*² × *R*²) / (12² + *s₀*²), giving the sine of colatitude and sine of latitude from the equinoctial noon shadow *s₀*.

## 3.10

### Meaning

Or multiply the radius separately by the gnomon (12) and by the equinoctial shadow, and divide each by the equinoctial hypotenuse (*viṣuvatkarṇa*): this directly gives the latitude sine (*akṣajyā*) and the colatitude sine (*lambajyā*), from which the latitude and colatitude degrees are obtained.

### Explanation

This avoids squaring large radii:
*R* cos φ = (12 × *R*) / *K₀*, and *R* sin φ = (*s₀* × *R*) / *K₀*.

## 3.11

### Meaning

On any day (outside the equinox), multiplying the gnomon and the noon shadow separately by the radius and dividing by the shadow hypotenuse yields the altitude sine (*mahāśaṅku*) and zenith-distance sine (*dṛgjyā*); or multiplying the zenith-distance sine and altitude sine by the shadow and dividing by 12 gives the other pair.

### Explanation

For any noon (or general) shadow *s* and hypotenuse *K* = √(12² + *s*²):
*R* cos *z* = (12 × *R*) / *K*, and *R* sin *z* = (*s* × *R*) / *K*.

## 3.12

### Meaning

Subtracting the square of the resulting sine from the square of the radius and taking the square root gives the complementary sine (*dṛgjyā* or *śaṅku*); in all cases, the degrees of altitude (*unnata*) and zenith distance (*nata*) are found thus from their sines.

### Explanation

Uses the Pythagorean identity (*R* cos *z*)² + (*R* sin *z*)² = *R*² and inverse sine interpolation to find the solar zenith distance *z* and altitude *a* = 90° − *z*.

## 3.13

### Meaning

At midday, the sum or difference of the zenith-distance degrees (*natāṃśa*) and the Sun's declination (*krānti*)—depending on whether the Sun is in the Aries-to-Virgo (*kriyādi*) or Libra-to-Pisces (*tulādi*) half—gives the terrestrial latitude when the shadow falls south or north respectively.

### Explanation

At local noon, latitude φ = *z* + δ when the Sun is north of the equator and the shadow falls north (Sun south of zenith), φ = δ − *z* when the Sun is north of the zenith (shadow falls south), and φ = *z* − |δ| when the Sun is south of the equator.

## 3.14

### Meaning

Take the sines of 30°, 60°, and 90° (end of Aries, Taurus, and Gemini), compute their day-radii (*svāhorātrārdha*) and half ascensional differences (*caradalaprāṇas*) as taught before, and subtract each from the next below it to obtain the three *carakhaṇḍas* (differences of ascensional difference).

### Explanation

Computes the three *carakhaṇḍas* Δ*c*₁, Δ*c*₂, Δ*c*₃ (for 0°–30°, 30°–60°, and 60°–90° of the ecliptic), which adjust the equatorial rising times of Aries, Taurus, and Gemini to the observer's local horizon.

## 3.15

### Meaning

Multiply the sines of 30°, 60°, and 90° by the cosine of 24° (*mithunāntarāśi* / colatitude of obliquity = day-radius at the end of Gemini) and divide by their respective day-radii (*kriyādi-ahorātradala*); the differences of the inverse arcs of those sines are the right-ascensional rising times at Laṅkā (*laṅkodayaprāṇāḥ*).

### Explanation

In spherical trigonometry, the right ascension α of ecliptic longitude λ satisfies sin α = (sin λ cos ε) / cos δ. Multiplying by *R* gives *R* sin α = (*R* sin λ × *R* cos 24°) / *r(λ)*, where *r(λ)* = *R* cos δ. Taking arcs at λ = 30°, 60°, and 90° and differencing yields the rising times of Aries (1670 *prāṇas*), Taurus (1795 *prāṇas*), and Gemini (1935 *prāṇas*) at the terrestrial equator (Laṅkā), summing to 5400 *prāṇas* = 90°!

## 3.16

### Meaning

Alternatively, from the square of the sine of longitude subtract the square of the sine of declination. Multiply the square root of the difference by the radius and divide by the radius of the daily circle. Take the differences between the arcs obtained.

### Explanation

Uses the equivalent cosine relation cos α = cos λ / cos δ (or sin α derived from √(*R*² sin²λ − *R*² sin²δ) × *R* / (*R* cos δ)), since sin²λ − sin²δ = sin²λ (1 − sin²ε) = sin²λ cos²ε.

## 3.17

### Meaning

Subtracting and adding the *carakhaṇḍas* (ascensional differences) in direct and reverse order to the equatorial rising times gives the local rising times (*svodayaprāṇas*) of the signs from Aries onward; and in reverse order they give the nocturnal/setting times.

### Explanation

For northern latitudes:
- Aries, Taurus, Gemini: *L₁* − Δ*c*₁, *L₂* − Δ*c*₂, *L₃* − Δ*c*₃
- Cancer, Leo, Virgo: *L₃* + Δ*c*₃, *L₂* + Δ*c*₂, *L₁* + Δ*c*₁
- Libra, Scorpio, Sagittarius: *L₁* + Δ*c*₁, *L₂* + Δ*c*₂, *L₃* + Δ*c*₃
- Capricorn, Aquarius, Pisces: *L₃* − Δ*c*₃, *L₂* − Δ*c*₂, *L₁* − Δ*c*₁.

## 3.18

### Meaning

Multiply the remaining unelapsed arcminutes of the Sun's current sign by the local rising time (*svodaya*) of that sign and divide by 1,800 (the arcminutes in one sign): subtract this *prāṇa* interval (the Sun's remaining rising *prāṇas*) from the given *prāṇas* elapsed since sunrise.

### Explanation

To find the ascendant (*lagna*) at *T* *prāṇas* after sunrise: first subtract the time required for the remaining portion of the Sun's current sign to cross the eastern horizon: *t_rem* = ((1800' − *θ_Sun*) × *U_sign*) / 1800.

## 3.19

### Meaning

Having cast off the Sun's unelapsed sign-portion, successively subtract the local rising times of the following zodiacal signs from the remaining *prāṇas* as many times as whole signs can be subtracted; add that count of whole signs (to the end of the Sun's sign).

### Explanation

Counts whole zodiacal signs *U_k* that rise completely within the remaining time *T* − *t_rem*, advancing the ecliptic sign counter by one sign per subtraction.

## 3.20

### Meaning

Multiply the unsubtractable remainder of *prāṇas* by 30° and divide by the rising time of the next sign (which could not be subtracted in full); adding these degrees and minutes to the accumulated signs from Aries yields the ascendant (*lagna*).

### Explanation

Interpolates linearly within the currently rising sign: fractional degrees = (30 × *rem_prāṇas*) / *U_next*, giving the exact eastern horizon longitude (*lagna*).

## 3.21

### Meaning

Conversely, when the ascendant (*lagna*) is given to find time elapsed since sunrise: multiply the elapsed arcminutes of the rising sign (*lagna*) by its local rising time and divide by 1,800 (*gṛhakalā*) to obtain *prāṇas*; and similarly set aside the *prāṇas* of the unelapsed part of the Sun's sign.

### Explanation

Inverts the *lagna* algorithm (Verses 3.18–3.20) to recover elapsed *prāṇas* from sunrise given both the Sun's longitude and the *lagna*.

## 3.22

### Meaning

Add together the *prāṇas* of the elapsed part of the *lagna* sign, the *prāṇas* of the unelapsed part of the Sun's sign, and the local rising times of all intervening whole signs between the Sun's sign and the *lagna*'s sign (counting forward from Aries/Sun).

### Explanation

Total elapsed time *T* = *t_Sun_rem* + Σ *U_intervening* + *t_lagna_elapsed* (in *prāṇas*, convertible to *ghaṭikās* by dividing by 360).

## 3.23

### Meaning

Multiply the extra arcminutes (where the Sun itself moves forward during the elapsed daytime) by the sign's rising time and divide by 1,800, and add or refine iteratively in the *prāṇas* until the elapsed time converges (*asakṛt*).

### Explanation

Because the Sun moves eastward along the ecliptic between sunrise and the target moment, Brahmagupta advises iterating once using the Sun's instantaneous position for high precision.

## 3.24

### Meaning

Before sunrise, or when the *lagna* falls behind the Sun's elapsed sign by subtracting the query *prāṇas*, proceed in reverse; or adjusting the Sun backward until it equals the *lagna* gives the time before sunrise.

### Explanation

Extends the *lagna*–time conversion to instants before sunrise (or nocturnal hours using the descendant / setting point).

## 3.25

### Meaning

From the elapsed or remaining *prāṇas* of daytime, subtract or add the *caradala* *prāṇas* in the northern or southern hemisphere respectively (to measure hour-angle from the equinoctial horizon), and compute the sine of that arc multiplied by the day-radius (*svāhorātrārdha*).

### Explanation

This begins the derivation of solar altitude (*śaṅku*) from elapsed time *t*:
1. Convert elapsed daytime *t* to equatorial angle from the six-o'clock circle (*unmaṇḍala*): *θ_u* = *t* − *c* (northern declination) or *t* + *c* (southern declination), where *c* is *caradala*.

## 3.26

### Meaning

Divide that product by the radius (*trijyā*), add or subtract the earth-sine (*kṣitijā*, added in northern declination and subtracted in southern) to obtain the *cheda* (height-sine above the horizon along the diurnal circle); multiplying the *cheda* by the colatitude sine (*avalambaka*) and dividing by the radius yields the altitude sine (*śaṅku*).

### Explanation

Continues the classic Indian *śaṅku* formula:
2. *cheda* = (*r* × sin *θ_u*) / *R* ± *kṣitijā* = *R* sin *a* / cos φ.
3. *śaṅku* (*R* sin *a*) = (*cheda* × *R* cos φ) / *R*.

## 3.27

### Meaning

The square root of the difference between the square of the radius and the square of the altitude sine (*śaṅku*) is the zenith-distance sine (*dṛgjyā*).

### Explanation

Computes *R* sin *z* = *R* cos *a* = √(*R*² − (*R* sin *a*)²).

## 3.28

### Meaning

Multiply the zenith-distance sine (*dṛgjyā*) by 12 and divide by the altitude sine (*śaṅku*) to obtain the gnomon shadow; or multiply the radius by the equinoctial hypotenuse and divide by the *cheda* (*vyāsārdha* × *viṣuvatkarṇa* / *cheda*) to obtain the shadow hypotenuse (*karṇa*).

### Explanation

By similar triangles:
- Shadow *s* = (12 × *R* sin *z*) / (*R* sin *a*).
- Hypotenuse *K* = (12 × *R*) / (*R* sin *a*) = (*R* × *K₀*) / *cheda*, since *R* sin *a* = (*cheda* × 12) / *K₀*.

## 3.29

### Meaning

Alternatively, multiply the radius by twelve and divide by the *śaṅku* to get the hypotenuse. Adjust the sine by the sine of the loss or gain of daylight, adding or subtracting according to the half of the year beginning in Aries or Libra.

### Explanation

The first rule concerns a gnomon twelve units high. The second introduces the corrected sine that enters the proportion in the next verse.

## 3.30

### Meaning

Alternatively, multiply that sine by the radius of the daily circle and divide by the full radius to get the *cheda*. Find the *śaṅku* and the rest as before. For the next method take the product of the sine and the radius of the daily circle as the divisor.

### Explanation

Call the product P and the full radius R. The first calculation gives P/R. The second carries P itself into 3.31.

## 3.31

### Meaning

Divide the square of the radius by that product and multiply by the equinoctial hypotenuse to obtain the hypotenuse. Alternatively, multiply the product by the sine of colatitude and divide by the square of the radius to obtain the *śaṅku*.

### Explanation

The same product appears in the denominator for the hypotenuse and in the numerator for the altitude sine. This agrees with the inverse relation between the two in 3.29.

## 3.32

### Meaning

Or multiplying the *cheda* by 12 (or the solar *guṇa*) and dividing by the product of the radius and equinoctial hypotenuse gives the *śaṅku*; subtracting the square of 12 from the square of the shadow hypotenuse and taking the square root gives the shadow.

### Explanation

Since *K*² = 12² + *s*², once *K* is known, *s* = √(*K*² − 12²).

## 3.33

### Meaning

When the query *prāṇas* elapsed are fewer than the *caradala* *prāṇas* (in northern declination, i.e., before the Sun reaches the *unmaṇḍala*), subtract the sine of (*caradala* − *t*) scaled by *r/R* from the earth-sine (*kṣitijā*) to obtain the *cheda* as explained before.

### Explanation

When the Sun has northern declination, it rises *caradala* *prāṇas* before crossing the six-o'clock circle (*unmaṇḍala*). During that early morning interval (*t* < *c*), the horizontal displacement below the *unmaṇḍala* reduces the earth-sine rather than adding to it: *cheda* = *kṣitijā* − (*r* × *R* sin(*c* − *t*)) / *R*.

## 3.34

### Meaning

The day-radius (*svāhorātrārdha*) increased (north) or diminished (south) by the earth-sine (*kṣitijā*) gives the noon height-sine (*dyudalāntyā* / *antyā*); and the radius increased or diminished by the *carajyā* (*kṣayavṛddhijyā*) gives the *antyā* scaled to the celestial equator (*trijyā*-normalized *antyā*).

### Explanation

Defines the *antyā* (the maximum diurnal-circle height-sine at local noon):
- *dyudalāntyā* = *r* ± *kṣitijā* = *R* cos δ (1 ± tan δ tan φ)
- *trijyā-antyā* = *R* ± *carajyā* = *R* (1 ± tan δ tan φ).

## 3.35

### Meaning

Dividing the *dyudalāntyā* by the *cheda* and multiplying by the noon shadow hypotenuse (*dinārdhakarṇa*) gives the instantaneous shadow hypotenuse (*karṇa*); or dividing the *trijyā-antyā* by the *trijyā*-scaled *cheda* and multiplying by the noon hypotenuse gives the shadow hypotenuse.

### Explanation

Since *śaṅku* is proportional to *cheda* and *K* = 12*R* / *śaṅku*, the ratio of instantaneous hypotenuse *K* to noon hypotenuse *K_noon* equals the ratio of *antyā* to *cheda*: *K* = (*antyā* / *cheda*) × *K_noon*.

## 3.36

### Meaning

Multiplying the square of the radius by the equinoctial hypotenuse and dividing by the product of the day-radius and the shadow hypotenuse yields the *cheda* (in northern declination, or *R* sin *a*-scaled term).

### Explanation

Begins the inverse problem: recovering the *cheda* (and hence time of day) from an observed shadow hypotenuse *K*.

## 3.37

### Meaning

From the *cheda* minus or plus the earth-sine (*kṣitijā* / *kṣayavṛddhijyā*), take the inverse sine scaled by the day-radius (or radius), and add or subtract the *caraprāṇas* (in northern or southern declination respectively) to obtain the *prāṇas* elapsed in the forenoon or remaining in the afternoon.

### Explanation

Inverts Verses 3.25–3.26:
1. From observed *K*, compute *śaṅku* = 12*R* / *K* and *cheda* = (*śaṅku* × *R*) / *lambajyā*.
2. *R* sin *θ_u* = ((*cheda* ∓ *kṣitijā*) × *R*) / *r*.
3. Elapsed (forenoon) or remaining (afternoon) daytime *t* = *θ_u* ± *caradala*.

## 3.38

### Meaning

Subtract the *cheda* (or *phala*) from the *antyā*, scale the remainder to the day-radius (or radius), and take the inverse versed sine (*utkramajīvā-dhanuḥ*): this gives the hour-angle *prāṇas* (*nataprāṇāḥ*) before or after noon, and subtracting from the half-day gives elapsed or remaining *prāṇas* of the day.

### Explanation

Uses the versed-sine hour-angle identity *R*(1 − cos *h*) = ((*antyā* − *cheda*) × *R*) / *r* to find the hour-angle *h* directly from noon without needing *caradala*.

## 3.39

### Meaning

Or multiply the *antyā* by the noon hypotenuse (*dinadalakarṇa*) and divide by the instantaneous shadow hypotenuse (*chāyākarṇa*), and subtract the quotient from the *antyā*; the inverse versed sine of the remainder (scaled to *R*) gives the hour-angle *prāṇas* from midday.

### Explanation

Combines Verses 3.35 and 3.38 directly: since *cheda* = *antyā* × (*K_noon* / *K*), the versed-sine numerator is simply *antyā* × (1 − *K_noon* / *K*).

## 3.40

### Meaning

Or take the inverse sine of the *trijyā*-scaled (*cheda* ∓ *carajyā*) term, and add or subtract the *carārdha* *prāṇas*: this gives the elapsed daytime in the forenoon and the remaining daytime in the afternoon.

### Explanation

States the equivalent inverse-time formula using the *trijyā*-normalized *carajyā* instead of *kṣitijā* and day-radius *r*.

## 3.41

### Meaning

Or from the versed sine (*utkramajyā*) exceeding the *krama-jyā* (at the *antyā* boundary), add the two arcs (or subtract in reverse when smaller) and diminish by the *carārdha* *prāṇas* as before.

### Explanation

Handles the special boundary case near sunrise/sunset in northern declination when the Sun has not yet crossed the *unmaṇḍala*, where the *utkramajyā* exceeds *R* or wraps across 90°.

## 3.42

### Meaning

Multiply 12 and the equinoctial shadow separately by the latitude sine (*akṣajyā*) and colatitude sine (*lambajyā*), and divide by the declination sine (*krānti*) to obtain the prime-vertical shadow hypotenuse (*samamaṇḍalakarṇa*) and the prime-vertical shadow as before.

### Explanation

When the Sun crosses the prime vertical (*samamaṇḍala*, due east or due west, possible when 0 < δ < φ), its altitude satisfies sin *a* = sin δ / sin φ. Hence the prime-vertical *śaṅku* is (*R* sin δ × *R*) / (*R* sin φ), and the prime-vertical shadow hypotenuse is *K_sv* = (12 × *R* sin φ) / (*R* sin δ) = (*s₀* × *R* cos φ) / (*R* sin δ), from which the prime-vertical shadow *s_sv* = √(*K_sv*² − 12²) follows.

## 3.43

### Meaning

Subtract the square of the *arkāgrā* (solar amplitude) from half the square of the radius, and multiply by the square of 12 (*arka*-squared); take this as the first quantity, and take the product of *arkāgrā*, 12, and the equinoctial shadow as the second quantity, dividing both (by *R*² sin²φ + ½ *R*²? specifically by the *koṇa-śaṅku* denominator: *akṣajyā*² + ½ *lambajyā*², i.e., ½(*R*² + *akṣajyā*²)).

### Explanation

In Verses 3.43–3.45, Brahmagupta derives the *koṇa-śaṅku* (the solar altitude sine when the Sun stands in the intermediate directions—northeast, southeast, southwest, or northwest, at azimuth 45° from east/west). Solving the spherical azimuth equation at 45° yields a quadratic equation in *śaṅku*, whose coefficients are these two terms (*ādyo* and *anyo*).

## 3.44

### Meaning

From the first term (with equinoctial-shadow-squared added/normalized) plus the square of the second term, take the square root, and add or subtract the second term depending on whether the Sun is in the northern or southern hemisphere: this yields the intermediate-direction *śaṅku* (*koṇa-śaṅku*).

### Explanation

Completes the quadratic formula for *koṇa-śaṅku* (altitude sine at 45° azimuth in the intermediate quarters, *vidiśaḥ*).

## 3.45

### Meaning

For the northeast/northwest vs. southeast/southwest intermediate directions, in northern declination both roots (subtracted vs. added) correspond to the two pairs of quadrants; when the Sun passes south of the prime vertical, there is no prime-vertical shadow, and the *nāḍikās* are found as before.

### Explanation

When δ < φ in northern declination, the Sun crosses from northeast to southeast, passing the prime vertical and reaching both northern and southern intermediate quarters; when δ > φ, it remains north of the prime vertical throughout the day.

## 3.46

### Meaning

Take the difference of the products of the east-west *śaṅkutala* (gnomon-foot offset, *bhuja*) by the opposite shadow hypotenuses; dividing this by the difference of the hypotenuses—when the *bhuja* directions are the same, or taking the sum of the products when opposite—gives the equinoctial shadow (*viṣuvacchāyā*).

### Explanation

Brahmagupta gives a brilliant shadow-survey formula using two observations on the same day. Since the Sun's rising amplitude *A* is constant throughout a day while the shadow hypotenuse *K* varies, the shadow's north-south component satisfies *bhuja* = (*K* × *A* / *R*) − *s₀* (with signs depending on hemisphere). Eliminating *A* between two observations (*bhuja₁*, *K₁*) and (*bhuja₂*, *K₂*) gives:
*bhuja₁* / *K₁* − *bhuja₂* / *K₂* = − *s₀* (1/*K₁* − 1/*K₂*), hence:
*s₀* = (*bhuja₁* *K₂* − *bhuja₂* *K₁*) / (*K₂* − *K₁*) (with appropriate signs if directions differ)! That is exact and matches Verse 3.46 word for word!

## 3.47

### Meaning

Subtract the *arkāgrā* on the shadow circle from the equinoctial shadow (or add if southern), and take the difference in Aries-to-Virgo and subtraction/addition in Libra-to-Pisces (*chāyāvṛttāgronā saumyena yutāntareṇa yāmyena*).

### Explanation

States the sign relation between the equinoctial shadow *s₀*, the shadow-circle *arkāgrā* (*a* = *K × A / R*), and the shadow's north-south *bhuja* for northern vs. southern solar declinations.

## 3.48

### Meaning

On any desired shadow circle (of radius *s*), the line connecting the eastern and western shadow-tips is the rising-setting line (*udayāstamaya-sūtra*); by proportion, its distance from the gnomon base gives the *śaṅkutala* / *iṣṭāgrā* and equinoctial shadow offset.

### Explanation

Relates the rising-setting chord on the ground shadow diagram to the gnomon shadow and solar amplitude by similar triangles.

## 3.49

### Meaning

Multiply the difference of the two *bhujas* (or the ground-plane *arkāgrā* scaled appropriately) by the colatitude sine (*lambajyā*) and divide by the shadow hypotenuse (*chāyākarṇa*): this yields the declination sine (*krānti*).

### Explanation

Using two shadow observations on the same day, eliminating *s₀* from *bhuja* = (*K × R sin δ*) / (*R cos φ*) ± *s₀* yields *R* sin δ = (*Δbhuja* × *R* cos φ) / *ΔK* (or from a single shadow with known *s₀*, *R* sin δ = ((*bhuja ± s₀*) × *R* cos φ) / *K*).

## 3.50

### Meaning

Multiply the sine of declination by the radius and divide by the sine of twenty-four degrees. The corresponding arc gives the longitude in the quadrant beginning with Aries. In the quadrant beginning with Cancer subtract the arc from a half-circle, and in the one beginning with Libra add it to a half-circle.

### Explanation

Inverts Verse 2.55 (*R* sin δ = (*R* sin λ × *R* sin 24°) / *R*) to determine the Sun's true longitude λ directly from a shadow measurement of its declination!

## 3.51

### Meaning

And subtract from 360° (*cakra*) in Capricorn–Pisces (*mṛgādi*). Refining iteratively (*asakṛt*) and reversing the *bhujaphala* (adding where subtracted, subtracting where added) yields the true Sun; from this, adding/subtracting *deśāntara* and *mandaphala* inversely recovers the mean Sun as before.

### Explanation

Completes the four-quadrant reconstruction of the Sun's true tropical longitude from shadow observations, and explains how to work backward from observation to check mean solar parameters.

## 3.52

### Meaning

For determining the elevation of the lunar horns (*śaśiśṛṅgonnati*), compute the nocturnal *śaṅku* (altitude sine) from the elapsed or remaining *nāḍikās* of the night using the opposite-hemisphere rule (or using the distance in *nāḍikās* from midnight).

### Explanation

At night, the Sun is below the horizon, and its depression (negative altitude, or the altitude of the diametrically opposite point 180° from the Sun) is computed identically to the daytime *śaṅku* by replacing solar declination δ with −δ and using nocturnal elapsed/remaining *nāḍikās*.

## 3.53

### Meaning

On the horizon circle, the east-west amplitude (*agrā*) is the declination sine multiplied by the radius and divided by the colatitude sine; twice the square root of the difference between the square of the radius and the square of this *agrā* is the rising-setting chord (*udayāsta-sūtra*).

### Explanation

On the horizon, the Sun's rising/setting amplitude from due east/west is *R* sin *A* = (*R* sin δ × *R*) / (*R* cos φ), and the chord connecting the rising and setting points parallel to the meridian has length 2√(*R*² − (*R* sin *A*)²).

## 3.54

### Meaning

Multiply the latitude sine (*akṣajyā*) by the altitude sine (*śaṅku*) and divide by the colatitude sine (*lambaka*): the result is the *śaṅkutala* (gnomon-foot perpendicular distance) measured southward from the rising-setting chord by day, and northward by night.

### Explanation

In the celestial projection onto the horizon plane, the foot of the vertical *śaṅku* falls south of the *udayāsta-sūtra* by (*R* sin φ / *R* cos φ) × *śaṅku* = *śaṅku* × tan φ during the day, and north by the same amount during the night.

## 3.55

### Meaning

Thus is completed the third chapter, the *Tripraśnādhyāya*, treating the six subjects beginning with daytime, ascendant (*lagna*), latitude, shadow, and the rest (traditionally numbered at sixty-six *āryās* in the colophon, fifty-five in this edition).

### Explanation

The colophon verse summarizes Chapter 3's scope across time, direction, latitude, *lagna*, gnomon shadows, and spherical astronomy. (As in Chapter 2, the colophon's verse count *ṣaṭṣaṣṭi* differs from the 55 verses `3.1`–`3.55` in Dvivedin's printed edition.)

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
