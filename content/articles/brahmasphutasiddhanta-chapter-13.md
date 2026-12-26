---
title: "Brahmasphutasiddhanta — Chapter 13"
excerpt: >-
  An English translation and mathematical explanation of all forty-eight verses of
  Chapter 13 (Madhyagatyuttarādhyāya) of Brahmagupta's Brahmasphutasiddhanta,
  posing and solving inverse problems on ahargaṇa, intercalary months, omitted
  lunar days, mean longitudes without ahargaṇa, direct and retrograde nodes,
  chronological cycles, and lords of the month, year, day, and planetary hour.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 13
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "77f454f92dc884faaefcea613de896a2500c7233a389ced10725c10c0e7b1411"
---

In Chapter 13 (*Madhyagatyuttarādhyāya*, "Supplementary Chapter on Mean Motions"), Brahmagupta begins the second half of the *Brāhmasphuṭasiddhānta*—the *praśnottara* (questions-and-answers) section designed to sharpen the skill of working astronomers (*gaṇakas*). Verses 13.1–13.10 challenge the calculator with a series of inverse and non-standard problems: recovering the *ahargaṇa* from intercalary months (*adhimāsa*) or omitted lunar days (*avama*) alone, computing the mean Sun, Moon, and true *tithi* directly without first forming the *ahargaṇa*, deducing unknown *kalpa* revolution numbers from linear combinations of planetary longitudes, and computing retrograde or reverse-time motions.

Verses 13.11–13.48 supply the algorithmic answers to these problems, demonstrating algebraic manipulation of *kalpa* ratios, modular weekday arithmetic for the lords of *sāvana* months, years, and planetary hours (*kālahoreśa*), and counting rules for *vyatīpāta*, *vaidhṛta*, Jovian years, anomalistic cycles, and planetary conjunctions. Each **Meaning** translates the Sanskrit directly, and each **Explanation** gives the underlying formulas and context. [1]

## 13.1

### Meaning

I shall expound the chapters of astronomical questions together with their answers (*praśnādhyāyān sottarān*), which sharpen the intellect of calculators; by knowing them, one becomes a preceptor (*ācārya*) among wise experts of astronomical treatises (*tantravid*).

### Explanation

Introduces the *uttarādhyāya* (problem-and-solution) sequence of the *Brāhmasphuṭasiddhānta* (Chapters 13–20), matching the topical order of the earlier chapters while testing inverse and shortcut techniques.

## 13.2

### Meaning

He who, from observed intercalary months (*adhimāsakas*) with their fractional remainder (*savikala*), or from omitted lunar days (*avamarātras*), or from the *ahargaṇa* (*dyugaṇa*), knows the elapsed time of the *yuga* (*kalpa*), is a knower of the astronomical treatise on time (*kālatantrajña*).

### Explanation

Poses the inverse calendar problem: given only the accumulated *adhimāsas* (with remainder), *avamas* (with remainder), or civil days (*ahargaṇa*), reconstruct the elapsed solar time in the *kalpa*.

## 13.3

### Meaning

He who knows the omitted lunar days (*avama*) from the intercalary months with their fractional remainder, or the intercalary months from the omitted lunar days, or any desired planet from those two, is a knower of the astronomical treatise on time.

### Explanation

Extends the inverse calendar problem to converting directly between *adhimāsa* data and *avama* data, and deriving any planetary longitude from those two remainders without computing the *ahargaṇa*.

## 13.4

### Meaning

He who knows the *ahargaṇa* (*dyugaṇa*) without intercalary months and omitted lunar days, or the Sun and Moon without the *ahargaṇa*, or the true *tithi* without those two (the Sun and Moon), is a knower of the astronomical treatise on time.

### Explanation

Challenges the astronomer to bypass standard intermediate steps: (1) finding *ahargaṇa* from elapsed solar days or months alone, (2) finding mean Sun and Moon from *adhimāsa* and *avama* remainders, and (3) finding the true *tithi* directly from those remainders and equations of center.

## 13.5

### Meaning

The Moon increased by three, together with the planetary signs, etc., obtained from the Moon's revolutions diminished by another planet's revolutions—or diminished by them together with seven—equals the Moon: tell me, what are those other revolutions (*anyabhagaṇāḥ*)?

### Explanation

Poses an inverse problem in which an unknown *kalpa* revolution count *R_other* is encoded in a linear combination involving the Moon's longitude and the longitude corresponding to *R_Moon − R_other* (solved in 13.34–13.35).

## 13.6

### Meaning

Twice the sum of the Sun and Moon, increased by Mars together with the signs, etc., obtained from another planet's revolutions, equals Jupiter; diminished by them, it equals Saturn: tell me, what are those other revolutions?

### Explanation

A second linear-combination problem for recovering unknown *kalpa* revolution numbers from observed longitudes of the Sun, Moon, Mars, Jupiter, and Saturn (answered in 13.34–13.35).

## 13.7

### Meaning

He who computes mean longitudes for any desired sunrise (*iṣṭaudayika*) or for the rising of Aśvinī (*aśvinyodayika*), or finds the mean Sun—or mean longitudes as taught in the teacher's work (*gurukāryopadiṣṭa*)—is a knower of the treatise.

### Explanation

Tests the generalization of mean-motion tables from the standard Laṅkā/Ujjayinī solar sunrise epoch to arbitrary local or sidereal (*aśvinyodayika*) epochs, and scaling one planet's revolutions from another's (answered in 13.36–13.37).

## 13.8

### Meaning

He who knows direct-moving (*anulomagati*) nodes, retrograde (*pratilomagati*) planets, and weekdays (*dinavāra*) by inverse calculations (*viparīta-gaṇana*), is a knower of the astronomical treatise on time.

### Explanation

Poses the problem of running the *kalpa* epoch calculations backward (using remaining *kalpa* days *K_kalpa − K*), which reverses the apparent sense of direct and retrograde motions and reverses the weekday count (answered in 13.38–13.40).

## 13.9

### Meaning

He who knows the *vyatīpātas* and *vaidhṛtas*, Jovian years (*bṛhaspativarṣa*), cycles of apogees and perigees (*svoccanīcaparivarta*), and two-planet conjunctions (*dvigrahayoga*) in a *yuga* (*kalpa*), is a knower of the astronomical treatise on time.

### Explanation

Asks for the exact integer counts of these astronomical events over a complete *kalpa* (answered in 13.41–13.42).

## 13.10

### Meaning

He who knows the lords of the *sāvana* (civil) month, year, and planetary hour (*horeśa*), and desired sums of mean longitudes—either combined or multiplied by given multipliers—he is a calculator (*gaṇaka*).

### Explanation

Concludes the problem list with chronological rulers (month, year, hour) and linear systems of mean planetary longitudes (answered in 13.43–13.47).

## 13.11

### Meaning

Elapsed intercalary months (*gatādhimāsāḥ*) multiplied by the solar days of the *yuga* (*kalpa*), added to their own remainder (*svaśeṣa*), and divided by the *yuga*'s intercalary months, give as quotient the elapsed solar days since the beginning of the *yuga*.

### Explanation

Because `gatādhimāsa = floor(S × A_yuga / R_yuga)` with remainder `r_A`, inverting the Euclidean division gives exact elapsed solar days:
`S = (gatādhimāsa × R_yuga + r_A) / A_yuga`.

## 13.12

### Meaning

Multiply the elapsed omitted lunar days (*gatāvamāni*) by the lunar days of the *yuga*, add their own remainder (*svaśeṣa*), and divide by the *yuga*'s omitted lunar days: the quotient is another quantity (elapsed lunar days); multiply it by the *yuga*'s intercalary months (or days).

### Explanation

Inverts the *avama* relation `gatāvama = floor(C × V_yuga / C_yuga)` with remainder `r_V` to obtain total elapsed lunar days `C = (gatāvama × C_yuga + r_V) / V_yuga`, then prepares `C` to find intercalary days in the next verse.

## 13.13

### Meaning

Divided by the lunar days (of the *yuga*), that other quantity (`C`) diminished by the obtained intercalary days gives the elapsed (solar) days of the *yuga*; or diminished by the intercalary days (or *avamas*), it gives the *ahargaṇa*.

### Explanation

Using `C` from 13.12, the elapsed intercalary days are `A_days = C × A_yuga_days / C_yuga`, so elapsed solar days are `S = C − A_days`. Subtracting elapsed *avamas* from `C` similarly yields the civil day count `ahargaṇa = C − gatāvama` (note that the Sanskrit text repeats *adhimāsadinonam* in the final quarter).

## 13.14

### Meaning

From the product of the *ahargaṇa* (*dyugaṇa*) and the *yuga*'s lunar days divided by the civil days (*kudina*), place the quotient below, multiply by the *yuga*'s intercalary months (days), and divide by the lunar days (of the *yuga*); subtracting this result (the intercalary days) from the upper quantity gives the elapsed solar days of the *yuga*.

### Explanation

Computes elapsed lunar days from *ahargaṇa* (`C = K × C_yuga / K_yuga`), then finds intercalary days `A_days = C × A_yuga_days / C_yuga`, and recovers elapsed solar days `S = C − A_days`.

## 13.15

### Meaning

Multiply the *adhimāsa* remainder (*adhimāsakaśeṣa*) by the *yuga*'s civil days (*kudina*), and the *avama* remainder by the *yuga*'s intercalary months (days); their sum divided by the *yuga*'s lunar days becomes the true *adhimāsa* remainder (*sphuṭa adhimāsaśeṣa*).

### Explanation

Combines the *adhimāsa* remainder `r_A` and *avama* remainder `r_V` into a unified civil-day-compatible remainder:
`r_A_sphuṭa = (r_A × K_yuga + r_V × A_yuga) / C_yuga`,
which allows direct recovery of *ahargaṇa* in 13.16.

## 13.16

### Meaning

The product of the civil days (of the *yuga*) and the elapsed intercalary months, added to the true *adhimāsa* remainder (*spaṣṭādhimāsaśeṣa*) and divided by the *yuga*'s intercalary months, gives the *ahargaṇa*; from that, mean longitudes are found as before.

### Explanation

Using `r_A_sphuṭa` from 13.15, `K = (K_yuga × gatādhimāsa + r_A_sphuṭa) / A_yuga` recovers the *ahargaṇa* directly from *adhimāsa* and *avama* data without computing intermediate solar or lunar days.

## 13.17

### Meaning

The product of the civil days (of the *yuga*) and the elapsed *avamas*, increased by its own remainder and divided by the *yuga*'s *avamas*, gives the *ahargaṇa* (*dyugaṇa*) from the beginning of the *yuga*; from this, mean longitudes are found as before.

### Explanation

Inverts `gatāvama = floor(K × V_yuga / K_yuga)` directly in civil days:
`K = (K_yuga × gatāvama + r_V) / V_yuga`.

## 13.18

### Meaning

From the product of the elapsed (solar) months of the *yuga* and the *yuga*'s lunar months, divided by the *yuga*'s solar months, convert the quotient to days and add the current elapsed days; multiply by the civil days (of the *yuga*) and divide by the lunar days (of the *yuga*), and add one: the quotient is the *ahargaṇa*.

### Explanation

Computes *ahargaṇa* without separately forming *adhimāsas* and *avamas*: total elapsed lunar months are `(S_m × C_m) / R_m`, which converted to days (`× 30`) plus current lunar days gives `C`, and `K = (C × K_yuga) / C_yuga` (with `+ 1` for the current/truncated civil day) gives the *ahargaṇa*.

## 13.19

### Meaning

Set down the elapsed (solar) days in two places; multiply one by the intercalary months (days) and divide by the solar days (of the *yuga*), giving month-days, and add them to the first; set that result in two places, multiply one by the *avamas* and divide by the lunar days (of the *yuga*), and subtract the quotient from the first: the result is the *ahargaṇa*.

### Explanation

Direct two-step transformation from elapsed solar days `S` to *ahargaṇa* `K`:
`C = S + (S × A_yuga_days) / R_yuga`, then `K = C − (C × V_yuga) / C_yuga`.

## 13.20

### Meaning

From the *avama* remainder multiplied by the *yuga*'s intercalary months and divided by the *yuga*'s civil days, the intercalary-month remainder increased by that quotient gives the true *avama* (or true *adhimāsa* remainder), and hence the Sun and Moon.

### Explanation

Relates the *avama* remainder and *adhimāsa* remainder via the civil-day ratio so that one remainder can be converted to the other, enabling the direct computation of the Sun and Moon in 13.21–13.22.

## 13.21

### Meaning

Divide the *adhimāsa* remainder and the *avama* remainder separately by the *yuga*'s lunar days to obtain two separate quotients; convert the quotient to month-days (signs and degrees) and set down the elapsed months and days from Caitra.

### Explanation

Prepares `q_1 = r_A / C_yuga` and `q_2 = r_V / C_yuga` (scaled to month-days / degrees, at 30° per month and 1° per day) alongside `D`, the elapsed lunar months and days since Caitra śukla 1 (`30m + t`).

## 13.22

### Meaning

Added to the quotient from the *avama* remainder (`q_2`), set down in two places, [that for the Moon] multiplied by thirteen (`trayodaśaguṇāni`), and each diminished separately by the quotient from the *adhimāsa* remainder (`q_1`), give respectively the mean Sun and the mean Moon.

### Explanation

Exploits the calendar identity relating mean elongation to *tithis*: at `1°` per month-day,
`λ_Sun ≈ D + q_2 − q_1`,
and since the Moon gains `12°` per *tithi* (plus `12 × q_2`),
`λ_Moon ≈ 13 × (D + q_2) − q_1`,
yielding both mean longitudes without computing the *ahargaṇa*.

## 13.23

### Meaning

From the sum of elapsed month-days and the *avama*-remainder quotient (`D + q_2`), and from thirteen times that sum, the apogees of the Sun and Moon (*ravicandrocce*) are added to or subtracted from the *adhimāsa*-remainder quotient (`q_1`) and subtracted/added accordingly.

### Explanation

Forms the mean anomalies (*kendras*) of the Sun and Moon directly from the *adhimāsa* and *avama* remainders by folding the apogee longitudes into the `q_1` term, bypassing explicit computation of the mean Sun and Moon.

## 13.24

### Meaning

From those two anomalies (*kendras*), the two equation-of-center results (*phale*) are separately divided by twelve: the solar result is applied inversely (negative when positive, positive when negative) and the lunar result directly to the elapsed month-days joined with the *avama*-remainder quotient.

### Explanation

Computes the true *tithi* without first finding the true longitudes of the Sun and Moon. Because 1 *tithi* corresponds to `12°` of elongation `λ_Moon − λ_Sun`, dividing the solar and lunar *mandaphalas* (in degrees) by 12 converts them into *tithi* corrections:
`tithi_true = (D + q_2) + (phala_Moon − phala_Sun) / 12`.

## 13.25

### Meaning

From the product of the fractional part of the *tithi* (*tithivikala*) and sixty, divided by the difference of the daily motions of the Sun and Moon, come the *ghaṭikās* (of the *tithi*); and the *deśāntara* (terrestrial longitude correction) is subtractive or additive, while the *bhujāntara* (equation of time from solar eccentricity) is the solar *phala* in *asus* (respiration-units).

### Explanation

Converts the fractional *tithi* into *ghaṭikās* (`tithi_frac × 60 / (v_Moon − v_Sun)`), and adjusts for local longitude (*deśāntara*) and the solar equation-of-center time correction (*bhujāntara*).

## 13.26

### Meaning

Because the fractional *avama* (*avamavikala*) is civil (*sāvana*), whereas by these [other writers] it has been reckoned as lunar (*cāndra*), this problem is not known by Āryabhaṭa and his followers because of the difference in mean constants; hence it is known [here].

### Explanation

Brahmagupta notes a technical distinction between civil and lunar scaling of the *avama* remainder and remarks that the *praśnottara* methods above rely on his *Brāhmasphuṭasiddhānta* mean parameters rather than Āryabhaṭa's.

## 13.27

### Meaning

The stated revolutions, etc., with fractional remainder (*savikala*) of a known planet, multiplied by the *yuga* (*kalpa*) revolutions of the desired planet and divided by the *yuga* revolutions of the known planet, give the revolutions, etc., of the desired planet in its mean position.

### Explanation

Uses proportionality over the *kalpa*: since `λ_known / R_known = K / K_yuga = λ_desired / R_desired` (including complete revolutions in `savikala`),
`λ_desired = λ_known × R_desired / R_known`.

## 13.28

### Meaning

Or from the sum of two, three, or more (mean planets) multiplied and divided by desired factors, or from the difference of two (mean planets) multiplied by desired multipliers or divided—

### Explanation

Extends the rule of 13.27 (continued in 13.29–13.30) to any given linear combination of two or more planetary mean longitudes.

## 13.29

### Meaning

—from one revolution, etc., of a known planet relative to those desired revolutions, the revolutions, etc., with fractional remainder, multiplied by the desired revolutions, etc., with fractional remainder—

### Explanation

Forms the combined revolution count `R_comb` corresponding to the given linear combination of longitudes so that the single combined ratio determines the elapsed *ahargaṇa* or *tithis*.

## 13.30

### Meaning

—multiply the stated circles, etc. with fractional remainder (*maṇḍalādi savikalam*) by the *yuga*'s lunar days (*śaśidina*) and divide by those revolutions (`R_comb`): the quotient is the *tithis* with fractional remainder, and the true calculation (*sphuṭīkaraṇa*) proceeds as before.

### Explanation

Completes the rule of 13.28–13.29: multiplying the combined planetary arc by `C_yuga` and dividing by the combined revolution number yields elapsed lunar days (*tithis*), from which true longitudes are computed in the usual way.

## 13.31

### Meaning

Having applied *deśāntara*, etc. directly (*anulomam*) to the result obtained from the sum of the node and the Moon (*pātenduyoga*), the lunar latitude (*vikṣepa*) is found from this; thus a lunar eclipse is determined in this manner without the Sun and other bodies.

### Explanation

Because `λ_Moon + λ_Rāhu_retro` is a single linear quantity with revolution number `R_Moon + R_Rāhu`, one can compute the Moon's argument of latitude directly (applying *deśāntara* and *bhujāntara* directly) to find *vikṣepa* without computing the Sun first.

## 13.32

### Meaning

Take the *avama* remainder divided by the civil days (*kudina*), multiplied by twelve; that result, added to tenfold *tithi*-parts (*daśaguṇatithyaṃśaiḥ*), is added to the Sun to give the Moon.

### Explanation

Expresses the Moon's mean longitude directly from the Sun's mean longitude and the *tithi* data: theoretically `λ_Moon − λ_Sun = 12° × tithi + 12° × (r_V / K_yuga)` (the printed text has *daśaguṇa*, "tenfold", for the *tithi*-part term, whereas 1 *tithi* equals 12° of elongation).

## 13.33

### Meaning

Multiply the *ahargaṇa* (*dyugaṇa*) by the *yuga*'s intercalary months and divide by the *yuga*'s civil days (*bhūdina*); the revolutions, etc., obtained as quotient, added to thirteen times the mean Sun, give the Moon.

### Explanation

Uses the exact *kalpa* identity `R_Moon = R_Sun + C_m = 13 × R_Sun + A_m`, where `A_m` is the number of *adhimāsas* in a *kalpa* (`57,753,300,000 = 13 × 4,320,000,000 + 1,593,300,000`). Multiplying by `K / K_yuga` gives:
`λ_Moon = 13 × λ_Sun + (K × A_m) / K_yuga`.

## 13.34

### Meaning

Having formed the difference of the two expressions using the planetary revolutions multiplied by the desired multipliers as stated (in 13.5–13.6), divide by the civil days (*kudina*): the remainders and days—

### Explanation

Begins the solution to the unknown-revolution problems of 13.5–13.6 (continued in 13.35) by forming the combined linear expression in the *kalpa* revolution numbers and reducing modulo *kudina*.

## 13.35

### Meaning

—if the result obtained from the other revolutions is positive or negative with respect to the *yuga* revolutions of the desired planet, that other result is taken as negative or positive; subtracting or adding yields the *yuga* revolutions of the other planet.

### Explanation

Completes the inversion of the linear equation in 13.5–13.6: transferring the known planet's contribution to the opposite side with reversed sign isolates and determines the unknown *kalpa* revolution number `R_other`.

## 13.36

### Meaning

Sidereal days (*bhadināni*) diminished by a planet's revolutions are its *sāvana* days (*svasāvana*); mean longitudes for any desired sunrise or for the rising of Aśvinī (*iṣṭāśvinyodayikāḥ*) are found from their own *sāvana* days as before.

### Explanation

Just as terrestrial solar days equal sidereal rotations minus solar revolutions (`K_yuga = R_stars − R_Sun`), the interval between consecutive risings of a planet (or of Aśvinī) corresponds to `R_stars − R_planet`. Using `svasāvana` as the divisor gives mean longitudes at that star's or planet's rising.

## 13.37

### Meaning

Whatever arcminutes, etc., with fractional remainder are obtained from the revolutions to be known divided by the Sun's revolutions, multiplied by the arcminutes (with fractional part) of the mean Sun, give the mean arcminutes of the planet to be known.

### Explanation

Answers the *gurukārya* / mean-Sun problem of 13.7: since `λ_planet / λ_Sun = R_planet / R_Sun`, multiplying the mean Sun's accumulated arc by `R_planet / R_Sun` gives the planet's mean longitude.

## 13.38

### Meaning

A mean longitude computed using the revolutions for the remaining days of the *yuga* after subtracting the desired *ahargaṇa*: a direct-moving body becomes retrograde, and a retrograde body becomes direct-moving.

### Explanation

Answers 13.8 by explaining time-reversal relative to the end of the *kalpa*: evaluating motion over `K_kalpa − K` reverses the sign of every angular velocity modulo 1 revolution.

## 13.39

### Meaning

With the revolutions over the remaining civil days (`kudina − dyugaṇa`), a direct-moving body has retrograde motion, and a retrograde mean body becomes direct-moving when computed as before.

### Explanation

Restates the algebraic identity `((K_kalpa − K) × R) / K_kalpa ≡ −(K × R) / K_kalpa (mod 1)`: direct planets appear to move backward, and retrograde nodes (`Rāhu`) appear to move forward.

## 13.40

### Meaning

From seven times the *kalpa* days, subtract the *ahargaṇa* elapsed in the *kalpa* (`7 × K_kalpa − K`), and divide the remainder by seven: the remainder gives the weekdays in reverse order starting from Saturday (*śanyādikāḥ*).

### Explanation

Because `(7 × K_kalpa − K) mod 7 ≡ −K mod 7`, subtracting the *ahargaṇa* from a multiple of 7 reverses the weekday cycle, counting backward from Sunday through Saturday, Friday, and so on.

## 13.41

### Meaning

Twice the sum of the revolutions of the Sun and Moon are the *vyatīpātas* and *vaidhṛtas* (in a *kalpa*); the Jovian years (*guravaḥ*), conjoined with the planets/signs, are twelve times the revolutions of Jupiter.

### Explanation

Answers 13.9: `λ_Sun + λ_Moon` completes `R_Sun + R_Moon` revolutions in a *kalpa*, producing one *vyatīpāta* and one *vaidhṛta* per revolution, for `2 × (R_Sun + R_Moon)` total occurrences; and Jupiter's `R_Jupiter` sidereal revolutions correspond to `12 × R_Jupiter` Jovian sign-years (*bṛhaspativarṣa*).

## 13.42

### Meaning

The cycles of apogee and perigee (*svoccanīcaparivartāḥ*) are obtained by subtracting the revolutions of the primary planet (from those of its apogee, or vice versa); the difference of revolutions is the number of conjunctions (*viyogāḥ*), which pass by the excess motion of the faster planet.

### Explanation

In a *kalpa*, the number of anomalistic revolutions (returns to apogee/perigee) is `|R_planet − R_apogee|`, and the number of synodic conjunctions between any two planets is `|R_1 − R_2|`.

## 13.43

### Meaning

Divide the *ahargaṇa* (*dyugaṇa*) by thirty; double the quotient, add one, and divide by seven: the remainder gives the lord of the *sāvana* (civil) month, counting from the Sun.

### Explanation

Each 30-day *sāvana* month advances the starting weekday by `30 mod 7 = 2` days. Starting from Sunday (`1`) at `M = 0`, the lord of month `M = floor(K / 30)` is `(2M + 1) mod 7` (1 = Sun, 2 = Moon, ..., 0 = Saturn).

## 13.44

### Meaning

From the *ahargaṇa* elapsed in the *kalpa* divided by three hundred and sixty, double the quotient, add one, and divide by seven: (the remainder) gives the lord of the *sāvana* year, counting from the Sun.

### Explanation

Gives the rule for the 360-day *sāvana* year lord. Note that the printed text states *dviguṇam* ("doubled"), whereas `360 mod 7 = 3` (matching *catur*, the 4th day = `+3`, in 13.46), so the exact weekday advance per 360-day *sāvana* year is 3 (`(3Y + 1) mod 7`).

## 13.45

### Meaning

Multiply the *horās* (half-signs) of the Ascendant minus the Sun (*arkonalagnahorāḥ*) by five, with fractional parts (or adding one if integer), and divide by seven: the remainder gives the lord of the current planetary hour (*kālahoreśa*), counting from the lord of the day.

### Explanation

Because `(λ_lagna − λ_Sun) / 15°` measures elapsed hours since sunrise (`24 hours = 360°`), and the planetary hour lords cycle in reverse weekday order (`Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars`, i.e., `−2 ≡ +5 mod 7` per hour), multiplying elapsed *horās* by 5 modulo 7 gives the *horeśa* relative to the day-lord.

## 13.46

### Meaning

The lords of the *sāvana* month, *sāvana* year, civil day, and planetary hour are respectively the third (`+2`), fourth (`+3`), immediate next (`+1`), and sixth (`+5`) [in the weekday sequence]; or twice the elapsed *ghaṭikās* of the day divided by five (gives the elapsed hours): this is another view.

### Explanation

Summarizes the inclusive weekday increments (`+2` for 30-day month, `+3` for 360-day year, `+1` for civil day, `+5` for planetary hour), and notes the standard time conversion `hours = 2 × ghaṭikās / 5` (since `60 ghaṭikās = 24 hours`).

## 13.47

### Meaning

The total sum (*gacchadhana*), increased or diminished separately by the known quantities multiplied by the desired multipliers, added together and divided by the number of terms (*pada*) increased or diminished by the multiplier, gives the total sum (*sarvadhana*); from this, the remaining individual terms are found.

### Explanation

Provides the general linear-algebraic elimination rule for solving simultaneous linear combinations of mean longitudes (as posed in 13.10).

## 13.48

### Meaning

This thirteenth chapter, the Supplementary Chapter on Mean Motions (*Madhyottara*), consists of forty-nine *āryā* verses; knowing even this single chapter, one becomes a master among astronomers in the theory of mean motions.

### Explanation

The colophon concludes Chapter 13; while the verse states forty-nine *āryā* verses, the printed edition preserves forty-eight verses (13.1–13.48).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
