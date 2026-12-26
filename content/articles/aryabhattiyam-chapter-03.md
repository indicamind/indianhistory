---
title: "Aryabhattiyam — Chapter 3"
excerpt: >-
  An English translation and astronomical explanation of all twenty-five verses
  of the Kalakriyapada of Aryabhata's Aryabhattiyam, covering time units,
  calendrical cycles, the 499 CE autobiographical epoch, the planetary order and
  weekday lords, and the eccentric-epicyclic planetary model.
scriptureChapterFor: aryabhattiyam
chapter: 3
tags:
  - Scriptures
  - Aryabhattiyam
textSourceHash: 2853a60cacb2ffd17e862b0339ce7c5015296b251b2bf5317a6b65eb34281b93
---

In the *Kālakriyāpāda* ("Section on the Reckoning of Time"), Āryabhaṭa links mathematical astronomy with calendrical cycles and planetary kinematics across twenty-five *āryā* verses. He begins by defining the units of time and angular arc, synodic and anomalistic intervals (*vyatīpāta*, *adhimāsa*, *tithipralaya*), human, ancestral, divine, and cosmic *yuga* scales, and his own famous chronological marker placing the treatise at 3,600 *Kaliyuga* years elapsed (499 CE) when he was twenty-three years old.

The second half of the chapter sets out the geocentric nesting of planetary orbits, the *horā* derivation of the seven-day week, and the geometric equivalence between eccentric circles (*pratimaṇḍala*) and epicycles (*uccanīcavṛtta*), concluding with the multi-step *manda* and *śīghra* correction procedures for computing true planetary longitudes and instantaneous orbital speeds. Each **Meaning** renders the Sanskrit directly into English, and each **Explanation** clarifies the calendrical and geometric mechanics. [1]

## 3.1

### Meaning

A year consists of twelve months; a month consists of thirty days; a day consists of sixty *nāḍīs*; and a *nāḍī* consists of sixty *vināḍikās*.

### Explanation

Āryabhaṭa defines the sexagesimal civil calendar and clock divisions: 1 year = 12 months = 360 *saura* or civil-unit days, 1 day = 60 *nāḍīs* (*ghaṭikās*, 24 minutes each), and 1 *nāḍī* = 60 *vināḍikās* (24 seconds each).

## 3.2

### Meaning

Sixty long (*guru*) syllables make one sidereal (*ārkṣī*) *vināḍikā*, or else six respirations (*prāṇas*). Thus the division of time corresponds exactly to the division of space from a full revolution (*bhagaṇa*).

### Explanation

One *vināḍikā* of sidereal time equals the time required to recite 60 *guru* (heavy) Sanskrit syllables, or equivalently 6 *prāṇas* (respirations, ~4 seconds per *prāṇa*). Because 1 sidereal day has $60 \times 60 \times 6 = 21,600$ *prāṇas* and 1 circle has $12 \times 30 \times 60 = 21,600$ arcminutes, time units mirror angular divisions 1:1 (1 *prāṇa* = 1 arcminute, 1 *vināḍikā* = 6′, 1 *nāḍī* = 6°).

## 3.3

### Meaning

The remainders of the differences between the revolutions of any two bodies in a *yuga* are their conjunctions (*dviyoga*). The sums of the revolutions of the Sun and Moon, combined with the asterisms (multiplied by 2, i.e., *vyatīpāta* occurrences), give the *vyatīpātas*.

### Explanation

If body $A$ makes $R_A$ sidereal revolutions and body $B$ makes $R_B$ revolutions in a *yuga*, the number of synodic conjunctions between them is $|R_A - R_B|$. A *vyatīpāta* occurs when the sum of the tropical longitudes of the Sun and Moon equals $180^\circ$ or $360^\circ$ (when their declinations are equal); the sum of their revolutions determines how many times this sum completes full/half cycles.

## 3.4

### Meaning

A planet's own apogee (*svocca*) revolutions minus its own mean revolutions give its anomalistic cycles (*svoccanīcaparivarta*). Jupiter's revolutions multiplied by twelve (*rāśi*) give the Jovian years beginning with Āśvayuja.

### Explanation

The anomalistic period (time between successive returns to the apogee) depends on the relative motion of the planet and its *ucca*. Since Jupiter completes 1 sign (*rāśi*, $30^\circ$) in approximately one solar year, multiplying Jupiter's *yuga* revolutions (364,224) by 12 gives 4,370,688 Jovian years (*bārhaspatya-varṣa*) in a *yuga*, named after the twelve lunar months beginning with Āśvayuja.

## 3.5

### Meaning

The Sun's revolutions are solar years; the differences between the revolutions of the Sun and Moon are lunar months (*śaśimāsa*); the differences between the revolutions of the Earth (eastward) and the Sun are civil days (*sāvana* days); and the Earth's revolutions themselves are sidereal days (*nākṣatra* days).

### Explanation

Using the *yuga* counts from *Gītikāpāda* 1.3:
- Solar years = $4,320,000$.
- Synodic lunar months = $57,753,336 - 4,320,000 = 53,433,336$.
- Civil days = $1,582,237,500 - 4,320,000 = 1,577,917,500$.
- Sidereal days = $1,582,237,500$.

## 3.6

### Meaning

The lunar months in a *yuga* in excess of the solar months are intercalary months (*adhimāsa*). Lunar days (*śaśidivasa*, i.e., *tithis*) in excess of civil days (*bhūdivasa*) are omitted *tithis* (*tithipralaya*).

### Explanation

In a *yuga*, there are $4,320,000 \times 12 = 51,840,000$ solar months and $53,433,336$ synodic lunar months, yielding $1,593,336$ intercalary months (*adhimāsa*). With $30$ *tithis* per lunar month, there are $53,433,336 \times 30 = 1,603,000,080$ *tithis* versus $1,577,917,500$ civil days, leaving $25,082,580$ omitted lunar days (*kṣaya-tithi* / *tithipralaya*).

## 3.7

### Meaning

A solar year is one human year; thirty times that is one year of the ancestors (*pitrya* year); twelve times an ancestral year is declared to be one divine year (*divya* year).

### Explanation

Because a lunar month is the day-and-night of the ancestors (*pitṛs* on the Moon, cf. 4.17), 30 human solar years correspond to 1 *pitrya* year (360 lunar months), and $12 \times 30 = 360$ human years correspond to 1 divine year (*divya-varṣa*, where 1 human year = 1 divine day-and-night).

## 3.8

### Meaning

One thousand divine years multiplied by twelve (*dvi-ṣaṭka*, two times six) make a *yuga* common to all planets. One thousand and eight (*aṣṭottaraṃ sahasraṃ*) planetary *yugas* make one day of Brahmā (*kalpa*).

### Explanation

Note the corrupted digit `5` in Wikisource (`dvi5ṣaṭkaguṇam` for `dviṣaṭkaguṇam`, i.e., $2 \times 6 = 12$): $1,000 \times 12 = 12,000$ divine years = $12,000 \times 360 = 4,320,000$ human solar years = 1 *yuga* (*mahāyuga*). Unlike the Smṛti/Purāṇic tradition of 1,000 *yugas* per *kalpa*, Āryabhaṭa defines 1 day of Brahmā as $1,008 = 14 \times 72$ *yugas* (matching 1.5).

## 3.9

### Meaning

The first half of a *yuga* is ascending (*utsarpiṇī*), and the latter half is descending (*avasarpiṇī*); the middle of a *yuga* is *suṣamā* (best), and the beginning and end are *duṣṣamā* (worst), reckoned from the Moon's apogee (*indūcca*—or *rāśyanta*, *duṣṣamā* as in Jaina/Puranic cyclic nomenclature).

### Explanation

Āryabhaṭa divides the *yuga* into two symmetrical halves—an ascending phase (*utsarpiṇī*) and a descending phase (*apasarpiṇī* / *avasarpiṇī*)—borrowing terminology shared with Jaina cosmology. Here the peak (*suṣamā*) lies at the midpoint of the *yuga*, while the extremes (*duṣṣamā*) lie at the start and end. (The closing phrase *indūccāt* is explained by commentators as indicating that the cycle is measured from the conjunction/apogee alignment at the start of the *yuga*, or as a reference to the rising/falling halves of an epicyclic/time circle.)

## 3.10

### Meaning

When sixty times sixty years (3,600) and three quarter-*yugas* (*yugapādas*) had elapsed, then twenty-three years had passed since my birth.

### Explanation

This is the famous autobiographical dating verse of the *Āryabhaṭīya*. Three *yugapādas* (Kṛta, Tretā, Dvāpara) plus 3,600 years of *Kaliyuga* correspond to 3600 − 3101 = **499 CE** (or March 21, 499 CE at mean vernal equinox). Since 23 years had passed since Āryabhaṭa's birth at that epoch, he was born in **476 CE**.

## 3.11

### Meaning

The *yuga*, year, month, and day all began together from the first day of the bright half of Caitra. This time, which has neither beginning nor end, is inferred from the planets and asterisms in the zodiacal circle.

### Explanation

Every calendrical unit starts simultaneously at the epoch of Caitra Śukla Pratipadā (when the Sun and Moon are in conjunction at 0° Aries). Time itself is infinite and continuous (*anādi-anta*), and its finite human measurements are derived solely from observing the periodic motions of the planets against the fixed stars.

## 3.12

### Meaning

In sixty solar years, the planets traverse the circumference of the asterism-sphere (*bhapariṇāha*), moving in divine/equal linear motion along their respective orbits through the circumference of space (*nabhasparidhi*).

### Explanation

Āryabhaṭa states the physical-kinematic assumption of equal linear speed: all planets travel the exact same distance in *yojanas* per unit time. In 60 solar years ($60 \times 1/72000$ of a *yuga*), a planet covers a distance equal to 60 times the Sun's orbital circumference, which defines the circumference of the asterism-sphere (*bhapariṇāha*, cf. 1.6).

## 3.13

### Meaning

Below all the others, the Moon completes its small circle in a short time; above all the others, Saturn completes its great circle in a long time.

### Explanation

Under Āryabhaṭa's postulate of uniform linear speed, orbital period is directly proportional to orbital circumference. Therefore, the Moon—with the shortest sidereal period (~27.3 days)—has the smallest and innermost orbit, whereas Saturn—with the longest period (~29.5 years)—has the largest and outermost planetary orbit below the fixed stars.

## 3.14

### Meaning

On a small orbit the signs (*rāśis*) are small, and on a large orbit they are large; likewise the degrees (*aṃśa*) and arcminutes (*kalā*) are proportional to each planet's own orbit.

### Explanation

Angular divisions ($12\text{ signs} = 360^\circ = 21,600'$) scale linearly in *yojanas* with the radius of each planet's orbit. One arcminute on the Moon's orbit is 10 *yojanas*, while one arcminute on Saturn's much larger orbit corresponds to a proportionately greater number of *yojanas*.

## 3.15

### Meaning

Below the fixed stars (*bhānām*) are, in descending order, Saturn, Jupiter, Mars, the Sun, Venus, Mercury, and the Moon; and below them all is the Earth, standing like a central pillar (*medhībhūtā*) in the middle of space (*khamadhyasthā*).

### Explanation

Āryabhaṭa gives the classical geocentric nested order of the seven planetary spheres below the stellar sphere, arranged by decreasing orbital period: Stars $\to$ Saturn $\to$ Jupiter $\to$ Mars $\to$ Sun $\to$ Venus $\to$ Mercury $\to$ Moon $\to$ Earth at the center of space.

## 3.16

### Meaning

These seven, beginning with Saturn in order of increasing speed (Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon), are the lords of the hours (*horā-īśās*). Every fourth planet in this order of increasing speed becomes the lord of the day (*dinapa*) at sunrise.

### Explanation

Assigning the 24 hours (*horās*) of a day cyclically to the seven planets from slowest to fastest—Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon—means that after 24 hours ($24 \equiv 3 \pmod 7$), the next sunrise falls on the 3rd-next (i.e., 4th inclusive) planet in the list. Starting from Saturn (Saturday) yields Sun (Sunday) $\to$ Moon (Monday) $\to$ Mars (Tuesday) $\to$ Mercury (Wednesday) $\to$ Jupiter (Thursday) $\to$ Venus (Friday).

## 3.17

### Meaning

All planets move at their own mean velocities on their concentric deferent (*kakṣyā*) and eccentric (*pratimaṇḍala*) circles: directly (*anuloma*, eastward) relative to the *mandocca* (apogee), and retrogradely (*pratiloma*, westward) relative to the *śīghrocca*.

### Explanation

Verses 3.17–3.21 establish the geometric equivalence between the eccentric-circle (*pratimaṇḍala*) model and the epicyclic (*uccanīcavṛtta*) model. The *manda* anomaly (longitude minus *mandocca*) increases prograde, whereas the *śīghra* anomaly (*śīghrocca* minus longitude, or planet relative to the Sun/conjunction point) reverses direction relative to the deferent in the *śīghra* epicycle.

## 3.18

### Meaning

Each planet's eccentric circle (*pratimaṇḍala*) is equal in size to its concentric deferent circle (*kakṣyāmaṇḍala*), and the center of the eccentric circle is displaced from the center of the solid Earth (*ghanabhūmadhya*).

### Explanation

In the eccentric model, a planet moves uniformly on a circle of the same radius $R$ as the deferent, whose center $O'$ is shifted away from the Earth's center $O$ toward the apogee (*ucca*) by a distance $e = r$ equal to the radius of the epicycle.

## 3.19

### Meaning

The distance between the center of the eccentric circle and the center of the Earth equals the radius of the planet's *uccanīca* (epicycle) circle; thus the planets revolve at their mean speed along the circumference of that circle.

### Explanation

This explicitly states the equivalence theorem ($OO' = r_{\text{epicycle}}$): moving uniformly along a circle of radius $R$ centered at $O'$ (distance $r$ from $O$) produces the exact same apparent geocentric path and angular position as moving on an epicycle of radius $r$ whose center moves uniformly along the concentric circle of radius $R$ centered at $O$.

## 3.20

### Meaning

A planet moving faster than its *ucca* moves westward (*pratiloma*) along its epicycle/orbit, whereas a planet moving slower than its *ucca* moves eastward (*anuloma*) along the epicycle.

### Explanation

Because the *manda* apogee is fixed, the planet always moves faster than its *mandocca* (or rather, the *manda* epicycle rotates counter-clockwise/westward relative to the apogee vector so that near apogee the planet appears slowed down, and near perigee sped up; Āryabhaṭa specifies the relative sense of rotation on the epicycle according to whether the *ucca* outpaces the planet—as in the *śīghra* case—or the planet outpaces the *ucca*—as in the *manda* case).

## 3.21

### Meaning

The *manda* epicycles move directly (*anuloma*) from the *mandocca*, and the *śīghra* epicycles move retrogradely (*pratiloma*) from the *śīghrocca*. The mean planet is at the center of its own epicycle, which lies on the deferent circle (*kakṣyāmaṇḍala*).

### Explanation

Āryabhaṭa summarizes the epicyclic construction: the center of the epicycle is the mean planet *madhya* on the concentric deferent (*kakṣyāmaṇḍala*), and the true planet sits on the epicycle's perimeter at an angle governed by the *manda* or *śīghra* anomaly.

## 3.22

### Meaning

The equations (corrections) are subtractive, additive, additive, and subtractive (in the four quadrants, respectively) from the *mandocca*, and the reverse (additive, subtractive, subtractive, additive) from the *śīghrocca*. For Saturn, Jupiter, and Mars, half of the *manda* equation is first applied negatively or positively (before the full steps).

### Explanation

Verses 3.22–3.24 give the iterative rules for combining the *manda* (equation of center) and *śīghra* (annual/synodic) corrections. In quadrants 1–4 of the anomaly $\alpha = \lambda - \lambda_{\text{mandocca}}$, the *manda* correction to longitude is $-, +, +, -$ (because near apogee, quadrants 1 and 4, the planet lags behind its mean longitude in Q1 and leads in Q4—wait: moving slower at apogee means in Q1 ($0^\circ\text{–}90^\circ$ past apogee) true longitude is less than mean longitude, so correction is negative; in Q2–Q3 near perigee it is positive; in Q4 negative). For *śīghra* ($\sigma = \lambda_{\text{śīghrocca}} - \lambda$), the signs are reversed: $+, +, -, -$ or $+, -, -, +$ depending on whether $\sigma$ is measured forward from *śīghrocca* or planet. Verses 3.23–3.24 specify the exact sequence for superior vs. inferior planets.

## 3.23

### Meaning

For the superior (*manda*, slow) planets (Mars, Jupiter, Saturn), apply half the *manda* equation and then half the *śīghra* equation positively or negatively (to obtain an intermediate longitude); from that, apply the full *manda* equation to get the true-mean (*sphuṭamadhya*) longitude, and from the *śīghrocca* get the true (*sphuṭa*) longitude.

### Explanation

For the superior planets (whose *mandocca* is fixed and *śīghrocca* is the mean Sun), Āryabhaṭa prescribes a four-step procedure:
1. Apply $\frac{1}{2}$ the *manda* correction to the mean planet.
2. Apply $\frac{1}{2}$ the *śīghra* correction to that result.
3. Compute the *manda* correction at this twice-adjusted position and apply it to the original mean planet to obtain *sphuṭamadhya* (true-mean longitude).
4. Compute the *śīghra* correction from *sphuṭamadhya* and apply it to *sphuṭamadhya* to get the final *sphuṭa* (true geocentric) longitude.

## 3.24

### Meaning

For Venus and Mercury, apply half of the *śīghra* equation negatively or positively to their own *mandocca*; thus corrected, they yield the true-mean (*sphuṭamadhya*) longitude, and from the *manda* and *śīghra* equations applied in turn they become true (*sphuṭa*).

### Explanation

For the two inferior planets (Venus and Mercury), whose mean longitude equals the mean Sun, Āryabhaṭa reverses the order of the preliminary half-step:
1. Apply $\frac{1}{2}$ of the *śīghra* correction (with reversed sign) to the planet's *mandocca* (or compute the *manda* equation using $\lambda_{\text{mean}} + \frac{1}{2}\text{śīghra}$).
2. Apply the resulting *manda* correction to the mean longitude (mean Sun) to get *sphuṭamadhya*.
3. Apply the full *śīghra* correction to *sphuṭamadhya* to get the true geocentric longitude.

## 3.25

### Meaning

The distance between the Earth and the planet (*bhūtārāgrahavivara*, i.e., the *śīghra* hypotenuse *karṇa*), multiplied by its own (*manda*) hypotenuse and divided by the radius (*vyāsārdha*), becomes the planet's true distance (or orbital velocity factor) along its orbit in the *manda-nīcocca* model.

### Explanation

In Āryabhaṭa's geometric model, the radial distance from the Earth to the planet varies as the planet moves along its *manda* and *śīghra* epicycles. The product of the *manda* hypotenuse (*mandakarṇa*) and the *śīghra* hypotenuse (*śīghrakarṇa*) divided by the standard radius $R = 3438'$ gives the true geocentric distance $D$ (*karṇa*) in units scaled to the deferent radius, which also determines the planet's true apparent angular velocity and apparent angular diameter.

## Sources

1. Sanskrit text: Āryabhaṭa (499 CE); Sanskrit Wikisource, [आर्यभटीयम्](https://sa.wikisource.org/wiki/%E0%A4%86%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%AD%E0%A4%9F%E0%A5%80%E0%A4%AF%E0%A4%AE%E0%A5%8D) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)).
