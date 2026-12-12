// Amer Karim Conic Sections - the parabola, the ellipse and the hyperbola in standard position: focus,
// directrix, eccentricity, latus rectum and asymptotes, and which conic an equation describes (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }
  // a number written into a formula string without the floating point noise of 1.7999999999999998
  function fmt(x) {
    return String(Number(Number(x).toFixed(6)));
  }
  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // y^2 = 4 a x, opening along the x axis
  function parabola(a) {
    var k = positive(a, 'المعامل a');
    return {
      kind: 'parabola',
      equation: 'y^2 = 4 a x',
      a: k,
      vertex: [0, 0],
      focus: [k, 0],
      directrix: 'x = ' + fmt(-k),
      latusRectum: 4 * k,
      axis: 'محور السينات',
      eccentricity: 1
    };
  }

  // x^2 = 4 a y, opening along the y axis
  function parabolaVertical(a) {
    var k = positive(a, 'المعامل a');
    return {
      kind: 'parabola',
      equation: 'x^2 = 4 a y',
      a: k,
      vertex: [0, 0],
      focus: [0, k],
      directrix: 'y = ' + fmt(-k),
      latusRectum: 4 * k,
      axis: 'محور الصادات',
      eccentricity: 1
    };
  }

  // x^2/a^2 + y^2/b^2 = 1 with a > b, so the major axis is along x
  function ellipse(a, b) {
    var A = positive(a, 'نصف المحور الأكبر');
    var B = positive(b, 'نصف المحور الأصغر');
    if (B >= A) throw new Error('في هذا القانون لازم نصف المحور الأكبر أكبر من الأصغر');
    var c = Math.sqrt(A * A - B * B);
    var e = c / A;
    return {
      kind: 'ellipse',
      equation: 'x^2 / a^2 + y^2 / b^2 = 1',
      a: A,
      b: B,
      c: c,
      eccentricity: e,
      foci: [[-c, 0], [c, 0]],
      directrices: ['x = ' + fmt(-A / e), 'x = ' + fmt(A / e)],
      latusRectum: 2 * B * B / A,
      majorAxis: 2 * A,
      minorAxis: 2 * B
    };
  }

  // x^2/a^2 - y^2/b^2 = 1
  function hyperbola(a, b) {
    var A = positive(a, 'نصف المحور المستعرض');
    var B = positive(b, 'نصف المحور المرافق');
    var c = Math.sqrt(A * A + B * B);
    var e = c / A;
    return {
      kind: 'hyperbola',
      equation: 'x^2 / a^2 - y^2 / b^2 = 1',
      a: A,
      b: B,
      c: c,
      eccentricity: e,
      foci: [[-c, 0], [c, 0]],
      directrices: ['x = ' + fmt(-A / e), 'x = ' + fmt(A / e)],
      asymptotes: ['y = ' + fmt(B / A) + ' x', 'y = ' + fmt(-B / A) + ' x'],
      latusRectum: 2 * B * B / A
    };
  }

  // which conic is Ax^2 + Cy^2 + Dx + Ey + F = 0, from the two squared terms alone
  function identify(opts) {
    var o = opts || {};
    var A = num(o.a, 'معامل x^2');
    var C = num(o.c, 'معامل y^2');
    if (A === 0 && C === 0) throw new Error('مفيش حد تربيعي، فالمعادلة مش قطع مخروطي');
    if (A === 0 || C === 0) {
      var p = A === 0 ? C : A;
      if (p === 0) throw new Error('مفيش حد تربيعي');
      return {
        kind: 'parabola',
        name: 'قطع مكافئ',
        reason: 'حد تربيعي واحد بس، فالمعادلة قطع مكافئ',
        sameSign: false
      };
    }
    if (A * C > 0) {
      if (Math.abs(A) === Math.abs(C)) {
        return { kind: 'circle', name: 'دائرة', reason: 'المعاملان متساويان وفي نفس الإشارة', sameSign: true };
      }
      return { kind: 'ellipse', name: 'قطع ناقص', reason: 'المعاملان في نفس الإشارة وغير متساويين', sameSign: true };
    }
    return { kind: 'hyperbola', name: 'قطع زائد', reason: 'المعاملان بإشارتين مختلفتين', sameSign: false };
  }

  // the standard-form numbers, whichever conic was chosen
  function describe(kind, opts) {
    var o = opts || {};
    if (kind === 'parabola') return o.vertical ? parabolaVertical(o.a) : parabola(o.a);
    if (kind === 'parabola-vertical') return parabolaVertical(o.a);
    if (kind === 'ellipse') return ellipse(o.a, o.b);
    if (kind === 'hyperbola') return hyperbola(o.a, o.b);
    throw new Error('نوع غير معروف: ' + kind);
  }

  var api = {
    parabola: parabola,
    parabolaVertical: parabolaVertical,
    ellipse: ellipse,
    hyperbola: hyperbola,
    identify: identify,
    describe: describe
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Conics = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);