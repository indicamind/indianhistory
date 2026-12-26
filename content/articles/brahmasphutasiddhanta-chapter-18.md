---
title: "Brahmasphutasiddhanta — Chapter 18"
excerpt: >-
  An English translation and mathematical explanation of all 102 verses of
  Chapter 18 (Kuṭṭakādhyāya) of Brahmagupta's Brahmasphutasiddhanta, covering
  linear indeterminate equations (kuṭṭaka and Chinese Remainder Theorem),
  arithmetic of zero and negative numbers, operations on surds, quadratic
  equations, bilinear (bhāvitaka) equations, and Brahmagupta's composition
  identity for Pell's equation (vargaprakṛti).
scriptureChapterFor: brahmasphutasiddhanta
chapter: 18
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "b394dc2633f9048c22893b07c5ed5d083c1fb75ac42ab5615d52d710850d2e5f"
---

Chapter 18 (*Kuṭṭakādhyāya*, "Chapter on the Pulverizer and Algebra") is one of the landmark texts in the history of mathematics. Recognizing that inverse astronomical problems almost always reduce to indeterminate or algebraic equations, Brahmagupta systematically develops *kuṭṭākāra* (linear Diophantine equations `ax ± c = by` and simultaneous congruences), symbolic arithmetic (*bījagaṇita*), and second-degree indeterminate equations.

Among the chapter's enduring contributions are the first complete rules for arithmetic with zero and negative quantities (18.30–18.35), explicit operations on quadratic surds (18.37–18.40), both standard forms of the quadratic formula (18.44–18.45), factoring rules for bilinear *bhāvitaka* equations (18.60), and Brahmagupta's composition identity (*bhāvanā*) for solving *vargaprakṛti* (`Dx² ± c = y²`, Pell's equation, 18.64–18.70). The final third of the chapter applies these tools to challenging astronomical congruence and Diophantine problems—including `92x² + 1 = y²` and `83x² + 1 = y²`—that test mastery of *kalpa* planetary remainders. Each **Meaning** translates the Sanskrit directly, and each **Explanation** expresses the rules in modern algebraic notation. [1]

## 18.1

### Meaning

Because astronomical questions generally cannot be solved without *kuṭṭākāra* (the pulverizer), I shall now declare *kuṭṭākāra* together with problems (*praśnas*).

### Explanation

Introduces *kuṭṭākāra* (literally "pulverizer", the Euclidean-algorithm method for linear Diophantine equations and congruences) as indispensable for inverse problems in mathematical astronomy.

## 18.2

### Meaning

By knowing *kuṭṭaka* (linear indeterminate equations), zero (*kha*), negative (*ṛṇa*) and positive (*dhana*) numbers, the unknown (*avyakta*), middle-term elimination (*madhyaharaṇa*, quadratics), single-variable and *bhāvitaka* (product) equations, and *vargaprakṛti* (square-nature equations), one becomes an *ācārya* among experts of treatises.

### Explanation

Outlines the complete algebraic syllabus of Chapter 18, moving from linear congruences to signed arithmetic, polynomials, quadratics, bilinear equations, and Pell-type equations.

## 18.3

### Meaning

Divide the remainder-difference of the divisor of the larger remainder (*adhikāgrabhāgahāra*) by the divisor of the smaller remainder (*ūnāgracheda*); divide the two divisors mutually (*parasparahṛtam*), and set down the quotients one below another separately.

### Explanation

Begins the generalized *sāgra-kuṭṭaka* (Chinese Remainder Theorem) algorithm for solving simultaneous congruences `N ≡ a_1 (mod m_1)` and `N ≡ a_2 (mod m_2)` by applying the Euclidean algorithm to `m_1` and `m_2` (continued in 18.4–18.5).

## 18.4

### Meaning

Multiply the final remainder by a chosen number (*iṣṭaguṇita*) such that, combined with the difference of the two remainders (`a_1 − a_2`), it divides evenly [by the last divisor]; place that multiplier (*guṇaka*) and the quotient (*labdha*) beneath the chain (*vallī*), and multiply the penultimate term by the one above it—

### Explanation

Finds the base solution `(k, q)` at the bottom of the Euclidean chain (`r_last · k ± Δa = d_last · q`) and prepares the upward back-substitution (*vallī* contraction) in 18.5.

## 18.5

### Meaning

—each term multiplied by the one above it and added to the last gives the final *agra* value; dividing this by the divisor of the smaller remainder (*hīnāgracheda*), the remainder multiplied by the divisor of the larger remainder and increased by the larger remainder becomes the joint remainder (*agra*).

### Explanation

Completes the *sāgra-kuṭṭaka* solution: upward reduction of the quotient column gives `x mod m_2`, and `N = m_1 x + a_1` (reduced mod `m_1 m_2`) satisfies both congruences simultaneously.

## 18.6

### Meaning

The product of the divisors (`m_1 m_2`) is the joint *yuga* of the two, and the joint remainder (*agra*) is the elapsed *yuga* time for the pair; in this way, by *kuṭṭākāra*, the elapsed *yuga* time for three or more planets is obtained.

### Explanation

Applies the solution iteratively to combine three or more planetary congruences: once two planets are merged into a single congruence modulo `lcm(m_1, m_2)` (or `m_1 m_2`), it is combined with the third, and so forth.

## 18.7

### Meaning

The revolutions-etc. remainder is the *agra* divided by its divisor (*cheda*), and zero (`0`) is the remainder divided by the civil-day remainder (*dinajaśeṣa*); their joint *agra*, divided by the revolutions-and-day remainder, is the *ahargaṇa* (*dyugaṇa*).

### Explanation

Reduces the single-planet *ahargaṇa* recovery problem (`(K · R) mod K_kalpa = rem`) to a *kuṭṭaka* equation `R · K − K_kalpa · q = rem`.

## 18.8

### Meaning

That by which the civil-day remainder of revolutions, etc., is multiplied for two remainders of circles, etc. reduced to a common divisor: their product gives the *ahargaṇa* and the rest.

### Explanation

Extends *kuṭṭaka* to fractional planetary remainders (degrees, arcminutes, arcseconds) by clearing denominators to a common divisor.

## 18.9

### Meaning

Divide the multiplier (*guṇakāra*, `a`) and divisor (*bhāgahāra*, `b`) mutually; by the final remainder (`g = gcd(a, b)`), divide both so they have no common divisor (*niśchedau*); then divide those two reduced numbers mutually—

### Explanation

Prepares the reduced *niragra-kuṭṭaka* (`ax − c = by` with `gcd(a, b) = 1`) by cancelling `gcd(a, b)` first (continued in 18.10–18.11).

## 18.10

### Meaning

—set down the quotients one below another; multiply the final remainder by a chosen multiplier such that, diminished by one (`ekahīnam`), it divides evenly; place that multiplier and the quotient at the bottom—

### Explanation

Solves the normalized unit-remainder Euclidean step `r_last · k − 1 = d_last · q` so that multiplying later by any target `c` yields the solution directly.

## 18.11

### Meaning

—multiply the term above the last by the penultimate and add the last, repeating upward; divide the top result by the reduced divisor (`b / g`): the remainder is thus the constant pulverizer (*sthirakuṭṭaka*).

### Explanation

Computes the modular inverse `a⁻¹ (mod b)` (*sthirakuṭṭaka*) once and for all via the *vallī* upward reduction, so any right-hand side `c` can be solved by simple multiplication.

## 18.12

### Meaning

From the desired revolutions-etc. remainder multiplied by its *sthirakuṭṭaka* and reduced modulo its own [reduced] divisor (*svabhāgahāra*), the remainder is the *ahargaṇa* (*dyugaṇa*), which may be increased by multiples of the reduced multiplier and divisor (*nirapavarta*).

### Explanation

Gives the general solution `K = (c · sthirakuṭṭaka) mod b' + t · b'` (and correspondingly `q = q_0 + t · a'`) for `ax − c = by` after dividing out `g = gcd(a, b)`.

## 18.13

### Meaning

Thus, among even and odd numbers of quotients, what is negative becomes positive and positive becomes negative; this reversal of negative and positive is to be applied to the multiplicand (*guṇya*) and additive constant (*prakṣepa*).

### Explanation

Accounts for the alternating `(-1)^n` sign in the *vallī* determinant when the Euclidean algorithm terminates in an even versus odd number of steps, and handles negative *prakṣepa* (`ax + c = by` vs. `ax − c = by`).

## 18.14

### Meaning

Multiplier becomes divisor and divisor becomes multiplier; addition becomes subtraction and subtraction becomes addition; square becomes square root and square root becomes square: this inverse method (*viparīta*) works backward from the end to the beginning.

### Explanation

States the general *viloma-gaṇana* (working-backward) principle for solving nested arithmetic equations (applied in 18.27–18.29).

## 18.15

### Meaning

He who knows the elapsed *yuga* time from separately stated planetary positions elapsed in the *yuga* for two, three, four, or more planets, truly knows *kuṭṭākāra*.

### Explanation

Poses multi-planet simultaneous *kuṭṭaka* problems (using the iterative CRT rule of 18.3–18.6).

## 18.16

### Meaning

He who declares when a desired remainder of revolutions, etc. falls on a Monday (*indudivasa*), Sunday, or Thursday (*gurudivasa*), or gives the signs on a Wednesday (*jñadine*), truly knows *kuṭṭākāra*.

### Explanation

Adds a weekday constraint (`K ≡ w (mod 7)`) to the planetary congruence (solved in 18.19).

## 18.17

### Meaning

He who declares when a degree remainder observed on a Wednesday, or an arcsecond remainder on a Monday, occurs for the Sun or for the Moon, is a knower of *kuṭṭaka*.

### Explanation

Poses simultaneous degree/arcsecond and weekday congruence problems for the Sun and Moon.

## 18.18

### Meaning

When desired bodies—the Sun and the rest—standing on certain *tithi* days return again to those same positions on desired planetary weekdays, he who tells this is a knower of *kuṭṭaka*.

### Explanation

Asks for recurrence periods satisfying simultaneous *tithi*, planetary remainder, and weekday conditions.

## 18.19

### Meaning

From the *ahargaṇa* derived from a desired revolutions-etc. remainder combined with its *kuṭṭaka*, [add] multiples of its divisor days (`cheda-dina`) until the desired weekday (`dinavāra`) is reached.

### Explanation

Solves 18.16–18.18 by adding multiples of the planet's reduced period `b'` to the base *ahargaṇa* `K_0` (or applying a second *kuṭṭaka* modulo 7) until `K ≡ w (mod 7)`.

## 18.20

### Meaning

He who, observing signs, degrees, etc., states the *ahargaṇa* of a desired mean planet, or from the sum or difference of two or more planets, is a knower of *kuṭṭaka*.

### Explanation

Poses *kuṭṭaka* recovery of *ahargaṇa* from partial longitude data (signs, degrees, minutes, seconds) or linear combinations of planets.

## 18.21

### Meaning

From the reduced divisor (*niśchedabhāgahāra*) multiplied by the signs, degrees, minutes, etc. and divided by the arcminutes of a circle (`21,600'`), the remainder is the remaining circle (*maṇḍalaśeṣa*), and from this comes the *ahargaṇa*.

### Explanation

Converts an observed longitude fraction (in signs/degrees/minutes) into the corresponding integer remainder modulo `K_kalpa` so *kuṭṭaka* can recover *ahargaṇa*.

## 18.22

### Meaning

In the same way, from the remainder of signs, degrees, minutes, or seconds comes the *ahargaṇa* as before; placing desired values in the unknown (*naṣṭa*) positions and dividing gives the remainder as stated.

### Explanation

Extends 18.21 when only one or more sexagesimal components of the remainder are given.

## 18.23

### Meaning

He who, from a stated remainder of signs, degrees, minutes, or seconds, determines the lost upper entries (*naṣṭān uparitanān*) together with the mean longitudes, is a knower of *kuṭṭaka*.

### Explanation

Poses the problem of reconstructing full planetary longitudes when only a lower-order remainder component (e.g., arcminutes or arcseconds) is specified.

## 18.24

### Meaning

That multiplier by which the divisor added to the remainder is evenly divisible by its own multiplier gives the remainder and quotient: thus from a remainder come both the planet and the *ahargaṇa*.

### Explanation

Solves the inverse *kuṭṭaka* relation directly for both the quotient (planetary position) and the *ahargaṇa*.

## 18.25

### Meaning

He who knows the elapsed *yuga* time from a stated desired *adhimāsa* remainder, or from an *avama* remainder, or from their sum, is a knower of *kuṭṭaka*.

### Explanation

Applies *kuṭṭaka* to the calendar remainders (`r_A` and `r_V`) instead of planetary remainders.

## 18.26

### Meaning

When desired *mānadivasas* (solar/lunar/civil days) fall on a given *adhimāsa* or *avama* remainder, he who tells them again separately or together is a knower of *kuṭṭaka*.

### Explanation

Extends calendar *kuṭṭaka* problems to combined civil, lunar, and solar day constraints.

## 18.27

### Meaning

When the square root of `(degree remainder − 3) / 7`, diminished by eight, multiplied by nine, and increased by one, equals one hundred on a Wednesday for the Sun—tell me when that occurs!

### Explanation

A worked inversion problem (solved by 18.14):
`9 · (sqrt((x − 3)/7) − 8) + 1 = 100` → `sqrt((x − 3)/7) = 19` → `x = 7 · 361 + 3 = 2530`, followed by *kuṭṭaka* with the Wednesday condition.

## 18.28

### Meaning

When the square root of `(adhimāsa remainder − 3)`, increased by two, divided by six, diminished by two, squared, and increased by nine, equals ninety—when does that occur?

### Explanation

Inversion problem: `((sqrt(x − 3) + 2)/6 − 2)² + 9 = 90` → `(sqrt(x − 3) + 2)/6 − 2 = 9` → `sqrt(x − 3) = 64` → `x = 4099`.

## 18.29

### Meaning

When the square of the *avama* remainder, diminished by one, divided by twenty, increased by two, multiplied by eight, divided by ten, and increased by two, equals eighteen—when does that occur?

### Explanation

Inversion problem: `8 · ((x² − 1)/20 + 2) / 10 + 2 = 18` → `(x² − 1)/20 + 2 = 20` → `x² = 361` → `x = 19`.

## 18.30

### Meaning

The sum of two positive numbers (`dhana`) is positive; of two negative numbers (`ṛṇa`) is negative; of a positive and a negative number is their difference, or zero (`kha`) if they are equal; the sum of zero and a negative number is negative, of zero and a positive number is positive, and of zero and zero is zero.

### Explanation

States Brahmagupta's classic rules for adding positive numbers (*dhana*, assets), negative numbers (*ṛṇa*, debts), and zero (*kha* / *śūnya*): `(+a) + (+b)`, `(−a) + (−b)`, `(+a) + (−b)`, `0 + a = a`, `0 + 0 = 0`.

## 18.31

### Meaning

In subtraction, the smaller is to be subtracted from the larger: positive from positive, negative from negative; when a larger is subtracted from a smaller, the sign of the difference is reversed—negative becomes positive and positive becomes negative.

### Explanation

Defines subtraction for same-sign pairs: `a − b = −(b − a)` when `b > a`.

## 18.32

### Meaning

A negative number diminished by zero is negative, a positive number diminished by zero is positive, and zero diminished by zero is zero; when a positive number is to be subtracted from a negative, or a negative from a positive, they are to be added together.

### Explanation

Completes subtraction rules with zero (`x − 0 = x`) and opposite signs (`(−a) − (+b) = −(a + b)`, `(+a) − (−b) = +(a + b)`).

## 18.33

### Meaning

The product of a negative and a positive number is negative; of two negative numbers is positive; of two positive numbers is positive; the product of zero and a negative, zero and a positive, or two zeros is zero.

### Explanation

States the complete multiplication sign table (`(−)(+) = −`, `(−)(−) = +`, `(+)(+) = +`, and `0 · x = x · 0 = 0 · 0 = 0`).

## 18.34

### Meaning

A positive divided by a positive is positive; a negative divided by a negative is positive; zero divided by zero is zero; a positive divided by a negative is negative; a negative divided by a positive is negative.

### Explanation

Gives the sign rules for division, including Brahmagupta's historical definition `0 / 0 = 0` (later revised in calculus and modern algebra, where `0/0` is indeterminate).

## 18.35

### Meaning

A negative or positive number divided by zero has that zero as its divisor (*khaccheda*); zero divided by a negative or positive number [is zero]; the square of a negative or positive number is positive, and of zero is zero; the square root of a square is that [positive or negative] root.

### Explanation

Leaves `a / 0` unreduced as a *khaccheda* ("zero-denominator") symbolic fraction (later studied by Bhāskara II), defines `(±a)² = a²`, `0² = 0`, and notes `sqrt(a²) = ±a`.

## 18.36

### Meaning

The sum increased and diminished by the difference and divided by two is *saṅkramaṇa*; or the difference of squares divided by the difference, increased and diminished by the difference and divided by two, is *viṣamakarma*.

### Explanation

States two standard identities:
1. *Saṅkramaṇa*: from `x + y = S` and `x − y = D`, `x = (S + D)/2`, `y = (S − D)/2`.
2. *Viṣamakarma*: from `x² − y² = A` and `x − y = D`, `x + y = A/D`, hence `x = (A/D + D)/2`, `y = (A/D − D)/2`.

## 18.37

### Meaning

A surd (*karaṇī*) is treated as altitude (*lamba*); its square divided by a chosen number, diminished and increased by that chosen number, gives the smaller base (*bhū*) and larger [hypotenuse] divided by two (*bāhu* / *karṇa*); surds whose product is a square are to be combined together.

### Explanation

Gives the rational Pythagorean generator `((k²/m − m)/2, k, (k²/m + m)/2)` and the surd-addition rule: two surds `√a` and `√b` can be added into a single surd only when `ab` is a square (`√a ± √b = √(a + b ± 2√(ab))`).

## 18.38

### Meaning

The square of the sum or difference of the roots of surds divided by a chosen common factor, multiplied by that chosen factor [gives the combined surd]; in multiplication, set the multiplicand across and the multiplier repeatedly below, multiply term by term, and combine.

### Explanation

Expresses like-surd combination as `(√(a/c) ± √(b/c))² · c` when `a/c` and `b/c` are squares, and describes distributive binomial/polynomial multiplication of multi-term surd expressions.

## 18.39

### Meaning

Multiplying both the dividend (*bhājya*) and divisor (*cheda*) by a chosen conjugate with reversed sign repeatedly until the divisor becomes a single rational term (or square), the dividend is divided by that single denominator.

### Explanation

Rationalizes compound surd denominators `(√a + √b + ...)` by repeatedly multiplying numerator and denominator by conjugates (`√a − √b`, etc.) until all surds vanish from the denominator.

## 18.40

### Meaning

From the square of the rational term (*rūpakṛti*) diminished by the chosen surd (`R² − c`), take the square root; form half of the rational term increased and diminished by that root (`(R ± √(R² − c)) / 2`): the first is the rational part (or its root) and the second is the surd, applied repeatedly.

### Explanation

Extracts the square root of a nested surd `√(R ± √c)`:
`√(R ± √c) = √((R + √(R² − c)) / 2) ± √((R − √(R² − c)) / 2)`.

## 18.41

### Meaning

Of unknowns (*avyakta*), their squares (*varga*), cubes (*ghana*), fourth powers (*vargavarga*), fifth powers (*pañcagata*), sixth powers (*ṣaḍgata*), and the rest: addition and subtraction are performed among like powers, and separately among unlike powers.

### Explanation

Defines symbolic polynomial addition and subtraction by collecting like powers (`x, x², x³, ...`) while keeping unlike powers distinct.

## 18.42

### Meaning

The product of two equal unknowns is a square (*varga*); of three or more is the corresponding higher power; the product of unlike species is a *nyajātivadha*; the product of two different unknowns (*x · y*) is a *bhāvitaka*; the rest is as before.

### Explanation

Establishes algebraic multiplication notation for powers of one variable (`xⁿ`) and products of distinct unknowns (`xy`, called *bhāvitaka*).

## 18.43

### Meaning

The difference of the known numbers (*rūpāntara*) taken with opposite sign and divided by the difference of the unknowns (*avyaktāntara*) gives the unknown in a linear equation; in a quadratic equation, the square-of-unknown terms are subtracted from one side and the known numbers from the side below.

### Explanation

Solves `ax + b = cx + d` as `x = (d − b) / (a − c)`, and normalizes quadratic equations to `ax² + bx = c` (`madhyamāharaṇa` setup).

## 18.44

### Meaning

Multiply the known numbers (`c`) by four times the coefficient of the square (`4a`), add the square of the middle coefficient (`b²`), take the square root, subtract the middle coefficient (`b`), and divide by twice the coefficient of the square (`2a`): this gives the unknown (*madhya*).

### Explanation

States Brahmagupta's first quadratic formula for `ax² + bx = c`:
`x = (√(4ac + b²) − b) / (2a)`.

## 18.45

### Meaning

Multiply the known numbers (`c`) by the coefficient of the square (`a`), add the square of half the unknown's coefficient (`(b/2)²`), take the square root, subtract half the unknown's coefficient (`b/2`), and divide by the coefficient of the square (`a`): this gives the unknown (*avyakta*).

### Explanation

States Brahmagupta's second (reduced-coefficient) quadratic formula for `ax² + bx = c`:
`x = (√(ac + (b/2)²) − b/2) / a`.

## 18.46

### Meaning

When four times one-twelfth of (the degree remainder plus one), increased by eight, equals the degree remainder plus one—tell me the *ahargaṇa*!

### Explanation

Sets up `4 · ((x + 1)/12) + 8 = x + 1` → `(x + 1)/3 + 8 = x + 1` → `x + 1 = 12` → `x = 11`, then solves for *ahargaṇa* by *kuṭṭaka*.

## 18.47

### Meaning

When twice `(adhimāsa remainder − 2) / 3 + 7` equals the *adhimāsa* remainder—tell me the elapsed *yuga* time!

### Explanation

Sets up `2 · ((x − 2)/3 + 7) = x` → `2x − 4 + 42 = 3x` → `x = 38`, then finds the elapsed *yuga* time via *kuṭṭaka*.

## 18.48

### Meaning

When `(avama remainder − 1) / 6 + 3` equals `avama remainder / 5`—tell me the elapsed *yuga* time!

### Explanation

Sets up `(x − 1)/6 + 3 = x/5` → `5(x − 1) + 90 = 6x` → `x = 85`, then recovers elapsed *yuga* time by *kuṭṭaka*.

## 18.49

### Meaning

When ten times `(sqrt(revolution remainder − 2) − 1)` plus two equals `revolution remainder − 1` on a Wednesday for the Sun—when does that occur?

### Explanation

Sets up `10(√(x − 2) − 1) + 2 = x − 1`. Letting `u = √(x − 2)` (`x = u² + 2`), `10u − 8 = u² + 1` → `u² − 10u + 9 = 0` → `u = 9` or `1`, giving `x = 83` or `3`, followed by *kuṭṭaka* with Wednesday.

## 18.50

### Meaning

When the square of `(adhimāsa remainder / 4 − 3)` equals the *adhimāsa* remainder—or the same for the *avama* remainder—when does that occur?

### Explanation

Sets up `(x/4 − 3)² = x` → `x² − 40x + 144 = 0` → `x = 36` or `4`, then recovers the *yuga* date via *kuṭṭaka*.

## 18.51

### Meaning

Subtracting the other variables from the first variable, dividing by the first variable's coefficient (*ādyamāna*), and forming common divisors repeatedly, two variables in reverse give a *kuṭṭaka* problem in many variables (*bahuṣu*).

### Explanation

Extends *kuṭṭaka* to linear indeterminate equations in three or more variables (`a_1 x_1 + a_2 x_2 + ... = c`) by expressing `x_1` in terms of the remaining variables and solving iteratively.

## 18.52

### Meaning

He who states the *ahargaṇa* (*dyugaṇa*) from the *ahargaṇa* increased by elapsed revolutions, or by its remainder, or by the sum of those, or by their combined sum, is a knower of *kuṭṭaka*.

### Explanation

Poses indeterminate problems where linear combinations of *ahargaṇa*, integer revolutions, and remainders are given.

## 18.53

### Meaning

He who states the *ahargaṇa* from the *ahargaṇa* diminished by elapsed revolutions, or by its remainder, or by their sum, or by their difference, is a knower of *kuṭṭaka*.

### Explanation

Complements 18.52 with subtractive combinations of *ahargaṇa*, revolutions, and remainders.

## 18.54

### Meaning

Similarly, with signs, etc. and their remainders, and from [days] diminished by elapsed *adhimāsa* days and their remainders, he who tells the elapsed *yuga* time is a knower of *kuṭṭaka*.

### Explanation

Extends 18.52–18.53 to *rāśi* and *adhimāsa* remainder combinations.

## 18.55

### Meaning

He who states the *ahargaṇa* from the arcminute remainder added to the degree remainder, or from their difference, on a Wednesday (*jñadine*) for the Sun, is a knower of *kuṭṭaka*.

### Explanation

Poses multi-component remainder-sum/difference problems (`rem_deg ± rem_min = c`) with a weekday condition.

## 18.56

### Meaning

When the degree remainder plus three equals the arcminute remainder—or differs by six, seven, eight, or nine—on a Wednesday for the Sun: he who solves this within a year is a master calculator (*gaṇaka*).

### Explanation

Challenging multi-congruence problem on solar degree and arcminute remainders coupled with Wednesday (`K ≡ 3 mod 7`).

## 18.57

### Meaning

He who makes the degree remainder equal to the degrees, or the arcminute remainder equal to the arcminutes, for the Sun on a desired day within a year, is a master calculator.

### Explanation

Asks for dates where the integer longitude component equals its own Euclidean *kalpa* division remainder (`deg = rem_deg` or `min = rem_min`).

## 18.58

### Meaning

He who makes the *avama* remainder equal to the *avamas*, or the *adhimāsa* remainder equal to the *adhimāsas* (or increased/diminished by a desired amount), within a year, is a master calculator.

### Explanation

Poses Diophantine matching between elapsed *adhimāsas*/*avamas* and their remainders.

## 18.59

### Meaning

When seventy times the reduced divisor (*niśchedabhāgahāra*) of the Sun, diminished by the degree remainder, divides evenly by ten thousand (`ayuta`): he who solves this within a year is a master calculator.

### Explanation

Poses `(70 · b' − rem_deg) ≡ 0 (mod 10000)` as a *kuṭṭaka* challenge.

## 18.60

### Meaning

The product of the *bhāvitaka* (`xy`) coefficient and the known constant (*rūpa*), added to the product of the single-variable coefficients (`bc`), divided by a chosen divisor: in the two chosen quotients, the larger is added to the smaller coefficient and the smaller to the larger, and inversely when the *bhāvitaka* coefficient is negative.

### Explanation

Solves the general bilinear equation `a xy + bx + cy = d` by factoring:
`(ax + c)(ay + b) = ad + bc`.
For any factor pair `u · v = ad + bc`, `x = (u − c)/a` and `y = (v − b)/a` (reversed when signs differ).

## 18.61

### Meaning

Subtracting three times the Sun's signs and four times its degrees from the product of the Sun's signs and degrees (`xy − 3x − 4y`), and observing ninety (`90`), he who determines the Sun within a year is a master calculator.

### Explanation

Applies 18.60 to `xy − 3x − 4y = 90`: adding `(-3)(-4) = 12` gives `(x − 4)(y − 3) = 102`, whose factor pairs yield integer `(x, y)` solutions for the Sun's signs and degrees.

## 18.62

### Meaning

In a *bhāvitaka* equation, having chosen arbitrary values for the measures of the eliminated variables (*vinaṣṭavarṇa*), the sum of the variable-multiplied terms becomes the known constant (*rūpāṇi*)—

### Explanation

Notes an alternative parametric method for multi-variable bilinear equations (continued in 18.63).

## 18.63

### Meaning

—and the product of the variable measure and the *bhāvita* gives the desired variable value; thus it succeeds even without a formal *bhāvita* equation, so why was that method made? (Only for completeness.)

### Explanation

Points out that fixing one variable arbitrarily reduces a bilinear equation to a linear equation, making the full *bhāvitaka* factorization optional when arbitrary parameters are allowed.

## 18.64

### Meaning

Set down a root (*mūla*, `x`) twice, from a chosen square multiplied by the multiplier (`D`) and increased or diminished by a chosen additive (`±c`): the product of the first two roots multiplied by the multiplier (`D x_1 x_2`) combined with the product of the last two roots (`y_1 y_2`) makes the new last root (`y_3`)—

### Explanation

Begins **Brahmagupta's Composition Law** (*bhāvanā*) for Pell-type equations `D x² + k = y²`: given `(x_1, y_1, k_1)` and `(x_2, y_2, k_2)`, the second coordinate of the composed triple is `y_3 = D x_1 x_2 ± y_1 y_2` (continued in 18.65).

## 18.65

### Meaning

—the sum (or difference) of the cross-products (`x_1 y_2 ± x_2 y_1`) is the new first root (`x_3`), and the new additive is the product of the two additives (`k_1 k_2`); dividing the roots by the additive when the additive is a common square/factor yields roots for an additive of unity (`1`).

### Explanation

Completes Brahmagupta's identity:
`(y_1² − D x_1²)(y_2² − D x_2²) = (y_1 y_2 ± D x_1 x_2)² − D (x_1 y_2 ± x_2 y_1)²`.
Thus `(x_3, y_3, k_1 k_2)` satisfies `D x_3² + k_1 k_2 = y_3²`. When `k_1 = k_2 = k`, dividing `(x_3, y_3)` by `k` solves `D x² + 1 = y²` (whenever `k` divides `x_3` and `y_3`).

## 18.66

### Meaning

From the roots for additive unity (`1`), separately with the roots of a desired positive or negative additive (`±c`), composing gives the last and first roots for that desired positive or negative additive.

### Explanation

Shows that composing any particular solution `(x_1, y_1, ±c)` with the infinitely many solutions `(x_0, y_0, 1)` of `D x² + 1 = y²` generates infinitely many solutions of `D x² ± c = y²`.

## 18.67

### Meaning

When the additive is `+4` (`D x² + 4 = y²`), the square of the last root (`y`) minus three, halved and multiplied by the last root, is the new last root (`y(y² − 3)/2`); and the square of the last root minus one, halved and multiplied by the first root, is the new first root (`x(y² − 1)/2`) [giving additive `+1`].

### Explanation

Derives an integer solution to `D x² + 1 = y²` directly from a solution to `D x² + 4 = y²` by cubing `(y + x√D)/2`:
`y' = y(y² − 3)/2`, `x' = x(y² − 1)/2`.

## 18.68

### Meaning

When the additive is `−4` (`D x² − 4 = y²`), half the product of `(y² + 3)` and `(y² + 1)` diminished by one, multiplied by `(y² + 2)`-type factors and by the product of the roots (`xy`), gives the new first and last roots [for `+1`].

### Explanation

Derives an integer solution to `D x² + 1 = y²` from `D x² − 4 = y²` without needing fractional arithmetic (equivalent to composing `k = −4` with itself to reach `k = +16` and applying 18.67/scaling).

## 18.69

### Meaning

When the multiplier `D` is a square (`a²`), the additive divided by any chosen number, increased or diminished by that number and halved, gives the last root (`y`); and the other (difference halved) divided by the square root of the multiplier (`a`) gives the first root (`x`).

### Explanation

Solves `a² x² + k = y²` rationally via `(y + ax)(y − ax) = k`: choosing `y − ax = m` and `y + ax = k/m` yields:
`y = (k/m + m) / 2`, `x = (k/m − m) / (2a)`.

## 18.70

### Meaning

When the multiplier `D` is divisible by a square (`D = a² D'`), the first root (`x`) is divided by that square root (`a`); when the additive `k` is divisible by a square (`k = b² k'`), both roots (`x, y`) are multiplied by that square root (`b`).

### Explanation

Scales solutions cleanly when square factors appear in either `D` or `k`: solving `D' X² + k' = Y²` gives `x = b X / a` and `y = b Y` for `(a² D') x² + b² k' = y²`.

## 18.71

### Meaning

Eight times the sum of two multipliers divided by the square of their difference is a quantity (`x`); three times the multipliers, greater when reversed, divided by their difference give the two roots.

### Explanation

Solves the double square equation `a x + 1 = u²` and `b x + 1 = v²` simultaneously:
`x = 8(a + b) / (a − b)²`, with `u = (3a + b)/|a − b|` and `v = (a + 3b)/|a − b|`.

## 18.72

### Meaning

A square increased and diminished by another square, divided by the square of half their sum or difference, multiplied by them, gives the sum and difference as squares and their product plus one as a square.

### Explanation

Constructs rational pairs `(x, y)` such that `x + y`, `x − y`, and `xy + 1` are simultaneously squares.

## 18.73

### Meaning

The sum of the numbers by which a square is diminished and increased, divided by a chosen number (`m`), diminished by `m`, halved and squared, and diminished or increased [by the offsets], becomes the desired quantity (`x`).

### Explanation

Solves `x − a = u²` and `x + b = v²` simultaneously by setting `v − u = m`:
`u = ((a + b)/m − m)/2`, so `x = (((a + b)/m − m)/2)² + a`.

## 18.74

### Meaning

The difference of the two numbers by which a square is greater or less, divided by a chosen number (`m`), increased or diminished by `m`, halved and squared, and increased or diminished, gives the quantity for both-greater or both-less cases.

### Explanation

Solves `x + a = u²`, `x + b = v²` (or `x − a = u²`, `x − b = v²`) by setting `v − u = m`:
`u = (|a − b|/m − m)/2`, giving `x = u² ∓ a`.

## 18.75

### Meaning

He who makes `92` times the square of the sign-and-minute remainder plus one—or `83` times it plus one—a square on a Wednesday within a year is a master calculator (*gaṇaka*).

### Explanation

Poses Brahmagupta's celebrated test cases of Pell's equation (`92 x² + 1 = y²`, minimal solution `x = 120, y = 1151`, and `83 x² + 1 = y²`, minimal solution `x = 9, y = 82`) combined with *kuṭṭaka* for Wednesday.

## 18.76

### Meaning

The calculator is one who, within a year, finds a Thursday on which the Sun’s remainder in seconds of arc, reduced by five and multiplied by ten, gives a square.

### Explanation

On this reading, if the remainder is x, the test is whether 10(x − 5) is a square. The compact wording *pañcabhir ūnāhatam* leaves the grouping of subtraction and multiplication less explicit than in 18.79.

## 18.77

### Meaning

He who makes three times the square of the revolutions-etc. remainder increased by nine hundred (`3x² + 900 = y²`)—or diminished by eight hundred (`3x² − 800 = y²`)—a square within a year is a master calculator.

### Explanation

Applies *vargaprakṛti* with `D = 3` and `k = +900` or `−800` (using square-factor scaling from 18.70) to planetary remainders.

## 18.78

### Meaning

He who makes four times the square of the revolutions-etc. remainder increased by sixty-five (`4x² + 65 = y²`) or diminished by sixty (`4x² − 60 = y²`) a square within a year is a master calculator.

### Explanation

Solves `4x² + 65 = y²` and `4x² − 60 = y²` using the square-multiplier rule of 18.69 (`D = 2²`), then recovers the date by *kuṭṭaka*.

## 18.79

### Meaning

The calculator is one who, within a year, finds a chosen remainder in revolutions or their subdivisions that becomes a square when diminished by ninety-two, multiplied by eighty-three and increased by one.

### Explanation

With x standing for the remainder, the three operations give 83(x − 92) + 1. The condition applies to that final value.

## 18.80

### Meaning

He who makes thirteen times the square of the *adhimāsa* remainder increased by three hundred (`13x² + 300 = y²`), or diminished by twenty-seven (`13x² − 27 = y²`), a square within a year is a master calculator.

### Explanation

Applies *vargaprakṛti* (`D = 13`) with `k = +300 = 10² · 3` and `k = −27 = −3² · 3` to the *adhimāsa* remainder.

## 18.81

### Meaning

He who makes the Moon's arcsecond remainder multiplied by seventeen, and also multiplied by thirteen, each increased by one (`17x + 1 = u²`, `13x + 1 = v²`) separately squares within a year is a master calculator.

### Explanation

Applies the double-square rule of 18.71 (`a = 17, b = 13` → `x = 8(30)/16 = 15`), followed by *kuṭṭaka* on the Moon's arcsecond remainder.

## 18.82

### Meaning

He who makes twelve times the square of the *avama* remainder increased by one hundred (`12x² + 100 = y²`) or diminished by three (`12x² − 3 = y²`) a square within a year is a master calculator.

### Explanation

Applies *vargaprakṛti* with `D = 12 = 2² · 3` and `k = 100 = 10²` or `k = −3` to the *avama* remainder.

## 18.83

### Meaning

He who makes the Sun's arcminute remainder on Wednesday, increased and diminished by Jupiter's arcsecond remainder on Thursday, squares, and their product plus one a square (`x + y = □, x − y = □, xy + 1 = □`), within a year is a master calculator.

### Explanation

Applies the simultaneous triple-square rule of 18.72 to solar and Jovian remainders on Wednesday and Thursday.

## 18.84

### Meaning

He who makes the Sun's arcsecond remainder on Wednesday, when increased by ninety-three (`x + 93 = u²`) and diminished by sixty-seven (`x − 67 = v²`), both squares within a year is a master calculator.

### Explanation

Applies 18.73 (`a = 67, b = 93` → `a + b = 160`) to determine the solar arcsecond remainder (`x = 76` for `m = 10`, etc.) and solves for Wednesday via *kuṭṭaka*.

## 18.85

### Meaning

He who makes the Sun's arcminute remainder on Wednesday, increased by twelve and by sixty-three (`x + 12 = u², x + 63 = v²`), or diminished by sixty and by eight (`x − 60 = u², x − 8 = v²`), squares within a year is a master calculator.

### Explanation

Applies 18.74 to double-addition and double-subtraction square conditions on the solar arcminute remainder.

## 18.86

### Meaning

He who determines the Sun's arcsecond or degree remainder, or any desired mean planet, from the Moon's arcsecond remainder within a year, is a master calculator.

### Explanation

Poses inter-planetary *kuṭṭaka* conversion from one planet's remainder directly to another planet's remainder or longitude.

## 18.87

### Meaning

He who determines Mars from Jupiter's arcsecond remainder, the Moon from Mars's arcminute remainder, and the Sun from the Moon's degree remainder within a year, is a master calculator.

### Explanation

Gives concrete examples of cross-planet remainder recovery (`Jupiter → Mars`, `Mars → Moon`, `Moon → Sun`).

## 18.88

### Meaning

From the *ahargaṇa* obtained from a desired planet's desired remainder—increased by multiples of the reduced (*nirapavarta*) divisor days—another planet's desired remainder or desired position is obtained.

### Explanation

Explains 18.86–18.87: first solve for *ahargaṇa* `K` from the given planet's remainder via *kuṭṭaka*, then compute the second planet's remainder or longitude at `K`.

## 18.89

### Meaning

Because the reduced divisors (`niśchedabhāgahāra`) of two planets are mutually inverted [or coprime] relative to the *ahargaṇa* of two planets, dividing by the reduced divisor and multiplying by the quotient—

### Explanation

Begins the direct two-planet remainder conversion without explicitly passing through the *ahargaṇa* (continued in 18.90).

## 18.90

### Meaning

—combining the inverted reduced divisors, from that comes the remainder of the *ahargaṇa* in this way for three or more planets on a desired day as before.

### Explanation

Generalizes cross-planet remainder conversion to three or more planets on a given weekday.

## 18.91

### Meaning

He who derives the *ahargaṇa* from the *avama* remainder, or the mean or true Sun and Moon, or a *tithi* or planet in this way within a year, is a master calculator.

### Explanation

Poses full recovery of *ahargaṇa*, luminaries, and *tithi* directly from an *avama* remainder (answered in 18.92–18.95).

## 18.92

### Meaning

By what multiplier will the *avama* remainder for one day, after subtraction of a unit or of the revolution count of the Sun or Moon, divide out evenly by the civil days? For lunar days the subtraction is one. The rule follows.

### Explanation

The *avama* count measures the excess of lunar days over civil days. Brahmagupta looks for multipliers that give a prescribed remainder after division. The next verses give the numbers for the civil day, the Sun and the lunar day.

## 18.93

### Meaning

Multiply the *avama* remainder by 108,455 and divide by 3,506,481. What is left over is the count of civil days.

### Explanation

In the first group the two words for arrow each give five, followed by four, eight and ten from the units place. The second group begins with one, eight and four. As a check, the difference between the lunar and civil day counts in 18.95 and this verse is 55,739. Multiplying that difference by 108,455 and dividing by 3,506,481 leaves one.

## 18.94

### Meaning

Multiply the given *avama* remainder by 3,249,624 and divide by 3,506,481. The remainder gives the residue of the Sun’s revolutions.

### Explanation

The middle of *jinarasagvabdhirada* is compressed. The reading 3,249,624 can be checked from the preceding rule. On the same reduced scale there are 9,600 solar revolutions to 3,506,481 civil days. The product of 108,455 and 9,600 leaves 3,249,624 on division by 3,506,481.

## 18.95

### Meaning

Multiply the *avama* remainder by 110,179 and divide by 3,562,220. The remainder gives the lunar days. From the *avama* remainder also obtain the seconds of arc.

### Explanation

The initial compound *gvagendukheśa* is difficult to separate. Its value can be checked using the condition in 18.92. The divisor begins with *nakha* (twenty), *pakṣa* (two) and *yama* (two) from the units end. Of the 3,562,220 lunar days, 55,739 are in excess of the civil count. The product of 55,739 and 110,179 leaves one when divided by 3,562,220.

## 18.96

### Meaning

Having observed the sum (`S`) and difference (`D`) of the remainders of degrees, arcminutes, or arcseconds, the sum set in two places, increased and diminished by the difference and divided by two, gives the two remainders.

### Explanation

Applies *saṅkramaṇa* (`(S ± D)/2`) to recover two planetary remainders from their sum and difference, from which *ahargaṇa* follows by *kuṭṭaka*.

## 18.97

### Meaning

In the first [sum of squares / difference of squares], the difference of squares (`A`) divided by the difference (`D`), increased and diminished by that difference (`D`) and divided by two, gives the two remainders, and thence the *ahargaṇa*.

### Explanation

Applies *viṣamakarma* (`((A/D) ± D)/2`) to recover two remainders from `r_1² − r_2² = A` and `r_1 − r_2 = D`.

## 18.98

### Meaning

Subtract the square of the sum (`S²`) from twice the sum of the squares (`2(r_1² + r_2²)`), take the square root (`D`), and add and subtract it from the sum (`S`) and divide by two: this gives the two desired remainders separately.

### Explanation

Uses the algebraic identity `2(r_1² + r_2²) − (r_1 + r_2)² = (r_1 − r_2)²` to recover `D = |r_1 − r_2|` and thence `r_1, r_2 = (S ± D)/2`.

## 18.99

### Meaning

Add four times the product of the remainders (`4 r_1 r_2`) to the square of the difference of the remainders (`(r_1 − r_2)²`), take the square root (`S`), and add and subtract the difference and divide by two: this gives the two desired remainders separately.

### Explanation

Uses the identity `(r_1 − r_2)² + 4 r_1 r_2 = (r_1 + r_2)²` to recover `S = r_1 + r_2` and thence `r_1, r_2 = (S ± D)/2`.

## 18.100

### Meaning

These problems are merely representative samples (*hṛnmātra*); one may construct thousands of other problems, and solve problems posed by others using the methods declared here.

### Explanation

Notes that the specific *kuṭṭaka*, quadratic, and *vargaprakṛti* problems in this chapter serve as templates for arbitrarily many further problems.

## 18.101

### Meaning

In an assembly of learned astronomers (*daivavid*), one destroys the brilliance of ordinary calculators—just as the Sun eclipses the stars—even by reciting these *kuṭṭākāra* problems, let alone hundreds more!

### Explanation

Celebrates the prestige of *kuṭṭākāra* and *vargaprakṛti* challenges in public mathematical disputations among Indian astronomers.

## 18.102

### Meaning

These problems have been recited with illustrative examples for each rule; thus ends the eighteenth chapter, *Kuṭṭa* (*Kuṭṭakādhyāya*), in one hundred and three *āryā* verses.

### Explanation

The colophon concludes Chapter 18; while the verse counts 103 *āryā* verses, the printed edition preserves 102 verses (18.1–18.102).

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
