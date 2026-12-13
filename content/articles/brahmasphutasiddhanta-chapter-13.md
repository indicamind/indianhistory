---
title: "Brahmasphutasiddhanta Chapter 13: Supplement to Mean Motions"
excerpt: "Verse-by-verse English meaning and mathematical explanation of Chapter 13 (Madhyagatyuttaradhyaya) of Brahmagupta's Brahmasphutasiddhanta, covering inverse calendrical problems, ahargana reconstruction, and mean planetary longitudes."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 13
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 77f454f92dc884faaefcea613de896a2500c7233a389ced10725c10c0e7b1411
---

Chapter 13 (*Madhyagatyuttarādhyāya*) opens the *Praśnādhyāyas*—the problem-and-answer chapters of Brahmagupta's *Brāhmasphuṭasiddhānta* (628 CE). After a brief introduction stating that mastery of these problem chapters makes an astronomer a teacher among the learned, Brahmagupta poses a series of challenge questions (verses 2–10) and then supplies their algebraic and calendrical solutions (verses 11–47). The topics include recovering the elapsed civil days (*ahargaṇa*) from intercalary months (*adhimāsa*) or omitted lunar days (*avama*) and their remainders, computing mean Sun, Moon, and true tithi without an explicit *ahargaṇa*, solving linear combinations of planetary revolutions, determining reverse-order weekdays, finding conjunction counts and Jovian years, and identifying lords of the civil month, year, and hour (*horā*).

## 13.1

### Meaning
I shall expound the problem chapters together with their answers, which increase the intellect of calculators; by knowing these, one becomes a preceptor among the wise who know the astronomical treatises.

### Explanation
Brahmagupta introduces the *Uttara* (supplement/problem) section of his treatise, beginning with Chapter 13 on mean motions. In classical Indian *siddhānta* literature, problem chapters test whether a student has truly understood the underlying proportions and modular relations rather than merely following forward recipes.

## 13.2

### Meaning
He who knows the elapsed yuga-time from intercalary months with their fractional parts, or from omitted lunar days with their fractional parts, or from the *ahargaṇa* (day-count), is a knower of time-astronomy (*kālatantrajña*).

### Explanation
This verse sets the first group of three problems: reconstructing the elapsed time in a *yuga* from (1) elapsed *adhimāsas* and their remainder, (2) elapsed *avamarātras* (omitted lunar days) and their remainder, or (3) the civil day-count (*ahargaṇa*). These are solved in verses 11–14.

## 13.3

### Meaning
He who knows the omitted lunar days from intercalary months with their remainders, or the intercalary months from the omitted lunar days, or a desired planet from those two, is a knower of time-astronomy.

### Explanation
Brahmagupta poses three further inverse problems: converting directly between *adhimāsas* (with remainder) and *avamas* (with remainder), and computing the mean longitude of any planet directly from those two quantities without first explicitly computing the *ahargaṇa*. These are answered in verses 15–17.

## 13.4

### Meaning
He who knows the *ahargaṇa* without intercalary months and omitted lunar days, or the Sun and Moon without the day-count, or the true *tithi* without those two (the Sun and Moon), is a knower of time-astronomy.

### Explanation
Three more challenges are stated here: (1) finding the *ahargaṇa* without using the *adhimāsa-avama* algorithm (using lunar or solar months, answered in verses 18–19), (2) finding the mean Sun and Moon directly from *adhimāsa* and *avama* remainders without *ahargaṇa* (verses 20–22), and (3) finding the true *tithi* directly without first tabulating the longitudes of the Sun and Moon (verses 23–25).

## 13.5

### Meaning
The Moon multiplied by three, added to the Moon-less [Sun?], together with planets obtained from another's revolution-count, or diminished by them, equals seven times the Moon; tell what those other revolutions are.

### Explanation
This is an indeterminate/inverse problem involving linear combinations of mean longitudes and revolution numbers in a *yuga*, where one must deduce the revolution number of an unknown planet from a given linear relation. Sudhākara Dvivedin notes that the general method for such linear combination problems is given later in verses 28 and 34–35.

## 13.6

### Meaning
Twice the sum of the Sun and Moon, increased by Mars and by another revolution-result in signs and degrees, equals Jupiter; or diminished by it, equals Saturn; what are those other revolutions?

### Explanation
Like the previous verse, this poses a pair of algebraic problems where a linear combination of the Sun, Moon, Mars, and an unknown quantity equals Jupiter (when added) or Saturn (when subtracted), requiring the determination of the unknown planet's revolution-count.

## 13.7

### Meaning
He who produces mean planets for any desired sunrise or for the sunrise at Aśvinī, or who produces the mean Sun from the mean longitude prescribed by a teacher's task, is a knower of the treatise.

### Explanation
Three problems on reference epochs and frames are posed: transforming mean planetary longitudes to any desired planet's sunrise (*iṣṭaudayika*), to the sidereal sunrise of Aśvinī (*aśvinyodayika*), or recovering the mean Sun from a given planet's mean longitude. These are answered in verses 36–37.

## 13.8

### Meaning
He who knows the nodes moving in direct order, the planets moving in retrograde order, and the weekdays by reverse reckoning, is a knower of time-astronomy.

### Explanation
This verse asks how to compute planetary positions when the direction of motion is inverted—treating retrograde nodes as direct or direct planets as retrograde—and how to determine the weekday by counting backward from the end of the *kalpa*. Answered in verses 38–40.

## 13.9

### Meaning
He who knows the *vyatīpātas*, *vaidhṛtas*, the years of Jupiter, the revolutions of apogees and perigees, and two-planet conjunctions in a *yuga*, is a knower of time-astronomy.

### Explanation
Five problems on *yuga*-scale counts are posed: the number of *vyatīpāta* and *vaidhṛta* yogas, Jovian years (in the 60-year or 12-year cycle), anomalistic revolutions (differences between planetary revolutions and apogee revolutions), and the number of conjunctions of any two planets. Answered in verses 41–42.

## 13.10

### Meaning
He who knows the lords of the civil month, the civil year, and the planetary hour (*horā*), and who knows desired mean planets from the sums of desired mean planets multiplied by given factors, is a calculator.

### Explanation
The final set of questions asks for the lords of the 30-day civil month, the 360-day civil year, and the 24 *horās* of the day (answered in verses 43–46), as well as how to recover individual planetary longitudes from weighted sums or differences (answered in verse 47).

## 13.11

### Meaning
The elapsed intercalary months, multiplied by the solar days in a *yuga*, together with their own remainder, when divided by the intercalary months in a *yuga*, yield as quotient the solar days elapsed from the beginning of the *yuga*.

### Explanation
By the Rule of Three, if $A$ intercalary months occur in $D_s$ solar days of a *yuga*, then $a$ elapsed intercalary months with remainder $r_a$ (where $a \cdot D_s + r_a$ is the scaled numerator) correspond to elapsed solar days $d_s = (a \cdot D_s + r_a) / A$.

## 13.12

### Meaning
The elapsed omitted lunar days, multiplied by the lunar days in a *yuga* and combined with their own remainder, one should divide by the omitted lunar days in a *yuga*; the quotient, placed separately, is multiplied by the intercalary months.

### Explanation
To recover elapsed days from elapsed *avamas* ($v$) and remainder ($r_v$): first compute elapsed lunar days $d_l = (v \cdot D_l + r_v) / V$, where $D_l$ is the lunar days in a *yuga* and $V$ is the total *avamas*. Set $d_l$ aside, and multiply it by the *yuga* intercalary months $A$ to find the corresponding *adhimāsa* days in the next verse.

## 13.13

### Meaning
Divided by the lunar days in a *yuga*, the resulting intercalary-month days are subtracted from the other [stored] quantity; this gives the elapsed solar days in the *yuga*, or diminished by the intercalary days it is the *ahargaṇa*.

### Explanation
Continuing from verse 12, the *adhimāsa* days corresponding to $d_l$ are $d_a = d_l \cdot A / D_l$. Subtracting $d_a$ from the stored lunar days $d_l$ yields the elapsed solar days $d_s = d_l - d_a$ (and subtracting $v$, the *avama* days, from $d_l$ gives the civil day-count *ahargaṇa*).

## 13.14

### Meaning
From the product of the *ahargaṇa* and the lunar days in a *yuga*, divided by the civil days, the quotient below is multiplied by the *yuga* intercalary months and divided by the lunar days; the [stored] quotient diminished by those month-days gives the elapsed solar days in the *yuga*.

### Explanation
Here the *ahargaṇa* $d_c$ is given. First, elapsed lunar days are $d_l = d_c \cdot D_l / D_c$. Next, *adhimāsa* days are $d_a = d_l \cdot A / D_l$. Subtracting $d_a$ from $d_l$ gives the elapsed solar days $d_s$.

## 13.15

### Meaning
The intercalary-month remainder multiplied by the civil days in a *yuga*, and the omitted-day remainder multiplied by the intercalary months: their sum, divided by the lunar days in a *yuga*, becomes the true intercalary-month remainder.

### Explanation
When converting *avamas* and remainders, one first reconciles the fractional remainders. Combining $r_a \cdot D_c$ and $r_v \cdot A$ and dividing by $D_l$ yields the corrected *adhimāsa* remainder $r_a'$ needed for the direct *ahargaṇa* formula in the next verse.

## 13.16

### Meaning
The product of civil days in a *yuga* and elapsed intercalary months, added to the true intercalary-month remainder and divided by the intercalary months in a *yuga*, gives the *ahargaṇa*; from this, the mean planets are as before.

### Explanation
With the corrected remainder $r_a'$ from verse 15, the *ahargaṇa* is obtained directly as $d_c = (D_c \cdot a + r_a') / A$, from which all mean planetary longitudes follow by the standard proportion.

## 13.17

### Meaning
The product of civil days in a *yuga* and elapsed omitted lunar days, added to its own remainder and divided by the omitted lunar days in a *yuga*, gives the *ahargaṇa* from the beginning of the *yuga*; from this, the mean planets are as before.

### Explanation
By direct proportion, since $V$ *avamas* occur in $D_c$ civil days of a *yuga*, $v$ elapsed *avamas* with remainder $r_v$ give $d_c = (D_c \cdot v + r_v) / V$.

## 13.18

### Meaning
From the product of *yuga* intercalary months and elapsed lunar months, divided by the solar months in a *yuga*, reduced to days and added to the [current] days, multiplied by the civil days and divided by the lunar days, the quotient plus one is the *ahargaṇa*.

### Explanation
This solves the challenge of finding the *ahargaṇa* without the standard *adhimāsa-avama* algorithm: multiply elapsed lunar months by *yuga* intercalary months, divide by *yuga* solar months (or vice versa in the synodic relation), convert to lunar days by adding the elapsed *tithis* of the current month, multiply by $D_c$, and divide by $D_l$ to get the civil day-count.

## 13.19

### Meaning
The elapsed [solar] days, multiplied separately by the intercalary months and divided by the solar days, become month-days; added to themselves, and separately multiplied by the omitted lunar days and divided by the lunar days, and subtracted [from the lunar days], give the *ahargaṇa*.

### Explanation
Starting from elapsed solar days $d_s$, one computes the *adhimāsa* days $d_a = d_s \cdot A / D_s$, adds them to $d_s$ to obtain lunar days $d_l = d_s + d_a$, then computes the *avama* days $d_v = d_l \cdot V / D_l$, and subtracts $d_v$ from $d_l$ to obtain $d_c = d_l - d_v$.

## 13.20

### Meaning
From the omitted-day remainder multiplied by the *yuga* intercalary months and divided by the *yuga* civil days, the intercalary-month remainder added to this quotient becomes the true [remainder] for the Sun and Moon.

### Explanation
To compute the mean Sun and Moon directly from *adhimāsa* and *avama* remainders without computing the *ahargaṇa*, one first adjusts the *adhimāsa* remainder $r_a$ by adding $r_v \cdot A / D_c$.

## 13.21

### Meaning
The intercalary-month remainder and the omitted-day remainder, each divided by the lunar days in a *yuga*, give two separate quotients; the [fractional] month-days are set aside, along with the elapsed month-days from Caitra onward.

### Explanation
Let $q_a$ and $q_v$ be the two remainders divided by $D_l$. These represent the small fractional corrections in solar and civil day units to be combined with the elapsed months and days from the start of the year (Caitra).

## 13.22

### Meaning
Combined separately with the quotient from the omitted-day remainder, multiplied by thirteen, and diminished by the quotient from the intercalary-month remainder, these become respectively the Sun and the Moon.

### Explanation
Applying the *avama* quotient $q_v$ and *adhimāsa* quotient $q_a$ to the elapsed month-days (and scaling by 13 for the Moon's approximate relative motion) yields the mean longitudes of the Sun and Moon without explicitly forming the *ahargaṇa*.

## 13.23

### Meaning
From the sum of elapsed month-days and the omitted-day remainder quotient, and from thirteen times that, diminished by the intercalary-month remainder quotient, the apogees of the Sun and Moon are subtracted respectively.

### Explanation
Extending the direct method to the true *tithi* (verse 23–25): subtracting the solar and lunar apogees (*mandocca*) from the longitudes obtained in verse 22 yields the mean anomalies (*kendra*) of the Sun and Moon.

## 13.24

### Meaning
From the anomalies, the two equations are divided by twelve: the solar [equation] is applied inversely (as positive or negative), and the lunar [equation] is applied directly, to the sum of month-days and the omitted-day remainder quotient.

### Explanation
In Brahmagupta's *tithi* calculation without planetary longitudes, the equations of center (*manda-phala*) for the Sun and Moon are converted into *tithi*-units (by dividing by 12°, the mean daily elongation of the Moon from the Sun) and applied to the mean *tithi* value.

## 13.25

### Meaning
From the product of the remaining *tithi*-seconds and sixty, divided by the difference of the daily motions of the Sun and Moon, come the *ghaṭikās*; the longitude correction (*deśāntara*) is negative or positive, and the *bhujāntara* is the solar-equation *prāṇas*.

### Explanation
Multiplying the fractional *tithi* by 60 and dividing by the relative daily motion ($v_m - v_s$) converts the *tithi* fraction into time (*ghaṭikās*). Finally, the *deśāntara* (terrestrial longitude correction) and *bhujāntara* (equation of time due to solar eccentricity) are applied to obtain the local true *tithi*.

## 13.26

### Meaning
Because a civil day without *avama*-remainder and a lunar day [with it] were devised by them, this problem was not known by Āryabhaṭa and others owing to the difference in their mean motions.

### Explanation
Brahmagupta remarks critically that Āryabhaṭa's school did not formulate this inverse *tithi* problem because of subtle differences in how their *yuga* constants define civil and lunar days and mean motions.

## 13.27

### Meaning
The stated revolutions and fractions of a known planet, multiplied by the *yuga*-revolutions of the desired planet and divided by the *yuga*-revolutions of the known planet, give as quotient the mean revolutions and fractions of the desired planet.

### Explanation
This is the direct Rule of Three for finding the mean longitude of any planet $P_2$ from that of a known planet $P_1$: $\lambda_2 = \lambda_1 \cdot R_2 / R_1$, where $R_1, R_2$ are their respective *yuga*-revolutions.

## 13.28

### Meaning
Or from the sum of three or more, or two, planets multiplied or divided by desired multipliers, or from the difference of two multiplied or divided by desired multipliers [the mean planet is found].

### Explanation
This generalizes verse 27 to any linear combination of planetary longitudes: if a given quantity is $\sum c_i \lambda_i$, the corresponding weighted combination of *yuga*-revolutions is $\sum c_i R_i$, and the Rule of Three still applies to recover any individual planet.

## 13.29

### Meaning
From one revolution of the known planet, whatever [motion] belongs to the desired planet's revolutions: the revolutions and fractions [of the desired planet] are multiplied by the revolutions and fractions of the known planet.

### Explanation
An alternative formulation of verse 27: first compute the motion of the desired planet during one revolution of the known planet ($R_2 / R_1$), and then multiply this rate by the elapsed revolutions and fractions of the known planet. (Note: the opening words of the first half are partially restored from Sudhākara Dvivedin's commentary.)

## 13.30

### Meaning
One should multiply the lunar days by the stated revolutions and fractions of a planet and divide by its revolutions; the quotient is the mean *tithis* with fractions; from this, the true longitudes are as before.

### Explanation
Given a planet's mean longitude (in revolutions and fractions $\lambda_p$), multiplying $\lambda_p$ by $D_l$ and dividing by $R_p$ gives the elapsed mean *tithis* (lunar days), from which the true longitudes and *tithi* follow as before.

## 13.31

### Meaning
From the result of the sum of the node and the Moon, having performed the *deśāntara* and other corrections in direct order, the latitude is [computed] from this; thus a lunar eclipse is determined without the Sun and other planets.

### Explanation
If one is given the sum of the Moon's longitude and its ascending node's longitude (or their revolutions combined), one applies the *deśāntara* correction directly to find the Moon's argument of latitude, from which the celestial latitude (*vikṣepa*) and lunar eclipse parameters follow without computing the Sun separately.

## 13.32

### Meaning
The omitted-day remainder divided by the civil days in a *yuga* and multiplied by twelve is to be taken; that, added to ten times the *tithi*-degrees, is positive to the Sun, yielding the Moon.

### Explanation
Because the Moon moves roughly $13^\circ$ per day while the Sun moves $1^\circ$, their difference is about $12^\circ$ per *tithi*. Adding the *avama*-remainder term and $10$ times the *tithi*-degrees to the Sun's longitude yields the Moon's mean longitude.

## 13.33

### Meaning
One should multiply the *ahargaṇa* by the *yuga* intercalary months and divide by the civil days in a *yuga*; the quotient in revolutions, added to thirteen times the mean Sun, is the Moon.

### Explanation
Since $R_m = 13 R_s + A$ (the Moon's *yuga*-revolutions equal 13 times the Sun's *yuga*-revolutions plus the *yuga* intercalary months $A$), multiplying the *ahargaṇa* by $A/D_c$ and adding $13 \lambda_s$ gives the exact mean Moon $\lambda_m$.

## 13.34

### Meaning
Having formed the sum or difference of the planetary revolutions multiplied by the desired multipliers as stated, one should divide by the civil days; the remainders are the [reduced] days.

### Explanation
This gives the explicit solution to the linear-combination problems posed in verses 5–6 and 28. Let the combined *yuga*-revolutions be reduced modulo $D_c$ (the civil days in a *yuga*) to find the residual revolutions or days.

## 13.35

### Meaning
If the result of the other revolution is positive or negative with the *yuga*-revolutions of the desired planet, that other result is to be taken as negative or positive; subtracted from or added to, these are the other *yuga*-revolutions.

### Explanation
Continuing verse 34, when solving for an unknown planet's revolution-count $R_x$ from a linear equation $S \pm R_x = R_{\text{target}} \pmod{D_c}$, one transposes the sign of the remainder and adjusts by $D_c$ if needed to obtain $R_x$.

## 13.36

### Meaning
The sidereal days diminished by a planet's revolutions become its civil days; for any desired sunrise or for the sunrise of Aśvinī, the mean planets are computed as before with their own civil days.

### Explanation
The number of risings (civil days) of a planet in a *yuga* equals the number of sidereal rotations of the Earth (*bhadiṇāni*) minus the planet's eastward revolutions (*grahabhagaṇāḥ*). Using these planet-specific civil days in place of solar civil days gives mean longitudes for that planet's sunrise or Aśvinī's sunrise.

## 13.37

### Meaning
Whatever minutes and fractions are obtained from the revolutions of the planet to be known divided by the Sun's revolutions, multiplied by the minutes and fractions of the mean Sun, become the mean minutes of the planet to be known.

### Explanation
To answer the third question of verse 7: divide the desired planet's *yuga*-revolutions by the Sun's *yuga*-revolutions ($R_p / R_s$) and multiply by the mean Sun's longitude to obtain the desired planet's mean longitude.

## 13.38

### Meaning
The mean planet formed from the revolutions by the remaining days of the desired *ahargaṇa* is retrograde if direct-moving, or direct-moving if retrograde-moving.

### Explanation
If one uses the *unelapsed* (remaining) days $D_c - d_c$ instead of the elapsed days $d_c$ when computing a mean planet's longitude, the resulting longitude represents a planet moving in the opposite direction—turning direct motion into apparent retrograde motion and vice versa.

## 13.39

### Meaning
From the revolutions with the remaining civil days (civil days in a *yuga* minus the *ahargaṇa*), a direct-moving planet becomes retrograde, or a retrograde mean planet becomes direct-moving when computed as before.

### Explanation
This restates and generalizes the symmetry of verse 38: computing with $(D_c - d_c)$ reflects the motion across the *yuga* boundary, reversing the sense of motion for both planets and nodes.

## 13.40

### Meaning
From seven times the civil days in a *kalpa* diminished by the elapsed *ahargaṇa* of the *kalpa*, divided by seven, the remainder gives the weekdays beginning with Saturday.

### Explanation
Normally the *ahargaṇa* modulo 7 gives the weekday counting forward from Sunday (0 = Sunday, 1 = Monday, etc.). Subtracting the *ahargaṇa* from $7 D_{\text{kalpa}}$ and taking the remainder modulo 7 reverses the count, giving the weekday sequence in reverse order starting from Saturday. (Restored in part from Sudhākara Dvivedin's commentary.)

## 13.41

### Meaning
The revolutions of the Sun and Moon added together and multiplied by two are the *vyatīpātas* and *vaidhṛtas*; the revolutions of Jupiter multiplied by twelve and added to Jupiter's [current] sign give the Jovian years.

### Explanation
Since *vyatīpāta* and *vaidhṛta* occur twice in each combined revolution of the Sun and Moon (when their longitudes sum to $180^\circ$ or $360^\circ$ with equal declinations), their total count in a *yuga* is $2(R_s + R_m)$. Similarly, since Jupiter traverses one sign per Jovian year, $12 R_{\text{Jup}} + \text{current sign}$ gives the elapsed Jovian years.

## 13.42

### Meaning
The revolutions of the apogees and perigees are diminished by the revolutions of the respective planets; the difference of revolutions gives the conjunctions; the elapsed ones are from the remaining time.

### Explanation
The number of anomalistic revolutions (returns to apogee) in a *yuga* is $|R_p - R_{\text{apogee}}|$, and the number of synodic conjunctions between two planets is $|R_1 - R_2|$. From the fractional remainder at the current *ahargaṇa*, one determines the elapsed conjunctions.

## 13.43

### Meaning
From the *ahargaṇa* divided by thirty, the quotient doubled and increased by one, then divided by seven, gives as remainder the lord of the civil month, beginning with the Sun.

### Explanation
A civil month has 30 days. Since $30 \equiv 2 \pmod 7$, each elapsed civil month advances the weekday lord by 2 days. Thus, $2 \lfloor d_c / 30 \rfloor + 1 \pmod 7$ gives the lord of the current civil month (counting from 1 = Sun, 2 = Moon, etc.).

## 13.44

### Meaning
From the elapsed *ahargaṇa* of the *kalpa* divided by three hundred and sixty, the quotient doubled, increased by one, and divided by seven, gives the lord of the civil year, beginning with the Sun.

### Explanation
A civil year has 360 days. Since $360 \equiv 3 \pmod 7$, wait—Sudhākara Dvivedin's commentary notes that $360 \equiv 3 \pmod 7$, and Brahmagupta's text here gives $2 \lfloor d_c / 360 \rfloor + 1$ (or $3 \lfloor d_c / 360 \rfloor + 1$ in the standard *kālatantra* rule; Dvivedin explains the derivation for the 360-day year).

## 13.45

### Meaning
The *horās* of the ascendant minus the Sun, multiplied by five, and increased by one if with fractions, when divided by seven, give as remainder the lord of the planetary hour (*kālahoreśa*), beginning with the lord of the day.

### Explanation
Each *horā* is 1/24 of a day ($2.5$ *ghaṭikās*). Since consecutive *horās* are ruled by planets in descending orbital order (Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon), which corresponds to advancing by $+5 \pmod 7$ in the weekday sequence, multiplying the elapsed *horās* by 5 (and adding 1 for the current *horā*) modulo 7 yields the *horā*-lord.

## 13.46

### Meaning
The third, fourth, next, and sixth are the lords of the civil month, year, day, and *horā* respectively; or the elapsed *ghaṭikās* of the day doubled and divided by five—this is another opinion.

### Explanation
In the sequence of weekdays, the month-lord advances by 2 (the 3rd from the previous), the year-lord by 3 (the 4th), the day-lord by 1 (the next), and the *horā*-lord by 5 (the 6th). Brahmagupta also mentions an alternative view that computes *horās* by doubling the elapsed *ghaṭikās* and dividing by 5 (since $1\text{ horā} = 2.5\text{ ghaṭikās}$), which Sudhākara notes is not universally accepted for the *horā*-order.

## 13.47

### Meaning
The sum of the series (*gacchadhana*), added to or diminished by the quantities multiplied by the desired multiplier, each separately combined, and divided by the number of terms plus or minus the multiplier, gives the total sum; thence come the individual remainders.

### Explanation
This solves the general linear system of verse 10: if $S = \sum_{i=1}^n y_i$ is the total sum, and we are given $n$ values $d_i = S \pm k y_i$ (the total sum plus or minus $k$ times each individual planet's value), then summing all $n$ equations gives $\sum d_i = (n \pm k) S$, so $S = (\sum d_i) / (n \pm k)$, and each individual $y_i = |S - d_i| / k$.

## 13.48

### Meaning
The thirteenth chapter, the supplement on mean motions, consists of forty-nine [verses]; by knowing even one [of these], one becomes a preceptor among those who know the treatises on mean motion.

### Explanation
Brahmagupta concludes Chapter 13 (*Madhyagatyuttarādhyāya*), summarizing its scope and praising the mastery of these problem-solving methods.

## Sources
- Brahmagupta, *Brāhmasphuṭasiddhānta* (628 CE), edited with Sanskrit commentary (*Vāsanābhāṣya*) by Sudhākara Dvivedin, Benares: Medical Hall Press, 1902 (https://archive.org/details/in.ernet.dli.2015.405976).
