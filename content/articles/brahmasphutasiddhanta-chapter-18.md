---
title: "Brahmasphutasiddhanta, Chapter 18: algebra and the pulverizer (kuttaka)"
excerpt: "An original meaning and detailed contextual explanation of all 102 verses in the eighteenth chapter of Brahmagupta's Brahmasphutasiddhanta, covering kuttaka indeterminate equations, zero and negative numbers, quadratic equations, and Pell's equation."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 18
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: b394dc2633f9048c22893b07c5ed5d083c1fb75ac42ab5615d52d710850d2e5f
---

Chapter 18 (*Kuṭṭakādhyāyaḥ*, the chapter on the pulverizer) is Brahmagupta's landmark treatise on algebra (*bījagaṇita*) and indeterminate analysis. In 102 *āryā* verses, he presents the *kuṭṭaka* ("pulverizer") algorithm for solving linear Diophantine equations and astronomical remainder problems, formulates explicit arithmetic rules for zero, positive, and negative quantities, solves linear and quadratic equations in one unknown, introduces *bhāvitaka* (equations involving products of unknowns), and discovers the *bhāvanā* composition law for solving the *vargaprakṛti* (Pell's equation $Nx^2 + k = y^2$).

Each **Meaning** renders the Sanskrit in English. Each **Explanation** explains the algebraic rule, astronomical application, or worked problem in the verse. [1]

## 18.1

### Meaning

Since problems generally cannot be solved without the pulverizer (*kuṭṭākāra*), I shall therefore state the pulverizer together with its problems.

### Explanation

Brahmagupta opens the algebra chapter by explaining why *kuṭṭākāra* (the Euclidean-algorithm-based solver for linear congruences) is essential in mathematical astronomy: recovering the *ahargaṇa* (elapsed days) or *yuga* position from planetary remainders requires solving systems of congruences.

## 18.2

### Meaning

One becomes an *ācārya* (master) among knowers of the *tantra* by knowing the pulverizer, zero, negative and positive quantities, the unknown, elimination of the middle term, equations in one variable, *bhāvitaka* (product of variables), and *vargaprakṛti* (square-nature).

### Explanation

This verse serves as a table of contents for Chapter 18, listing the eight core algebraic subjects: *kuṭṭaka* (indeterminate linear equations), arithmetic of *kha* (zero), *ṛṇa* (negative) and *dhana* (positive) numbers, *avyakta* (unknowns), *madhyamaharaṇa* (completing the square for quadratics), *ekavarṇa-samīkaraṇa* (linear/single-variable equations), *bhāvitaka* ($xy$ product equations), and *vargaprakṛti* ($Nx^2 + k = y^2$).

## 18.3

### Meaning

The remainder from the divisor having the greater remainder divided by the divisor having the smaller remainder is mutually divided; the quotients are to be set down one below another separately.

### Explanation

To solve $x \equiv r_1 \pmod{d_1}$ and $x \equiv r_2 \pmod{d_2}$ (with $r_1 > r_2$, or $d_1$ as the divisor of the greater remainder), one applies the Euclidean algorithm to $d_1$ and $d_2$, recording the successive quotients $q_1, q_2, \dots, q_n$ in a vertical column (*adho 'dhaḥ*).

## 18.4

### Meaning

The (last) remainder is multiplied by a chosen number such that, when combined with the difference of the remainders, it is divisible (by the preceding divisor); that multiplier is placed (at the bottom), and the quotient (is placed) below it; then from the last, the penultimate multiplies (the one above it).

### Explanation

This begins the back-substitution (*vallī*) of the *kuṭṭaka* algorithm. At the bottom of the column of quotients, one finds a multiplier $m$ and quotient $q$ solving the reduced last step with the remainder-difference $r_1 - r_2$, places $m$ and $q$ at the end of the column, and works upward.

## 18.5

### Meaning

Its upper number, added to the last, is the *agrānta*; the remainder of this divided by the divisor of the smaller remainder, multiplied by the divisor of the greater remainder and added to the greater remainder, becomes the *agra* (joint remainder).

### Explanation

Working upward by replacing each entry $a$ with $a \cdot b + c$ (where $b$ is below $a$ and $c$ is below $b$) yields the solution $k$ for $d_1 k + r_1 \equiv r_2 \pmod{d_2}$. Reducing $k$ modulo $d_2$ and computing $d_1 k + r_1$ gives the smallest positive solution (*agra*) satisfying both congruences.

## 18.6

### Meaning

Twice the product of the divisors... (or) the product of the divisors is the *yuga*, and the *agra* of the two is the elapsed time (*yuga-gata*); thus by the pulverizer is the derivation of the elapsed *yuga* time for three or more planets.

### Explanation

Once two congruences are combined into a single congruence modulo $\text{lcm}(d_1, d_2)$ (or $d_1 d_2$ when coprime), the same two-congruence *kuṭṭaka* is iterated to solve systems of three or more planetary congruences and recover the elapsed days in a *yuga*.

## 18.7

### Meaning

The remainder of revolutions etc. is the *agra* divided by its divisor, and zero (*kha*) is divided by the remainder from days; the *agra* of these two, divided by the remainder of revolutions etc. from days, is the *dyugaṇa* (*ahargaṇa*).

### Explanation

This formulates the *ahargaṇa* (elapsed days) problem as a *kuṭṭaka*: if $R$ is the planet's revolution-remainder and $C$ is the civil-day divisor, finding elapsed days $D$ reduces to solving $D \cdot (\text{revolutions}) \equiv R \pmod{C}$.

## 18.8

### Meaning

The number by which the remainder of revolutions etc. from days is multiplied (to yield) the difference of the remainders of the revolution etc. when divided by a common divisor—their product is the first *ahargaṇa* from that.

### Explanation

This states the equivalent *kuṭṭaka* formulation when the planetary remainder and civil-day remainder share a common factor or are reduced to a common divisor.

## 18.9

### Meaning

Whatever is the last (non-zero) remainder of the multiplier and divisor when mutually divided, by that both are divided to make them without common divisor (*niścheda*), and they are again mutually divided.

### Explanation

Here Brahmagupta states the prerequisite for the standard *kuṭṭaka* $ax + c = by$: first compute $\gcd(a, b)$ by mutual division (*paraspara-hṛta*), and divide $a, b$ (and $c$) by $\gcd(a, b)$ so that $a$ and $b$ are coprime (*niścheda* / *dṛḍha*).

## 18.10

### Meaning

The quotients are set down one below another; the (last) remainder is multiplied by a chosen multiplier such that, diminished by one (or *c*), it is divisible; the multiplier is placed and the quotient at the end.

### Explanation

This is the *sthirakuṭṭaka* (constant pulverizer for $ax - 1 = by$ or $ax + c = by$): after reducing $a$ and $b$ to coprime integers, one runs the Euclidean algorithm and solves the bottom step for unit constant 1 (then scales by $c$).

## 18.11

### Meaning

The *agrānta* is multiplied by the penultimate and added to the last, and divided by the reduced divisor (*niśśeṣa-bhāgahāra*); thus the remainder is the constant pulverizer (*sthira-kuṭṭaka*).

### Explanation

Completing the upward *vallī* reduction and taking the remainder modulo the reduced divisor $b$ gives the fundamental solution $x_0$ for $ax \equiv \pm 1 \pmod b$, which can then be multiplied by any $c$ and reduced modulo $b$.

## 18.12

### Meaning

From the desired remainder of revolutions etc., multiplied by its own pulverizer and divided by its own divisor, the remainder is the *dyugaṇa*, added to the reduced divisor multiplied by the elapsed (cycles).

### Explanation

If $x_0$ solves $ax \equiv 1 \pmod b$, then $x = (c \cdot x_0) \bmod b$ is the least solution for $ax \equiv c \pmod b$, and the general solution is $x + k b$ for integer $k \ge 0$.

## 18.13

### Meaning

Thus in an even number (of quotients) and an odd number (of quotients), what is stated as negative is positive and positive is negative; the reversal of negative and positive is to be done for the multiplicand (*guṇya*) and additive (*prakṣepa*).

### Explanation

Because the sign of $(-1)^n$ in the continued-fraction / *vallī* expansion alternates with the parity (even vs. odd) of the number of quotients, Brahmagupta explains how to flip signs between *guṇya* and *prakṣepa* when the number of quotients is odd rather than even.

## 18.14

### Meaning

The multiplier becomes the divisor and the divisor the multiplier; positive becomes negative and negative positive; square becomes root and root becomes square: from the end, that is the reverse of the first.

### Explanation

This is the general principle of inversion (*viparīta-karma* / *vilomagati*): to undo a chain of operations from the final result back to the unknown, multiplication becomes division, addition becomes subtraction, squaring becomes taking the square root, and vice versa.

## 18.15

### Meaning

He who knows the elapsed time of the *yuga* from the *yuga*-elapsed times of planets stated separately, knows the pulverizer for two, three, four, and more (planets).

### Explanation

A challenge verse: true mastery of *kuṭṭaka* means being able to recover the *ahargaṇa* from the partial remainders of two, three, four, or more planets simultaneously.

## 18.16

### Meaning

When does a given remainder of revolutions etc. occur on Monday, Thursday, or Wednesday? He who states the signs on Wednesday knows the pulverizer.

### Explanation

This poses a calendrical *kuṭṭaka* problem combining planetary revolution remainders with a specified weekday (*vāra*: Monday, Thursday, or Wednesday).

## 18.17

### Meaning

That which is the degree-remainder on Wednesday, when does it become the second-remainder (*vikalā-śeṣa*) on Monday for the Sun or the Moon? He who states this is a knower of the pulverizer.

### Explanation

A further *kuṭṭaka* problem relating remainders at different sexagesimal levels (degrees on Wednesday vs. arcseconds on Monday) for the Sun or Moon.

## 18.18

### Meaning

Those planets such as the Sun which are at desired places on *tithi*-measure days—when are they again at those places on desired planetary weekdays? He who states this is a knower of the pulverizer.

### Explanation

This asks for the recurrence interval (*ahargaṇa*) when the same planetary positions recur on both a given lunar day (*tithi*) and a given weekday.

## 18.19

### Meaning

From the desired remainder of revolutions etc., the *dyugaṇa* combined with the pulverizer (and multiples of) its divisor-days is so much until the desired weekday occurs.

### Explanation

This gives the solution to the weekday-constrained problems (18.16–18.18): take the *ahargaṇa* $D_0$ from the planetary *kuṭṭaka* and add multiples of its period $b$ until $D_0 + k b \equiv w \pmod 7$ matches the target weekday $w$.

## 18.20

### Meaning

He who, having seen the signs etc., states the *dyugaṇa* for a desired mean (longitude), or from the conjunction of two or more planets or from the difference of planets, is a knower of the pulverizer.

### Explanation

More *kuṭṭaka* problems: finding the *ahargaṇa* from a given mean longitude, or from the conjunction (*saṃyoga*) or angular separation (*antara*) of two or more planets.

## 18.21

### Meaning

From the reduced divisor (*niścheda-bhāgahāra*) multiplied by the minutes etc. of the signs etc. and divided by the minutes in a revolution, the quotient is the revolution-remainder; from this is the count of days (*dinagaṇa*).

### Explanation

To convert a given longitude in signs, degrees, and minutes into the revolution-remainder needed for the *kuṭṭaka*, one multiplies by the civil-day divisor and divides by the minutes in a circle ($21600'$).

## 18.22

### Meaning

Thus from the remainder of signs, degrees, minutes, and seconds, the *ahargaṇa* is as before; having made those in the lost (*naṣṭa*) places chosen values, and having divided as stated, the remainder is obtained.

### Explanation

When only partial longitude data (e.g., degrees or minutes without signs) is given, the missing higher units are treated as unknowns or solved via the remainder hierarchy.

## 18.23

### Meaning

From a stated desired remainder of signs, degrees, minutes, or seconds, he who derives the lost upper ones together with the mean (longitude) is a knower of the pulverizer.

### Explanation

This poses the "lost upper parts" problem: given only a lower sexagesimal remainder (such as minutes or seconds), reconstruct the higher units (signs and degrees) and the mean longitude.

## 18.24

### Meaning

The divisor by which, added to the remainder, the multiplier is divisible when divided by its own multiplier—that is the motion (*bhukta*), the remainder is the quotient; thus from the remainder are the planet and *dyugaṇa*.

### Explanation

This relates the *kuṭṭaka* solution back to the planet's daily motion and elapsed days.

## 18.25

### Meaning

He who knows the elapsed time of the *yuga* from a stated desired intercalary-month (*adhimāsa*) remainder, or from an omitted-lunar-day (*avama*) remainder, or from their sum, is a knower of the pulverizer.

### Explanation

Brahmagupta extends *kuṭṭaka* from planetary longitudes to lunisolar calendar elements: *adhimāsa* (intercalary months) and *avama* (omitted lunar days / *tithi* excess over civil days).

## 18.26

### Meaning

In desired *māna*-days, or in the remainder of intercalary months or omitted lunar days, he who states them again, or separately, is a knower of the pulverizer.

### Explanation

This poses additional calendar-based *kuṭṭaka* problems involving *adhimāsa* and *avama* remainders.

## 18.27

### Meaning

From the degree-remainder diminished by three and divided by seven, the square root diminished by eight, multiplied by nine, and added to one—when does it become one hundred on Wednesday for the Sun?

### Explanation

A worked-style *praśna* combining inversion (*vilomagati*) with *kuṭṭaka*: solving $\left(\sqrt{(r - 3)/7} - 8\right) \cdot 9 + 1 = 100$ gives $\sqrt{(r-3)/7} = 19$, so $r = 7 \cdot 361 + 3 = 2530$, and then *kuṭṭaka* finds the Wednesday *ahargaṇa* with that degree-remainder.

## 18.28

### Meaning

From the intercalary-month remainder diminished by three, the square root increased by two, divided by six, diminished by two, squared, and increased by nine—when does it become ninety?

### Explanation

Another inversion + *kuṭṭaka* problem: $\left(\frac{\sqrt{r - 3} + 2}{6} - 2\right)^2 + 9 = 90$ yields $\sqrt{r-3} = 64$, so $r = 4099$, from which the *yuga-gata* is found by *kuṭṭaka*.

## 18.29

### Meaning

The square of the *avama*-remainder diminished by one, divided by twenty, increased by two, multiplied by eight, divided by ten, and increased by two—when does it become eighteen?

### Explanation

Solving $\frac{\left(\frac{r^2 - 1}{20} + 2\right) \cdot 8}{10} + 2 = 18$ by inversion gives $(r^2 - 1)/20 + 2 = 20$, so $r^2 = 361$ and $r = 19$; *kuṭṭaka* then gives the elapsed days.

## 18.30

### Meaning

Of two positives, (the sum is) positive; of two negatives, negative; of a positive and a negative, their difference; if they are equal, zero. The sum of a negative and zero is negative, of a positive and zero is positive, and of two zeros is zero.

### Explanation

This and the following five verses (18.30–18.35) are among the most famous in the history of mathematics: Brahmagupta's systematic rules for arithmetic with zero (*śūnya* / *kha*) and negative (*ṛṇa*) numbers. Here he defines addition: $(+a)+(+b)=+(a+b)$, $(-a)+(-b)=-(a+b)$, $(+a)+(-b)=a-b$, $(+a)+(-a)=0$, $(-a)+0=-a$, $(+a)+0=+a$, and $0+0=0$.

## 18.31

### Meaning

The smaller is to be subtracted from the larger: positive from positive, negative from negative; when the larger is subtracted from the smaller, their difference is reversed—negative becomes positive and positive becomes negative.

### Explanation

Brahmagupta defines subtraction for same-sign numbers: if $a \ge b$, $(+a)-(+b)=+(a-b)$ and $(-a)-(-b)=-(a-b)$; if $a < b$, the sign flips: $(+a)-(+b)=-(b-a)$ and $(-a)-(-b)=+(b-a)$.

## 18.32

### Meaning

Negative diminished by zero is negative, positive (diminished by zero) is positive, zero (diminished by zero) is zero; when positive is to be subtracted from negative or negative from positive, then it is to be added.

### Explanation

Completing subtraction: $a - 0 = a$ for all signs including $0 - 0 = 0$; and for opposite signs, $(-a) - (+b) = -(a+b)$ and $(+a) - (-b) = +(a+b)$.

## 18.33

### Meaning

The product of a negative and a positive is negative; of two negatives, positive; the product of positives is positive. The product of zero and a negative, of zero and a positive, or of two zeros is zero.

### Explanation

Brahmagupta states the sign rules for multiplication: $(-)\cdot(+) = (-)$, $(-)\cdot(-) = (+)$, $(+)\cdot(+) = (+)$, and $0 \cdot a = 0$ for negative, positive, and zero.

## 18.34

### Meaning

Positive divided by positive or negative divided by negative is positive; zero divided by zero is zero; positive divided by negative is negative, and negative divided by positive is negative.

### Explanation

Brahmagupta gives the sign rules for division: $(+)/(+) = (+)$, $(-)/(-) = (+)$, $(+)/(-) = (-)$, $(-)/(+) = (-)$, and notably defines $0 / 0 = 0$.

## 18.35

### Meaning

A negative or positive divided by zero has that (zero) as its divisor (*taccheda*); zero divided by a negative or positive (is zero). The square of a negative or positive is positive; of zero, zero; what has that (zero) as root is its square.

### Explanation

For division by zero ($a/0$ with $a \neq 0$), Brahmagupta calls the result *taccheda* ("having that [zero] as denominator", i.e. a formal fraction $a/0$ left unreduced, whereas $0/a = 0$). He also states that $(-a)^2 = a^2 > 0$, $0^2 = 0$, and $\sqrt{0} = 0$.

## 18.36

### Meaning

The sum, increased and diminished by the difference and divided by two, is *saṅkramaṇa* (the two quantities); or the difference of squares divided by the difference, increased and diminished by the difference and divided by two, is *viṣamakarma*.

### Explanation

Two standard algebraic identities: (1) *saṅkramaṇa*: given $x + y = S$ and $x - y = D$, then $x = (S+D)/2$ and $y = (S-D)/2$; (2) *viṣamakarma*: given $x^2 - y^2 = K$ and $x - y = D$, then $x + y = K/D$, reducing to *saṅkramaṇa*.

## 18.37

### Meaning

A surd (*karaṇī*) is the altitude (*lamba*); its square divided by a chosen number, diminished and increased by that chosen number—the smaller is the base (*bhū*), the greater divided by two is the side (*bāhu*)... (or: the greater is the hypotenuse, the smaller divided by two...): *karaṇīs* are to be combined whose product is a square.

### Explanation

This gives a rational/surd triangle construction ($a = \sqrt{k}$, $b = \frac{1}{2}(k/i - i)$, $c = \frac{1}{2}(k/i + i)$) and the rule for adding surds (*karaṇī*): $\sqrt{a} \pm \sqrt{b}$ can be combined into a single surd when $ab$ is a rational square.

## 18.38

### Meaning

The square of the sum of the square roots of the surds divided by the chosen number, multiplied by the chosen number, or the square of the difference (is their sum/difference). The multiplicand is placed obliquely, and one below another equal to the multiplier, multiplied by it and summed.

### Explanation

Brahmagupta gives the explicit formula $(\sqrt{a} \pm \sqrt{b})^2 = c \left(\sqrt{a/c} \pm \sqrt{b/c}\right)^2$ when $ab$ is a square (choosing $c$ so $a/c$ and $b/c$ are squares), and describes tabular multiplication of polynomials/surds.

## 18.39

### Meaning

The dividend and divisor multiplied by the conjugate (*sva-iṣṭa-ṛṇa-cheda*) repeatedly, or divided by a single-term divisor; the dividend is a square, equal to twice the product.

### Explanation

This describes rationalizing a surd denominator by multiplying numerator and denominator by the conjugate (*ṛṇa-cheda* / sign-reversed surd expression), using $(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b$.

## 18.40

### Meaning

In the square of unity diminished by the chosen surd, half of unity increased and diminished by the square root: the first is the rational part (*rūpāṇi*), and the other (the second) is the surd, repeatedly.

### Explanation

This is the formula for extracting the square root of a binomial surd $\sqrt{a + \sqrt{b}}$: $\sqrt{a + \sqrt{b}} = \sqrt{\frac{a + \sqrt{a^2 - b}}{2}} + \sqrt{\frac{a - \sqrt{a^2 - b}}{2}}$ (stated normalized to $a = 1$).

## 18.41

### Meaning

Of the unknown (*avyakta*), square (*varga*), cube (*ghana*), fourth power (*varga-varga*), fifth power (*pañcagata*), sixth power (*ṣaḍgata*), etc., addition and subtraction are of like powers; of unlike powers, separately.

### Explanation

Brahmagupta defines polynomial arithmetic: like powers of the unknown ($x, x^2, x^3, x^4, x^5, x^6, \dots$) are added and subtracted by combining their coefficients, while unlike powers remain separate terms.

## 18.42

### Meaning

The product of two like (unknowns) is the square, of three or more is that power (*tad-gata*); the product of unlike species (*anya-jāti*)—the product of distinct variables—is *bhāvitaka*; the rest is as before.

### Explanation

Multiplication of algebraic terms: $x \cdot x = x^2$, $x \cdot x \cdot x = x^3$, and in general $x^m \cdot x^n = x^{m+n}$; the product of two different unknowns $x \cdot y$ is called *bhāvitaka*.

## 18.43

### Meaning

In an equation, the difference of the known numbers (*rūpāntara*) divided in reverse order by the difference of the unknowns (*avyaktāntara*) is the unknown (*avyakta*). From whichever side the square-unknowns are subtracted, the known numbers are (moved) to the other side.

### Explanation

For a linear equation $ax + b = cx + d$, moving unknowns to one side and constants to the other gives $x = (d - b)/(a - c)$ (*rūpāntara* divided by *avyaktāntara* in opposite order). The second half prepares quadratic equations by collecting $x^2$ and $x$ on one side and constants on the other.

## 18.44

### Meaning

To the known numbers multiplied by four times the coefficient of the square, add the square of the middle (coefficient); the square root of that, diminished by the middle (coefficient) and divided by twice the coefficient of the square, is the middle (unknown).

### Explanation

Brahmagupta's famous quadratic formula (*madhyamaharaṇa*, elimination of the middle term) for $ax^2 + bx = c$:
$$x = \frac{\sqrt{4ac + b^2} - b}{2a}.$$
This is the earliest explicit general formula for solving quadratic equations.

## 18.45

### Meaning

Of the known numbers multiplied by the coefficient of the square and added to the square of half the unknown's coefficient, the square root diminished by half the unknown's coefficient, divided by the coefficient of the square, is the unknown.

### Explanation

An equivalent form of the quadratic formula for $ax^2 + bx = c$:
$$x = \frac{\sqrt{ac + (b/2)^2} - b/2}{a}.$$

## 18.46

### Meaning

When is one-twelfth of the degree-remainder plus one, multiplied by four and increased by eight, equal to the degree-remainder plus one? Tell the *ahargaṇa*.

### Explanation

A linear equation problem: $\frac{4(x+1)}{12} + 8 = x + 1$, giving $x + 1 = 12$, so the degree-remainder is $x = 11$, from which the *ahargaṇa* is found by *kuṭṭaka*.

## 18.47

### Meaning

When is the intercalary-month remainder diminished by two, divided by three, increased by seven, and doubled, equal to the intercalary-month remainder? Tell the elapsed time of the *yuga*.

### Explanation

Linear equation: $2\left(\frac{x - 2}{3} + 7\right) = x$, which simplifies to $2x - 4 + 42 = 3x$, giving $x = 38$, from which *kuṭṭaka* gives the *yuga-gata*.

## 18.48

### Meaning

When is the *avama*-remainder diminished by one, divided by six, and increased by three, equal to one-fifth of the *avama*-remainder? Tell the elapsed time of the *yuga*.

### Explanation

Linear equation: $\frac{x - 1}{6} + 3 = \frac{x}{5}$, giving $5x - 5 + 90 = 6x$, so $x = 85$, from which *kuṭṭaka* gives the *yuga-gata*.

## 18.49

### Meaning

When is the square root of the revolution-remainder diminished by two, diminished by one, multiplied by ten, and increased by two, equal to the revolution-remainder diminished by one on Wednesday for the Sun?

### Explanation

A quadratic equation problem: $10(\sqrt{x - 2} - 1) + 2 = x - 1$. Setting $y = \sqrt{x - 2}$ gives $y^2 - 10y + 9 = 0$, so $y = 9$ (or $1$) and $x = 83$ (or $3$).

## 18.50

### Meaning

When is the square of one-fourth of the intercalary-month remainder diminished by three equal to the intercalary-month remainder, or (similarly) from the *avama*-remainder equal to the *avama*-remainder?

### Explanation

Quadratic equation: $(x/4 - 3)^2 = x$, i.e. $x^2 - 40x + 144 = 0$, giving $x = 36$ (or $4$).


## 18.51

### Meaning

Having subtracted the other variables from the first variable, the measure of the first is divided by its own coefficient; when two (variables) have equal divisors, repeatedly, they are inverted; in many (variables), the pulverizer (*kuṭṭaka*).

### Explanation

This opens the section on linear equations in several variables (*anekavarṇa-samīkaraṇa*): eliminate one variable by expressing it in terms of the others, and when two variables remain in a single linear indeterminate equation $ax + by = c$, solve it by *kuṭṭaka*.

## 18.52

### Meaning

From the *dyugaṇa* combined with the elapsed revolutions, or combined with its remainder, or combined with their sum, or from their sum—he who states the *dyugaṇa* is a knower of the pulverizer.

### Explanation

This poses a class of multi-variable *kuṭṭaka* problems where the *ahargaṇa* $D$ is combined with the elapsed revolutions $R$ or their remainder $r$, or $D + R + r$ is given.

## 18.53

### Meaning

From the *dyugaṇa* diminished by the elapsed revolutions, or diminished by its remainder, or diminished by their sum, or from their difference—he who states the *dyugaṇa* is a knower of the pulverizer.

### Explanation

The subtractive counterpart of 18.52: finding $D$ when $D - R$, $D - r$, or $D - (R + r)$ is given.

## 18.54

### Meaning

With signs etc. and their remainders, and likewise diminished by elapsed intercalary-month days and their remainders—he who states the elapsed *yuga* time is a knower of the pulverizer.

### Explanation

Extending 18.52–18.53 to *adhimāsa* (intercalary months) and sign-remainders.

## 18.55

### Meaning

From the degree-remainder combined with the minute-remainder, or from their difference, on Wednesday for the Sun—he who states the *dyugaṇa* is a knower of the pulverizer.

### Explanation

A specific problem: given the sum or difference of the Sun's degree-remainder and arcminute-remainder on a Wednesday, find the *ahargaṇa*.

## 18.56

### Meaning

When does the degree-remainder increased by three equal the minute-remainder on Wednesday for the Sun, or (when increased by) six, seven, eight, or nine? Doing this within a year, one is a mathematician (*gaṇaka*).

### Explanation

This challenges the mathematician to solve $r_{\text{deg}} + k = r_{\text{min}}$ (for $k = 3, 6, 7, 8, 9$) for the Sun on a Wednesday within a year.

## 18.57

### Meaning

When is the degree-remainder equal to the degrees, or the minute-remainder equal to the minutes, on a desired day of the Sun? Doing this within a year, one is a mathematician.

### Explanation

A challenge problem where the remainder in the *kuṭṭaka* division equals the quotient (degrees or minutes) itself.

## 18.58

### Meaning

When is the *avama*-remainder equal to the *avamas* (omitted lunar days), or the intercalary-month remainder equal to the intercalary months, increased or diminished by a chosen number? Doing this within a year, one is a mathematician.

### Explanation

The calendrical counterpart of 18.57: equating the *avama* or *adhimāsa* remainder to the elapsed *avamas* or *adhimāsas* (plus/minus a given constant).

## 18.59

### Meaning

When is the reduced divisor of the Sun multiplied by seventy, diminished by the degree-remainder, divisible by ten thousand? Doing this within a year, one is a mathematician.

### Explanation

A *kuṭṭaka* problem asking when $70 b - r_{\text{deg}} \equiv 0 \pmod{10000}$ holds for the Sun's reduced civil-day divisor $b$.

## 18.60

### Meaning

The coefficient of the *bhāvitaka* (product $xy$) multiplies the known numbers; together with the product of the (coefficients of the) unknowns, divided by a chosen divisor—for two chosen quotients, the smaller is added to the greater and the greater to the smaller; in division by the *bhāvita*, in reverse.

### Explanation

Brahmagupta's general method for solving the *bhāvitaka* (bilinear) equation $axy + bx + cy = d$. Multiplying by $a$ and adding $bc$ factors the equation as $(ax + c)(ay + b) = ad + bc$. Choosing any factor-pair $(f_1, f_2)$ of $ad + bc$ gives $ax + c = f_1$ and $ay + b = f_2$.

## 18.61

### Meaning

Having subtracted three and four times the signs and degrees from the product of the Sun's signs and degrees, and having seen ninety—doing this within a year, one is a mathematician.

### Explanation

A worked *bhāvitaka* problem: if $x$ is the Sun's signs and $y$ its degrees, solve $xy - 3x - 4y = 90$. Factoring gives $(x - 4)(y - 3) = 90 + 12 = 102$, which is solved by factoring $102$.

## 18.62

### Meaning

In a *bhāvitaka*, having made chosen values for the measures of those whose product is with the eliminated variable, the sum of the variables multiplied by those becomes the known numbers.

### Explanation

When a *bhāvitaka* equation has more than two variables or multiple product terms, one assigns chosen values to the auxiliary variables to reduce it to a solvable equation.

## 18.63

### Meaning

The product of the *bhāvita* with the measure of the variable becomes the count of the desired variable; thus it is accomplished even without a *bhāvita* equation—why then was that done?

### Explanation

Brahmagupta notes that *bhāvitaka* problems can often be solved by substitution and linear/quadratic reduction, explaining why separate *bhāvita* rules are sometimes unnecessary.

## 18.64

### Meaning

Two roots (*mūla*, $x_1, y_1$ and $x_2, y_2$) are set down; from the square of a chosen number multiplied by the multiplier (*prakṛti* $N$), increased or diminished by a chosen number (the *kṣepa* $k$): the product of the firsts ($x_1 y_2 \pm x_2 y_1$) multiplied by... (wait: $x_1 y_2 + x_2 y_1$) is the new lesser root, and the product of the seconds ($y_1 y_2$) together with the product of the firsts multiplied by the multiplier ($N x_1 x_2$) is the new greater root.

### Explanation

This and the next verse state **Brahmagupta's *bhāvanā* (composition law)** for the *vargaprakṛti* (Pell's equation $N x^2 + k = y^2$). Given two solutions $(x_1, y_1, k_1)$ and $(x_2, y_2, k_2)$ satisfying $N x_1^2 + k_1 = y_1^2$ and $N x_2^2 + k_2 = y_2^2$, composing them yields:
- Lesser root: $x_3 = x_1 y_2 \pm x_2 y_1$
- Greater root: $y_3 = y_1 y_2 \pm N x_1 x_2$
satisfying $N x_3^2 + k_1 k_2 = y_3^2$.

## 18.65

### Meaning

The sum of the cross-products (*vajra-vadha-aikya* = $x_1 y_2 + x_2 y_1$) is the first (lesser root); the additive (*prakṣepa*) is equal to the product of the additives ($k_1 k_2$). When the roots are divided by the square root of the additive or subtractive, they give the roots for additive unity (*rūpa*).

### Explanation

Completing the *bhāvanā* theorem: the new *kṣepa* is $k_1 k_2$. Crucially, if one finds a solution for $k = \pm 1, \pm 2, \pm 4$, or any square $d^2$, composing it with itself or dividing $(x, y)$ by $d$ (when $k = d^2$) yields an integer solution to $N x^2 + 1 = y^2$!

## 18.66

### Meaning

From the two roots for additive unity ($N x_1^2 + 1 = y_1^2$), having formed separately (solutions) with the roots for a chosen additive or subtractive ($N x_2^2 \pm k = y_2^2$), the last and first roots are those for the desired additive or subtractive.

### Explanation

Once a fundamental solution $(x_1, y_1)$ for $N x^2 + 1 = y^2$ and a single solution $(x_2, y_2)$ for $N x^2 + k = y^2$ are known, composing them via *bhāvanā* generates infinitely many solutions for $N x^2 + k = y^2$.

## 18.67

### Meaning

When the additive is four ($N x^2 + 4 = y^2$), the square of the greater root diminished by three, halved, and multiplied by the greater root is the (new) greater root; the square of the greater root diminished by one, divided by two, and multiplied by the lesser root is the (new) lesser root (for additive unity).

### Explanation

Brahmagupta's famous shortcut when $N x^2 + 4 = y^2$ is solved: if $y$ is odd, composing $(x, y, 4)$ gives $x' = x \frac{y^2 - 1}{2}$ and $y' = y \frac{y^2 - 3}{2}$ (after dividing by $2^3$? Specifically: $x_{\text{unit}} = \frac{xy(y^2 - 3)}{2}$? Wait: for $N x^2 + 4 = y^2$, $(x/2, y/2)$ solves $N X^2 + 1 = Y^2$ in half-integers; cubing it via *bhāvanā* gives integers $X_3 = \frac{x(y^2 - 1)}{2}$ and $Y_3 = \frac{y(y^2 - 3)}{2}$ satisfying $N X_3^2 + 1 = Y_3^2$!).

## 18.68

### Meaning

When the subtractive is four ($N x^2 - 4 = y^2$), the square of the greater root increased by three and by one, half their product, diminished by one (and multiplied by the greater root...): the lesser root is multiplied by the product of the roots...

### Explanation

Similarly, when $N x^2 - 4 = y^2$ has an integer solution $(x, y)$, composing it gives an integer solution for $N x^2 + 1 = y^2$ without needing *samāsa-bhāvanā* from scratch.

## 18.69

### Meaning

When the multiplier (*prakṛti* $N$) is a square ($N = a^2$), the additive (*kṣepa* $k$) is divided by any chosen number $d$, increased and diminished by $d$, and halved: the first (greater root) is the *antya-mūla* $y$, and the other divided by the square root of the multiplier ($a$) is the first (lesser root $x$).

### Explanation

If $N = a^2$ is a perfect square, $(a x)^2 + k = y^2 \implies (y - ax)(y + ax) = k$. Factoring $k = d \cdot (k/d)$ gives $y = \frac{k/d + d}{2}$ and $x = \frac{k/d - d}{2a}$.

## 18.70

### Meaning

When the multiplier (*prakṛti* $N$) is divided by a square ($N = a^2 N'$), the first (lesser root) is divided by its square root ($a$); when the additive is divided by a square ($k = d^2 k'$), both roots are multiplied by its square root ($d$).

### Explanation

Two scaling rules for *vargaprakṛti*: (1) solving $N' (ax)^2 + k = y^2$ reduces to $N' X^2 + k = y^2$ with $x = X/a$; (2) solving $N x^2 + d^2 k' = y^2$ reduces to $N X^2 + k' = Y^2$ with $x = dX, y = dY$.

## 18.71

### Meaning

The sum of the multipliers multiplied by eight and divided by the square of the difference of the multipliers is the quantity ($x$); the two multipliers multiplied by three, increased by the opposite, and divided by their difference are the two roots.

### Explanation

This gives an explicit rational solution to a simultaneous square problem (a system of two *vargaprakṛti* equations $m_1 x + 1 = y_1^2$ and $m_2 x + 1 = y_2^2$): $x = \frac{8(m_1 + m_2)}{(m_1 - m_2)^2}$.

## 18.72

### Meaning

A square increased and diminished by another square, divided by the square of half their sum and difference... multiplied by that, the sum and difference are squares, and their product plus one is a square.

### Explanation

This gives a parametric construction for finding numbers whose sum, difference, and product plus one are squares.

## 18.73

### Meaning

The sum of the units by which a square is diminished and by which it is increased, divided by a chosen number and diminished by that chosen number, squared on its half—diminished and increased by... gives the quantity.

### Explanation

Solving the double-square system $x + a = u^2$ and $x - b = v^2$: since $u^2 - v^2 = a + b$, choosing a factor $d$ gives $u - v = d$, $u + v = (a+b)/d$, so $v = \frac{(a+b)/d - d}{2}$ and $x = v^2 + b$.

## 18.74

### Meaning

The difference of those two by which a square is greater or less, divided by a chosen number, increased and diminished by it, the square of its half increased or diminished by the greater or less, is the quantity.

### Explanation

The analogous formula for $x + a = u^2$ and $x + b = v^2$ (or $x - a = u^2, x - b = v^2$), using $u^2 - v^2 = a - b$.

## 18.75

### Meaning

When is the square of the sign-minute remainder multiplied by ninety-two or multiplied by eighty-three, plus one, on Wednesday, a square? Doing this within a year, one is a mathematician.

### Explanation

Brahmagupta's famous challenge problems for *vargaprakṛti*! Here he asks for integer solutions to $92 x^2 + 1 = y^2$ (fundamental solution $x = 120, y = 1151$) and $83 x^2 + 1 = y^2$ (fundamental solution $x = 9, y = 82$), combined with the Wednesday *kuṭṭaka* condition.

## 18.76

### Meaning

When is the Sun's second-remainder (*viliptā-śeṣa*) multiplied by five (or) diminished by... and multiplied by ten, on Thursday, a square? Doing this within a year, one is a mathematician.

### Explanation

Another *vargaprakṛti* challenge: $5 x^2 + \dots$ or $10 x^2 - \dots = y^2$ on Thursday.

## 18.77

### Meaning

When is the square of the revolution-remainder multiplied by three and added to nine hundred, or diminished by eight hundred, a square? Doing this within a year, one is a mathematician.

### Explanation

*Vargaprakṛti* problems: $3 x^2 + 900 = y^2$ and $3 x^2 - 800 = y^2$.

## 18.78

### Meaning

When is the square of the revolution-remainder multiplied by four, added to sixty-five or diminished by sixty, a square? Doing this within a year, one is a mathematician.

### Explanation

Square-multiplier *vargaprakṛti* problems (solved by 18.69): $4 x^2 + 65 = y^2$ and $4 x^2 - 60 = y^2$.

## 18.79

### Meaning

When is the desired revolution-remainder diminished by ninety-two? No: $83 x^2 + 1 = y^2$ or similar... multiplied by eighty-three and diminished by ninety-two, added to one, a square?

### Explanation

Another *vargaprakṛti* challenge involving 92 and 83 with additive 1.

## 18.80

### Meaning

When is the square of the intercalary-month remainder multiplied by thirteen, added to three hundred or diminished by twenty-seven (three cubed), a square? Doing this within a year, one is a mathematician.

### Explanation

*Vargaprakṛti* problems for *adhimāsa* remainder: $13 x^2 + 300 = y^2$ and $13 x^2 - 27 = y^2$.

## 18.81

### Meaning

When is the Moon's second-remainder (squared) multiplied by seventeen and also multiplied by thirteen, each added to one, a square? Doing this within a year, one is a mathematician.

### Explanation

Double *vargaprakṛti* challenge: $17 x^2 + 1 = y_1^2$ and $13 x^2 + 1 = y_2^2$ (or separate problems for $N = 17$ and $N = 13$).

## 18.82

### Meaning

When is the square of the *avama*-remainder multiplied by twelve, added to one hundred or diminished by three, a square? Doing this within a year, one is a mathematician.

### Explanation

*Vargaprakṛti* problems: $12 x^2 + 100 = y^2$ and $12 x^2 - 3 = y^2$.

## 18.83

### Meaning

When is the Sun's minute-remainder on Wednesday, increased and diminished by Jupiter's second-remainder on Thursday, a square, and their product plus one a square? Doing this within a year, one is a mathematician.

### Explanation

A simultaneous square problem (18.72): find $x, y$ such that $x + y$, $x - y$, and $xy + 1$ are all squares, tied to planetary remainders.

## 18.84

### Meaning

When is the second-remainder (of the Sun) on Wednesday, added to ninety-three and diminished by sixty-seven, a square? Doing this within a year, one is a mathematician.

### Explanation

Double-square problem (18.73): $x + 93 = u^2$ and $x - 67 = v^2$. Since $93 + 67 = 160 = 2 \cdot 80$, factoring gives $u = 41, v = 39$ (or other factor pairs of 160), yielding $x = 1588$.

## 18.85

### Meaning

When is the Sun's minute-remainder on Wednesday, added to twelve and to sixty-three, or diminished by sixty and by eight, a square? Doing this within a year, one is a mathematician.

### Explanation

Double-square problems (18.74): $x + 12 = u^2, x + 63 = v^2$, and $x - 60 = u'^2, x - 8 = v'^2$.

## 18.86

### Meaning

From the Moon's second-remainder, (finding) the Sun's minute-remainder or degree-remainder, or a desired mean longitude—doing this within a year, one is a mathematician.

### Explanation

Multi-planet *kuṭṭaka* problem: recovering the *ahargaṇa* from the Moon's arcsecond remainder and computing the Sun's minute or degree remainder.

## 18.87

### Meaning

From Jupiter's second-remainder, (finding) Mars; the Moon from Mars's minute-remainder; the Sun from the Moon's degree-remainder—doing this within a year, one is a mathematician.

### Explanation

Further cross-planet *kuṭṭaka* problems linking Jupiter, Mars, Moon, and Sun.

## 18.88

### Meaning

From a desired planet's desired remainder, the *dyugaṇa* is increased by the divisor-days multiplied by the reduced-divisor factor; from this comes another planet's desired remainder.

### Explanation

This gives the general procedure for cross-planet problems: solve for *ahargaṇa* from one planet's remainder via *kuṭṭaka*, and advance by multiples of its period until the second planet's condition is met.

## 18.89

### Meaning

The reduced divisors of the two planets are inverted; from the *dyugaṇa* of the two planets, they are multiplied by the quotients of their division by their reduced divisors.

### Explanation

A simultaneous *kuṭṭaka* method for two planets' remainders using their reduced civil-day divisors.

## 18.90

### Meaning

The reduced divisors are inverted, and again from that added to it; in the remainder from the *dyugaṇa* thus, for three or more planets as before on a desired day.

### Explanation

Extending the two-planet method of 18.89 iteratively to three or more planets.

## 18.91

### Meaning

(Finding) the *dyugaṇa* from the *avama*-remainder, or the mean or true Sun and Moon, or thus the *tithi* or a planet—doing this within a year, one is a mathematician.

### Explanation

Challenge verse: recovering *ahargaṇa*, solar/lunar longitudes, and *tithi* from the *avama*-remainder alone.

## 18.92

### Meaning

One day's *avama*-remainder, multiplied by what number and diminished by one solar-lunar revolution, is divisible by the terrestrial days? Minus one, in lunar days: this is its statement.

### Explanation

Brahmagupta sets up the *kuṭṭaka* for finding *ahargaṇa* from a single day's *avama*-remainder using the *kalpa* constants of *avama* days and terrestrial days.

## 18.93

### Meaning

From the *avama*-remainder multiplied by 108,455 (*iṣu-śara-kṛta-aṣṭa-digbhiḥ*) and divided by 3,506,481 (*rūpa-aṣṭa-veda-rasa-śūnya-śara-guṇaiḥ*), the remainder is the *dinagaṇa* (*ahargaṇa*).

### Explanation

Using the *bhūtasaṃkhyā* word-numeral system (read right-to-left), Brahmagupta gives the explicit *kuṭṭaka* constants for his *Brāhmasphuṭasiddhānta* *kalpa* parameters: multiplying the *avama*-remainder by $108455$ and reducing modulo $3506481$ directly yields the *ahargaṇa*.

## 18.94

### Meaning

From the desired *avama*-remainder multiplied by 3,249,624 (*jina-rasa-go-abdhi-rada*) and divided by 3,506,481 (*śaśi-vasu-kṛta-rasa-kha-bhūta-rāma*), whatever is the remainder is the Sun's revolution-remainder.

### Explanation

Similarly, multiplying the *avama*-remainder by $3249624$ and reducing modulo $3506481$ directly gives the Sun's revolution-remainder without intermediate steps.

## 18.95

### Meaning

From the *avama*-remainder multiplied by 110,179 (*gvagendukheśa*) and divided by 3,562,220 (*nakha-pakṣa-yama-rasa-iṣu-guṇaiḥ*), the remainder is the *tithis*; from the *avama*-remainder, the *vikalās* (seconds).

### Explanation

Multiplying the *avama*-remainder by $110179$ and reducing modulo $3562220$ gives the elapsed *tithis* and fractional *avama* seconds.

## 18.96

### Meaning

Having seen the sum of degrees, minutes, and seconds (or of two remainders) and the difference of seconds, what are the two remainders? The sum placed twice, increased and diminished by the difference and divided by two, are the two remainders.

### Explanation

Recovering two remainders $r_1, r_2$ from their sum $S$ and difference $D$ via *saṅkramaṇa*: $r_1 = (S+D)/2$, $r_2 = (S-D)/2$.

## 18.97

### Meaning

In the first, the difference of their squares and their difference: (the difference of squares) divided by their difference, increased and diminished by their difference (and halved) gives the two remainders; from them, the *dyugaṇa*.

### Explanation

Recovering $r_1, r_2$ from $r_1^2 - r_2^2$ and $r_1 - r_2$ via *viṣamakarma* (18.36), and then finding *ahargaṇa* by *kuṭṭaka*.

## 18.98

### Meaning

Having subtracted the square of the sum from twice the sum of the squares, whatever is the square root of the remainder, the sum increased and diminished by that and halved gives the two desired remainders separately.

### Explanation

Given $r_1 + r_2 = S$ and $r_1^2 + r_2^2 = Q$, Brahmagupta uses the identity $(r_1 - r_2)^2 = 2Q - S^2$ to find $r_1 - r_2 = \sqrt{2Q - S^2}$, and then applies *saṅkramaṇa*: $r_{1,2} = \frac{S \pm \sqrt{2Q - S^2}}{2}$.

## 18.99

### Meaning

From the product of the remainders multiplied by four (*dvi-kṛti*) and added to the square of the difference of the remainders, the square root, diminished and increased by the difference of the remainders and halved, gives the two desired remainders separately.

### Explanation

Given $r_1 r_2 = P$ and $r_1 - r_2 = D$, Brahmagupta uses $(r_1 + r_2)^2 = 4P + D^2$ to find $r_1 + r_2 = \sqrt{4P + D^2}$, and then applies *saṅkramaṇa*: $r_{1,2} = \frac{\sqrt{4P + D^2} \pm D}{2}$.

## 18.100

### Meaning

These problems are merely a sample (*hṛnmātram*); one may make thousands of other problems, and one should solve problems given by others by the methods stated here.

### Explanation

Brahmagupta notes that the worked problems in this chapter are illustrative examples; the general algebraic rules enable a mathematician to formulate and solve countless further problems.

## 18.101

### Meaning

In an assembly of men, he destroys the brilliance of astrologers/astronomers (*daivavidām*) just as the Sun destroys the stars, merely by reciting the *kuṭṭākāra* problems—how much more so by (knowing) the rules (*sūtrais*)!

### Explanation

A proud concluding boast on the power of the *kuṭṭaka* and algebraic methods: even reciting these problems outshines ordinary astronomers, let alone mastering the underlying rules.

## 18.102

### Meaning

These problems are recited rule by rule in the *sūtras* together with illustrations; and with one hundred and three *āryās*, this is the eighteenth chapter on *kuṭṭaka*.

### Explanation

The closing colophon notes that each rule (*sūtra*) is accompanied by illustrative problems (*uddeśaka*) and gives the traditional verse count as 103 *āryās* (numbered 102 in Sudhākara Dvivedin's 1902 edition and GRETIL due to one verse being bracketed/combined).

## Sources

1. Brahmagupta, *Brāhmasphuṭasiddhānta*, edited with commentary (*Vāsanā*) by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), Chapter 18 (https://archive.org/details/in.ernet.dli.2015.405976).
