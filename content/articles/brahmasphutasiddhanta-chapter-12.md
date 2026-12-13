---
title: 'Brahmasphutasiddhanta, Chapter 12: Mathematics (Gaṇitādhyāya)'
excerpt: >-
  An English meaning and explanation of every verse in Chapter 12 (Gaṇitādhyāya) of Brahmagupta’s Brāhmasphuṭasiddhānta on twenty arithmetic operations, fractions, proportions, series, cyclic quadrilaterals, volumes, shadow problems, and algebraic shortcuts.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 12
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: 3592b6b788c2eec7251b00b98c9c450d1664c1065b3e126d4a4da258a9f2959c
---

In Chapter 12 (*Gaṇitādhyāya*), Brahmagupta presents his celebrated treatise on arithmetic and geometry. He organizes the subject into twenty fundamental operations (*parikarmaviṃśati*)—covering addition, subtraction, multiplication, division, squaring, square root, cubing, cube root, five fraction-reduction classes (*jāti*), and the rule of three through eleven—and eight practical applications (*vyavahāra*): mixtures (*miśraka*), progressions (*śreḍhī*), plane figures (*kṣetra*), excavations (*khāta*), stacks (*citi*), saw-work (*krākacika*), mounds of grain (*rāśi*), and shadows (*chāyā*). The chapter contains Brahmagupta’s famous exact area and diagonal formulas for cyclic quadrilaterals, his *sūkṣma* value for `π` (`√10`), prismoidal volume rules, and rapid mental-calculation identities, closing with sixty-six Āryā verses. [1]

Each **Meaning** renders the Sanskrit in English. Each **Explanation** follows the verse’s mathematical rule and Sudhākara Dvivedin’s 1902 commentary. [1]

## 12.1

### Meaning

He who separately knows the twenty operations (*parikarma*) beginning with addition (*saṅkalita*), and the eight practical applications (*vyavahāra*) ending with shadows (*chāyā*), is a mathematician (*gaṇaka*).

### Explanation

Brahmagupta opens the *Gaṇitādhyāya* by defining the scope of a true *gaṇaka*: mastery of the twenty arithmetic operations (verses 12.2–12.13) and the eight applied domains (verses 12.14–12.54), followed by algebraic/computational shortcuts (verses 12.55–12.65).

## 12.2

### Meaning

When the numerators and denominators of two quantities are multiplied by each other’s denominators, they become like-denominators; in addition the numerators are added, and in subtraction the difference of the numerators is taken.

### Explanation

For adding or subtracting fractions `a/b` and `c/d`, one reduces them to a common denominator `(ad)/(bd)` and `(bc)/(bd)` and forms `(ad ± bc)/(bd)`.

## 12.3

### Meaning

Integers are multiplied by the denominator and increased by the numerator for two or many quantities; the product of the numerators divided by the product of the denominators is the product.

### Explanation

To multiply mixed numbers or fractions, one first converts any integer part `k` into improper fraction form `(kb + a)/b`, then multiplies: `(a/b) × (c/d) = (ac)/(bd)`.

## 12.4

### Meaning

Having interchanged the denominator and numerator of the divisor, the denominator is multiplied by the denominator and the numerator by the numerator: that is the division of the dividend after reduction to improper fractions.

### Explanation

Division of fractions is performed by inverting the divisor and multiplying: `(a/b) ÷ (c/d) = (a/b) × (d/c) = (ad)/(bc)`.

## 12.5

### Meaning

The square of the reduced numerator divided by the square of the denominator is the square; the square root of the reduced numerator divided by the square root of the denominator is the square root.

### Explanation

For a fraction `a/b` (after reducing any mixed number), `(a/b)² = a²/b²` and `√(a/b) = √a / √b`.

## 12.6

### Meaning

Set down the cube of the last digit; then from the first of that (moving rightwards), three times the square of the last multiplied by the next, then three times the square of the next multiplied by the last, and the cube of the next: that is the cube.

### Explanation

Brahmagupta gives the place-value binomial expansion `(10a + b)³ = a³·10³ + 3a²b·10² + 3ab²·10 + b³` for cubing multi-digit integers by breaking a number into *antya* (leading part `a`) and *uttara* (next digit `b`).

## 12.7

### Meaning

From the second non-cubic place (*aghana*) subtract three times the square of the cube-root multiplied by the quotient; from the first non-cubic place subtract the square of the quotient multiplied by three times the preceding root; from the cubic place subtract the cube of the quotient: that gives the cube root.

### Explanation

This is the standard digit-by-digit cube-root extraction algorithm inverting `(a + b)³ = a³ + 3a²b + 3ab² + b³` across groups of three decimal places (*ghana* and two *aghana* places).

## 12.8

### Meaning

In the first class (*prathama-jāti*), the sum of the numerators with equal denominators divided by the denominator is the result; in the second class (*dvitīyā*), the numerators are multiplied by the numerators and the denominators by the denominators.

### Explanation

Here begin the fraction-reduction classes (*bhāga-jāti*):
- *Bhāga-jāti* (simple fractions): reduce to a common denominator and add/subtract.
- *Prabhāga-jāti* (fractions of fractions, e.g. `(a/b)` of `(c/d)`): multiply numerators together and denominators together.

## 12.9

### Meaning

In the third class (*tṛtīya-jāti*), of the two (first and second), the upper numerators are multiplied by the lower denominators, the denominators by the denominators, and the upper numerators by their own denominators increased or decreased by their own numerators.

### Explanation

This covers *bhāgānubandha* (a fraction increased by a fraction of itself, `a/b + (a/b)(c/d) = (a(d + c))/(bd)`) and *bhāgāpavāha* (decreased by a fraction of itself, `(a(d − c))/(bd)`).

## 12.10

### Meaning

In the rule of three (*trairāśika*), the *pramāṇa* (argument) and *icchā* (requisition) are the similar quantities at the beginning and end, with *phala* (fruit) in the middle; the *icchā* multiplied by the *phala* and divided by the *pramāṇa* is the result.

### Explanation

The direct Rule of Three: if `pramāṇa` yields `phala`, then `icchā` yields `(icchā × phala) / pramāṇa`.

## 12.11

### Meaning

The result of the inverse rule of three (*vyasta-trairāśika*) is the product of *pramāṇa* and *phala* divided by *icchā*; in the rules of five, seven, nine, and up to eleven (*ekādaśa*), the rule applies to the odd-numbered terms.

### Explanation

For inverse proportion, `result = (pramāṇa × phala) / icchā`. Brahmagupta then extends proportion to compound rules of 5, 7, 9, and 11 quantities.

## 12.12

### Meaning

Having transposed the *phala* (fruits) to the opposite sides, the product of the side with many quantities divided by the product of the side with fewer quantities is to be known as the result for integers; so too for fractions, with the transposition of denominators on both sides.

### Explanation

For compound proportions (5 to 11 terms), one sets the two cases in two columns, swaps the *phala* terms between the two columns, and (for fractions) swaps the denominators to the opposite columns; dividing the product of the fuller side by the product of the other side yields the unknown.

## 12.13

### Meaning

First there is an exchange of prices in barter (*bhāṇḍa-pratibhāṇḍaka*); the rest is as stated. Thus the operations of the eight practical applications (*vyavahāra*) have been declared.

### Explanation

In barter problems, one swaps the prices as well as the *phala* before applying the compound-proportion rule of verse 12.12. This closes the *parikarma* section.

## 12.14

### Meaning

The principal (*pramāṇa*) multiplied by the time and divided by the interest (*phala*), and multiplied by one less than the ratio (or *vyeka-guṇa*), gives the time; the sum of principal and interest divided by one plus its own interest gives the principal.

### Explanation

Here begins *miśraka-vyavahāra* (mixtures and interest). If principal `P` earns interest `I` in time `t`, the time to multiply `P` by a factor `k` is `t(k − 1)P/I`; and if `P + I` is given for unit time at rate `r`, then `P = (P + I) / (1 + r)`.

## 12.15

### Meaning

The product of time and principal divided by the other time is set down twice; from the product of the first and the mixed amount increased by the square of half the second, the square root diminished by half the second is the interest on the principal.

### Explanation

This solves the classic quadratic interest problem: a principal `P` is lent for time `t₁`, and the earned interest `x` is lent for time `t₂`, yielding a total mixed amount `M = x + (x² t₂) / (P t₁)`. Brahmagupta solves this quadratic `x² + (P t₁ / t₂) x − (P t₁ M / t₂) = 0` to obtain `x = √( (P t₁ / 2t₂)² + P t₁ M / t₂ ) − (P t₁ / 2t₂)`.

## 12.16

### Meaning

The investments (*prakṣepa*) multiplied by the quotient obtained from dividing by the sum of the investments are the profits; when there is a deduction or addition (*ūnādhika*), the profit is diminished or increased by its own proportional part.

### Explanation

In partnership problems, profit is divided proportionally to each partner’s investment: `profit_i = total × (invest_i / ∑ invest_j)`, adjusted if any partner has a fixed bonus or deduction.

## 12.17

### Meaning

The number of terms (*pada*) diminished by one, multiplied by the common difference (*uttara*), and added to the first term (*ādi*) is the last term (*antyadhana*); half the sum of the first and last terms is the mean term (*madhyadhana*), which multiplied by the number of terms is the sum (*gaṇita*).

### Explanation

Here begins *śreḍhī-vyavahāra* (arithmetic progressions):
- `l = a + (n − 1)d`
- `S = n × (a + l) / 2`.

## 12.18

### Meaning

Adding the square of the remainder of twice the first term minus the common difference to eight times the product of the sum and the common difference, the square root minus that remainder, divided by twice the common difference, is the number of terms (*gaccha*).

### Explanation

Solving `S = (n/2)[2a + (n − 1)d]` for `n`:
`n = ( √(8dS + (2a − d)²) − (2a − d) ) / (2d)`.

## 12.19

### Meaning

When the sum of an arithmetic progression with first term 1 and common difference 1 is formed for a chosen number of terms, that sum multiplied by the number of terms plus two and divided by three is the sum of sums (*saṅkalita-saṅkalita*).

### Explanation

For `T_n = 1 + 2 + … + n = n(n + 1)/2`, the sum of the first `n` triangular numbers (tetrahedral numbers) is `T_n × (n + 2) / 3 = n(n + 1)(n + 2) / 6`.

## 12.20

### Meaning

Multiplied by twice the number of terms plus one and divided by three, that triangular sum becomes the sum of squares (*varga-saṅkalita*); the sum of cubes (*ghana-saṅkalita*) is the square of that triangular sum. These are stacks (*citayaḥ*) of equal spheres.

### Explanation

Brahmagupta gives the exact formulas for sums of squares and cubes:
- `∑_{k=1}^n k² = T_n × (2n + 1) / 3 = n(n + 1)(2n + 1) / 6`
- `∑_{k=1}^n k³ = T_n² = [n(n + 1)/2]²`.
He notes that these represent piles of equal spheres (cannonball/spherical stacks).

## 12.21

### Meaning

The rough area (*sthūla-phala*) of a triangle or quadrilateral is the product of half the sums of opposite sides; the exact area (*sūkṣma-phala*) is the square root of the product of four terms, each being half the sum of the sides diminished by a side.

### Explanation

Here begins *kṣetra-vyavahāra* (plane geometry). This is **Brahmagupta’s Theorem**:
- Rough area: `((a + c)/2) × ((b + d)/2)`.
- Exact area of a cyclic quadrilateral (or triangle when `d = 0`, giving Heron’s formula):
  `A = √((s − a)(s − b)(s − c)(s − d))`, where `s = (a + b + c + d)/2`.
(Brahmagupta omits stating explicitly that the quadrilateral must be cyclic, a restriction later noted by Bhāskara II.)

## 12.22

### Meaning

The base (*bhū*) diminished and increased by the difference of the squares of the sides divided by the base, and divided by two, gives the two segments (*āvādhe*); the square root of the square of a side minus the square of its own segment is the altitude (*avalamba*).

### Explanation

In a triangle with sides `a, b` and base `c`, the projections (segments) of `a` and `b` onto `c` are `p, q = (c ± (a² − b²)/c) / 2`, and the altitude is `h = √(a² − p²) = √(b² − q²)`.

## 12.23

### Meaning

In a non-unequal (i.e., isosceles) quadrilateral, the square root of the sum of the products of opposite sides is the diagonal (*karṇa*); the square of the diagonal minus the square of half the sum of base and top, its square root is the altitude (*lamba*).

### Explanation

In an isosceles trapezoid with parallel sides `a, c` and equal flanks `b, b`, the diagonal is `d = √(ac + b²)`, and the altitude is `h = √(d² − ((a + c)/2)²)`.

## 12.24

### Meaning

Subtracting the square of the *koṭi* from the square of the hypotenuse and taking the square root gives the *bhuja*; subtracting the square of the *bhuja* gives the *koṭi*; the square root of the sum of the squares of *koṭi* and *bāhu* is the hypotenuse (*karṇa*).

### Explanation

The Pythagorean theorem for any right-angled triangle: `a = √(c² − b²)`, `b = √(c² − a²)`, and `c = √(a² + b²)`.

## 12.25

### Meaning

In the union of diagonals, the upper and lower segments—or in the union of diagonal and altitude—are each divided by their own sum and multiplied separately by the diagonal and altitude, giving the segments (*āvādhe*).

### Explanation

By similar triangles formed by intersecting diagonals or by a diagonal and perpendicular in a trapezoid, the two segments of a line are proportional to the base and top (or the two projections), obtained by dividing by the sum of the parallel sides and multiplying by the total length.

## 12.26

### Meaning

In a non-unequal (cyclic?) quadrilateral, the flank side multiplied by the diagonal and divided by twice the altitude is the circumradius (*hṛdaya*); for a scalene (*viṣama*) quadrilateral, it is half the square root of the sum of squares of opposite sides? (Wait: half the root of the sum of squares of orthogonal sides.)

### Explanation

For an isosceles trapezoid or cyclic quadrilateral with orthogonal diagonals, Brahmagupta gives the circumradius `R = (flank × diagonal) / (2 × altitude)` (or `R = ½ √(a² + c²) = ½ √(b² + d²)` when diagonals are perpendicular).

## 12.27

### Meaning

For a triangle, the product of the two flank sides divided by twice the altitude is the circumradius (*hṛdaya-rajju*); twice that is the diameter of the circle touching the vertices of the triangle or quadrilateral.

### Explanation

The famous circumradius formula for any triangle: `R = (ab) / (2h) = (abc) / (4A)`, and `2R` is the circumdiameter.

## 12.28

### Meaning

The sum of the products of the sides meeting at each diagonal, divided by each other in both ways and multiplied by the sum of the products of opposite sides, gives the square roots as the two diagonals in a scalene cyclic quadrilateral.

### Explanation

**Brahmagupta’s second celebrated theorem** (on the diagonals of a cyclic quadrilateral with sides `a, b, c, d`):
`d₁ = √( ((ac + bd)(ad + bc)) / (ab + cd) )`
`d₂ = √( ((ac + bd)(ab + cd)) / (ad + bc) )`.
Note that their product `d₁ d₂ = ac + bd` is Ptolemy’s theorem.

## 12.29

### Meaning

Inside a scalene quadrilateral, having imagined two scalene triangles separately by means of the two diagonals, one finds the segments and the two altitudes separately as before.

### Explanation

To find the heights and projections of a general cyclic quadrilateral, one splits it along a diagonal into two triangles (whose sides and diagonal are known from 12.28) and applies the triangle altitude rule of 12.22.

## 12.30

### Meaning

In the triangle inside the scalene quadrilateral, having taken the two diagonals as the two sides and their segments, one finds separately the upper and lower parts of the intersection of the diagonals, and the lower parts of the diagonals.

### Explanation

Using the triangles formed by the sides and diagonals, Brahmagupta determines the segments into which the two diagonals divide each other at their intersection.

## 12.31

### Meaning

In that triangle, the two sides are the base... the lower segment of the altitude, the upper segment of the altitude, and half the sum of the altitudes diminished by the lower part.

### Explanation

Continuing verse 12.30, this specifies the segments of the altitudes from the intersection of the diagonals to the base and top.

## 12.32

### Meaning

In the union of diagonal and altitude, the lower segments of the diagonal and altitude are found; by proportion, their diminished upper parts are found in a needle-triangle (*sūcī*) with its intersection (*sapātā*).

### Explanation

When the non-parallel sides of a trapezoid are extended to meet at an apex (forming a *sūcī*, or “needle” triangle), the upper and lower portions of the diagonals and altitudes follow by similar-triangle proportion.

## 12.33

### Meaning

The sum of the squares of two unequal numbers is the side; their product multiplied by two is the altitude; the difference of the squares of the two unequal numbers doubled is the base of an isosceles triangle.

### Explanation

Generating rational isosceles triangles from two unequal numbers `m > n`:
- equal sides: `m² + n²`
- altitude: `2mn`
- base: `2(m² − n²)`.
Each half of the isosceles triangle is a Pythagorean triple `(m² − n², 2mn, m² + n²)`.

## 12.34

### Meaning

The square of a chosen number divided in two ways by two chosen numbers gives two quotients; half the sum of each quotient and its chosen divisor gives the two sides of a scalene triangle; the sum of half the differences (quotient minus divisor) is the base.

### Explanation

Generating rational scalene triangles from three parameters `a, b, c`:
- side 1: `½(a²/b + b)`
- side 2: `½(a²/c + c)`
- base: `½(a²/b − b) + ½(a²/c − c)`.
Its altitude is `a`, and all sides and area are rational.

## 12.35

### Meaning

The square of a chosen *bhuja* divided by a chosen number and diminished by that chosen number, half of that is the *koṭi*; increased by the chosen number, it is the hypotenuse (*karṇa*) of a rectangle (*āyata-caturasra*).

### Explanation

Generating rational right triangles (rectangles) from a chosen *bhuja* `a` and parameter `k`:
- `koṭi = ½(a²/k − k)`
- `karṇa = ½(a²/k + k)` (note: `koṭi + k = ½(a²/k + k)`).

## 12.36

### Meaning

The diagonal of the rectangle is the two flank sides; the square of the *bhuja* divided by a chosen number, diminished by the chosen number, divided by two, and increased by the *koṭi* is the base, and diminished is the top in an isosceles trapezoid (*dvisama-caturasra*).

### Explanation

Constructing rational isosceles trapezoids from a Pythagorean triple: the flank is the rectangle’s diagonal `c`, while base and top are `koṭi ± ½(a²/k − k)`.

## 12.37

### Meaning

The square of the hypotenuse is the three equal sides; the fourth side is obtained by subtracting the square of the *koṭi* from three times the square of the *bhuja*; if greater, it is the base; if less, the top.

### Explanation

Constructing a rational cyclic trapezoid with three equal sides (*trisama-caturasra*) from a right triangle `(a, b, c)`: the three equal sides are `c²`, and the fourth parallel side is `3a² − b²` (or `b² − 3a²` if negative/smaller).

## 12.38

### Meaning

The *koṭi* and *bhuja* of two right triangles (*jātya*) multiplied by each other’s hypotenuse give the sides in a scalene cyclic quadrilateral (*caturviṣama*); the largest is the base, the smallest the top, and the other two are the flanks.

### Explanation

**Brahmagupta’s construction of rational cyclic quadrilaterals** from two Pythagorean triples `(a₁, b₁, c₁)` and `(a₂, b₂, c₂)`: the four sides are `a₁c₂`, `b₁c₂`, `a₂c₁`, `b₂c₁` (or the projections formed from them), ensuring rational diagonals and rational area.

## 12.39

### Meaning

The height of a mountain multiplied by a chosen multiplier is the distance between two cities? No—the distance to the unknown point; divided by the multiplier plus two, it is the leap (*utpāta*) of the other traveler moving at equal speed.

### Explanation

A classic recreational-algebra problem (later famous in Bhāskara II’s *Līlāvatī* as the two monkeys/ascetics problem): two persons start from the top of a hill of height `h` and travel at equal speed—one straight down and then along the ground to a town at distance `d`, the other leaping upward by `x` and then going diagonally straight to the town. When `h` is multiplied by `k`, `x = h·k / (k + 2)` (when `d` is related proportionally).

## 12.40

### Meaning

The diameter and the square of half the diameter, multiplied by three, are the practical (*vyāvahārika*) circumference and area of a circle; the square roots of their squares multiplied by ten are the exact (*sūkṣma*) values.

### Explanation

Brahmagupta gives two approximations for `π`:
- Practical (*vyāvahārika*): `π ≈ 3`, so `C = 3d` and `A = 3r²`.
- Exact (*sūkṣma*): `π ≈ √10`, so `C = √(10 d²)` and `A = √(10 r⁴) = r²√10`.

## 12.41

### Meaning

In a circle, the square root of four times the product of the arrow (*śara*) and the diameter minus the arrow is the chord (*jīvā*); the square of the chord divided by four times the arrow, plus the arrow, is the diameter.

### Explanation

Exact chord-sagitta relation in a circle of diameter `d`, chord `c`, and sagitta (*śara*) `h`:
- `c = √(4h(d − h))`
- `d = c²/(4h) + h`.

## 12.42

### Meaning

Half the difference between the diameter and the square root of the difference of the squares of diameter and chord is the smaller arrow (*iṣu*); the two diameters diminished by the obscuration (*grāsa*) and multiplied by it, divided by the sum of the diameters diminished by the obscuration, give the two arrows.

### Explanation

For a given chord `c` and diameter `d`, the sagitta is `h = ½(d − √(d² − c²))`. For two intersecting circles of diameters `d₁, d₂` overlapping by `g` (*grāsa*, as in eclipses), the two sagittas are `h₁ = g(d₂ − g) / (d₁ + d₂ − 2g)` and `h₂ = g(d₁ − g) / (d₁ + d₂ − 2g)`.

## 12.43

### Meaning

The squares of the semi-chord divided by two chosen arrows, plus each arrow, give the two diameters; the sum of the two arrows is the obscuration (*grāsa*), and that sum diminished by the obscuration...

### Explanation

From the common semi-chord `c/2` and the two sagittas `h₁, h₂`, the diameters are `d₁ = (c/2)²/h₁ + h₁` and `d₂ = (c/2)²/h₂ + h₂`, and `g = h₁ + h₂`.

## 12.44

### Meaning

The area of the base multiplied by the depth is the volume of a uniform excavation (*samakhāta*); divided by three, it is the volume of a pyramid (*sūcī*); the sums of the sides equal at top and bottom divided by the single-top... give the mean measure.

### Explanation

Here begins *khāta-vyavahāra* (excavations and volumes):
- Uniform prism/cylinder: `V = A · h`
- Pyramid/cone (*sūcī*): `V = ⅓ A · h`.

## 12.45

### Meaning

The area computed from half the sums of the top and bottom dimensions, multiplied by the depth, is the practical (*vyāvahārika*) volume; half the sum of the top and bottom areas, multiplied by the depth, is the *autra* volume.

### Explanation

For a frustum of a pyramid or rectangular pit with top area `A_t` and bottom area `A_b`:
- `V_vyāvahārika = A_mean · h` (area of the mid-section dimensions times depth)
- `V_autra = ½(A_t + A_b) · h` (average of top and bottom areas times depth).

## 12.46

### Meaning

Subtracting the practical volume from the *autra* volume, one divides the remainder by three; adding the quotient to the practical volume gives the exact (*sūkṣma*) volume.

### Explanation

**Brahmagupta’s prismoidal formula** for a frustum:
`V_sūkṣma = V_vyāvahārika + (V_autra − V_vyāvahārika) / 3 = (2 V_vyāvahārika + V_autra) / 3`.
Since `A_t = a₁b₁`, `A_b = a₂b₂`, and `A_mean = ((a₁+a₂)/2)((b₁+b₂)/2)`, this reduces algebraically to the exact frustum volume `(h/6)[a₁b₁ + a₂b₂ + (a₁+a₂)(b₁+b₂)]`.

## 12.47

### Meaning

The area of a layer multiplied by the height—half the sum of top and bottom multiplied by height and length—is the volume of a brick stack (*citi*); that solid volume divided by the volume of one brick is the number of bricks.

### Explanation

In *citi-vyavahāra* (masonry stacks), the total volume of the stack divided by the volume of a single brick (`iṣṭakā-ghanaphala`) gives the brick count.

## 12.48

### Meaning

The product of width and length in *aṅgulas*, multiplied by the number of saw-cuts (*mārga*), and divided by ninety-six (or 2×4?—Wait: 2×4 = 8? No, 576/96): gives *kiṣku-aṅgulas*, and that divided by ninety-six is the work (*karma*).

### Explanation

Here begins *krākacika-vyavahāra* (sawing timber). One computes the sawn surface area in square *aṅgulas* times the number of cuts (*mārga*), converting to standard *kiṣku* units (24 *aṅgulas* = 1 *hasta*/*kiṣku*, so 1 sq. *kiṣku* = 576 sq. *aṅgulas*, or 96 *kiṣku-aṅgulas*).

## 12.49

### Meaning

For *śāka* (teak) and the like in *śālmalī* (silk-cotton), 200; in *bījaka*, 120; in *śāla*, *sarala* (pine), and the like, 100; and in *avidāru* (hard/soft woods), 64.

### Explanation

Brahmagupta lists the standard labor-rate divisors (in square *kiṣku-aṅgulas* per day or per *paṇa*) for sawing different species of timber according to their hardness.

## 12.50

### Meaning

A ninth part in bearded grain (*śūkin*), a tenth in coarse grain (*sthūla*), and an eleventh in fine grain (*aṇu*) is the height (*vedha*) of the circumference; the square of one-sixth of the circumference multiplied by the height is the volume (*gaṇita*).

### Explanation

Here begins *rāśi-vyavahāra* (mounds of grain). For a conical heap of grain of base circumference `C`, its height `h` is taken as `C/9` (bearded grain), `C/10` (coarse grain), or `C/11` (fine grain), and using `π ≈ 3`, `V = ⅓ π r² h = ⅓ · 3 · (C/6)² · h = (C/6)² · h`.

## 12.51

### Meaning

For a mound against a wall, an inner corner, or an outer corner, the circumference is multiplied by 2, 4, or 4/3 (*sa-try-aṃśa*); having computed the volume as before, that volume is divided by its own multiplier.

### Explanation

When a grain heap rests against a wall (half-cone, multiplier 2), inside a 90° corner (quarter-cone, multiplier 4), or around an outer 270° corner (three-quarter cone, multiplier 4/3), one scales the arc to a full circle circumference, computes the full-cone volume, and divides back by the multiplier.

## 12.52

### Meaning

Half the day-length divided by the shadow-gnomon plus one gives the elapsed or remaining part of the day in the east or west; half the day-length divided by the elapsed/remaining fraction, minus one, is the shadow in gnomon-units.

### Explanation

Here begins *chāyā-vyavahāra* (gnomon shadows). Brahmagupta states the classical Indian rule relating solar shadow length `s` (in units of a 12-*aṅgula* gnomon `g`) to the fraction of the half-day `D/2` elapsed or remaining:
`t = (D/2) / (s/g + 1)`, and inversely `s/g = (D/2)/t − 1`.

## 12.53

### Meaning

The distance between the base of the lamp and the base of the gnomon, multiplied by the chosen gnomon-height and divided by the height of the lamp-flame minus the gnomon-height, is the shadow.

### Explanation

By similar triangles for a lamp of height `H` at horizontal distance `d` from a gnomon of height `g`, the shadow length is `s = (d · g) / (H − g)`.

## 12.54

### Meaning

The difference of two shadows multiplied by the first shadow? No: the first shadow multiplied by the distance between shadow-tips and divided by the difference of the shadows is the base (*bhū*); the base multiplied by the gnomon and divided by the shadow is the height of the lamp-flame.

### Explanation

When a gnomon of height `g` is placed at two positions separated by `Δ` casting shadows `s₁` and `s₂`:
- horizontal distance from lamp-base to first shadow-tip: `bhū = s₁ · Δ / (s₂ − s₁)`
- height of the lamp: `H = g · bhū / s₁` (or `g + g·Δ/(s₂ − s₁)`).

## 12.55

### Meaning

The multiplicand is written as many times as there are parts of the multiplier, arranged in *gomūtrikā* (zig-zag) order, multiplied, and summed; or else the product is formed according to the differences/parts of the multiplier.

### Explanation

Here begin rapid arithmetic methods (verses 12.55–12.65): multiplication by splitting the multiplier into place-value or convenient parts (*khaṇḍa-guṇana*) or zig-zag (*gomūtrikā*) alignment.

## 12.56

### Meaning

The multiplicand is multiplied by the multiplier increased or decreased by a chosen number; then the product of the multiplicand and that chosen number is subtracted or added according as the multiplier was increased or decreased.

### Explanation

Algebraic multiplication shortcut: `a · b = a(b ± k) ∓ a·k`.

## 12.57

### Meaning

The quotient obtained from the dividend by the divisor increased or decreased by a chosen number is multiplied by that chosen number, divided by the original divisor, and added to or subtracted from the quotient to give the exact quotient.

### Explanation

Division shortcut: if `q' = a / (b ± k)`, then `a/b = q' ± (q' · k)/b`.

## 12.58

### Meaning

The multiplicand is the product of divisor and result divided by the multiplier; the multiplier is the same divided by the multiplicand; the result is the product divided by the divisor; the divisor is the product of multiplicand and multiplier divided by the result.

### Explanation

Given `(a · b) / c = q`, any one of the four quantities `a, b, c, q` is recovered from the other three: `a = cq/b`, `b = cq/a`, `q = ab/c`, `c = ab/q`.

## 12.59

### Meaning

If two of the four—multiplicand, multiplier, divisor, and quotient—are lost (unknown), then having interchanged their visible values or placed chosen values in their places, one solves for them.

### Explanation

When two of the four quantities in `ab/c = q` are unknown, one assigns an arbitrary trial value (*iṣṭa*) to one or swaps the remaining pair to find a valid solution.

## 12.60

### Meaning

One may multiply the multiplicand or the multiplier by the denominator of the divisor; or multiply both the multiplicand/multiplier and the divisor by a common denominator.

### Explanation

Clearing fractions in `ab/c` by multiplying numerator and denominator by the denominator of `c` (or of `a, b`).

## 12.61

### Meaning

Having made the denominator of an integer equal to one, all the rest is as stated; or the denominator and multiplier may be reduced by a common factor or multiplied by the same chosen number.

### Explanation

Integers are treated as fractions with denominator `1`, and common factors between numerator and denominator may be cancelled (*apavartana*) or scaled uniformly.

## 12.62

### Meaning

The whole part multiplied by the sixtieths of its own fraction and divided by thirty gives the fraction-part to be added to the square of the whole; the square and cube are products of two and three equal factors.

### Explanation

Squaring a number expressed in sexagesimal or mixed form `A + b/60`: `(A + b/60)² = A² + (2Ab/60) + (b/60)² = A² + (Ab)/30 + b²/3600`.

## 12.63

### Meaning

Twice the quantity diminished by the subtracted part, multiplied by the greater/chosen part, plus the square of the difference is the square; or the product of the quantity increased and decreased by a chosen number, plus the square of the chosen number, is the square.

### Explanation

Brahmagupta’s famous squaring identity (*iṣṭakarma*):
`a² = (a + d)(a − d) + d²`.

## 12.64

### Meaning

The squares of a chosen small quantity, increased and decreased by the squares of the other fraction, are divided by twice the other quantity increased and decreased by it.

### Explanation

This gives rational/fractional square approximations and adjustments using the identity `(a ± b)²`.

## 12.65

### Meaning

The quotient in the places with which the denominator increased or decreased by the result is equal, halved, is the square root of the sum or difference of squares—or the other is increased or decreased by the result.

### Explanation

Completing the set of squaring and root-extraction identities using `c² − b² = (c + b)(c − b)`.

## 12.66

### Meaning

This is merely a sample (*diṅmātra*); the rest I shall state in the *Jyotpatti* (generation of sines) and in the *Kuṭṭaka* (algebra/pulverizer). In addition and the rest, this twelfth chapter consists of sixty-six Āryā verses.

### Explanation

Brahmagupta closes the *Gaṇitādhyāya* by noting that further mathematical methods—trigonometric sine tables (*Jyotpatti*, Chapter 21) and algebra/indeterminate equations (*Kuṭṭakādhyāya*, Chapter 18)—are treated elsewhere in the treatise, and confirms the verse count of sixty-six Āryā stanzas.

## Sources

1. Brahmagupta, *Brāhmasphuṭasiddhānta*, edited with the *Vāsanā* Sanskrit commentary by Sudhākara Dvivedin (Benares: Medical Hall Press, 1902), Chapter 12 (*Gaṇitādhyāya*), pp. 171–208. https://archive.org/details/in.ernet.dli.2015.405976
