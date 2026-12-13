---
title: 'Brahmasphutasiddhanta, Chapter 9: Planetary Conjunctions'
excerpt: >-
  An English meaning and explanation of every verse in Chapter 9 (Grahayutyadhikāra) of Brahmagupta’s Brāhmasphuṭasiddhānta on planetary diameters, conjunction times, latitudes, and apparent-longitude corrections.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 9
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 35eaaa8055d001ab6e9eb14aa5cfe5fa95da1c015efd3650afb31c783ca47d94
---

In Chapter 9 (*Grahayutyadhikāra*), Brahmagupta sets out the rules for computing conjunctions (*yuti*) of the five star-planets (Mars, Mercury, Jupiter, Venus, and Saturn). He begins by specifying the constants used to derive each planet’s mean and true angular diameter, then gives rules for finding the time of equal longitude (*samaliptika*) in direct and retrograde motion, computing true planetary latitudes (*vikṣepa*) at conjunction, and correcting conjunctions from ecliptic longitude (*kadamba-protīya*) to rising-setting (*samaprotīya*) alignment on the horizon. The chapter closes with iterative interpolation methods for true conjunctions, occultations (*uḍuyuti*), and a summary count of twenty-six Āryā verses. [1]

Each **Meaning** renders the Sanskrit in English. Each **Explanation** follows the verse’s astronomical rule, parameters, and the mathematical exposition of Sudhākara Dvivedin’s 1902 commentary. [1]

## 9.1

### Meaning

Zero-elevens (110), twin-fifteens (152), six-mountains (76), six-three-moons (136), and sky-three-moons (130) are, in order, the apparent-size divisors of Mars, Mercury, Jupiter, Venus, and Saturn.

### Explanation

Using the traditional *bhūtasaṅkhyā* word-numeral system, Brahmagupta lists five numerical parameters—110, 152, 76, 136, and 130—corresponding to Mars (*Kuja*), Mercury (*Budha*), Jupiter (*Guru*), Venus (*Śukra*), and Saturn (*Ravija*). Sudhākara Dvivedin notes that these numbers serve as divisors in the next verse to obtain the mean angular diameters (*madhyama-māna-kalā*) of the planets in arcminutes.

## 9.2

### Meaning

When the *bhūgaja* (81) minutes are divided by the apparent-size numbers of Mars and the rest, the resulting values are to be written down as the mean angular diameter-minutes of Mars, Mercury, Jupiter, Venus, and Saturn.

### Explanation

Dividing the constant numerator *bhūgaja* (81) by the five parameters from verse 9.1 yields the mean angular diameters of the five planets (Mars 4′46″, Mercury 6′14″, Jupiter 7′22″, Venus 9′0″, Saturn 5′24″ in Sudhākara’s gloss). Sudhākara Dvivedin compares Brahmagupta’s resulting mean diameters with those later given by Bhāskarācārya and remarks that a variant second verse found in some manuscripts appears to be a later insertion.

## 9.3

### Meaning

The radius (*vyāsārdha*) combined with three times the *antyaphalajyā* (maximum epicyclic sine) and diminished by the *śīghra*-hypotenuse (*antyakarṇa*), multiplied by twenty-seven (*svarada* = 27), and divided by the planet’s *dṛg-aṃśa* (apparent-size parameter) times the *antyaphalajyā*—

### Explanation

This verse gives the rule for converting a planet’s mean angular diameter (`81 / dṛg-aṃśa`) into its true angular diameter (*sphuṭa-māna-kalā*) at a given distance. Substituting `81 / dṛg-aṃśa` into `mean diameter × (3 × antyaphalajyā + R − śīghrakarṇa) / (3 × antyaphalajyā)` cancels the factor of 3 against 81, leaving `27 × (3 × antyaphalajyā + R − śīghrakarṇa) / (dṛg-aṃśa × antyaphalajyā)`. Sudhākara derives this by linear proportion between the variation in apparent diameter at apogee and perigee and the variation in the *śīghra*-hypotenuse relative to the radius *R*.

## 9.4

### Meaning

These are the true angular diameter-minutes of Mars, Mercury, Jupiter, Venus, and Saturn. For the two lower planets, Mercury and Venus, there is no dark (unilluminated) portion because of their proximity to the Sun.

### Explanation

Verse 9.4 completes the rule of verse 9.3 by naming all five star-planets and adding a physical note on phases: Brahmagupta states that Mercury and Venus—placed below the Sun in the geocentric planetary order—do not show a dark phase (*asita*) because they remain close to the Sun. Sudhākara Dvivedin comments that in Bhāskara’s time, with improved observational instruments, the waxing and waning phases of Venus and Mercury were acknowledged, whereas Brahmagupta’s statement reflects the observational limitations of his instruments.

## 9.5

### Meaning

The difference in longitude between the two planets, divided by the difference of their daily motions, gives the days to conjunction; when the planet with greater motion is ahead, the conjunction is in the past; when it is behind, in the future; when both are retrograde, this is reversed.

### Explanation

To find when two planets have equal longitude (*samaliptika*), one divides their angular separation (*grahāntara*) by their relative daily speed (*bhuktyantara*). If both planets are in direct (*prāg*) motion and the faster planet already has the greater longitude, the conjunction occurred in the past (*prāg*); if the faster planet has the lesser longitude, the conjunction is in the future (*paścāt*). If both planets are retrograde (*vakrin*), the direction of motion reverses, so the past/future rule is inverted.

## 9.6

### Meaning

When one planet is retrograde, the separation is divided by the sum of their motions; if the direct planet is less in longitude, the conjunction is past, and if greater, future. The arcminutes of separation between the planets, similarly divided and multiplied by each planet’s own daily motion, give the motion-corrections.

### Explanation

When one planet moves forward and the other moves backward, their relative speed is the sum of their daily motions (*bhukti-yuti*). Dividing their separation by this sum gives the interval in days. Multiplying that interval by each planet’s own daily motion yields the longitudinal travel (*cālana*) of each planet between the epoch and the time of conjunction.

## 9.7

### Meaning

Each planet’s own correction is subtracted when the conjunction is in the past and added when it is in the future, and reversed for a retrograde planet. At the time of equal longitude, the corresponding correction is also applied to the *śīghra* of Mercury and Venus and to the Moon’s node.

### Explanation

After computing the longitudinal travel of each planet over the interval to conjunction, the correction is subtracted for a past conjunction and added for a future conjunction (with signs reversed for a retrograde planet). For computing true latitude at conjunction, the same time-interval correction must also be applied to the *śīghra* apogee of Mercury and Venus and to the Moon’s node (*pāta*), since their daily motion is appreciable.

## 9.8

### Meaning

For the nodes of Mercury and Venus, the *manda* correction is applied directly and the penultimate *śīghra* correction in reverse; for the remaining planets, the latitude is computed from the true node and the mean longitude.

### Explanation

Brahmagupta specifies how to obtain the true nodes (*sphuṭa-pāta*) needed for planetary latitudes. For Mercury and Venus, the *manda* equation is applied with its normal sign and the penultimate *śīghra* equation with its sign reversed (*vyasta*) to the node. For Mars, Jupiter, and Saturn, the latitude is computed using the true node together with the planet’s mean longitude (or *mandaphala*-corrected longitude).

## 9.9

### Meaning

For Mars, Jupiter, and Saturn, the latitude is computed from the *manda*-corrected *śīghra* (i.e., *mandasphuṭa* planet); or for Mercury and Venus, from the *śīghra* corrected by the *manda* equation in reverse.

### Explanation

This verse gives the alternative or explicit formulation for the argument of latitude: for the outer planets (Mars, Jupiter, Saturn) and the Moon, one uses the *mandasphuṭa* longitude with the true node; for Mercury and Venus, one uses the *śīghrocca* corrected by the *manda* equation with its sign reversed, combined with the true node.

## 9.10

### Meaning

For the true *mandasphuṭa* planet at equal longitude, or for the *śīghra* of Mercury and Venus combined with its own node, the sine multiplied by the maximum latitude and divided by the final hypotenuse (*antyakerṇa*) gives the latitude.

### Explanation

The planetary latitude (*vikṣepa*) at conjunction is computed by taking the sine (*jyā*) of the planet’s distance from its node (using the *mandasphuṭa* longitude for the outer planets or the corrected *śīghra* for Mercury and Venus), multiplying by the planet’s maximum latitude, and dividing by the *śīghrakarṇa* (*antyakarṇa*), which scales the angular latitude according to the planet’s distance from Earth.

## 9.11

### Meaning

The difference of the latitudes when they are in the same direction, or the sum of the latitudes when they are in opposite directions, is the distance between the planets. Thus in the treatises of Āryabhaṭa and others, the conjunction of planets is treated at equal ecliptic longitude.

### Explanation

Once both planets’ latitudes at the moment of equal longitude are known, their angular separation perpendicular to the ecliptic is `|β₁ − β₂|` if both are north or both are south, and `|β₁| + |β₂|` if one is north and one is south. Brahmagupta notes that Āryabhaṭa and earlier authorities define planetary conjunction simply as equality of ecliptic longitudes (*kadamba-protīya* conjunction).

## 9.12

### Meaning

Just as Citrā and Svātī differ in alignment at rising and at setting, so too is the conjunction of two planets; because there is no agreement between observation and calculation in that way, therefore a rule for their true visual alignment is stated.

### Explanation

Brahmagupta criticizes the purely ecliptic definition of conjunction by citing the stars Citrā (Spica) and Svātī (Arcturus): two bodies with different latitudes may rise together on the eastern horizon yet not set together on the western horizon, or have the same ecliptic longitude without appearing vertically aligned in the sky. To achieve agreement between calculation and observation (*dṛggaṇitaikya*), he introduces horizon-based (*samaprotīya*) conjunction rules in the following verses.

## 9.13

### Meaning

For two planets at equal ecliptic longitude, one computes each planet’s own rising ascendant (*svodayalagna*) and setting descendant (*svāstalagna*); by means of the rising times (*udaya*), the rising ascendant is made equal to the setting ascendant plus six signs.

### Explanation

Here begins the method for *samaprotīya* (rising/setting circle) conjunction. Using the oblique ascensions (*udaya*) of the zodiacal signs for the observer’s latitude, one determines the ecliptic degree that rises simultaneously with each planet (*svodayalagna*) and the degree that sets simultaneously with it (*svāstalagna*, which is aligned with the *udayalagna* plus six signs, i.e. 180°).

## 9.14

### Meaning

Having thus computed the diurnal *ghaṭikās* (half-day length or elapsed time) of the two planets from their own rising ascendants: if the rising ascendant of one is less than the setting ascendant of the other, the conjunction is in the future; if greater, the conjunction is past.

### Explanation

By comparing the rising ascendant of one planet with the setting ascendant (plus six signs) of the other, one determines whether the *samaprotīya* conjunction has already occurred or is yet to occur. If the rising ascendant is smaller in longitude, the conjunction is future (*eṣyā*); if larger, it is past (*atītā*).

## 9.15

### Meaning

If a planet’s own setting ascendant is less than its own rising ascendant, it is taken as negative (*ṛṇa*); if greater, as positive (*dhana*). One multiplies the difference in arcminutes of each separately by its own diurnal *nāḍīs* (*ghaṭikās*).

### Explanation

In order to interpolate the rate at which the rising and setting ascendants shift, Brahmagupta assigns a sign (negative if the setting ascendant is less than the rising ascendant, positive if greater) to each planet’s *udayāsta* interval and multiplies the arcminute difference by each planet’s own day-length in *ghaṭikās*.

## 9.16

### Meaning

By the difference of two negatives or two positives, or by the sum of a positive and a negative when of opposite signs, with proper reasoning, the arcminutes of difference between the rising ascendants of the two planets are divided by the resulting *ghaṭikās*.

### Explanation

This verse gives the linear-interpolation divisor for finding the *samaprotīya* conjunction time. Combining the signed rates of change of the two planets’ rising/setting ascendants (taking the difference when signs match and the sum when signs are opposite), one divides the separation of the rising ascendants by this combined rate to obtain the elapsed or remaining *ghaṭikās*.

## 9.17

### Meaning

The arcminutes of difference between the rising and setting ascendants are multiplied by the planet’s own elapsed *nāḍikās* and divided by its diurnal *nāḍikās*; the rising ascendant is increased or decreased by the resulting minutes relative to its own setting ascendant.

### Explanation

To find the instantaneous position of the rising ascendant relative to the setting ascendant at a given time of day, one multiplies the total *udayāsta* arcminute difference by the elapsed *ghaṭikās* and divides by the day-length in *ghaṭikās*, adding or subtracting the result according to whether the rising ascendant is increasing or decreasing toward the setting ascendant.

## 9.18

### Meaning

If the two planets at equal longitude are thus greater or less from their own rising at conjunction, or from the night-ascendant (*rātrivilagna*) with six signs added, that serves as the limit of the two planets.

### Explanation

Brahmagupta extends the rising/setting alignment test to night-time observations: when the planets are above the horizon at night, one uses the *rātrivilagna* (the setting point plus six signs) in place of the daytime rising ascendant to determine the limit and timing of the *samaprotīya* conjunction.

## 9.19

### Meaning

Thus, when the central distance (*madhyāntara*) is greater than half the sum of the diameters, there is a conjunction of the planets; when it is less, there is a star-planet occultation (*tārāgrahoḍuyuti*) with half-duration and half-totality.

### Explanation

Comparing the true separation of the centers (*madhyāntara*) with the sum of the two planets’ apparent radii (*mānaikyārdha*, half the sum of their angular diameters): if the separation exceeds the sum of radii, the planets pass in conjunction without touching; if it is less, one planet occults the other, and the half-duration (*sthityardha*) and half-totality (*vimardārdha*) are computed just as in an eclipse.

## 9.20

### Meaning

Computing parallax (*lambana*) repeatedly as in a solar eclipse, and the two true latitudes corrected by their own *avanati* (latitudinal parallax) arcminutes, the instantaneous latitudes give their difference or sum according as they are in the same or opposite directions.

### Explanation

For a precise visual (*dṛk*) conjunction or occultation, parallax in longitude (*lambana*) must be applied iteratively as in a solar eclipse, and parallax in latitude (*avanati*) must be applied to both bodies’ latitudes. Taking the difference (same direction) or sum (opposite directions) of these parallax-corrected instantaneous latitudes gives the true apparent separation.

## 9.21

### Meaning

That combined latitude is the central distance (*madhyāntara*), and the upper planet is the eclipser (*chādaka*) while the lower planet is the eclipsed one (*chādya*). When the central distance exceeds half the sum of the diameters, the *samaprotīya* rule is not very accurate; hence a more exact rule is given.

### Explanation

Because the upper planet is farther from Earth, it lies behind or above, while the lower planet is closer—wait: in Brahmagupta’s terminology here, the upper planet is treated as the occulting/covering reference (*chādaka*) or vice versa depending on parallax order, and when the separation exceeds the sum of radii, the linear *samaprotīya* approximation loses accuracy. Therefore Brahmagupta next gives a more exact iterative rule.

## 9.22

### Meaning

From the day-length of the greater-day planet multiplied by the elapsed time of the lesser-day planet and divided by the lesser day-length, if the quotient is greater than the elapsed time of the greater-day planet, the conjunction is in the past; if less, it is in the future.

### Explanation

Let the two planets have different diurnal durations (*ūnadina* and *adhikadina*). By proportion, `(elapsed time of shorter-day planet × longer day) / shorter day` gives the expected elapsed time of the longer-day planet if they were aligned. Comparing this quotient with the actual elapsed time of the longer-day planet immediately tells whether the conjunction has already passed or is yet to occur.

## 9.23

### Meaning

The first difference, and again the difference obtained with another chosen number of *ghaṭikās*, are combined; from the first difference divided by the difference (or sum) of the two differences—according as both are past/future or one past and one future—the correction is found.

### Explanation

This verse sets up a *regula falsi* (false position / linear interpolation) refinement: one computes the discrepancy (*antara*) at the initial time and again after shifting the planets by a chosen trial interval (*iṣṭa-ghaṭikā*). Depending on whether the two discrepancies lie on the same side (past/past or future/future) or opposite sides (past/future), one takes their difference or sum as the divisor.

## 9.24

### Meaning

By proper reasoning, the first difference multiplied by the chosen *ghaṭikās* and divided by that combined difference yields the *nāḍikās* of correction; according to the first case, the conjunction of the planets occurs either before or after the time of equal longitude.

### Explanation

Completing the *regula falsi* formula of verse 9.23, the time correction in *nāḍikās* is `(first difference × trial ghaṭikās) / combined difference`. Applying this correction before (*prāk*) or after (*paścāt*) the *samaliptika* time gives the exact time of conjunction.

## 9.25

### Meaning

If the product of one planet’s elapsed *ghaṭikās* and the other planet’s day-length, divided by the first planet’s own day-length, is equal to the elapsed *ghaṭikās* of the other planet, then the conjunction of the two planets takes place at that moment.

### Explanation

This is the exact verification condition for the conjunction: `t₁ × D₂ / D₁ = t₂`, where `t₁, t₂` are the elapsed *ghaṭikās* after rising and `D₁, D₂` are the diurnal lengths of the two planets. When this equality holds, both planets lie on the same proportional diurnal circle and the visual conjunction is exact.

## 9.26

### Meaning

With latitudes, angular diameters, equal-longitude times, diurnal *ghaṭikās*, and rising and setting ascendants, this ninth chapter on Planetary Conjunctions (*Grahamelanādhyāya*) consists of twenty-six Āryā verses.

### Explanation

Brahmagupta closes the chapter with a summary verse (*upasaṃhāra*) listing its principal topics and confirming the exact verse count of twenty-six Āryā stanzas.

## Sources

1. Brahmagupta, *Brāhmasphuṭasiddhānta*, edited with the *Vāsanā* Sanskrit commentary by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), Chapter 9 (*Grahayutyadhikāra*), pp. 112–123. https://archive.org/details/in.ernet.dli.2015.405976
