# Amer Karim — Conic Sections

The parabola, the ellipse and the hyperbola in standard position: the focus, the directrix, the eccentricity,
the latus rectum, the axes and the asymptotes, plus the first question on any conic paper, which is deciding
from an equation which conic it is. Written for the analytic geometry part of the Thanawiya maths course.

Live page: <https://amerkarim09.github.io/Amer-Karim-Conic-Sections/>

Repo: <https://github.com/amerkarim09/Amer-Karim-Conic-Sections>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The parabola.** y² = 4 a x or x² = 4 a y, with the vertex, the focus, the directrix, the latus rectum and
  which axis it opens along. The eccentricity of a parabola is one, and the page says so rather than leaving the
  field blank.
- **The ellipse.** a and b give c from a difference, then the eccentricity, both foci, both directrices, the
  latus rectum and both axes. A pair of nearly equal axes comes out with an eccentricity near zero, which is
  what a circle is.
- **The hyperbola.** a and b give c from a sum, then the eccentricity (always above one), both foci, both
  directrices, the two asymptotes and the latus rectum.
- **Which conic is this.** The two squared coefficients decide it: equal and same sign is a circle, same sign
  and unequal is an ellipse, opposite signs is a hyperbola, and one missing is a parabola, each with the reason
  printed next to it.

## The relations, written down so the code can be checked against it

| Conic | Relation |
| --- | --- |
| parabola | y² = 4 a x, focus (a, 0), directrix x = −a, latus rectum 4a |
| ellipse | c² = a² − b², e = c / a, directrices x = ±a / e, latus rectum 2b² / a |
| hyperbola | c² = a² + b², e = c / a, asymptotes y = ±(b / a) x, latus rectum 2b² / a |

The one thing worth saying out loud: the ellipse subtracts to find c and the hyperbola adds. The tests check
that on the same numbers, so a swap cannot pass unnoticed.

## Tests

```bash
npm test
```

Eight groups, no dependencies:

1. the parabola along both axes
2. the ellipse: c, the eccentricity, the directrices, the latus rectum and the axes
3. the hyperbola: c, the eccentricity, the asymptotes and the latus rectum, including the rectangular case
4. which conic an equation describes, all four answers and their reasons
5. the eccentricity of each conic sitting where it should, with the ellipse below one and the hyperbola above
6. `describe` reaching the right constructor
7. what the tool refuses instead of guessing: a zero or negative a, a non-numeric entry, an ellipse whose
   minor axis is not the smaller one, an equation with no squared term, an unknown kind
8. the library on its own in a bare context with no module around it, the page wired to the functions it
   actually calls, and a check that no unit is printed outside its number's span

CI runs the suite on Node 18, 20 and 22, syntax-checks the library, and checks that the page still loads
`lib.js` and still calls the library.

## Files

- `lib.js` — the three conics, the classifier and the refusals. No DOM, usable from Node.
- `index.html` — the page. Arabic right to left, with every number isolated in its own left-to-right span.
- `test/conics.test.mjs` — the suite.

## Licence

MIT, Amer Karim, 2026.