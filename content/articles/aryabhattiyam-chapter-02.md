---
title: "Aryabhattiyam — Chapter 2"
excerpt: >-
  An English translation and mathematical explanation of all thirty-three verses
  of the Ganitapada of Aryabhata's Aryabhattiyam, covering decimal place value,
  roots, mensuration, trigonometry, progressions, and linear indeterminate
  equations.
scriptureChapterFor: aryabhattiyam
chapter: 2
tags:
  - Scriptures
  - Aryabhattiyam
textSourceHash: 9e197f6b2063d6b32948bc187a5a9c6395e763a8c54282b5c1b74914629a7a99
---

In the *Gaṇitapāda* ("Section on Mathematics"), Āryabhaṭa presents thirty-three compact *āryā* verses covering arithmetic, geometry, trigonometry, and algebra. Beginning with the ten-place decimal place-value scale, he states algorithms for square and cube roots, area and volume formulas for plane figures, pyramids, circles, and spheres, an accurate approximation of $\pi$ ($62832/20000 = 3.1416$), and a second-difference recurrence for generating the sine table.

The second half of the chapter addresses gnomon shadow problems, the Pythagorean theorem and chord-arrow relations, arithmetic series and sums of squares and cubes, quadratic equations arising from interest and products, inversion and the rule of three, and the *kuṭṭaka* ("pulverizer") algorithm for solving systems of linear congruences. Each **Meaning** renders the Sanskrit directly into English, and each **Explanation** expresses the mathematical rule in modern notation. [1]

## 2.1

### Meaning

Having paid homage to Brahmā, Earth, the Moon, Mercury, Venus, the Sun, Mars, Jupiter, Saturn, and the asterisms, Āryabhaṭa here sets forth the knowledge honored at Kusumapura.

### Explanation

Āryabhaṭa opens the *Gaṇitapāda* by saluting Brahmā together with the Earth, the seven astronomical bodies, and the fixed stars (*bhagaṇa*), and identifies his scholarly setting as Kusumapura (Pāṭaliputra, modern Patna). This establishes both the date (499 CE, cf. 3.10) and the institutional center of his mathematical school.

## 2.2

### Meaning

*Eka* (1), *daśa* (10), *śata* (100), *sahasra* (1,000), *ayuta* (10,000), *niyuta* (100,000), *prayuta* (1,000,000), *koṭi* (10,000,000), *arbuda* (100,000,000), and *vṛnda* (1,000,000,000): each place (*sthāna*) is ten times the preceding place.

### Explanation

Āryabhaṭa lists the first ten powers of ten ($10^0$ through $10^9$) and explicitly states the principle of decimal place-value notation (*sthānāt sthānaṃ daśaguṇaṃ syāt*). This decimal positional framework underpins the digit-by-digit square-root and cube-root algorithms presented in verses 2.4 and 2.5.

## 2.3

### Meaning

A square (*varga*) is an equilateral quadrilateral, and its area is the product of two equal quantities. A cube (*ghana*) is the product of three equal quantities, and is a solid with twelve edges (*dvādaśāśri*).

### Explanation

The verse defines both the geometric figures and the arithmetic operations of squaring ($a^2$) and cubing ($a^3$). Using the same terms (*varga* and *ghana*) for both algebraic powers and geometric shapes connects arithmetic operations directly to two- and three-dimensional mensuration.

## 2.4

### Meaning

Always divide the non-square place (*avarga*) by twice the square root; after subtracting the square (of the quotient) from the square place (*varga*), the quotient placed in the next position is the root.

### Explanation

Āryabhaṭa gives the standard decimal square-root algorithm. Grouping digits from right to left into alternating *varga* (odd positions from the right: $10^0, 10^2, 10^4, \dots$) and *avarga* (even positions: $10^1, 10^3, \dots$) places, one finds the largest digit whose square fits in the leftmost *varga* group, then repeatedly divides the remainder in the *avarga* place by twice the partial root and subtracts the square of the newly obtained digit from the next *varga* place.

## 2.5

### Meaning

Divide the second non-cube place (*aghana*) by three times the square of the cube root; subtract the square (of the quotient) multiplied by three times the preceding (root) from the first (non-cube place), and subtract the cube (of the quotient) from the cube place (*ghana*).

### Explanation

This is the exact decimal cube-root algorithm based on $(10a + b)^3 = 1000a^3 + 300a^2b + 30ab^2 + b^3$. Digits are grouped in threes from the right: a *ghana* place followed to its left by the first *aghana* and second *aghana* places. At each step, one divides the current remainder at the second *aghana* place by $3a^2$ to estimate $b$, subtracts $3ab^2$ at the first *aghana* place, and subtracts $b^3$ at the *ghana* place.

## 2.6

### Meaning

The area (*phalaśarīra*) of a triangle is half the product of the perpendicular (*samadalakoṭī*) and the base (*bhujā*). Half the product of that (base area) and the vertical height (*ūrdhvabhujā*) is the volume (*ghana*) of a six-edged solid (a triangular pyramid / tetrahedron).

### Explanation

The first half states the exact area of a triangle: $A = \frac{1}{2} b h$. The second half gives the volume of a triangular pyramid (*ṣaḍaśri*, six-edged solid) as $V = \frac{1}{2} A h_{\text{solid}}$—which, unlike the exact pyramid formula $V = \frac{1}{3} A h_{\text{solid}}$, is an inaccurate rule (just as the sphere volume in 2.7 is approximate). Commentators such as Bhāskara I and Brahmagupta noted this discrepancy.

## 2.7

### Meaning

Half the circumference (*samapariṇāha*) multiplied by half the diameter (*viṣkambha*) is the exact area of a circle (*vṛttaphala*). That (area) multiplied by its own square root is the volume of a sphere (*ghanagolaphala*) without remainder.

### Explanation

The circle area $A = \frac{C}{2} \cdot \frac{d}{2} = \pi r^2$ is exact. For the sphere volume, Āryabhaṭa gives $V = A\sqrt{A} = \pi^{3/2} r^3 \approx 5.568 r^3$ instead of the exact $\frac{4}{3}\pi r^3 \approx 4.189 r^3$ (which corresponds to taking $\pi \approx 16/9$ in the ratio, or a dimensional analogy from $r^2 \to r^3$).

## 2.8

### Meaning

The two sides multiplied by the height (*āyāma*) and divided by their sum give the segments to the intersection of the diagonals (*svapātalekhe*). Half the sum of the widths (parallel sides) multiplied by the height is known as the area of a trapezoid (*āyāma-kṣetra*).

### Explanation

For a trapezoid with parallel bases $b_1, b_2$ and altitude $h$, the altitudes from the intersection of the two diagonals to the two bases are $h_1 = \frac{b_1 h}{b_1 + b_2}$ and $h_2 = \frac{b_2 h}{b_1 + b_2}$, and the area is $A = \frac{b_1 + b_2}{2} h$.

## 2.9

### Meaning

For all plane figures (*kṣetra*), after establishing the two sides (effective length and width, or base and altitude), the area is their product (*abhyāsa*). The chord of one-sixth of the circumference is equal to half the diameter (the radius).

### Explanation

The first rule summarizes mensuration by reduction to an equivalent rectangle: every polygon's area equals the product of two mean orthogonal dimensions. The second statement records the exact Euclidean fact that the side of a regular inscribed hexagon—the chord of $60^\circ$ ($1/6$ of the circle)—equals the radius $R$ ($2 R \sin 30^\circ = R$).

## 2.10

### Meaning

Add four to one hundred, multiply by eight, and add sixty-two thousand: this is the approximate (*āsanna*) circumference of a circle whose diameter is twenty thousand (*ayutadvaya*).

### Explanation

The calculation yields $(100 + 4) \times 8 + 62,000 = 832 + 62,000 = 62,832$ for diameter $20,000$, giving:
$$\pi \approx \frac{62,832}{20,000} = 3.1416.$$
Āryabhaṭa deliberately qualifies this value as *āsanna* ("approximate" or "approaching"), showing awareness that the ratio is not exact (irrational, in modern terminology; Nīlakaṇṭha later explicitly commented on its incommensurability).

## 2.11

### Meaning

Divide a quadrant of a regular circle by means of triangles and quadrilaterals; thus one obtains as many equal-arc half-chords (sines) as desired for a given radius.

### Explanation

Āryabhaṭa outlines the geometric construction of his sine table. Starting from a quadrant ($90^\circ$) and using inscribed right triangles (for $45^\circ$, $30^\circ$, $60^\circ$) and cyclic quadrilaterals / the Pythagorean theorem (for half-angles and complements), the quadrant is subdivided into 24 equal arcs of $3^\circ 45'$ to compute $R \sin \theta$.

## 2.12

### Meaning

The first half-chord (*cāpajyārdha*) diminished by itself (or the quotient of its cumulative sum) gives the second sine-difference; and the remaining differences are diminished by the cumulative quotients divided by the first half-chord.

### Explanation

This verse states Āryabhaṭa's finite-difference recurrence for the sine table (1.12). Writing $\Delta_1 = R \sin h = 225'$ ($h = 3^\circ 45'$), each successive difference $\Delta_{n+1}$ is obtained from the previous difference by subtracting the nearest integer to $\frac{1}{\Delta_1} \sum_{k=1}^{n} \Delta_k$:
$$\Delta_{n+1} = \Delta_n - \operatorname{round}\!\left(\frac{S_n}{\Delta_1}\right), \quad S_n = \sum_{k=1}^n \Delta_k.$$
Because $4 \sin^2(h/2) = 4 \sin^2(1^\circ 52.5') \approx 1/233$ (rounded to $1/225$ in the integer sine table where $\Delta_1 = 225'$), this discrete finite-difference equation mirrors $d^2(\sin \theta)/d\theta^2 = -\sin \theta$.

## 2.13

### Meaning

A circle is constructed with a compass (*bhrama*), and a quadrilateral by its diagonals (*karṇa*); level ground is verified with water, and verticality (*adha-ūrdhva*) with a plumb line (*lambaka*).

### Explanation

Āryabhaṭa describes practical surveying and geometric instruments: the pair of compasses for drawing circles, diagonal measurements for laying out rectangles and quadrilaterals, a water-level for horizontal planes, and a plumb-bob for vertical alignment.

## 2.14

### Meaning

Having added the square of the gnomon's height (*śaṅku*) to the square of its shadow (*chāyā*), the square root of that sum is the radius (*viṣkambhārdha*) of its own circle (the hypotenuse / distance from the gnomon tip to the shadow tip).

### Explanation

In a vertical gnomon of height $g$ casting a horizontal shadow of length $s$, the distance from the top of the gnomon to the tip of the shadow is $h = \sqrt{g^2 + s^2}$, which serves as the radius of the reference circle (*svavṛtta*, shadow-sphere circle) in solar altitude calculations.

## 2.15

### Meaning

Multiply the gnomon (*śaṅku*) by the distance between the gnomon and the lamp-post (*bhujā*) and divide by the difference between the lamp-post height and the gnomon height; the quotient is known as the shadow measured from the base of the gnomon.

### Explanation

If a light source sits at height $H$ on a post (*bhujā*) at horizontal distance $d$ from a gnomon of height $g < H$, similar right triangles give the shadow length $s$ from the gnomon's foot as:
$$s = \frac{g \cdot d}{H - g}.$$

## 2.16

### Meaning

The shadow multiplied by the distance between the shadow-tips (*chāyāgravivara*) and divided by the difference of the two shadows gives the *koṭī* (distance from the lamp-post base to the shadow-tip); that *koṭī* multiplied by the gnomon and divided by the shadow gives the *bhujā* (height of the lamp-post).

### Explanation

When a gnomon of height $g$ is placed at two positions along a line from a lamp-post of unknown height $H$, casting shadows $s_1$ and $s_2$ ($s_2 > s_1$) whose tips are separated by $D$, similar triangles yield the distance from the lamp-post base to the first shadow-tip (*koṭī*) and the lamp-post height (*bhujā*):
$$\text{koṭī} = \frac{s_1 D}{s_2 - s_1}, \qquad H = \frac{g \cdot \text{koṭī}}{s_1} = \frac{g D}{s_2 - s_1}.$$
(Adding $g$ if the ratio uses the distance between the gnomon bases is equivalent since $D = d_2 - d_1 + s_2 - s_1$.)

## 2.17

### Meaning

The sum of the square of the base (*bhujā*) and the square of the upright (*koṭī*) is the square of the hypotenuse (*karṇa*). In a circle, the product of the two arrows (*śara*, sagitta segments) equals the square of the half-chord (*ardhajyā*).

### Explanation

The first sentence is the Pythagorean theorem, $a^2 + b^2 = c^2$. The second states the intersecting-chords theorem for a diameter $d$ perpendicular to a chord of length $2y$, dividing the diameter into two sagitta segments (*śara*) $x$ and $d - x$:
$$y^2 = x(d - x).$$
This relation is used throughout Indian trigonometry and eclipse calculations.

## 2.18

### Meaning

Multiply the two circles (their diameters), each diminished by the overlap (*grāsa*), by the overlap, and divide them separately by the sum of the two diameters each diminished by the overlap; the two quotients are the respective intersecting arrows (*saṃpātaśara*).

### Explanation

When two circles of diameters $d_1$ and $d_2$ intersect with maximum overlap (eclipse depth, *grāsa*) $g$, the common chord cuts the line of centers into two sagitta segments (*saṃpātaśara*) $x_1$ and $x_2$ such that $x_1 + x_2 = g$. Equating the squared half-chords $x_1(d_1 - x_1) = x_2(d_2 - x_2)$ gives the exact formula:
$$x_1 = \frac{g(d_2 - g)}{d_1 + d_2 - 2g}, \qquad x_2 = \frac{g(d_1 - g)}{d_1 + d_2 - 2g}.$$
Notice that in the Sanskrit, the circle *diminished* by $g$ belongs to the *other* body when paired with $x_1, x_2$ (a well-known elliptical compression clarified by Bhāskara I).

## 2.19

### Meaning

Diminish the desired number of terms (*iṣṭa*) by one, halve it, multiply by the common difference (*uttara*), add the first term (*mukha*), and multiply by the desired number of terms to obtain the sum (*iṣṭadhana*); or else multiply half the number of terms by the sum of the first and last terms.

### Explanation

Āryabhaṭa gives two equivalent formulas for the sum $S_n$ of an arithmetic progression with first term $a$, common difference $d$, and $n$ terms (where the middle term / average is $a + \frac{n-1}{2}d$):
$$S_n = n\left(a + \frac{n - 1}{2} d\right) = \frac{n}{2}(a + l),$$
where $l = a + (n-1)d$ is the last term.

## 2.20

### Meaning

Multiply the sum (*gaccha-dhana*, here the total sum $S$) by eight times the common difference, add the square of the difference between twice the first term and the common difference, take the square root, subtract twice the first term, divide by twice the common difference, and add one-half.

### Explanation

Given $S_n$, $a$, and $d$ in an arithmetic progression, solving $S_n = \frac{n}{2}[2a + (n-1)d]$ for $n$ yields the quadratic formula:
$$n = \frac{1}{2}\left(\frac{\sqrt{8 d S_n + (2a - d)^2} - 2a}{d} + 1\right) = \frac{d - 2a + \sqrt{8 d S_n + (2a - d)^2}}{2d}.$$
Note that in the wording *svauttarabhajitaṃ sarūpārdham* ("divided by its common difference, together with 1, halved"), dividing $(\sqrt{\dots} - 2a)/d + 1$ by 2 gives the exact formula above.

## 2.21

### Meaning

For a triangular-number series increasing by one starting from one, the product of three consecutive integers starting with the number of terms (*gaccha*), divided by six, is the sum of the triangular pile (*citighana*); or else the cube of the number of terms plus one, minus its root (divided by six).

### Explanation

The $k$-th triangular number is $T_k = 1 + 2 + \dots + k = \frac{k(k+1)}{2}$. The sum of the first $n$ triangular numbers (the tetrahedral or pyramidal sum, *citighana*) is:
$$\sum_{k=1}^n T_k = \frac{n(n+1)(n+2)}{6} = \frac{(n+1)^3 - (n+1)}{6}.$$

## 2.22

### Meaning

The sixth part of the product of three consecutive integers—the number of terms (*gaccha*), the number of terms plus one, and twice the number of terms plus one (read *saguṇita* / summed)—is the sum of the squares (*vargacitighana*). And the square of the sum of the natural numbers (*citivarga*) is the sum of the cubes (*ghanacitighana*).

### Explanation

Āryabhaṭa states the exact closed-form formulas for the sums of squares and cubes of the first $n$ positive integers:
$$\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}, \qquad \sum_{k=1}^n k^3 = \left(\frac{n(n+1)}{2}\right)^2.$$
(In the Wikisource reading `sa ekasagacchapadānāṃ kramāt trisaṃvargitasya ṣaṣṭhasaṃśas`, traditional manuscripts read `saikasagacchapadānāṃ` where the third factor is $n + (n+1) = 2n+1$.)

## 2.23

### Meaning

From the square of the sum (*samparka*) of two quantities, subtract the sum of their squares (*vargasamparka*); half of what remains is to be known as the product of the two factors (*guṇakārasaṃvarga*).

### Explanation

This gives the algebraic identity for recovering a product $xy$ from the sum $x + y$ and the sum of squares $x^2 + y^2$:
$$xy = \frac{(x+y)^2 - (x^2 + y^2)}{2}.$$

## 2.24

### Meaning

Multiply the product (*saṃvarga*) by four (the square of two), add the square of the difference (*antara*) of the two quantities, take the square root, add and subtract the difference, and halve those two results to obtain the two factors (*guṇakāra*).

### Explanation

Given the product $P = xy$ and the difference $D = x - y$, Āryabhaṭa solves the system by computing $x + y = \sqrt{4P + D^2}$ and then finding the two numbers:
$$x = \frac{\sqrt{4xy + (x-y)^2} + (x-y)}{2}, \qquad y = \frac{\sqrt{4xy + (x-y)^2} - (x-y)}{2}.$$

## 2.25

### Meaning

Multiply the interest (*mūlaphala*) together with its own interest (*saphala*) by the time (*kāla*) and the principal (*mūla*), add the square of half the principal, take the square root, subtract half the principal, and divide by the time to find the interest on the principal.

### Explanation

This solves a two-stage loan problem: a principal $P$ (*mūla*) is lent for $1$ unit of time yielding unknown interest $x$; then $x$ is lent for time $t$ (*kāla*) at the same rate, and the total amount $A = x + y$ (*saphala*, interest plus its earned interest, where $y = \frac{tx^2}{P}$) is returned. Solving $\frac{t}{P}x^2 + x = A$ for the positive root gives:
$$x = \frac{\sqrt{t P A + (P/2)^2} - P/2}{t}.$$

## 2.26

### Meaning

In the rule of three (*trairāśika*), multiply the fruit-quantity (*phalarāśi*) by the desired quantity (*icchārāśi*) and divide the product by the measure-quantity (*pramāṇa*); the quotient is the desired fruit (*icchāphala*).

### Explanation

This states the standard Rule of Three for direct proportion: if $p$ (*pramāṇa*) yields $f$ (*phala*), then $i$ (*icchā*) yields:
$$\text{icchāphala} = \frac{f \cdot i}{p}.$$

## 2.27

### Meaning

The denominators (*cheda*) of multipliers and divisors are multiplied by each other; multiplying both numerator and denominator by each other's denominators accomplishes reduction to a common denominator (*savarṇatva*).

### Explanation

Āryabhaṭa states the rules for operating with fractions (*bhinna*): when multiplying or dividing fractions, the denominators combine by multiplication ($\frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd}$), and when adding or subtracting fractions, they are brought to a common denominator via $\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}$.

## 2.28

### Meaning

In the method of inversion (*viparīta*), multipliers become divisors and divisors become multipliers; what was added (*kṣepa*) becomes subtracted (*apacaya*), and what was subtracted becomes added.

### Explanation

To find an unknown $x$ after a sequence of arithmetic operations has produced a known result $y$, one reverses the sequence of operations step by step, replacing $\times$ with $\div$, $\div$ with $\times$, $+$ with $-$, and $-$ with $+$.

## 2.29

### Meaning

When the sums of terms lacking each quantity in turn (*rāśi-ūna*) are added together separately, dividing that sum by the number of terms minus one gives the total sum (*sarvadhana*).

### Explanation

If there are $n$ unknowns $x_1, x_2, \dots, x_n$ and one is given the $n$ partial sums $S - x_k$ (each lacking one unknown, where $S = \sum_{k=1}^n x_k$), summing all $n$ given totals yields:
$$\sum_{k=1}^n (S - x_k) = (n - 1)S \implies S = \frac{1}{n - 1}\sum_{k=1}^n (S - x_k),$$
from which each individual $x_k = S - (S - x_k)$ follows immediately.

## 2.30

### Meaning

Divide the difference in coins (*rūpakaviśeṣa*) between two men by the difference in the number of beads/pearls (*gulikā*); the quotient is the value of one bead, if their total wealth is equal.

### Explanation

If two persons hold equal wealth, where the first has $a_1$ identical gems (*gulikā*) of unknown value $x$ plus $b_1$ coins (*rūpaka*), and the second has $a_2$ gems plus $b_2$ coins, equating $a_1 x + b_1 = a_2 x + b_2$ gives the linear equation solution:
$$x = \frac{b_2 - b_1}{a_1 - a_2}.$$

## 2.31

### Meaning

Dividing the distance between two bodies moving in opposite directions by the sum of their speeds, and dividing the distance between two bodies moving in the same direction by the difference of their speeds, gives the two times of conjunction—past and future (*atīta-iṣya*).

### Explanation

For two planets or travelers separated by distance $d$ moving with speeds $v_1$ and $v_2$:
- Moving in opposite directions (*viloma*), relative speed is $v_1 + v_2$, so time to meet (or elapsed since meeting) is $\frac{d}{v_1 + v_2}$.
- Moving in the same direction (*anuloma*), relative speed is $|v_1 - v_2|$, so time to conjunction (future if the faster trails, past if it leads) is $\frac{d}{|v_1 - v_2|}$.

## 2.32

### Meaning

Divide the divisor yielding the greater remainder (*adhikāgrabhāgahāra*) by the divisor yielding the lesser remainder (*ūnāgrabhāgahāra*); divide the remainders reciprocally (by the Euclidean algorithm), multiply by an integer (*mati*), and add the difference of the remainders (*agrāntara*).

### Explanation

Verses 2.32–2.33 introduce the *kuṭṭaka* ("pulverizer") algorithm—the earliest extant general solution to linear Diophantine equations $ax - by = c$ and simultaneous congruences $N \equiv r_1 \pmod{d_1}$ and $N \equiv r_2 \pmod{d_2}$. Let $r_1 > r_2$ (or $d_1$ correspond to the greater remainder $r_1$, and $d_2$ to $r_2$). One performs the Euclidean algorithm (mutual division, *parasparabhakta*) on $d_1$ and $d_2$ to obtain quotients $q_1, q_2, \dots, q_k$ and a last remainder. Choosing an arbitrary integer multiplier *mati* so that $c$ (the remainder difference $r_1 - r_2$) satisfies the reduced congruence at the end of the chain, one sets up a vertical column of quotients for back-substitution.

## 2.33

### Meaning

Multiply the upper by the lower and add the last; what remains upon dividing by the divisor of the lesser remainder is multiplied by the divisor of the greater remainder, and adding the greater remainder yields the number satisfying the two divisors (*dvichedāgra*).

### Explanation

Completing the *kuṭṭaka* algorithm from 2.32, back-substitution (*adhas-upari-guṇitaṃ antyayuj*, multiplying upward through the column of quotients and adding the term below) produces a solution $x$ to $d_1 x + r_1 \equiv r_2 \pmod{d_2}$ (taking the residue modulo $d_2$, the divisor of the lesser remainder). Multiplying this residue by $d_1$ and adding $r_1$ yields the smallest non-negative integer $N = d_1 x + r_1$ that simultaneously leaves remainder $r_1$ modulo $d_1$ and $r_2$ modulo $d_2$. Āryabhaṭa applied this method in astronomy to find elapsed days (*ahargaṇa*) and planetary conjunction cycles from fractional remainders.

## Sources

1. Sanskrit text: Āryabhaṭa (499 CE); Sanskrit Wikisource, [आर्यभटीयम्](https://sa.wikisource.org/wiki/%E0%A4%86%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%AD%E0%A4%9F%E0%A5%80%E0%A4%AF%E0%A4%AE%E0%A5%8D) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)).
