---
title: "Brahmasphutasiddhanta — Chapter 12"
excerpt: >-
  An English translation and mathematical explanation of all sixty-six verses of
  Chapter 12 (Gaṇitādhyāya) of Brahmagupta's Brahmasphutasiddhanta, presenting
  arithmetic and fraction operations, proportions, interest and progressions,
  Brahmagupta's area and diagonal formulas for cyclic quadrilaterals, rational
  triangles and quadrilaterals, frustum volumes, and gnomon-shadow problems.
scriptureChapterFor: brahmasphutasiddhanta
chapter: 12
tags:
  - Scriptures
  - Brahmasphutasiddhanta
textSourceHash: "3592b6b788c2eec7251b00b98c9c450d1664c1065b3e126d4a4da258a9f2959c"
---

Chapter 12 (*Gaṇitādhyāya*, "Chapter on Arithmetic and Mensuration") is one of the most celebrated chapters in the history of mathematics. Leaving astronomy temporarily aside, Brahmagupta surveys the twenty fundamental arithmetic operations (*parikarma*) and eight practical procedures (*vyavahāra*): fractions and nested fraction reductions, rules of three and compound proportions, barter, interest (including quadratic equations for principal and rate), arithmetic progressions and sums of squares and cubes.

In the geometry section (*kṣetra-vyavahāra*, Verses `12.21`–`12.43`), Brahmagupta states his famous exact formula for the area of a cyclic quadrilateral—√((*s* − *a*)(*s* − *b*)(*s* − *c*)(*s* − *d*))—alongside his formulas for the two diagonals of a cyclic quadrilateral, circumradius, intersecting-chord sagitta relations, and general algebraic constructions for rational right triangles, scalene triangles, and rational cyclic quadrilaterals. He concludes with exact volumes of pyramids and frustums, timber-sawing and grain-heap calculations, lamp-shadow problems, and rapid arithmetic shortcuts. Each **Meaning** translates the Sanskrit directly, and each **Explanation** expresses the rules in modern mathematical notation. [1]

## 12.1

### Meaning

He who distinctly knows the twenty arithmetic operations (*parikarma*) beginning with addition (*saṅkalita*) and the eight practical procedures (*vyavahāra*) ending with shadows (*chāyā*) is a true mathematician (*gaṇaka*).

### Explanation

Establishes the classical curriculum of Indian *pāṭīgaṇita* (algorithmic arithmetic and mensuration): 20 operations (addition, subtraction, multiplication, division, square, square root, cube, cube root, 5 fraction reductions, etc.) and 8 *vyavahāras* (mixture, progressions, plane figures, excavations, stacks, sawing, heaps, and shadows).

## 12.2

### Meaning

Multiplying the denominators and numerators of two fractions by each other's denominators reduces them to a common denominator (*samaccheda*). In addition, the numerators are added; in subtraction, the difference of the numerators is taken.

### Explanation

States the standard common-denominator rule: *a/b* ± *c/d* = (*ad* ± *bc*) / (*bd*).

## 12.3

### Meaning

For two or many fractions, integers (*rūpas*) are multiplied by their denominators and added to their numerators (to make improper fractions); the product (*pratyutpanna*) is the product of the numerators divided by the product of the denominators.

### Explanation

Converts mixed numbers *n + a/b* into (*nb + a*)/*b* and defines fraction multiplication: (*a/b*) × (*c/d*) = (*ac*) / (*bd*).

## 12.4

### Meaning

Interchanging the denominator and numerator of the divisor (*bhāgahāra*), the divisor's new denominator (original numerator) multiplies the denominator, and its numerator (original denominator) multiplies the numerator of the dividend, after both have been reduced to improper fractions.

### Explanation

States the invert-and-multiply rule for dividing fractions: (*a/b*) ÷ (*c/d*) = (*a/b*) × (*d/c*) = (*ad*) / (*bc*).

## 12.5

### Meaning

For a reduced improper fraction, the square of the numerator divided by the square of the denominator is the square; and the square root of the numerator divided by the square root of the denominator is the square root.

### Explanation

Gives (*a/b*)² = *a*²/*b*² and √(*a/b*) = √*a* / √*b*.

## 12.6

### Meaning

Set down the cube of the last (leftmost) digit, then three times the square of the last multiplied by the preceding (next) digit, then three times the square of the preceding multiplied by the last, and finally the cube of the preceding: their place-shifted sum is the cube.

### Explanation

Uses the binomial identity (*a + b*)³ = *a*³ + 3*a*²*b* + 3*ab*² + *b*³ (applied place-value by place-value) to compute cubes of multi-digit numbers.

## 12.7

### Meaning

Divide the second (place-group) by three times the square of the cube root found so far; subtract the square of the quotient multiplied by three times the previous root from the next (first) place, and the cube of the quotient from the next place: this gives the cube root.

### Explanation

Describes the digit-by-digit place-value cube-root extraction algorithm inverting (*a + b*)³ = *a*³ + 3*a*²*b* + 3*ab*² + *b*³ in base-1000 groups.

## 12.8

### Meaning

In the first class (*prathama-jāti*, fraction addition/subtraction), the sum of numerators with a common denominator divided by that denominator is the result; in the second class (*dvitīya-jāti*, fractions of fractions), numerators are multiplied by numerators and denominators by denominators.

### Explanation

Distinguishes *bhāgajāti* (simple fraction addition/subtraction) from *prabhāgajāti* (compound fractions such as *a/b* of *c/d* = *ac/bd*).

## 12.9

### Meaning

In the third class (*bhāgānubandha* and *bhāgāpavāha*, fractions added to or subtracted from themselves), the upper numerators are multiplied by the lower denominators, the denominators are multiplied by denominators, and the upper numerators are increased or decreased by their own fractional parts.

### Explanation

Evaluates nested fractional increases/decreases of the form *a/b* ± (*c/d*)(*a/b*) = (*a*(*d* ± *c*)) / (*bd*), or *n* ± *a/b* = (*nb* ± *a*)/*b*.

## 12.10

### Meaning

In the Rule of Three (*trairāśika*), the *pramāṇa* (argument) and *icchā* (requisition) at the beginning and end are quantities of the same kind, with *phala* (fruit) in the middle; multiplying *icchā* by *phala* and dividing by *pramāṇa* gives the desired result.

### Explanation

If *P* units yield *F*, then *I* units yield (*I* × *F*) / *P*.

## 12.11

### Meaning

In the Inverse Rule of Three (*vyasta-trairāśika*), the product of *pramāṇa* and *phala* divided by *icchā* is the result; and for the odd-numbered Rules of Five, Seven, Nine, up to Eleven, the rule follows likewise.

### Explanation

For inverse proportion (e.g., more workers take fewer days), the result is (*P* × *F*) / *I*. Multi-variable proportions (Rule of 5, 7, 9, 11) pair quantities on two sides.

## 12.12

### Meaning

In compound proportions, transpose the *phala*s to the opposite sides; the product of the side with more quantities divided by the product of the side with fewer quantities gives the answer—for integers and fractions alike, transposing denominators to the opposite sides as well.

### Explanation

States the general tabular Rule of Five/Seven/Nine/Eleven: arrange the two sets of conditions in two columns, swap the *phala*s (results) and fraction denominators across the two columns, and divide the larger-count column product by the smaller-count column product.

## 12.13

### Meaning

In barter (*bhāṇḍa-pratibhāṇḍaka*, exchange of commodities), interchange the prices at the start; everything else is as taught above. Thus have been stated the arithmetic operations for the eight practical procedures.

### Explanation

In commodity exchange, if commodity A costs *p₁* per unit and B costs *p₂* per unit, swapping the prices turns the exchange into a direct compound proportion.

## 12.14

### Meaning

Multiply principal (*pramāṇa*) by time and divide by interest (*phala*), then multiply by (interest-factor − 1) to find time; and dividing the sum of principal and interest (*mūlaphalaikya*) by 1 plus its unit-interest gives the principal (*mūla*).

### Explanation

Solves basic simple-interest (*miśraka*) problems: given total amount *A* = *P*(1 + *rt*), principal *P* = *A* / (1 + *rt*).

## 12.15

### Meaning

Multiply time by principal and divide by the second time; set this down in two places; multiply the first by the mixed amount (*ādyamiśra*), add the square of half the second, take the square root, and subtract half the second: this gives the interest on the principal!

### Explanation

This is Brahmagupta's famous **quadratic equation for interest**! Suppose principal *P* is lent for time *t₁* at unknown interest *x*, and then the interest *x* is lent for time *t₂* yielding *A* = *x* + (*x*² *t₂*) / (*P* *t₁*), or *x*² + (*P t₁ / t₂*) *x* = (*P t₁ / t₂*) *A*. Letting *k* = (*P t₁*) / *t₂*, Brahmagupta solves *x*² + *kx* = *kA* via the quadratic formula:
*x* = √(*kA* + (*k*/2)²) − *k*/2.

## 12.16

### Meaning

In partnership/proportional distribution, multiply each contribution (*prakṣepaka*) by the total gain divided by the sum of contributions to obtain each share (*lābha*); for unequal increase/decrease rates, adjust the contributions by adding or subtracting the variations.

### Explanation

Computes proportional shares in investments and mixtures.

## 12.17

### Meaning

For an arithmetic progression (*śreḍhī*), the number of terms minus 1, multiplied by the common difference (*uttara*) and added to the first term (*ādi*), gives the last term (*antyadhana*). Half the sum of the first and last terms is the average term (*madhyadhana*), which multiplied by the number of terms gives the sum (*gaṇita*).

### Explanation

States the exact formulas for an arithmetic progression with first term *a*, common difference *d*, and *n* terms:
- Last term *l* = *a* + (*n* − 1)*d*
- Sum *S* = *n* × (*a* + *l*) / 2 = *n*[2*a* + (*n* − 1)*d*] / 2.

## 12.18

### Meaning

Square the difference between twice the first term and the common difference (*2a − d*), add 8 times the product of the sum and the common difference (*8dS*), take the square root, subtract (*2a − d*), and divide by twice the common difference (*2d*): this gives the number of terms (*gaccha* = *n*).

### Explanation

Solves the quadratic *dn*² + (2*a* − *d*)*n* − 2*S* = 0 for the number of terms *n*:
*n* = [√((2*a* − *d*)² + 8*dS*) − (2*a* − *d*)] / (2*d*).

## 12.19

### Meaning

The sum of the series 1, 2, 3, ..., *n* (*saṅkalita*) multiplied by (*n* + 2) and divided by 3 gives the sum of the sums (*saṅkalita-saṅkalita*, tetrahedral numbers).

### Explanation

Since *S(n)* = *n*(*n* + 1)/2, the sum of triangular numbers Σ *k*(*k*+1)/2 for *k* = 1..*n* is *n*(*n* + 1)(*n* + 2) / 6 = *S(n)* × (*n* + 2) / 3.

## 12.20

### Meaning

Multiplying the sum *S(n)* by (2*n* + 1) and dividing by 3 gives the sum of squares (*varga-saṅkalita*); the square of *S(n)* is the sum of cubes (*ghana-saṅkalita*); and these give the counts of stacked uniform spheres (*citayaḥ*).

### Explanation

Gives the exact power-sum formulas:
- Σ *k*² = *n*(*n* + 1)(2*n* + 1) / 6 = *S(n)* × (2*n* + 1) / 3
- Σ *k*³ = [*n*(*n* + 1)/2]² = *S(n)*².
Brahmagupta notes their application to counting cannonball/sphere pyramids (*samagolakaiścitayaḥ*).

## 12.21

### Meaning

The rough area (*sthūlaphala*) of a triangle or quadrilateral is the product of half the sums of opposite sides (taking the fourth side of a triangle as zero). The exact area (*sūkṣmaphala*) is the square root of the product of four terms: half the sum of the sides diminished by each side in turn.

### Explanation

This is **Brahmagupta's Theorem** for the area of a cyclic quadrilateral with sides *a, b, c, d* and semiperimeter *s* = (*a + b + c + d*)/2:
*Area* = √((*s* − *a*)(*s* − *b*)(*s* − *c*)(*s* − *d*)).
Setting *d* = 0 gives Heron's formula for a triangle: √(*s*(*s* − *a*)(*s* − *b*)(*s* − *c*)). (Note that Brahmagupta does not explicitly mention the cyclic condition here, assuming quadrilaterals under study are inscribed in a circle.)

## 12.22

### Meaning

Dividing the difference of the squares of the two flank sides by the base, subtracting from and adding to the base, and halving gives the two base segments (*āvādhā*); the square root of the flank-side square minus its own segment square is the altitude (*avalamba*).

### Explanation

In a triangle with base *b* and sides *a, c*, the altitude *h* divides *b* into segments *b₁, b₂* satisfying *b₁ + b₂ = b* and *b₁² − b₂² = a² − c²*, so:
*b₁, b₂* = ½ (*b* ± (*a*² − *c*²)/*b*), and *h* = √(*a*² − *b₁*²).

## 12.23

### Meaning

In a non-scalene (isosceles trapezoid / symmetric) quadrilateral, the square root of the sum of the product of the two flank sides and the product of the base and top (*ac + bd*) is the diagonal (*karṇa*); and the square root of the square of the diagonal minus the square of half the sum of base and top is the altitude (*lamba*).

### Explanation

In a cyclic isosceles trapezoid (flank sides *a = c*, parallel base *b* and top *d*), Ptolemy's theorem gives diagonal *p* = √(*a*² + *bd*), and the altitude is *h* = √(*p*² − ((*b + d*)/2)²).

## 12.24

### Meaning

In a right triangle, subtracting the square of the upright (*koṭi*) from the square of the hypotenuse (*karṇa*) and taking the square root gives the base (*bhuja*); subtracting the square of the base gives the upright; and the square root of the sum of the squares of upright and base is the hypotenuse.

### Explanation

States all three forms of the Pythagorean theorem: *a* = √(*c*² − *b*²), *b* = √(*c*² − *a*²), *c* = √(*a*² + *b*²).

## 12.25

### Meaning

In the union of diagonals or altitudes (two intersecting diagonals inside a trapezoid), each segment (*āvādhā*) divided by the sum of the two bases/altitudes and multiplied by the diagonal or altitude gives the lower and upper segments.

### Explanation

Uses similar triangles formed by two crossed diagonals (or crossed pole-lines) between two parallel bases/altitudes *h₁, h₂*: the intersection height is (*h₁h₂*) / (*h₁ + h₂*), and segments scale proportionally.

## 12.26

### Meaning

In a non-scalene triangle/quadrilateral, the product of the two flank sides divided by twice the altitude is the circumradius; and in a scalene quadrilateral with perpendicular diagonals (*viṣama*), half the square root of the sum of the squares of opposite sides is the circumradius (*hṛdaya*).

### Explanation

Gives two exact circumradius (*hṛdaya*) formulas:
1. For a triangle with sides *a, c* and altitude *h*: *R* = (*a × c*) / (2*h*).
2. For an orthodiagonal cyclic quadrilateral (whose diagonals meet at 90°): *R* = ½ √(*a*² + *c*²) = ½ √(*b*² + *d*²)!

## 12.27

### Meaning

For any triangle, the product of the two sides divided by twice the altitude is the circumradius (*hṛdayarajju*); doubled, that gives the diameter of the circle touching the vertices of the triangle or quadrilateral.

### Explanation

Since *Area* = ½ *b h*, *R* = (*ac*) / (2*h*) = (*abc*) / (4 *Area*), and circumdiameter *D* = 2*R* = (*ac*) / *h*.

## 12.28

### Meaning

For a scalene cyclic quadrilateral, multiply the sum of the products of sides adjacent to each diagonal by one another? Specifically: take the two sums of products of sides adjacent to the diagonals (*ab + cd* and *ad + bc*), divide each by the other, multiply each quotient by the sum of products of opposite sides (*ac + bd*), and take the square roots: these are the two diagonals (*karṇau*) of the scalene cyclic quadrilateral.

### Explanation

This is **Brahmagupta's Diagonals Formula** for a cyclic quadrilateral with consecutive sides *a, b, c, d*:
- *p* = √[ (*ac + bd*)(*ad + bc*) / (*ab + cd*) ]
- *q* = √[ (*ac + bd*)(*ab + cd*) / (*ad + bc*) ].
Notice their product *pq = ac + bd* is Ptolemy's theorem!

## 12.29

### Meaning

In a scalene quadrilateral, form two separate scalene triangles using the two diagonals, and find their segments (*āvādhās*) and altitudes (*lambakas*) separately as before.

### Explanation

Once the diagonals *p, q* are known from Verse 12.28, subdividing the quadrilateral into two triangles along a diagonal lets one compute all internal segments and altitudes via Verse 12.22.

## 12.30

### Meaning

Constructing the triangle between the diagonal-subtended sides inside the scalene quadrilateral, treat the two diagonals as sides to find the segments of the intersecting diagonals, giving the upper and lower segments at the diagonal intersection.

### Explanation

Finds the exact intersection segments of the two diagonals inside a cyclic quadrilateral.

## 12.31

### Meaning

In the sub-triangles formed by the diagonals of a quadrilateral, the lower segment of the altitude and the upper segment of the altitude are found from half the sum of the altitudes minus the lower part.

### Explanation

Relates the altitudes of the diagonal sub-triangles to the perpendicular height of the diagonal intersection.

## 12.32

### Meaning

At the intersection (*sampāta*) of the diagonals or in a *sūcī* (the extended triangle formed when opposite non-parallel sides meet), the lower segments of the diagonal and altitude give the upper *sūcī* extensions by proportion (*anupāta*).

### Explanation

Extends the non-parallel sides of a trapezoid or quadrilateral until they meet at the apex of the *sūcī* ("needle" figure), using similar triangles to find the extended side lengths and total height.

## 12.33

### Meaning

For two unequal numbers (*m, n*), the sum of their squares (*m² + n²*) is the side (hypotenuse), twice their product (*2mn*) is the altitude, and twice the difference of their squares (*2(m² − n²)*) is the base of a rational isosceles triangle (*dvisamatribhuja*).

### Explanation

Generates rational isosceles triangles by gluing two congruent Pythagorean right triangles (*m² + n², 2mn, m² − n²*) back-to-back along their height *2mn*, yielding equal sides *m² + n²*, height *2mn*, and base *2(m² − n²)*.

## 12.34

### Meaning

Divide the square of a chosen number (*iṣṭavarga*) separately by two chosen numbers (*u, v*); take half the sum of each quotient and its divisor as the two sides (*bhujau*), and the sum of half each quotient minus its divisor as the base (*bhūḥ*) of a rational scalene triangle (*viṣamatribhuja*).

### Explanation

Generates arbitrary rational scalene triangles with rational altitude *h = m*! Let *u, v* be two parameters; form two rational right triangles sharing height *m*:
- Side 1 = ½(*m²/u + u*), segment 1 = ½(*m²/u − u*)
- Side 2 = ½(*m²/v + v*), segment 2 = ½(*m²/v − v*)
- Base = segment 1 + segment 2 = ½(*m²/u − u*) + ½(*m²/v − v*).
Every triangle generated this way has rational sides, rational height *m*, and rational area!

## 12.35

### Meaning

Take the square of a chosen side (*bhuja*), divide by a chosen number (*iṣṭa*) and subtract that chosen number, then halve: this is the upright (*koṭi*); adding the chosen number to it gives the diagonal (*karṇa*) of a rational rectangle (*āyatacaturasra*).

### Explanation

Given a chosen side *a* and parameter *k*, sets *b* = ½(*a²/k − k*) and diagonal *d* = *b + k* = ½(*a²/k + k*), satisfying *a² + b² = d²*.

## 12.36

### Meaning

Take the rectangle's diagonal as the two equal flank sides; divide the square of a chosen side by a chosen number, subtract that number, halve, and add/subtract appropriately (*koṭyadhikā bhūr mūkhamūnā*) to form the base and top of a rational isosceles trapezoid (*dvisamacaturasra*).

### Explanation

Generates rational cyclic isosceles trapezoids with integer/rational sides, diagonals, and altitudes from Pythagorean parameters.

## 12.37

### Meaning

Take the square of the hypotenuse for each of three equal sides. For the fourth, subtract the square of the upright from three times the square of the base. If the fourth side is longer, make it the base. If shorter, make it the top.

### Explanation

Start, for example, with a right triangle of base 4, upright 3 and hypotenuse 5. Three sides of the new figure measure 25 each. The fourth measures 3 × 16 − 9 = 39 and becomes the longer base.

## 12.38

### Meaning

Take the upright and base of two rational right triangles (*jātya-dvaya*) multiplied by the other's hypotenuse: these give the four unequal sides of a scalene cyclic quadrilateral (*caturviṣama*), with the greater as base, the lesser as top, and the other two as the two flank sides.

### Explanation

This is **Brahmagupta's famous construction of rational cyclic quadrilaterals** (later rediscovered by Euler/Chasles)! Given two Pythagorean right triangles (*a₁, b₁, c₁*) and (*a₂, b₂, c₂*), form the four sides:
*a₁c₂, a₂c₁, b₁c₂, b₂c₁* (arranged appropriately so diagonals intersect perpendicularly!). Because the two right triangles combine to form four right-angled sub-triangles inside a circle, every side, both diagonals, the area, and the circumdiameter are all rational!

## 12.39

### Meaning

Multiply the height of the hill (*giri*) by a chosen multiplier (*k*) for the leap, and add to the city distance; dividing appropriately by the multiplier plus 2 gives the jump of the second person when both travel equal total distances (*samagatyoḥ*).

### Explanation

Solves the classic recreational algebra problem of two travelers starting from the same hilltop, one leaping upward *k* units and descending diagonally to a city at distance *d*, the other walking straight down and horizontally to the city, traversing equal total path lengths.

## 12.40

### Meaning

For a circle, the practical (*vyāvahārika*) circumference and area are 3 times the diameter (*3d*) and 3 times the square of the radius (*3r²*); the exact (*sūkṣma*) circumference and area are the square roots of 10 times the squares of the diameter and the square of the radius (i.e., √(10*d*²) and √(10*r*⁴)).

### Explanation

Brahmagupta gives two approximations for π: the rough working value π ≈ 3, and the "exact" value π ≈ √10 ≈ 3.16228 (note that in Chapter 2 his sine table with *R* = 3270 implicitly uses a far more accurate value of π ≈ 3.1416, as 21600 / (2π) ≈ 3437.75, or 3270/3438 scale).

## 12.41

### Meaning

In a circle, the chord (*jīvā*) is the square root of 4 times the sagitta (*śara*) multiplied by the diameter minus the sagitta; and the square of the chord divided by 4 times the sagitta, plus the sagitta, equals the diameter.

### Explanation

States the exact intersecting-chord theorem for a circle of diameter *d*, chord *c*, and sagitta (arrow) *h*:
- *c* = √(4*h*(*d − h*))
- *d* = *c*² / (4*h*) + *h*.

## 12.42

### Meaning

From the diameter subtract the square root of the difference between the squares of the diameter and the chord. Half the result is the smaller sagitta. For two overlapping circles, use the diameters diminished by the overlap to obtain the two sagittas by multiplication and division.

### Explanation

For diameter d and chord c the first height is (d − √(d² − c²))/2. For two circles let g be the total overlap along the line of centres. Their two heights add to g. Equating the lengths of the common chord gives h₁ = g(d₂ − g)/(d₁ + d₂ − 2g), with h₂ found by exchanging the diameters. The denominator is the sum of the two diminished diameters.

## 12.43

### Meaning

Dividing the square of half the chord by two chosen sagittas and adding each sagitta yields two circle diameters; the sum of the two sagittas is the overlap (*grāsa*), and the sum of the two diameters minus *grāsa* gives their combined span.

### Explanation

Inverts Verse 12.41–12.42 for two circles sharing a common chord *c*.

## 12.44

### Meaning

The base area multiplied by the depth (*vedha*) is the volume of a uniform excavation (*samakhāta*); divided by 3, it is the volume of a pyramid or cone (*sūcī*); and for a regular polygon or pyramid edge, the equal-side sums divided by the top-excess give the uniform slant line (*samarajju*).

### Explanation

Gives exact volumes: *V_prism* = *A × h*, and *V_pyramid/cone* = (*A × h*) / 3.

## 12.45

### Meaning

For a frustum (excavation with top area *A_top* and bottom area *A_base*), the product of the area formed from half the sums of top and bottom sides by the depth is the practical volume (*vyāvahārika*); and half the sum of the top area and bottom area multiplied by the depth is the rough/trapezoidal volume (*autra*).

### Explanation

Defines two approximate frustum volumes for a rectangular/square frustum with top sides *a₁, b₁* and bottom sides *a₂, b₂*:
- *V_vyāvahārika* = *h* × ((a₁ + a₂)/2) × ((b₁ + b₂)/2)
- *V_autra* = *h* × (a₁b₁ + a₂b₂)/2.

## 12.46

### Meaning

Subtract the practical volume (*vyāvahārika*) from the trapezoidal volume (*autra*), divide the remainder by 3, and add that quotient to the practical volume: this yields the exact volume (*sūkṣma phala*) of the frustum!

### Explanation

Check the algebra! *V_vyāvahārika* + (*V_autra* − *V_vyāvahārika*) / 3 = (2 *V_vyāvahārika* + *V_autra*) / 3 = (*h*/6) × [2*a₁b₁* + 2*a₂b₂* + *a₁b₂* + *a₂b₁*] = (*h*/3) × (*A_top* + *A_base* + √(*A_top* *A_base*)) for a square frustum! Brahmagupta's formula produces the **exact** volume of a pyramidal frustum!

## 12.47

### Meaning

The cross-sectional area of a wedge or ramp multiplied by its length (specifically half the sum of top and bottom heights/lengths times thickness) gives its solid volume (*ghanagaṇita*); dividing the solid volume of a wall or stack by the volume of one brick gives the number of bricks (*iṣṭakāgaṇita*).

### Explanation

Computes the number of bricks in a structure (*citi*) as *V_total* / *V_brick*.

## 12.48

### Meaning

In timber sawing (*krakaca-vyavahāra*), multiply the width and length (in *aṅgulas*) by the number of saw-cuts (*mārga*) and divide by 8 (*dviveda*? No, 2 × 4 = 8, or 576/96 *kiṣkvaṅgula* units): the result divided by 96 (*ṣaṇṇavati*) gives the unit of sawing labor (*karma*).

### Explanation

Verses 12.48–12.49 calculate wages and units of work for sawing wooden planks (*kiṣkvaṅgula* = 24 × 24 = 576 square *aṅgulas*, or 96 units).

## 12.49

### Meaning

For teak (*śāka*) and similar woods, or silk-cotton (*śālmalī*), the divisor is 200; for *bījaka* wood, 120; for *śāla*, pine (*sarala*), and the like, 100; and for *avidāru* (or hard woods), 64.

### Explanation

Adjusts the sawing labor rate inversely according to the hardness of different Indian timber species (harder wood allows fewer square *aṅgulas* per unit wage).

## 12.50

### Meaning

For grain heaps (*rāśi*), the height (*vedha*) is one-ninth of the circumference for coarse bearded grains (*śūki*), one-tenth for thick grains (*sthūla*), and one-eleventh for fine grains (*aṇu*); multiplying the square of one-sixth of the circumference by the height gives the volume!

### Explanation

For a conical grain heap with circumference *C* and height *h*, using π ≈ 3 gives base radius *r* = *C*/6, base area = 3*r*² = 3(*C*/6)², and cone volume = (1/3) × 3(*C*/6)² × *h* = (*C*/6)² × *h*! The angle of repose fixes *h* = *C*/9, *C*/10, or *C*/11 depending on grain type.

## 12.51

### Meaning

Multiply the circumference by 2, 4, or 1⅓ (*satryaṃśa*) when the grain heap rests against a straight wall, an inner corner, or an outer corner respectively; compute the volume as before, and divide by the respective multiplier!

### Explanation

If a conical heap leans against a straight wall (half-cone, factor 2), inside a 90° corner (quarter-cone, factor 4), or outside a 90° corner (three-quarter cone, factor 4/3), scaling the arc to a full circle *C_full = k × C_arc* and dividing the resulting full-cone volume by *k* gives the exact partial-cone volume!

## 12.52

### Meaning

In shadow problems (*chāyā-vyavahāra*), dividing the half-day (*dyudala*) by (shadow/gnomon + 1) gives the elapsed or remaining daytime in the forenoon or afternoon; conversely, dividing the half-day by the elapsed/remaining fraction and subtracting 1 gives the shadow in gnomon-units.

### Explanation

Gives a simple linear rule-of-thumb relating daytime *t* to shadow *s* of a 12-*aṅgula* gnomon (though only approximate compared with Chapter 3's exact spherical trigonometry): *t* = *T_half* / (*s*/12 + 1).

## 12.53

### Meaning

Multiply the horizontal distance between the lamp-post base and the gnomon base by the gnomon height, and divide by the lamp-flame height minus the gnomon height: this yields the gnomon's shadow.

### Explanation

By similar triangles for a lamp of height *H* at horizontal distance *D* from a gnomon of height *g*, the shadow length *s* satisfies *s / g = (D + s) / H*, which solves to:
*s* = (*D × g*) / (*H − g*).

## 12.54

### Meaning

Multiply the distance between the two shadow tips by the first shadow and divide by the difference of the shadows. This gives the base. Multiply the base by the gnomon’s height and divide by the shadow to obtain the height of the lamp flame.

### Explanation

Here the base extends from the foot of the lamp to the first shadow tip. For example, if the shadows measure 2 and 5 and their tips are 12 units apart, the base is 12 × 2 / (5 − 2) = 8. A gnomon of height 3 then gives a flame height of 8 × 3 / 2 = 12.

## 12.55

### Meaning

Write the multiplicand as many times as the parts of the multiplier, shifted zig-zag like a cow's urine track (*gomūtrikā*), multiply, and sum; or multiply using the sum/difference splitting of the multiplier.

### Explanation

Verses 12.55–12.65 provide clever mental and slate arithmetic shortcuts! Here Brahmagupta describes *gomūtrikā* (place-shifted partial-product multiplication) and splitting a multiplier into convenient parts (*khaṇḍa* or *bheda*).

## 12.56

### Meaning

Multiply the multiplicand by the multiplier increased or decreased by a convenient chosen number, and subtract or add the product of the multiplicand and that chosen number respectively.

### Explanation

Uses the distributive identity *a × b = a(b ± k) ∓ ak* (for example, multiplying by 99 as *100a − a*).

## 12.57

### Meaning

To check or adjust division when the divisor is altered: divide the dividend (kept intact) by the divisor increased or decreased by a chosen number; multiply the quotient by the chosen number, add or subtract from the remaining dividend, and divide by the original divisor.

### Explanation

Gives a clever mental-division trick using *N / d* via an easier nearby divisor *d ± k*.

## 12.58

### Meaning

The multiplicand is the product of divisor and quotient divided by multiplier; the multiplier is that divided by multiplicand; the quotient is the product divided by divisor; and the divisor is the product of multiplicand and multiplier divided by quotient.

### Explanation

States all four inverse algebraic relations in *a × b = q × d*.

## 12.59

### Meaning

If among multiplicand, multiplier, divisor, and quotient two terms are unknown (*nāśa*), invert the two visible ones (or replace them with chosen values) in their places to solve for the pair.

### Explanation

Handles indeterminate two-unknown equations of the form *xy = cd* or *ax = by* by assigning a convenient trial value (*iṣṭa*) to one variable.

## 12.60

### Meaning

Multiply either the multiplicand or the multiplier by the denominator of a fractional divisor; and if the multiplicand and multiplier have denominators, multiply those into the divisor!

### Explanation

Clears fractions across multi-term multiplication/division expressions in a single pass.

## 12.61

### Meaning

Give an integer (a quantity without a denominator) a denominator of 1 (*rūpa*) and proceed as above; and reduce (*apavartya*) or scale the denominator and multiplier by any common chosen factor.

### Explanation

Standardizes integers as *n/1* and uses common-factor cancellation before multiplying.

## 12.62

### Meaning

Multiply the whole number (*sakala*) by the fraction's numerator divided by 30 (or *svavikala-ṣaṣṭyaṃśa* / two parts), and add the square of the fractional part (*vikalavarga*) to the square of the whole number; similarly for squares and cubes of two-part and three-part numbers.

### Explanation

Uses (*a + b*)² = *a*² + 2*ab* + *b*² (where *b* is in 60ths, so 2*ab* = *a × b_num* / 30!) for squaring sexagesimal numbers (like degrees and arcminutes)!

## 12.63

### Meaning

The square of a number *n* equals (*n − k*) multiplied by (*n + k*) plus *k*², or twice the number minus the chosen difference multiplied by the difference plus the square of the difference, i.e., *n*² = (*n − k*)(*n + k*) + *k*².

### Explanation

Uses the algebraic identity *n*² = (*n − k*)(*n + k*) + *k*² (and *n*² = (*n − 1*)(*n + 1*) + 1, or squaring via a nearby round number *n ± k*) for rapid mental squaring.

## 12.64

### Meaning

Take the squares of a chosen small number and the remainder, add or subtract the square of the difference, and divide by twice the other number increased or decreased accordingly.

### Explanation

Continues shortcut identities for squares and products around chosen round pivots.

## 12.65

### Meaning

In place-value division, where the quotient matches, adjust the divisor by adding or subtracting the quotient, halve, and take the square root of the sum or difference of squares.

### Explanation

Concludes the arithmetic shortcuts with iterative adjustments for squares and square roots.

## 12.66

### Meaning

This is merely a brief indication (*diṅmātra*); the rest I shall tell in the sections on the construction of sines (*jyotpatti*, Chapter 21) and the pulverizer (*kuṭṭaka*, Chapter 18). Thus is completed the twelfth chapter, on arithmetic (*Gaṇitādhyāya*), in sixty-six *āryā* verses beginning with addition.

### Explanation

Brahmagupta closes Chapter 12 (`12.1`–`12.66`) by pointing ahead to his trigonometry (*jyotpatti*) and algebra/indeterminate-equations (*kuṭṭakādhyāya*) chapters later in the *Brāhmasphuṭasiddhānta*.

## Sources

1. **Brahmasphutasiddhanta, Sanskrit text.** Brahmagupta; ed. Sudhākara Dvivedin (1902), [Internet Archive](https://archive.org/details/in.ernet.dli.2015.405976) ([Public domain](https://creativecommons.org/publicdomain/mark/1.0/)).
