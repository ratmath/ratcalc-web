import {
  __preload,
  __chunks,
  BaseSystem2,
  Rational2,
  RationalInterval2,
  RationalIntervalSet2,
  Fraction2,
  FractionInterval2,
  R2,
  exports_core,
  Refinement,
  TaylorModel,
  createScope
} from "./shelf-g6ny6gj6.js";
__chunks(import.meta.url,["4c6yfpsr","t27tqyp2","g6ny6gj6"],[["./calc.js",2],["./shelf-t27tqyp2.js",2],["./shelf-g6ny6gj6.js"]],0);

// ../calc/src/session.js
var { Integer, Rational, RationalInterval } = exports_core;
var BLOCKED = new Set([
  "fetch",
  "XMLHttpRequest",
  "WebSocket",
  "EventSource",
  "Worker",
  "SharedWorker",
  "importScripts",
  "require",
  "process",
  "Bun",
  "Deno",
  "navigator",
  "localStorage",
  "sessionStorage",
  "indexedDB",
  "document",
  "window",
  "self",
  "top",
  "parent",
  "globalThis",
  "global",
  "opener",
  "frames"
]);
var SHELF_TAG = Symbol("ratcalc.shelf");
var SHELF_NAMES = [
  "algebraic",
  "analytic",
  "discrete",
  "logic",
  "structures",
  "linalg",
  "numtheory",
  "geo",
  "complex",
  "chaos",
  "stats",
  "symbolic",
  "graphics",
  "finance"
];
var SHELF_GLOBALS = new Set([...SHELF_NAMES, "Ratmath"]);
var shelfLibraries = new WeakMap;
function shelfBuiltins(shelf) {
  const out = { Ratmath: shelf };
  shelfLibraries.set(shelf, "shelf");
  for (const name of SHELF_NAMES) {
    if (!shelf[name])
      continue;
    out[name] = shelf[name];
    shelfLibraries.set(shelf[name], name);
  }
  const library = shelf.analytic;
  const analytic = (options = {}) => createScope(options);
  for (const key of Object.keys(library ?? {})) {
    if (key === "default")
      continue;
    Object.defineProperty(analytic, key, { value: library[key], enumerable: true, configurable: true, writable: false });
  }
  analytic[SHELF_TAG] = "analytic";
  out.analytic = analytic;
  return out;
}
function isShelfNamespace(value) {
  return value !== null && typeof value === "object" && shelfLibraries.has(value) && shelfLibraries.get(value) !== "shelf" || typeof value === "function" && value[SHELF_TAG] !== undefined;
}
var DISPLAY_MODES = ["both", "exact", "decimal", "mixed", "cf", "sci"];
function rewriteDeclarations(source) {
  let out = "";
  let depth = 0;
  let statementStart = true;
  for (let i = 0;i < source.length; ) {
    const ch = source[i];
    const two = source.slice(i, i + 2);
    if (two === "//") {
      const end = source.indexOf(`
`, i);
      const stop = end === -1 ? source.length : end;
      out += source.slice(i, stop);
      i = stop;
      continue;
    }
    if (two === "/*") {
      const end = source.indexOf("*/", i + 2);
      const stop = end === -1 ? source.length : end + 2;
      out += source.slice(i, stop);
      i = stop;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      const stop = skipString(source, i);
      out += source.slice(i, stop);
      i = stop;
      statementStart = false;
      continue;
    }
    if (depth === 0 && statementStart) {
      const rest = source.slice(i);
      const declaration = rest.match(/^(let|const|var)\s+(?=[[{A-Za-z_$])/);
      if (declaration) {
        const after = rest.slice(declaration[0].length);
        if (after.startsWith("{")) {
          const end = findStatementEnd(source, i + declaration[0].length);
          out += `(${source.slice(i + declaration[0].length, end)})`;
          i = end;
          statementStart = false;
          continue;
        }
        i += declaration[0].length;
        statementStart = false;
        continue;
      }
      const named = rest.match(/^(async\s+function\*?|function\*?|class)\s+([A-Za-z_$][\w$]*)/);
      if (named) {
        const end = findBlockEnd(source, i);
        out += `${named[2]} = ${source.slice(i, end)};`;
        i = end;
        statementStart = true;
        continue;
      }
    }
    if (ch === "{" || ch === "(" || ch === "[")
      depth += 1;
    if (ch === "}" || ch === ")" || ch === "]")
      depth = Math.max(0, depth - 1);
    if (!/\s/.test(ch))
      statementStart = depth === 0 && (ch === ";" || ch === "}") ? true : false;
    if (ch === `
` && depth === 0)
      statementStart = true;
    out += ch;
    i += 1;
  }
  return out;
}
function skipString(source, start) {
  const quote = source[start];
  let i = start + 1;
  let depth = 0;
  while (i < source.length) {
    const ch = source[i];
    if (ch === "\\") {
      i += 2;
      continue;
    }
    if (quote === "`" && ch === "$" && source[i + 1] === "{") {
      depth += 1;
      i += 2;
      continue;
    }
    if (quote === "`" && depth > 0) {
      if (ch === "}")
        depth -= 1;
      else if (ch === "`" || ch === '"' || ch === "'") {
        i = skipString(source, i);
        continue;
      }
      i += 1;
      continue;
    }
    if (ch === quote)
      return i + 1;
    i += 1;
  }
  return i;
}
function findStatementEnd(source, start) {
  let depth = 0;
  for (let i = start;i < source.length; ) {
    const ch = source[i];
    if (ch === '"' || ch === "'" || ch === "`") {
      i = skipString(source, i);
      continue;
    }
    if (ch === "{" || ch === "(" || ch === "[")
      depth += 1;
    if (ch === "}" || ch === ")" || ch === "]")
      depth -= 1;
    if (depth === 0 && (ch === ";" || ch === `
`))
      return i;
    i += 1;
  }
  return source.length;
}
function findBlockEnd(source, start) {
  let depth = 0;
  let opened = false;
  for (let i = start;i < source.length; ) {
    const ch = source[i];
    if (ch === '"' || ch === "'" || ch === "`") {
      i = skipString(source, i);
      continue;
    }
    if (ch === "{") {
      depth += 1;
      opened = true;
    }
    if (ch === "}") {
      depth -= 1;
      if (opened && depth === 0)
        return i + 1;
    }
    i += 1;
  }
  return source.length;
}
function isCore(value) {
  return value instanceof Integer || value instanceof Rational || value instanceof RationalInterval || value?.isCertifiedApproximation === true || value instanceof Fraction2 || value instanceof FractionInterval2 || value instanceof RationalIntervalSet2;
}
var plainDecimal = (text) => text?.replace(/#0(?=$|:)/g, "") ?? null;
function repeating(rational, digits) {
  try {
    return plainDecimal(rational.toRepeatingDecimal(digits, "trunc"));
  } catch {
    return null;
  }
}
function baseSystemOf(base) {
  const { BaseSystem } = exports_core;
  if (base instanceof BaseSystem)
    return base;
  if (typeof base === "string")
    return new BaseSystem(base);
  const radix = Number(base instanceof Integer ? base.value : base);
  if (!Number.isSafeInteger(radix))
    throw new TypeError("a base is a radix (2–62), a BaseSystem or a string of digits");
  return BaseSystem.fromBase(radix);
}
function formatInBase(value, base) {
  const system = baseSystemOf(base);
  if (value instanceof RationalInterval)
    return `${formatInBase(value.low, system)}:${formatInBase(value.high, system)}`;
  const exact = value instanceof Integer ? value.toRational() : value;
  if (!(exact instanceof Rational))
    throw new TypeError("base formatting needs an Integer, Rational or RationalInterval");
  const prefix = BaseSystem2.getPrefixForSystem(system);
  const lead = prefix ? `0${prefix}` : `0z[${system.base}]`;
  const negative = exact.numerator < 0n;
  const digits = plainDecimal(exact.abs().toRepeatingBase(system));
  return `${negative ? "-" : ""}${lead}${digits}`;
}
function formatScientific(value, significant = 10) {
  const exact = value instanceof Integer ? value.toRational() : value;
  if (exact instanceof RationalInterval)
    return `${formatScientific(exact.low, significant)}:${formatScientific(exact.high, significant)}`;
  if (!(exact instanceof Rational))
    throw new TypeError("scientific formatting needs an Integer, Rational or RationalInterval");
  if (exact.numerator === 0n)
    return "0";
  const negative = exact.numerator < 0n;
  const magnitude = exact.abs();
  const ten = new Rational(10);
  let exponent = magnitude.numerator.toString().length - magnitude.denominator.toString().length;
  while (magnitude.lessThan(ten.pow(exponent)))
    exponent -= 1;
  while (!magnitude.lessThan(ten.pow(exponent + 1)))
    exponent += 1;
  const scaled = magnitude.divide(ten.pow(exponent - significant + 1));
  let units = BigInt(scaled.round("half-even"));
  if (units === 10n ** BigInt(significant)) {
    units /= 10n;
    exponent += 1;
  }
  const text = units.toString();
  const mantissa = `${text[0]}${text.length > 1 ? `.${text.slice(1).replace(/0+$/, "")}` : ""}`.replace(/\.$/, "");
  const rounded = !scaled.equals(new Rational(units)) ? "…" : "";
  return `${negative ? "-" : ""}${mantissa}${exponent === 0 ? "" : `_^${exponent}`}${rounded}`;
}
function formatRational(value, mode, digits, settings = {}) {
  const exact = value.toString();
  if (mode === "sci")
    return formatScientific(value, settings.sciDigits ?? 10);
  if (value.denominator === 1n)
    return exact;
  if (mode === "exact")
    return exact;
  const decimal = repeating(value, digits) ?? value.toDecimal(digits);
  if (mode === "decimal")
    return decimal;
  if (mode === "mixed")
    return value.toMixedString();
  if (mode === "cf")
    return value.toContinuedFractionString();
  return decimal === exact ? exact : `${exact} = ${decimal}`;
}
function roundedInterval(interval, places) {
  const scale = new Rational(10n ** BigInt(places));
  const lo = BigInt(interval.low.multiply(scale).floor());
  const hi = BigInt(interval.high.multiply(scale).ceil());
  const text = (n) => {
    const digits = (n < 0n ? -n : n).toString().padStart(places + 1, "0");
    const whole = digits.slice(0, digits.length - places);
    const fraction = digits.slice(digits.length - places);
    return `${n < 0n ? "-" : ""}${whole}${places ? `.${fraction}` : ""}`;
  };
  const a = text(lo);
  const b = text(hi);
  if (a === b)
    return a;
  let shared = 0;
  while (shared < a.length && a.length === b.length && a[shared] === b[shared])
    shared += 1;
  const point = a.indexOf(".");
  if (point === -1 || shared <= point + 1)
    return `${a}:${b}`;
  return `${a.slice(0, shared)}[${a.slice(shared)}:${b.slice(shared)}]`;
}
function formatValue(value, options = {}) {
  const { mode = "both", digits = 30, depth = 0, base = null } = options;
  const numeric = value instanceof Rational || value instanceof Integer || value instanceof RationalInterval;
  if (numeric && base && depth === 0) {
    const inner = formatValue(value, { ...options, base: null });
    return `${formatInBase(value, base)} = ${inner}`;
  }
  if (numeric && base)
    return formatInBase(value, base);
  if (value instanceof Rational)
    return formatRational(value, mode, digits, options);
  if (value instanceof Integer)
    return mode === "sci" ? formatScientific(value, options.sciDigits ?? 10) : value.toString();
  if (value instanceof RationalInterval && mode === "sci")
    return formatScientific(value, options.sciDigits ?? 10);
  if (value instanceof RationalInterval) {
    const exact = `${value.low.toString()}:${value.high.toString()}`;
    if (mode === "exact" || value.low.denominator === 1n && value.high.denominator === 1n)
      return exact;
    let decimal = null;
    try {
      decimal = plainDecimal(value.toRepeatingDecimal({ limit: digits }));
    } catch {}
    if (decimal === null || decimal.length > 2 * digits + 24) {
      const rounded = roundedInterval(value, digits);
      if (mode === "decimal" || exact.length > 2 * digits + 24)
        return rounded;
      return `${exact} ⊆ ${rounded}`;
    }
    if (mode === "decimal")
      return decimal;
    return decimal === exact ? exact : `${exact} = ${decimal}`;
  }
  if (value instanceof Refinement)
    return formatValue(value.exact(), options);
  if (isCore(value))
    return value.toString();
  if (value instanceof TaylorModel)
    return value.toString();
  if (value === undefined)
    return "undefined";
  if (value === null)
    return "null";
  if (typeof value === "string")
    return depth === 0 ? value : JSON.stringify(value);
  if (typeof value === "bigint")
    return `${value}n`;
  if (typeof value === "number")
    return Number.isInteger(value) || !Number.isFinite(value) ? String(value) : `${value} (inexact JS number; R\`…\` keeps it exact)`;
  if (typeof value === "function")
    return `[function ${value.name || "anonymous"}]`;
  if (typeof value === "symbol" || typeof value === "boolean")
    return String(value);
  if (depth > 3)
    return Array.isArray(value) ? "[…]" : "{…}";
  const inner = { ...options, mode: mode === "both" ? "exact" : mode, digits, depth: depth + 1 };
  if (Array.isArray(value))
    return `[${value.map((item) => formatValue(item, inner)).join(", ")}]`;
  if (value instanceof Map)
    return `Map {${[...value].map(([k, v]) => `${formatValue(k, inner)} => ${formatValue(v, inner)}`).join(", ")}}`;
  if (value instanceof Set)
    return `Set {${[...value].map((item) => formatValue(item, inner)).join(", ")}}`;
  if (value instanceof Error)
    return `${value.name}: ${value.message}`;
  if (shelfLibraries.get(value) === "shelf")
    return `[Ratmath: Core and the RatMath Shelf; help("shelf") lists the libraries]`;
  if (isShelfNamespace(value))
    return `[library ${shelfNameOf(value)}: ${Object.keys(value).length} names; help(${shelfNameOf(value)}) lists them]`;
  if (Object.getPrototypeOf(value) !== Object.prototype && typeof value.toString === "function" && value.toString !== Object.prototype.toString) {
    try {
      const text = value.toString();
      if (typeof text === "string")
        return text;
    } catch {}
  }
  const entries = Object.entries(value);
  return `{${entries.map(([k, v]) => `${k}: ${formatValue(v, inner)}`).join(", ")}}`;
}
function shelfNameOf(value) {
  return (typeof value === "function" ? value[SHELF_TAG] : shelfLibraries.get(value)) ?? "library";
}
var HELP_TEXT = `RatCalc is JavaScript with exact rational arithmetic.
Type any JavaScript; the last expression's value is shown.

Exact values with R (literals are spelled as in RiX):
  R\`1/3 + 1/6\`          -> 1/2          R\`1:2 + 3\`        -> 4:5 (interval)
  R\`1..2/3\`  mixed       R\`0.#3\` repeating   R\`1.2[3:6]\`  R\`1.5[+-0.01]\`
  R\`3.~7~15~1\` continued fraction -> 355/113    R\`2.5_^-2\` -> 1/40 (no E)
  R\`0xff.8\`  R\`0b0.#01\`  R\`0z[7]66\`  base prefixes; R.base(16)\`ff.8\`
  operators + - * / ^ ** ! !! :  and ( );  \${x} inserts a value exactly

JavaScript around R:
  let x = R\`2/3\`; R\`\${x}^2\`        declarations persist; ans = last result
  F = (n) => R\`1/\${n}\`; F(7)       functions are JavaScript functions
  sum(1, 10, i => R\`\${i}^2\`)  -> 385   product(1, 5, j => j) -> 120
  seq(0, 6, 2, k => R\`\${k}^3\`)  range(0, 1, R\`1/4\`)  sum([R\`1/2\`, R\`1/3\`])
  xs = range(1, 4); xs.sum() -> 10; xs.multiply(R\`1/2\`) -> [1/2, 1, 3/2, 2]
  xs.pow(-1).sum() -> 25/12; xs.filter(x => x.isEven()); exact(["1/2", 3]).max()

Display (all results):  display("both" | "exact" | "decimal" | "mixed" | "cf" | "sci")
  digits(n) decimal digits   sciDigits(n) significant digits
  base(16) / hex() / bin() / oct() show results in a base too; dec() or base(10) to stop
One value:  hex(x) bin(x) oct(x) inBase(x, 7) cf(x) mix(x) deci(x, 40) sci(x, 6)
Methods:    help(x) lists what a value can do, e.g. help(R\`355/113\`)
            x.convergents()  x.bestApproximation(100)  x.toContinuedFraction()
Shelf:      every RatMath Shelf library by name: linalg, stats, symbolic, numtheory, ...
            linalg.det([[1, 2], [3, 4]])  numtheory.factor(360)  help("shelf"), help(linalg)
Certified:  A.exp(R\`1/3\`)  A.sin(R\`-1:1\`)  A.integral(t => A.exp(A.sin(t)), 0, 1)
            proven enclosures and Taylor models (@ratmath/analytic); help("analytic")
Commands:   help() vars() clear()   (terminal: .help .vars .clear .exit)
JavaScript numbers like 0.1 are inexact; results that are plain numbers say so.`;
var ANALYTIC_HELP = `Certified functions: A (@ratmath/analytic at 30 digits)
Every answer is a rational interval proven to contain the true value. Long
intervals display rounded outward (1.2[3:6] means 1.23:1.26); display("exact")
shows the exact endpoints.

Values:   A.exp A.log A.log1p A.sqrt A.sin A.cos A.tan A.atan A.sinh A.cosh A.tanh
  A.exp(R\`1/3\`)       -> 1.39561242508608952862812531960[2:3]   (= ...602:...603)
  A.sin(R\`-1:1\`)      -> about -0.8415:0.8415 (the true range, not the naive ±1.18)
  A.log(R\`0:1\`)       -> AnalyticError: the argument must stay above 0
  A.pi  A.e            30-digit intervals;  deci(A.pi, 40) shows more of one
  B = analytic({ digits: 60 }); B.atan(R\`1/5\`)    another precision (or { bits, order })

Taylor models: a polynomial in (x - centre) with exact coefficients plus a
certified remainder that holds on the whole domain.
  m = A.model(x => A.exp(A.sin(x)), R\`0:1\`)   inside, x is a model: use methods
  m.at(R\`1/3\`)  m.range()  m.integral()  m.integrate()  m.describe()
  m.coefficients  m.remainder
  A.model(x => A.atan(x).divide(x.add(1)), R\`0:1\`).describe()
  Model arithmetic: .add .subtract .multiply .divide .negate .pow(n); numbers mix in.

Integrals and ranges (split into pieces, each a model):
  A.integral(x => A.exp(A.sin(x)), 0, 1)       -> 1.631869608418051[16...:53...]
  A.integral(t => A.exp(t.multiply(t).negate()), 0, 1, { pieces: 8 })  -> 0.746824132812427025[33...:46...]
  A.range(x => x.multiply(A.cos(x)), R\`0:3\`)

Your own power series, with a rule that bounds the tail:
  s = A.series(R\`-1/2:1/2\`, { centre: 0, coefficient: k => R\`1/2^\${k}\`, rule: "ratio", q: R\`1/4\` })
  s.at(R\`1/4\`)   (the sum is 2/(2 - x))
  rules: "lagrange" (M bounds the next derivative), "ratio" (q < 1), "alternating",
  "explicit" (error). ratio and alternating are checked on the next 32 terms.

Hypotheses that fail (log near 0, a point outside a model's domain, a divisor whose
range contains 0) raise AnalyticError with the reason, never an unproven value.`;
var SHELF_BLURBS = {
  algebraic: "exact algebraic numbers, polynomial roots and factoring, number fields",
  analytic: "certified functions, Taylor models, integrals, series, ODEs, Fourier",
  discrete: "graphs, combinatorics, recurrences, linear programming, games, voting",
  logic: "propositional and first-order logic, proofs, automata, Turing machines",
  structures: "groups, rings, several-variable polynomials, Gröbner bases, Galois",
  linalg: "exact matrices: det, inverse, solve, eigenvalues, decompositions",
  numtheory: "primes, factoring, congruences, continued fractions, class groups, p-adics",
  geo: "Euclidean, spherical, hyperbolic, projective and finite geometries; proofs",
  complex: "exact complex numbers, Möbius maps, contours, quaternions (complex.cayley)",
  chaos: "iterated maps, bifurcations, flows, fractals, cellular automata",
  stats: "datasets, distributions, tests, regression, seeded simulation",
  symbolic: "expressions: simplify, solve, differentiate, integrate, limits, sums",
  graphics: "exact plots as SVG and text: functions, curves, regions, charts",
  finance: "interest, annuities, loans, bonds, portfolios, scenario simulation"
};
var SHELF_HELP = `The RatMath Shelf: every library is a name in RatCalc.
Call its functions with dot notation, e.g. linalg.det(...); help(linalg) lists
one library's names. Ratmath is the whole bundle (Core + Shelf) as one object.

${SHELF_NAMES.map((name) => `  ${name.padEnd(11)}${SHELF_BLURBS[name] ?? ""}`).join(`
`)}

Examples:
  M = [[1, 2], [3, 4]]; linalg.det(M)                -> -2
  linalg.inverse([[2, 1], [1, 2]])                   exact inverse
  linalg.det(M).quick                                the float preview of a refining answer
  numtheory.factor(360)                              prime factorisation
  symbolic.simplify("(x^2 - 1)/(x - 1)")             -> x + 1
  stats.mean([1, 2, 3, 4])                           -> 5/2
  analytic({ digits: 60 }) still makes a certified scope; A is the 30-digit one.
Docs: https://ratmath.com/<library>/  (for instance https://ratmath.com/linalg/)`;
function describeLibrary(library, name) {
  const keys = Object.keys(library).filter((key) => key !== "default").sort();
  const classes = keys.filter((key) => typeof library[key] === "function" && /^[A-Z]/.test(key));
  const functions = keys.filter((key) => typeof library[key] === "function" && !/^[A-Z]/.test(key));
  const values = keys.filter((key) => typeof library[key] !== "function");
  const wrap = (list) => {
    const lines = [];
    let line = "";
    for (const key of list) {
      if (line && line.length + key.length + 2 > 76) {
        lines.push(`    ${line},`);
        line = "";
      }
      line = line ? `${line}, ${key}` : key;
    }
    if (line)
      lines.push(`    ${line}`);
    return lines.join(`
`);
  };
  return [
    `${name}: ${SHELF_BLURBS[name] ?? "a RatMath Shelf library"}`,
    `  docs: https://ratmath.com/${name}/`,
    classes.length ? `  types:
${wrap(classes)}` : null,
    functions.length ? `  functions:
${wrap(functions)}` : null,
    values.length ? `  values:
${wrap(values)}` : null,
    name === "analytic" ? '  analytic(options) also makes a certified scope like A; help("analytic") shows A.' : null
  ].filter(Boolean).join(`
`);
}
var METHOD_NOTES = {
  ExactList: [
    ["sum(fn?) / product(fn?)", "range(1, 4).sum() -> 10, .product() -> 24"],
    ["add/subtract/multiply/divide(c)", "range(1, 4).multiply(R`1/2`) -> [1/2, 1, 3/2, 2]; c may be a same-length list"],
    ["pow(n)", "range(1, 4).pow(-1) -> [1, 1/2, 1/3, 1/4]"],
    ["min() / max()", 'exact(["1/2", -3]).min() -> -3'],
    ["map/filter/slice/reduce/...", "every Array method; map, filter and slice keep ExactList"]
  ],
  Integer: [
    ["add/subtract/multiply/divide(y)", "exact arithmetic (divide gives a Rational)"],
    ["pow(n)", "R`2`.pow(10) -> 1024"],
    ["factorial() / doubleFactorial()", "R`5`.factorial() -> 120"],
    ["gcd(y) / lcm(y)", "R`12`.gcd(R`18`) -> 6"],
    ["floorDivide(y) / floorModulo(y) / divmod(y)", "floor quotient and remainder"],
    ["modulo(y)", "truncated remainder (sign of the dividend)"],
    ["isEven() / isOdd() / sign() / abs()", ""],
    ["toBase(BaseSystem.fromBase(2))", "digits in another base; or bin(x), hex(x)"],
    ["toRational() / toNumber()", "conversions (toNumber is inexact)"]
  ],
  Rational: [
    ["numerator / denominator", "bigint parts"],
    ["add/subtract/multiply/divide(y), pow(n)", "exact arithmetic"],
    ["toContinuedFraction() / toContinuedFractionString()", "R`355/113` -> [3, 7, 16] / 3.~7~16"],
    ["convergents() / getConvergent(n)", "R`355/113`.convergents() -> [3, 22/7, 355/113]"],
    ["bestApproximation(maxDen) / bestConvergent(maxDen)", "R`314159/100000`.bestApproximation(100) -> 311/99"],
    ["approximationError(target)", "distance to another value"],
    ["toRepeatingDecimal() / toDecimal(n)", "0.#142857 / truncated digits"],
    ["toRepeatingBase(system) / toBase(system)", "other bases; or hex(x), inBase(x, 7)"],
    ["toMixedString()", "R`22/7` -> 3..1/7"],
    ["floor() / ceil() / round(mode) / roundTo(places)", "rounding (bigint results)"],
    ["E(n)", "multiply by 10^n"],
    ["reciprocal() / negate() / abs()", ""]
  ],
  RationalInterval: [
    ["low / high", "endpoints"],
    ["add/subtract/multiply/divide(y), pow(n), mpow(n)", "interval arithmetic; mpow multiplies copies"],
    ["midpoint() / mediant()", "R`1:3`.midpoint() -> 2"],
    ["shortestDecimal()", "R`1/3:1/2`.shortestDecimal() -> 2/5"],
    ["contains(x) / containsValue(x) / overlaps(y)", "membership and overlap"],
    ["intersection(y) / union(y)", ""],
    ["relativeMidDecimalInterval() / compactedDecimalInterval()", "decimal interval text"],
    ["toRepeatingDecimal() / toMixedString()", ""]
  ]
};
function describeMethods(value) {
  const type = value?.constructor?.name;
  const notes = METHOD_NOTES[type];
  const names = new Set;
  for (let proto = Object.getPrototypeOf(value ?? {});proto && proto !== Object.prototype; proto = Object.getPrototypeOf(proto)) {
    for (const name of Object.getOwnPropertyNames(proto)) {
      if (name !== "constructor" && !name.startsWith("_") && typeof Object.getOwnPropertyDescriptor(proto, name)?.value === "function")
        names.add(name);
    }
  }
  const all = [...names].sort();
  if (!notes)
    return all.length ? `${type ?? typeof value} methods: ${all.join(", ")}` : `${formatValue(value)} has no methods`;
  const width = Math.max(...notes.map(([name]) => name.length));
  return [`${type} ${formatValue(value, { mode: "exact" })}`, ...notes.map(([name, note]) => `  .${name.padEnd(width)}  ${note}`), `All methods: ${all.join(", ")}`].join(`
`);
}
function createSession(options = {}) {
  const settings = { mode: "both", digits: 30, sciDigits: 10, base: null };
  const variables = new Map;
  const blocked = new Set([...BLOCKED, ...options.blocked ?? []]);
  const actions = { clear: options.onClear ?? (() => {}) };
  let shelfLoading = Boolean(options.shelfLoading);
  const shelfMissing = (name) => new ReferenceError(shelfLoading ? `${name} is still loading (the RatMath Shelf); try again in a moment` : `${name} needs the RatMath Shelf, which this calculator was started without`);
  const builtins = {
    ...exports_core,
    R: R2,
    help: (...args) => {
      if (!args.length)
        return HELP_TEXT;
      if (args[0] === "analytic" || args[0] === builtins.A)
        return ANALYTIC_HELP;
      if (args[0] === "shelf" || args[0] === "Ratmath" || args[0] && args[0] === builtins.Ratmath)
        return SHELF_HELP;
      if (isShelfNamespace(args[0])) {
        const name = shelfNameOf(args[0]);
        return describeLibrary(name === "analytic" ? builtins.Ratmath.analytic : args[0], name);
      }
      if (typeof args[0] === "string" && SHELF_NAMES.includes(args[0])) {
        if (!builtins.Ratmath)
          return shelfMissing(args[0]).message;
        return describeLibrary(builtins.Ratmath[args[0]], args[0]);
      }
      if (args[0] instanceof TaylorModel)
        return `${args[0].describe()}

${describeMethods(args[0])}`;
      return describeMethods(args[0]);
    },
    A: createScope({ digits: 30 }),
    analytic: (options = {}) => createScope(options),
    display(mode) {
      if (mode === undefined)
        return settings.mode;
      if (!DISPLAY_MODES.includes(mode))
        throw new Error(`display mode must be one of ${DISPLAY_MODES.join(", ")}`);
      settings.mode = mode;
      return `display ${mode}`;
    },
    sciDigits(n) {
      if (n === undefined)
        return settings.sciDigits;
      if (!Number.isSafeInteger(n) || n < 1 || n > 1000)
        throw new Error("sciDigits(n) needs a whole number from 1 to 1000");
      settings.sciDigits = n;
      return `sciDigits ${n}`;
    },
    base(radix) {
      if (radix === undefined)
        return settings.base ? `base ${settings.base.base}` : "base 10";
      const system = baseSystemOf(radix);
      settings.base = system.base === 10 && radix !== undefined && typeof radix !== "string" ? null : system;
      return settings.base ? `base ${system.base}` : "base 10";
    },
    hex: (...args) => args.length ? formatInBase(args[0], 16) : builtins.base(16),
    bin: (...args) => args.length ? formatInBase(args[0], 2) : builtins.base(2),
    oct: (...args) => args.length ? formatInBase(args[0], 8) : builtins.base(8),
    dec: (...args) => args.length ? formatValue(args[0], { ...settings, mode: "decimal", base: null }) : builtins.base(10),
    inBase: (value, radix) => formatInBase(value, radix),
    cf: (value) => (value instanceof Integer ? value.toRational() : value).toContinuedFractionString(),
    mix: (value) => value.toMixedString(),
    deci: (value, n = settings.digits) => formatValue(value, { ...settings, mode: "decimal", digits: n, base: null }),
    sci: (value, n = settings.sciDigits) => formatScientific(value, n),
    digits(n) {
      if (n === undefined)
        return settings.digits;
      if (!Number.isSafeInteger(n) || n < 1 || n > 1e4)
        throw new Error("digits(n) needs a whole number from 1 to 10000");
      settings.digits = n;
      return `digits ${n}`;
    },
    vars: () => [...variables.keys()].filter((name) => name !== "ans").map((name) => `${name} = ${formatValue(variables.get(name), settings)}`).join(`
`) || "(no variables)",
    clear() {
      variables.clear();
      actions.clear();
      return "cleared";
    },
    show: (value) => formatValue(value, settings)
  };
  const scope = new Proxy(variables, {
    has(_target, name) {
      if (typeof name !== "string")
        return false;
      if (name === "eval" || name === "__ratcalcSource")
        return false;
      if (blocked.has(name) || variables.has(name) || Object.hasOwn(builtins, name) || SHELF_GLOBALS.has(name))
        return true;
      return !(name in globalThis);
    },
    get(_target, name) {
      if (name === Symbol.unscopables)
        return;
      if (blocked.has(name))
        throw new ReferenceError(`${String(name)} is not available in RatCalc`);
      if (variables.has(name))
        return variables.get(name);
      if (Object.hasOwn(builtins, name))
        return builtins[name];
      if (SHELF_GLOBALS.has(name))
        throw shelfMissing(name);
      throw new ReferenceError(`${String(name)} is not defined`);
    },
    set(_target, name, value) {
      if (blocked.has(name))
        throw new ReferenceError(`${String(name)} is not available in RatCalc`);
      variables.set(name, value);
      return true;
    },
    deleteProperty(_target, name) {
      return variables.delete(name);
    }
  });
  const run = new Function("__ratcalcScope", "__ratcalcSource", "with (__ratcalcScope) { return eval(__ratcalcSource); }");
  function evaluate(source) {
    const code = String(source ?? "");
    try {
      if (/\bimport\s*[(\s{*]|\bimport\.meta\b|\bexport\s/.test(code.replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g, ""))) {
        throw new SyntaxError("import and export are not available in RatCalc");
      }
      const value = run(scope, rewriteDeclarations(code));
      if (value !== undefined)
        variables.set("ans", value);
      return { ok: true, value, text: formatValue(value, settings) };
    } catch (error) {
      const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
      return { ok: false, error, text: message };
    }
  }
  function useShelf(shelf) {
    Object.assign(builtins, shelfBuiltins(shelf));
    shelfLoading = false;
  }
  function shelfFailed() {
    shelfLoading = false;
  }
  if (options.shelf)
    useShelf(options.shelf);
  return { evaluate, settings, variables, useShelf, shelfFailed, format: (value) => formatValue(value, settings) };
}

// src/IntervalVisualization.js
class IntervalVisualization {
  constructor(container, options = {}) {
    this.container = container;
    this.width = options.width || 800;
    this.height = options.height || 250;
    this.margin = options.margin || { top: 60, right: 60, bottom: 80, left: 60 };
    this.plotWidth = this.width - this.margin.left - this.margin.right;
    this.plotHeight = this.height - this.margin.top - this.margin.bottom;
    this.intervals = [];
    this.range = { min: new Rational2(-10), max: new Rational2(10) };
    this.autoRange = true;
    this.dragStepSize = new Rational2(1, 10);
    this.selectedIntervalId = null;
    this.selectedEndpoint = null;
    this.selectableElements = [];
    this.recentlyDragged = false;
    this.colors = ["#2563eb", "#dc2626", "#059669", "#d97706", "#7c3aed"];
    this.colorIndex = 0;
    this.initializeSVG();
  }
  initializeSVG() {
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.svg.setAttribute("width", this.width);
    this.svg.setAttribute("height", this.height);
    this.svg.setAttribute("viewBox", `0 0 ${this.width} ${this.height}`);
    this.svg.style.border = "1px solid #e5e7eb";
    this.svg.style.borderRadius = "8px";
    this.svg.style.background = "white";
    this.svg.style.minWidth = `${this.width}px`;
    this.svg.style.display = "block";
    this.plotGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.plotGroup.setAttribute("transform", `translate(${this.margin.left}, ${this.margin.top})`);
    this.svg.appendChild(this.plotGroup);
    this.axisGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.plotGroup.appendChild(this.axisGroup);
    this.intervalsGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.plotGroup.appendChild(this.intervalsGroup);
    this.tooltip = document.createElement("div");
    this.tooltip.style.position = "absolute";
    this.tooltip.style.background = "rgba(0, 0, 0, 0.8)";
    this.tooltip.style.color = "white";
    this.tooltip.style.padding = "8px 12px";
    this.tooltip.style.borderRadius = "4px";
    this.tooltip.style.fontSize = "12px";
    this.tooltip.style.pointerEvents = "none";
    this.tooltip.style.opacity = "0";
    this.tooltip.style.transition = "opacity 0.2s";
    this.tooltip.style.zIndex = "1000";
    document.body.appendChild(this.tooltip);
    this.container.appendChild(this.svg);
    this.renderAxis();
  }
  xScale(value) {
    const range = this.range.max.subtract(this.range.min);
    const position = value.subtract(this.range.min);
    return position.toDecimal() / range.toDecimal() * this.plotWidth;
  }
  updateRange() {
    if (!this.autoRange || this.intervals.length === 0)
      return;
    let min = null;
    let max = null;
    for (const intervalData of this.intervals) {
      const interval = intervalData.interval;
      if (min === null || interval.low.lessThan(min)) {
        min = interval.low;
      }
      if (max === null || interval.high.greaterThan(max)) {
        max = interval.high;
      }
    }
    if (min !== null && max !== null) {
      const range = max.subtract(min);
      const padding = range.multiply(new Rational2(1, 20));
      const minPadding = new Rational2(1, 2);
      const actualPadding = padding.lessThan(minPadding) ? minPadding : padding;
      this.range.min = min.subtract(actualPadding);
      this.range.max = max.add(actualPadding);
    }
  }
  renderAxis() {
    this.axisGroup.innerHTML = "";
    const axisLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisLine.setAttribute("x1", 0);
    axisLine.setAttribute("y1", this.plotHeight / 2);
    axisLine.setAttribute("x2", this.plotWidth);
    axisLine.setAttribute("y2", this.plotHeight / 2);
    axisLine.setAttribute("stroke", "#374151");
    axisLine.setAttribute("stroke-width", "2");
    this.axisGroup.appendChild(axisLine);
    this.generateTicks();
  }
  generateTicks() {
    const range = this.range.max.subtract(this.range.min);
    const rangeDecimal = parseFloat(range.toDecimal());
    let tickSpacing;
    if (rangeDecimal <= 2) {
      tickSpacing = new Rational2(1, 4);
    } else if (rangeDecimal <= 10) {
      tickSpacing = new Rational2(1);
    } else if (rangeDecimal <= 50) {
      tickSpacing = new Rational2(5);
    } else {
      tickSpacing = new Rational2(10);
    }
    const minDivided = this.range.min.divide(tickSpacing);
    const firstTickMultiplier = new Rational2(Math.ceil(parseFloat(minDivided.toDecimal())));
    const firstTick = firstTickMultiplier.multiply(tickSpacing);
    let currentTick = firstTick;
    while (currentTick.lessThanOrEqual(this.range.max)) {
      const x = this.xScale(currentTick);
      const tick = document.createElementNS("http://www.w3.org/2000/svg", "line");
      tick.setAttribute("x1", x);
      tick.setAttribute("y1", this.plotHeight / 2 - 8);
      tick.setAttribute("x2", x);
      tick.setAttribute("y2", this.plotHeight / 2 + 8);
      tick.setAttribute("stroke", "#374151");
      tick.setAttribute("stroke-width", "1");
      this.axisGroup.appendChild(tick);
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", x);
      label.setAttribute("y", this.plotHeight / 2 + 25);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "12");
      label.setAttribute("font-family", "monospace");
      label.setAttribute("fill", "#374151");
      const labelText = this.formatTickLabel(currentTick);
      label.textContent = labelText;
      this.axisGroup.appendChild(label);
      currentTick = currentTick.add(tickSpacing);
    }
  }
  formatTickLabel(rational) {
    const decimal = rational.toDecimal();
    if (decimal.length <= 4 && !decimal.includes("...")) {
      return decimal;
    } else {
      return rational.toString();
    }
  }
  addInterval(interval, options = {}) {
    let color = options.color || this.colors[this.colorIndex % this.colors.length];
    if (!options.draggable && !options.isResult) {
      color = this.makePaleColor(color);
    }
    const intervalData = {
      interval,
      color,
      label: options.label ?? `Interval ${this.intervals.length + 1}`,
      id: options.id || `interval_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      draggable: options.draggable !== false,
      isResult: options.isResult || false
    };
    this.intervals.push(intervalData);
    this.colorIndex++;
    this.updateRange();
    this.renderAxis();
    this.renderIntervals();
    return intervalData.id;
  }
  removeInterval(id) {
    this.intervals = this.intervals.filter((interval) => interval.id !== id);
    this.updateRange();
    this.renderAxis();
    this.renderIntervals();
  }
  clearIntervals() {
    this.intervals = [];
    this.colorIndex = 0;
    this.updateRange();
    this.renderAxis();
    this.renderIntervals();
  }
  renderIntervals() {
    const wasSelected = this.selectedIntervalId;
    const wasSelectedEndpoint = this.selectedEndpoint;
    this.intervalsGroup.innerHTML = "";
    this.selectableElements = [];
    this.intervals.forEach((intervalData, index) => {
      this.renderInterval(intervalData, index);
    });
    if (!wasSelected && this.selectableElements.length > 0) {
      const firstInputElement = this.selectableElements.find((sel) => sel.endpointType === "left" && this.intervals.find((iv) => iv.id === sel.intervalId)?.draggable);
      if (firstInputElement) {
        setTimeout(() => {
          this.selectElement(firstInputElement.intervalId, firstInputElement.endpointType);
        }, 0);
      }
    } else if (wasSelected && wasSelectedEndpoint) {
      setTimeout(() => {
        this.selectElement(wasSelected, wasSelectedEndpoint);
      }, 0);
    }
  }
  renderInterval(intervalData, index) {
    const { interval, color, label, id, draggable, isResult } = intervalData;
    const operandIndex = this.intervals.filter((iv, i) => i < index && !iv.isResult).length;
    const resultIndex = this.intervals.filter((iv, i) => i < index && iv.isResult).length;
    const y = isResult ? this.plotHeight / 2 + 45 + resultIndex * 30 : this.plotHeight / 2 - 15 - operandIndex * 30;
    const intervalGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    intervalGroup.setAttribute("data-interval-id", id);
    const x1 = this.xScale(interval.low);
    const x2 = this.xScale(interval.high);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y);
    line.setAttribute("stroke", color);
    line.setAttribute("stroke-width", "4");
    line.setAttribute("stroke-linecap", "round");
    if (draggable) {
      line.style.cursor = "move";
    }
    intervalGroup.appendChild(line);
    const leftPoint = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    leftPoint.setAttribute("cx", x1);
    leftPoint.setAttribute("cy", y);
    leftPoint.setAttribute("r", "6");
    leftPoint.setAttribute("fill", color);
    leftPoint.setAttribute("stroke", "white");
    leftPoint.setAttribute("stroke-width", "2");
    if (draggable) {
      leftPoint.style.cursor = "ew-resize";
      leftPoint.setAttribute("data-endpoint", "low");
    }
    intervalGroup.appendChild(leftPoint);
    const rightPoint = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    rightPoint.setAttribute("cx", x2);
    rightPoint.setAttribute("cy", y);
    rightPoint.setAttribute("r", "6");
    rightPoint.setAttribute("fill", color);
    rightPoint.setAttribute("stroke", "white");
    rightPoint.setAttribute("stroke-width", "2");
    if (draggable) {
      rightPoint.style.cursor = "ew-resize";
      rightPoint.setAttribute("data-endpoint", "high");
    }
    intervalGroup.appendChild(rightPoint);
    const labelText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    labelText.setAttribute("x", (x1 + x2) / 2);
    labelText.setAttribute("y", isResult ? y + 25 : y - 15);
    labelText.setAttribute("text-anchor", "middle");
    labelText.setAttribute("font-size", "12");
    labelText.setAttribute("font-family", "monospace");
    labelText.setAttribute("fill", color);
    labelText.setAttribute("font-weight", "bold");
    labelText.setAttribute("class", "interval-label");
    labelText.textContent = label || `${interval.low.toString()}:${interval.high.toString()}`;
    intervalGroup.appendChild(labelText);
    this.addTooltipHandlers(intervalGroup, intervalData);
    if (draggable) {
      this.addInteractionHandlers(intervalGroup, intervalData);
    }
    this.intervalsGroup.appendChild(intervalGroup);
  }
  updateIntervalLabel(intervalData) {
    const labelElement = this.svg.querySelector(`g[data-interval-id="${intervalData.id}"] .interval-label`);
    if (labelElement) {
      const range = `${intervalData.interval.low.toString()}:${intervalData.interval.high.toString()}`;
      const originalLabel = intervalData.label.split(" [")[0];
      labelElement.textContent = originalLabel ? `${originalLabel} [${range}]` : range;
    }
  }
  addTooltipHandlers(element, intervalData) {
    const showTooltip = (e) => {
      const { interval, label } = intervalData;
      const content = `${label || "Interval"}<br/>Range: [${interval.low.toString()}, ${interval.high.toString()}]<br/>Width: ${interval.high.subtract(interval.low).toString()}`;
      this.tooltip.innerHTML = content;
      this.tooltip.style.opacity = "1";
      this.tooltip.style.left = e.pageX + 10 + "px";
      this.tooltip.style.top = e.pageY - 10 + "px";
    };
    const hideTooltip = () => {
      this.tooltip.style.opacity = "0";
    };
    element.addEventListener("mouseenter", showTooltip);
    element.addEventListener("mouseleave", hideTooltip);
    element.addEventListener("mousemove", showTooltip);
  }
  addInteractionHandlers(intervalGroup, intervalData) {
    const line = intervalGroup.querySelector("line");
    const leftPoint = intervalGroup.querySelector('[data-endpoint="low"]');
    const rightPoint = intervalGroup.querySelector('[data-endpoint="high"]');
    this.setupElementInteraction(leftPoint, intervalData, "left");
    this.setupElementInteraction(line, intervalData, "interval");
    this.setupElementInteraction(rightPoint, intervalData, "right");
  }
  setupElementInteraction(element, intervalData, endpointType) {
    if (!element)
      return;
    element.setAttribute("tabindex", "0");
    element.style.outline = "none";
    element.dataset.intervalId = intervalData.id;
    element.dataset.endpointType = endpointType;
    this.selectableElements.push({
      element,
      intervalId: intervalData.id,
      endpointType
    });
    let isDragging = false;
    let dragStartX = 0;
    let dragStartMouseX = 0;
    let hasDragged = false;
    let initialLow = null;
    let initialHigh = null;
    element.addEventListener("mousedown", (e) => {
      isDragging = true;
      dragStartMouseX = e.clientX;
      hasDragged = false;
      e.preventDefault();
      this.tooltip.style.opacity = "0";
      if (endpointType === "interval") {
        initialLow = intervalData.interval.low;
        initialHigh = intervalData.interval.high;
      } else if (endpointType === "left") {
        const rect = this.svg.getBoundingClientRect();
        dragStartX = this.xScale(intervalData.interval.low) + this.margin.left + rect.left;
      } else if (endpointType === "right") {
        const rect = this.svg.getBoundingClientRect();
        dragStartX = this.xScale(intervalData.interval.high) + this.margin.left + rect.left;
      }
      this.selectElement(intervalData.id, endpointType);
    });
    const handleMouseMove = (e) => {
      if (!isDragging)
        return;
      this.tooltip.style.opacity = "0";
      const dragDistance = Math.abs(e.clientX - dragStartMouseX);
      if (dragDistance > 3) {
        hasDragged = true;
        if (endpointType === "interval") {
          this.performIntervalDrag(e, intervalData, dragStartMouseX, initialLow, initialHigh);
        } else {
          this.performEndpointDrag(e, intervalData, endpointType);
        }
      }
    };
    const handleMouseUp = (e) => {
      if (isDragging) {
        isDragging = false;
        if (hasDragged) {
          this.adjustRangeAfterDrag(intervalData);
        }
        initialLow = null;
        initialHigh = null;
        if (!hasDragged) {}
      }
    };
    element.addEventListener("focus", () => {
      this.selectElement(intervalData.id, endpointType);
    });
    element.addEventListener("keydown", (e) => {
      if (this.selectedIntervalId === intervalData.id && this.selectedEndpoint === endpointType) {
        this.handleEndpointKeydown(e, intervalData.id, endpointType);
      }
    });
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  }
  performIntervalDrag(e, intervalData, dragStartMouseX, initialLow, initialHigh) {
    const totalDragDistance = e.clientX - dragStartMouseX;
    const range = this.range.max.subtract(this.range.min);
    const dragValueNumerator = totalDragDistance;
    const dragValueDenominator = this.plotWidth;
    const pixelRatio = new Rational2(dragValueNumerator, dragValueDenominator);
    const dragValue = range.multiply(pixelRatio);
    const quantizedDragValue = this.quantizeValue(dragValue);
    const newLow = initialLow.add(quantizedDragValue);
    const newHigh = initialHigh.add(quantizedDragValue);
    intervalData.interval = new RationalInterval2(newLow, newHigh);
    this.updateIntervalAfterChange(intervalData, this.intervals.length === 1);
  }
  adjustRangeAfterDrag(intervalData) {
    const interval = intervalData.interval;
    const currentRange = this.range.max.subtract(this.range.min);
    const leftPosition = this.xScale(interval.low);
    const rightPosition = this.xScale(interval.high);
    const margin = this.plotWidth * 0.1;
    if (leftPosition < margin || rightPosition > this.plotWidth - margin || leftPosition < 0 || rightPosition > this.plotWidth) {
      if (this.intervals.length === 1) {
        const intervalCenter = interval.low.add(interval.high).divide(new Rational2(2));
        const halfRange = currentRange.divide(new Rational2(2));
        this.range.min = intervalCenter.subtract(halfRange);
        this.range.max = intervalCenter.add(halfRange);
      } else {
        this.updateRange();
      }
      this.renderAxis();
      this.renderIntervals();
    }
  }
  performEndpointDrag(e, intervalData, endpointType) {
    const rect = this.svg.getBoundingClientRect();
    const x = e.clientX - rect.left - this.margin.left;
    const newRange = this.range.max.subtract(this.range.min);
    const positionRatio = Math.max(0, Math.min(1, x / this.plotWidth));
    const position = new Rational2(positionRatio.toString());
    const rawValue = this.range.min.add(newRange.multiply(position));
    const newValue = this.quantizeValue(rawValue);
    if (endpointType === "left") {
      if (newValue.lessThanOrEqual(intervalData.interval.high)) {
        intervalData.interval = new RationalInterval2(newValue, intervalData.interval.high);
      }
    } else if (endpointType === "right") {
      if (newValue.greaterThanOrEqual(intervalData.interval.low)) {
        intervalData.interval = new RationalInterval2(intervalData.interval.low, newValue);
      }
    }
    this.updateIntervalAfterChange(intervalData, this.intervals.length === 1);
  }
  selectElement(intervalId, endpointType) {
    this.clearSelection();
    this.selectedIntervalId = intervalId;
    this.selectedEndpoint = endpointType;
    const element = this.findSelectableElement(intervalId, endpointType);
    if (element) {
      if (endpointType === "left" || endpointType === "right") {
        element.style.filter = "drop-shadow(0 0 8px rgba(37, 99, 235, 0.9))";
        element.style.strokeWidth = "3";
      } else {
        const intervalGroup = element.closest("g[data-interval-id]");
        if (intervalGroup) {
          intervalGroup.style.filter = "drop-shadow(0 0 5px rgba(37, 99, 235, 0.7))";
        }
      }
      element.focus();
    }
  }
  clearSelection() {
    if (this.selectedIntervalId && this.selectedEndpoint) {
      const element = this.findSelectableElement(this.selectedIntervalId, this.selectedEndpoint);
      if (element) {
        if (this.selectedEndpoint === "left" || this.selectedEndpoint === "right") {
          element.style.filter = "none";
          element.style.strokeWidth = "2";
        } else {
          const intervalGroup = element.closest("g[data-interval-id]");
          if (intervalGroup) {
            intervalGroup.style.filter = "none";
          }
        }
      }
    }
  }
  findSelectableElement(intervalId, endpointType) {
    return this.selectableElements.find((sel) => sel.intervalId === intervalId && sel.endpointType === endpointType)?.element;
  }
  handleEndpointKeydown(e, intervalId, endpointType) {
    const intervalData = this.intervals.find((iv) => iv.id === intervalId);
    if (!intervalData || !intervalData.draggable)
      return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      const stepSize = this.dragStepSize;
      const direction = e.key === "ArrowLeft" ? -1 : 1;
      const stepValue = stepSize.multiply(new Rational2(direction));
      if (endpointType === "left") {
        const newLow = intervalData.interval.low.add(stepValue);
        if (newLow.lessThanOrEqual(intervalData.interval.high)) {
          intervalData.interval = new RationalInterval2(newLow, intervalData.interval.high);
          this.updateIntervalAfterChange(intervalData);
        }
      } else if (endpointType === "right") {
        const newHigh = intervalData.interval.high.add(stepValue);
        if (newHigh.greaterThanOrEqual(intervalData.interval.low)) {
          intervalData.interval = new RationalInterval2(intervalData.interval.low, newHigh);
          this.updateIntervalAfterChange(intervalData);
        }
      } else if (endpointType === "interval") {
        const newLow = intervalData.interval.low.add(stepValue);
        const newHigh = intervalData.interval.high.add(stepValue);
        intervalData.interval = new RationalInterval2(newLow, newHigh);
        this.updateIntervalAfterChange(intervalData);
      }
    } else if (e.key === "Tab") {
      this.handleTabNavigation(e, intervalId, endpointType);
    }
  }
  handleTabNavigation(e, intervalId, endpointType) {
    const currentIndex = this.selectableElements.findIndex((sel) => sel.intervalId === intervalId && sel.endpointType === endpointType);
    if (currentIndex === -1)
      return;
    let targetIndex;
    if (e.shiftKey) {
      targetIndex = currentIndex > 0 ? currentIndex - 1 : this.selectableElements.length - 1;
    } else {
      targetIndex = currentIndex < this.selectableElements.length - 1 ? currentIndex + 1 : 0;
    }
    const targetElement = this.selectableElements[targetIndex];
    if (targetElement) {
      e.preventDefault();
      this.selectElement(targetElement.intervalId, targetElement.endpointType);
    }
  }
  makePaleColor(color) {
    const colorMap = {
      "#2563eb": "#93c5fd",
      "#dc2626": "#fca5a5",
      "#059669": "#86efac",
      "#d97706": "#fcd34d",
      "#7c3aed": "#c4b5fd"
    };
    return colorMap[color] || color;
  }
  formatRationalAsMixed(rational) {
    if (rational.toMixed) {
      try {
        return rational.toMixed();
      } catch (e) {
        return rational.toString();
      }
    } else {
      try {
        const numeratorStr = rational.toString();
        if (numeratorStr.includes("/")) {
          const [num, den] = numeratorStr.split("/");
          const numerator = BigInt(num);
          const denominator = BigInt(den);
          if (denominator === 1n) {
            return numerator.toString();
          }
          const wholePart = numerator / denominator;
          const remainder = numerator % denominator;
          if (wholePart === 0n) {
            return `${remainder}/${denominator}`;
          } else if (remainder === 0n) {
            return wholePart.toString();
          } else {
            const absRemainder = remainder < 0n ? -remainder : remainder;
            return `${wholePart}..${absRemainder}/${denominator}`;
          }
        } else {
          return numeratorStr;
        }
      } catch (e) {
        return rational.toString();
      }
    }
  }
  quantizeValue(value) {
    const divided = value.divide(this.dragStepSize);
    const rounded = new Rational2(Math.round(parseFloat(divided.toDecimal())));
    return rounded.multiply(this.dragStepSize);
  }
  setDragStepSize(stepSize) {
    this.dragStepSize = stepSize;
  }
  handleIntervalKeydown(e, intervalData) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      const stepSize = this.dragStepSize;
      const newLow = intervalData.interval.low.subtract(stepSize);
      const newHigh = intervalData.interval.high.subtract(stepSize);
      intervalData.interval = new RationalInterval2(newLow, newHigh);
      this.updateIntervalAfterChange(intervalData);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const stepSize = this.dragStepSize;
      const newLow = intervalData.interval.low.add(stepSize);
      const newHigh = intervalData.interval.high.add(stepSize);
      intervalData.interval = new RationalInterval2(newLow, newHigh);
      this.updateIntervalAfterChange(intervalData);
    }
  }
  updateIntervalAfterChange(intervalData, skipRangeUpdate = false) {
    const originalLabel = intervalData.label.split(" [")[0];
    intervalData.label = `${originalLabel} [${this.formatRationalAsMixed(intervalData.interval.low)}:${this.formatRationalAsMixed(intervalData.interval.high)}]`;
    const wasSelected = this.selectedIntervalId === intervalData.id;
    const wasSelectedEndpoint = this.selectedEndpoint;
    if (!skipRangeUpdate) {
      this.updateRange();
    }
    this.renderAxis();
    const intervalElement = this.svg.querySelector(`g[data-interval-id="${intervalData.id}"]`);
    if (intervalElement) {
      this.selectableElements = this.selectableElements.filter((sel) => sel.intervalId !== intervalData.id);
      intervalElement.remove();
      const index = this.intervals.findIndex((iv) => iv.id === intervalData.id);
      this.renderInterval(intervalData, index);
      if (wasSelected && wasSelectedEndpoint) {
        requestAnimationFrame(() => {
          this.selectElement(intervalData.id, wasSelectedEndpoint);
        });
      }
    } else {
      this.renderIntervals();
    }
    this.dispatchEvent("intervalChange", {
      id: intervalData.id,
      interval: intervalData.interval
    });
  }
  dispatchEvent(eventName, detail) {
    const event = new CustomEvent(eventName, { detail });
    this.container.dispatchEvent(event);
  }
  setRange(min, max) {
    this.range.min = min;
    this.range.max = max;
    this.autoRange = false;
    this.renderAxis();
    this.renderIntervals();
  }
  enableAutoRange() {
    this.autoRange = true;
    this.updateRange();
    this.renderAxis();
    this.renderIntervals();
  }
  exportSVG() {
    const svgClone = this.svg.cloneNode(true);
    svgClone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svgClone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    svgClone.setAttribute("version", "1.1");
    const leftExtent = 0;
    const rightExtent = this.width;
    const topExtent = 0;
    const bottomExtent = this.height;
    const padding = 60;
    const exportWidth = rightExtent - leftExtent + padding * 2;
    const exportHeight = bottomExtent - topExtent + padding * 2;
    svgClone.setAttribute("width", exportWidth);
    svgClone.setAttribute("height", exportHeight);
    svgClone.setAttribute("viewBox", `${leftExtent - padding} ${topExtent - padding} ${exportWidth} ${exportHeight}`);
    const styleElement = document.createElementNS("http://www.w3.org/2000/svg", "style");
    styleElement.textContent = `
      <![CDATA[
      text { 
        font-family: "SF Mono", "Monaco", "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
        font-size: 12px;
        fill: #374151;
      }
      line { 
        stroke-linecap: round; 
      }
      circle {
        stroke-width: 2;
      }
      .tooltip { 
        display: none; 
      }
      ]]>
    `;
    svgClone.insertBefore(styleElement, svgClone.firstChild);
    const xmlDeclaration = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>';
    return xmlDeclaration + `
` + svgClone.outerHTML;
  }
  destroy() {
    if (this.tooltip && this.tooltip.parentNode) {
      this.tooltip.parentNode.removeChild(this.tooltip);
    }
    if (this.svg && this.svg.parentNode) {
      this.svg.parentNode.removeChild(this.svg);
    }
  }
}

// src/web-calc.js
var DRAFTS_KEY = "ratcalc.drafts.v1";
var MAX_DRAFTS = 20;
function loadDrafts(storage) {
  try {
    const parsed = JSON.parse(storage?.getItem(DRAFTS_KEY) ?? "[]");
    return Array.isArray(parsed) ? [...new Set(parsed.filter((item) => typeof item === "string" && item.trim()))].slice(0, MAX_DRAFTS) : [];
  } catch {
    return [];
  }
}
function saveDrafts(storage, drafts) {
  try {
    storage?.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch {}
}

class WebCalculator {
  constructor(root = document, storage = globalThis.localStorage, options = {}) {
    this.root = root;
    this.history = [];
    this.historyIndex = -1;
    this.transcript = [];
    this.mobileInput = "";
    this.visualization = null;
    this.session = createSession({ onClear: () => this.clearOutput(), shelfLoading: Boolean(options.loadShelf) });
    this.shelfReady = options.loadShelf ? Promise.resolve().then(options.loadShelf).then((shelf) => {
      this.session.useShelf(shelf);
      return true;
    }, (error) => {
      this.session.shelfFailed();
      console.warn("RatCalc: the RatMath Shelf did not load", error);
      return false;
    }) : Promise.resolve(false);
    this.drafts = loadDrafts(storage);
    this.storage = storage;
    this.elements();
    this.listen();
    this.displayWelcome();
    this.renderDrafts();
  }
  $(id) {
    return this.root.getElementById(id);
  }
  elements() {
    this.input = this.$("calculatorInput");
    this.output = this.$("outputHistory");
    this.helpModal = this.$("helpModal");
    this.keypad = this.$("mobileKeypad");
    this.mobileDisplay = this.$("mobileInputDisplay");
    this.commandPanel = this.$("commandPanel");
    this.copyButton = this.$("copyButton");
    this.visualizationModal = this.$("visualizationModal");
    this.visualizationContainer = this.$("visualizationContainer");
    this.stepSizeInput = this.$("stepSizeInput");
    this.saveButton = this.$("saveComputationBtn");
    this.draftsBar = this.$("draftsBar");
    this.draftsToggle = this.$("draftsToggle");
    this.draftsList = this.$("draftsList");
  }
  listen() {
    this.input.addEventListener("keydown", (event) => this.handleKeyDown(event));
    this.$("clearInput")?.addEventListener("click", () => this.clearInput());
    this.draftsToggle?.addEventListener("click", () => {
      if (this.draftsList)
        this.draftsList.hidden = !this.draftsList.hidden;
    });
    this.copyButton.addEventListener("click", () => this.copySession());
    this.$("helpButton").addEventListener("click", () => this.showHelp());
    this.$("clearButton").addEventListener("click", () => this.run("clear()"));
    this.$("closeHelp").addEventListener("click", () => this.hideModal(this.helpModal));
    this.$("closeVisualization").addEventListener("click", () => this.hideVisualization());
    this.$("exportSVGBtn").addEventListener("click", () => this.download("interval.svg", "image/svg+xml", this.visualization?.exportSVG()));
    this.$("exportHTMLBtn").addEventListener("click", () => this.download("interval.html", "text/html", this.visualization?.exportHTML?.()));
    this.saveButton.addEventListener("click", () => this.saveVisualization());
    this.stepSizeInput.addEventListener("input", () => this.updateStepSize());
    for (const modal of [this.helpModal, this.visualizationModal]) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal)
          this.hideModal(modal);
      });
    }
    this.root.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.hideModal(this.helpModal);
        this.hideVisualization();
      }
    });
    this.setupKeypad();
    if (!this.isMobile())
      setTimeout(() => this.input.focus(), 100);
  }
  isMobile() {
    return typeof window !== "undefined" && window.innerWidth <= 768;
  }
  handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      this.navigateHistory(-1);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      this.navigateHistory(1);
    }
  }
  navigateHistory(direction) {
    if (this.history.length === 0)
      return;
    if (direction < 0)
      this.historyIndex = this.historyIndex === -1 ? this.history.length - 1 : Math.max(0, this.historyIndex - 1);
    else if (this.historyIndex === -1)
      return;
    else if (this.historyIndex < this.history.length - 1)
      this.historyIndex += 1;
    else {
      this.historyIndex = -1;
      this.setInput("");
      return;
    }
    this.setInput(this.history[this.historyIndex]);
  }
  recall(source) {
    this.setAside(this.currentInput());
    this.setInput(source);
  }
  clearInput() {
    this.setAside(this.currentInput());
    this.setInput("");
  }
  setAside(text) {
    const draft = String(text ?? "").trim();
    if (!draft)
      return;
    this.drafts = [draft, ...this.drafts.filter((item) => item !== draft)].slice(0, MAX_DRAFTS);
    saveDrafts(this.storage, this.drafts);
    this.renderDrafts();
  }
  restoreDraft(draft) {
    this.drafts = this.drafts.filter((item) => item !== draft);
    const current = this.currentInput().trim();
    if (current && current !== draft)
      this.drafts.unshift(current);
    saveDrafts(this.storage, this.drafts);
    this.renderDrafts();
    this.setInput(draft);
  }
  removeDraft(draft) {
    this.drafts = this.drafts.filter((item) => item !== draft);
    saveDrafts(this.storage, this.drafts);
    this.renderDrafts();
  }
  renderDrafts() {
    if (!this.draftsBar || !this.draftsList)
      return;
    this.draftsBar.hidden = this.drafts.length === 0;
    if (this.draftsToggle)
      this.draftsToggle.textContent = `Drafts (${this.drafts.length})`;
    this.draftsList.replaceChildren?.();
    for (const draft of this.drafts) {
      const item = document.createElement("li");
      const restore = document.createElement("button");
      restore.type = "button";
      restore.className = "draft-restore";
      restore.textContent = draft;
      restore.title = "Put this back in the input";
      restore.addEventListener("click", () => this.restoreDraft(draft));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "draft-remove";
      remove.textContent = "×";
      remove.title = "Discard this draft";
      remove.addEventListener("click", () => this.removeDraft(draft));
      item.append?.(restore, remove);
      this.draftsList.appendChild(item);
    }
  }
  currentInput() {
    return this.isMobile() ? this.mobileInput : this.input.value;
  }
  setInput(text) {
    if (this.isMobile()) {
      this.mobileInput = text;
      this.updateMobileDisplay();
    } else {
      this.input.value = text;
      this.input.focus();
      this.input.setSelectionRange(text.length, text.length);
    }
  }
  submit() {
    const source = this.currentInput().trim();
    if (!source)
      return;
    this.setInput("");
    this.run(source);
  }
  run(source) {
    this.history.push(source);
    this.historyIndex = -1;
    const command = source.trim().toLowerCase();
    const result = command === "help" || command === ".help" ? { ok: true, text: HELP_TEXT, value: undefined } : this.session.evaluate(source);
    this.addEntry(source, result);
    return result;
  }
  addEntry(source, result) {
    if (source === "clear()" && result.ok)
      return;
    const entry = document.createElement("div");
    entry.className = "output-entry";
    const inputLine = document.createElement("div");
    inputLine.className = "input-line";
    inputLine.innerHTML = '<span class="prompt">></span><span class="input-text"></span><span class="reload-icon" title="Reload expression">↻</span>';
    inputLine.querySelector(".input-text").textContent = source;
    inputLine.addEventListener("click", () => this.recall(source));
    entry.appendChild(inputLine);
    const outputLine = document.createElement("div");
    outputLine.className = result.ok ? "output-line" : "error-line";
    outputLine.textContent = result.text;
    if (result.ok && result.value !== undefined) {
      const inject = document.createElement("span");
      inject.className = "inject-icon";
      inject.title = "Use the value (ans)";
      inject.textContent = "→";
      outputLine.appendChild(inject);
      outputLine.addEventListener("click", (event) => {
        if (event.target.classList.contains("viz-icon"))
          return;
        this.insertAtCursor(this.injection(result.value));
      });
      if (result.value instanceof RationalInterval2) {
        const viz = document.createElement("span");
        viz.className = "viz-icon";
        viz.title = "Visualize interval";
        viz.textContent = "\uD83D\uDCCA";
        viz.addEventListener("click", (event) => {
          event.stopPropagation();
          this.showVisualization(result.value);
        });
        outputLine.appendChild(viz);
      }
    }
    entry.appendChild(outputLine);
    this.output.appendChild(entry);
    this.transcript.push(`> ${source}
${result.text}`);
    requestAnimationFrame(() => {
      this.output.scrollTop = this.output.scrollHeight;
    });
  }
  injection(value) {
    if (value instanceof RationalInterval2)
      return `R\`${value.low}:${value.high}\``;
    if (value?.constructor?.name === "Rational" || value?.constructor?.name === "Integer")
      return `R\`${value}\``;
    return "ans";
  }
  insertAtCursor(text) {
    if (this.isMobile()) {
      this.mobileInput += text;
      this.updateMobileDisplay();
      return;
    }
    const { selectionStart: start, selectionEnd: end, value } = this.input;
    this.input.value = value.slice(0, start) + text + value.slice(end);
    this.input.selectionStart = this.input.selectionEnd = start + text.length;
    this.input.focus();
  }
  backspace() {
    if (this.isMobile()) {
      this.mobileInput = this.mobileInput.slice(0, -1);
      this.updateMobileDisplay();
      return;
    }
    const { selectionStart: start, selectionEnd: end, value } = this.input;
    const from = start === end ? Math.max(0, start - 1) : start;
    this.input.value = value.slice(0, from) + value.slice(end);
    this.input.selectionStart = this.input.selectionEnd = from;
    this.input.focus();
  }
  setupKeypad() {
    for (const button of this.root.querySelectorAll(".keypad-btn[data-key]")) {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        this.insertAtCursor(button.dataset.key);
      });
    }
    const actions = {
      backspace: () => this.backspace(),
      clear: () => this.clearInput(),
      enter: () => this.submit(),
      help: () => this.showHelp(),
      command: () => this.commandPanel.classList.add("show")
    };
    for (const button of this.root.querySelectorAll(".keypad-btn[data-action]")) {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        actions[button.dataset.action]?.();
      });
    }
    this.$("closeCommandPanel").addEventListener("click", () => this.commandPanel.classList.remove("show"));
    for (const button of this.root.querySelectorAll(".command-btn")) {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        this.commandPanel.classList.remove("show");
        this.run(button.dataset.command);
      });
    }
    if (this.isMobile()) {
      for (const [name, value] of [["inputmode", "none"], ["autocomplete", "off"], ["autocorrect", "off"], ["autocapitalize", "off"]]) {
        this.input.setAttribute(name, value);
      }
      this.keypad.classList.add("show");
      document.body.classList.add("keypad-visible");
      this.updateMobileDisplay();
    }
  }
  updateMobileDisplay() {
    if (!this.mobileDisplay)
      return;
    this.mobileDisplay.innerHTML = '<span class="mobile-prompt">></span> <span class="mobile-text"></span>';
    this.mobileDisplay.querySelector(".mobile-text").textContent = this.mobileInput;
    this.mobileDisplay.style.display = document.body.classList.contains("keypad-visible") ? "flex" : "none";
    this.output.scrollTop = this.output.scrollHeight;
  }
  displayWelcome() {
    const welcome = document.createElement("div");
    welcome.className = "output-entry welcome";
    welcome.innerHTML = `
      <div class="output-line no-mobile" style="color: #059669; font-weight: 600;">Welcome to RatCalc — JavaScript with exact rational arithmetic.</div>
      <div class="output-line no-mobile">Try <code>R\`1:2 + 3\`</code>, <code>let x = R\`1/3\`</code>, or <code>[1, 2, 3].map(n =&gt; R\`1/\${n}\`)</code>.</div>
      <div class="output-line no-mobile">The whole RatMath Shelf is here too: <code>linalg.det([[1, 2], [3, 4]])</code>, <code>stats.mean([1, 2, 3])</code>; <code>help("shelf")</code> lists the libraries.</div>
      <div class="output-line no-mobile">Type <code>help()</code> or use the Help button.</div>`;
    this.output.appendChild(welcome);
  }
  clearOutput() {
    this.output.innerHTML = "";
    this.transcript = [];
    this.displayWelcome();
  }
  showHelp() {
    this.helpModal.style.display = "block";
  }
  hideModal(modal) {
    if (modal === this.visualizationModal)
      return this.hideVisualization();
    modal.style.display = "none";
    if (!this.isMobile())
      setTimeout(() => this.input.focus(), 50);
  }
  async copySession() {
    const text = this.transcript.join(`
`);
    const label = this.copyButton.textContent;
    try {
      if (!text)
        throw new Error("empty");
      await navigator.clipboard.writeText(text);
      this.copyButton.textContent = "Copied";
    } catch {
      this.copyButton.textContent = text ? "Copy failed" : "Nothing to copy";
    }
    setTimeout(() => {
      this.copyButton.textContent = label;
    }, 1500);
  }
  showVisualization(interval) {
    this.visualizationContainer.innerHTML = "";
    this.visualization?.destroy?.();
    this.visualization = new IntervalVisualization(this.visualizationContainer, {
      width: this.visualizationContainer.clientWidth || Math.min(window.innerWidth - 100, 800),
      height: 200
    });
    this.visualization.addInterval(interval, { label: "", color: "#2563eb", draggable: true });
    this.updateStepSize();
    this.visualizationModal.style.display = "block";
  }
  hideVisualization() {
    this.visualizationModal.style.display = "none";
    this.visualization?.destroy?.();
    this.visualization = null;
  }
  updateStepSize() {
    const n = Math.max(1, Number.parseInt(this.stepSizeInput.value, 10) || 10);
    this.visualization?.setDragStepSize?.(this.session.evaluate(`R\`1/${n}\``).value);
  }
  saveVisualization() {
    const interval = this.visualization?.intervals?.[0]?.interval;
    if (!interval)
      return;
    this.insertAtCursor(this.injection(interval));
    this.hideVisualization();
  }
  download(name, type, data) {
    if (!data)
      return;
    const url = URL.createObjectURL(new Blob([data], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  }
}
if (typeof document !== "undefined" && typeof document.getElementById === "function" && document.getElementById("calculatorInput")) {
  globalThis.ratcalc = new WebCalculator(document, globalThis.localStorage, { loadShelf: () => (__preload("t27tqyp2"), import("./shelf-t27tqyp2.js")) });
}
export {
  MAX_DRAFTS,
  WebCalculator,
  loadDrafts,
  saveDrafts
};
