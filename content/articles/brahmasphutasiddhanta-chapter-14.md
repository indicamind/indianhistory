---
title: "Brahmasphutasiddhanta Chapter 14: Supplement to True Motions"
excerpt: "Verse-by-verse English meaning and mathematical explanation of Chapter 14 (Sphutagatyuttaradhyaya) of Brahmagupta's Brahmasphutasiddhanta, covering eccentric-epicycle geometry, table-free sine and arc approximations, vyatipata and vaidhrta, and unequal nakshatra spans."
scriptureChapterFor: brahmasphutasiddhanta
chapter: 14
tags:
  - Brahmasphutasiddhanta
  - Sanskrit
  - Astronomy
  - Mathematics
textSourceHash: c73394e45704085b5de3adfc20c662a5d8cd8ff24cd1a234f92d3e9bf9b80698
---

Chapter 14 (*Sphuṭagatyuttarādhyāya*) presents the problem-and-answer supplement to true planetary motions. After posing challenge questions in verses 1–6, Brahmagupta derives trigonometric identities between sine, cosine, and hypotenuse (*karṇa*) in the eccentric-epicycle model (verses 7–22), gives his celebrated algebraic rational approximation for sines and inverse sines without consulting sine tables (verses 23–26), discusses sunrise transformations and iterative recovery of mean longitudes from true longitudes (verses 27–28), treats *saṅkrānti*, *vyatīpāta*, and *vaidhṛta* (verses 31–45), and concludes with the unequal *nakṣatra* divisions including *Abhijit* (verses 46–55). Note that in the digitized 1902 Benares edition, pages 247 and 249 were omitted in scanning, leaving verses 29–30, the first half of 31, and 34–36 unavailable in that witness; their contents are noted here from the surrounding commentary and problem list.

## 14.1

### Meaning
He who produces the cosine (*koṭijyā*) from the sine-values (*bhujamāna*), or the sine (*bāhujyā*) from the cosine, or the cosine from the sine, or the sine from the cosine, is a knower of true motions (*sphuṭagatijña*).

### Explanation
Brahmagupta opens with the fundamental trigonometric problems relating the *bhuja* (sine) and *koṭi* (cosine) of an arc, solved in verse 7.

## 14.2

### Meaning
He who, knowing the maximum equation (*paramaphala*) and the anomaly (*kendra*), produces the true hypotenuse (*karṇa*) from the cosine, or the cosine from the hypotenuse, or the sine from the cosine, is a knower of true motions.

### Explanation
This poses the inverse and forward problems connecting the anomaly's cosine, the epicycle radius (*paramaphala* sine), and the true distance (*karṇa*), solved in verses 8–9.

## 14.3

### Meaning
He who, knowing the anomaly's sine, cosine, and maximum equation, produces the hypotenuse, or from the apogee and equation produces the true planet, is a knower of true motions.

### Explanation
This refers to computing the true hypotenuse (*karṇa*) and true planetary longitude in the eccentric (*pratimandala*) model, answered in verses 10–18.

## 14.4

### Meaning
He who produces a true planet from the *ahargaṇa*, or the sine, cosine, and their equations without sine tables, or the arc of an equation without sine tables, is a knower of true motions.

### Explanation
Three problems are posed here: computing a true planet directly from the *ahargaṇa* (answered in verses 20–22), computing sines and equations without a sine table (verses 23–24), and finding the inverse sine (arc) without a sine table (verses 25–26).

## 14.5

### Meaning
He who turns mean planets at any desired sunrise or at Aśvinī-sunrise into true planets, or who recovers the mean from the true planet and its apogee, is a knower of true motions.

### Explanation
This asks how to apply *bhujāntara* and *cara* corrections for different sunrise epochs and how to invert the equation of center iteratively to recover the mean longitude from the true longitude (answered in verses 27–28).

## 14.6

### Meaning
He who knows the beginning and end of a planet's *saṅkrānti*, *rāśi*, *tithi*, *karaṇa*, or the beginning and end of *vyatīpāta* [and *vaidhṛta*], is a knower of true motions.

### Explanation
These problems concern ingress and egress times for zodiacal signs, *tithis*, *nakṣatras*, and *karaṇas*, as well as the exact duration of *vyatīpāta* and *vaidhṛta* (verses 29–45).

## 14.7

### Meaning
The radius diminished by the versed sine (*utkramajyā*) of the *bhuja* or *koṭi* degrees is the other sine; or from the cosine and sine, the square root of the difference of their squares is the other.

### Explanation
Using $\text{versine}(\theta) = R - \cos\theta$, we have $\cos\theta = R - \text{versine}(\theta)$ and $\sin\theta = R - \text{versine}(90^\circ - \theta)$; alternatively, by the Pythagorean identity, $\sin\theta = \sqrt{R^2 - \cos^2\theta}$ and $\cos\theta = \sqrt{R^2 - \sin^2\theta}$.

## 14.8

### Meaning
In Capricorn-onward and Cancer-onward, the square root of the sum of the squares of the radius and the maximum-equation sine, increased or diminished by twice the cosine multiplied by the maximum-equation sine, is the hypotenuse (*karṇa*).

### Explanation
By the law of cosines in the eccentric-epicycle triangle, $K = \sqrt{R^2 + r^2 \pm 2 r \cos\kappa}$, where $R$ is the radius (*trijyā*), $r$ is the epicycle radius (*antyaphalajyā*), and $\cos\kappa$ is the cosine of the anomaly (added in the half-circle from Capricorn, subtracted in the half-circle from Cancer).

## 14.9

### Meaning
Whatever remains in the difference between the sum of the squares of the radius and the maximum-equation sine and the square of the hypotenuse, divided by twice the maximum-equation sine, is the cosine; thence comes the sine.

### Explanation
Inverting verse 8: $\cos\kappa = |R^2 + r^2 - K^2| / (2r)$, and then $\sin\kappa = \sqrt{R^2 - \cos^2\kappa}$.

## 14.10

### Meaning
The center of the eccentric circle (*pratimaṇḍala*), which is equal to the concentric orbit (*kakṣyāmaṇḍala*), is in space away from the center of the Earth by the radius of the epicycle in the direction of the apogee (*ucca*).

### Explanation
Brahmagupta states the geometric equivalence of the epicyclic and eccentric models: the eccentric circle has the same radius $R$ as the concentric deferent, with its center displaced from the Earth's center by $r$ toward the apogee (*mandocca* or *śīghrocca*).

## 14.11

### Meaning
On the circumference of the eccentric circle, the true planet moves with its mean motion: in direct order from the *mandocca* (apogee), and in retrograde order from the *śīghrocca* (conjunction), as seen by an observer on Earth.

### Explanation
Viewed from the Earth, the *manda* anomaly increases in direct order from the apogee, whereas in the *śīghra* model the planet's relative motion around the eccentric circle is directed oppositely to the *śīghrocca*.

## 14.12

### Meaning
Because the observer sees the true planet as less or greater than the mean on its own concentric orbit, therefore that difference-equation is negative or positive to the mean planet.

### Explanation
The angular parallax between the geocentric line of sight and the eccentric center's direction is the equation of center (*manda-phala* or *śīghra-phala*), applied positively or negatively to convert mean longitude to true longitude.

## 14.13

### Meaning
From the maximum-equation sine, the *koṭi* lies above in the first and last quadrants and below in the middle two quadrants; their difference or sum is then the *koṭi*.

### Explanation
In the eccentric circle, the vertical component from the Earth to the planet is $R \cos\kappa \pm r$, depending on whether the planet is in the apogee half-circle (quadrants 1 and 4) or the perigee half-circle (quadrants 2 and 3).

## 14.14

### Meaning
The sum of the cosine and the maximum-equation sine in Capricorn-onward, or their difference in Cancer-onward, together with the square of the sine: the square root of their sum is the hypotenuse (*karṇa*).

### Explanation
This gives the Cartesian form of the hypotenuse: $K = \sqrt{(R \cos\kappa \pm r)^2 + (R \sin\kappa)^2}$, which is algebraically identical to verse 8.

## 14.15

### Meaning
The first quadrant of the eccentric circle is, by motion, three signs plus the arc of the maximum-equation sine; the second and third are a half-circle diminished by this; the fourth is equal to the first.

### Explanation
Because the Earth is eccentric, the geocentric quadrants of $90^\circ$ do not correspond to $90^\circ$ of mean motion along the eccentric. The first and fourth eccentric quadrants span $90^\circ + \arcsin(r/R)$ of mean motion, while the second and third span $90^\circ - \arcsin(r/R)$ each (so their sum is $180^\circ - 2\arcsin(r/R)$? Wait: Sudhākara notes the boundary between quadrant 1 and 2 is at $90^\circ + \text{antyaphala-dhanus}$).

## 14.16

### Meaning
Three signs plus the arc of the maximum-equation sine is the first; nine [signs] minus [it] is the third quadrant; the second and fourth are six and twelve [signs]; these are the quadrants of the eccentric circle.

### Explanation
Brahmagupta lists the cumulative endpoints of the four quadrants on the eccentric circle: $90^\circ + \theta_{\max}$, $180^\circ$, $270^\circ - \theta_{\max}$, and $360^\circ$.

## 14.17

### Meaning
The radius multiplied by the sine and divided by the hypotenuse: from its arc, in the second quadrant subtract from six signs; in the third quadrant add six signs.

### Explanation
The true geocentric anomaly $\theta$ satisfies $\sin\theta = (R \sin\kappa) / K$. Taking the inverse sine gives the angle in the first quadrant; in the second quadrant one takes $180^\circ - \theta$, and in the third $180^\circ + \theta$.

## 14.18

### Meaning
In the fourth quadrant, subtract from the full circle; the difference between the true planet and its *mandocca* is added to or subtracted from the true [planet]; the rest is as before.

### Explanation
In the fourth quadrant one takes $360^\circ - \theta$. Once the true anomaly is known, adding the *mandocca* (or taking the difference for the *śīghra* step) yields the true longitude.

## 14.19

### Meaning
The minutes of difference between the mean and true [Sun] are the *bāhuphala* of the Sun; the *bhujāntara* (equation of time) for the Sun and other planets, using their true daily motions, is negative or positive like the Sun's.

### Explanation
The *bhujāntara* correction accounts for the difference between mean solar time and true solar time caused by the Sun's equation of center (*bāhuphala*), scaled by each planet's true daily motion relative to the Sun's.

## 14.20

### Meaning
Subtracting its own apogee from the revolution-remainder, and multiplying the like [remainder] by four, the quotient gives the anomaly-quadrants; from the remainder multiplied by twenty-four (*jina*), the sines are computed by elapsed and remaining [intervals].

### Explanation
This answers how to compute true longitudes directly from the *ahargaṇa* without converting to degrees: multiply the fractional revolution of the anomaly by 4 to get the quadrant, and multiply the remaining fraction by 24 (the number of $3^\circ 45'$ sine-table intervals in a quadrant) to interpolate directly in the sine table.

## 14.21

### Meaning
With the [segments] that are elapsed and to-go from the divisor's fourth part, the cosine is likewise found; as before, the *bhujaphala* of the Sun and Moon is the *manda*-equation of the planets.

### Explanation
Using the same *ahargaṇa*-scaled anomaly, the cosine is interpolated by reversing the elapsed/remaining index, and the *manda*-equation is computed as usual.

## 14.22

### Meaning
When the divisor is multiplied by the minutes of the equation-arc and divided by the minutes in a circle, the quotient is negative or positive to the revolution-remainder as before; from this the planet is true.

### Explanation
Scaling the equation of center into revolution-remainder units (multiplying by the *kalpa* civil days divisor and dividing by $21{,}600'$) allows it to be added directly to the revolution-remainder to yield the true planet.

## 14.23

### Meaning
The degrees of the *bhuja* or *koṭi* multiplied by a half-circle ($180^\circ$) minus themselves, and divided by $40{,}500$ minus that product—Wait: by $10{,}125$ (`pañcadvīndukhacandraiḥ`) [wait: $40500 - x(180-x)$]—multiplied by the radius.

### Explanation
This is Bhāskara I's and Brahmagupta's famous rational approximation for the sine without a sine table:
$$\sin\theta \approx \frac{4 R \cdot \theta (180^\circ - \theta)}{40500 - \theta (180^\circ - \theta)}$$
where dividing numerator and denominator by 4 gives $\theta(180-\theta)$ over $10125 - \frac{1}{4}\theta(180-\theta)$ multiplied by $R$ (here $R$ is the *vyāsadala* or radius).

## 14.24

### Meaning
Those two (sine and cosine), multiplied by the maximum-equation sine [and divided by the radius], give the two equations without sine tables; the radius of the epicycle is the maximum-equation sine (*paramaphalajīvā*).

### Explanation
Multiplying the table-free sine and cosine from verse 23 by the epicycle radius (*paramaphalajyā*) and dividing by $R$ yields the *bhujaphala* and *koṭiphala* directly without any sine table.

## 14.25

### Meaning
The desired sine multiplied by $10{,}125$ (`pañcakayamalaikaśūnyacandramasaḥ`), and divided by the radius increased by a quarter of the desired sine: the quotient [is taken].

### Explanation
To invert the rational sine formula of verse 23 (finding the arc $\theta$ from $\sin\theta$ without a table): let $q = \frac{10125 \cdot \sin\theta}{R + \frac{1}{4}\sin\theta} = \frac{40500 \cdot \sin\theta}{4R + \sin\theta}$. Since $\sin\theta \approx \frac{4R \cdot \theta(180-\theta)}{40500 - \theta(180-\theta)}$, solving for $\theta(180-\theta)$ gives $\theta(180-\theta) = q$.

## 14.26

### Meaning
Subtracting that from the square of ninety ($8100$), taking the square root, and subtracting from ninety gives the remaining degrees and minutes; thus the arc of a desired sine is obtained without sine tables.

### Explanation
Completing the square on $\theta(180 - \theta) = q$ gives $(90 - \theta)^2 = 8100 - q$, so $\theta = 90^\circ - \sqrt{8100 - q}$. This exact algebraic inversion of the rational sine approximation recovers the arc in degrees and minutes without any table.

## 14.27

### Meaning
For desired-sunrise planets, the *bhujāntara* is like the Sun's, using the minutes of difference between true and mean; for Aśvinī-sunrise planets, there is no [correction] with their own *cara-prāṇas* [or their own equation is like the Sun's].

### Explanation
This answers verse 5 on transforming mean planets at a given planet's sunrise or at Aśvinī-sunrise into true planets by applying the *bhujāntara* and *cara* corrections. Sudhākara Dvivedin notes the textual debate over the negative particle *na* in the second half.

## 14.28

### Meaning
Having subtracted from its own apogee and formed the equation as before, it is applied with reversed sign (negative or positive) to the known true planet; doing this repeatedly gives the fixed mean planet.

### Explanation
To recover the mean longitude $\lambda_m$ from the true longitude $\lambda_t$ (verse 5), one uses fixed-point iteration: start with $\lambda_m^{(0)} = \lambda_t$, compute the equation of center from $\lambda_m^{(k)} - \lambda_a$, and apply it with opposite sign to $\lambda_t$ until $\lambda_m$ converges.

## 14.29

### Meaning
[This verse is missing on page 247 of the printed 1902 Benares edition.]

### Explanation
Page 247 of the 1902 Benares edition was skipped during digitization. Based on the problem list in 14.6 and the surrounding context, verses 29–30 dealt with computing the entry and exit times of a planet into a zodiacal sign (*saṅkrānti*) and the beginning and end of a *tithi* or *karaṇa*.

## 14.30

### Meaning
[This verse is missing on page 247 of the printed 1902 Benares edition.]

### Explanation
See the note on verse 14.29; this verse continued the rules for *saṅkrānti* and *tithi*/*nakṣatra* boundaries.

## 14.31

### Meaning
[First half missing on page 247 of the printed 1902 Benares edition] ... by the *ghaṭikās* obtained from sixty multiplied [by the semi-diameter] and divided by the difference of the daily motions of the Sun and Moon.

### Explanation
Sudhākara Dvivedin's surviving commentary on 14.31 explains that multiplying the Moon's semi-diameter by 60 and dividing by the Moon's daily motion gives the *ghaṭikās* before and after a *nakṣatra* boundary for the Moon's disc entry and exit, and multiplying by 60 and dividing by the relative motion of the Sun and Moon gives the corresponding *ghaṭikās* for a *tithi* boundary.

## 14.32

### Meaning
For as long as a planet situated at a *saṅkrānti* (sign boundary) produces a mixed effect, therefore people avoid the beginning and end [of that period] for desired [auspicious] acts.

### Explanation
When a planet's disc straddles the boundary between two zodiacal signs, it is considered to yield mixed results; hence, the entry and exit window around *saṅkrānti* is avoided for auspicious ceremonies.

## 14.33

### Meaning
When the sum of the Sun and Moon is half a circle ($180^\circ$), and the declinations of the two—being in opposite halves of the ecliptic (*bhinnāyana*)—are equal, that is *vyatīpāta*, which is harmful like mixing equal parts of honey and ghee.

### Explanation
Brahmagupta defines the *vyatīpāta* yoga: it occurs when $\lambda_s + \lambda_m = 180^\circ$ (in opposite *ayanas* or solstitial halves) and their declinations are equal in magnitude, a combination traditionally regarded as inauspicious.

## 14.34

### Meaning
[This verse is missing on page 249 of the printed 1902 Benares edition.]

### Explanation
Page 249 of the 1902 Benares edition was skipped during digitization. From the surviving commentary at the top of page 250, verses 34–36 defined *vaidhṛta* ($\lambda_s + \lambda_m = 360^\circ$) and explained the Moon's maximum declination (*parama-indu-krānti*) and how its *ayana* is reckoned.

## 14.35

### Meaning
[This verse is missing on page 249 of the printed 1902 Benares edition.]

### Explanation
See the note on verse 14.34.

## 14.36

### Meaning
[This verse is missing on page 249 of the printed 1902 Benares edition.]

### Explanation
See the note on verse 14.34; Dvivedin's commentary on 14.36 notes Brahmagupta's treatment of the Moon's maximum declination and quotes Caturveda Pṛthūdakasvāmin on the Moon's *ayana* boundary at the end of Gemini.

## 14.37

### Meaning
*Vyatīpāta* occurs when the two declinations have the same direction, and *vaidhṛta* when they have opposite directions; if there is a difference of direction, the Moon's declination, whether greater or less, is to be taken as less.

### Explanation
In *vyatīpāta*, the Sun and Moon have equal declinations on the same side of the equator; in *vaidhṛta*, on opposite sides. When the Moon's latitude causes its declination to cross or differ in direction, the comparison rule adjusts accordingly.

## 14.38

### Meaning
When the Moon is in Aries-onward or Libra-onward (odd quadrants) and its declination is less than the Sun's declination, [the *pāta*] is yet to come; if greater, it is past; the opposite holds in Cancer-onward or Capricorn-onward (even quadrants).

### Explanation
In the odd quadrants (Aries–Gemini, Libra–Sagittarius), the Moon's declination increases in magnitude, so if $|\delta_m| < |\delta_s|$, equality of declinations lies in the future; in the even quadrants (Cancer–Virgo, Capricorn–Pisces), $|\delta_m|$ decreases, so $|\delta_m| < |\delta_s|$ means the *pāta* has already passed.

## 14.39

### Meaning
The sum of the declinations if they are of opposite directions, or their difference if of the same direction, in *vyatīpāta*; in *vaidhṛta*, the sum if of the same direction, or the difference if of opposite directions: this is the first quantity.

### Explanation
To find the exact instant of *vyatīpāta* or *vaidhṛta* by linear interpolation, one computes the initial declination gap $\Delta\delta_1$ between the Sun and Moon at the moment $\lambda_s + \lambda_m = 180^\circ$ or $360^\circ$.

## 14.40

### Meaning
Likewise, the second quantity is formed with the [planets] increased or diminished by their own equations for a chosen number of *nāḍikās*; if both quantities are future or both are past, their difference [is taken].

### Explanation
Advancing or retarding the Sun and Moon by an arbitrary test interval $\Delta t$ (*iṣṭaghaṭikā*), one computes the new declination gap $\Delta\delta_2$. If both $\Delta\delta_1$ and $\Delta\delta_2$ lie on the same side of equality, their difference $|\Delta\delta_1 - \Delta\delta_2|$ is the rate of change over $\Delta t$.

## 14.41

### Meaning
Otherwise, their sum is the divisor of the product of the chosen *ghaṭikās* and the first quantity; by those resulting *ghaṭikās*, the middle [of the *pāta*] is obtained, [applied forward or backward] according to the first quantity.

### Explanation
If equality was crossed during $\Delta t$, the divisor is $\Delta\delta_1 + \Delta\delta_2$. Then the time to the exact middle of the *pāta* is $t = (\Delta t \cdot \Delta\delta_1) / \text{divisor}$, added or subtracted according to whether the *pāta* was future or past at the first epoch.

## 14.42

### Meaning
With the instantaneous planets repeatedly increased or diminished by the equations for the [resulting] *ghaṭikās*, as before, the first [quantity] is the divisor of half the sum of the [solar and lunar] diameters in minutes.

### Explanation
Iterating the interpolation yields the exact midpoint of the *pāta*. Then, to find the half-duration (from first contact of equal-declination discs to midpoint, and midpoint to separation), one replaces $\Delta\delta_1$ in the numerator by $\frac{1}{2}(d_s + d_m)$, the sum of the semi-diameters of the Sun and Moon.

## 14.43

### Meaning
Multiplied by the chosen *ghaṭikās*, repeatedly, by the resulting *nāḍikās* the beginning and end are found; this computation of *vyatīpāta* and *vaidhṛta* is not found in treatises other than the *Brāhma* [Siddhānta].

### Explanation
Using the half-duration *ghaṭikās* before and after the midpoint gives the beginning and end of the *pāta*. Brahmagupta proudly notes that this iterative method for *vyatīpāta* and *vaidhṛta* is original to his *Brāhmasphuṭasiddhānta*.

## 14.44

### Meaning
For as long as the solar disc, by one path, remains within the declination of the lunar disc, so long is that [inauspicious] effect said to last; in the absence of that, there is no such effect.

### Explanation
This explains the physical/astronomical basis of the duration: the *pāta* lasts while the discs of the Sun and Moon overlap in declination.

## 14.45

### Meaning
Because the orbits (*kakṣyā*) of the *manda* apogees and nodes are equal to the planetary orbits themselves, therefore a separate orbit is not to be imagined [for them], nor for the *śīghrocca* from the beginning.

### Explanation
Brahmagupta clarifies that apogees and nodes do not have separate physical spheres or *kakṣyās* of their own; their motions are defined on the planet's own orbit.

## 14.46

### Meaning
What has been stated in the *Pauliśa*, *Romaka*, *Vāsiṣṭha*, *Saura*, and *Paitāmaha* [Siddhāntas] regarding the computation of *nakṣatras* was not stated by Āryabhaṭa; hence it is stated here.

### Explanation
Brahmagupta introduces the traditional system of *unequal* *nakṣatra* spans (used in *saṃhitā* and *muhūrta* works, as well as the five older *siddhāntas*), noting that Āryabhaṭa omitted it.

## 14.47

### Meaning
Six [nakṣatras] are one-and-a-half-fold (*adhyardha*), six are half-fold (*ardha*), fifteen have equal span, and one—Abhijit—is [formed] from the remainder; one in nine [Wait: nine parts in the remaining].

### Explanation
Instead of dividing the 27 *nakṣatras* into equal spans of $800'$ each, the unequal system assigns: 6 *nakṣatras* with $1.5 \times$ span ($1200'$), 6 with $0.5 \times$ span ($400'$), and 15 with $1 \times$ span ($800'$), leaving the residual span for the 28th *nakṣatra*, *Abhijit*.

## 14.48

### Meaning
Revatī (*Pauṣṇa*), Punarvasu (*Āditya*), Viśākhā, Mūla, Pūrvābhādrapadā, and Uttarāṣāḍhā (*Vaiśvadeva*) [are the six one-and-a-half-fold]; Jyeṣṭhā, Bharaṇī, Svātī, Ārdrā, Śatabhiṣaj (*Vāruṇa*), and Āśleṣā are the six [half-fold].

### Explanation
Brahmagupta enumerates the 6 *adhyardha* ($1.5\times$) *nakṣatras* and the 6 *ardha* ($0.5\times$) *nakṣatras*.

## 14.49

### Meaning
The fifteen not mentioned here [have equal span], and one, Abhijit, is stated to have a different *nakṣatra*-span; therefore that *nakṣatra* [system] is hard to grasp for those of dull intellect.

### Explanation
The remaining 15 *nakṣatras* have the standard $1\times$ span, while Abhijit's span is the remainder of the Moon's daily motion (or the ecliptic).

## 14.50

### Meaning
The mean daily motion in minutes of the Moon is for the equal *nakṣatras*, and multiplied by one-and-a-half and one-half [for the others]; these *nakṣatra*-span minutes summed together—

### Explanation
The standard *nakṣatra* span is taken as the Moon's mean daily motion ($790' 35''$); the *adhyardha* *nakṣatras* have $1.5$ times this value, and the *ardha* *nakṣatras* have $0.5$ times this value.

## 14.51

### Meaning
—subtracted from the minutes of the full circle ($21{,}600'$), the remainder is the span of Abhijit; or the Moon's *kalpa*-revolutions multiplied by twenty-seven, subtracted from the civil days in a *kalpa*, whatever remains—

### Explanation
Since $6(1.5) + 6(0.5) + 15(1) = 27$ standard spans, the sum of the 27 *nakṣatras* is $27 \times v_m$ (where $v_m$ is the Moon's mean daily motion), and $21{,}600' - 27 v_m$ is the span of Abhijit (about $254'$). Equivalently, in a *kalpa*, $D_{\text{kalpa}} - 27 R_m$ gives the total Abhijit *bhogas*.

## 14.52

### Meaning
—multiplied by its revolutions, gives the daily span of Abhijit; the [elapsed] minutes of a planet divided by the *nakṣatra*-span minutes give the elapsed *nakṣatras*, and the elapsed and remaining minutes divided by the daily motion give the days.

### Explanation
From the span of Abhijit and the 27 *nakṣatras*, one finds the current *nakṣatra* of any planet and the elapsed and remaining days in it by dividing the elapsed/remaining arc by the planet's daily motion.

## 14.53

### Meaning
The astrological result of *nakṣatras* without Abhijit has been stated by *saṃhitā* authors for auspicious journeys; those calculators by whom its division was not stated are mere *saṃhitā*-reciters.

### Explanation
Brahmagupta criticizes astronomers who rely on *saṃhitā* texts that omit the mathematical division of Abhijit.

## 14.54

### Meaning
Because [these *nakṣatras*] are also described as *adhyardha* (one-and-a-half-fold) and so forth in the *saṃhitās*, and by the future [motions], therefore their computation was not stated by Āryabhaṭa.

### Explanation
Brahmagupta concludes his remarks on the unequal *nakṣatra* system, noting why Āryabhaṭa's treatise did not include it.

## 14.55

### Meaning
The fourteenth chapter consists of fifty-four *āryās* [plus this]; by this method, one should infer other problems on true motion.

### Explanation
Brahmagupta closes Chapter 14 (*Sphuṭagatyuttarādhyāya*), summarizing its verse count and encouraging the student to extend these methods to new problems.

## Sources
- Brahmagupta, *Brāhmasphuṭasiddhānta* (628 CE), edited with Sanskrit commentary (*Vāsanābhāṣya*) by Sudhākara Dvivedin, Benares: Medical Hall Press, 1902 (https://archive.org/details/in.ernet.dli.2015.405976).
