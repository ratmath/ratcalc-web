var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};
var __chunkGraphs;
var __chunkSeen;
var __chunkNonce;
var __preload = (id, seenOnly) => {
  for (var [base, graph, ids] of __chunkGraphs || [])
    for (var stack = [id], g = globalThis, d = g.document, head, j, node, k, link;j = stack.pop(); )
      if (!__chunkSeen[j] && (node = graph[j])) {
        __chunkSeen[j] = 1;
        for (k = 1;k < node.length; k++)
          stack.push(ids[node[k]]);
        if (!seenOnly && j !== id && (head = d && d.head)) {
          if (__chunkNonce === undefined)
            __chunkNonce = (k = d.querySelector("meta[property=csp-nonce]")) && (k.nonce || k.getAttribute("nonce")) || "";
          link = d.createElement("link");
          link.rel = "modulepreload";
          link.crossOrigin = "";
          if (__chunkNonce)
            link.nonce = __chunkNonce;
          link.href = new g.URL(node[0], base);
          head.appendChild(link);
        }
      }
};
var __chunks = (base, ids, nodes, entry) => {
  for (var graph = {}, i = 0;i < ids.length; i++)
    graph[ids[i]] = nodes[i];
  (__chunkGraphs ||= []).push([base, graph, ids]);
  __chunkSeen ||= {};
  __preload(ids[entry], 1);
};

// ../../core/index.js
var exports_core = {};
__export(exports_core, {
  BaseSystem: () => BaseSystem2,
  CertifiedApproximation: () => CertifiedApproximation2,
  ExactList: () => ExactList2,
  Fraction: () => Fraction2,
  FractionInterval: () => FractionInterval2,
  Integer: () => Integer2,
  MultiRegion: () => MultiRegion2,
  NUMERAL_LIMITS: () => NUMERAL_LIMITS2,
  NUMERAL_SYSTEM_SCHEMA: () => NUMERAL_SYSTEM_SCHEMA2,
  NumeralSystem: () => NumeralSystem2,
  R: () => R2,
  RANGE_ARITHMETIC_CHECKER_ID: () => RANGE_ARITHMETIC_CHECKER_ID2,
  RANGE_OPERATION_RESULT_SCHEMA: () => RANGE_OPERATION_RESULT_SCHEMA2,
  ROUNDING_MODES: () => ROUNDING_MODES2,
  Rational: () => Rational2,
  RationalInterval: () => RationalInterval2,
  RationalIntervalSet: () => RationalIntervalSet2,
  Region: () => Region2,
  Relation: () => Relation2,
  TypePromotion: () => TypePromotion2,
  asRationalIntervalSet: () => asRationalIntervalSet2,
  boundedContinuedFractionApproximation: () => boundedContinuedFractionApproximation2,
  boundedDecimalApproximation: () => boundedDecimalApproximation2,
  certifiedContinuedFractionPrefix: () => certifiedContinuedFractionPrefix2,
  certifiedRadixPrefix: () => certifiedRadixPrefix2,
  checkRangeOperationResult: () => checkRangeOperationResult2,
  default: () => core_default,
  exact: () => exact2,
  isBaseSystem: () => isBaseSystem2,
  isCertifiedApproximation: () => isCertifiedApproximation2,
  isCoreNumber: () => isCoreNumber2,
  isFraction: () => isFraction2,
  isFractionInterval: () => isFractionInterval2,
  isInteger: () => isInteger2,
  isRational: () => isRational2,
  isRationalInterval: () => isRationalInterval2,
  isRationalIntervalSet: () => isRationalIntervalSet2,
  isRoundingMode: () => isRoundingMode2,
  normalizeCertifiedApproximation: () => normalizeCertifiedApproximation2,
  parseCertifiedApproximation: () => parseApproximation,
  parseContinuedFraction: () => parseContinuedFraction2,
  parseDecimal: () => parseDecimal2,
  parseInterval: () => parseInterval2,
  parseMixedNumber: () => parseMixedNumber2,
  parseNumber: () => parseNumber2,
  parseRational: () => parseRational2,
  parseRepeatingDecimal: () => parseRepeatingDecimal2,
  possibleRelations: () => possibleRelations2,
  product: () => product2,
  range: () => range2,
  rangeAbsoluteValue: () => rangeAbsoluteValue2,
  rangeAdd: () => rangeAdd2,
  rangeDivide: () => rangeDivide2,
  rangeIntegerPower: () => rangeIntegerPower2,
  rangeMultiply: () => rangeMultiply2,
  rangeNegate: () => rangeNegate2,
  rangeReciprocal: () => rangeReciprocal2,
  rangeSubtract: () => rangeSubtract2,
  reviveCoreValue: () => reviveCoreValue2,
  rounding: () => rounding2,
  seq: () => seq2,
  sum: () => sum2
});

// ../../shelf/analytic/index.js
var exports_analytic = {};
__export(exports_analytic, {
  AnalyticError: () => AnalyticError,
  AnalyticFunction: () => AnalyticFunction,
  BVPSolution: () => BVPSolution,
  CONSTANTS: () => CONSTANTS,
  Curve: () => Curve,
  Cyclotomic: () => Cyclotomic,
  DEFAULTS: () => DEFAULTS,
  Domain: () => Domain,
  DomainClass: () => DomainClass,
  FUNCTIONS: () => FUNCTIONS,
  FourierSeries: () => FourierSeries,
  FourierTransform: () => FourierTransform,
  FunctionSequence: () => FunctionSequence,
  InverseFourier: () => InverseFourier,
  Metric: () => Metric,
  ODESolution: () => ODESolution,
  PiecewiseFunction: () => PiecewiseFunction,
  PlanarSystem: () => PlanarSystem,
  PowerSeries: () => PowerSeries,
  RecursiveSequence: () => RecursiveSequence,
  Refinement: () => Refinement,
  Region: () => Region,
  ScalarField: () => ScalarField,
  Sequence: () => Sequence,
  Series: () => Series,
  Surface: () => Surface,
  TM: () => TM,
  TaylorModel: () => TaylorModel,
  acos: () => acos,
  alias: () => alias,
  antiderivative: () => antiderivative2,
  asin: () => asin,
  atan: () => atan,
  bernoulli: () => bernoulli,
  bisection: () => bisection,
  bitsForDigits: () => bitsForDigits,
  bvp: () => bvp,
  call: () => call,
  cbrt: () => cbrt,
  changeOfVariables: () => changeOfVariables,
  chebyshevNodes: () => chebyshevNodes,
  classifyPDE: () => classifyPDE,
  compileFloat: () => compileFloat,
  constants: () => constants,
  convolution: () => convolution,
  cos: () => cos,
  cosh: () => cosh,
  createScope: () => createScope,
  curl: () => curl,
  curve: () => curve,
  cyclotomic: () => cyclotomic,
  darboux: () => darboux,
  deltaFor: () => deltaFor,
  dft: () => dft,
  differences: () => differences,
  differentiate: () => derivative,
  divergence: () => divergence,
  divergenceTheorem: () => divergenceTheorem,
  enclose: () => enclose,
  encloseAst: () => encloseAst,
  equallySpaced: () => equallySpaced,
  erf: () => erf,
  erfFloat: () => erfFloat,
  exactEquation: () => exactEquation,
  exactOf: () => exactOf,
  exp: () => exp,
  extrema: () => extrema,
  fft: () => fft,
  field: () => field,
  firstOrder: () => firstOrder,
  fixedPoint: () => fixedPoint,
  floatOp: () => floatOp,
  floatParts: () => floatParts,
  fn: () => fn,
  format: () => format,
  fourier: () => fourier,
  fourierTransform: () => fourierTransform,
  freeVariables: () => freeVariables,
  functionSequence: () => functionSequence,
  gaussLegendre: () => gaussLegendre2,
  gaussRule: () => gaussRule,
  gradientDescent: () => gradientDescent,
  greens: () => greens,
  heat: () => heat,
  heatLine: () => heatLine,
  inflections: () => inflections,
  interpolate: () => interpolate,
  inverseFourier: () => inverseFourier,
  inverseLaplace: () => inverseLaplace,
  jacobian: () => jacobian,
  jet: () => jet,
  lagrange: () => lagrange,
  laplace: () => laplace,
  laplaceDisc: () => laplaceDisc,
  laplaceRectangle: () => laplaceRectangle,
  laplaceSolve: () => laplaceSolve,
  leastSquares: () => leastSquares,
  legendre: () => legendre,
  lineIntegral: () => lineIntegral,
  linearODE: () => linearODE,
  linearSystem: () => linearSystem,
  live: () => live,
  log: () => log,
  log1p: () => log1p,
  metric: () => metric,
  modelOf: () => modelOf,
  nearestDouble: () => nearestDouble,
  newton: () => newton,
  num: () => num,
  ode: () => ode,
  odeMethod: () => odeMethod,
  op: () => op,
  parse: () => parse,
  parsePiecewiseText: () => parsePiecewiseText,
  partialFractions: () => partialFractions,
  pde: () => exports_pde,
  piecewise: () => piecewise,
  planarSystem: () => planarSystem,
  poles: () => poles,
  potential: () => potential,
  power: () => power2,
  powerSeries: () => powerSeries,
  quadrature: () => quad1,
  quadratureRule: () => quadratureRule,
  reciprocal: () => reciprocal,
  recursive: () => recursive,
  richardson: () => richardson,
  romberg: () => romberg,
  rootOfUnity: () => rootOfUnity,
  roundoff: () => roundoff,
  sample: () => sample,
  secant: () => secant,
  sequence: () => sequence,
  series: () => series,
  seriesSolution: () => seriesSolution,
  simplestBetween: () => simplestBetween,
  simplify: () => simplify,
  sin: () => sin,
  sinh: () => sinh,
  sinusoidSamples: () => sinusoidSamples,
  spline: () => spline,
  sqrt: () => sqrt,
  stability: () => stability,
  stepSizeStudy: () => stepSizeStudy,
  stokes: () => stokes,
  sturmLiouville: () => sturmLiouville,
  sum: () => sum,
  surface: () => surface,
  surfaceIntegral: () => surfaceIntegral,
  tan: () => tan,
  tanh: () => tanh,
  taylorRemainder: () => taylorRemainder,
  tidy: () => tidy,
  toRational: () => toRational,
  transport: () => transport,
  v: () => v,
  verifyCertificate: () => verifyCertificate,
  verifySequenceCertificate: () => verifySequenceCertificate,
  wave: () => wave,
  where: () => where,
  zeros: () => zeros
});

// ../../shelf/analytic/src/elementary.js
var exports_elementary = {};
__export(exports_elementary, {
  acos: () => acos,
  asin: () => asin,
  atan: () => atan,
  cbrt: () => cbrt,
  cos: () => cos,
  cosh: () => cosh,
  erf: () => erf,
  exp: () => exp,
  log: () => log,
  log1p: () => log1p,
  piIv: () => piIv,
  power: () => power2,
  reciprocal: () => reciprocal,
  sin: () => sin,
  sinh: () => sinh,
  sqrt: () => sqrt,
  tan: () => tan,
  tanh: () => tanh
});

// ../../shelf/analytic/src/roots.js
var exports_roots = {};
__export(exports_roots, {
  RationalInterval: () => RationalInterval2,
  boxBounder: () => boxBounder,
  extrema: () => extrema,
  inflections: () => inflections,
  poles: () => poles,
  simplestBetween: () => simplestBetween,
  zeros: () => zeros
});

// ../../shelf/analytic/src/pde.js
var exports_pde = {};
__export(exports_pde, {
  classify: () => classifyPDE,
  classifyPDE: () => classifyPDE,
  heat: () => heat,
  laplaceDisc: () => laplaceDisc,
  laplaceRectangle: () => laplaceRectangle,
  sturmLiouville: () => sturmLiouville,
  transport: () => transport,
  wave: () => wave
});

// ../../core/src/base-system.js
class BaseSystem2 {
  #base;
  #radix;
  #digitOffset;
  #characters;
  #charMap;
  #name;
  #allowReserved;
  static #prefixMap = new Map;
  static RESERVED_SYMBOLS = new Set([
    "+",
    "-",
    "*",
    "/",
    "^",
    "!",
    "(",
    ")",
    "[",
    "]",
    ":",
    ".",
    "#",
    "~"
  ]);
  constructor(characters, name, options = {}) {
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
      throw new TypeError("Base system options must be an object");
    }
    if (options.allowReserved !== undefined && typeof options.allowReserved !== "boolean") {
      throw new TypeError("allowReserved must be a boolean");
    }
    if (typeof characters === "string") {
      this.#characters = [...characters];
    } else if (Array.isArray(characters)) {
      this.#characters = [...characters];
    } else {
      throw new Error("Characters must be a string or array of strings");
    }
    if (this.#characters.length < 2) {
      throw new Error("Base system must have at least 2 characters");
    }
    if (this.#characters.some((character) => typeof character !== "string" || [...character].length !== 1)) {
      throw new Error("Each base system character must be a single Unicode character");
    }
    this.#base = this.#characters.length;
    this.#radix = options.radix ?? this.#base;
    this.#digitOffset = options.digitOffset ?? 0;
    this.#allowReserved = options.allowReserved === true;
    this.#charMap = this.#createCharacterMap();
    this.#name = name || `Base ${this.#base}`;
    this.#validateBase();
    this.#checkForConflicts();
  }
  get base() {
    return this.#base;
  }
  get radix() {
    return this.#radix;
  }
  get digitOffset() {
    return this.#digitOffset;
  }
  get isPositional() {
    return true;
  }
  get supportsPositionalFractions() {
    return this.#radix === this.#base && this.#digitOffset === 0;
  }
  get requiresQuoting() {
    return this.#characters.some((character) => BaseSystem2.RESERVED_SYMBOLS.has(character));
  }
  get allowsReservedDigits() {
    return this.#allowReserved;
  }
  get characters() {
    return [...this.#characters];
  }
  get charMap() {
    return new Map(this.#charMap);
  }
  getChar(value) {
    const i = Number(value);
    if (!Number.isSafeInteger(i) || i < this.#digitOffset || i >= this.#digitOffset + this.#characters.length) {
      throw new Error(`Value ${value} must be an in-range integer for base ${this.#base}`);
    }
    return this.#characters[i - this.#digitOffset];
  }
  get name() {
    return this.#name;
  }
  #createCharacterMap() {
    const map = new Map;
    for (let i = 0;i < this.#characters.length; i++) {
      map.set(this.#characters[i], i + this.#digitOffset);
    }
    return map;
  }
  #validateBase() {
    if (!Number.isSafeInteger(this.#radix) || Math.abs(this.#radix) < 2) {
      throw new Error("Radix must be a safe integer with absolute value at least 2");
    }
    if (Math.abs(this.#radix) !== this.#characters.length) {
      throw new Error(`Radix ${this.#radix} does not match character set length ${this.#characters.length}`);
    }
    if (!Number.isSafeInteger(this.#digitOffset))
      throw new Error("Digit offset must be a safe integer");
    const uniqueChars = new Set(this.#characters);
    if (uniqueChars.size !== this.#characters.length) {
      throw new Error("Character set contains duplicate characters");
    }
    this.#validateCharacterOrdering();
    if (this.#base > 1000) {
      console.warn(`Very large base system (${this.#base}). This may impact performance.`);
    }
  }
  #validateCharacterOrdering() {
    if (this.#name === "Roman Numerals" || this.#characters.length < 10) {
      return;
    }
    const ranges = [
      { start: "0", end: "9", name: "digits" },
      { start: "a", end: "z", name: "lowercase letters" },
      { start: "A", end: "Z", name: "uppercase letters" }
    ];
    for (const range of ranges) {
      const startCode = range.start.charCodeAt(0);
      const endCode = range.end.charCodeAt(0);
      let rangeChars = [];
      for (let i = 0;i < this.#characters.length; i++) {
        const char = this.#characters[i];
        const code = char.charCodeAt(0);
        if (code >= startCode && code <= endCode) {
          rangeChars.push(char);
        }
      }
      if (rangeChars.length >= 5 && rangeChars.length > (endCode - startCode) / 3) {
        for (let i = 1;i < rangeChars.length; i++) {
          const prevCode = rangeChars[i - 1].charCodeAt(0);
          const currCode = rangeChars[i].charCodeAt(0);
          if (currCode !== prevCode + 1) {
            console.warn(`Non-contiguous ${range.name} range detected in base system`);
            break;
          }
        }
      }
    }
  }
  #checkForConflicts() {
    if (this.#allowReserved)
      return;
    const conflicts = [];
    for (const char of this.#characters) {
      if (BaseSystem2.RESERVED_SYMBOLS.has(char)) {
        conflicts.push(char);
      }
    }
    if (conflicts.length > 0) {
      throw new Error(`Base system characters conflict with parser symbols: ${conflicts.join(", ")}. ` + `Reserved symbols are: ${Array.from(BaseSystem2.RESERVED_SYMBOLS).join(", ")}`);
    }
  }
  toDecimal(str) {
    if (typeof str !== "string" || str.length === 0) {
      throw new Error("Input must be a non-empty string");
    }
    let negative = false;
    if (str.startsWith("-")) {
      negative = true;
      str = str.slice(1);
    }
    if (str.length === 0) {
      throw new Error("A minus sign must be followed by at least one digit");
    }
    let result = 0n;
    const baseBigInt = BigInt(this.#radix);
    for (const char of str) {
      if (!this.#charMap.has(char)) {
        throw new Error(`Invalid character '${char}' for ${this.#name} (base ${this.#base})`);
      }
      const digitValue = BigInt(this.#charMap.get(char));
      result = result * baseBigInt + digitValue;
    }
    return negative ? -result : result;
  }
  fromDecimal(value) {
    if (typeof value !== "bigint") {
      throw new Error("Value must be a BigInt");
    }
    if (value === 0n) {
      const zero = this.#characters.find((character) => this.#charMap.get(character) === 0);
      if (zero !== undefined)
        return zero;
      throw new Error(`${this.#name} has no representation for zero`);
    }
    if (value < 0n && this.#radix > 0 && this.#digitOffset === 0) {
      return `-${this.fromDecimal(-value)}`;
    }
    if (value < 0n && this.#radix > 0 && this.#digitOffset > 0) {
      return `-${this.fromDecimal(-value)}`;
    }
    const radix = BigInt(this.#radix);
    const modulus = BigInt(Math.abs(this.#radix));
    const digitValues = this.#characters.map((character) => BigInt(this.#charMap.get(character)));
    const digits = [];
    let steps = 0;
    while (value !== 0n) {
      const residue = (value % modulus + modulus) % modulus;
      const index = digitValues.findIndex((digit) => (digit % modulus + modulus) % modulus === residue);
      if (index < 0)
        throw new Error(`No digit in ${this.#name} can encode residue ${residue}`);
      const digit = digitValues[index];
      digits.unshift(this.#characters[index]);
      value = (value - digit) / radix;
      if (++steps > 1e5)
        throw new Error(`${this.#name} conversion did not converge`);
    }
    return digits.join("");
  }
  isValidString(str) {
    if (typeof str !== "string") {
      return false;
    }
    if (str.startsWith("-")) {
      str = str.slice(1);
    }
    if (str.length === 0) {
      return false;
    }
    for (const char of str) {
      if (!this.#charMap.has(char)) {
        return false;
      }
    }
    return true;
  }
  getMaxDigit() {
    return this.#characters[this.#characters.length - 1];
  }
  getMinDigit() {
    return this.#characters[0];
  }
  toString() {
    const charPreview = this.#characters.length <= 20 ? this.#characters.join("") : this.#characters.slice(0, 10).join("") + "..." + this.#characters.slice(-10).join("");
    return `${this.#name} (${charPreview})`;
  }
  equals(other) {
    if (!(other instanceof BaseSystem2) || other.isPositional !== this.isPositional) {
      return false;
    }
    if (this.#base !== other.#base || this.#radix !== other.#radix || this.#digitOffset !== other.#digitOffset) {
      return false;
    }
    for (let i = 0;i < this.#characters.length; i++) {
      if (this.#characters[i] !== other.#characters[i]) {
        return false;
      }
    }
    return true;
  }
  static fromBase(base, name) {
    if (!Number.isInteger(base) || base < 2) {
      throw new Error("Base must be an integer >= 2");
    }
    const characters = [];
    if (base <= 62) {
      for (let i = 0;i < Math.min(base, 10); i++) {
        characters.push(String.fromCharCode(48 + i));
      }
      if (base > 10) {
        for (let i = 0;i < Math.min(base - 10, 26); i++) {
          characters.push(String.fromCharCode(97 + i));
        }
      }
      if (base > 36) {
        for (let i = 0;i < base - 36; i++) {
          characters.push(String.fromCharCode(65 + i));
        }
      }
    } else {
      throw new Error("BaseSystem.fromBase() only supports bases up to 62. Use constructor with custom character sequence for larger bases.");
    }
    return new BaseSystem2(characters, name || `Base ${base}`);
  }
  static createPattern(pattern, size, name) {
    const characters = [];
    switch (pattern.toLowerCase()) {
      case "alphanumeric":
        if (size > 62) {
          throw new Error(`Alphanumeric pattern only supports up to base 62, got ${size}`);
        }
        return BaseSystem2.fromBase(size, name);
      case "digits-only":
        if (size > 10) {
          throw new Error(`Digits-only pattern only supports up to base 10, got ${size}`);
        }
        for (let i = 0;i < size; i++)
          characters.push(String.fromCharCode(48 + i));
        return new BaseSystem2(characters, name || `Base ${size} (digits only)`);
      case "letters-only":
        if (size > 52) {
          throw new Error(`Letters-only pattern only supports up to base 52, got ${size}`);
        }
        for (let i = 0;i < Math.min(size, 26); i++) {
          characters.push(String.fromCharCode(97 + i));
        }
        if (size > 26) {
          for (let i = 0;i < size - 26; i++) {
            characters.push(String.fromCharCode(65 + i));
          }
        }
        return new BaseSystem2(characters, name || (size <= 26 ? `Base ${size} (lowercase letters)` : `Base ${size} (mixed case letters)`));
      case "uppercase-only":
        if (size > 26) {
          throw new Error(`Uppercase-only pattern only supports up to base 26, got ${size}`);
        }
        for (let i = 0;i < size; i++) {
          characters.push(String.fromCharCode(65 + i));
        }
        return new BaseSystem2(characters, name || `Base ${size} (uppercase letters)`);
      default:
        throw new Error(`Unknown pattern: ${pattern}. Supported patterns: alphanumeric, digits-only, letters-only, uppercase-only`);
    }
  }
  static registerPrefix(prefix, baseSystem) {
    if (typeof prefix !== "string" || prefix.length !== 1) {
      throw new Error("Prefix must be a single character");
    }
    if (!(baseSystem instanceof BaseSystem2)) {
      throw new Error("Must provide a valid BaseSystem");
    }
    if (!/^[a-zA-Z]$/.test(prefix)) {
      throw new Error("Prefix must be a letter");
    }
    BaseSystem2.#prefixMap.set(prefix, baseSystem);
  }
  static unregisterPrefix(prefix) {
    BaseSystem2.#prefixMap.delete(prefix);
  }
  static hasExactPrefix(prefix) {
    return BaseSystem2.#prefixMap.has(prefix);
  }
  static getSystemForPrefix(prefix) {
    if (prefix === "D")
      return null;
    if (BaseSystem2.#prefixMap.has(prefix)) {
      return BaseSystem2.#prefixMap.get(prefix);
    }
    const lower = prefix.toLowerCase();
    if (BaseSystem2.#prefixMap.has(lower)) {
      if (lower === "d" && prefix !== "d")
        return;
      return BaseSystem2.#prefixMap.get(lower);
    }
    return;
  }
  static getPrefixForSystem(baseSystem) {
    for (const [prefix, system] of BaseSystem2.#prefixMap.entries()) {
      if (system.equals(baseSystem)) {
        return prefix;
      }
    }
    return;
  }
  withCaseSensitivity(caseSensitive) {
    if (caseSensitive === true) {
      return this;
    }
    if (caseSensitive === false) {
      const lowerChars = this.#characters.map((char) => char.toLowerCase());
      const uniqueLowerChars = [...new Set(lowerChars)];
      const collapsed = uniqueLowerChars.length !== lowerChars.length;
      if (collapsed) {
        console.warn("Case-insensitive conversion resulted in duplicate characters");
      }
      return new BaseSystem2(uniqueLowerChars.join(""), `${this.#name} (case-insensitive)`, collapsed ? { allowReserved: this.#allowReserved } : {
        radix: this.#radix,
        digitOffset: this.#digitOffset,
        allowReserved: this.#allowReserved
      });
    }
    throw new Error("caseSensitive must be a boolean value");
  }
  toJSON() {
    return {
      $ratmath: "BaseSystem",
      characters: this.#characters,
      name: this.#name,
      radix: this.#radix,
      digitOffset: this.#digitOffset,
      allowReserved: this.#allowReserved
    };
  }
}
BaseSystem2.BINARY = new BaseSystem2(["0", "1"], "Binary");
BaseSystem2.TERNARY = new BaseSystem2(["0", "1", "2"], "Ternary");
BaseSystem2.QUATERNARY = new BaseSystem2(["0", "1", "2", "3"], "Quaternary");
BaseSystem2.QUINARY = new BaseSystem2(["0", "1", "2", "3", "4"], "Quinary (Base 5)");
BaseSystem2.SEPTENARY = new BaseSystem2(["0", "1", "2", "3", "4", "5", "6"], "Septenary (Base 7)");
BaseSystem2.OCTAL = new BaseSystem2(["0", "1", "2", "3", "4", "5", "6", "7"], "Octal");
BaseSystem2.DECIMAL = new BaseSystem2(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "Decimal");
BaseSystem2.DUODECIMAL = new BaseSystem2(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b"], "Duodecimal (Clock/Base 12)");
BaseSystem2.HEXADECIMAL = new BaseSystem2(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"], "Hexadecimal");
BaseSystem2.VIGESIMAL = new BaseSystem2("0123456789abcdefghij".split(""), "Vigesimal (Base 20)");
BaseSystem2.BASE36 = new BaseSystem2("0123456789abcdefghijklmnopqrstuvwxyz".split(""), "Base 36 (URL)");
BaseSystem2.BASE62 = new BaseSystem2("0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), "Base 62");
BaseSystem2.BASE64 = new BaseSystem2("0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@&".split(""), "Base 64");
BaseSystem2.BASE60 = new BaseSystem2("0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWX".split(""), "Base 60 (Mesopotamia)");
var ROMAN_VALUES = [
  [1000n, "M"],
  [900n, "CM"],
  [500n, "D"],
  [400n, "CD"],
  [100n, "C"],
  [90n, "XC"],
  [50n, "L"],
  [40n, "XL"],
  [10n, "X"],
  [9n, "IX"],
  [5n, "V"],
  [4n, "IV"],
  [1n, "I"]
];

class RomanNumerals extends BaseSystem2 {
  constructor() {
    super(["I", "V", "X", "L", "C", "D", "M"], "Roman Numerals");
  }
  get isPositional() {
    return false;
  }
  get supportsPositionalFractions() {
    return false;
  }
  toDecimal(str) {
    if (typeof str !== "string" || str.length === 0) {
      throw new Error("Input must be a non-empty string");
    }
    const negative = str.startsWith("-");
    const body = (negative ? str.slice(1) : str).toUpperCase();
    if (!/^[IVXLCDM]+$/.test(body))
      throw new Error(`Invalid Roman numeral '${str}'`);
    let value = 0n;
    let rest = body;
    for (const [amount, symbol] of ROMAN_VALUES) {
      while (rest.startsWith(symbol)) {
        value += amount;
        rest = rest.slice(symbol.length);
      }
    }
    if (rest.length || value > 3999n || this.fromDecimal(value) !== body) {
      throw new Error(`'${str}' is not a standard Roman numeral (1 to 3999)`);
    }
    return negative ? -value : value;
  }
  fromDecimal(value) {
    if (typeof value !== "bigint")
      throw new Error("Value must be a BigInt");
    if (value < 0n)
      return `-${this.fromDecimal(-value)}`;
    if (value === 0n)
      throw new Error("Roman numerals have no zero");
    if (value > 3999n)
      throw new RangeError("Roman numerals here run from 1 to 3999");
    let out = "";
    for (const [amount, symbol] of ROMAN_VALUES) {
      while (value >= amount) {
        out += symbol;
        value -= amount;
      }
    }
    return out;
  }
  isValidString(str) {
    try {
      this.toDecimal(str);
      return true;
    } catch {
      return false;
    }
  }
  withCaseSensitivity() {
    return this;
  }
  equals(other) {
    return other instanceof RomanNumerals;
  }
  toJSON() {
    return { $ratmath: "BaseSystem", kind: "roman", name: "Roman Numerals" };
  }
}
BaseSystem2.ROMAN = new RomanNumerals;
BaseSystem2.registerPrefix("b", BaseSystem2.BINARY);
BaseSystem2.registerPrefix("t", BaseSystem2.TERNARY);
BaseSystem2.registerPrefix("q", BaseSystem2.QUATERNARY);
BaseSystem2.registerPrefix("f", BaseSystem2.QUINARY);
BaseSystem2.registerPrefix("s", BaseSystem2.SEPTENARY);
BaseSystem2.registerPrefix("o", BaseSystem2.OCTAL);
BaseSystem2.registerPrefix("d", BaseSystem2.DUODECIMAL);
BaseSystem2.registerPrefix("x", BaseSystem2.HEXADECIMAL);
BaseSystem2.registerPrefix("v", BaseSystem2.VIGESIMAL);
BaseSystem2.registerPrefix("u", BaseSystem2.BASE36);
BaseSystem2.registerPrefix("m", BaseSystem2.BASE60);
BaseSystem2.registerPrefix("y", BaseSystem2.BASE64);

// ../../core/src/rational-literal.js
var DIGITS = String.raw`\d(?:_?\d)*`;
var MAX_EXPANDED_DIGITS = 1e5;
function inputString(input, label = "number") {
  if (typeof input !== "string") {
    throw new TypeError(`${label} must be a string`);
  }
  const value = input.trim();
  if (value.length === 0) {
    throw new Error(`${label} cannot be empty`);
  }
  return value;
}
function cleanDigits(value, { signed = false } = {}) {
  const pattern = signed ? new RegExp(`^[+-]?${DIGITS}$`) : new RegExp(`^${DIGITS}$`);
  if (!pattern.test(value)) {
    throw new Error(`Invalid decimal digits: ${value}`);
  }
  return value.replaceAll("_", "");
}
function validateUnderscores(value) {
  for (let index = 0;index < value.length; index++) {
    if (value[index] !== "_")
      continue;
    if (!/\d/.test(value[index - 1] ?? "") || !/\d/.test(value[index + 1] ?? "")) {
      throw new Error("Underscore separators must be between decimal digits");
    }
  }
}
function expandDigitRuns(value) {
  let expandedLength = 0;
  const expanded = value.replace(/\{(\d+)~(\d+)\}/g, (_match, digits, countText) => {
    const count = Number(countText);
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error(`Invalid repeated-digit count: ${countText}`);
    }
    expandedLength += digits.length * count;
    if (expandedLength > MAX_EXPANDED_DIGITS) {
      throw new Error(`Expanded decimal exceeds ${MAX_EXPANDED_DIGITS} digits`);
    }
    return digits.repeat(count);
  });
  if (/[{}]/.test(expanded)) {
    throw new Error(`Invalid repeated-digit notation: ${value}`);
  }
  if (expanded.length > MAX_EXPANDED_DIGITS) {
    throw new Error(`Decimal exceeds ${MAX_EXPANDED_DIGITS} digits`);
  }
  return expanded;
}
function parseDecimalParts(input) {
  let value = inputString(input, "decimal");
  validateUnderscores(value);
  let sign = 1n;
  if (value.startsWith("+") || value.startsWith("-")) {
    sign = value[0] === "-" ? -1n : 1n;
    value = value.slice(1);
  }
  const hashParts = value.split("#");
  if (hashParts.length > 2) {
    throw new Error("A repeating decimal can contain only one '#'");
  }
  let prefix = expandDigitRuns(hashParts[0].replaceAll("_", ""));
  const repeating = hashParts.length === 2 ? expandDigitRuns(hashParts[1].replaceAll("_", "")) : null;
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(prefix)) {
    throw new Error(`Invalid decimal format: ${input}`);
  }
  const dot = prefix.indexOf(".");
  const integerDigits = dot === -1 ? prefix : prefix.slice(0, dot) || "0";
  const fractionalDigits = dot === -1 ? "" : prefix.slice(dot + 1);
  const integer = BigInt(integerDigits);
  const fractional = fractionalDigits.length === 0 ? 0n : BigInt(fractionalDigits);
  const fractionalScale = 10n ** BigInt(fractionalDigits.length);
  let numerator = integer * fractionalScale + fractional;
  let denominator = fractionalScale;
  if (repeating !== null) {
    if (!/^\d+$/.test(repeating)) {
      throw new Error("The repeating part must contain one or more digits");
    }
    if (!/^0+$/.test(repeating)) {
      const repeatScale = 10n ** BigInt(repeating.length) - 1n;
      numerator = numerator * repeatScale + BigInt(repeating);
      denominator *= repeatScale;
    }
  }
  return [sign * numerator, denominator];
}
function parseRationalParts(input) {
  let value = inputString(input, "rational");
  const explicit = value.startsWith("~");
  const cfText = explicit ? value.slice(1) : value;
  const continued = cfText.match(new RegExp(`^([+-]?${DIGITS})\\.~(${DIGITS}(?:~${DIGITS})*)$`));
  if (continued) {
    const signText = continued[1][0];
    if (!explicit && (signText === "-" || signText === "+")) {
      const [n, d] = parseRationalParts(continued[0].slice(1));
      return [signText === "-" ? -n : n, d];
    }
    const first = BigInt(cleanDigits(continued[1], { signed: true }));
    const tail = continued[2].split("~").map((term) => BigInt(cleanDigits(term)));
    if (tail.length === 1 && tail[0] === 0n) {
      return [first, 1n];
    }
    return continuedFractionParts([first, ...tail]);
  }
  if (explicit)
    throw new Error(`Invalid continued fraction: ${input}`);
  const mixed = value.match(new RegExp(`^([+-]?)(${DIGITS})\\.\\.(${DIGITS})\\/(${DIGITS})$`));
  if (mixed) {
    const sign = mixed[1] === "-" ? -1n : 1n;
    const whole = BigInt(cleanDigits(mixed[2]));
    const numerator = BigInt(cleanDigits(mixed[3]));
    const denominator = BigInt(cleanDigits(mixed[4]));
    if (denominator === 0n) {
      throw new Error("Denominator cannot be zero");
    }
    return [sign * (whole * denominator + numerator), denominator];
  }
  if (value.includes("..")) {
    throw new Error("Invalid mixed number format. Use 'a..b/c'");
  }
  const fraction = value.match(new RegExp(`^([+-]?${DIGITS})\\/(${DIGITS})$`));
  if (fraction) {
    const denominator = BigInt(cleanDigits(fraction[2]));
    if (denominator === 0n) {
      throw new Error("Denominator cannot be zero");
    }
    return [BigInt(cleanDigits(fraction[1], { signed: true })), denominator];
  }
  if (value.includes("#") || value.includes(".")) {
    return parseDecimalParts(value);
  }
  if (new RegExp(`^[+-]?${DIGITS}$`).test(value)) {
    return [BigInt(cleanDigits(value, { signed: true })), 1n];
  }
  throw new Error(`Invalid rational number: ${input}`);
}
function negateContinuedFraction(terms) {
  const [a0, a1, ...rest] = terms;
  if (a1 === undefined)
    return [-a0];
  if (a1 > 1n)
    return [-a0 - 1n, 1n, a1 - 1n, ...rest];
  if (rest.length === 0)
    return [-a0 - 1n];
  const [a2, ...more] = rest;
  return [-a0 - 1n, a2 + 1n, ...more];
}
function continuedFractionParts(terms) {
  for (const term of terms.slice(1)) {
    if (term <= 0n) {
      throw new Error(`Continued fraction terms must be positive: ${term}`);
    }
  }
  let [pPrev, p, qPrev, q] = [1n, terms[0], 0n, 1n];
  for (const a of terms.slice(1)) {
    [pPrev, p] = [p, a * p + pPrev];
    [qPrev, q] = [q, a * q + qPrev];
  }
  return [p, q];
}

// ../../core/src/bigint.js
function toExactBigInt(value, label = "Value") {
  if (typeof value === "number") {
    if (!Number.isSafeInteger(value)) {
      throw new RangeError(`${label} must be a safe integer; use a string or bigint for exact values`);
    }
    return BigInt(value);
  }
  if (typeof value === "bigint") {
    return value;
  }
  if (typeof value === "string" && /^[+-]?\d+$/.test(value.trim())) {
    return BigInt(value.trim());
  }
  throw new TypeError(`${label} must be an integer number, string, or bigint`);
}
function plainIntegerOperand(value) {
  if (typeof value === "bigint")
    return value;
  if (typeof value !== "number")
    return;
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`Operand ${value} is not a safe integer, so it may already be rounded; pass a bigint or an exact Core value instead`);
  }
  return BigInt(value);
}
var INTEGER_MARK = Symbol.for("ratmath.core.Integer");
function isCoreInteger(value) {
  if (value === null || typeof value !== "object")
    return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype !== null && Object.hasOwn(prototype, INTEGER_MARK);
}

// ../../core/src/reduced-arithmetic.js
function gcd(a, b) {
  if (a < 0n)
    a = -a;
  if (b < 0n)
    b = -b;
  while (b !== 0n)
    [a, b] = [b, a % b];
  return a;
}
function reducedSum(a, b, c, d) {
  if (d === 1n)
    return [a + c * b, b];
  if (b === 1n)
    return [a * d + c, d];
  if (b === d) {
    const n = a + c;
    const g = gcd(n, b);
    return n === 0n ? [0n, 1n] : [n / g, b / g];
  }
  const g = gcd(b, d);
  if (g === 1n)
    return [a * d + c * b, b * d];
  const bb = b / g;
  const n = a * (d / g) + c * bb;
  const h = gcd(n, g);
  return n === 0n ? [0n, 1n] : [n / h, bb * (d / h)];
}
function reducedProduct(a, b, c, d) {
  if (a === 0n || c === 0n)
    return [0n, 1n];
  const g = gcd(a, d);
  const h = gcd(c, b);
  return [a / g * (c / h), b / h * (d / g)];
}
function reducedQuotient(a, b, c, d) {
  if (a === 0n)
    return [0n, 1n];
  const g = gcd(a, c);
  const h = gcd(b, d);
  const n = a / g * (d / h);
  const den = b / h * (c / g);
  return den < 0n ? [-n, -den] : [n, den];
}

// ../../core/src/rational.js
var POWERS_OF_5 = Object.freeze({
  16: 5n ** 16n,
  8: 5n ** 8n,
  4: 5n ** 4n,
  2: 5n ** 2n,
  1: 5n
});
var bitLength = function(int) {
  if (int === 0n)
    return 0;
  return int < 0n ? (-int).toString(2).length : int.toString(2).length;
};
var ROUNDING_MODES2 = Object.freeze([
  "half-up",
  "half-down",
  "half-even",
  "half-odd",
  "half-ceil",
  "half-floor",
  "floor",
  "ceil",
  "toward-zero",
  "away-from-zero"
]);
var NAMED_MODES = new Set(ROUNDING_MODES2);
var floorQuotient = (numerator, denominator) => {
  const q = numerator / denominator;
  return numerator % denominator !== 0n && numerator < 0n ? q - 1n : q;
};
function isRoundingMode2(mode) {
  return typeof mode === "function" || NAMED_MODES.has(mode);
}
function checkRoundingMode(mode) {
  if (!isRoundingMode2(mode)) {
    throw new TypeError(`Unknown rounding mode ${JSON.stringify(mode)}; use one of ${ROUNDING_MODES2.join(", ")} or a function`);
  }
  return mode;
}
var roundedQuotient = function(numerator, denominator, mode, makeInfo) {
  const f = floorQuotient(numerator, denominator);
  const r = numerator - f * denominator;
  if (r === 0n)
    return f;
  const c = f + 1n;
  if (typeof mode === "function") {
    const out = mode(makeInfo(numerator, denominator, f, r));
    const big = typeof out === "bigint" ? out : typeof out === "number" && Number.isSafeInteger(out) ? BigInt(out) : typeof out?.value === "bigint" ? out.value : null;
    if (big !== f && big !== c) {
      throw new RangeError("A custom rounding function must return the floor or the ceiling of the value it is given");
    }
    return big;
  }
  const negative = numerator < 0n;
  switch (mode) {
    case "floor":
      return f;
    case "ceil":
      return c;
    case "toward-zero":
      return negative ? c : f;
    case "away-from-zero":
      return negative ? f : c;
  }
  const twice = 2n * r;
  if (twice < denominator)
    return f;
  if (twice > denominator)
    return c;
  switch (mode) {
    case "half-up":
      return negative ? f : c;
    case "half-down":
      return negative ? c : f;
    case "half-even":
      return f % 2n === 0n ? f : c;
    case "half-odd":
      return f % 2n === 0n ? c : f;
    case "half-ceil":
      return c;
    default:
      return f;
  }
};
var continuedFractionOptions = function(options, defaultLimit) {
  if (options === undefined) {
    return { maxTerms: defaultLimit, long: false };
  }
  if (typeof options === "number") {
    return { maxTerms: options, long: false };
  }
  if (options === null || typeof options !== "object" || Array.isArray(options)) {
    throw new TypeError("Continued-fraction options must be a number or an object");
  }
  const maxTerms = options.maxTerms ?? defaultLimit;
  const long = options.long ?? false;
  if (typeof long !== "boolean") {
    throw new TypeError("Continued-fraction long option must be a boolean");
  }
  return { maxTerms, long };
};
var convergentOptions = function(options, defaultLimit) {
  if (options === undefined) {
    return { maxCount: defaultLimit, long: false, intermediates: false };
  }
  if (typeof options === "number") {
    return { maxCount: options, long: false, intermediates: false };
  }
  if (options === null || typeof options !== "object" || Array.isArray(options)) {
    throw new TypeError("Convergent options must be a number or an object");
  }
  const maxCount = options.maxCount ?? defaultLimit;
  const long = options.long ?? false;
  const intermediates = options.intermediates ?? false;
  if (typeof long !== "boolean") {
    throw new TypeError("Convergent long option must be a boolean");
  }
  if (typeof intermediates !== "boolean") {
    throw new TypeError("Convergent intermediates option must be a boolean");
  }
  return { maxCount, long, intermediates };
};
function positiveDenominatorBound(value) {
  let bound = value;
  if (typeof bound === "number" && Number.isSafeInteger(bound))
    bound = BigInt(bound);
  if (typeof bound?.value === "bigint" && bound.denominator === undefined)
    bound = bound.value;
  if (typeof bound !== "bigint" || bound < 1n) {
    throw new Error("Maximum denominator must be a positive integer (bigint, safe integer or Integer)");
  }
  return bound;
}
function exactParts(other) {
  const plain = plainIntegerOperand(other);
  if (plain !== undefined)
    return [plain, 1n];
  if (typeof other?.value === "bigint" && other.denominator === undefined) {
    return [other.value, 1n];
  }
  return [other.numerator, other.denominator];
}

class Rational2 {
  #numerator;
  #denominator;
  #isNegative;
  #wholePart;
  #remainder;
  #initialSegment;
  #periodDigits;
  #periodLength;
  #isTerminating;
  #factorsOf2;
  #factorsOf5;
  #leadingZerosInPeriod;
  #initialSegmentLeadingZeros;
  #initialSegmentRest;
  #periodDigitsRest;
  #maxPeriodDigitsComputed;
  #maxPeriodCheckComputed;
  static MAX_PERIOD_DIGITS = 30;
  static MAX_PERIOD_CHECK = 1e7;
  static DEFAULT_DECIMAL_DIGITS = 20;
  static DEFAULT_SCIENTIFIC_PRECISION = 11;
  static DEFAULT_BASE_LIMIT = 1000;
  static DEFAULT_PERIOD_MODULO_LIMIT = 1e6;
  static zero = new Rational2(0, 1);
  static one = new Rational2(1, 1);
  constructor(numerator, denominator = 1n) {
    if (numerator instanceof Rational2) {
      this.#numerator = numerator.numerator;
      this.#denominator = numerator.denominator;
      this.#isNegative = this.#numerator < 0n;
      return;
    }
    if (isCoreInteger(numerator)) {
      this.#numerator = numerator.value;
      if (isCoreInteger(denominator)) {
        this.#denominator = denominator.value;
      } else if (denominator !== undefined) {
        this.#denominator = toExactBigInt(denominator, "Rational denominator");
      } else {
        this.#denominator = 1n;
      }
      if (this.#denominator === 0n) {
        throw new Error("Denominator cannot be zero");
      }
      this.#normalize();
      this.#isNegative = this.#numerator < 0n;
      return;
    }
    if (typeof numerator === "string") {
      const [parsedNumerator, parsedDenominator] = parseRationalParts(numerator);
      let divisor = 1n;
      if (arguments.length > 1) {
        divisor = isCoreInteger(denominator) ? denominator.value : toExactBigInt(denominator, "Rational denominator");
      }
      this.#numerator = parsedNumerator;
      this.#denominator = parsedDenominator * divisor;
    } else {
      this.#numerator = toExactBigInt(numerator, "Rational numerator");
      this.#denominator = toExactBigInt(denominator, "Rational denominator");
    }
    if (this.#denominator === 0n) {
      throw new Error("Denominator cannot be zero");
    }
    this.#normalize();
    this.#isNegative = this.#numerator < 0n;
  }
  static #fromCanonical(numerator, denominator) {
    const result = new Rational2(0n, 1n);
    result.#numerator = numerator;
    result.#denominator = denominator;
    result.#isNegative = numerator < 0n;
    return result;
  }
  static #canonicalParts(other) {
    const plain = plainIntegerOperand(other);
    if (plain !== undefined)
      return [plain, 1n];
    if (other == null || typeof other !== "object")
      return null;
    const prototype = Object.getPrototypeOf(other);
    if (prototype === Rational2.prototype) {
      return Object.hasOwn(other, "numerator") || Object.hasOwn(other, "denominator") ? null : [other.#numerator, other.#denominator];
    }
    if (isCoreInteger(other) && !Object.hasOwn(other, "value")) {
      const value = other.value;
      return typeof value === "bigint" ? [value, 1n] : null;
    }
    return null;
  }
  #normalize() {
    if (this.#denominator < 0n) {
      this.#numerator = -this.#numerator;
      this.#denominator = -this.#denominator;
    }
    if (this.#numerator === 0n) {
      this.#denominator = 1n;
      return;
    }
    const gcd = this.#gcd(this.#numerator < 0n ? -this.#numerator : this.#numerator, this.#denominator);
    this.#numerator = this.#numerator / gcd;
    this.#denominator = this.#denominator / gcd;
  }
  #gcd(a, b) {
    while (b !== 0n) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }
  get numerator() {
    return this.#numerator;
  }
  get denominator() {
    return this.#denominator;
  }
  add(other) {
    const parts = Rational2.#canonicalParts(other);
    if (parts) {
      return Rational2.#fromCanonical(...reducedSum(this.#numerator, this.#denominator, parts[0], parts[1]));
    }
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("add", this);
    }
    if (isCoreInteger(other)) {
      const otherAsRational = new Rational2(other.value, 1n);
      return this.add(otherAsRational);
    } else if (other instanceof Rational2) {
      const a = this.#numerator;
      const b = this.#denominator;
      const c = other.numerator;
      const d = other.denominator;
      const numerator = a * d + b * c;
      const denominator = b * d;
      return new Rational2(numerator, denominator);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const thisAsInterval = { low: this, high: this };
      const IntervalClass = other.constructor;
      const newThisAsInterval = new IntervalClass(this, this);
      return newThisAsInterval.add(other);
    } else {
      throw new Error(`Cannot add ${other.constructor.name} to Rational`);
    }
  }
  subtract(other) {
    const parts = Rational2.#canonicalParts(other);
    if (parts) {
      return Rational2.#fromCanonical(...reducedSum(this.#numerator, this.#denominator, -parts[0], parts[1]));
    }
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("subtract", this);
    }
    if (isCoreInteger(other)) {
      const otherAsRational = new Rational2(other.value, 1n);
      return this.subtract(otherAsRational);
    } else if (other instanceof Rational2) {
      const a = this.#numerator;
      const b = this.#denominator;
      const c = other.numerator;
      const d = other.denominator;
      const numerator = a * d - b * c;
      const denominator = b * d;
      return new Rational2(numerator, denominator);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const IntervalClass = other.constructor;
      const newThisAsInterval = new IntervalClass(this, this);
      return newThisAsInterval.subtract(other);
    } else {
      throw new Error(`Cannot subtract ${other.constructor.name} from Rational`);
    }
  }
  multiply(other) {
    const parts = Rational2.#canonicalParts(other);
    if (parts) {
      return Rational2.#fromCanonical(...reducedProduct(this.#numerator, this.#denominator, parts[0], parts[1]));
    }
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("multiply", this);
    }
    if (isCoreInteger(other)) {
      const otherAsRational = new Rational2(other.value, 1n);
      return this.multiply(otherAsRational);
    } else if (other instanceof Rational2) {
      const a = this.#numerator;
      const b = this.#denominator;
      const c = other.numerator;
      const d = other.denominator;
      const numerator = a * c;
      const denominator = b * d;
      return new Rational2(numerator, denominator);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const IntervalClass = other.constructor;
      const newThisAsInterval = new IntervalClass(this, this);
      return newThisAsInterval.multiply(other);
    } else {
      throw new Error(`Cannot multiply Rational by ${other.constructor.name}`);
    }
  }
  divide(other) {
    const parts = Rational2.#canonicalParts(other);
    if (parts) {
      if (parts[0] === 0n)
        throw new Error("Division by zero");
      return Rational2.#fromCanonical(...reducedQuotient(this.#numerator, this.#denominator, parts[0], parts[1]));
    }
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("divide", this);
    }
    if (isCoreInteger(other)) {
      if (other.value === 0n) {
        throw new Error("Division by zero");
      }
      const otherAsRational = new Rational2(other.value, 1n);
      return this.divide(otherAsRational);
    } else if (other instanceof Rational2) {
      if (other.numerator === 0n) {
        throw new Error("Division by zero");
      }
      const a = this.#numerator;
      const b = this.#denominator;
      const c = other.numerator;
      const d = other.denominator;
      const numerator = a * d;
      const denominator = b * c;
      return new Rational2(numerator, denominator);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const IntervalClass = other.constructor;
      const newThisAsInterval = new IntervalClass(this, this);
      return newThisAsInterval.divide(other);
    } else {
      throw new Error(`Cannot divide Rational by ${other.constructor.name}`);
    }
  }
  possibleRelationsTo(other) {
    if (plainIntegerOperand(other) !== undefined)
      other = new Rational2(other);
    if (other?.isCertifiedApproximation === true)
      other = other.enclosure;
    if (isCoreInteger(other))
      other = new Rational2(other.value, 1n);
    if (other instanceof Rational2)
      return this.lessThan(other) ? 1 : this.greaterThan(other) ? 4 : 2;
    if (other?.low && other?.high) {
      let mask = 0;
      if (this.lessThan(other.high))
        mask |= 1;
      if (other.low.lessThanOrEqual(this) && this.lessThanOrEqual(other.high))
        mask |= 2;
      if (this.greaterThan(other.low))
        mask |= 4;
      return mask;
    }
    throw new TypeError("Possible relations require a Core numeric value");
  }
  negate() {
    return new Rational2(-this.#numerator, this.#denominator);
  }
  reciprocal() {
    if (this.#numerator === 0n) {
      throw new Error("Cannot take reciprocal of zero");
    }
    return new Rational2(this.#denominator, this.#numerator);
  }
  pow(exponent) {
    const n = toExactBigInt(exponent, "Exponent");
    if (n === 0n) {
      if (this.#numerator === 0n) {
        throw new Error("Zero cannot be raised to the power of zero");
      }
      return new Rational2(1);
    }
    if (this.#numerator === 0n && n < 0n) {
      throw new Error("Zero cannot be raised to a negative power");
    }
    if (n < 0n) {
      const reciprocal = this.reciprocal();
      return reciprocal.pow(-n);
    }
    return new Rational2(this.#numerator ** n, this.#denominator ** n);
  }
  equals(other) {
    const [numerator, denominator] = exactParts(other);
    return this.#numerator === numerator && this.#denominator === denominator;
  }
  compareTo(other) {
    const [numerator, denominator] = exactParts(other);
    const crossProduct1 = this.#numerator * denominator;
    const crossProduct2 = this.#denominator * numerator;
    if (crossProduct1 < crossProduct2)
      return -1;
    if (crossProduct1 > crossProduct2)
      return 1;
    return 0;
  }
  lessThan(other) {
    return this.compareTo(other) < 0;
  }
  lessThanOrEqual(other) {
    return this.compareTo(other) <= 0;
  }
  greaterThan(other) {
    return this.compareTo(other) > 0;
  }
  greaterThanOrEqual(other) {
    return this.compareTo(other) >= 0;
  }
  abs() {
    return this.#numerator < 0n ? this.negate() : new Rational2(this.#numerator, this.#denominator);
  }
  floor() {
    return new Rational2.#Integer(roundedQuotient(this.#numerator, this.#denominator, "floor"));
  }
  ceil() {
    return new Rational2.#Integer(roundedQuotient(this.#numerator, this.#denominator, "ceil"));
  }
  trunc() {
    return new Rational2.#Integer(roundedQuotient(this.#numerator, this.#denominator, "toward-zero"));
  }
  round(mode = "half-up") {
    checkRoundingMode(mode);
    return new Rational2.#Integer(roundedQuotient(this.#numerator, this.#denominator, mode, Rational2.#roundingInfo));
  }
  static #roundingInfo(numerator, denominator, f, r) {
    const I = Rational2.#Integer;
    return Object.freeze({
      value: new Rational2(numerator, denominator),
      floor: new I(f),
      ceil: new I(f + 1n),
      fraction: new Rational2(r, denominator)
    });
  }
  roundTo(places, mode = "half-up") {
    if (!Number.isSafeInteger(places)) {
      throw new RangeError("Decimal places must be a safe integer");
    }
    checkRoundingMode(mode);
    const scale = 10n ** BigInt(Math.abs(places));
    if (places >= 0) {
      return new Rational2(roundedQuotient(this.#numerator * scale, this.#denominator, mode, Rational2.#roundingInfo), scale);
    }
    return new Rational2(roundedQuotient(this.#numerator, this.#denominator * scale, mode, Rational2.#roundingInfo) * scale);
  }
  digitAt(k, base = 10) {
    const b = Rational2.#placeBase(base);
    if (!Number.isSafeInteger(k))
      throw new RangeError("Place must be a safe integer");
    let n = this.#numerator < 0n ? -this.#numerator : this.#numerator;
    let d = this.#denominator;
    if (k >= 0)
      d *= b ** BigInt(k);
    else
      n *= b ** BigInt(-k);
    return Number(n / d % b);
  }
  placeValue(k, base = 10) {
    const b = Rational2.#placeBase(base);
    const digit = BigInt(this.digitAt(k, base)) * (this.#numerator < 0n ? -1n : 1n);
    return k >= 0 ? new Rational2(digit * b ** BigInt(k)) : new Rational2(digit, b ** BigInt(-k));
  }
  static #placeBase(base) {
    if (!Number.isSafeInteger(base) || base < 2)
      throw new RangeError("Base must be an integer of at least 2");
    return BigInt(base);
  }
  static #Integer = null;
  static _registerInteger(IntegerClass) {
    Rational2.#Integer = IntegerClass;
  }
  toJSON() {
    return {
      $ratmath: "Rational",
      numerator: this.#numerator.toString(),
      denominator: this.#denominator.toString()
    };
  }
  toString(base, options) {
    if (base === undefined) {
      if (this.#denominator === 1n) {
        return this.#numerator.toString();
      }
      return `${this.#numerator}/${this.#denominator}`;
    }
    let baseSystem;
    if (base instanceof BaseSystem2) {
      baseSystem = base;
    } else if (typeof base === "number") {
      baseSystem = BaseSystem2.fromBase(base);
    } else {
      return this.toString();
    }
    return this.toRepeatingBase(baseSystem, options);
  }
  toRepeatingBase(baseSystem, options) {
    return this.toRepeatingBaseWithPeriod(baseSystem, options).baseStr;
  }
  toRepeatingBaseWithPeriod(baseSystem, options = {}) {
    if (!(baseSystem instanceof BaseSystem2)) {
      throw new Error("Argument must be a BaseSystem");
    }
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
      throw new TypeError("Base-expansion options must be an object");
    }
    const {
      useRepeatNotation = true,
      limit = Rational2.DEFAULT_BASE_LIMIT
    } = options;
    if (typeof useRepeatNotation !== "boolean") {
      throw new TypeError("Base-expansion useRepeatNotation option must be a boolean");
    }
    if (!Number.isSafeInteger(limit) || limit < 1) {
      throw new RangeError("Base-expansion limit must be a positive safe integer");
    }
    if (!baseSystem.supportsPositionalFractions) {
      if (this.#denominator === 1n) {
        return {
          baseStr: baseSystem.fromDecimal(this.#numerator),
          period: 0,
          limitHit: false
        };
      }
      throw new RangeError("Fractional radix expansion requires a conventional positional BaseSystem; use toBase() for an exact fraction");
    }
    if (this.#numerator < 0n) {
      const result = this.negate().toRepeatingBaseWithPeriod(baseSystem, options);
      return {
        baseStr: "-" + result.baseStr,
        period: result.period,
        limitHit: result.limitHit
      };
    }
    const baseBigInt = BigInt(baseSystem.base);
    let num = this.#numerator;
    let den = this.#denominator;
    const integerPart = num / den;
    let remainder = num % den;
    let result = baseSystem.fromDecimal(integerPart);
    if (remainder === 0n) {
      return { baseStr: result, period: 0, limitHit: false };
    }
    result += ".";
    const remainders = new Map;
    let fractionParts = [];
    let cycleStartIndex = -1;
    let limitHit = false;
    while (remainder !== 0n) {
      if (remainders.has(remainder)) {
        cycleStartIndex = remainders.get(remainder);
        break;
      }
      if (fractionParts.length >= limit) {
        limitHit = true;
        break;
      }
      remainders.set(remainder, fractionParts.length);
      remainder *= baseBigInt;
      const digit = remainder / den;
      remainder = remainder % den;
      fractionParts.push(baseSystem.getChar(digit));
    }
    let period = 0;
    if (cycleStartIndex !== -1) {
      const nonRepeating = fractionParts.slice(0, cycleStartIndex).join("");
      const repeating = fractionParts.slice(cycleStartIndex).join("");
      period = fractionParts.length - cycleStartIndex;
      const formattedNonRepeating = useRepeatNotation ? Rational2.#formatRepeatedDigits(nonRepeating) : nonRepeating;
      const formattedRepeating = useRepeatNotation ? Rational2.#formatRepeatedDigits(repeating) : repeating;
      result += formattedNonRepeating + "#" + formattedRepeating;
    } else if (remainder === 0n) {
      const terminating = fractionParts.join("");
      const formattedTerminating = useRepeatNotation ? Rational2.#formatRepeatedDigits(terminating) : terminating;
      result += formattedTerminating + "#0";
    } else {
      const partial = fractionParts.join("");
      const formattedPartial = useRepeatNotation ? Rational2.#formatRepeatedDigits(partial) : partial;
      result += formattedPartial + "...";
      period = -1;
    }
    return { baseStr: result, period, limitHit };
  }
  periodModulo(baseSystem, limit = Rational2.DEFAULT_PERIOD_MODULO_LIMIT) {
    if (!(baseSystem instanceof BaseSystem2)) {
      throw new Error("Argument must be a BaseSystem");
    }
    if (!Number.isSafeInteger(limit) || limit < 1) {
      throw new RangeError("Period limit must be a positive safe integer");
    }
    let den = this.#denominator;
    if (den === 1n)
      return 0;
    if (!baseSystem.supportsPositionalFractions) {
      throw new RangeError("Period calculation requires a conventional positional BaseSystem");
    }
    const baseBigInt = BigInt(baseSystem.base);
    let common = this.#gcd(den, baseBigInt);
    while (common > 1n) {
      den /= common;
      common = this.#gcd(den, baseBigInt);
    }
    if (den === 1n)
      return 0;
    let k = 1;
    let power = baseBigInt % den;
    while (power !== 1n && k <= limit) {
      power = power * baseBigInt % den;
      k++;
    }
    if (k > limit) {
      throw new Error(`Period calculation exceeded limit of ${limit} iterations. Period is likely > ${limit}.`);
    }
    return k;
  }
  toBase(baseSystem) {
    if (!(baseSystem instanceof BaseSystem2)) {
      throw new Error("Argument must be a BaseSystem");
    }
    const numStr = baseSystem.fromDecimal(this.#numerator);
    if (this.#denominator === 1n) {
      return numStr;
    }
    const denStr = baseSystem.fromDecimal(this.#denominator);
    return `${numStr}/${denStr}`;
  }
  toMixedString() {
    if (this.#denominator === 1n || this.#numerator === 0n) {
      return this.#numerator.toString();
    }
    this.#computeWholePart();
    if (this.#remainder === 0n) {
      return this.#isNegative ? `-${this.#wholePart}` : `${this.#wholePart}`;
    }
    if (this.#wholePart === 0n) {
      return this.#isNegative ? `-${this.#remainder}/${this.#denominator}` : `${this.#remainder}/${this.#denominator}`;
    } else {
      return this.#isNegative ? `-${this.#wholePart}..${this.#remainder}/${this.#denominator}` : `${this.#wholePart}..${this.#remainder}/${this.#denominator}`;
    }
  }
  toNumber() {
    const numerator = this.#numerator;
    const denominator = this.#denominator;
    if (numerator === 0n)
      return 0;
    const SAFE = 9007199254740992n;
    if (numerator < SAFE && numerator > -SAFE && denominator < SAFE) {
      return Number(numerator) / Number(denominator);
    }
    const magnitude = numerator < 0n ? -numerator : numerator;
    const shift = 64 - (bitLength(magnitude) - bitLength(denominator));
    const quotient = shift >= 0 ? (magnitude << BigInt(shift)) / denominator : magnitude / (denominator << BigInt(-shift));
    const half = Math.trunc(shift / 2);
    const value = Number(quotient) * 2 ** -half * 2 ** -(shift - half);
    return numerator < 0n ? -value : value;
  }
  toRepeatingDecimal(limit = Rational2.MAX_PERIOD_DIGITS, onLimit = "error") {
    const result = this.toRepeatingDecimalWithPeriod({ limit, onLimit });
    return result.decimal;
  }
  toRepeatingDecimalWithPeriod(options = true, legacyLimit, legacyOnLimit) {
    if (typeof options !== "boolean" && (options === null || typeof options !== "object" || Array.isArray(options))) {
      throw new TypeError("Repeating-decimal options must be a boolean or an object");
    }
    const normalized = typeof options === "boolean" ? {
      useRepeatNotation: options,
      limit: legacyLimit ?? Rational2.MAX_PERIOD_DIGITS,
      onLimit: legacyOnLimit ?? "error"
    } : {
      useRepeatNotation: options?.useRepeatNotation ?? true,
      limit: options?.limit ?? Rational2.MAX_PERIOD_DIGITS,
      onLimit: options?.onLimit ?? "error"
    };
    const { useRepeatNotation, limit, onLimit } = normalized;
    if (typeof useRepeatNotation !== "boolean") {
      throw new TypeError("Repeating-decimal useRepeatNotation option must be a boolean");
    }
    if (!Number.isSafeInteger(limit) || limit < 1) {
      throw new RangeError("Repeating-decimal limit must be a positive safe integer");
    }
    if (!new Set(["trunc", "null", "error"]).has(onLimit)) {
      throw new TypeError('onLimit must be "trunc", "null", or "error"');
    }
    if (this.#numerator === 0n) {
      return { decimal: "0", period: 0, truncated: false };
    }
    this.#computeWholePart();
    this.#computeDecimalMetadata(limit);
    let result = (this.#isNegative ? "-" : "") + this.#wholePart.toString();
    if (this.#isTerminating) {
      if (this.#initialSegment) {
        const formattedInitial = useRepeatNotation ? Rational2.#formatRepeatedDigits(this.#initialSegment, 7) : this.#initialSegment;
        result += "." + formattedInitial + "#0";
      }
      return { decimal: result, period: 0, truncated: false };
    } else {
      const overLimit = this.#periodLength === -1 || this.#periodLength > limit;
      if (overLimit) {
        if (onLimit === "null") {
          return { decimal: null, period: this.#periodLength, truncated: true };
        }
        if (onLimit === "error") {
          const period = this.#periodLength === -1 ? `more than ${Rational2.MAX_PERIOD_CHECK.toLocaleString()}` : this.#periodLength.toString();
          throw new RangeError(`Repeating decimal period is ${period} digits, exceeding limit ${limit}`);
        }
        const initial = useRepeatNotation ? Rational2.#formatRepeatedDigits(this.#initialSegment, 7) : this.#initialSegment;
        const periodPrefix = this.#periodDigits.slice(0, limit);
        const decimal = `${result}.${initial}#${periodPrefix}...`;
        return { decimal, period: this.#periodLength, truncated: true };
      }
      const periodDigits = this.#periodDigits;
      const formattedInitial = useRepeatNotation ? Rational2.#formatRepeatedDigits(this.#initialSegment, 7) : this.#initialSegment;
      const displayPeriod = useRepeatNotation ? Rational2.#formatRepeatedDigits(periodDigits, 7) : periodDigits;
      if (this.#initialSegment) {
        result += "." + formattedInitial + "#" + displayPeriod;
      } else {
        result += ".#" + displayPeriod;
      }
      return {
        decimal: result,
        period: this.#periodLength,
        truncated: false
      };
    }
  }
  static #countFactorsOf2(n) {
    if (n === 0n)
      return 0;
    let count = 0;
    while ((n & 1n) === 0n) {
      n >>= 1n;
      count++;
    }
    return count;
  }
  static #countFactorsOf5(n) {
    if (n === 0n)
      return 0;
    let count = 0;
    const powers = [
      { exp: 16, value: POWERS_OF_5["16"] },
      { exp: 8, value: POWERS_OF_5["8"] },
      { exp: 4, value: POWERS_OF_5["4"] },
      { exp: 2, value: POWERS_OF_5["2"] },
      { exp: 1, value: POWERS_OF_5["1"] }
    ];
    for (const { exp, value } of powers) {
      while (n % value === 0n) {
        n /= value;
        count += exp;
      }
    }
    return count;
  }
  #computeWholePart() {
    if (this.#wholePart !== undefined)
      return;
    const absNumerator = this.#numerator < 0n ? -this.#numerator : this.#numerator;
    this.#wholePart = absNumerator / this.#denominator;
    this.#remainder = absNumerator % this.#denominator;
  }
  #computeLeadingZerosInPeriod(periodRemainder) {
    if (periodRemainder * 10n >= this.#denominator)
      return 0;
    let firstNonzeroPosition = this.#denominator.toString().length - periodRemainder.toString().length;
    if (periodRemainder * 10n ** BigInt(firstNonzeroPosition) < this.#denominator) {
      firstNonzeroPosition += 1;
    }
    return Math.max(0, firstNonzeroPosition - 1);
  }
  #computeDecimalMetadata(maxPeriodDigits = Rational2.MAX_PERIOD_DIGITS) {
    if (this.#periodLength !== undefined && this.#maxPeriodDigitsComputed !== undefined && this.#maxPeriodDigitsComputed >= maxPeriodDigits && this.#maxPeriodCheckComputed === Rational2.MAX_PERIOD_CHECK)
      return;
    this.#computeWholePart();
    if (this.#remainder === 0n) {
      this.#initialSegment = "";
      this.#periodDigits = "";
      this.#periodLength = 0;
      this.#isTerminating = true;
      this.#factorsOf2 = 0;
      this.#factorsOf5 = 0;
      this.#leadingZerosInPeriod = 0;
      this.#initialSegmentLeadingZeros = 0;
      this.#initialSegmentRest = "";
      this.#periodDigitsRest = "";
      this.#maxPeriodDigitsComputed = maxPeriodDigits;
      this.#maxPeriodCheckComputed = Rational2.MAX_PERIOD_CHECK;
      return;
    }
    this.#factorsOf2 = Rational2.#countFactorsOf2(this.#denominator);
    this.#factorsOf5 = Rational2.#countFactorsOf5(this.#denominator);
    const initialSegmentLength = Math.max(this.#factorsOf2, this.#factorsOf5);
    let reducedDen = this.#denominator;
    for (let i = 0;i < this.#factorsOf2; i++) {
      reducedDen /= 2n;
    }
    for (let i = 0;i < this.#factorsOf5; i++) {
      reducedDen /= 5n;
    }
    if (reducedDen === 1n) {
      const digits = [];
      let currentRemainder = this.#remainder;
      for (let i = 0;i < initialSegmentLength && currentRemainder !== 0n; i++) {
        currentRemainder *= 10n;
        const digit = currentRemainder / this.#denominator;
        digits.push(digit.toString());
        currentRemainder = currentRemainder % this.#denominator;
      }
      this.#initialSegment = digits.join("");
      this.#periodDigits = "";
      this.#periodLength = 0;
      this.#isTerminating = true;
      this.#leadingZerosInPeriod = 0;
      this.#computeDecimalPartBreakdown();
      this.#maxPeriodDigitsComputed = maxPeriodDigits;
      this.#maxPeriodCheckComputed = Rational2.MAX_PERIOD_CHECK;
      return;
    }
    const maxPeriodCheck = Rational2.MAX_PERIOD_CHECK;
    if (!Number.isSafeInteger(maxPeriodCheck) || maxPeriodCheck < 1) {
      throw new RangeError("Maximum period check must be a positive safe integer");
    }
    let periodLength = 1;
    let remainder = 10n % reducedDen;
    while (remainder !== 1n && periodLength < maxPeriodCheck) {
      periodLength++;
      remainder = remainder * 10n % reducedDen;
    }
    this.#periodLength = remainder === 1n ? periodLength : -1;
    this.#isTerminating = false;
    const initialDigits = [];
    let currentRemainder = this.#remainder;
    for (let i = 0;i < initialSegmentLength && currentRemainder !== 0n; i++) {
      currentRemainder *= 10n;
      const digit = currentRemainder / this.#denominator;
      initialDigits.push(digit.toString());
      currentRemainder = currentRemainder % this.#denominator;
    }
    this.#leadingZerosInPeriod = this.#computeLeadingZerosInPeriod(currentRemainder);
    const periodDigitsToCompute = this.#periodLength === -1 ? maxPeriodDigits : this.#periodLength > maxPeriodDigits ? maxPeriodDigits : this.#periodLength;
    const periodDigits = [];
    if (currentRemainder !== 0n) {
      for (let i = 0;i < periodDigitsToCompute; i++) {
        currentRemainder *= 10n;
        const digit = currentRemainder / this.#denominator;
        periodDigits.push(digit.toString());
        currentRemainder = currentRemainder % this.#denominator;
      }
    }
    this.#initialSegment = initialDigits.join("");
    this.#periodDigits = periodDigits.join("");
    this.#computeDecimalPartBreakdown();
    this.#maxPeriodDigitsComputed = maxPeriodDigits;
    this.#maxPeriodCheckComputed = maxPeriodCheck;
  }
  #computeDecimalPartBreakdown() {
    let leadingZeros = 0;
    const initialSegment = this.#initialSegment || "";
    for (let i = 0;i < initialSegment.length; i++) {
      if (initialSegment[i] === "0") {
        leadingZeros++;
      } else {
        break;
      }
    }
    this.#initialSegmentLeadingZeros = leadingZeros;
    this.#initialSegmentRest = initialSegment.substring(leadingZeros);
    const periodDigits = this.#periodDigits || "";
    this.#periodDigitsRest = periodDigits.substring(this.#leadingZerosInPeriod);
  }
  computeDecimalMetadata(maxPeriodDigits = Rational2.MAX_PERIOD_DIGITS) {
    if (!Number.isSafeInteger(maxPeriodDigits) || maxPeriodDigits < 1) {
      throw new RangeError("Maximum period digits must be a positive safe integer");
    }
    if (this.#numerator === 0n) {
      return {
        initialSegment: "",
        periodDigits: "",
        periodLength: 0,
        isTerminating: true
      };
    }
    this.#computeDecimalMetadata(maxPeriodDigits);
    const periodDigits = this.#periodDigits.slice(0, maxPeriodDigits);
    return {
      wholePart: this.#wholePart,
      initialSegment: this.#initialSegment,
      initialSegmentLeadingZeros: this.#initialSegmentLeadingZeros,
      initialSegmentRest: this.#initialSegmentRest,
      periodDigits,
      periodLength: this.#periodLength,
      leadingZerosInPeriod: this.#leadingZerosInPeriod,
      periodDigitsRest: periodDigits.substring(this.#leadingZerosInPeriod),
      isTerminating: this.#isTerminating
    };
  }
  static #formatRepeatedDigits(digits, threshold = 6) {
    if (!digits || digits.length === 0)
      return digits;
    let result = "";
    let i = 0;
    while (i < digits.length) {
      let currentChar = digits[i];
      let count = 1;
      while (i + count < digits.length && digits[i + count] === currentChar) {
        count++;
      }
      if (count >= threshold) {
        result += `{${currentChar}~${count}}`;
      } else {
        result += currentChar.repeat(count);
      }
      i += count;
    }
    return result;
  }
  extractPeriodSegment(initialSegment, periodLength, digitsRequested) {
    if (periodLength === 0 || periodLength === -1) {
      return "";
    }
    const digitsToReturn = Math.min(digitsRequested, periodLength);
    const periodDigits = [];
    let currentRemainder = this.#numerator % this.#denominator;
    const isNegative = this.#numerator < 0n;
    if (isNegative) {
      currentRemainder = -currentRemainder;
    }
    for (let i = 0;i < initialSegment.length; i++) {
      currentRemainder *= 10n;
      currentRemainder = currentRemainder % this.#denominator;
    }
    for (let i = 0;i < digitsToReturn; i++) {
      currentRemainder *= 10n;
      const digit = currentRemainder / this.#denominator;
      periodDigits.push(digit.toString());
      currentRemainder = currentRemainder % this.#denominator;
    }
    return periodDigits.join("");
  }
  toDecimal(maxDigits = Rational2.DEFAULT_DECIMAL_DIGITS) {
    if (!Number.isSafeInteger(maxDigits) || maxDigits < 1) {
      throw new RangeError("Decimal digit limit must be a positive safe integer");
    }
    if (this.#numerator === 0n) {
      return "0";
    }
    const isNegative = this.#numerator < 0n;
    const num = isNegative ? -this.#numerator : this.#numerator;
    const den = this.#denominator;
    const integerPart = num / den;
    let remainder = num % den;
    if (remainder === 0n) {
      return (isNegative ? "-" : "") + integerPart.toString();
    }
    const digits = [];
    for (let i = 0;i < maxDigits && remainder !== 0n; i++) {
      remainder *= 10n;
      const digit = remainder / den;
      digits.push(digit.toString());
      remainder = remainder % den;
    }
    let result = (isNegative ? "-" : "") + integerPart.toString();
    if (digits.length > 0) {
      result += "." + digits.join("");
    }
    return result;
  }
  E(exponent) {
    const exp = toExactBigInt(exponent, "Exponent");
    let powerOf10;
    if (exp >= 0n) {
      powerOf10 = new Rational2(10n ** exp, 1n);
    } else {
      powerOf10 = new Rational2(1n, 10n ** -exp);
    }
    return this.multiply(powerOf10);
  }
  #generatePeriodInfo(showPeriodInfo) {
    if (!showPeriodInfo || this.#isTerminating) {
      return "";
    }
    const info = [];
    if (this.#initialSegmentLeadingZeros > 0) {
      info.push(`initial: ${this.#initialSegmentLeadingZeros} zeros`);
    }
    if (this.#leadingZerosInPeriod > 0) {
      info.push(`period starts: +${this.#leadingZerosInPeriod} zeros`);
    }
    if (this.#periodLength === -1) {
      info.push(`period: >${Rational2.MAX_PERIOD_CHECK.toLocaleString()}`);
    } else if (this.#periodLength > 0) {
      info.push(`period: ${this.#periodLength}`);
    }
    return info.length > 0 ? ` {${info.join(", ")}}` : "";
  }
  toScientificNotation(useRepeatNotation = true, precision = Rational2.DEFAULT_SCIENTIFIC_PRECISION, showPeriodInfo = false) {
    if (typeof useRepeatNotation !== "boolean") {
      throw new TypeError("Scientific-notation useRepeatNotation must be a boolean");
    }
    if (typeof showPeriodInfo !== "boolean") {
      throw new TypeError("Scientific-notation showPeriodInfo must be a boolean");
    }
    if (!Number.isSafeInteger(precision) || precision < 1) {
      throw new RangeError("Scientific-notation precision must be a positive safe integer");
    }
    if (this.#numerator === 0n) {
      return "0";
    }
    this.#computeWholePart();
    this.#computeDecimalMetadata(precision);
    const prefix = this.#isNegative ? "-" : "";
    const format = (digits) => useRepeatNotation ? Rational2.#formatRepeatedDigits(digits, 7) : digits;
    if (!this.#isTerminating && (this.#periodLength === -1 || this.#periodLength > precision)) {
      let numerator = this.#numerator < 0n ? -this.#numerator : this.#numerator;
      let denominator = this.#denominator;
      let exponent = 0;
      while (numerator >= denominator * 10n) {
        denominator *= 10n;
        exponent += 1;
      }
      while (numerator < denominator) {
        numerator *= 10n;
        exponent -= 1;
      }
      const digits = [];
      for (let i = 0;i < precision; i += 1) {
        digits.push((numerator / denominator).toString());
        numerator = numerator % denominator * 10n;
      }
      const mantissa = digits[0] + (digits.length > 1 ? `.${digits.slice(1).join("")}` : "") + "...";
      const result = `${prefix}${mantissa}E${exponent}`;
      return result + this.#generatePeriodInfo(showPeriodInfo);
    }
    const whole = this.#wholePart.toString();
    const period = this.#periodDigits;
    let firstDigit;
    let exponent;
    let nonRepeatingTail = "";
    let scientificPeriod = period;
    if (this.#wholePart > 0n) {
      firstDigit = whole[0];
      exponent = whole.length - 1;
      const wholeTail = whole.slice(1);
      nonRepeatingTail = wholeTail + this.#initialSegment;
    } else if (this.#initialSegmentRest !== "") {
      const index = this.#initialSegmentLeadingZeros;
      firstDigit = this.#initialSegment[index];
      exponent = -(index + 1);
      nonRepeatingTail = this.#initialSegment.slice(index + 1);
    } else {
      const index = period.search(/[1-9]/);
      firstDigit = period[index];
      exponent = -(this.#initialSegment.length + index + 1);
      scientificPeriod = period.slice(index + 1) + period.slice(0, index + 1);
    }
    if (!this.#isTerminating) {
      while (nonRepeatingTail.length > 0 && nonRepeatingTail.at(-1) === scientificPeriod.at(-1)) {
        nonRepeatingTail = nonRepeatingTail.slice(0, -1);
        scientificPeriod = scientificPeriod.at(-1) + scientificPeriod.slice(0, -1);
      }
    }
    if (this.#isTerminating) {
      const tail = nonRepeatingTail.replace(/0+$/, "");
      const shown = tail.slice(0, Math.max(0, precision - 1));
      const ellipsis = tail.length > shown.length ? "..." : "";
      return `${prefix}${firstDigit}${shown ? `.${shown}` : ""}${ellipsis}E${exponent}`;
    }
    const initial = format(nonRepeatingTail);
    const repeated = format(scientificPeriod);
    const mantissa = `${firstDigit}.${initial}#${repeated}`;
    const result = `${prefix}${mantissa}E${exponent}`;
    return result + this.#generatePeriodInfo(showPeriodInfo);
  }
  static from(value) {
    if (value instanceof Rational2) {
      return new Rational2(value.numerator, value.denominator);
    }
    return new Rational2(value);
  }
  static DEFAULT_CF_LIMIT = 1000;
  static #continuedFractionArray(cfArray) {
    if (!Array.isArray(cfArray) || cfArray.length === 0) {
      throw new Error("Continued fraction array cannot be empty");
    }
    const cf = cfArray.map((term) => {
      if (typeof term === "number") {
        return toExactBigInt(term, "Continued fraction term");
      }
      if (typeof term === "bigint") {
        return term;
      }
      throw new Error(`Invalid continued fraction term: ${term}`);
    });
    for (let i = 1;i < cf.length; i++) {
      if (cf[i] <= 0n) {
        throw new Error(`Continued fraction terms must be positive: ${cf[i]}`);
      }
    }
    return cf;
  }
  static #continuedFractionString(cfString) {
    if (typeof cfString !== "string") {
      throw new TypeError("Continued fraction must be a string");
    }
    if (/^[-+]\d/.test(cfString) && cfString.includes(".~")) {
      const terms = Rational2.#continuedFractionString(cfString.slice(1));
      return cfString[0] === "-" ? negateContinuedFraction(terms) : terms;
    }
    const cfMatch = cfString.match(/^~?(-?\d+)\.~(.*)$/);
    if (!cfMatch) {
      throw new Error("Invalid continued fraction format");
    }
    const [, integerPart, cfTermsStr] = cfMatch;
    const intPart = BigInt(integerPart);
    if (cfTermsStr === "0") {
      return [intPart];
    }
    if (cfTermsStr === "") {
      throw new Error("Continued fraction must have at least one term after .~");
    }
    if (cfTermsStr.endsWith("~")) {
      throw new Error("Continued fraction cannot end with ~");
    }
    if (cfTermsStr.includes("~~")) {
      throw new Error("Invalid continued fraction format: double tilde");
    }
    const cfTerms = cfTermsStr.split("~").map((term) => {
      if (!/^\d+$/.test(term)) {
        throw new Error(`Invalid continued fraction term: ${term}`);
      }
      const termValue = BigInt(term);
      if (termValue <= 0n) {
        throw new Error(`Continued fraction terms must be positive integers: ${term}`);
      }
      return termValue;
    });
    return [intPart, ...cfTerms];
  }
  static #convergentsForCoefficients(cf, maxCount, intermediates = false) {
    let previousPreviousNumerator = 0n;
    let previousNumerator = 1n;
    let previousPreviousDenominator = 1n;
    let previousDenominator = 0n;
    const convergents = [];
    for (let index = 0;index < cf.length; index++) {
      const coefficient = cf[index];
      let currentNumerator;
      let currentDenominator;
      if (index > 0 && intermediates) {
        for (let multiplier = 1n;multiplier <= coefficient; multiplier++) {
          currentNumerator = multiplier * previousNumerator + previousPreviousNumerator;
          currentDenominator = multiplier * previousDenominator + previousPreviousDenominator;
          convergents.push(new Rational2(currentNumerator, currentDenominator));
          if (convergents.length >= maxCount) {
            return convergents;
          }
        }
      } else {
        currentNumerator = coefficient * previousNumerator + previousPreviousNumerator;
        currentDenominator = coefficient * previousDenominator + previousPreviousDenominator;
        convergents.push(new Rational2(currentNumerator, currentDenominator));
        if (convergents.length >= maxCount) {
          return convergents;
        }
      }
      previousPreviousNumerator = previousNumerator;
      previousNumerator = currentNumerator;
      previousPreviousDenominator = previousDenominator;
      previousDenominator = currentDenominator;
    }
    return convergents;
  }
  static fromContinuedFraction(cfArray) {
    const cf = Rational2.#continuedFractionArray(cfArray);
    if (cf.length === 1) {
      return new Rational2(cf[0], 1n);
    }
    let p_prev = 1n;
    let p_curr = cf[0];
    let q_prev = 0n;
    let q_curr = 1n;
    for (let i = 1;i < cf.length; i++) {
      const a = cf[i];
      const p_next = a * p_curr + p_prev;
      const q_next = a * q_curr + q_prev;
      p_prev = p_curr;
      p_curr = p_next;
      q_prev = q_curr;
      q_curr = q_next;
    }
    return new Rational2(p_curr, q_curr);
  }
  #continuedFractionResult(maxTerms, long) {
    if (this.#denominator === 1n) {
      const completeCoefficients = long ? [this.#numerator - 1n, 1n] : [this.#numerator];
      return {
        coefficients: completeCoefficients.slice(0, maxTerms),
        complete: completeCoefficients.length <= maxTerms
      };
    }
    const coefficients = [];
    let numerator = this.#numerator;
    let denominator = this.#denominator;
    const negative = numerator < 0n;
    if (negative)
      numerator = -numerator;
    let integerPart = numerator / denominator;
    if (negative) {
      integerPart = -integerPart;
      if (numerator % denominator !== 0n) {
        integerPart -= 1n;
        numerator = denominator - numerator % denominator;
      } else {
        numerator %= denominator;
      }
    } else {
      numerator %= denominator;
    }
    coefficients.push(integerPart);
    while (numerator !== 0n && coefficients.length < maxTerms) {
      coefficients.push(denominator / numerator);
      const remainder = denominator % numerator;
      denominator = numerator;
      numerator = remainder;
    }
    if (numerator !== 0n) {
      return { coefficients, complete: false };
    }
    if (coefficients.length > 1 && coefficients[coefficients.length - 1] === 1n) {
      coefficients[coefficients.length - 2] += 1n;
      coefficients.pop();
    }
    if (!long) {
      return { coefficients, complete: true };
    }
    const longCoefficients = coefficients.slice();
    longCoefficients[longCoefficients.length - 1] -= 1n;
    longCoefficients.push(1n);
    return {
      coefficients: longCoefficients.slice(0, maxTerms),
      complete: longCoefficients.length <= maxTerms
    };
  }
  toContinuedFraction(options) {
    const { maxTerms, long } = continuedFractionOptions(options, Rational2.DEFAULT_CF_LIMIT);
    if (!Number.isSafeInteger(maxTerms) || maxTerms < 1) {
      throw new RangeError("Continued-fraction term limit must be a positive safe integer");
    }
    return this.#continuedFractionResult(maxTerms, long).coefficients;
  }
  toContinuedFractionString(options) {
    const { maxTerms, long } = continuedFractionOptions(options, Rational2.DEFAULT_CF_LIMIT);
    if (!Number.isSafeInteger(maxTerms) || maxTerms < 1) {
      throw new RangeError("Continued-fraction term limit must be a positive safe integer");
    }
    const { coefficients: cf, complete } = this.#continuedFractionResult(maxTerms, long);
    if (cf.length === 1) {
      return complete ? `${cf[0]}.~0` : `${cf[0]}.~...`;
    }
    const intPart = cf[0];
    const cfTerms = cf.slice(1);
    const suffix = complete ? "" : "~...";
    const sign = intPart < 0n ? "~" : "";
    return `${sign}${intPart}.~${cfTerms.join("~")}${suffix}`;
  }
  static fromContinuedFractionString(cfString) {
    return Rational2.fromContinuedFraction(Rational2.#continuedFractionString(cfString));
  }
  convergents(options) {
    const { maxCount, long, intermediates } = convergentOptions(options, Rational2.DEFAULT_CF_LIMIT);
    if (!Number.isSafeInteger(maxCount) || maxCount < 1) {
      throw new RangeError("Convergent count must be a positive safe integer");
    }
    const cf = this.toContinuedFraction({ maxTerms: maxCount, long });
    return Rational2.#convergentsForCoefficients(cf, maxCount, intermediates);
  }
  getConvergent(n) {
    if (!Number.isSafeInteger(n) || n < 0) {
      throw new RangeError("Convergent index must be a nonnegative safe integer");
    }
    const requestedCount = Math.min(n + 1, Number.MAX_SAFE_INTEGER);
    const convergents = this.convergents(requestedCount);
    if (n >= convergents.length) {
      throw new Error(`Convergent index ${n} out of range [0, ${convergents.length - 1}]`);
    }
    return convergents[n];
  }
  static convergentsFromCF(cfInput, maxCount = Rational2.DEFAULT_CF_LIMIT) {
    if (!Number.isSafeInteger(maxCount) || maxCount < 1) {
      throw new RangeError("Convergent count must be a positive safe integer");
    }
    const cf = typeof cfInput === "string" ? Rational2.#continuedFractionString(cfInput) : Rational2.#continuedFractionArray(cfInput);
    return Rational2.#convergentsForCoefficients(cf, maxCount);
  }
  approximationError(target) {
    if (!(target instanceof Rational2)) {
      throw new Error("Target must be a Rational");
    }
    return this.subtract(target).abs();
  }
  bestApproximation(maxDenominator) {
    maxDenominator = positiveDenominatorBound(maxDenominator);
    if (this.#denominator <= maxDenominator) {
      return new Rational2(this.#numerator, this.#denominator);
    }
    const negative = this.#numerator < 0n;
    let numerator = negative ? -this.#numerator : this.#numerator;
    let denominator = this.#denominator;
    let previousNumerator = 0n;
    let previousDenominator = 1n;
    let currentNumerator = 1n;
    let currentDenominator = 0n;
    while (denominator !== 0n) {
      const coefficient = numerator / denominator;
      const nextDenominator = previousDenominator + coefficient * currentDenominator;
      if (nextDenominator > maxDenominator) {
        break;
      }
      [previousNumerator, currentNumerator] = [
        currentNumerator,
        previousNumerator + coefficient * currentNumerator
      ];
      [previousDenominator, currentDenominator] = [
        currentDenominator,
        nextDenominator
      ];
      [numerator, denominator] = [
        denominator,
        numerator - coefficient * denominator
      ];
    }
    const multiplier = (maxDenominator - previousDenominator) / currentDenominator;
    const semiconvergentNumerator = previousNumerator + multiplier * currentNumerator;
    const semiconvergentDenominator = previousDenominator + multiplier * currentDenominator;
    const targetNumerator = negative ? -this.#numerator : this.#numerator;
    const semiconvergentError = targetNumerator * semiconvergentDenominator - semiconvergentNumerator * this.#denominator;
    const convergentError = targetNumerator * currentDenominator - currentNumerator * this.#denominator;
    const absoluteSemiconvergentError = semiconvergentError < 0n ? -semiconvergentError : semiconvergentError;
    const absoluteConvergentError = convergentError < 0n ? -convergentError : convergentError;
    const useConvergent = absoluteConvergentError * semiconvergentDenominator <= absoluteSemiconvergentError * currentDenominator;
    const resultNumerator = useConvergent ? currentNumerator : semiconvergentNumerator;
    const resultDenominator = useConvergent ? currentDenominator : semiconvergentDenominator;
    return new Rational2(negative ? -resultNumerator : resultNumerator, resultDenominator);
  }
  bestConvergent(maxDenominator) {
    maxDenominator = positiveDenominatorBound(maxDenominator);
    const negative = this.#numerator < 0n;
    let numerator = negative ? -this.#numerator : this.#numerator;
    let denominator = this.#denominator;
    let previousNumerator = 0n;
    let previousDenominator = 1n;
    let currentNumerator = 1n;
    let currentDenominator = 0n;
    while (denominator !== 0n) {
      const coefficient = numerator / denominator;
      const nextNumerator = previousNumerator + coefficient * currentNumerator;
      const nextDenominator = previousDenominator + coefficient * currentDenominator;
      if (nextDenominator > maxDenominator) {
        break;
      }
      [previousNumerator, currentNumerator] = [
        currentNumerator,
        nextNumerator
      ];
      [previousDenominator, currentDenominator] = [
        currentDenominator,
        nextDenominator
      ];
      [numerator, denominator] = [
        denominator,
        numerator - coefficient * denominator
      ];
    }
    return new Rational2(negative ? -currentNumerator : currentNumerator, currentDenominator);
  }
  bitLength() {
    return Math.max(bitLength(this.numerator), bitLength(this.denominator));
  }
}

// ../../core/src/rational-interval.js
function liftPlain(other) {
  const value = plainIntegerOperand(other);
  return value === undefined ? other : new Rational2(value);
}
function asInterval(other) {
  other = liftPlain(other);
  if (other?.isCertifiedApproximation === true)
    return other.enclosure;
  if (typeof other?.value === "bigint" && other.denominator === undefined) {
    other = new Rational2(other.value);
  }
  if (other instanceof Rational2)
    return new RationalInterval2(other, other);
  return other;
}
function hasTerminatingDecimal(value) {
  let denominator = value.denominator;
  while (denominator % 2n === 0n)
    denominator /= 2n;
  while (denominator % 5n === 0n)
    denominator /= 5n;
  return denominator === 1n;
}
function exactTerminatingDecimal(value) {
  if (!hasTerminatingDecimal(value))
    return null;
  const isNegative = value.numerator < 0n;
  const numerator = isNegative ? -value.numerator : value.numerator;
  let denominator = value.denominator;
  let twos = 0;
  let fives = 0;
  while (denominator % 2n === 0n) {
    denominator /= 2n;
    twos += 1;
  }
  while (denominator % 5n === 0n) {
    denominator /= 5n;
    fives += 1;
  }
  const decimalPlaces = Math.max(twos, fives);
  const scale = 10n ** BigInt(decimalPlaces);
  const scaled = numerator * (scale / value.denominator);
  const integerPart = scaled / scale;
  const sign = isNegative ? "-" : "";
  if (decimalPlaces === 0)
    return sign + integerPart.toString();
  const fractionalPart = (scaled % scale).toString().padStart(decimalPlaces, "0").replace(/0+$/, "");
  return fractionalPart.length === 0 ? sign + integerPart.toString() : `${sign}${integerPart}.${fractionalPart}`;
}
function exactOffsetString(value) {
  return exactTerminatingDecimal(value) ?? value.toString();
}
var OUTWARD_DECIMAL_DIGITS = 20;
function directedDecimal(value, direction, digits = OUTWARD_DECIMAL_DIGITS) {
  const scale = 10n ** BigInt(digits);
  const scaled = value.numerator * scale;
  let units = scaled / value.denominator;
  const exact = scaled % value.denominator === 0n;
  if (!exact && direction === "down" && scaled < 0n)
    units -= 1n;
  if (!exact && direction === "up" && scaled > 0n)
    units += 1n;
  const negative = units < 0n;
  const magnitude = (negative ? -units : units).toString().padStart(digits + 1, "0");
  const whole = magnitude.slice(0, -digits);
  const fraction = magnitude.slice(-digits).replace(/0+$/, "");
  const text = fraction ? `${whole}.${fraction}` : whole;
  return negative && text !== "0" ? `-${text}` : text;
}
function gcd2(a, b) {
  while (b !== 0n)
    [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}
function lcm(a, b) {
  return a / gcd2(a, b) * b;
}
function randomBigIntBelow(limit, random) {
  const draw = () => {
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1) {
      throw new RangeError("Random source must return a finite number in [0, 1)");
    }
    return value;
  };
  if (limit <= 9007199254740992n) {
    return BigInt(Math.floor(draw() * Number(limit)));
  }
  const bitCount = limit.toString(2).length;
  const chunks = Math.ceil(bitCount / 53);
  const mask = (1n << BigInt(bitCount)) - 1n;
  const rejectedCandidates = new Set;
  while (true) {
    let candidate = 0n;
    for (let i = 0;i < chunks; i += 1) {
      candidate = candidate << 53n | BigInt(Math.floor(draw() * 9007199254740992));
    }
    candidate &= mask;
    if (candidate < limit)
      return candidate;
    if (rejectedCandidates.has(candidate)) {
      throw new RangeError("Random source repeatedly produced a rejected value; it must vary between calls");
    }
    rejectedCandidates.add(candidate);
  }
}

class RationalInterval2 {
  #start;
  #end;
  #low;
  #high;
  static zero = Object.freeze(new RationalInterval2(Rational2.zero, Rational2.zero));
  static one = Object.freeze(new RationalInterval2(Rational2.one, Rational2.one));
  static unitInterval = Object.freeze(new RationalInterval2(Rational2.zero, Rational2.one));
  constructor(a, b) {
    const aRational = a instanceof Rational2 ? a : new Rational2(a);
    const bRational = b instanceof Rational2 ? b : new Rational2(b);
    this.#start = aRational;
    this.#end = bRational;
    if (aRational.lessThanOrEqual(bRational)) {
      this.#low = aRational;
      this.#high = bRational;
    } else {
      this.#low = bRational;
      this.#high = aRational;
    }
  }
  get start() {
    return this.#start;
  }
  get end() {
    return this.#end;
  }
  get isAscending() {
    return this.#start.lessThanOrEqual(this.#end);
  }
  get low() {
    return this.#low;
  }
  get high() {
    return this.#high;
  }
  add(other) {
    other = liftPlain(other);
    if (other?.isCertifiedApproximation === true) {
      return this.add(other.enclosure);
    }
    if (other.value !== undefined && typeof other.value === "bigint") {
      const otherAsRational = new Rational2(other.value, 1n);
      const otherAsInterval = new RationalInterval2(otherAsRational, otherAsRational);
      return this.add(otherAsInterval);
    } else if (other.numerator !== undefined && other.denominator !== undefined) {
      const otherAsInterval = new RationalInterval2(other, other);
      return this.add(otherAsInterval);
    } else if (other.low && other.high) {
      const newLow = this.#low.add(other.low);
      const newHigh = this.#high.add(other.high);
      return new RationalInterval2(newLow, newHigh);
    } else {
      throw new Error(`Cannot add ${other.constructor.name} to RationalInterval`);
    }
  }
  subtract(other) {
    other = liftPlain(other);
    if (other?.isCertifiedApproximation === true) {
      return this.subtract(other.enclosure);
    }
    if (other.value !== undefined && typeof other.value === "bigint") {
      const otherAsRational = new Rational2(other.value, 1n);
      const otherAsInterval = new RationalInterval2(otherAsRational, otherAsRational);
      return this.subtract(otherAsInterval);
    } else if (other.numerator !== undefined && other.denominator !== undefined) {
      const otherAsInterval = new RationalInterval2(other, other);
      return this.subtract(otherAsInterval);
    } else if (other.low && other.high) {
      const newLow = this.#low.subtract(other.high);
      const newHigh = this.#high.subtract(other.low);
      return new RationalInterval2(newLow, newHigh);
    } else {
      throw new Error(`Cannot subtract ${other.constructor.name} from RationalInterval`);
    }
  }
  multiply(other) {
    other = liftPlain(other);
    if (other?.isCertifiedApproximation === true) {
      return this.multiply(other.enclosure);
    }
    if (other.value !== undefined && typeof other.value === "bigint") {
      const otherAsRational = new Rational2(other.value, 1n);
      const otherAsInterval = new RationalInterval2(otherAsRational, otherAsRational);
      return this.multiply(otherAsInterval);
    } else if (other.numerator !== undefined && other.denominator !== undefined) {
      const otherAsInterval = new RationalInterval2(other, other);
      return this.multiply(otherAsInterval);
    } else if (other.low && other.high) {
      const products = [
        this.#low.multiply(other.low),
        this.#low.multiply(other.high),
        this.#high.multiply(other.low),
        this.#high.multiply(other.high)
      ];
      let min = products[0];
      let max = products[0];
      for (let i = 1;i < products.length; i++) {
        if (products[i].lessThan(min))
          min = products[i];
        if (products[i].greaterThan(max))
          max = products[i];
      }
      return new RationalInterval2(min, max);
    } else {
      throw new Error(`Cannot multiply RationalInterval by ${other.constructor.name}`);
    }
  }
  divide(other) {
    other = liftPlain(other);
    if (other?.isCertifiedApproximation === true) {
      return this.divide(other.enclosure);
    }
    if (other.value !== undefined && typeof other.value === "bigint") {
      if (other.value === 0n) {
        throw new Error("Division by zero");
      }
      const otherAsRational = new Rational2(other.value, 1n);
      const otherAsInterval = new RationalInterval2(otherAsRational, otherAsRational);
      return this.divide(otherAsInterval);
    } else if (other.numerator !== undefined && other.denominator !== undefined) {
      if (other.numerator === 0n) {
        throw new Error("Division by zero");
      }
      const otherAsInterval = new RationalInterval2(other, other);
      return this.divide(otherAsInterval);
    } else if (other.low && other.high) {
      const zero = Rational2.zero;
      if (other.low.equals(zero) && other.high.equals(zero)) {
        throw new Error("Division by zero");
      }
      if (other.containsZero()) {
        throw new Error("Cannot divide by an interval containing zero");
      }
      const quotients = [
        this.#low.divide(other.low),
        this.#low.divide(other.high),
        this.#high.divide(other.low),
        this.#high.divide(other.high)
      ];
      let min = quotients[0];
      let max = quotients[0];
      for (let i = 1;i < quotients.length; i++) {
        if (quotients[i].lessThan(min))
          min = quotients[i];
        if (quotients[i].greaterThan(max))
          max = quotients[i];
      }
      return new RationalInterval2(min, max);
    } else {
      throw new Error(`Cannot divide RationalInterval by ${other.constructor.name}`);
    }
  }
  possibleRelationsTo(other) {
    other = liftPlain(other);
    if (other?.isCertifiedApproximation === true)
      other = other.enclosure;
    if (other?.value !== undefined && typeof other.value === "bigint") {
      other = new Rational2(other.value, 1n);
    }
    if (other?.numerator !== undefined && other?.denominator !== undefined) {
      other = new RationalInterval2(other, other);
    }
    if (!other?.low || !other?.high) {
      throw new TypeError("Possible relations require a Core numeric value");
    }
    let mask = 0;
    if (this.#low.lessThan(other.high))
      mask |= 1;
    if (this.#low.lessThanOrEqual(other.high) && other.low.lessThanOrEqual(this.#high))
      mask |= 2;
    if (this.#high.greaterThan(other.low))
      mask |= 4;
    return mask;
  }
  reciprocate() {
    if (this.containsZero()) {
      throw new Error("Cannot reciprocate an interval containing zero");
    }
    return new RationalInterval2(this.#high.reciprocal(), this.#low.reciprocal());
  }
  negate() {
    return new RationalInterval2(this.#high.negate(), this.#low.negate());
  }
  pow(exponent) {
    const n = toExactBigInt(exponent, "Exponent");
    const zero = Rational2.zero;
    if (n === 0n) {
      if (this.#low.equals(zero) && this.#high.equals(zero)) {
        throw new Error("Zero cannot be raised to the power of zero");
      }
      if (this.containsZero()) {
        throw new Error("Cannot raise an interval containing zero to the power of zero");
      }
      return new RationalInterval2(Rational2.one, Rational2.one);
    }
    if (n < 0n) {
      if (this.containsZero()) {
        throw new Error("Cannot raise an interval containing zero to a negative power");
      }
      const positivePower = this.pow(-n);
      const reciprocal = new RationalInterval2(positivePower.high.reciprocal(), positivePower.low.reciprocal());
      return reciprocal;
    }
    if (n === 1n) {
      return new RationalInterval2(this.#low, this.#high);
    }
    if (n % 2n === 0n) {
      let minVal;
      let maxVal;
      if (this.#low.lessThanOrEqual(zero) && this.#high.greaterThanOrEqual(zero)) {
        minVal = new Rational2(0);
        const lowPow = this.#low.abs().pow(n);
        const highPow = this.#high.abs().pow(n);
        maxVal = lowPow.greaterThan(highPow) ? lowPow : highPow;
      } else if (this.#high.lessThan(zero)) {
        minVal = this.#high.pow(n);
        maxVal = this.#low.pow(n);
      } else {
        minVal = this.#low.pow(n);
        maxVal = this.#high.pow(n);
      }
      return new RationalInterval2(minVal, maxVal);
    } else {
      return new RationalInterval2(this.#low.pow(n), this.#high.pow(n));
    }
  }
  mpow(exponent) {
    const n = toExactBigInt(exponent, "Exponent");
    const zero = Rational2.zero;
    if (n === 0n) {
      throw new Error("Multiplicative exponentiation requires at least one factor");
    }
    if (n < 0n) {
      const recipInterval = this.reciprocate();
      return recipInterval.mpow(-n);
    }
    if (n === 1n) {
      return new RationalInterval2(this.#low, this.#high);
    }
    if (n === 1n) {
      return new RationalInterval2(this.#low, this.#high);
    }
    let result = new RationalInterval2(this.#low, this.#high);
    for (let i = 1n;i < n; i++) {
      result = result.multiply(this);
    }
    return result;
  }
  overlaps(other) {
    other = asInterval(other);
    return !(this.#high.lessThan(other.low) || other.high.lessThan(this.#low));
  }
  contains(other) {
    other = asInterval(other);
    return this.#low.lessThanOrEqual(other.low) && this.#high.greaterThanOrEqual(other.high);
  }
  containsValue(value) {
    const r = value instanceof Rational2 ? value : new Rational2(value);
    return this.#low.lessThanOrEqual(r) && this.#high.greaterThanOrEqual(r);
  }
  containsZero() {
    const zero = Rational2.zero;
    return this.#low.lessThanOrEqual(zero) && this.#high.greaterThanOrEqual(zero);
  }
  equals(other) {
    other = asInterval(other);
    return this.#low.equals(other.low) && this.#high.equals(other.high);
  }
  intersection(other) {
    other = asInterval(other);
    if (!this.overlaps(other)) {
      return null;
    }
    const newLow = this.#low.greaterThan(other.low) ? this.#low : other.low;
    const newHigh = this.#high.lessThan(other.high) ? this.#high : other.high;
    return new RationalInterval2(newLow, newHigh);
  }
  union(other) {
    other = asInterval(other);
    const adjacentRight = this.#high.equals(other.low);
    const adjacentLeft = other.high.equals(this.#low);
    if (!this.overlaps(other) && !adjacentRight && !adjacentLeft) {
      return null;
    }
    const newLow = this.#low.lessThan(other.low) ? this.#low : other.low;
    const newHigh = this.#high.greaterThan(other.high) ? this.#high : other.high;
    return new RationalInterval2(newLow, newHigh);
  }
  toString() {
    return `${this.#start.toString()}:${this.#end.toString()}`;
  }
  toMixedString() {
    return `${this.#start.toMixedString()}:${this.#end.toMixedString()}`;
  }
  static point(value) {
    let r;
    if (value instanceof Rational2) {
      r = value;
    } else if (value && typeof value === "object" && typeof value.value === "bigint") {
      r = new Rational2(value.value);
    } else if (typeof value === "number") {
      r = new Rational2(String(value));
    } else if (typeof value === "string" || typeof value === "bigint") {
      r = new Rational2(value);
    } else {
      throw new Error("Point value must be an Integer or Rational input");
    }
    return new RationalInterval2(r, r);
  }
  static fromString(str) {
    const parts = str.split(":");
    if (parts.length !== 2) {
      throw new Error("Invalid interval format. Use 'a:b'");
    }
    return new RationalInterval2(parts[0], parts[1]);
  }
  toRepeatingDecimal(options = true) {
    const startDecimal = this.#start.toRepeatingDecimalWithPeriod(options).decimal;
    const endDecimal = this.#end.toRepeatingDecimalWithPeriod(options).decimal;
    if (startDecimal === null || endDecimal === null)
      return null;
    return `${startDecimal}:${endDecimal}`;
  }
  compactedDecimalInterval() {
    const lowerFirst = this.#start.lessThanOrEqual(this.#end);
    const startStr = directedDecimal(this.#start, lowerFirst ? "down" : "up");
    const endStr = directedDecimal(this.#end, lowerFirst ? "up" : "down");
    let commonPrefix = "";
    const minLength = Math.min(startStr.length, endStr.length);
    for (let i = 0;i < minLength; i++) {
      if (startStr[i] === endStr[i]) {
        commonPrefix += startStr[i];
      } else {
        break;
      }
    }
    if (commonPrefix.length <= 1 || commonPrefix.startsWith("-") && commonPrefix.length <= 2) {
      return `${startStr}:${endStr}`;
    }
    const startSuffix = startStr.substring(commonPrefix.length);
    const endSuffix = endStr.substring(commonPrefix.length);
    if (!startSuffix || !endSuffix || startSuffix.length !== endSuffix.length) {
      return `${startStr}:${endStr}`;
    }
    if (!/^\d+$/.test(startSuffix) || !/^\d+$/.test(endSuffix)) {
      return `${startStr}:${endStr}`;
    }
    return `${commonPrefix}[${startSuffix}:${endSuffix}]`;
  }
  relativeMidDecimalInterval() {
    const exactMidpoint = this.#low.add(this.#high).divide(new Rational2(2));
    let midpointStr = exactTerminatingDecimal(exactMidpoint);
    if (midpointStr === null || midpointStr.split(".")[1]?.length > OUTWARD_DECIMAL_DIGITS) {
      const halfWidth = this.#high.subtract(exactMidpoint);
      let places = 0;
      while (places < OUTWARD_DECIMAL_DIGITS && halfWidth.multiply(new Rational2(10n ** BigInt(places))).lessThan(Rational2.one)) {
        places += 1;
      }
      midpointStr = directedDecimal(exactMidpoint, "down", Math.min(places + 1, OUTWARD_DECIMAL_DIGITS));
    }
    const midpoint = new Rational2(midpointStr);
    const decimalPlaces = midpointStr.includes(".") ? midpointStr.split(".")[1].length : 0;
    const scaleFactor = new Rational2(10n ** BigInt(decimalPlaces));
    const below = midpoint.subtract(this.#low).multiply(scaleFactor);
    const above = this.#high.subtract(midpoint).multiply(scaleFactor);
    if (below.equals(above) || below.lessThan(Rational2.zero) || above.lessThan(Rational2.zero)) {
      const radius = below.abs().greaterThan(above.abs()) ? below.abs() : above.abs();
      return `${midpointStr}[+-${directedDecimal(radius, "up")}]`;
    }
    const lowOffset = below.negate();
    const lowStr = directedDecimal(lowOffset, "down");
    const highStr = directedDecimal(above, "up");
    const lowSign = lowOffset.compareTo(Rational2.zero) > 0 ? "+" : "";
    const highSign = above.compareTo(Rational2.zero) > 0 ? "+" : "";
    const [first, second] = this.#start.lessThanOrEqual(this.#end) ? [`${lowSign}${lowStr}`, `${highSign}${highStr}`] : [`${highSign}${highStr}`, `${lowSign}${lowStr}`];
    return `${midpointStr}[${first}:${second}]`;
  }
  relativeDecimalInterval() {
    if (this.#low.equals(this.#high)) {
      return this.toRepeatingDecimal();
    }
    const shortestDecimal = this.#findShortestPreciseDecimal();
    const offsetStart = this.#start.subtract(shortestDecimal);
    const offsetEnd = this.#end.subtract(shortestDecimal);
    const decimalStr = exactTerminatingDecimal(shortestDecimal);
    if (decimalStr === null) {
      throw new Error("Shortest decimal search returned a non-terminating value");
    }
    const decimalPlaces = decimalStr.includes(".") ? decimalStr.split(".")[1].length : 0;
    let scaledOffsetStart, scaledOffsetEnd;
    if (decimalPlaces === 0) {
      scaledOffsetStart = offsetStart;
      scaledOffsetEnd = offsetEnd;
    } else {
      const scaleFactor = new Rational2(10).pow(decimalPlaces);
      scaledOffsetStart = offsetStart.multiply(scaleFactor);
      scaledOffsetEnd = offsetEnd.multiply(scaleFactor);
    }
    if (offsetStart.equals(offsetEnd.negate())) {
      return `${decimalStr}[+-${exactOffsetString(scaledOffsetEnd.abs())}]`;
    } else {
      const off1 = { v: scaledOffsetStart };
      const off2 = { v: scaledOffsetEnd };
      const sorted = [off1, off2].sort((a, b) => b.v.compareTo(a.v));
      const s1 = "+" + exactOffsetString(sorted[0].v.abs());
      const s2 = "-" + exactOffsetString(sorted[1].v.abs());
      return `${decimalStr}[${s1}:${s2}]`;
    }
  }
  #findShortestPreciseDecimal() {
    const midpoint = this.#low.add(this.#high).divide(new Rational2(2));
    let scale = Rational2.one;
    while (true) {
      const lowScaled = this.#low.multiply(scale);
      const highScaled = this.#high.multiply(scale);
      const minInt = this.#ceilRational(lowScaled);
      const maxInt = this.#floorRational(highScaled);
      if (minInt.compareTo(maxInt) <= 0) {
        const scaledMidpoint = midpoint.multiply(scale);
        let bestInt;
        if (scaledMidpoint.lessThanOrEqual(minInt)) {
          bestInt = minInt;
        } else if (scaledMidpoint.greaterThanOrEqual(maxInt)) {
          bestInt = maxInt;
        } else {
          const lower = this.#floorRational(scaledMidpoint);
          const upper = this.#ceilRational(scaledMidpoint);
          const lowerDistance = scaledMidpoint.subtract(lower).abs();
          const upperDistance = upper.subtract(scaledMidpoint).abs();
          bestInt = lowerDistance.lessThanOrEqual(upperDistance) ? lower : upper;
        }
        return bestInt.divide(scale);
      }
      scale = scale.multiply(new Rational2(10));
    }
  }
  #ceilRational(rational) {
    if (rational.denominator === 1n) {
      return rational;
    }
    const quotient = rational.numerator / rational.denominator;
    if (rational.numerator >= 0n) {
      return new Rational2(quotient + 1n, 1n);
    } else {
      return new Rational2(quotient, 1n);
    }
  }
  #floorRational(rational) {
    if (rational.denominator === 1n) {
      return rational;
    }
    const quotient = rational.numerator / rational.denominator;
    if (rational.numerator >= 0n) {
      return new Rational2(quotient, 1n);
    } else {
      return new Rational2(quotient - 1n, 1n);
    }
  }
  mediant() {
    return new Rational2(this.#low.numerator + this.#high.numerator, this.#low.denominator + this.#high.denominator);
  }
  midpoint() {
    return this.#low.add(this.#high).divide(new Rational2(2));
  }
  shortestDecimal(base = 10) {
    const baseBigInt = toExactBigInt(base, "Base");
    if (baseBigInt <= 1n) {
      throw new Error("Base must be greater than 1");
    }
    if (this.#low.equals(this.#high)) {
      const value = this.#low;
      let remainingDenominator = value.denominator;
      while (remainingDenominator !== 1n) {
        const commonFactor = this.#gcd(remainingDenominator, baseBigInt);
        if (commonFactor === 1n)
          return null;
        remainingDenominator /= commonFactor;
      }
      return new Rational2(value.numerator, value.denominator);
    }
    let denominator = 1n;
    while (true) {
      const minNumerator = this.#ceilRational(this.#low.multiply(new Rational2(denominator)));
      const maxNumerator = this.#floorRational(this.#high.multiply(new Rational2(denominator)));
      if (minNumerator.lessThanOrEqual(maxNumerator)) {
        return new Rational2(minNumerator.numerator, denominator);
      }
      denominator *= baseBigInt;
    }
  }
  denominatorInterval(denominator, onEmpty = "error") {
    const gridDenominator = denominator === undefined ? lcm(this.#low.denominator, this.#high.denominator) : toExactBigInt(denominator, "Grid denominator");
    if (gridDenominator <= 0n) {
      throw new RangeError("Grid denominator must be positive");
    }
    if (!new Set(["mid", "null", "error"]).has(onEmpty)) {
      throw new TypeError('onEmpty must be "mid", "null", or "error"');
    }
    const first = this.#ceilRational(this.#low.multiply(new Rational2(gridDenominator))).numerator;
    const last = this.#floorRational(this.#high.multiply(new Rational2(gridDenominator))).numerator;
    if (first <= last) {
      return new RationalInterval2(new Rational2(first, gridDenominator), new Rational2(last, gridDenominator));
    }
    if (onEmpty === "null")
      return null;
    if (onEmpty === "mid")
      return RationalInterval2.point(this.midpoint());
    throw new RangeError(`No rational with grid denominator ${gridDenominator} lies in this interval`);
  }
  randomRational(denominator, onEmpty = "error", random = Math.random) {
    if (typeof random !== "function") {
      throw new TypeError("Random source must be a function");
    }
    const gridDenominator = denominator === undefined ? lcm(this.#low.denominator, this.#high.denominator) : toExactBigInt(denominator, "Grid denominator");
    const grid = this.denominatorInterval(gridDenominator, onEmpty);
    if (grid === null)
      return null;
    const first = this.#ceilRational(this.#low.multiply(new Rational2(gridDenominator))).numerator;
    const last = this.#floorRational(this.#high.multiply(new Rational2(gridDenominator))).numerator;
    if (first > last)
      return grid.start;
    const numerator = first + randomBigIntBelow(last - first + 1n, random);
    return new Rational2(numerator, gridDenominator);
  }
  #gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }
  E(exponent) {
    const exp = toExactBigInt(exponent, "Exponent");
    let powerOf10;
    if (exp >= 0n) {
      powerOf10 = new Rational2(10n ** exp, 1n);
    } else {
      powerOf10 = new Rational2(1n, 10n ** -exp);
    }
    const newLow = this.#low.multiply(powerOf10);
    const newHigh = this.#high.multiply(powerOf10);
    return new RationalInterval2(newLow, newHigh);
  }
  bitLength() {
    const lowBits = this.#low.bitLength();
    const highBits = this.#high.bitLength();
    return Math.max(lowBits, highBits);
  }
  toJSON() {
    return { $ratmath: "RationalInterval", start: this.#start, end: this.#end };
  }
}

// ../../core/src/rational-interval-set.js
function asRational(value, name) {
  if (value === null)
    return null;
  if (value === undefined) {
    throw new TypeError(`${name} endpoint is required; use null for infinity`);
  }
  return value instanceof Rational2 ? value : new Rational2(value);
}
function compareFinite(left, right) {
  if (left.lessThan(right))
    return -1;
  if (left.greaterThan(right))
    return 1;
  return 0;
}
function compareLow(left, right) {
  if (left === null)
    return right === null ? 0 : -1;
  if (right === null)
    return 1;
  return compareFinite(left, right);
}
function compareHigh(left, right) {
  if (left === null)
    return right === null ? 0 : 1;
  if (right === null)
    return -1;
  return compareFinite(left, right);
}
function freezeComponent(component) {
  return Object.freeze(component);
}
function normalizeComponent(input) {
  if (input instanceof RationalInterval2) {
    return freezeComponent({
      low: input.low,
      high: input.high,
      lowClosed: true,
      highClosed: true
    });
  }
  if (!input || typeof input !== "object") {
    throw new TypeError("Interval-set components must be interval objects");
  }
  const low = asRational(input.low, "Low");
  const high = asRational(input.high, "High");
  const lowClosed = input.lowClosed ?? low !== null;
  const highClosed = input.highClosed ?? high !== null;
  if (typeof lowClosed !== "boolean" || typeof highClosed !== "boolean") {
    throw new TypeError("Endpoint closure flags must be booleans");
  }
  if (low === null && lowClosed) {
    throw new RangeError("-Infinity cannot be a closed endpoint");
  }
  if (high === null && highClosed) {
    throw new RangeError("+Infinity cannot be a closed endpoint");
  }
  if (low !== null && high !== null) {
    const order = compareFinite(low, high);
    if (order > 0)
      throw new RangeError("Interval-set low endpoint exceeds high endpoint");
    if (order === 0 && !(lowClosed && highClosed))
      return null;
  }
  return freezeComponent({ low, high, lowClosed, highClosed });
}
function componentsJoin(left, right) {
  if (right.low === null)
    return true;
  if (left.high === null)
    return true;
  const order = compareFinite(left.high, right.low);
  return order > 0 || order === 0 && (left.highClosed || right.lowClosed);
}
function mergeComponents(left, right) {
  let high;
  let highClosed;
  const highOrder = compareHigh(left.high, right.high);
  if (highOrder > 0) {
    high = left.high;
    highClosed = left.highClosed;
  } else if (highOrder < 0) {
    high = right.high;
    highClosed = right.highClosed;
  } else {
    high = left.high;
    highClosed = left.high === null ? false : left.highClosed || right.highClosed;
  }
  const sameLow = compareLow(left.low, right.low) === 0;
  return freezeComponent({
    low: left.low,
    high,
    lowClosed: left.low === null ? false : left.lowClosed || sameLow && right.lowClosed,
    highClosed
  });
}
function normalizeComponents(inputs) {
  const sorted = inputs.map(normalizeComponent).filter((component) => component !== null).sort((left, right) => {
    const byLow = compareLow(left.low, right.low);
    if (byLow !== 0)
      return byLow;
    if (left.lowClosed !== right.lowClosed)
      return left.lowClosed ? -1 : 1;
    return compareHigh(right.high, left.high);
  });
  const result = [];
  for (const component of sorted) {
    const previous = result.at(-1);
    if (!previous || !componentsJoin(previous, component)) {
      result.push(component);
    } else {
      result[result.length - 1] = mergeComponents(previous, component);
    }
  }
  return Object.freeze(result);
}
function componentContainsValue(component, value) {
  const aboveLow = component.low === null || component.low.lessThan(value) || component.low.equals(value) && component.lowClosed;
  const belowHigh = component.high === null || component.high.greaterThan(value) || component.high.equals(value) && component.highClosed;
  return aboveLow && belowHigh;
}
function componentContainsComponent(outer, inner) {
  let lowerContained;
  if (outer.low === null) {
    lowerContained = true;
  } else if (inner.low === null) {
    lowerContained = false;
  } else {
    const order = compareFinite(outer.low, inner.low);
    lowerContained = order < 0 || order === 0 && (outer.lowClosed || !inner.lowClosed);
  }
  let upperContained;
  if (outer.high === null) {
    upperContained = true;
  } else if (inner.high === null) {
    upperContained = false;
  } else {
    const order = compareFinite(outer.high, inner.high);
    upperContained = order > 0 || order === 0 && (outer.highClosed || !inner.highClosed);
  }
  return lowerContained && upperContained;
}
function intersectionComponent(left, right) {
  let low;
  let lowClosed;
  const lowOrder = compareLow(left.low, right.low);
  if (lowOrder > 0) {
    low = left.low;
    lowClosed = left.lowClosed;
  } else if (lowOrder < 0) {
    low = right.low;
    lowClosed = right.lowClosed;
  } else {
    low = left.low;
    lowClosed = low === null ? false : left.lowClosed && right.lowClosed;
  }
  let high;
  let highClosed;
  const highOrder = compareHigh(left.high, right.high);
  if (highOrder < 0) {
    high = left.high;
    highClosed = left.highClosed;
  } else if (highOrder > 0) {
    high = right.high;
    highClosed = right.highClosed;
  } else {
    high = left.high;
    highClosed = high === null ? false : left.highClosed && right.highClosed;
  }
  if (low !== null && high !== null) {
    const order = compareFinite(low, high);
    if (order > 0 || order === 0 && !(lowClosed && highClosed))
      return null;
  }
  return freezeComponent({ low, high, lowClosed, highClosed });
}
function asIntervalSet(value) {
  if (value instanceof RationalIntervalSet2)
    return value;
  const plain = plainIntegerOperand(value);
  if (plain !== undefined)
    value = new Rational2(plain);
  if (typeof value?.value === "bigint" && value.denominator === undefined)
    value = new Rational2(value.value);
  if (value instanceof Rational2)
    value = new RationalInterval2(value, value);
  return new RationalIntervalSet2(value);
}
function formatEndpoint(value, negative) {
  if (value === null)
    return negative ? "-inf" : "inf";
  return value.toString();
}

class RationalIntervalSet2 {
  #components;
  static empty = Object.freeze(new RationalIntervalSet2);
  static allReals = Object.freeze(new RationalIntervalSet2({
    low: null,
    high: null,
    lowClosed: false,
    highClosed: false
  }));
  constructor(components = []) {
    if (components instanceof RationalIntervalSet2) {
      this.#components = components.#components;
      return;
    }
    const inputs = Array.isArray(components) ? components : [components];
    this.#components = normalizeComponents(inputs);
  }
  get components() {
    return this.#components;
  }
  get isEmpty() {
    return this.#components.length === 0;
  }
  get isConnected() {
    return this.#components.length <= 1;
  }
  get isBounded() {
    return this.isEmpty || this.#components[0].low !== null && this.#components.at(-1).high !== null;
  }
  get componentCount() {
    return this.#components.length;
  }
  containsValue(value) {
    const rational = value instanceof Rational2 ? value : new Rational2(value);
    return this.#components.some((component) => componentContainsValue(component, rational));
  }
  contains(other) {
    const set = asIntervalSet(other);
    return set.#components.every((inner) => this.#components.some((outer) => componentContainsComponent(outer, inner)));
  }
  equals(other) {
    const set = asIntervalSet(other);
    if (this.componentCount !== set.componentCount)
      return false;
    return this.#components.every((left, index) => {
      const right = set.#components[index];
      return compareLow(left.low, right.low) === 0 && compareHigh(left.high, right.high) === 0 && left.lowClosed === right.lowClosed && left.highClosed === right.highClosed;
    });
  }
  union(other) {
    const set = asIntervalSet(other);
    return new RationalIntervalSet2([...this.#components, ...set.#components]);
  }
  intersection(other) {
    const set = asIntervalSet(other);
    const intersections = [];
    let leftIndex = 0;
    let rightIndex = 0;
    while (leftIndex < this.componentCount && rightIndex < set.componentCount) {
      const left = this.#components[leftIndex];
      const right = set.#components[rightIndex];
      const component = intersectionComponent(left, right);
      if (component)
        intersections.push(component);
      const endOrder = compareHigh(left.high, right.high);
      if (endOrder <= 0)
        leftIndex += 1;
      if (endOrder >= 0)
        rightIndex += 1;
    }
    return new RationalIntervalSet2(intersections);
  }
  hull() {
    if (this.isEmpty)
      return RationalIntervalSet2.empty;
    const first = this.#components[0];
    const last = this.#components.at(-1);
    return new RationalIntervalSet2({
      low: first.low,
      high: last.high,
      lowClosed: first.lowClosed,
      highClosed: last.highClosed
    });
  }
  toRationalInterval() {
    if (this.componentCount !== 1)
      return null;
    const component = this.#components[0];
    if (component.low === null || component.high === null || !component.lowClosed || !component.highClosed)
      return null;
    return new RationalInterval2(component.low, component.high);
  }
  toString() {
    if (this.isEmpty)
      return "empty";
    return this.#components.map((component) => {
      const left = component.lowClosed ? "[" : "(";
      const right = component.highClosed ? "]" : ")";
      return `${left}${formatEndpoint(component.low, true)},${formatEndpoint(component.high, false)}${right}`;
    }).join(" U ");
  }
  toJSON() {
    return {
      $ratmath: "RationalIntervalSet",
      version: 1,
      components: this.#components.map((component) => ({ ...component }))
    };
  }
  static point(value) {
    const rational = value instanceof Rational2 ? value : new Rational2(value);
    return new RationalIntervalSet2({
      low: rational,
      high: rational,
      lowClosed: true,
      highClosed: true
    });
  }
  static fromInterval(interval) {
    if (!(interval instanceof RationalInterval2)) {
      throw new TypeError("Expected a RationalInterval");
    }
    return new RationalIntervalSet2(interval);
  }
}

// ../../core/src/range-arithmetic.js
var ZERO = Rational2.zero;
var ONE = Rational2.one;
var RESULT_SCHEMA = "ratmath.range-operation-result@1";
var CHECKER_ID = "ratmath.core.range-arithmetic@1";
function isScalarInput(value) {
  return value instanceof Rational2 || isCoreInteger(value) || typeof value === "number" || typeof value === "bigint" || typeof value === "string";
}
function asRationalIntervalSet2(value) {
  if (value instanceof RationalIntervalSet2)
    return value;
  if (value instanceof RationalInterval2)
    return RationalIntervalSet2.fromInterval(value);
  if (isScalarInput(value)) {
    return RationalIntervalSet2.point(isCoreInteger(value) ? value.value : value);
  }
  return new RationalIntervalSet2(value);
}
function exactInteger(value, label = "Exponent") {
  if (typeof value === "bigint")
    return value;
  if (typeof value === "number" && Number.isSafeInteger(value))
    return BigInt(value);
  if (typeof value === "string") {
    const rational = new Rational2(value);
    if (rational.denominator === 1n)
      return rational.numerator;
  }
  if (isCoreInteger(value))
    return value.value;
  if (value instanceof Rational2 && value.denominator === 1n)
    return value.numerator;
  throw new TypeError(`${label} must be an exact integer`);
}
function negateComponent(component) {
  return {
    low: component.high === null ? null : component.high.negate(),
    high: component.low === null ? null : component.low.negate(),
    lowClosed: component.high === null ? false : component.highClosed,
    highClosed: component.low === null ? false : component.lowClosed
  };
}
function addComponents(left, right) {
  const low = left.low === null || right.low === null ? null : left.low.add(right.low);
  const high = left.high === null || right.high === null ? null : left.high.add(right.high);
  return {
    low,
    high,
    lowClosed: low === null ? false : left.lowClosed && right.lowClosed,
    highClosed: high === null ? false : left.highClosed && right.highClosed
  };
}
function containsZeroComponent(component) {
  const aboveLow = component.low === null || component.low.lessThan(ZERO) || component.low.equals(ZERO) && component.lowClosed;
  const belowHigh = component.high === null || component.high.greaterThan(ZERO) || component.high.equals(ZERO) && component.highClosed;
  return aboveLow && belowHigh;
}
function hasPositiveValue(component) {
  return component.high === null || component.high.greaterThan(ZERO);
}
function nonnegativeProductComponent(left, right) {
  const low = left.low.multiply(right.low);
  const lowClosed = low.equals(ZERO) ? containsZeroComponent(left) || containsZeroComponent(right) : left.lowClosed && right.lowClosed;
  const unbounded = left.high === null && hasPositiveValue(right) || right.high === null && hasPositiveValue(left);
  if (unbounded) {
    return { low, high: null, lowClosed, highClosed: false };
  }
  if (left.high === null || right.high === null) {
    return { low: ZERO, high: ZERO, lowClosed: true, highClosed: true };
  }
  const high = left.high.multiply(right.high);
  return {
    low,
    high,
    lowClosed,
    highClosed: high.equals(ZERO) ? true : left.highClosed && right.highClosed
  };
}
function nonpositiveToNonnegative(component) {
  return negateComponent(component);
}
function splitBySign(set, includeZero) {
  const negative = set.intersection({
    low: null,
    high: ZERO,
    lowClosed: false,
    highClosed: includeZero
  });
  const positive = set.intersection({
    low: ZERO,
    high: null,
    lowClosed: includeZero,
    highClosed: false
  });
  return { negative, positive };
}
function withoutZero(set) {
  const { negative, positive } = splitBySign(set, false);
  return negative.union(positive);
}
function multiplySets(left, right) {
  const leftSigns = splitBySign(left, true);
  const rightSigns = splitBySign(right, true);
  const components = [];
  const appendPositiveProducts = (leftSet, rightSet, negate = false) => {
    for (const a of leftSet.components) {
      for (const b of rightSet.components) {
        const product = nonnegativeProductComponent(a, b);
        components.push(negate ? negateComponent(product) : product);
      }
    }
  };
  const leftNegativeMagnitude = new RationalIntervalSet2(leftSigns.negative.components.map(nonpositiveToNonnegative));
  const rightNegativeMagnitude = new RationalIntervalSet2(rightSigns.negative.components.map(nonpositiveToNonnegative));
  appendPositiveProducts(leftSigns.positive, rightSigns.positive);
  appendPositiveProducts(leftNegativeMagnitude, rightNegativeMagnitude);
  appendPositiveProducts(leftNegativeMagnitude, rightSigns.positive, true);
  appendPositiveProducts(leftSigns.positive, rightNegativeMagnitude, true);
  return new RationalIntervalSet2(components);
}
function reciprocalPositiveComponent(component) {
  const low = component.high === null ? ZERO : component.high.reciprocal();
  const high = component.low.equals(ZERO) ? null : component.low.reciprocal();
  return {
    low,
    high,
    lowClosed: component.high === null ? false : component.highClosed,
    highClosed: high === null ? false : component.lowClosed
  };
}
function reciprocalNegativeComponent(component) {
  const low = component.high.equals(ZERO) ? null : component.high.reciprocal();
  const high = component.low === null ? ZERO : component.low.reciprocal();
  return {
    low,
    high,
    lowClosed: low === null ? false : component.highClosed,
    highClosed: component.low === null ? false : component.lowClosed
  };
}
function reciprocalSet(set) {
  const { negative, positive } = splitBySign(set, false);
  return new RationalIntervalSet2([
    ...negative.components.map(reciprocalNegativeComponent),
    ...positive.components.map(reciprocalPositiveComponent)
  ]);
}
function positiveIntegerPowerSet(set, exponent) {
  if (exponent <= 0n)
    throw new RangeError("Positive power helper requires exponent > 0");
  const odd = (exponent & 1n) === 1n;
  const source = odd ? set : absoluteSet(set);
  return new RationalIntervalSet2(source.components.map((component) => ({
    low: component.low === null ? null : component.low.pow(exponent),
    high: component.high === null ? null : component.high.pow(exponent),
    lowClosed: component.low === null ? false : component.lowClosed,
    highClosed: component.high === null ? false : component.highClosed
  })));
}
function absoluteSet(set) {
  const { negative, positive } = splitBySign(set, true);
  return new RationalIntervalSet2([
    ...negative.components.map(negateComponent),
    ...positive.components
  ]);
}
function unaryCoverage(set, definedInput) {
  if (set.isEmpty)
    return "allDefined";
  if (definedInput.equals(set))
    return "allDefined";
  if (definedInput.isEmpty)
    return "noDefinedInputs";
  return "partiallyDefined";
}
function freezeExclusion(exclusion) {
  return Object.freeze({ ...exclusion });
}
function domainRecord(coverage, options = {}) {
  return Object.freeze({
    coverage,
    ...options.definedInput ? { definedInput: options.definedInput } : {},
    exclusions: Object.freeze((options.exclusions || []).map(freezeExclusion))
  });
}
function operationResult(operation, operands, range, domain, parameters = {}) {
  return Object.freeze({
    schema: RESULT_SCHEMA,
    operation: `rix.core.range.${operation}@1`,
    operands: Object.freeze([...operands]),
    parameters: Object.freeze({ ...parameters }),
    range,
    domain,
    certified: true,
    evidenceLevel: "checkedEvidence",
    evidence: Object.freeze({
      schema: "rix.numerics.range-evidence-node@1",
      rule: `arith.${operation}`,
      checkedBy: CHECKER_ID
    })
  });
}
function totalDomain() {
  return domainRecord("allDefined");
}
function rangeNegate2(value) {
  const input = asRationalIntervalSet2(value);
  const range = new RationalIntervalSet2(input.components.map(negateComponent));
  return operationResult("negate", [input], range, totalDomain());
}
function rangeAbsoluteValue2(value) {
  const input = asRationalIntervalSet2(value);
  return operationResult("absoluteValue", [input], absoluteSet(input), totalDomain());
}
function rangeAdd2(leftValue, rightValue) {
  const left = asRationalIntervalSet2(leftValue);
  const right = asRationalIntervalSet2(rightValue);
  const components = [];
  for (const a of left.components) {
    for (const b of right.components)
      components.push(addComponents(a, b));
  }
  return operationResult("add", [left, right], new RationalIntervalSet2(components), totalDomain());
}
function rangeSubtract2(leftValue, rightValue) {
  const left = asRationalIntervalSet2(leftValue);
  const right = asRationalIntervalSet2(rightValue);
  const negated = new RationalIntervalSet2(right.components.map(negateComponent));
  const components = [];
  for (const a of left.components) {
    for (const b of negated.components)
      components.push(addComponents(a, b));
  }
  return operationResult("subtract", [left, right], new RationalIntervalSet2(components), totalDomain());
}
function rangeMultiply2(leftValue, rightValue) {
  const left = asRationalIntervalSet2(leftValue);
  const right = asRationalIntervalSet2(rightValue);
  return operationResult("multiply", [left, right], multiplySets(left, right), totalDomain());
}
function rangeReciprocal2(value) {
  const input = asRationalIntervalSet2(value);
  const definedInput = withoutZero(input);
  const hasExcludedZero = input.containsValue(ZERO);
  const exclusions = hasExcludedZero ? [{ reason: "divisionByZero", operand: 1, excludedSet: RationalIntervalSet2.point(ZERO) }] : [];
  const domain = domainRecord(unaryCoverage(input, definedInput), {
    definedInput,
    exclusions
  });
  return operationResult("reciprocal", [input], reciprocalSet(definedInput), domain);
}
function rangeDivide2(leftValue, rightValue) {
  const left = asRationalIntervalSet2(leftValue);
  const right = asRationalIntervalSet2(rightValue);
  const definedRight = withoutZero(right);
  let coverage = "allDefined";
  if (!left.isEmpty && !right.isEmpty && right.containsValue(ZERO)) {
    coverage = definedRight.isEmpty ? "noDefinedInputs" : "partiallyDefined";
  }
  const exclusions = coverage === "allDefined" ? [] : [{ reason: "divisionByZero", operand: 2, excludedSet: RationalIntervalSet2.point(ZERO) }];
  const domain = domainRecord(coverage, { exclusions });
  const range = multiplySets(left, reciprocalSet(definedRight));
  return operationResult("divide", [left, right], range, domain);
}
function rangeIntegerPower2(value, exponentValue, options = {}) {
  const input = asRationalIntervalSet2(value);
  const exponent = exactInteger(exponentValue);
  const zeroPowerZero = options.zeroPowerZero ?? "undefined";
  if (zeroPowerZero !== "undefined" && zeroPowerZero !== "one") {
    throw new TypeError("zeroPowerZero must be 'undefined' or 'one'");
  }
  if (exponent > 0n) {
    return operationResult("integerPower", [input], positiveIntegerPowerSet(input, exponent), totalDomain(), { exponent, zeroPowerZero });
  }
  if (exponent === 0n && zeroPowerZero === "one") {
    const range = input.isEmpty ? RationalIntervalSet2.empty : RationalIntervalSet2.point(ONE);
    return operationResult("integerPower", [input], range, totalDomain(), { exponent, zeroPowerZero });
  }
  const definedInput = withoutZero(input);
  const hasExcludedZero = input.containsValue(ZERO);
  const exclusions = hasExcludedZero ? [{
    reason: exponent === 0n ? "zeroPowerZero" : "zeroToNegativePower",
    operand: 1,
    excludedSet: RationalIntervalSet2.point(ZERO)
  }] : [];
  const domain = domainRecord(unaryCoverage(input, definedInput), {
    definedInput,
    exclusions
  });
  let range;
  if (exponent === 0n) {
    range = definedInput.isEmpty ? RationalIntervalSet2.empty : RationalIntervalSet2.point(ONE);
  } else {
    range = reciprocalSet(positiveIntegerPowerSet(definedInput, -exponent));
  }
  return operationResult("integerPower", [input], range, domain, { exponent, zeroPowerZero });
}
function operationName(value) {
  const match = /^rix\.core\.range\.([A-Za-z]+)@1$/.exec(value || "");
  return match?.[1] ?? null;
}
function recompute(operation, operands, parameters) {
  switch (operation) {
    case "negate":
      return rangeNegate2(operands[0]);
    case "absoluteValue":
      return rangeAbsoluteValue2(operands[0]);
    case "add":
      return rangeAdd2(operands[0], operands[1]);
    case "subtract":
      return rangeSubtract2(operands[0], operands[1]);
    case "multiply":
      return rangeMultiply2(operands[0], operands[1]);
    case "reciprocal":
      return rangeReciprocal2(operands[0]);
    case "divide":
      return rangeDivide2(operands[0], operands[1]);
    case "integerPower":
      return rangeIntegerPower2(operands[0], parameters.exponent, { zeroPowerZero: parameters.zeroPowerZero });
    default:
      return null;
  }
}
function sameExclusions(left, right) {
  if (left.length !== right.length)
    return false;
  return left.every((entry, index) => {
    const other = right[index];
    return entry.reason === other.reason && entry.operand === other.operand && entry.excludedSet.equals(other.excludedSet);
  });
}
function checkRangeOperationResult2(candidate, expected = {}) {
  if (!candidate || candidate.schema !== RESULT_SCHEMA) {
    return Object.freeze({ accepted: false, reason: "unsupportedSchema", checkedBy: CHECKER_ID });
  }
  const operation = expected.operation ?? operationName(candidate.operation);
  const operands = expected.operands ?? candidate.operands;
  const parameters = expected.parameters ?? candidate.parameters ?? {};
  const recomputed = recompute(operation, operands, parameters);
  if (!recomputed) {
    return Object.freeze({ accepted: false, reason: "unsupportedRule", checkedBy: CHECKER_ID });
  }
  const accepted = candidate.range instanceof RationalIntervalSet2 && candidate.range.equals(recomputed.range) && candidate.domain?.coverage === recomputed.domain.coverage && sameExclusions(candidate.domain?.exclusions || [], recomputed.domain.exclusions);
  return Object.freeze({
    accepted,
    reason: accepted ? null : "claimMismatch",
    checkedBy: CHECKER_ID,
    operation,
    domainCoverage: recomputed.domain.coverage
  });
}
var RANGE_OPERATION_RESULT_SCHEMA2 = RESULT_SCHEMA;
var RANGE_ARITHMETIC_CHECKER_ID2 = CHECKER_ID;

// ../../core/src/fraction.js
function liftOperand(other) {
  const plain = plainIntegerOperand(other);
  if (plain !== undefined)
    return new Fraction2(plain, 1n);
  if (typeof other?.value === "bigint" && other.denominator === undefined) {
    return new Fraction2(other.value, 1n);
  }
  return other;
}

class Fraction2 {
  #numerator;
  #denominator;
  static DEFAULT_STERN_BROCOT_PATH_LIMIT = 500;
  constructor(numerator, denominator = 1n, options = {}) {
    if (typeof numerator === "string") {
      const parts = numerator.trim().split("/");
      if (parts.length === 1) {
        this.#numerator = BigInt(parts[0]);
        this.#denominator = toExactBigInt(denominator, "Fraction denominator");
      } else if (parts.length === 2) {
        this.#numerator = BigInt(parts[0]);
        this.#denominator = BigInt(parts[1]);
      } else {
        throw new Error("Invalid fraction format. Use 'a/b' or 'a'");
      }
    } else {
      this.#numerator = toExactBigInt(numerator, "Fraction numerator");
      this.#denominator = toExactBigInt(denominator, "Fraction denominator");
    }
    if (this.#denominator === 0n) {
      if (this.#numerator === 0n) {
        throw new Error("The indeterminate fraction 0/0 is not allowed");
      }
      if (options.allowInfinite) {
        this._isInfinite = true;
      } else {
        throw new Error("Denominator cannot be zero unless allowInfinite is true");
      }
    } else {
      this._isInfinite = false;
    }
  }
  get numerator() {
    return this.#numerator;
  }
  get denominator() {
    return this.#denominator;
  }
  get isInfinite() {
    return this._isInfinite || false;
  }
  static #fromComponents(numerator, denominator) {
    return new Fraction2(numerator, denominator, {
      allowInfinite: denominator === 0n
    });
  }
  add(other) {
    other = liftOperand(other);
    if (this.#denominator !== other.denominator) {
      throw new Error("Addition only supported for equal denominators");
    }
    return Fraction2.#fromComponents(this.#numerator + other.numerator, this.#denominator);
  }
  subtract(other) {
    other = liftOperand(other);
    if (this.#denominator !== other.denominator) {
      throw new Error("Subtraction only supported for equal denominators");
    }
    return Fraction2.#fromComponents(this.#numerator - other.numerator, this.#denominator);
  }
  multiply(other) {
    other = liftOperand(other);
    return Fraction2.#fromComponents(this.#numerator * other.numerator, this.#denominator * other.denominator);
  }
  divide(other) {
    other = liftOperand(other);
    if (other.numerator === 0n) {
      throw new Error("Division by zero");
    }
    return Fraction2.#fromComponents(this.#numerator * other.denominator, this.#denominator * other.numerator);
  }
  pow(exponent) {
    const n = toExactBigInt(exponent, "Exponent");
    if (n === 0n) {
      if (this.#numerator === 0n) {
        throw new Error("Zero cannot be raised to the power of zero");
      }
      return new Fraction2(1, 1);
    }
    if (this.#numerator === 0n && n < 0n) {
      throw new Error("Zero cannot be raised to a negative power");
    }
    if (n < 0n) {
      return Fraction2.#fromComponents(this.#denominator ** -n, this.#numerator ** -n);
    }
    return Fraction2.#fromComponents(this.#numerator ** n, this.#denominator ** n);
  }
  scale(factor) {
    const scaleFactor = toExactBigInt(factor, "Fraction scale factor");
    return Fraction2.#fromComponents(this.#numerator * scaleFactor, this.#denominator * scaleFactor);
  }
  static #gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }
  static #compareValues(left, right) {
    if (left.isInfinite && right.isInfinite) {
      const leftSign = left.numerator < 0n ? -1 : 1;
      const rightSign = right.numerator < 0n ? -1 : 1;
      return leftSign < rightSign ? -1 : leftSign > rightSign ? 1 : 0;
    }
    if (left.isInfinite) {
      return left.numerator < 0n ? -1 : 1;
    }
    if (right.isInfinite) {
      return right.numerator < 0n ? 1 : -1;
    }
    let leftNumerator = left.numerator;
    let leftDenominator = left.denominator;
    let rightNumerator = right.numerator;
    let rightDenominator = right.denominator;
    if (leftDenominator < 0n) {
      leftNumerator = -leftNumerator;
      leftDenominator = -leftDenominator;
    }
    if (rightDenominator < 0n) {
      rightNumerator = -rightNumerator;
      rightDenominator = -rightDenominator;
    }
    const leftProduct = leftNumerator * rightDenominator;
    const rightProduct = rightNumerator * leftDenominator;
    return leftProduct < rightProduct ? -1 : leftProduct > rightProduct ? 1 : 0;
  }
  static #modInverse(value, modulus) {
    let oldR = (value % modulus + modulus) % modulus;
    let r = modulus;
    let oldS = 1n;
    let s = 0n;
    while (r !== 0n) {
      const quotient = oldR / r;
      [oldR, r] = [r, oldR - quotient * r];
      [oldS, s] = [s, oldS - quotient * s];
    }
    if (oldR !== 1n) {
      throw new Error("A modular inverse does not exist");
    }
    return (oldS % modulus + modulus) % modulus;
  }
  reduce() {
    if (this.isInfinite) {
      return new Fraction2(this.#numerator < 0n ? -1n : 1n, 0n, {
        allowInfinite: true
      });
    }
    if (this.#numerator === 0n) {
      return new Fraction2(0, 1);
    }
    const gcd = Fraction2.#gcd(this.#numerator, this.#denominator);
    const reducedNum = this.#numerator / gcd;
    const reducedDen = this.#denominator / gcd;
    if (reducedDen < 0n) {
      return new Fraction2(-reducedNum, -reducedDen);
    }
    return Fraction2.#fromComponents(reducedNum, reducedDen);
  }
  static mediant(a, b) {
    return a.mediant(b);
  }
  toRational() {
    if (this.isInfinite) {
      throw new Error("Cannot convert an infinite Fraction to Rational");
    }
    return new Rational2(this.#numerator, this.#denominator);
  }
  static fromRational(rational) {
    return new Fraction2(rational.numerator, rational.denominator);
  }
  toString() {
    if (this.#denominator === 1n) {
      return this.#numerator.toString();
    }
    return `${this.#numerator}/${this.#denominator}`;
  }
  equals(other) {
    other = liftOperand(other);
    return this.#numerator === other.numerator && this.#denominator === other.denominator;
  }
  lessThan(other) {
    other = liftOperand(other);
    return Fraction2.#compareValues(this, other) < 0;
  }
  lessThanOrEqual(other) {
    other = liftOperand(other);
    return Fraction2.#compareValues(this, other) <= 0;
  }
  greaterThan(other) {
    other = liftOperand(other);
    return Fraction2.#compareValues(this, other) > 0;
  }
  greaterThanOrEqual(other) {
    other = liftOperand(other);
    return Fraction2.#compareValues(this, other) >= 0;
  }
  E(exponent) {
    const exp = toExactBigInt(exponent, "Exponent");
    if (exp >= 0n) {
      const newNumerator = this.#numerator * 10n ** exp;
      return Fraction2.#fromComponents(newNumerator, this.#denominator);
    } else {
      const newDenominator = this.#denominator * 10n ** -exp;
      return Fraction2.#fromComponents(this.#numerator, newDenominator);
    }
  }
  toJSON() {
    return {
      $ratmath: "Fraction",
      numerator: this.#numerator.toString(),
      denominator: this.#denominator.toString()
    };
  }
  mediant(other) {
    other = liftOperand(other);
    if (this.isInfinite && other.isInfinite) {
      if (this.#numerator === -1n && other.numerator === 1n) {
        return new Fraction2(0n, 1n);
      } else if (this.#numerator === 1n && other.numerator === -1n) {
        return new Fraction2(0n, 1n);
      }
      throw new Error("Cannot compute mediant of two infinite fractions");
    }
    if (this.isInfinite || other.isInfinite) {
      const newNum = this.#numerator + other.numerator;
      const newDen = this.#denominator + other.denominator;
      if (newNum === 0n && newDen === 0n) {
        throw new Error("Mediant would result in 0/0");
      }
      return Fraction2.#fromComponents(newNum, newDen);
    }
    const newNum = this.#numerator + other.numerator;
    const newDen = this.#denominator + other.denominator;
    return Fraction2.#fromComponents(newNum, newDen);
  }
  fareyParents() {
    if (this.isInfinite) {
      throw new Error("Cannot find Farey parents of infinite fraction");
    }
    const normalizedNumerator = this.#denominator < 0n ? -this.#numerator : this.#numerator;
    const normalizedDenominator = this.#denominator < 0n ? -this.#denominator : this.#denominator;
    const scale = Fraction2.#gcd(normalizedNumerator, normalizedDenominator);
    const reducedNumerator = normalizedNumerator / scale;
    const reducedDenominator = normalizedDenominator / scale;
    if (reducedNumerator === 0n) {
      if (scale === 1n) {
        return {
          left: new Fraction2(-1n, 0n, { allowInfinite: true }),
          right: new Fraction2(1n, 0n, { allowInfinite: true })
        };
      }
      const leftDenominator = scale / 2n;
      return {
        left: new Fraction2(-1n, leftDenominator),
        right: new Fraction2(1n, scale - leftDenominator)
      };
    }
    let leftNumerator;
    let leftDenominator;
    let rightNumerator;
    let rightDenominator;
    if (reducedDenominator === 1n) {
      if (reducedNumerator > 0n) {
        leftNumerator = reducedNumerator - 1n;
        leftDenominator = 1n;
        rightNumerator = 1n;
        rightDenominator = 0n;
      } else {
        leftNumerator = -1n;
        leftDenominator = 0n;
        rightNumerator = reducedNumerator + 1n;
        rightDenominator = 1n;
      }
    } else {
      leftDenominator = Fraction2.#modInverse(reducedNumerator, reducedDenominator);
      leftNumerator = (reducedNumerator * leftDenominator - 1n) / reducedDenominator;
      rightNumerator = reducedNumerator - leftNumerator;
      rightDenominator = reducedDenominator - leftDenominator;
    }
    let leftCopies = (scale * reducedDenominator - 2n * leftDenominator + reducedDenominator) / (2n * reducedDenominator);
    if (leftCopies < 0n) {
      leftCopies = 0n;
    } else if (leftCopies > scale - 1n) {
      leftCopies = scale - 1n;
    }
    const rightCopies = scale - 1n - leftCopies;
    return {
      left: Fraction2.#fromComponents(leftNumerator + leftCopies * reducedNumerator, leftDenominator + leftCopies * reducedDenominator),
      right: Fraction2.#fromComponents(rightNumerator + rightCopies * reducedNumerator, rightDenominator + rightCopies * reducedDenominator)
    };
  }
  static mediantPartner(endpoint, mediant) {
    return Fraction2.#fromComponents(mediant.numerator - endpoint.numerator, mediant.denominator - endpoint.denominator);
  }
  static isMediantTriple(left, mediant, right) {
    if (mediant.isInfinite) {
      return false;
    }
    try {
      const computedMediant = left.mediant(right);
      return mediant.equals(computedMediant);
    } catch (error) {
      return false;
    }
  }
  static isFareyTriple(left, mediant, right) {
    if (!Fraction2.isMediantTriple(left, mediant, right)) {
      return false;
    }
    if (mediant.numerator === 0n && mediant.denominator === 1n && left.denominator === 0n && right.denominator === 0n) {
      return left.numerator === -1n && right.numerator === 1n || left.numerator === 1n && right.numerator === -1n;
    }
    const determinant = left.numerator * right.denominator - left.denominator * right.numerator;
    const magnitude = determinant < 0n ? -determinant : determinant;
    return magnitude === Fraction2.#gcd(mediant.numerator, mediant.denominator);
  }
  sternBrocotParent() {
    if (this.isInfinite) {
      throw new Error("Infinite fractions don't have parents in Stern-Brocot tree");
    }
    if (this.numerator === 0n && this.denominator === 1n) {
      return null;
    }
    const path = this.sternBrocotPath();
    if (path.length === 0) {
      return null;
    }
    const parentPath = path.slice(0, -1);
    return Fraction2.fromSternBrocotPath(parentPath);
  }
  sternBrocotChildren() {
    if (this.isInfinite) {
      throw new Error("Infinite fractions don't have children in Stern-Brocot tree");
    }
    const currentPath = this.sternBrocotPath();
    const leftPath = [...currentPath, "L"];
    const rightPath = [...currentPath, "R"];
    return {
      left: Fraction2.fromSternBrocotPath(leftPath),
      right: Fraction2.fromSternBrocotPath(rightPath)
    };
  }
  sternBrocotPath(maxLength = Fraction2.DEFAULT_STERN_BROCOT_PATH_LIMIT) {
    if (!Number.isSafeInteger(maxLength) || maxLength < 0) {
      throw new RangeError("Stern-Brocot path limit must be a nonnegative safe integer");
    }
    if (this.isInfinite) {
      throw new Error("Infinite fractions don't have tree paths");
    }
    const reduced = this.reduce();
    if (reduced.numerator === 0n && reduced.denominator === 1n) {
      return [];
    }
    let left = new Fraction2(-1, 0, { allowInfinite: true });
    let right = new Fraction2(1, 0, { allowInfinite: true });
    let current = new Fraction2(0, 1);
    const path = [];
    while (!current.equals(reduced)) {
      if (reduced.lessThan(current)) {
        path.push("L");
        right = current;
        current = left.mediant(current);
      } else {
        path.push("R");
        left = current;
        current = current.mediant(right);
      }
      if (path.length > maxLength) {
        throw new Error("Stern-Brocot path too long - this may indicate a bug in the algorithm");
      }
    }
    return path;
  }
  static fromSternBrocotPath(path) {
    let left = new Fraction2(-1, 0, { allowInfinite: true });
    let right = new Fraction2(1, 0, { allowInfinite: true });
    let current = new Fraction2(0, 1);
    for (const direction of path) {
      if (direction === "L") {
        right = current;
        current = left.mediant(current);
      } else if (direction === "R") {
        left = current;
        current = current.mediant(right);
      } else {
        throw new Error(`Invalid direction in path: ${direction}`);
      }
    }
    return current;
  }
  isSternBrocotValid() {
    if (this.isInfinite) {
      return this.numerator === 1n || this.numerator === -1n;
    }
    try {
      const path = this.sternBrocotPath();
      const reconstructed = Fraction2.fromSternBrocotPath(path);
      return this.equals(reconstructed);
    } catch (error) {
      return false;
    }
  }
  sternBrocotDepth() {
    if (this.isInfinite) {
      return Infinity;
    }
    if (this.numerator === 0n && this.denominator === 1n) {
      return 0;
    }
    return this.sternBrocotPath().length;
  }
  sternBrocotAncestors() {
    if (this.isInfinite) {
      return [];
    }
    const ancestors = [];
    const path = this.sternBrocotPath();
    for (let i = 0;i < path.length; i++) {
      const partialPath = path.slice(0, i);
      ancestors.push(Fraction2.fromSternBrocotPath(partialPath));
    }
    ancestors.reverse();
    return ancestors;
  }
}

// ../../core/src/fraction-interval.js
class FractionInterval2 {
  #low;
  #high;
  constructor(a, b) {
    if (!(a instanceof Fraction2) || !(b instanceof Fraction2)) {
      throw new Error("FractionInterval endpoints must be Fraction objects");
    }
    if (a.lessThanOrEqual(b)) {
      this.#low = a;
      this.#high = b;
    } else {
      this.#low = b;
      this.#high = a;
    }
  }
  get low() {
    return this.#low;
  }
  get high() {
    return this.#high;
  }
  mediantSplit() {
    let [a, b] = [this.#low, this.#high];
    const sa = a.denominator < 0n ? -1 : a.denominator > 0n ? 1 : 0;
    const sb = b.denominator < 0n ? -1 : b.denominator > 0n ? 1 : 0;
    if (sa !== sb) {
      const flip = (f) => f.denominator < 0n ? new Fraction2(-f.numerator, -f.denominator) : f;
      [a, b] = [flip(a), flip(b)];
    }
    const mediant = Fraction2.mediant(a, b);
    return [
      new FractionInterval2(this.#low, mediant),
      new FractionInterval2(mediant, this.#high)
    ];
  }
  partitionWithMediants(n = 1) {
    if (n < 0) {
      throw new Error("Depth of mediant partitioning must be non-negative");
    }
    if (n === 0) {
      return [this];
    }
    let intervals = [this];
    for (let level = 0;level < n; level++) {
      const newIntervals = [];
      for (const interval of intervals) {
        const splitIntervals = interval.mediantSplit();
        newIntervals.push(...splitIntervals);
      }
      intervals = newIntervals;
    }
    return intervals;
  }
  partitionWith(fn) {
    const partitionPoints = fn(this.#low, this.#high);
    if (!Array.isArray(partitionPoints)) {
      throw new Error("Partition function must return an array of Fractions");
    }
    for (const point of partitionPoints) {
      if (!(point instanceof Fraction2)) {
        throw new Error("Partition function must return Fraction objects");
      }
    }
    const allPoints = [this.#low, ...partitionPoints, this.#high];
    allPoints.sort((a, b) => {
      if (a.equals(b))
        return 0;
      if (a.lessThan(b))
        return -1;
      return 1;
    });
    if (!allPoints[0].equals(this.#low) || !allPoints[allPoints.length - 1].equals(this.#high)) {
      throw new Error("Partition points should be within the interval");
    }
    const uniquePoints = [];
    for (let i = 0;i < allPoints.length; i++) {
      if (i === 0 || !allPoints[i].equals(allPoints[i - 1])) {
        uniquePoints.push(allPoints[i]);
      }
    }
    const intervals = [];
    for (let i = 0;i < uniquePoints.length - 1; i++) {
      intervals.push(new FractionInterval2(uniquePoints[i], uniquePoints[i + 1]));
    }
    return intervals;
  }
  toRationalInterval() {
    return new RationalInterval2(this.#low.toRational(), this.#high.toRational());
  }
  static fromRationalInterval(interval) {
    return new FractionInterval2(Fraction2.fromRational(interval.low), Fraction2.fromRational(interval.high));
  }
  toString() {
    return `${this.#low.toString()}:${this.#high.toString()}`;
  }
  equals(other) {
    if (other?.low === undefined) {
      const point = new Fraction2(1n, 1n).multiply(other);
      return this.#low.equals(point) && this.#high.equals(point);
    }
    return this.#low.equals(other.low) && this.#high.equals(other.high);
  }
  E(exponent) {
    const newLow = this.#low.E(exponent);
    const newHigh = this.#high.E(exponent);
    return new FractionInterval2(newLow, newHigh);
  }
  toJSON() {
    return { $ratmath: "FractionInterval", low: this.#low, high: this.#high };
  }
}

// ../../core/src/integer.js
function liftPlain2(other) {
  const value = plainIntegerOperand(other);
  return value === undefined ? other : new Integer2(value);
}
function integerDivisor(other, zeroMessage) {
  if (!(other instanceof Integer2)) {
    throw new TypeError("Floor division and modulo require an Integer divisor");
  }
  if (other.value === 0n)
    throw new Error(zeroMessage);
  return other.value;
}

class Integer2 {
  #value;
  static zero = new Integer2(0);
  static one = new Integer2(1);
  constructor(value) {
    if (value instanceof Integer2) {
      this.#value = value.value;
    } else if (typeof value === "string") {
      const trimmed = value.trim();
      if (!/^-?\d+$/.test(trimmed)) {
        throw new Error("Invalid integer format. Must be a whole number");
      }
      this.#value = BigInt(trimmed);
    } else {
      this.#value = toExactBigInt(value, "Integer value");
    }
  }
  get value() {
    return this.#value;
  }
  add(other) {
    other = liftPlain2(other);
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("add", this);
    }
    if (other instanceof Integer2) {
      return new Integer2(this.#value + other.value);
    } else if (other instanceof Rational2) {
      const thisAsRational = new Rational2(this.#value, 1n);
      return thisAsRational.add(other);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const thisAsRational = new Rational2(this.#value, 1n);
      const IntervalClass = other.constructor;
      const thisAsInterval = new IntervalClass(thisAsRational, thisAsRational);
      return thisAsInterval.add(other);
    } else {
      throw new Error(`Cannot add ${other.constructor.name} to Integer`);
    }
  }
  subtract(other) {
    other = liftPlain2(other);
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("subtract", this);
    }
    if (other instanceof Integer2) {
      return new Integer2(this.#value - other.value);
    } else if (other instanceof Rational2) {
      const thisAsRational = new Rational2(this.#value, 1n);
      return thisAsRational.subtract(other);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const thisAsRational = new Rational2(this.#value, 1n);
      const IntervalClass = other.constructor;
      const thisAsInterval = new IntervalClass(thisAsRational, thisAsRational);
      return thisAsInterval.subtract(other);
    } else {
      throw new Error(`Cannot subtract ${other.constructor.name} from Integer`);
    }
  }
  multiply(other) {
    other = liftPlain2(other);
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("multiply", this);
    }
    if (other instanceof Integer2) {
      return new Integer2(this.#value * other.value);
    } else if (other instanceof Rational2) {
      const thisAsRational = new Rational2(this.#value, 1n);
      return thisAsRational.multiply(other);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const thisAsRational = new Rational2(this.#value, 1n);
      const IntervalClass = other.constructor;
      const thisAsInterval = new IntervalClass(thisAsRational, thisAsRational);
      return thisAsInterval.multiply(other);
    } else {
      throw new Error(`Cannot multiply Integer by ${other.constructor.name}`);
    }
  }
  divide(other) {
    other = liftPlain2(other);
    if (other?.isCertifiedApproximation === true) {
      return other._operateExactLeft("divide", this);
    }
    if (other instanceof Integer2) {
      if (other.value === 0n) {
        throw new Error("Division by zero");
      }
      if (this.#value % other.value === 0n) {
        return new Integer2(this.#value / other.value);
      } else {
        return new Rational2(this.#value, other.value);
      }
    } else if (other instanceof Rational2) {
      const thisAsRational = new Rational2(this.#value, 1n);
      return thisAsRational.divide(other);
    } else if (other.low && other.high && typeof other.low.equals === "function") {
      const thisAsRational = new Rational2(this.#value, 1n);
      const IntervalClass = other.constructor;
      const thisAsInterval = new IntervalClass(thisAsRational, thisAsRational);
      return thisAsInterval.divide(other);
    } else {
      throw new Error(`Cannot divide Integer by ${other.constructor.name}`);
    }
  }
  possibleRelationsTo(other) {
    other = liftPlain2(other);
    const point = new Rational2(this.#value, 1n);
    if (other?.isCertifiedApproximation === true)
      other = other.enclosure;
    if (other instanceof Integer2)
      return this.#value < other.value ? 1 : this.#value > other.value ? 4 : 2;
    if (other instanceof Rational2)
      return point.lessThan(other) ? 1 : point.greaterThan(other) ? 4 : 2;
    if (other?.low && other?.high) {
      let mask = 0;
      if (point.lessThan(other.high))
        mask |= 1;
      if (other.low.lessThanOrEqual(point) && point.lessThanOrEqual(other.high))
        mask |= 2;
      if (point.greaterThan(other.low))
        mask |= 4;
      return mask;
    }
    throw new TypeError("Possible relations require a Core numeric value");
  }
  floorDivide(other) {
    other = liftPlain2(other);
    const divisor = integerDivisor(other, "Division by zero");
    const quotient = this.#value / divisor;
    const remainder = this.#value % divisor;
    return new Integer2(remainder !== 0n && remainder < 0n !== divisor < 0n ? quotient - 1n : quotient);
  }
  floorModulo(other) {
    other = liftPlain2(other);
    const divisor = integerDivisor(other, "Modulo by zero");
    const remainder = this.#value % divisor;
    return new Integer2(remainder !== 0n && remainder < 0n !== divisor < 0n ? remainder + divisor : remainder);
  }
  divmod(other) {
    other = liftPlain2(other);
    const divisor = integerDivisor(other, "Division by zero");
    let quotient = this.#value / divisor;
    let remainder = this.#value % divisor;
    if (remainder !== 0n && remainder < 0n !== divisor < 0n) {
      quotient -= 1n;
      remainder += divisor;
    }
    return [new Integer2(quotient), new Integer2(remainder)];
  }
  modulo(other) {
    other = liftPlain2(other);
    if (other.value === 0n) {
      throw new Error("Modulo by zero");
    }
    return new Integer2(this.#value % other.value);
  }
  negate() {
    return new Integer2(-this.#value);
  }
  pow(exponent) {
    const exp = exponent instanceof Integer2 ? exponent.value : toExactBigInt(exponent, "Exponent");
    if (exp === 0n) {
      if (this.#value === 0n) {
        throw new Error("Zero cannot be raised to the power of zero");
      }
      return new Integer2(1);
    }
    if (exp < 0n) {
      if (this.#value === 0n) {
        throw new Error("Zero cannot be raised to a negative power");
      }
      const positiveExp = -exp;
      const positiveResult = this.pow(positiveExp);
      return new Rational2(1, positiveResult.value);
    }
    return new Integer2(this.#value ** exp);
  }
  equals(other) {
    other = liftPlain2(other);
    if (other instanceof Rational2) {
      return other.denominator === 1n && this.#value === other.numerator;
    }
    return this.#value === other?.value;
  }
  compareTo(other) {
    const order = this.#order(other);
    return Number.isNaN(order) ? 0 : order;
  }
  #order(other) {
    other = liftPlain2(other);
    let left = this.#value;
    let right;
    if (other instanceof Rational2) {
      left *= other.denominator;
      right = other.numerator;
    } else if (typeof other?.value === "bigint") {
      right = other.value;
    } else {
      return NaN;
    }
    if (left < right)
      return -1;
    if (left > right)
      return 1;
    return 0;
  }
  lessThan(other) {
    return this.#order(other) < 0;
  }
  lessThanOrEqual(other) {
    return this.#order(other) <= 0;
  }
  greaterThan(other) {
    return this.#order(other) > 0;
  }
  greaterThanOrEqual(other) {
    return this.#order(other) >= 0;
  }
  abs() {
    return this.#value < 0n ? this.negate() : new Integer2(this.#value);
  }
  sign() {
    if (this.#value < 0n)
      return new Integer2(-1);
    if (this.#value > 0n)
      return new Integer2(1);
    return new Integer2(0);
  }
  isEven() {
    return this.#value % 2n === 0n;
  }
  isOdd() {
    return this.#value % 2n !== 0n;
  }
  isZero() {
    return this.#value === 0n;
  }
  isPositive() {
    return this.#value > 0n;
  }
  isNegative() {
    return this.#value < 0n;
  }
  gcd(other) {
    other = liftPlain2(other);
    let a = this.#value < 0n ? -this.#value : this.#value;
    let b = other.value < 0n ? -other.value : other.value;
    while (b !== 0n) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return new Integer2(a);
  }
  lcm(other) {
    other = liftPlain2(other);
    if (this.#value === 0n || other.value === 0n) {
      return new Integer2(0);
    }
    const gcd = this.gcd(other);
    const product = this.multiply(other).abs();
    return product.divide(gcd);
  }
  round(mode = "half-up") {
    checkRoundingMode(mode);
    return this;
  }
  floor() {
    return this;
  }
  ceil() {
    return this;
  }
  trunc() {
    return this;
  }
  digits(base = 10) {
    if (!Number.isSafeInteger(base) || base < 2)
      throw new RangeError("Base must be an integer of at least 2");
    const b = BigInt(base);
    let n = this.value < 0n ? -this.value : this.value;
    if (n === 0n)
      return [0];
    const out = [];
    while (n > 0n) {
      out.push(Number(n % b));
      n /= b;
    }
    return out.reverse();
  }
  digitAt(k, base = 10) {
    return this.toRational().digitAt(k, base);
  }
  placeValue(k, base = 10) {
    const v = this.toRational().placeValue(k, base);
    return v.denominator === 1n ? new Integer2(v.numerator) : v;
  }
  toString(base) {
    if (base === undefined) {
      return this.#value.toString();
    }
    if (base instanceof BaseSystem2) {
      return base.fromDecimal(this.#value);
    }
    if (typeof base === "number") {
      if (base === 10) {
        return this.#value.toString();
      }
      return BaseSystem2.fromBase(base).fromDecimal(this.#value);
    }
    return this.#value.toString();
  }
  toBase(baseSystem) {
    if (!(baseSystem instanceof BaseSystem2)) {
      throw new Error("Argument must be a BaseSystem");
    }
    return baseSystem.fromDecimal(this.#value);
  }
  toNumber() {
    return Number(this.#value);
  }
  toRational() {
    return new Rational2(this.#value, 1n);
  }
  static from(value) {
    if (value instanceof Integer2) {
      return new Integer2(value.value);
    }
    return new Integer2(value);
  }
  static fromRational(rational) {
    if (rational.denominator !== 1n) {
      throw new Error("Rational is not a whole number");
    }
    return new Integer2(rational.numerator);
  }
  E(exponent) {
    const exp = toExactBigInt(exponent, "Exponent");
    if (exp >= 0n) {
      const newValue = this.#value * 10n ** exp;
      return new Integer2(newValue);
    } else {
      const powerOf10 = new Rational2(1n, 10n ** -exp);
      const thisAsRational = new Rational2(this.#value, 1n);
      return thisAsRational.multiply(powerOf10);
    }
  }
  factorial() {
    if (this.#value < 0n) {
      throw new Error("Factorial is not defined for negative integers");
    }
    if (this.#value === 0n || this.#value === 1n) {
      return new Integer2(1);
    }
    let result = 1n;
    for (let i = 2n;i <= this.#value; i++) {
      result *= i;
    }
    return new Integer2(result);
  }
  doubleFactorial() {
    if (this.#value < 0n) {
      throw new Error("Double factorial is not defined for negative integers");
    }
    if (this.#value === 0n || this.#value === 1n) {
      return new Integer2(1);
    }
    let result = 1n;
    for (let i = this.#value;i > 0n; i -= 2n) {
      result *= i;
    }
    return new Integer2(result);
  }
  bitLength() {
    if (this.#value === 0n)
      return 0;
    return this.#value < 0n ? (-this.#value).toString(2).length : this.#value.toString(2).length;
  }
  toJSON() {
    return { $ratmath: "Integer", value: this.#value.toString() };
  }
}
Object.defineProperty(Integer2.prototype, INTEGER_MARK, { value: true });
Rational2._registerInteger(Integer2);

// ../../core/src/certified-approximation.js
var Relation2 = Object.freeze({
  LESS: 1,
  EQUAL: 2,
  GREATER: 4
});
function asRational2(value, label = "value") {
  if (value instanceof Rational2)
    return value;
  if (value instanceof Integer2)
    return value.toRational();
  throw new TypeError(`${label} must be an Integer or Rational`);
}
function exactScalar(value) {
  const rational = asRational2(value);
  return rational.denominator === 1n ? new Integer2(rational.numerator) : rational;
}
function pointInterval(value) {
  const rational = asRational2(value);
  return new RationalInterval2(rational, rational);
}
function freezeRepresentation(value) {
  if (value === null || value === undefined)
    return null;
  if (typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("Approximation representation must be an object");
  }
  const copy = { ...value };
  if (Array.isArray(copy.certifiedPrefix)) {
    copy.certifiedPrefix = Object.freeze([...copy.certifiedPrefix]);
  }
  if (Array.isArray(copy.provisionalSuffix)) {
    copy.provisionalSuffix = Object.freeze([...copy.provisionalSuffix]);
  }
  if (copy.presentationHint && typeof copy.presentationHint === "object") {
    copy.presentationHint = Object.freeze({ ...copy.presentationHint });
  }
  if (copy.requested && typeof copy.requested === "object") {
    copy.requested = Object.freeze({ ...copy.requested });
  }
  if (copy.achieved && typeof copy.achieved === "object") {
    copy.achieved = Object.freeze({ ...copy.achieved });
  }
  return Object.freeze(copy);
}
function isPoint(interval) {
  return interval.low.equals(interval.high);
}
function normalize(candidate, enclosure, options = {}) {
  if (isPoint(enclosure) && options.preserveWrapper !== true) {
    return exactScalar(enclosure.low);
  }
  return new CertifiedApproximation2(candidate, enclosure, options);
}
function operand(value) {
  const plain = plainIntegerOperand(value);
  if (plain !== undefined)
    value = new Integer2(plain);
  if (value instanceof CertifiedApproximation2) {
    return { candidate: value.candidate, enclosure: value.enclosure, approximation: true };
  }
  if (value instanceof RationalInterval2) {
    return { candidate: null, enclosure: value, intervalCollection: true };
  }
  if (value instanceof Integer2 || value instanceof Rational2) {
    return { candidate: value, enclosure: pointInterval(value), exact: true };
  }
  return null;
}
function presentationHint(value) {
  const rep = value?.representation;
  if (rep?.kind !== "radix")
    return null;
  const certified = String(rep.certifiedPrefix ?? "");
  const dot = certified.indexOf(".");
  return {
    base: rep.base,
    characters: rep.characters,
    certifiedFractionalDigits: dot === -1 ? 0 : certified.length - dot - 1,
    provisionalDigits: String(rep.provisionalSuffix ?? "").length
  };
}
function derivedOptions(left, right = null) {
  const hint = presentationHint(left) ?? presentationHint(right);
  return {
    representation: {
      kind: "derived",
      reason: "derived",
      original: null,
      ...hint ? { presentationHint: hint } : {}
    },
    sourceId: Symbol("ratmath-derived-approximation"),
    dependencies: right ? [left.sourceId, right.sourceId].filter(Boolean) : [left.sourceId].filter(Boolean)
  };
}
function decimalCylinder(interval, maxDigits = 100) {
  if (interval.low.lessThan(Rational2.zero))
    return null;
  let scale = 1n;
  for (let digits = 0;digits <= maxDigits; digits++) {
    const lowNumerator = interval.low.numerator * scale;
    const highNumerator = interval.high.numerator * scale;
    if (lowNumerator % interval.low.denominator === 0n && highNumerator % interval.high.denominator === 0n) {
      const lowGrid = lowNumerator / interval.low.denominator;
      const highGrid = highNumerator / interval.high.denominator;
      if (highGrid === lowGrid + 1n)
        return { digits, scale, lowGrid };
    }
    scale *= 10n;
  }
  return null;
}
function fixedDecimalFromGrid(grid, digits) {
  const text = grid.toString();
  if (digits === 0)
    return text;
  const padded = text.padStart(digits + 1, "0");
  return `${padded.slice(0, -digits)}.${padded.slice(-digits)}`;
}
function candidateFractionalDigits(value, count) {
  const rational = asRational2(value);
  const numerator = rational.numerator < 0n ? -rational.numerator : rational.numerator;
  let remainder = numerator % rational.denominator;
  let result = "";
  for (let index = 0;index < count; index++) {
    remainder *= 10n;
    result += String(remainder / rational.denominator);
    remainder %= rational.denominator;
  }
  return result;
}
function serializeSourceId(sourceId) {
  return typeof sourceId === "string" || typeof sourceId === "number" ? sourceId : null;
}
function relationEnclosure(value) {
  const plain = plainIntegerOperand(value);
  if (plain !== undefined)
    value = new Integer2(plain);
  if (value instanceof CertifiedApproximation2)
    return value.enclosure;
  if (value instanceof RationalInterval2)
    return value;
  if (value instanceof Integer2 || value instanceof Rational2)
    return pointInterval(value);
  throw new TypeError("Possible relations require Core numeric values");
}
function possibleRelations2(left, right) {
  if (left instanceof CertifiedApproximation2 && right instanceof CertifiedApproximation2 && left.sameSource(right)) {
    return Relation2.EQUAL;
  }
  const a = relationEnclosure(left);
  const b = relationEnclosure(right);
  let result = 0;
  if (a.low.lessThan(b.high))
    result |= Relation2.LESS;
  if (a.low.lessThanOrEqual(b.high) && b.low.lessThanOrEqual(a.high)) {
    result |= Relation2.EQUAL;
  }
  if (a.high.greaterThan(b.low))
    result |= Relation2.GREATER;
  return result;
}

class CertifiedApproximation2 {
  #candidate;
  #enclosure;
  #representation;
  #sourceId;
  #dependencies;
  constructor(candidate, enclosure, options = {}) {
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
      throw new TypeError("Certified approximation options must be an object");
    }
    if (options.dependencies !== undefined && !Array.isArray(options.dependencies)) {
      throw new TypeError("Certified approximation dependencies must be an array");
    }
    if (options.sourceId !== undefined && !["string", "number", "symbol"].includes(typeof options.sourceId)) {
      throw new TypeError("Certified approximation sourceId must be a string, number, or symbol");
    }
    const exactCandidate = exactScalar(candidate);
    if (!(enclosure instanceof RationalInterval2)) {
      throw new TypeError("Certified approximation enclosure must be a RationalInterval");
    }
    if (!enclosure.containsValue(asRational2(exactCandidate))) {
      throw new RangeError("Certified approximation candidate must lie in its enclosure");
    }
    this.#candidate = exactCandidate;
    this.#enclosure = enclosure;
    this.#representation = freezeRepresentation(options.representation);
    this.#sourceId = options.sourceId ?? Symbol("ratmath-certified-approximation");
    this.#dependencies = Object.freeze([...options.dependencies || []]);
  }
  get candidate() {
    return this.#candidate;
  }
  get enclosure() {
    return this.#enclosure;
  }
  get representation() {
    return this.#representation;
  }
  get sourceId() {
    return this.#sourceId;
  }
  get dependencies() {
    return this.#dependencies;
  }
  get low() {
    return this.#enclosure.low;
  }
  get high() {
    return this.#enclosure.high;
  }
  get isCertifiedApproximation() {
    return true;
  }
  sameSource(other) {
    return this === other || other instanceof CertifiedApproximation2 && this.#sourceId !== null && this.#sourceId !== undefined && this.#sourceId === other.sourceId;
  }
  copy() {
    return new CertifiedApproximation2(this.#candidate, this.#enclosure, {
      representation: this.#representation,
      sourceId: this.#sourceId,
      dependencies: this.#dependencies
    });
  }
  #binary(other, operation) {
    const rhs = operand(other);
    if (!rhs)
      throw new TypeError(`Cannot ${operation} CertifiedApproximation and ${other?.constructor?.name ?? typeof other}`);
    if (rhs.intervalCollection) {
      return this.#enclosure[operation](rhs.enclosure);
    }
    if (rhs.approximation && this.sameSource(other)) {
      if (operation === "subtract")
        return Integer2.zero;
      if (operation === "divide") {
        if (this.#enclosure.containsZero()) {
          throw new Error("Cannot divide an approximation containing zero by itself");
        }
        return Integer2.one;
      }
    }
    const candidate = this.#candidate[operation](rhs.candidate);
    const enclosure = this.#enclosure[operation](rhs.enclosure);
    return normalize(candidate, enclosure, derivedOptions(this, rhs.approximation ? other : null));
  }
  add(other) {
    return this.#binary(other, "add");
  }
  subtract(other) {
    return this.#binary(other, "subtract");
  }
  multiply(other) {
    return this.#binary(other, "multiply");
  }
  divide(other) {
    return this.#binary(other, "divide");
  }
  _operateExactLeft(operation, left) {
    const lhs = operand(left);
    if (!lhs?.exact)
      throw new TypeError("Left operand must be an exact Core scalar");
    if (operation === "add" || operation === "multiply")
      return this[operation](left);
    const candidate = lhs.candidate[operation](this.#candidate);
    const enclosure = lhs.enclosure[operation](this.#enclosure);
    return normalize(candidate, enclosure, derivedOptions(this));
  }
  negate() {
    const representation = this.#representation?.kind === "radix" ? { ...this.#representation, original: this.#representation.original ? `-${this.#representation.original}`.replace(/^--/, "") : null } : { kind: "derived", reason: "derived", original: null };
    return normalize(this.#candidate.negate(), this.#enclosure.negate(), {
      representation,
      sourceId: Symbol("ratmath-derived-approximation"),
      dependencies: [this.#sourceId]
    });
  }
  reciprocal() {
    return normalize(asRational2(this.#candidate).reciprocal(), this.#enclosure.reciprocate(), derivedOptions(this));
  }
  pow(exponent) {
    return normalize(this.#candidate.pow(exponent), this.#enclosure.pow(exponent), derivedOptions(this));
  }
  E(exponent) {
    return normalize(this.#candidate.E(exponent), this.#enclosure.E(exponent), derivedOptions(this));
  }
  possibleRelationsTo(other) {
    return possibleRelations2(this, other);
  }
  toRationalInterval() {
    return this.#enclosure;
  }
  toRational() {
    if (!isPoint(this.#enclosure)) {
      throw new Error("Cannot convert a non-point CertifiedApproximation to Rational");
    }
    return this.#enclosure.low;
  }
  toString() {
    if (this.#representation?.original)
      return this.#representation.original;
    const entirelyNegative = this.#enclosure.high.lessThan(Rational2.zero);
    const displayEnclosure = entirelyNegative ? this.#enclosure.negate() : this.#enclosure;
    const hint = this.#representation?.presentationHint;
    const cylinder = hint?.base === 10 ? decimalCylinder(displayEnclosure) : null;
    if (cylinder) {
      const prefix = fixedDecimalFromGrid(cylinder.lowGrid, cylinder.digits);
      const provisionalCount = hint.provisionalDigits ?? 0;
      const displayCandidate = entirelyNegative ? this.#candidate.negate() : this.#candidate;
      const candidateDigits = candidateFractionalDigits(displayCandidate, cylinder.digits + provisionalCount);
      const provisional = provisionalCount > 0 ? candidateDigits.slice(cylinder.digits, cylinder.digits + provisionalCount) : "";
      return `${entirelyNegative ? "-" : ""}${prefix}?${provisional}`;
    }
    const displayCandidate = entirelyNegative ? this.#candidate.negate() : this.#candidate;
    const candidateText = displayCandidate.toString();
    return `${entirelyNegative ? "-" : ""}${candidateText}?[=${displayEnclosure.low}:${displayEnclosure.high}]`;
  }
  toJSON() {
    return {
      $ratmath: "CertifiedApproximation",
      candidate: this.#candidate,
      enclosure: this.#enclosure,
      representation: this.#representation,
      sourceId: serializeSourceId(this.#sourceId),
      dependencies: this.#dependencies.map(serializeSourceId).filter((dependency) => dependency !== null)
    };
  }
}
function normalizeCertifiedApproximation2(candidate, enclosure, options = {}) {
  return normalize(candidate, enclosure, options);
}
function positionalRational(sign, integerDigits, fractionalDigits, baseSystem) {
  const integer = integerDigits.length ? baseSystem.toDecimal(integerDigits) : 0n;
  const fractional = fractionalDigits.length ? baseSystem.toDecimal(fractionalDigits) : 0n;
  const scale = BigInt(baseSystem.base) ** BigInt(fractionalDigits.length);
  return new Rational2((sign < 0n ? -1n : 1n) * (integer * scale + fractional), scale);
}
function certifiedRadixPrefix2({
  integerDigits,
  fractionalDigits = "",
  provisionalDigits = "",
  negative = false,
  baseSystem = BaseSystem2.DECIMAL,
  enclosure = null,
  original = null,
  reason = "literal",
  requested = null,
  achieved = null,
  roundingMode = null,
  sourceId
}) {
  if (!(baseSystem instanceof BaseSystem2))
    throw new TypeError("baseSystem must be a BaseSystem");
  if (!baseSystem.supportsPositionalFractions) {
    throw new RangeError("Certified radix prefixes require a conventional positional BaseSystem");
  }
  if (!baseSystem.isValidString(integerDigits || "0"))
    throw new Error("Invalid radix integer digits");
  if (fractionalDigits && !baseSystem.isValidString(fractionalDigits))
    throw new Error("Invalid radix fractional digits");
  if (provisionalDigits && !baseSystem.isValidString(provisionalDigits))
    throw new Error("Invalid provisional radix digits");
  const sign = negative ? -1n : 1n;
  const prefix = positionalRational(sign, integerDigits || "0", fractionalDigits, baseSystem);
  const candidateFraction = fractionalDigits + provisionalDigits;
  const candidate = positionalRational(sign, integerDigits || "0", candidateFraction, baseSystem);
  const width = new Rational2(1n, BigInt(baseSystem.base) ** BigInt(fractionalDigits.length));
  const prefixHull = negative ? new RationalInterval2(prefix.subtract(width), prefix) : new RationalInterval2(prefix, prefix.add(width));
  const authoritative = enclosure ?? prefixHull;
  if (!prefixHull.contains(authoritative)) {
    throw new RangeError("Explicit enclosure must lie inside the certified radix prefix cylinder");
  }
  return new CertifiedApproximation2(candidate, authoritative, {
    sourceId,
    representation: {
      kind: "radix",
      base: baseSystem.base,
      characters: baseSystem.characters.join(""),
      certifiedPrefix: `${negative ? "-" : ""}${integerDigits || "0"}${fractionalDigits.length || provisionalDigits.length ? `.${fractionalDigits}` : ""}`,
      provisionalSuffix: provisionalDigits,
      original,
      reason,
      requested,
      achieved: achieved ?? { fractionalDigits: fractionalDigits.length },
      roundingMode
    }
  });
}
function certifiedContinuedFractionPrefix2({
  coefficients,
  provisionalCoefficients = [],
  original = null,
  reason = "literal",
  requested = null,
  achieved = null,
  sourceId
}) {
  const certified = coefficients.map((value) => toExactBigInt(value, "Continued-fraction coefficient"));
  const provisional = provisionalCoefficients.map((value) => toExactBigInt(value, "Provisional continued-fraction coefficient"));
  if (certified.length === 0)
    throw new Error("Continued-fraction approximation requires a certified coefficient");
  if (certified.slice(1).some((value) => value <= 0n) || provisional.some((value) => value <= 0n)) {
    throw new Error("Continued-fraction tail coefficients must be positive");
  }
  const convergent = Rational2.fromContinuedFraction(certified);
  const adjacentCoefficients = [...certified];
  adjacentCoefficients[adjacentCoefficients.length - 1] += 1n;
  const adjacent = Rational2.fromContinuedFraction(adjacentCoefficients);
  const candidate = Rational2.fromContinuedFraction([...certified, ...provisional]);
  return new CertifiedApproximation2(candidate, new RationalInterval2(convergent, adjacent), {
    sourceId,
    representation: {
      kind: "continuedFraction",
      certifiedPrefix: certified.map(String),
      provisionalSuffix: provisional.map(String),
      original,
      reason,
      requested,
      achieved: achieved ?? { terms: certified.length }
    }
  });
}
function boundedDecimalApproximation2(value, options = {}) {
  const fractionalDigits = options.fractionalDigits ?? 20;
  if (!Number.isSafeInteger(fractionalDigits) || fractionalDigits < 0) {
    throw new RangeError("fractionalDigits must be a nonnegative safe integer");
  }
  const rational = asRational2(value);
  const negative = rational.numerator < 0n;
  const numerator = negative ? -rational.numerator : rational.numerator;
  const integer = numerator / rational.denominator;
  let remainder = numerator % rational.denominator;
  let digits = "";
  for (let index = 0;index < fractionalDigits && remainder !== 0n; index++) {
    remainder *= 10n;
    digits += String(remainder / rational.denominator);
    remainder %= rational.denominator;
  }
  if (remainder === 0n)
    return exactScalar(rational);
  const original = `${negative ? "-" : ""}${integer}.${digits}?`;
  return certifiedRadixPrefix2({
    integerDigits: String(integer),
    fractionalDigits: digits,
    negative,
    original,
    reason: options.reason ?? "truncated",
    requested: { fractionalDigits },
    achieved: { fractionalDigits: digits.length }
  });
}
function boundedContinuedFractionApproximation2(value, options = {}) {
  const maxTerms = options.maxTerms ?? Rational2.DEFAULT_CF_LIMIT;
  if (!Number.isSafeInteger(maxTerms) || maxTerms < 1) {
    throw new RangeError("maxTerms must be a positive safe integer");
  }
  const rational = asRational2(value);
  const coefficients = rational.toContinuedFraction({ maxTerms });
  const extended = rational.toContinuedFraction({ maxTerms: maxTerms + 1 });
  if (extended.length <= maxTerms)
    return exactScalar(rational);
  const [first, ...tail] = coefficients;
  const sign = first < 0n ? "~" : "";
  const original = tail.length ? `${sign}${first}.~${tail.join("~")}?` : `${sign}${first}.~?`;
  return certifiedContinuedFractionPrefix2({
    coefficients,
    original,
    reason: options.reason ?? "truncated",
    requested: { maxTerms },
    achieved: { terms: coefficients.length }
  });
}

// ../../core/src/type-promotion.js
class TypePromotion2 {
  constructor() {
    throw new TypeError("TypePromotion is a static utility class");
  }
  static getTypeLevel(value) {
    if (value instanceof Integer2)
      return 0;
    if (value instanceof Rational2)
      return 1;
    if (value instanceof RationalInterval2)
      return 2;
    if (value instanceof CertifiedApproximation2) {
      throw new Error("CertifiedApproximation is scalar uncertainty, not a linear promotion level");
    }
    throw new Error(`Unknown type: ${value.constructor.name}`);
  }
  static integerToRational(integer) {
    return new Rational2(integer.value, 1n);
  }
  static rationalToInterval(rational) {
    return new RationalInterval2(rational, rational);
  }
  static integerToInterval(integer) {
    const rational = TypePromotion2.integerToRational(integer);
    return TypePromotion2.rationalToInterval(rational);
  }
  static promoteToLevel(value, targetLevel) {
    const currentLevel = TypePromotion2.getTypeLevel(value);
    if (!Number.isInteger(targetLevel) || targetLevel < 0 || targetLevel > 2) {
      throw new Error(`Invalid target level: ${targetLevel}`);
    }
    if (currentLevel === targetLevel) {
      return value;
    }
    if (currentLevel > targetLevel) {
      throw new Error(`Cannot demote from level ${currentLevel} to level ${targetLevel}`);
    }
    let promoted = value;
    for (let level = currentLevel;level < targetLevel; level++) {
      if (level === 0) {
        promoted = TypePromotion2.integerToRational(promoted);
      } else if (level === 1) {
        promoted = TypePromotion2.rationalToInterval(promoted);
      }
    }
    return promoted;
  }
  static promoteToCommonType(a, b) {
    const levelA = TypePromotion2.getTypeLevel(a);
    const levelB = TypePromotion2.getTypeLevel(b);
    const targetLevel = Math.max(levelA, levelB);
    return [
      TypePromotion2.promoteToLevel(a, targetLevel),
      TypePromotion2.promoteToLevel(b, targetLevel)
    ];
  }
  static add(a, b) {
    if (a instanceof RationalInterval2 && b instanceof CertifiedApproximation2)
      return a.add(b.enclosure);
    if (b instanceof RationalInterval2 && a instanceof CertifiedApproximation2)
      return a.enclosure.add(b);
    if (a instanceof CertifiedApproximation2)
      return a.add(b);
    if (b instanceof CertifiedApproximation2)
      return b._operateExactLeft("add", a);
    const [promotedA, promotedB] = TypePromotion2.promoteToCommonType(a, b);
    return promotedA.add(promotedB);
  }
  static subtract(a, b) {
    if (a instanceof RationalInterval2 && b instanceof CertifiedApproximation2)
      return a.subtract(b.enclosure);
    if (b instanceof RationalInterval2 && a instanceof CertifiedApproximation2)
      return a.enclosure.subtract(b);
    if (a instanceof CertifiedApproximation2)
      return a.subtract(b);
    if (b instanceof CertifiedApproximation2)
      return b._operateExactLeft("subtract", a);
    const [promotedA, promotedB] = TypePromotion2.promoteToCommonType(a, b);
    return promotedA.subtract(promotedB);
  }
  static multiply(a, b) {
    if (a instanceof RationalInterval2 && b instanceof CertifiedApproximation2)
      return a.multiply(b.enclosure);
    if (b instanceof RationalInterval2 && a instanceof CertifiedApproximation2)
      return a.enclosure.multiply(b);
    if (a instanceof CertifiedApproximation2)
      return a.multiply(b);
    if (b instanceof CertifiedApproximation2)
      return b._operateExactLeft("multiply", a);
    const [promotedA, promotedB] = TypePromotion2.promoteToCommonType(a, b);
    return promotedA.multiply(promotedB);
  }
  static divide(a, b) {
    if (a instanceof RationalInterval2 && b instanceof CertifiedApproximation2)
      return a.divide(b.enclosure);
    if (b instanceof RationalInterval2 && a instanceof CertifiedApproximation2)
      return a.enclosure.divide(b);
    if (a instanceof CertifiedApproximation2)
      return a.divide(b);
    if (b instanceof CertifiedApproximation2)
      return b._operateExactLeft("divide", a);
    if (a instanceof Integer2 && b instanceof Integer2) {
      return a.divide(b);
    }
    const [promotedA, promotedB] = TypePromotion2.promoteToCommonType(a, b);
    return promotedA.divide(promotedB);
  }
  static eNotation(base, exponent) {
    return base.E(exponent);
  }
  static power(base, exponent) {
    return base.pow(exponent);
  }
  static multiplyPower(base, exponent) {
    if (base.mpow && typeof base.mpow === "function") {
      return base.mpow(exponent);
    }
    return base.pow(exponent);
  }
  static negate(value) {
    if (value instanceof Integer2) {
      return value.negate();
    } else if (value instanceof Rational2) {
      return value.negate();
    } else if (value instanceof RationalInterval2) {
      const negOne = new Rational2(-1n, 1n);
      const negInterval = new RationalInterval2(negOne, negOne);
      return negInterval.multiply(value);
    }
    throw new Error(`Cannot negate unknown type: ${value.constructor.name}`);
  }
  static determineTypeFromString(str) {
    if (str.includes("?"))
      return "approximation";
    if (str.includes(":") || str.includes("[") && str.includes("]")) {
      return "interval";
    }
    if (str.includes("/") || str.includes("..") || str.includes(".")) {
      return "rational";
    }
    return "integer";
  }
}

// ../../core/src/numeral-system.js
var NUMERAL_SYSTEM_SCHEMA2 = "ratmath.numeral-system@1";
var NUMERAL_LIMITS2 = Object.freeze({ tokens: 256, tokenLength: 32, sourceLength: 65536, digits: 4096, bits: 16384 });
var reserved = /[\s+\-*/^!()[\]:.#~_`?\\]/u;
var fail = (message) => {
  throw new Error(`Numeral system: ${message}`);
};
var abs = (value) => value < 0n ? -value : value;
function boundedInteger(value) {
  if (typeof value !== "bigint" || abs(value).toString(2).length > NUMERAL_LIMITS2.bits)
    fail("exact component exceeds 16384 bits");
  return value;
}
function exact(value) {
  const result = value instanceof Rational2 ? value : value instanceof Integer2 ? new Rational2(value.value) : typeof value === "bigint" ? new Rational2(value) : null;
  if (!result)
    fail("requires an exact Rational or Integer");
  boundedInteger(result.numerator);
  boundedInteger(result.denominator);
  return result;
}
function floor(value) {
  let q = value.numerator / value.denominator;
  if (value.numerator < 0n && value.numerator % value.denominator)
    q--;
  return q;
}
function digitLimit(value = 256) {
  if (!Number.isSafeInteger(value) || value < 0 || value > NUMERAL_LIMITS2.digits)
    fail("maxDigits must be 0..4096");
  return value;
}
var rational = (value) => new Rational2(value);
var key = (value) => `${value.numerator}/${value.denominator}`;

class NumeralSystem2 {
  constructor({ schema = NUMERAL_SYSTEM_SCHEMA2, kind = "ordinary", radix, tokens } = {}) {
    if (schema !== NUMERAL_SYSTEM_SCHEMA2)
      fail("unsupported schema");
    if (!["ordinary", "multiToken", "balanced", "negative"].includes(kind))
      fail("unsupported family");
    if (!Number.isSafeInteger(radix) || Math.abs(radix) < 2 || Math.abs(radix) > NUMERAL_LIMITS2.tokens)
      fail("absolute radix must be 2..256");
    if (kind === "negative" !== radix < 0)
      fail("negative family requires negative radix; other families require positive radix");
    if (kind === "balanced" && radix % 2 === 0)
      fail("balanced systems require an odd radix");
    if (!Array.isArray(tokens) || tokens.length !== Math.abs(radix))
      fail("requires exactly one token for each digit value");
    for (const token of tokens) {
      if (typeof token !== "string" || !token.length || [...token].length > NUMERAL_LIMITS2.tokenLength || reserved.test(token))
        fail("tokens must be nonempty, bounded and disjoint from numeral punctuation");
      if (kind === "ordinary" && [...token].length !== 1)
        fail("ordinary systems require one Unicode character per token");
    }
    for (let i = 0;i < tokens.length; i++)
      for (let j = i + 1;j < tokens.length; j++) {
        if (tokens[i].startsWith(tokens[j]) || tokens[j].startsWith(tokens[i]))
          fail("tokens must be unique and prefix-free");
      }
    this.schema = schema;
    this.kind = kind;
    this.radix = radix;
    this.offset = kind === "balanced" ? -(radix - 1) / 2 : 0;
    this.tokens = Object.freeze([...tokens]);
    Object.freeze(this);
  }
  toJSON() {
    return { schema: this.schema, kind: this.kind, radix: this.radix, tokens: [...this.tokens] };
  }
  tokenize(source, { allowEmpty = false } = {}) {
    if (typeof source !== "string" || source.length > NUMERAL_LIMITS2.sourceLength)
      fail("source length budget exceeded");
    const result = [];
    for (let offset = 0;offset < source.length; ) {
      if (source[offset] === "_") {
        if (!result.length || offset + 1 === source.length || source[offset + 1] === "_")
          fail("group separators must lie between tokens");
        offset++;
        continue;
      }
      const index = this.tokens.findIndex((token) => source.startsWith(token, offset));
      if (index < 0)
        fail(`invalid token at position ${offset + 1}`);
      result.push(index + this.offset);
      offset += this.tokens[index].length;
      if (result.length > NUMERAL_LIMITS2.digits)
        fail("digit work budget exceeded");
    }
    if (!result.length && !allowEmpty)
      fail("requires at least one digit");
    return result;
  }
  fromDigits(digits) {
    if (!Array.isArray(digits) || digits.length > NUMERAL_LIMITS2.digits || digits.some((digit) => !Number.isInteger(digit) || digit < this.offset || digit >= this.offset + this.tokens.length))
      fail("invalid or oversized digit array");
    let result = 0n;
    for (const digit of digits)
      result = boundedInteger(result * BigInt(this.radix) + BigInt(digit));
    return result;
  }
  parseInteger(source) {
    let sign = 1n;
    if (/^[+-]/.test(source)) {
      if (source[0] === "-")
        sign = -1n;
      source = source.slice(1);
    }
    return sign * this.fromDigits(this.tokenize(source));
  }
  parse(source) {
    if (typeof source !== "string" || source.length > NUMERAL_LIMITS2.sourceLength)
      fail("source length budget exceeded");
    source = source.trim();
    if (!source)
      fail("empty numeral");
    const shifts = source.split("_^");
    if (shifts.length > 2 || shifts.length === 2 && !shifts[1])
      fail("invalid radix shift");
    source = shifts[0];
    let result;
    if (source.includes(".~") && source.startsWith("-")) {
      result = this.parse(source.slice(1) + (shifts.length === 2 ? `_^${shifts[1]}` : "")).negate();
      return exact(result);
    } else if (source.includes(".~")) {
      const parts = source.replace(/^~/, "").replace(".~", "~").split("~");
      if (parts.length < 2 || parts.length > 256)
        fail("continued-fraction term budget exceeded");
      const terms = parts.map((term) => this.parseInteger(term));
      if (terms.slice(1).some((term) => term <= 0n))
        fail("continued-fraction tails must be positive");
      result = rational(terms.pop());
      while (terms.length)
        result = exact(rational(terms.pop()).add(rational(1n).divide(result)));
    } else if (source.includes("..")) {
      const parts = source.split("..");
      if (parts.length !== 2 || parts[1].split("/").length !== 2)
        fail("mixed numeral requires whole..numerator/denominator");
      const whole = this.parseInteger(parts[0]), [n, d] = parts[1].split("/").map((text) => this.parseInteger(text));
      if (n < 0n || d <= 0n)
        fail("mixed fractional components must be nonnegative with positive denominator");
      result = rational(whole).add(new Rational2(whole < 0n || parts[0].startsWith("-") ? -n : n, d));
    } else if (source.includes("/")) {
      const parts = source.split("/");
      if (parts.length !== 2)
        fail("fraction requires one slash");
      result = new Rational2(this.parseInteger(parts[0]), this.parseInteger(parts[1]));
    } else {
      let sign = 1n;
      if (/^[+-]/.test(source)) {
        if (source[0] === "-")
          sign = -1n;
        source = source.slice(1);
      }
      const sections = source.split("#");
      if (sections.length > 2 || sections.length === 2 && !sections[1])
        fail("repeat requires one nonempty block");
      const point = sections[0].split(".");
      if (point.every((text) => !text))
        fail("requires at least one digit");
      if (point.length > 2)
        fail("multiple radix points");
      const whole = this.fromDigits(this.tokenize(point[0], { allowEmpty: point.length === 2 }));
      const prefix = this.tokenize(point[1] || "", { allowEmpty: true });
      const base = BigInt(this.radix), power = boundedInteger(base ** BigInt(prefix.length));
      result = rational(whole).add(new Rational2(this.fromDigits(prefix), power));
      if (sections.length === 2) {
        const repeated = this.tokenize(sections[1]);
        const denominator = boundedInteger(power * (base ** BigInt(repeated.length) - 1n));
        result = result.add(new Rational2(this.fromDigits(repeated), denominator));
      }
      if (sign < 0n)
        result = result.negate();
    }
    if (shifts.length === 2) {
      const exponent = this.parseInteger(shifts[1]);
      if (abs(exponent) > 4096n)
        fail("radix shift budget exceeded");
      const power = boundedInteger(BigInt(this.radix) ** abs(exponent));
      result = exponent < 0n ? result.divide(rational(power)) : result.multiply(rational(power));
    }
    return exact(result);
  }
  integer(value, maxDigits = NUMERAL_LIMITS2.digits) {
    boundedInteger(value);
    digitLimit(maxDigits);
    const negative = this.kind !== "balanced" && this.radix > 0 && value < 0n;
    let remaining = negative ? -value : value;
    const digits = [], carries = [];
    const modulus = BigInt(Math.abs(this.radix)), base = BigInt(this.radix);
    do {
      if (digits.length >= maxDigits)
        return { status: "budgetExhausted", digits: digits.reverse(), carries, remaining, negative, spelling: null };
      const residue = (remaining % modulus + modulus) % modulus;
      const digit = Number((residue - BigInt(this.offset) + modulus) % modulus) + this.offset;
      const next = (remaining - BigInt(digit)) / base;
      carries.push({ before: remaining, digit, radix: this.radix, after: next });
      digits.push(digit);
      remaining = next;
    } while (remaining !== 0n);
    digits.reverse();
    return { status: "complete", digits, carries, remaining, negative, spelling: `${negative ? "-" : ""}${this.digitText(digits)}` };
  }
  digitText(digits) {
    return digits.map((digit) => this.tokens[digit - this.offset]).join("");
  }
  format(value, { maxDigits = 256, mode = "expansion" } = {}) {
    const source = exact(value);
    digitLimit(maxDigits);
    if (!["expansion", "fraction"].includes(mode))
      fail("format mode must be expansion or fraction");
    if (mode === "fraction") {
      const numerator = this.integer(source.numerator, maxDigits), denominator = this.integer(source.denominator, maxDigits);
      return { schema: "ratmath.numeral-expansion@1", system: this.toJSON(), source, mode, status: numerator.spelling && denominator.spelling ? "complete" : "budgetExhausted", spelling: numerator.spelling && denominator.spelling ? `${numerator.spelling}/${denominator.spelling}` : null, numerator, denominator };
    }
    const negative = this.radix > 0 && this.offset === 0 && source.numerator < 0n;
    const working = negative ? source.negate() : source;
    const lower = this.offset < 0 ? new Rational2(-1, 2) : this.radix < 0 ? new Rational2(this.radix, 1 - this.radix) : rational(0n);
    const whole = floor(working.subtract(lower)), integer = this.integer(whole, maxDigits);
    let remainder = working.subtract(rational(whole)), repeatStart = null;
    const fractional = [], seen = new Map, steps = [];
    if (integer.status === "complete")
      while (remainder.numerator !== 0n) {
        const id = key(remainder);
        if (seen.has(id)) {
          repeatStart = seen.get(id);
          break;
        }
        if (integer.digits.length + fractional.length >= maxDigits)
          break;
        seen.set(id, fractional.length);
        const scaled = remainder.multiply(rational(BigInt(this.radix)));
        let digit = Number(floor(scaled.subtract(lower)));
        digit = Math.max(this.offset, Math.min(this.offset + this.tokens.length - 1, digit));
        const next = exact(scaled.subtract(rational(BigInt(digit))));
        steps.push({ before: remainder, scaled, digit, after: next });
        fractional.push(digit);
        remainder = next;
      }
    const complete = integer.status === "complete" && (remainder.numerator === 0n || repeatStart !== null);
    const prefix = repeatStart === null ? fractional : fractional.slice(0, repeatStart), repeat = repeatStart === null ? [] : fractional.slice(repeatStart);
    const partial = integer.spelling === null ? null : `${negative ? "-" : ""}${integer.spelling}${fractional.length || repeat.length ? "." + this.digitText(prefix) : ""}${repeat.length ? "#" + this.digitText(repeat) : ""}`;
    const spelling = complete ? partial : null;
    return { schema: "ratmath.numeral-expansion@1", system: this.toJSON(), source, mode, status: complete ? "complete" : "budgetExhausted", spelling, partial, negative, integer, prefix, repeat, steps, remaining: remainder, maxDigits, work: integer.digits.length + fractional.length };
  }
  locale(source, { point = ".", group = ",", groupSize = 3 } = {}, direction = "format") {
    if (typeof point !== "string" || typeof group !== "string" || !point.length || !group.length || point.length > 4 || group.length > 4 || point.startsWith(group) || group.startsWith(point))
      fail("locale separators must be distinct, bounded and nonempty");
    if (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > 8)
      fail("locale groupSize must be 1..8");
    for (const separator of [point, group]) {
      if (/[+\-*/^!()[\]:#~`?\\]/u.test(separator) || this.tokens.some((token) => token.includes(separator) || separator.includes(token)))
        fail("locale separator collides with numeral tokens or grammar");
    }
    if (typeof source !== "string" || source.length > NUMERAL_LIMITS2.sourceLength)
      fail("source length budget exceeded");
    if (!["format", "parse"].includes(direction))
      fail("locale direction must be format or parse");
    const encode = (canonical) => {
      if (/[\/~]|\.\.|_\^/.test(canonical))
        fail("locale adapters support positional expansions only");
      this.parse(canonical);
      const sign = /^[+-]/.test(canonical) ? canonical[0] : "";
      const body = sign ? canonical.slice(1) : canonical;
      const pieces = body.split(".");
      if (pieces.length === 1 && body.includes("#"))
        return encode(sign + body.replace("#", ".#"));
      const values = this.tokenize(pieces[0]);
      const groups = [];
      for (let stop = values.length;stop > 0; stop -= groupSize)
        groups.unshift(this.digitText(values.slice(Math.max(0, stop - groupSize), stop)));
      return sign + groups.join(group) + (pieces.length === 2 ? point + pieces[1] : "");
    };
    if (direction === "format")
      return encode(source);
    let canonical = "";
    for (let offset = 0;offset < source.length; ) {
      if (source.startsWith(point, offset)) {
        canonical += ".";
        offset += point.length;
      } else if (source.startsWith(group, offset))
        offset += group.length;
      else {
        const token = this.tokens.find((token) => source.startsWith(token, offset));
        canonical += token ?? source[offset];
        offset += token?.length ?? 1;
      }
    }
    if (encode(canonical) !== source)
      fail("noncanonical locale grouping");
    return this.parse(canonical);
  }
  normalize(source, options) {
    return this.format(this.parse(source), options);
  }
  places(source) {
    source = source.trim();
    const value = this.parse(source);
    if (/[#/~]|\.\.|_\^/.test(source))
      return { value, places: [], diagnostic: "Compound numeral: inspect its exact value and normalized expansion." };
    let sign = 1n;
    if (/^[+-]/.test(source)) {
      if (source[0] === "-")
        sign = -1n;
      source = source.slice(1);
    }
    const [a, b = ""] = source.split("."), whole = this.tokenize(a, { allowEmpty: true }), fraction = this.tokenize(b, { allowEmpty: true });
    const digits = [...whole, ...fraction];
    return { value, places: digits.map((digit, index) => {
      const exponent = whole.length - index - 1, power = BigInt(this.radix) ** BigInt(Math.abs(exponent));
      const weight = exponent < 0 ? new Rational2(1n, power) : rational(power);
      return { token: this.tokens[digit - this.offset], digit, exponent, weight, contribution: weight.multiply(rational(sign * BigInt(digit))) };
    }) };
  }
}

// ../../core/src/number-parser.js
function parseDecimalValue(input) {
  const [numerator, denominator] = parseDecimalParts(input);
  return new Rational2(numerator, denominator);
}
function parseRationalLiteral(input) {
  const [numerator, denominator] = parseRationalParts(input);
  return new Rational2(numerator, denominator);
}
function decimalShape(input) {
  const match = input.match(new RegExp(`^([+-]?)(?:(${DIGITS})(?:\\.(${DIGITS})?)?|\\.(${DIGITS}))$`));
  if (!match) {
    throw new Error("Decimal interval notation requires an integer or finite decimal base");
  }
  const sign = match[1] === "-" ? "-" : "";
  const integer = match[2] ? cleanDigits(match[2]) : "0";
  const fractional = match[3] ? cleanDigits(match[3]) : match[4] ? cleanDigits(match[4]) : "";
  const hasPoint = input.includes(".");
  return {
    sign,
    integer,
    fractional,
    hasPoint,
    normalized: `${sign}${integer}${hasPoint ? `.${fractional}` : ""}`
  };
}
function parseOffset(value) {
  const normalized = value.startsWith("#") ? `0.${value}` : value;
  return parseRationalLiteral(normalized);
}
function scaledOffset(value, decimalPlaces, hasPoint) {
  const offset = parseOffset(value);
  if (!hasPoint)
    return offset;
  return offset.divide(new Rational2(10n ** BigInt(decimalPlaces)));
}
function parseUncertainty(input) {
  const match = input.match(/^(.+)\[([^\[\]]+)\]$/);
  if (!match) {
    throw new Error(`Invalid decimal interval notation: ${input}`);
  }
  const shape = decimalShape(match[1]);
  const body = match[2].trim();
  const base = parseDecimalValue(shape.normalized);
  if (body.includes(",")) {
    throw new Error("Decimal interval notation requires ':' between bracketed values");
  }
  if (body.startsWith("+-") || body.startsWith("-+")) {
    const offsetText = body.slice(2).trim();
    if (offsetText.length === 0) {
      throw new Error("Symmetric notation must have a valid number after '+-' or '-+'");
    }
    const offset = scaledOffset(offsetText, shape.fractional.length, shape.hasPoint);
    return new RationalInterval2(base.subtract(offset), base.add(offset));
  }
  const parts = body.split(/\s*:\s*/);
  if (parts.length > 2 || parts.length === 0 || parts.some((part) => part.length === 0)) {
    throw new Error("Decimal interval brackets require one or two colon-separated values");
  }
  const hasSignedPart = parts.some((part) => part.startsWith("+") || part.startsWith("-"));
  if (hasSignedPart) {
    let positive = null;
    let negative = null;
    for (const part of parts) {
      if (part.startsWith("+") && positive === null) {
        positive = part.slice(1);
      } else if (part.startsWith("-") && negative === null) {
        negative = part.slice(1);
      } else {
        throw new Error("Relative interval notation allows one '+' and one '-' offset");
      }
    }
    const positiveOffset = positive === null ? Rational2.zero : scaledOffset(positive, shape.fractional.length, shape.hasPoint);
    const negativeOffset = negative === null ? Rational2.zero : scaledOffset(negative, shape.fractional.length, shape.hasPoint);
    return new RationalInterval2(base.subtract(negativeOffset), base.add(positiveOffset));
  }
  if (parts.length !== 2) {
    throw new Error("Compact interval notation requires exactly two endpoints");
  }
  const endpoint = (suffix) => {
    if (shape.hasPoint && shape.fractional.length === 0) {
      if (suffix.startsWith("#")) {
        return parseDecimalValue(`${shape.sign}${shape.integer}.${suffix}`);
      }
      const cleanSuffix = cleanDigits(suffix);
      return parseDecimalValue(`${shape.sign}${shape.integer}.${cleanSuffix}`);
    }
    const cleanSuffix = cleanDigits(suffix);
    const point = shape.hasPoint ? "." : "";
    return parseDecimalValue(`${shape.sign}${shape.integer}${point}${shape.fractional}${cleanSuffix}`);
  };
  return new RationalInterval2(endpoint(parts[0]), endpoint(parts[1]));
}
function parseApproximation(input) {
  let value = inputString(input, "certified approximation");
  const derived = value.match(/^(.+?)\?\[=([^:]+):([^:]+)\]$/);
  if (derived) {
    const candidate = parseRationalLiteral(derived[1]);
    let enclosure = new RationalInterval2(parseRationalLiteral(derived[2]), parseRationalLiteral(derived[3]));
    if (!enclosure.containsValue(candidate) && candidate.lessThan(Rational2.zero) && enclosure.low.greaterThanOrEqual(Rational2.zero)) {
      enclosure = enclosure.negate();
    }
    return new CertifiedApproximation2(candidate, enclosure, {
      representation: {
        kind: "derived",
        reason: "serialized",
        original: value
      }
    });
  }
  const explicitCf = value.startsWith("~");
  if (!explicitCf && /^[-+]\d(?:_?\d)*\.~/.test(value)) {
    const positive = parseApproximation(value.slice(1));
    return value[0] === "-" ? positive.negate() : positive;
  }
  const cfValue = explicitCf ? value.slice(1) : value;
  const cf = cfValue.match(new RegExp(`^([+-]?${DIGITS})\\.~((?:${DIGITS}(?:~${DIGITS})*)?)\\?(${DIGITS}(?:~${DIGITS})*)?$`));
  if (cf) {
    const certified = [
      BigInt(cleanDigits(cf[1], { signed: true })),
      ...cf[2] ? cf[2].split("~").map((term) => BigInt(cleanDigits(term))) : []
    ];
    const provisional = cf[3] ? cf[3].split("~").map((term) => BigInt(cleanDigits(term))) : [];
    return certifiedContinuedFractionPrefix2({
      coefficients: certified,
      provisionalCoefficients: provisional,
      original: value
    });
  }
  const match = value.match(/^(.+?)\?((?:\d(?:_?\d)*)?)(\[[^\[\]]+\])?$/);
  if (!match)
    throw new Error(`Invalid certified approximation notation: ${input}`);
  const shape = decimalShape(match[1]);
  const provisional = match[2] ? cleanDigits(match[2]) : "";
  const candidateText = shape.hasPoint ? `${shape.normalized}${provisional}` : `${shape.normalized}${provisional ? `.${provisional}` : ""}`;
  const explicitEnclosure = match[3] ? parseUncertainty(`${candidateText}${match[3]}`) : null;
  return certifiedRadixPrefix2({
    integerDigits: shape.integer,
    fractionalDigits: shape.fractional,
    provisionalDigits: provisional,
    negative: shape.sign === "-",
    enclosure: explicitEnclosure,
    original: value
  });
}
function parseNumber2(input) {
  const value = inputString(input);
  if (value.includes("?")) {
    return parseApproximation(value);
  }
  if (value.includes("[") || value.includes("]")) {
    return parseUncertainty(value);
  }
  const intervalParts = value.split(":");
  if (intervalParts.length === 2) {
    return new RationalInterval2(parseRationalLiteral(intervalParts[0]), parseRationalLiteral(intervalParts[1]));
  }
  if (intervalParts.length > 2) {
    throw new Error("An interval must contain exactly two endpoints");
  }
  if (new RegExp(`^[+-]?${DIGITS}$`).test(value)) {
    return new Integer2(BigInt(cleanDigits(value, { signed: true })));
  }
  return parseRationalLiteral(value);
}
function parseRational2(input) {
  const value = parseNumber2(input);
  if (value instanceof CertifiedApproximation2) {
    return value.toRational();
  }
  if (value instanceof RationalInterval2) {
    throw new Error("Expected a scalar rational number, received an interval");
  }
  return value instanceof Integer2 ? value.toRational() : value;
}
function parseDecimal2(input) {
  const value = inputString(input, "decimal");
  if (value.includes("..") || value.includes("/") || value.includes(".~")) {
    throw new Error("Expected decimal notation");
  }
  return parseDecimalValue(value);
}
function parseRepeatingDecimal2(input) {
  return parseDecimal2(input);
}
function parseMixedNumber2(input) {
  const value = inputString(input, "mixed number");
  if (!value.includes("..")) {
    throw new Error("Expected mixed-fraction notation 'whole..numerator/denominator'");
  }
  return parseRationalLiteral(value);
}
function parseContinuedFraction2(input) {
  if (Array.isArray(input)) {
    return Rational2.fromContinuedFraction(input);
  }
  const value = inputString(input, "continued fraction");
  if (!value.includes(".~")) {
    throw new Error("Expected continued-fraction notation 'a0.~a1~a2'");
  }
  return value.includes("?") ? parseApproximation(value) : parseRationalLiteral(value);
}
function parseInterval2(input) {
  const value = parseNumber2(input);
  if (value instanceof RationalInterval2)
    return value;
  if (value instanceof CertifiedApproximation2)
    return value.enclosure;
  return RationalInterval2.point(value instanceof Integer2 ? value.toRational() : value);
}

// ../../core/src/multi-region.js
var ZERO2 = new Rational2(0);
var ONE2 = new Rational2(1);
var MAX_CELLS = 1e5;
var PRUNE_LIMIT = 60;
var q = (n) => new Rational2(BigInt(n));
var isZero = (x) => x.numerator === 0n;
var sign = (x) => x.numerator > 0n ? 1 : x.numerator < 0n ? -1 : 0;
var ceilQ = (v) => -floorQ(v.negate());
function point(value, what) {
  let v = value;
  if (!(v instanceof Rational2))
    v = coreValue(v);
  const r = exactRational(v);
  if (!r)
    fail2(`${what} must be an exact rational`, TypeError);
  return r;
}
function linearForm(ast, names, params) {
  const at = (assign) => {
    const env = { ...params };
    names.forEach((name, i) => env[name] = assign[i] ?? ZERO2);
    try {
      return evaluate(ast, env);
    } catch (error) {
      if (error instanceof RangeError)
        fail2(`a bound is not affine (degree one) in ${names.filter((n) => freeNames(ast).has(n)).join(", ")}; curved regions belong to @ratmath/analytic`, TypeError);
      throw error;
    }
  };
  const used = freeNames(ast);
  const unit = (i, k = ONE2) => names.map((_, j) => j === i ? k : ZERO2);
  const c = at([]);
  const a = names.map((name, i) => used.has(name) ? at(unit(i)).subtract(c) : ZERO2);
  const value = (z) => z.reduce((s, zi, i) => s.add(a[i].multiply(zi)), c);
  const check = (z) => {
    if (at(z).compareTo(value(z)) !== 0) {
      fail2(`a bound is not affine (degree one) in ${names.filter((n) => used.has(n)).join(", ")}; curved regions belong to @ratmath/analytic`, TypeError);
    }
  };
  const active = names.map((_, i) => i).filter((i) => used.has(names[i]));
  for (const i of active) {
    check(unit(i, q(2)));
    check(unit(i, q(-3)));
    for (const j of active)
      if (j > i)
        check(names.map((_, k) => k === i ? q(2) : k === j ? q(-5) : ZERO2));
  }
  return { a, c };
}
var constraint = (a, c, strict) => ({ a, c, strict });
function normalize2(k) {
  const lead = k.a.find((x) => !isZero(x));
  if (!lead)
    return k;
  const s = lead.numerator < 0n ? lead.negate() : lead;
  return constraint(k.a.map((x) => x.divide(s)), k.c.divide(s), k.strict);
}
var sameShape = (k, l) => k.c.compareTo(l.c) === 0 && k.a.every((x, i) => x.compareTo(l.a[i]) === 0);
function tidy2(list) {
  const out = [];
  for (const raw of list) {
    const k = normalize2(raw);
    if (k.a.every(isZero)) {
      const s = sign(k.c);
      if (s < 0 || s === 0 && k.strict)
        return null;
      continue;
    }
    const twin = out.findIndex((l) => sameShape(k, l));
    if (twin < 0)
      out.push(k);
    else if (k.strict)
      out[twin] = k;
  }
  return out;
}
function eliminate(list, i) {
  const keep = [];
  const lower = [];
  const upper = [];
  for (const k of list) {
    const s = sign(k.a[i]);
    if (s === 0)
      keep.push(k);
    else
      (s > 0 ? lower : upper).push(k);
  }
  for (const p of lower) {
    for (const m of upper) {
      const sp = m.a[i].negate();
      const sm = p.a[i];
      keep.push(constraint(p.a.map((x, j) => j === i ? ZERO2 : x.multiply(sp).add(m.a[j].multiply(sm))), p.c.multiply(sp).add(m.c.multiply(sm)), p.strict || m.strict));
    }
  }
  return tidy2(keep);
}
function feasible(list, width) {
  let current = tidy2(list);
  for (let i = 0;i < width && current; i++)
    current = eliminate(current, i);
  return current !== null;
}
function prune(list, width) {
  let current = tidy2(list);
  if (!current || current.length > PRUNE_LIMIT)
    return current;
  for (let i = current.length - 1;i >= 0; i--) {
    const k = current[i];
    const others = current.filter((_, j) => j !== i);
    const negation = constraint(k.a.map((x) => x.negate()), k.c.negate(), !k.strict);
    if (!feasible([...others, negation], width))
      current = others;
  }
  return current;
}
var substitute = (list, i, v) => list.map((k) => constraint(k.a.map((x, j) => j === i ? ZERO2 : x), k.c.add(k.a[i].multiply(v)), k.strict));
function range(list, i, width) {
  let current = tidy2(list);
  for (let j = 0;j < width && current; j++)
    if (j !== i)
      current = eliminate(current, j);
  if (!current)
    return null;
  let lo = null;
  let hi = null;
  for (const k of current) {
    const v = k.c.negate().divide(k.a[i]);
    if (sign(k.a[i]) > 0) {
      const order = lo ? v.compareTo(lo.v) : 1;
      if (order > 0 || order === 0 && k.strict)
        lo = { v, strict: k.strict };
    } else {
      const order = hi ? v.compareTo(hi.v) : -1;
      if (order < 0 || order === 0 && k.strict)
        hi = { v, strict: k.strict };
    }
  }
  return { lo: lo?.v ?? null, hi: hi?.v ?? null, loStrict: lo?.strict ?? false, hiStrict: hi?.strict ?? false };
}
function solve(M, b) {
  const n = b.length;
  const A = M.map((row, i) => [...row, b[i]]);
  for (let col = 0;col < n; col++) {
    const pivot = A.findIndex((row, r) => r >= col && !isZero(row[col]));
    if (pivot < 0)
      return null;
    [A[col], A[pivot]] = [A[pivot], A[col]];
    for (let r = 0;r < n; r++) {
      if (r === col || isZero(A[r][col]))
        continue;
      const f = A[r][col].divide(A[col][col]);
      A[r] = A[r].map((x, j) => x.subtract(f.multiply(A[col][j])));
    }
  }
  return A.map((row, i) => row[n].divide(row[i]));
}
function* choose(n, k, start = 0, prefix = []) {
  if (prefix.length === k) {
    yield prefix;
    return;
  }
  for (let i = start;i < n; i++)
    yield* choose(n, k, i + 1, [...prefix, i]);
}
var holds = (k, z, closed) => {
  const s = sign(k.a.reduce((acc, x, i) => acc.add(x.multiply(z[i])), k.c));
  return s > 0 || s === 0 && (closed || !k.strict);
};
function vertices(list, d) {
  const out = [];
  for (const pick of choose(list.length, d)) {
    const z = solve(pick.map((i) => list[i].a.slice(0, d)), pick.map((i) => list[i].c.negate()));
    if (!z || !list.every((k) => holds(k, z, true)))
      continue;
    if (out.some((v) => v.point.every((x, i) => x.compareTo(z[i]) === 0)))
      continue;
    out.push({ point: z, included: list.every((k) => holds(k, z, false)) });
  }
  return out;
}
function orderPolygon(corners) {
  if (corners.length < 3)
    return corners;
  const n = q(corners.length);
  const cx = corners.reduce((s, v) => s.add(v.point[0]), ZERO2).divide(n);
  const cy = corners.reduce((s, v) => s.add(v.point[1]), ZERO2).divide(n);
  const half = ([dx, dy]) => sign(dy) > 0 || sign(dy) === 0 && sign(dx) > 0 ? 0 : 1;
  const rel = (v) => [v.point[0].subtract(cx), v.point[1].subtract(cy)];
  return [...corners].sort((u, v) => {
    const a = rel(u);
    const b = rel(v);
    const h = half(a) - half(b);
    if (h)
      return h;
    return -sign(a[0].multiply(b[1]).subtract(a[1].multiply(b[0])));
  });
}
function shoelace(points) {
  let twice = ZERO2;
  points.forEach((p, i) => {
    const r = points[(i + 1) % points.length];
    twice = twice.add(p[0].multiply(r[1]).subtract(r[0].multiply(p[1])));
  });
  const area = twice.divide(q(2));
  return sign(area) < 0 ? area.negate() : area;
}
function cylinder(list, d, variables) {
  const levels = [];
  let current = list;
  for (let k = d - 1;k >= 0; k--) {
    const here = prune(current, k + 1) ?? [];
    const lower = [];
    const upper = [];
    for (const c of here) {
      if (isZero(c.a[k]))
        continue;
      const scale = c.a[k].negate();
      const bound = Object.freeze({
        coefficients: Object.freeze(c.a.slice(0, k).map((x) => x.divide(scale))),
        constant: c.c.divide(scale),
        strict: c.strict
      });
      (sign(c.a[k]) > 0 ? lower : upper).push(bound);
    }
    levels[k] = Object.freeze({ variable: variables[k], lower: Object.freeze(lower), upper: Object.freeze(upper) });
    current = eliminate(here, k) ?? [];
  }
  return Object.freeze(levels);
}

class MultiRegion2 {
  static parse(text, options = {}) {
    return new MultiRegion2([String(text)], [], options);
  }
  constructor(strings, values = [], { variables, params = {} } = {}) {
    const conjunctions = parseRegionTokens(tokenize(strings, values));
    const middles = [...new Set(conjunctions.flat().map((c) => c.variable))];
    this.variables = Object.freeze(variables ? [...variables].map(String) : middles);
    if (new Set(this.variables).size !== this.variables.length)
      fail2("variables must be distinct");
    for (const m of middles) {
      if (!this.variables.includes(m))
        fail2(`the middle of a chain should be one of ${this.variables.join(", ")}, found ${m}`);
    }
    const exactInput = (v) => typeof v === "bigint" || typeof v === "string" || typeof v === "number" && Number.isSafeInteger(v);
    this.params = Object.freeze(Object.fromEntries(Object.entries(params).map(([k, v]) => [k, exactInput(v) ? coreValue(v) : v])));
    for (const v of this.variables)
      if (v in this.params)
        fail2(`${v} is both a variable and a parameter`);
    const integers = [];
    for (const c of conjunctions.flat()) {
      for (const t of [c.lo, c.hi]) {
        for (const n of freeNames(t)) {
          if (!this.variables.includes(n) && !(n in this.params) && !integers.includes(n))
            integers.push(n);
        }
      }
    }
    this.integers = Object.freeze(integers);
    const names = [...this.variables, ...integers];
    const d = this.variables.length;
    this.alternatives = Object.freeze(conjunctions.map((chains, index) => {
      const pinned = [];
      const order = [];
      const pending = chains.map((c, i) => ({ c, i }));
      while (pending.length) {
        const at = pending.findIndex(({ c }) => {
          const fresh = [...freeNames(c.lo), ...freeNames(c.hi)].filter((n) => integers.includes(n) && !pinned.includes(n));
          return new Set(fresh).size <= 1;
        });
        if (at < 0)
          fail2(`each chain may bring in at most one integer that no other chain pins (alternative ${index + 1})`);
        const [{ c, i }] = pending.splice(at, 1);
        const fresh = [...new Set([...freeNames(c.lo), ...freeNames(c.hi)].filter((n) => integers.includes(n) && !pinned.includes(n)))];
        pinned.push(...fresh);
        order.push({ chain: i, integer: fresh[0] ?? null });
      }
      const constraints = [];
      const vIndex = (name) => names.indexOf(name);
      for (const c of chains) {
        const v = vIndex(c.variable);
        if (c.lo) {
          const { a, c: c0 } = linearForm(c.lo, names, this.params);
          if (!isZero(a[v]))
            fail2(`a bound of ${c.variable} cannot use ${c.variable} itself`);
          constraints.push(constraint(a.map((x, j) => j === v ? ONE2 : x.negate()), c0.negate(), c.loStrict));
        }
        if (c.hi) {
          const { a, c: c0 } = linearForm(c.hi, names, this.params);
          if (!isZero(a[v]))
            fail2(`a bound of ${c.variable} cannot use ${c.variable} itself`);
          constraints.push(constraint(a.map((x, j) => j === v ? x.subtract(ONE2) : x), c0, c.hiStrict));
        }
      }
      return Object.freeze({
        chains: Object.freeze(chains),
        order: Object.freeze(order),
        integers: Object.freeze(pinned),
        constraints: Object.freeze(constraints)
      });
    }));
    this.dimension = d;
    let text = strings[0];
    values.forEach((v, i) => text += String(v) + strings[i + 1]);
    this.text = text.trim();
    Object.freeze(this);
  }
  #point(p) {
    if (Array.isArray(p)) {
      if (p.length !== this.dimension)
        fail2(`a point needs ${this.dimension} coordinates (${this.variables.join(", ")})`, TypeError);
      return p.map((v, i) => point(v, this.variables[i]));
    }
    if (p && typeof p === "object")
      return this.variables.map((v) => point(p[v], v));
    fail2("a point is an array or an object of exact rationals", TypeError);
  }
  match(p) {
    const z = this.#point(p);
    const env = { ...this.params };
    this.variables.forEach((v, i) => env[v] = z[i]);
    for (const alt of this.alternatives) {
      const found = {};
      const scope = { ...env };
      let ok = true;
      for (const { chain: index, integer } of alt.order) {
        const c = alt.chains[index];
        const piece = {
          L: c.lo && affine(c.lo, scope, integer),
          U: c.hi && affine(c.hi, scope, integer),
          loStrict: c.lo ? c.loStrict : false,
          hiStrict: c.hi ? c.hiStrict : false
        };
        const m = matchChain(piece, scope[c.variable]);
        if (!m) {
          ok = false;
          break;
        }
        if (integer) {
          found[integer] = m.n;
          scope[integer] = q(m.n);
        }
      }
      if (ok)
        return found;
    }
    return null;
  }
  contains(p) {
    return this.match(p) !== null;
  }
  test(p) {
    return this.contains(p);
  }
  #box(box) {
    if (box === undefined)
      return this.variables.map(() => null);
    const side = (v, name) => {
      if (v === null || v === undefined)
        return null;
      if (v instanceof RationalInterval2)
        return [v.low, v.high];
      if (Array.isArray(v) && v.length === 2) {
        const [a, b] = v.map((x) => point(x, `the ${name} side of the box`));
        if (a.compareTo(b) > 0)
          fail2(`the ${name} side of the box has its ends reversed`, RangeError);
        return [a, b];
      }
      return fail2(`the ${name} side of the box should be [a, b]`, TypeError);
    };
    if (Array.isArray(box))
      return this.variables.map((v, i) => side(box[i], v));
    return this.variables.map((v) => side(box[v], v));
  }
  cells(box) {
    const sides = this.#box(box);
    const d = this.dimension;
    const out = [];
    this.alternatives.forEach((alt, index) => {
      const width = d + this.integers.length;
      const boxConstraints = [];
      sides.forEach((s, i) => {
        if (!s)
          return;
        const unit = (k) => Array.from({ length: width }, (_, j) => j === i ? k : ZERO2);
        boxConstraints.push(constraint(unit(ONE2), s[0].negate(), false), constraint(unit(ONE2.negate()), s[1], false));
      });
      let start = [...alt.constraints, ...boxConstraints];
      this.integers.forEach((n, j) => {
        if (!alt.integers.includes(n))
          start = substitute(start, d + j, ZERO2);
      });
      const walk = (list, depth, values) => {
        if (depth === alt.integers.length) {
          const cell = this.#cell(list, index, values);
          if (cell) {
            out.push(cell);
            if (out.length > MAX_CELLS)
              fail2(`more than ${MAX_CELLS} cells in the box`, RangeError);
          }
          return;
        }
        const name = alt.integers[depth];
        const i = d + this.integers.indexOf(name);
        const r = range(list, i, width);
        if (!r)
          return;
        if (r.lo === null || r.hi === null) {
          fail2(`${name} takes infinitely many values here; give a bounded box or bound ${name} on both sides`, RangeError);
        }
        const first = r.loStrict && r.lo.denominator === 1n ? r.lo.numerator + 1n : ceilQ(r.lo);
        const last = r.hiStrict && r.hi.denominator === 1n ? r.hi.numerator - 1n : floorQ(r.hi);
        if (last - first + 1n > BigInt(MAX_CELLS))
          fail2(`${name} takes more than ${MAX_CELLS} values in the box`, RangeError);
        for (let n = first;n <= last; n++)
          walk(substitute(list, i, q(n)), depth + 1, { ...values, [name]: safeN(n) });
      };
      walk(start, 0, {});
    });
    return out;
  }
  #cell(list, alternative, integers) {
    const d = this.dimension;
    const own = list.map((k) => constraint(k.a.slice(0, d), k.c, k.strict));
    if (!feasible(own, d))
      return null;
    const constraints = prune(own, d);
    if (!constraints)
      return null;
    for (let i = 0;i < d; i++) {
      const r = range(constraints, i, d);
      if (!r || r.lo === null || r.hi === null) {
        fail2(`the region is unbounded in ${this.variables[i]}; pass a box such as { ${this.variables[i]}: [-10, 10] }`, RangeError);
      }
    }
    let corners = vertices(constraints, d);
    if (d === 2)
      corners = orderPolygon(corners);
    const box = this.variables.map((_, i) => {
      const xs = corners.map((v) => v.point[i]);
      const lo = xs.reduce((m, x) => x.compareTo(m) < 0 ? x : m);
      const hi = xs.reduce((m, x) => x.compareTo(m) > 0 ? x : m);
      return Object.freeze([lo, hi]);
    });
    const measure = d === 1 ? box[0][1].subtract(box[0][0]) : d === 2 ? corners.length < 3 ? ZERO2 : shoelace(corners.map((v) => v.point)) : null;
    return Object.freeze({
      alternative,
      integers: Object.freeze(integers),
      constraints: Object.freeze(constraints.map((k) => Object.freeze({ coefficients: Object.freeze(k.a), constant: k.c, strict: k.strict }))),
      bounds: cylinder(constraints, d, this.variables),
      vertices: Object.freeze(corners.map((v) => Object.freeze({ point: Object.freeze(v.point), included: v.included }))),
      box: Object.freeze(box),
      measure
    });
  }
  section(fixed, window) {
    const free = this.variables.filter((v) => !(v in fixed));
    if (free.length !== 1)
      fail2(`section fixes all variables but one (${this.variables.join(", ")})`, TypeError);
    const [f] = free;
    const sides = {};
    for (const v of this.variables) {
      if (v === f)
        sides[v] = window;
      else {
        const x = point(fixed[v], v);
        sides[v] = [x, x];
      }
    }
    if (!window)
      fail2(`section needs a window [a, b] for ${f}`, TypeError);
    const i = this.variables.indexOf(f);
    const pieces = this.cells(sides).map((cell) => {
      const r = range(cell.constraints.map((k) => constraint(k.coefficients, k.constant, k.strict)), i, this.dimension);
      return { low: r.lo, high: r.hi, lowClosed: !r.loStrict, highClosed: !r.hiStrict };
    });
    const [a, b] = this.#box({ [f]: window })[i];
    return new RationalIntervalSet2(pieces).intersection(new RationalIntervalSet2([new RationalInterval2(a, b)]));
  }
  breakpoints(variable, box) {
    const i = this.variables.indexOf(String(variable));
    if (i < 0)
      fail2(`${variable} is not one of ${this.variables.join(", ")}`, TypeError);
    const points = this.cells(box).flatMap((cell) => cell.vertices.map((v) => v.point[i]));
    points.sort((p, r) => p.compareTo(r));
    return points.filter((p, k) => k === 0 || p.compareTo(points[k - 1]) !== 0);
  }
  toString() {
    return this.text;
  }
}

// ../../core/src/region.js
var MAX_PIECES = 1e5;
var ZERO3 = new Rational2(0);
var NAME = /^[A-Za-z][A-Za-z0-9]*/;
var REGION_OPERATORS = ["||", "&&", "**", ":!", ":", "+", "-", "*", "/", "^", "(", ")"];
var fail2 = (message, Kind = SyntaxError) => {
  throw new Kind(`Region: ${message}`);
};
function exactRational(value) {
  if (value instanceof Rational2)
    return value;
  if (value instanceof Integer2)
    return value.toRational();
  return null;
}
function asPoint(value) {
  let v = value;
  if (!(v instanceof Rational2 || v instanceof Integer2))
    v = coreValue(v);
  const q = exactRational(v);
  if (!q)
    fail2("a point must be an exact rational", TypeError);
  return q;
}
function tokenize(strings, values) {
  const tokens = [];
  strings.forEach((text, part) => {
    let index = 0;
    while (index < text.length) {
      const rest = text.slice(index);
      const space = rest.match(/^\s+/);
      if (space) {
        index += space[0].length;
        continue;
      }
      if (rest.startsWith("_:")) {
        tokens.push({ kind: "unbounded" }, { kind: "link", strict: false });
        index += 2;
        continue;
      }
      if (rest.startsWith(":_")) {
        tokens.push({ kind: "link", strict: false }, { kind: "unbounded" });
        index += 2;
        continue;
      }
      const name = rest.match(NAME);
      if (name) {
        tokens.push({ kind: "name", name: name[0] });
        index += name[0].length;
        continue;
      }
      const literal = readLiteral(rest, null);
      if (literal) {
        tokens.push({ kind: "value", value: literal.value });
        index += literal.text.length;
        continue;
      }
      const op = REGION_OPERATORS.find((candidate) => rest.startsWith(candidate));
      if (op === ":" || op === ":!") {
        tokens.push({ kind: "link", strict: op === ":!" });
        index += op.length;
        continue;
      }
      if (op) {
        tokens.push({ kind: "op", value: op });
        index += op.length;
        continue;
      }
      fail2(`unexpected '${rest[0]}'`);
    }
    if (part < values.length)
      tokens.push({ kind: "value", value: coreValue(values[part]) });
  });
  return tokens;
}
function parseRegionTokens(tokens) {
  let position = 0;
  const peek = () => tokens[position];
  const isOp = (value) => peek()?.kind === "op" && peek().value === value;
  const take = (value) => isOp(value) ? tokens[position++] : null;
  function atom() {
    const token = tokens[position++];
    if (!token)
      fail2("expression ended early");
    if (token.kind === "value") {
      const q = exactRational(token.value);
      if (!q)
        fail2("bounds must be exact rationals (an interval or approximation cannot be a bound)", TypeError);
      return { type: "num", value: q };
    }
    if (token.kind === "name")
      return { type: "var", name: token.name };
    if (token.kind === "op" && token.value === "(") {
      const inner = sum();
      if (!take(")"))
        fail2("missing ')'");
      return inner;
    }
    if (token.kind === "unbounded")
      fail2("_ stands only at either end of a chain, as in _:x:8");
    return fail2(`unexpected '${token.value ?? ":"}'`);
  }
  function power() {
    const base = atom();
    if (take("^") || take("**"))
      return { type: "op", op: "^", args: [base, unary()] };
    return base;
  }
  function juxtaposed() {
    let value = power();
    while (peek()?.kind === "name" || isOp("("))
      value = { type: "op", op: "*", args: [value, power()] };
    return value;
  }
  function unary() {
    if (take("-"))
      return { type: "op", op: "neg", args: [unary()] };
    if (take("+"))
      return unary();
    return juxtaposed();
  }
  function product() {
    let value = unary();
    for (let t;t = take("*") || take("/"); )
      value = { type: "op", op: t.value, args: [value, unary()] };
    return value;
  }
  function sum() {
    let value = product();
    for (let t;t = take("+") || take("-"); )
      value = { type: "op", op: t.value, args: [value, product()] };
    return value;
  }
  function end() {
    if (peek()?.kind === "unbounded") {
      position++;
      return null;
    }
    return sum();
  }
  function link() {
    const token = tokens[position++];
    if (token?.kind !== "link")
      fail2("each alternative should look like a:x:b (use _ for an unbounded side)");
    return token.strict;
  }
  function chain() {
    const lo = end();
    const loStrict = link();
    const middle = tokens[position++];
    if (middle?.kind !== "name")
      fail2("the middle of a chain should be the variable, as in 2:x:8");
    const hiStrict = link();
    const hi = end();
    if (peek()?.kind === "link")
      fail2("a region chain has exactly three parts, lo:x:hi");
    return { lo, hi, loStrict, hiStrict, variable: middle.name };
  }
  function conjunction() {
    const chains = [chain()];
    while (take("&&"))
      chains.push(chain());
    return chains;
  }
  const alternatives = [conjunction()];
  while (take("||"))
    alternatives.push(conjunction());
  if (position < tokens.length)
    fail2(`unexpected '${peek().value ?? peek().name ?? ":"}'`);
  return alternatives;
}
function freeNames(ast, out = new Set) {
  if (!ast)
    return out;
  if (ast.type === "var")
    out.add(ast.name);
  if (ast.type === "op")
    for (const a of ast.args)
      freeNames(a, out);
  return out;
}
function evaluate(ast, env) {
  switch (ast.type) {
    case "num":
      return ast.value;
    case "var": {
      const q = exactRational(env[ast.name]);
      if (!q)
        fail2(`bound uses ${ast.name}, which has no exact rational value`, TypeError);
      return q;
    }
    default: {
      const [a, b] = ast.args.map((x) => evaluate(x, env));
      switch (ast.op) {
        case "+":
          return a.add(b);
        case "-":
          return a.subtract(b);
        case "*":
          return a.multiply(b);
        case "/":
          if (b.numerator === 0n)
            fail2("a bound divides by 0", RangeError);
          return a.divide(b);
        case "neg":
          return a.negate();
        default:
          if (b.denominator !== 1n)
            fail2("bounds take integer powers only", TypeError);
          return a.pow(b.numerator);
      }
    }
  }
}
function affine(ast, params, integer) {
  if (!integer || !freeNames(ast).has(integer))
    return { c0: evaluate(ast, params), c1: ZERO3 };
  const at = (k) => evaluate(ast, { ...params, [integer]: new Rational2(BigInt(k)) });
  const c0 = at(0);
  const c1 = at(1).subtract(c0);
  for (const k of [2, -1, 3, -2]) {
    if (at(k).compareTo(c0.add(c1.multiply(new Rational2(BigInt(k))))) !== 0) {
      fail2(`a bound is not affine in ${integer}`, TypeError);
    }
  }
  return Object.freeze({ c0, c1 });
}
var isZero2 = (q) => q.numerator === 0n;
var sign2 = (q) => q.numerator > 0n ? 1 : q.numerator < 0n ? -1 : 0;
function floorQ(v) {
  const a = v.numerator;
  const b = v.denominator;
  const f = a / b;
  return a < 0n && f * b !== a ? f - 1n : f;
}
function matchChain(c, x) {
  const fixedOk = (A, strict, lower) => {
    const order = A.c0.compareTo(x) * (lower ? 1 : -1);
    return strict ? order < 0 : order <= 0;
  };
  if (c.L && isZero2(c.L.c1) && !fixedOk(c.L, c.loStrict, true))
    return null;
  if (c.U && isZero2(c.U.c1) && !fixedOk(c.U, c.hiStrict, false))
    return null;
  const varying = c.L && !isZero2(c.L.c1) || c.U && !isZero2(c.U.c1);
  if (!varying)
    return { n: null };
  let nlo = null;
  let nhi = null;
  const tighten = (v, strict, upper) => {
    if (upper) {
      const order = nhi ? v.compareTo(nhi.v) : -1;
      if (order < 0 || order === 0 && strict)
        nhi = { v, strict };
    } else {
      const order = nlo ? v.compareTo(nlo.v) : 1;
      if (order > 0 || order === 0 && strict)
        nlo = { v, strict };
    }
  };
  if (c.L && !isZero2(c.L.c1))
    tighten(x.subtract(c.L.c0).divide(c.L.c1), c.loStrict, sign2(c.L.c1) > 0);
  if (c.U && !isZero2(c.U.c1))
    tighten(x.subtract(c.U.c0).divide(c.U.c1), c.hiStrict, sign2(c.U.c1) < 0);
  if (!nlo) {
    const f = floorQ(nhi.v);
    const n = nhi.strict && new Rational2(f).compareTo(nhi.v) === 0 ? f - 1n : f;
    return { n: safeN(n) };
  }
  const f = floorQ(nlo.v);
  const onIt = new Rational2(f).compareTo(nlo.v) === 0;
  const n = onIt && !nlo.strict ? f : f + 1n;
  if (nhi) {
    const order = new Rational2(n).compareTo(nhi.v);
    if (nhi.strict ? order >= 0 : order > 0)
      return null;
  }
  return { n: safeN(n) };
}
function safeN(n) {
  if (n > BigInt(Number.MAX_SAFE_INTEGER) || n < -BigInt(Number.MAX_SAFE_INTEGER)) {
    fail2("the integer variable's value is beyond the safe integer range", RangeError);
  }
  return Number(n);
}
function integerRange(c, a, b) {
  let lo = -Infinity;
  let hi = Infinity;
  const cut = (A, lowerEnd) => {
    if (!A || isZero2(A.c1))
      return;
    const v = (lowerEnd ? b : a).subtract(A.c0).divide(A.c1);
    const floor = Number(floorQ(v));
    const ceil = Number(-floorQ(v.negate()));
    if (lowerEnd === sign2(A.c1) > 0)
      hi = Math.min(hi, floor);
    else
      lo = Math.max(lo, ceil);
  };
  cut(c.L, true);
  cut(c.U, false);
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) {
    fail2("this region has infinitely many pieces in the window; give both bounds in terms of the integer variable", RangeError);
  }
  if (hi - lo + 1 > MAX_PIECES)
    fail2(`more than ${MAX_PIECES} pieces in the window`, RangeError);
  const out = [];
  for (let n = lo;n <= hi; n++)
    out.push(n);
  return out;
}

class Region2 {
  static parse(text, options = {}) {
    if (options.variables || isMultivariable([String(text)], []))
      return new MultiRegion2([String(text)], [], options);
    return new Region2([String(text)], [], options);
  }
  static from(spec, options = {}) {
    return spec instanceof Region2 || spec instanceof MultiRegion2 ? spec : Region2.parse(spec, options);
  }
  constructor(strings, values = [], { variable, params = {} } = {}) {
    const conjunctions = parseRegionTokens(tokenize(strings, values));
    if (conjunctions.some((c) => c.length > 1)) {
      fail2("chains joined with && make a region on several variables; use Region.parse(text, { variables }) or MultiRegion");
    }
    const chains = conjunctions.map((c) => c[0]);
    this.variable = variable ?? chains[0].variable;
    for (const c of chains) {
      if (c.variable !== this.variable)
        fail2(`the middle of every chain should be ${this.variable}, found ${c.variable}`);
    }
    const exactInput = (v) => typeof v === "bigint" || typeof v === "string" || typeof v === "number" && Number.isSafeInteger(v);
    this.params = Object.freeze(Object.fromEntries(Object.entries(params).map(([k, v]) => [k, exactInput(v) ? coreValue(v) : v])));
    const names = new Set;
    for (const c of chains) {
      for (const t of [c.lo, c.hi]) {
        for (const n of freeNames(t)) {
          if (n === this.variable)
            fail2(`a bound cannot use the variable ${n}`);
          if (!(n in this.params))
            names.add(n);
        }
      }
    }
    if (names.size > 1)
      fail2(`at most one integer variable per region, found ${[...names].join(", ")}`);
    this.integer = names.size ? [...names][0] : null;
    this.alternatives = Object.freeze(chains.map((c) => Object.freeze({
      L: c.lo && affine(c.lo, this.params, this.integer),
      U: c.hi && affine(c.hi, this.params, this.integer),
      loStrict: c.lo ? c.loStrict : false,
      hiStrict: c.hi ? c.hiStrict : false
    })));
    let text = strings[0];
    values.forEach((v, i) => text += String(v) + strings[i + 1]);
    this.text = text.trim();
    Object.freeze(this);
  }
  match(x) {
    const q = asPoint(x);
    for (const c of this.alternatives) {
      const m = matchChain(c, q);
      if (m)
        return m;
    }
    return null;
  }
  contains(x) {
    return this.match(x) !== null;
  }
  test(x) {
    return this.contains(x);
  }
  intervals(a, b) {
    a = asPoint(a);
    b = asPoint(b);
    const out = [];
    for (const c of this.alternatives) {
      const varying = c.L && !isZero2(c.L.c1) || c.U && !isZero2(c.U.c1);
      const ns = this.integer && varying ? integerRange(c, a, b) : [null];
      for (const n of ns) {
        const N = n === null ? ZERO3 : new Rational2(BigInt(n));
        const lo = c.L ? c.L.c0.add(c.L.c1.multiply(N)) : null;
        const hi = c.U ? c.U.c0.add(c.U.c1.multiply(N)) : null;
        if (lo && hi && lo.compareTo(hi) > 0)
          continue;
        if (lo && hi && lo.compareTo(hi) === 0 && (c.loStrict || c.hiStrict))
          continue;
        if (lo && (c.loStrict ? lo.compareTo(b) >= 0 : lo.compareTo(b) > 0))
          continue;
        if (hi && (c.hiStrict ? hi.compareTo(a) <= 0 : hi.compareTo(a) < 0))
          continue;
        out.push({ lo, hi, loStrict: c.loStrict, hiStrict: c.hiStrict, n });
      }
    }
    return out;
  }
  breakpoints(a, b) {
    a = asPoint(a);
    b = asPoint(b);
    const points = [];
    for (const r of this.intervals(a, b)) {
      for (const p of [r.lo, r.hi])
        if (p && p.compareTo(a) >= 0 && p.compareTo(b) <= 0)
          points.push(p);
    }
    points.sort((p, q) => p.compareTo(q));
    return points.filter((p, i) => i === 0 || p.compareTo(points[i - 1]) !== 0);
  }
  within(a, b) {
    a = asPoint(a);
    b = asPoint(b);
    const pieces = this.intervals(a, b).map((r) => ({
      low: r.lo,
      high: r.hi,
      lowClosed: r.lo !== null && !r.loStrict,
      highClosed: r.hi !== null && !r.hiStrict
    }));
    return new RationalIntervalSet2(pieces).intersection(new RationalIntervalSet2([new RationalInterval2(a, b)]));
  }
  toString() {
    return this.text;
  }
}
function region(strings, ...values) {
  if (isMultivariable([...strings], values))
    return new MultiRegion2([...strings], values);
  return new Region2([...strings], values);
}
function isMultivariable(strings, values) {
  const conjunctions = parseRegionTokens(tokenize(strings, values));
  const middles = new Set(conjunctions.flat().map((c) => c.variable));
  return conjunctions.some((c) => c.length > 1) || middles.size > 1;
}

// ../../core/src/r-template.js
var LITERAL = /^(?:\d(?:_?\d)*\.\.\d(?:_?\d)*\/\d(?:_?\d)*|(?:\d(?:_?\d)*)?\.?(?:\d(?:_?\d)*)?(?:\{\d+~\d+\}(?:\d(?:_?\d)*)?)*(?:#(?:\d(?:_?\d)*)?(?:\{\d+~\d+\}(?:\d(?:_?\d)*)?)*)?(?:\[[^\]]*\])?(?:\?[\d~]*)?)/;
var CONTINUED_FRACTION = /^(?:~-?)?\d(?:_?\d)*\.~(?:\d(?:_?\d)*(?:~\d(?:_?\d)*)*(?:\?[\d~]*)?|\?[\d~]*)/;
var PREFIXED = /^0(?:z\[(\d+)\]|([a-zA-Z]))([0-9a-zA-Z]+(?:\.[0-9a-zA-Z]*)?(?:#[0-9a-zA-Z]+)?|\.[0-9a-zA-Z]+(?:#[0-9a-zA-Z]+)?)/;
var BASE_DIGITS = /^[0-9a-zA-Z]+(?:\.[0-9a-zA-Z]*)?(?:#[0-9a-zA-Z]+)?|^\.[0-9a-zA-Z]+(?:#[0-9a-zA-Z]+)?/;
var RADIX_SHIFT = /^_\^(-?\d+)/;
var OPERATORS = ["||", "**", "!!", ":!", "+", "-", "*", "/", "^", ":", "(", ")", "!"];
var UNBOUNDED = Object.freeze({ toString: () => "_" });
function readInBase(system, text) {
  const digits = (part) => {
    if (!part)
      return 0n;
    try {
      return system.toDecimal(part);
    } catch (error) {
      if (part === part.toLowerCase())
        throw error;
      return system.toDecimal(part.toLowerCase());
    }
  };
  const [body, repeat = ""] = text.split("#");
  const [whole, fraction = ""] = body.split(".");
  if ((fraction || repeat) && !system.supportsPositionalFractions) {
    throw new SyntaxError(`R: ${system.name} has no positional fractions; write an integer or a ratio`);
  }
  const radix = BigInt(system.radix);
  const fractionScale = radix ** BigInt(fraction.length);
  let value = new Rational2(digits(whole) * fractionScale + digits(fraction), fractionScale);
  if (repeat) {
    const repeatScale = radix ** BigInt(repeat.length) - 1n;
    value = value.add(new Rational2(digits(repeat), fractionScale * repeatScale));
  }
  return value.denominator === 1n ? new Integer2(value.numerator) : value;
}
function isDigitOf(system, character) {
  const map = system.charMap;
  return map.has(character) || map.has(character.toLowerCase());
}
function prefixedSystem(match) {
  if (match[1])
    return BaseSystem2.fromBase(Number(match[1]));
  const system = BaseSystem2.getSystemForPrefix(match[2]);
  if (!system)
    throw new SyntaxError(`R: unknown base prefix '0${match[2]}'`);
  return system;
}
var BASE_RADIX_SHIFT = /^_\^(-?[0-9a-zA-Z]+)/;
function shift(value, exponent, system) {
  let radix = 10n;
  let power;
  if (system) {
    if (!system.isPositional)
      throw new SyntaxError(`R: ${system.name} has no radix shift`);
    radix = BigInt(system.radix);
    power = readInBase(system, exponent);
    if (!(power instanceof Integer2))
      throw new SyntaxError(`R: radix shift exponent must be an integer`);
    power = power.value;
  } else {
    power = BigInt(exponent);
  }
  const scale = new Rational2(radix).pow(power);
  const shifted = value.multiply(scale);
  return shifted instanceof Rational2 && shifted.denominator === 1n ? new Integer2(shifted.numerator) : shifted;
}
function readLiteral(rest, base) {
  const cf = rest.match(CONTINUED_FRACTION);
  if (cf)
    return { text: cf[0], value: parseNumber2(cf[0]), system: null };
  const prefixed = rest.match(PREFIXED);
  if (prefixed && !(base && isDigitOf(base, prefixed[0][1]))) {
    const system = prefixedSystem(prefixed);
    return { text: prefixed[0], value: readInBase(system, prefixed[3]), system };
  }
  if (base) {
    const digits = rest.match(BASE_DIGITS)?.[0];
    if (digits && digits !== ".")
      return { text: digits, value: readInBase(base, digits), system: base };
    return null;
  }
  if (!/^[\d.]/.test(rest))
    return null;
  const literal = rest.match(LITERAL)[0];
  if (!literal || literal === ".")
    throw new SyntaxError(`R: unexpected '${rest[0]}'`);
  return { text: literal, value: parseNumber2(literal), system: null };
}
function tokenize2(strings, values, base) {
  const tokens = [];
  let spaced = false;
  const push = (token) => {
    tokens.push({ ...token, spaced });
    spaced = false;
  };
  strings.forEach((text, part) => {
    let index = 0;
    while (index < text.length) {
      const rest = text.slice(index);
      const space = rest.match(/^\s+/);
      if (space) {
        index += space[0].length;
        spaced = true;
        continue;
      }
      if (rest.startsWith("_:")) {
        push({ kind: "value", value: UNBOUNDED, text: "_" });
        push({ kind: "op", value: ":", strict: false });
        index += 2;
        continue;
      }
      if (rest.startsWith(":_")) {
        push({ kind: "op", value: ":", strict: false });
        push({ kind: "value", value: UNBOUNDED, text: "_" });
        index += 2;
        continue;
      }
      const literal = readLiteral(rest, base);
      if (literal) {
        index += literal.text.length;
        const radixShift = text.slice(index).match(literal.system ? BASE_RADIX_SHIFT : RADIX_SHIFT);
        if (radixShift)
          index += radixShift[0].length;
        push({ kind: "value", value: radixShift ? shift(literal.value, radixShift[1], literal.system) : literal.value, text: literal.text });
        continue;
      }
      const op = OPERATORS.find((candidate) => rest.startsWith(candidate));
      if (op === ":!") {
        push({ kind: "op", value: ":", strict: true });
        index += 2;
        continue;
      }
      if (op) {
        push({ kind: "op", value: op });
        index += op.length;
        continue;
      }
      throw new SyntaxError(`R: unexpected '${rest[0]}' in \`${strings.join("${…}")}\``);
    }
    if (part < values.length)
      push({ kind: "value", value: coreValue(values[part]), text: `\${${part}}` });
  });
  return groupIntervalRuns(tokens);
}
var OPEN = { kind: "op", value: "(", spaced: false };
var CLOSE = { kind: "op", value: ")", spaced: false };
function groupIntervalRuns(tokens) {
  let position = 0;
  const level = (nested) => {
    const items = [];
    while (position < tokens.length) {
      const token = tokens[position];
      if (token.kind === "op" && token.value === ")") {
        if (!nested)
          throw new SyntaxError("R: unexpected ')'");
        break;
      }
      position += 1;
      if (token.kind === "op" && token.value === "(") {
        const inner = level(true);
        if (position >= tokens.length)
          throw new SyntaxError("R: missing ')'");
        position += 1;
        items.push({ spaced: token.spaced, operand: true, tokens: [{ ...token, spaced: false }, ...inner, CLOSE] });
      } else {
        const operand = token.kind === "value" || token.value === "!" || token.value === "!!";
        items.push({ spaced: token.spaced, operand, op: token.kind === "op" ? token.value : null, tokens: [token] });
      }
    }
    const output = [];
    for (let start = 0;start < items.length; ) {
      let stop = start + 1;
      while (stop < items.length && !items[stop].spaced)
        stop += 1;
      const run = items.slice(start, stop);
      start = stop;
      const isColon = (k) => k > 0 && k < run.length - 1 && run[k].op === ":" && run[k - 1].operand;
      const colons = run.map((_, k) => k).filter(isColon);
      if (colons.length === 0) {
        for (const item of run)
          output.push(...item.tokens);
        continue;
      }
      const [first, last] = [colons[0], colons[colons.length - 1]];
      const isSplit = (k) => k > first && k < last && run[k - 1].operand && (run[k].op === "+" || run[k].op === "-" || run[k].op === "*");
      let segment = [];
      const flush = () => {
        const wrap = segment.some((item) => item.op === ":");
        if (wrap)
          output.push({ ...OPEN, spaced: segment[0].spaced });
        for (const item of segment)
          output.push(...item.tokens);
        if (wrap)
          output.push(CLOSE);
        segment = [];
      };
      run.forEach((item, k) => {
        if (isSplit(k)) {
          flush();
          output.push(...item.tokens);
        } else
          segment.push(item);
      });
      flush();
    }
    return output;
  };
  const result = level(false);
  return result;
}
function coreValue(value) {
  if (value instanceof Integer2 || value instanceof Rational2 || value instanceof RationalInterval2)
    return value;
  if (value?.isCertifiedApproximation === true)
    return value;
  if (typeof value === "bigint")
    return new Integer2(value);
  if (typeof value === "number" && Number.isSafeInteger(value))
    return new Integer2(value);
  if (typeof value === "string")
    return parseNumber2(value);
  throw new TypeError(`R: cannot use ${typeof value === "number" ? `inexact number ${value}` : typeof value} as an exact value; pass a Core value, bigint, safe integer or literal string`);
}
var toRationalish = (value) => value instanceof Integer2 ? value.toRational() : value;
function numeric(value) {
  if (typeof value === "boolean")
    throw new TypeError("R: a betweenness chain (a:b:c) gives true or false, not a number");
  if (value === UNBOUNDED)
    throw new TypeError("R: _ stands only at either end of a betweenness chain, as in _:x:8 or 2:x:_");
  return value;
}
function interval(left, right) {
  const [low, high] = [toRationalish(numeric(left)), toRationalish(numeric(right))];
  if (!(low instanceof Rational2) || !(high instanceof Rational2))
    throw new TypeError("R: ':' joins two scalar endpoints");
  return new RationalInterval2(low, high);
}
function between(values, strict) {
  const last = values.length - 1;
  const points = values.map((value, k) => {
    if (value === UNBOUNDED) {
      if (k !== 0 && k !== last)
        throw new TypeError("R: _ stands only at either end of a betweenness chain");
      return null;
    }
    numeric(value);
    if (value instanceof RationalInterval2)
      return [value.low, value.high];
    const point = toRationalish(value);
    if (!(point instanceof Rational2))
      throw new TypeError("R: a betweenness chain compares exact numbers and intervals");
    return [point];
  });
  const runs = (direction) => {
    for (let k = 1;k < points.length; k++) {
      if (points[k - 1] === null || points[k] === null)
        continue;
      for (const a of points[k - 1]) {
        for (const b of points[k]) {
          const order = a.compareTo(b) * direction;
          if (order > 0 || order === 0 && strict[k])
            return false;
        }
      }
    }
    return true;
  };
  const unbounded = points[0] === null || points[last] === null;
  return runs(1) || !unbounded && runs(-1);
}
function power(base, exponent, op = "^") {
  if (!(exponent instanceof Integer2))
    throw new TypeError(`R: '${op}' needs an Integer exponent (exact powers only)`);
  return base.pow(exponent.value);
}
function evaluate2(strings, values, base) {
  const tokens = tokenize2(strings, values, base);
  let position = 0;
  const peek = () => tokens[position];
  const takeOp = (ops) => {
    const list = Array.isArray(ops) ? ops : [ops];
    return peek()?.kind === "op" && list.includes(peek().value) ? tokens[position++].value : null;
  };
  function primary() {
    const token = tokens[position++];
    if (!token)
      throw new SyntaxError("R: expression ended early");
    if (token.kind === "value")
      return token.value;
    if (token.value === "(") {
      const value = either();
      if (takeOp(")") === null)
        throw new SyntaxError("R: missing ')'");
      return value;
    }
    throw new SyntaxError(`R: unexpected '${token.value}'`);
  }
  function postfix() {
    let value = primary();
    for (let op;(op = takeOp(["!!", "!"])) !== null; ) {
      numeric(value);
      if (!(value instanceof Integer2))
        throw new TypeError(`R: '${op}' needs an Integer`);
      value = op === "!!" ? value.doubleFactorial() : value.factorial();
    }
    return value;
  }
  function exponent() {
    const base = postfix();
    const op = takeOp(["^", "**"]);
    return op !== null ? power(numeric(base), numeric(unary()), op) : base;
  }
  function unary() {
    return takeOp("-") !== null ? numeric(unary()).negate() : (takeOp("+"), exponent());
  }
  function product() {
    let value = unary();
    for (let op;(op = takeOp(["*", "/"])) !== null; ) {
      const right = numeric(unary());
      value = op === "*" ? numeric(value).multiply(right) : numeric(value).divide(right);
    }
    return value;
  }
  function sum() {
    let value = product();
    for (let op;(op = takeOp(["+", "-"])) !== null; ) {
      const right = numeric(product());
      value = op === "+" ? numeric(value).add(right) : numeric(value).subtract(right);
    }
    return value;
  }
  function range() {
    const values = [sum()];
    const strict = [false];
    while (peek()?.kind === "op" && peek().value === ":") {
      strict.push(tokens[position++].strict === true);
      values.push(sum());
    }
    if (values.length === 1)
      return values[0];
    const chain = values.length > 2 || strict.includes(true) || values.includes(UNBOUNDED);
    if (!chain)
      return interval(values[0], values[1]);
    if (values.length === 2) {
      throw new SyntaxError("R: _ and :! belong in a betweenness chain such as _:x:8 or 2:!x:8, which has a middle value");
    }
    return between(values, strict);
  }
  function either() {
    let value = range();
    while (takeOp("||") !== null) {
      const right = range();
      if (typeof value !== "boolean" || typeof right !== "boolean") {
        throw new TypeError("R: || joins betweenness chains, such as 0:x:1 || 2:x:3");
      }
      value = value || right;
    }
    return value;
  }
  const result = either();
  if (position < tokens.length)
    throw new SyntaxError(`R: unexpected '${peek().value ?? peek().text}'`);
  return result instanceof Rational2 && result.denominator === 1n ? new Integer2(result.numerator) : result;
}
function R2(strings, ...values) {
  return evaluate2(strings, values, null);
}
R2.between = function between(strings, ...values) {
  const result = evaluate2(strings, values, null);
  if (typeof result !== "boolean") {
    throw new TypeError("R.between needs three or more colon-joined values, such as R.between`0:${x}:1`");
  }
  return result;
};
R2.region = region;
R2.base = function base(radix) {
  let system;
  if (radix instanceof BaseSystem2)
    system = radix;
  else if (typeof radix === "string")
    system = new BaseSystem2(radix);
  else if (typeof radix === "number" || typeof radix === "bigint" || radix instanceof Integer2) {
    system = BaseSystem2.fromBase(Number(radix instanceof Integer2 ? radix.value : radix));
  } else {
    throw new TypeError('R.base needs a radix, a BaseSystem or a string of digits such as "01234567"');
  }
  return (strings, ...values) => evaluate2(strings, values, system);
};

// ../../core/src/rounding.js
function asExact(value) {
  if (value instanceof Rational2 || value instanceof Integer2)
    return value;
  if (typeof value === "bigint" || typeof value === "number" || typeof value === "string") {
    return new Rational2(value);
  }
  throw new TypeError("A rounder takes an Integer, Rational, bigint, safe integer or exact string");
}
function rounding2(mode = "half-up") {
  checkRoundingMode(mode);
  const round = (value, places) => {
    const x = asExact(value);
    if (places === undefined)
      return x.round(mode);
    return (x instanceof Rational2 ? x : new Rational2(x.value)).roundTo(places, mode);
  };
  return Object.freeze(Object.assign(round, { mode }));
}

// ../../core/src/exact-list.js
var simplify2 = (value) => value instanceof Rational2 && value.denominator === 1n ? new Integer2(value.numerator) : value;

class ExactList2 extends Array {
  sum(fn) {
    let total = new Integer2(0);
    this.forEach((value, index) => {
      total = total.add(coreValue(fn ? fn(value, index) : value));
    });
    return simplify2(total);
  }
  product(fn) {
    let total = new Integer2(1);
    this.forEach((value, index) => {
      total = total.multiply(coreValue(fn ? fn(value, index) : value));
    });
    return simplify2(total);
  }
  #elementwise(operation, other) {
    if (Array.isArray(other)) {
      if (other.length !== this.length) {
        throw new RangeError(`${operation} needs lists of the same length (${this.length} and ${other.length})`);
      }
      return this.map((value, index) => simplify2(coreValue(value)[operation](coreValue(other[index]))));
    }
    const operand = coreValue(other);
    return this.map((value) => simplify2(coreValue(value)[operation](operand)));
  }
  add(other) {
    return this.#elementwise("add", other);
  }
  subtract(other) {
    return this.#elementwise("subtract", other);
  }
  multiply(other) {
    return this.#elementwise("multiply", other);
  }
  divide(other) {
    return this.#elementwise("divide", other);
  }
  pow(exponent) {
    const power = coreValue(exponent);
    if (!(power instanceof Integer2))
      throw new TypeError("pow needs an Integer exponent");
    return this.map((value) => simplify2(coreValue(value).pow(power.value)));
  }
  min() {
    return this.#extreme((candidate, best) => candidate.lessThan(best), "min");
  }
  max() {
    return this.#extreme((candidate, best) => candidate.greaterThan(best), "max");
  }
  #extreme(better, name) {
    if (this.length === 0)
      throw new RangeError(`${name} of an empty list`);
    let best = coreValue(this[0]);
    for (const value of this.slice(1)) {
      const candidate = coreValue(value);
      if (better(candidate, best))
        best = candidate;
    }
    return best;
  }
  toString() {
    return `[${Array.prototype.map.call(this, String).join(", ")}]`;
  }
}
function exact2(values) {
  if (values == null || typeof values[Symbol.iterator] !== "function" || typeof values === "string") {
    throw new TypeError("exact needs a list (array or other iterable) of exact values");
  }
  return ExactList2.from(values, (value) => coreValue(value));
}

// ../../core/src/sequences.js
var MAX_RANGE_LENGTH = 1e6;
var simplify3 = (value) => value instanceof Rational2 && value.denominator === 1n ? new Integer2(value.numerator) : value;
function range2(start, end, step = 1) {
  const first = coreValue(start);
  const last = coreValue(end);
  const stride = coreValue(step);
  const zero = new Integer2(0);
  if (stride.equals(zero))
    throw new RangeError("range step cannot be zero");
  const ascending = stride.greaterThan(zero);
  const values = new ExactList2;
  for (let value = first;ascending ? !value.greaterThan(last) : !value.lessThan(last); value = value.add(stride)) {
    if (values.length >= MAX_RANGE_LENGTH)
      throw new RangeError(`range would exceed ${MAX_RANGE_LENGTH} values`);
    values.push(simplify3(value));
  }
  return values;
}
function terms(args, name) {
  const fn = typeof args.at(-1) === "function" ? args.at(-1) : null;
  const rest = fn ? args.slice(0, -1) : args;
  if (rest.length === 1 && rest[0] != null && typeof rest[0][Symbol.iterator] === "function" && typeof rest[0] !== "string") {
    return [ExactList2.from(rest[0]), fn];
  }
  if (rest.length === 2 || rest.length === 3)
    return [range2(...rest), fn];
  throw new TypeError(`${name} takes a list, or start and end (and a step), optionally followed by a function`);
}
function seq2(...args) {
  const [values, fn] = terms(args, "seq");
  return fn ? values.map((value, index) => fn(value, index)) : values;
}
function fold(args, name, identity, combine) {
  const [values, fn] = terms(args, name);
  let total = identity;
  values.forEach((value, index) => {
    total = combine(total, coreValue(fn ? fn(value, index) : value));
  });
  return simplify3(total);
}
function sum2(...args) {
  return fold(args, "sum", new Integer2(0), (total, value) => total.add(value));
}
function product2(...args) {
  return fold(args, "product", new Integer2(1), (total, value) => total.multiply(value));
}

// ../../core/src/core-values.js
var isInteger2 = (value) => value instanceof Integer2;
var isRational2 = (value) => value instanceof Rational2;
var isRationalInterval2 = (value) => value instanceof RationalInterval2;
var isRationalIntervalSet2 = (value) => value instanceof RationalIntervalSet2;
var isCertifiedApproximation2 = (value) => value instanceof CertifiedApproximation2;
var isFraction2 = (value) => value instanceof Fraction2;
var isFractionInterval2 = (value) => value instanceof FractionInterval2;
var isBaseSystem2 = (value) => value instanceof BaseSystem2;
var isCoreNumber2 = (value) => isInteger2(value) || isRational2(value) || isRationalInterval2(value) || isCertifiedApproximation2(value);
function reviveCoreValue2(_key, value) {
  if (!value || typeof value !== "object" || typeof value.$ratmath !== "string") {
    return value;
  }
  switch (value.$ratmath) {
    case "Integer":
      return new Integer2(value.value);
    case "Rational":
      return new Rational2(value.numerator, value.denominator);
    case "RationalInterval":
      return new RationalInterval2(value.start, value.end);
    case "RationalIntervalSet":
      if (value.version !== undefined && value.version !== 1) {
        throw new Error(`Unsupported RationalIntervalSet JSON version: ${value.version}`);
      }
      return new RationalIntervalSet2(value.components);
    case "CertifiedApproximation":
      return new CertifiedApproximation2(value.candidate, value.enclosure, {
        representation: value.representation,
        sourceId: value.sourceId ?? undefined,
        dependencies: value.dependencies ?? []
      });
    case "Fraction":
      return new Fraction2(value.numerator, value.denominator, {
        allowInfinite: value.denominator === "0"
      });
    case "FractionInterval":
      return new FractionInterval2(value.low, value.high);
    case "BaseSystem":
      if (value.kind === "roman")
        return BaseSystem2.ROMAN;
      return new BaseSystem2(value.characters, value.name, {
        radix: value.radix,
        digitOffset: value.digitOffset,
        allowReserved: value.allowReserved
      });
    default:
      return value;
  }
}

// ../../core/index.js
var core_default = {
  Rational: Rational2,
  RationalInterval: RationalInterval2,
  RationalIntervalSet: RationalIntervalSet2,
  Region: Region2,
  MultiRegion: MultiRegion2,
  RANGE_ARITHMETIC_CHECKER_ID: RANGE_ARITHMETIC_CHECKER_ID2,
  RANGE_OPERATION_RESULT_SCHEMA: RANGE_OPERATION_RESULT_SCHEMA2,
  asRationalIntervalSet: asRationalIntervalSet2,
  checkRangeOperationResult: checkRangeOperationResult2,
  rangeAbsoluteValue: rangeAbsoluteValue2,
  rangeAdd: rangeAdd2,
  rangeDivide: rangeDivide2,
  rangeIntegerPower: rangeIntegerPower2,
  rangeMultiply: rangeMultiply2,
  rangeNegate: rangeNegate2,
  rangeReciprocal: rangeReciprocal2,
  rangeSubtract: rangeSubtract2,
  Fraction: Fraction2,
  FractionInterval: FractionInterval2,
  Integer: Integer2,
  TypePromotion: TypePromotion2,
  BaseSystem: BaseSystem2,
  NumeralSystem: NumeralSystem2,
  NUMERAL_SYSTEM_SCHEMA: NUMERAL_SYSTEM_SCHEMA2,
  NUMERAL_LIMITS: NUMERAL_LIMITS2,
  CertifiedApproximation: CertifiedApproximation2,
  Relation: Relation2,
  boundedContinuedFractionApproximation: boundedContinuedFractionApproximation2,
  boundedDecimalApproximation: boundedDecimalApproximation2,
  certifiedContinuedFractionPrefix: certifiedContinuedFractionPrefix2,
  certifiedRadixPrefix: certifiedRadixPrefix2,
  normalizeCertifiedApproximation: normalizeCertifiedApproximation2,
  possibleRelations: possibleRelations2,
  parseContinuedFraction: parseContinuedFraction2,
  parseCertifiedApproximation: parseApproximation,
  parseDecimal: parseDecimal2,
  parseInterval: parseInterval2,
  parseMixedNumber: parseMixedNumber2,
  parseNumber: parseNumber2,
  parseRational: parseRational2,
  parseRepeatingDecimal: parseRepeatingDecimal2,
  R: R2,
  rounding: rounding2,
  ROUNDING_MODES: ROUNDING_MODES2,
  isRoundingMode: isRoundingMode2,
  ExactList: ExactList2,
  exact: exact2,
  product: product2,
  range: range2,
  seq: seq2,
  sum: sum2,
  isBaseSystem: isBaseSystem2,
  isCertifiedApproximation: isCertifiedApproximation2,
  isCoreNumber: isCoreNumber2,
  isFraction: isFraction2,
  isFractionInterval: isFractionInterval2,
  isInteger: isInteger2,
  isRational: isRational2,
  isRationalInterval: isRationalInterval2,
  isRationalIntervalSet: isRationalIntervalSet2,
  reviveCoreValue: reviveCoreValue2
};

// ../../core/src/refine.js
var now = typeof performance !== "undefined" ? () => performance.now() : () => Date.now();
function breathe() {
  if (typeof MessageChannel !== "undefined") {
    return new Promise((resolve) => {
      const { port1, port2 } = new MessageChannel;
      port1.onmessage = () => {
        port1.close();
        port2.close();
        resolve();
      };
      port2.postMessage(0);
    });
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}
function abortError() {
  const e = new Error("Refinement aborted");
  e.name = "AbortError";
  return e;
}

class Refinement {
  #quickFn;
  #exactGen;
  #quick;
  #exact;
  #hasExact = false;
  constructor(quick, exact) {
    this.#quickFn = quick;
    this.#exactGen = exact;
  }
  get quick() {
    if (!this.#quick) {
      const { value, trust } = this.#quickFn();
      this.#quick = Object.freeze({ stage: "float", exact: false, value, trust });
    }
    return this.#quick;
  }
  get settled() {
    return this.#hasExact;
  }
  *stages() {
    yield this.quick;
    if (!this.#hasExact) {
      const gen = this.#exactGen();
      let step;
      while (!(step = gen.next()).done)
        yield { stage: "progress", exact: false, ...step.value };
      this.#exact = Object.freeze({ stage: "exact", exact: true, value: step.value.value, via: step.value.via });
      this.#hasExact = true;
    }
    yield this.#exact;
  }
  exactStage() {
    if (!this.#hasExact)
      for (const _ of this.stages())
        ;
    return this.#exact;
  }
  exact() {
    return this.exactStage().value;
  }
  async settle({ signal, sliceMs = 8, onStage, onProgress } = {}) {
    if (signal?.aborted)
      throw abortError();
    let start = now();
    for (const s of this.stages()) {
      if (signal?.aborted)
        throw abortError();
      if (s.stage === "progress")
        onProgress?.(s);
      else
        onStage?.(s);
      if (s.exact)
        return s.value;
      if (now() - start > sliceMs) {
        await breathe();
        if (signal?.aborted)
          throw abortError();
        start = now();
      }
    }
  }
}
function live(compute, onStage, { idleMs = 30, sliceMs = 8, onProgress, onError } = {}) {
  let controller = null;
  let timer = null;
  const cancel = () => {
    controller?.abort();
    controller = null;
    if (timer !== null)
      clearTimeout(timer);
    timer = null;
  };
  const update = (...args) => {
    cancel();
    const job = compute(...args);
    onStage(job.quick, job);
    const mine = controller = new AbortController;
    const go = () => {
      timer = null;
      job.settle({ signal: mine.signal, sliceMs, onProgress, onStage: (s) => s.exact && onStage(s, job) }).catch((e) => {
        if (e?.name === "AbortError")
          return;
        if (!onError)
          throw e;
        onError(e);
      });
    };
    if (idleMs > 0)
      timer = setTimeout(go, idleMs);
    else
      go();
    return job;
  };
  update.cancel = cancel;
  return update;
}

// ../../shelf/analytic/src/errors.js
class AnalyticError extends Error {
  constructor(code, message, details = {}) {
    super(message);
    this.name = "AnalyticError";
    this.code = code;
    this.details = details;
  }
}
function refuse(code, message, details) {
  throw new AnalyticError(code, message, details);
}

// ../../shelf/analytic/src/rat.js
var ZERO4 = new Rational2(0n);
var ONE3 = new Rational2(1n);
var TWO = new Rational2(2n);
var HALF = new Rational2(1n, 2n);
function rat(n, d = 1n) {
  return new Rational2(BigInt(n), BigInt(d));
}
function toQ(v) {
  if (v instanceof Rational2)
    return v;
  if (typeof v === "bigint")
    return new Rational2(v);
  if (typeof v === "number") {
    if (!Number.isSafeInteger(v)) {
      refuse("not-exact", `JS number ${v} is not an exact integer; pass a Rational (R\`...\`) or a string such as "1/10"`);
    }
    return new Rational2(BigInt(v));
  }
  if (typeof v === "string")
    return Rational2.from(v);
  if (v instanceof Integer2)
    return new Rational2(v.value);
  if (v instanceof Fraction2)
    return new Rational2(v.numerator, v.denominator);
  if (v && typeof v === "object" && typeof v.numerator === "bigint" && typeof v.denominator === "bigint") {
    return new Rational2(v.numerator, v.denominator);
  }
  refuse("not-a-number", `expected a rational number, got ${describeValue(v)}`);
}
function describeValue(v) {
  if (v === null || v === undefined)
    return String(v);
  if (typeof v === "object")
    return v.constructor?.name ?? "object";
  return `${typeof v} ${String(v)}`;
}
var lt = (a, b) => a.compareTo(b) < 0;
var le = (a, b) => a.compareTo(b) <= 0;
var gt = (a, b) => a.compareTo(b) > 0;
var ge = (a, b) => a.compareTo(b) >= 0;
var eq = (a, b) => a.compareTo(b) === 0;
var min = (a, b) => le(a, b) ? a : b;
var max = (a, b) => ge(a, b) ? a : b;
var isZero3 = (a) => a.numerator === 0n;
var sign3 = (a) => a.numerator > 0n ? 1 : a.numerator < 0n ? -1 : 0;
function floorDiv(a, b) {
  if (a >= 0n)
    return a / b;
  return -((-a + b - 1n) / b);
}
function bitLen(n) {
  if (n < 0n)
    n = -n;
  return n === 0n ? 0 : n.toString(2).length;
}
function log2Approx(q) {
  if (q.numerator === 0n)
    return -Infinity;
  return bitLen(q.numerator) - bitLen(q.denominator);
}
function floorDyadic(q, bits) {
  if (bits < 0) {
    const s = 1n << BigInt(-bits);
    return new Rational2(floorDiv(q.numerator, q.denominator * s) * s);
  }
  const s = 1n << BigInt(bits);
  return new Rational2(floorDiv(q.numerator * s, q.denominator), s);
}
function ceilDyadic(q, bits) {
  return floorDyadic(q.negate(), bits).negate();
}
function roundDyadic(q, bits) {
  const half = bits >= 0 ? new Rational2(1n, 1n << BigInt(bits + 1)) : new Rational2(1n << BigInt(-bits - 1));
  return floorDyadic(q.add(half), bits);
}
function factorial(n) {
  let f = 1n;
  for (let i = 2n;i <= BigInt(n); i++)
    f *= i;
  return f;
}
function isqrt(n) {
  if (n < 0n)
    throw new RangeError("isqrt of negative");
  if (n < 2n)
    return n;
  let x = 1n << BigInt(Math.ceil(bitLen(n) / 2));
  while (true) {
    const y = x + n / x >> 1n;
    if (y >= x)
      break;
    x = y;
  }
  while (x * x > n)
    x -= 1n;
  while ((x + 1n) * (x + 1n) <= n)
    x += 1n;
  return x;
}

// ../../shelf/analytic/src/interval.js
class Iv {
  constructor(lo, hi = lo) {
    if (gt(lo, hi))
      [lo, hi] = [hi, lo];
    this.lo = lo;
    this.hi = hi;
  }
  static point(q) {
    return new Iv(q, q);
  }
  static sym(r) {
    const a = r.abs();
    return new Iv(a.negate(), a);
  }
  static from(v) {
    if (v instanceof Iv)
      return v;
    if (v instanceof RationalInterval2)
      return new Iv(v.low, v.high);
    if (Array.isArray(v) && v.length === 2)
      return new Iv(toQ(v[0]), toQ(v[1]));
    if (v && typeof v === "object" && "low" in v && "high" in v && !(v instanceof Rational2)) {
      return new Iv(toQ(v.low), toQ(v.high));
    }
    return Iv.point(toQ(v));
  }
  get isPoint() {
    return this.lo.compareTo(this.hi) === 0;
  }
  get width() {
    return this.hi.subtract(this.lo);
  }
  get mid() {
    return this.lo.add(this.hi).divide(new Rational2(2n));
  }
  get rad() {
    return this.width.divide(new Rational2(2n));
  }
  get mag() {
    return max(this.lo.abs(), this.hi.abs());
  }
  get mig() {
    if (le(this.lo, ZERO4) && le(ZERO4, this.hi))
      return ZERO4;
    return min(this.lo.abs(), this.hi.abs());
  }
  containsZero() {
    return le(this.lo, ZERO4) && le(ZERO4, this.hi);
  }
  contains(other) {
    const o = other instanceof Iv ? other : Iv.point(other);
    return le(this.lo, o.lo) && le(o.hi, this.hi);
  }
  add(o) {
    o = asIv(o);
    return new Iv(this.lo.add(o.lo), this.hi.add(o.hi));
  }
  sub(o) {
    o = asIv(o);
    return new Iv(this.lo.subtract(o.hi), this.hi.subtract(o.lo));
  }
  neg() {
    return new Iv(this.hi.negate(), this.lo.negate());
  }
  mul(o) {
    o = asIv(o);
    if (this.isPoint && o.isPoint)
      return Iv.point(this.lo.multiply(o.lo));
    const p = [this.lo.multiply(o.lo), this.lo.multiply(o.hi), this.hi.multiply(o.lo), this.hi.multiply(o.hi)];
    let lo = p[0];
    let hi = p[0];
    for (const v of p) {
      lo = min(lo, v);
      hi = max(hi, v);
    }
    return new Iv(lo, hi);
  }
  scale(q) {
    return new Iv(this.lo.multiply(q), this.hi.multiply(q));
  }
  recip() {
    if (this.containsZero())
      refuse("division-by-zero", `cannot take the reciprocal of an interval containing 0 (${this})`);
    return new Iv(this.hi.reciprocal(), this.lo.reciprocal());
  }
  div(o) {
    return this.mul(asIv(o).recip());
  }
  pow(n) {
    if (n === 0)
      return Iv.point(ONE3);
    const a = this.lo.pow(n);
    const b = this.hi.pow(n);
    if (n % 2 === 1)
      return new Iv(a, b);
    if (this.containsZero())
      return new Iv(ZERO4, max(a, b));
    return new Iv(min(a, b), max(a, b));
  }
  hull(o) {
    o = asIv(o);
    return new Iv(min(this.lo, o.lo), max(this.hi, o.hi));
  }
  intersect(o) {
    o = asIv(o);
    const lo = max(this.lo, o.lo);
    const hi = min(this.hi, o.hi);
    if (gt(lo, hi))
      return null;
    return new Iv(lo, hi);
  }
  roundOut(bits, absBits = bits * 2) {
    const m = this.mag;
    if (m.numerator === 0n)
      return this;
    const e = log2Approx(m);
    const b = Math.min(bits - e, absBits);
    const lo = floorDyadic(this.lo, b);
    const hi = ceilDyadic(this.hi, b);
    return new Iv(this.lo.denominator <= lo.denominator ? this.lo : lo, this.hi.denominator <= hi.denominator ? this.hi : hi);
  }
  toRationalInterval() {
    return new RationalInterval2(this.lo, this.hi);
  }
  toString() {
    const show = (q, up) => {
      const exact = q.toString();
      if (exact.length <= 24)
        return exact;
      const neg = q.numerator < 0n;
      const a = neg ? q.negate() : q;
      let e = 0;
      let scaled = a;
      const TEN = new Rational2(10n);
      while (scaled.compareTo(new Rational2(10n ** 10n)) >= 0) {
        scaled = scaled.divide(TEN);
        e++;
      }
      while (scaled.numerator !== 0n && scaled.compareTo(new Rational2(10n ** 9n)) < 0) {
        scaled = scaled.multiply(TEN);
        e--;
      }
      let m = scaled.numerator / scaled.denominator;
      if (up !== neg && m * scaled.denominator !== scaled.numerator)
        m += 1n;
      const digits = m.toString();
      const exp = e + digits.length - 1;
      return `${neg ? "-" : ""}${digits[0]}.${digits.slice(1).replace(/0+$/, "") || "0"}${exp ? `e${exp}` : ""}`;
    };
    return `[${show(this.lo, false)}, ${show(this.hi, true)}]`;
  }
}
function asIv(v) {
  return v instanceof Iv ? v : Iv.point(v);
}
var IV_ZERO = Iv.point(ZERO4);
var IV_ONE = Iv.point(ONE3);

// ../../shelf/analytic/src/poly.js
function trim(p) {
  let n = p.length;
  while (n > 1 && isZero3(p[n - 1]))
    n--;
  return n === p.length ? p : p.slice(0, n);
}
function add(p, q) {
  const n = Math.max(p.length, q.length);
  const r = new Array(n);
  for (let i = 0;i < n; i++)
    r[i] = (p[i] ?? ZERO4).add(q[i] ?? ZERO4);
  return trim(r);
}
function sub(p, q) {
  const n = Math.max(p.length, q.length);
  const r = new Array(n);
  for (let i = 0;i < n; i++)
    r[i] = (p[i] ?? ZERO4).subtract(q[i] ?? ZERO4);
  return trim(r);
}
function scale(p, c) {
  if (isZero3(c))
    return [ZERO4];
  return p.map((a) => a.multiply(c));
}
var isPow2 = (n) => n > 0n && (n & n - 1n) === 0n;
function tz(n) {
  if (n === 0n)
    return Infinity;
  if (n < 0n)
    n = -n;
  return BigInt((n & -n).toString(2).length - 1);
}
function gcd3(a, b) {
  if (a < 0n)
    a = -a;
  if (b < 0n)
    b = -b;
  if (isPow2(b)) {
    if (a === 0n)
      return b;
    const k = tz(a);
    const m = tz(b);
    return 1n << (k < m ? k : m);
  }
  if (isPow2(a))
    return gcd3(b, a);
  while (b !== 0n)
    [a, b] = [b, a % b];
  return a;
}
function toInt(p) {
  let den = 1n;
  for (const c of p) {
    const d = c.denominator;
    if (d !== den)
      den = den / gcd3(den, d) * d;
  }
  return { N: p.map((c) => c.numerator * (den / c.denominator)), den };
}
function mulSplit(p, q, maxDeg) {
  const A = toInt(p);
  const B = toInt(q);
  const prod = new Array(p.length + q.length - 1).fill(0n);
  for (let i = 0;i < p.length; i++) {
    const a = A.N[i];
    if (a === 0n)
      continue;
    for (let j = 0;j < q.length; j++) {
      const b = B.N[j];
      if (b !== 0n)
        prod[i + j] += a * b;
    }
  }
  const den = A.den * B.den;
  const low = [];
  const high = [];
  for (let k = 0;k < prod.length; k++) {
    const v = prod[k] === 0n ? ZERO4 : new Rational2(prod[k], den);
    if (k <= maxDeg)
      low.push(v);
    else
      high[k] = v;
  }
  for (let k = 0;k < high.length; k++)
    if (high[k] === undefined)
      high[k] = ZERO4;
  return { low: trim(low.length ? low : [ZERO4]), high };
}
function magBound(p, r) {
  const { N, den } = toInt(p);
  const rn = r.numerator < 0n ? -r.numerator : r.numerator;
  const rd = r.denominator;
  const n = N.length - 1;
  let acc = 0n;
  for (let j = n;j >= 0; j--) {
    const a = N[j] < 0n ? -N[j] : N[j];
    acc = acc * rn + a * rd ** BigInt(n - j);
  }
  return new Rational2(acc, den * rd ** BigInt(n));
}
function evaluate3(p, x) {
  let r = ZERO4;
  for (let i = p.length - 1;i >= 0; i--)
    r = r.multiply(x).add(p[i]);
  return r;
}
function shift2(p, a) {
  const c = p.slice();
  if (isZero3(a))
    return c;
  const n = c.length;
  for (let i = 0;i < n - 1; i++) {
    for (let j = n - 2;j >= i; j--)
      c[j] = c[j].add(a.multiply(c[j + 1]));
  }
  return c;
}
function derivative2(p) {
  if (p.length <= 1)
    return [ZERO4];
  return trim(p.slice(1).map((a, i) => a.multiply(new Rational2(BigInt(i + 1)))));
}
function antiderivative(p) {
  return trim([ZERO4, ...p.map((a, i) => a.divide(new Rational2(BigInt(i + 1))))]);
}
var binomCache = [];
function binomRow(n) {
  if (binomCache[n])
    return binomCache[n];
  const row = [1n];
  for (let k = 1;k <= n; k++)
    row.push(row[k - 1] * BigInt(n - k + 1) / BigInt(k));
  binomCache[n] = row;
  return row;
}
function bernstein(p, l, h) {
  const n = p.length - 1;
  if (n === 0)
    return { iv: Iv.point(p[0]), tight: true };
  const w = h.subtract(l);
  const q = shift2(p, l);
  let wk = ONE3;
  for (let j = 0;j <= n; j++) {
    q[j] = q[j].multiply(wk);
    wk = wk.multiply(w);
  }
  const cn = binomRow(n);
  let lo = null;
  let hi = null;
  const b = new Array(n + 1);
  for (let i = 0;i <= n; i++) {
    const ci = binomRow(i);
    let s = ZERO4;
    for (let j = 0;j <= i; j++) {
      if (isZero3(q[j]))
        continue;
      s = s.add(q[j].multiply(new Rational2(ci[j], cn[j])));
    }
    b[i] = s;
    lo = lo === null ? s : min(lo, s);
    hi = hi === null ? s : max(hi, s);
  }
  const ends = [b[0], b[n]];
  const tight = ends.some((e) => eq(e, lo)) && ends.some((e) => eq(e, hi));
  return { iv: new Iv(lo, hi), tight, lowEnd: min(b[0], b[n]), highEnd: max(b[0], b[n]) };
}
function range3(p, l, h, { depth = 0, tol = null } = {}) {
  p = trim(p);
  if (p.length === 1)
    return Iv.point(p[0]);
  if (eq(l, h))
    return Iv.point(evaluate3(p, l));
  const pieces = [[l, h, 0]];
  let lo = null;
  let hi = null;
  let attainedLo = null;
  let attainedHi = null;
  const results = [];
  while (pieces.length) {
    const [a, b, d] = pieces.pop();
    const r = bernstein(p, a, b);
    const vLo = r.lowEnd ?? r.iv.lo;
    const vHi = r.highEnd ?? r.iv.hi;
    attainedLo = attainedLo === null ? vLo : min(attainedLo, vLo);
    attainedHi = attainedHi === null ? vHi : max(attainedHi, vHi);
    const over = r.iv.width.subtract(vHi.subtract(vLo));
    if (r.tight || d >= depth || tol && le(over, tol)) {
      results.push(r.iv);
    } else {
      const m = a.add(b).divide(new Rational2(2n));
      pieces.push([a, m, d + 1], [m, b, d + 1]);
    }
  }
  for (const iv of results) {
    lo = lo === null ? iv.lo : min(lo, iv.lo);
    hi = hi === null ? iv.hi : max(hi, iv.hi);
  }
  return new Iv(lo, hi);
}
function rangeOn(p, iv, opts) {
  return range3(p, iv.lo, iv.hi, opts);
}
function hornerBound(p, iv) {
  let r = Iv.point(p[p.length - 1] ?? ZERO4);
  for (let i = p.length - 2;i >= 0; i--)
    r = r.mul(iv).add(p[i]);
  return r;
}

// ../../shelf/analytic/src/points.js
function remembered(f) {
  let seen = new Map;
  return (q, bits = 96) => {
    const key = `${q.numerator}/${q.denominator}@${bits}`;
    let r = seen.get(key);
    if (r === undefined) {
      if (seen.size >= 4096)
        seen = new Map;
      seen.set(key, r = f(q, bits));
    }
    return r;
  };
}
var pow2 = (k) => k >= 0 ? new Rational2(1n << BigInt(k)) : new Rational2(1n, 1n << BigInt(-k));
function sumSeries(t0, next, tailBound, wp, maxTerms = 1e5) {
  const ulp = pow2(-(wp + 8));
  const eps = pow2(-wp);
  let sum = ZERO4;
  let rounding = ZERO4;
  let t = t0;
  let k = 0;
  while (true) {
    const tail = tailBound(k, t);
    if (tail !== null && le(tail, eps)) {
      return new Iv(sum.subtract(tail).subtract(rounding), sum.add(tail).add(rounding));
    }
    if (k > maxTerms)
      refuse("budget", "series did not converge within the term budget");
    const tr = roundDyadic(t, wp + 8);
    if (!eq(tr, t))
      rounding = rounding.add(ulp);
    sum = sum.add(tr);
    k += 1;
    t = next(t, k);
  }
}
var EXP_BIG = new Rational2(1n << 12n);
var expPoint = remembered(function expPoint(q, bits = 96) {
  if (isZero3(q))
    return Iv.point(ONE3);
  const neg = sign3(q) < 0;
  const a = q.abs();
  if (gt(a, EXP_BIG)) {
    if (!neg)
      refuse("overflow", `exp(${a.toNumber()}) is too large to enclose`);
    return new Iv(ZERO4, new Rational2(1n, 1n << 5900n));
  }
  const e = log2Approx(a);
  const s = Math.max(0, e + 3);
  const wp = bits + s + 16;
  const P = BigInt(wp + 16);
  const UNIT = 1n << P;
  const n = a.numerator << P;
  const d = a.denominator << BigInt(s);
  const rl = n / d;
  const ru = n % d === 0n ? rl : rl + 1n;
  let lo = UNIT;
  for (let t = UNIT, k = 1n;t > 0n; k++) {
    t = t * rl / (k << P);
    lo += t;
  }
  let hi = UNIT;
  for (let t = UNIT, k = 1n;; k++) {
    const m = t * ru;
    const den = k << P;
    t = m / den + (m % den === 0n ? 0n : 1n);
    hi += t;
    if (t <= 4n) {
      hi += t;
      break;
    }
  }
  for (let i = 0;i < s; i++) {
    lo = lo * lo >> P;
    hi = -(-(hi * hi) >> P);
  }
  const iv = neg ? new Iv(new Rational2(UNIT, hi), new Rational2(UNIT, lo)) : new Iv(new Rational2(lo, UNIT), new Rational2(hi, UNIT));
  return iv.roundOut(bits + 4, 6000);
});
function atanSmall(x, wp) {
  if (bitLen(x.denominator) > wp + 9) {
    const xr = roundDyadic(x, wp + 8);
    const e = pow2(-(wp + 8));
    return atanSmall(xr, wp).add(new Iv(e.negate(), e));
  }
  const x2 = x.multiply(x);
  const slack = pow2(-(wp + 14));
  let p = x;
  const iv = sumSeries(x, (_t, k) => {
    p = roundDyadic(p.multiply(x2), wp + 16).negate();
    return p.divide(new Rational2(BigInt(2 * k + 1)));
  }, (k, t) => k === 0 ? null : t.abs().add(slack), wp);
  const e = pow2(-wp);
  return iv.add(new Iv(e.negate(), e));
}
var piCache = new Map;
function piIv(bits = 96) {
  let iv = piCache.get(bits);
  if (iv)
    return iv;
  const wp = bits + 12;
  const a = atanSmall(rat(1, 5), wp).scale(rat(16));
  const b = atanSmall(rat(1, 239), wp).scale(rat(4));
  iv = a.sub(b).roundOut(bits + 4);
  if (piCache.size > 64)
    piCache.clear();
  piCache.set(bits, iv);
  return iv;
}
function atanPoint(q, bits = 96) {
  if (isZero3(q))
    return Iv.point(ZERO4);
  if (sign3(q) < 0)
    return atanPoint(q.negate(), bits).neg();
  const wp = bits + 8;
  let iv;
  if (gt(q, TWO)) {
    iv = piIv(wp).scale(HALF).sub(atanSmall(q.reciprocal(), wp));
  } else if (gt(q, HALF)) {
    iv = piIv(wp).scale(rat(1, 4)).add(atanSmall(q.subtract(ONE3).divide(q.add(ONE3)), wp));
  } else {
    iv = atanSmall(q, wp);
  }
  return iv.roundOut(bits + 4);
}
function twoAtanh(z, wp) {
  const z2 = z.multiply(z);
  const q = ONE3.subtract(z2);
  const slack = pow2(-(wp + 14));
  let p = z;
  const iv = sumSeries(z, (_t, k) => {
    p = roundDyadic(p.multiply(z2), wp + 16);
    return p.divide(new Rational2(BigInt(2 * k + 1)));
  }, (k, t) => k === 0 ? null : t.abs().add(slack).divide(q), wp);
  const e = pow2(-wp);
  return iv.add(new Iv(e.negate(), e)).scale(TWO);
}
var ln2Cache = new Map;
function ln2Iv(bits) {
  let iv = ln2Cache.get(bits);
  if (iv)
    return iv;
  iv = twoAtanh(rat(1, 3), bits + 8).roundOut(bits + 4);
  if (ln2Cache.size > 64)
    ln2Cache.clear();
  ln2Cache.set(bits, iv);
  return iv;
}
var logPoint = remembered(function logPoint(q, bits = 96) {
  if (le(q, ZERO4))
    refuse("domain", `log is undefined at ${q} (needs a positive argument)`);
  if (eq(q, ONE3))
    return Iv.point(ZERO4);
  let k = log2Approx(q);
  let m = q.divide(pow2(k));
  if (ge(m, rat(4, 3))) {
    m = m.divide(TWO);
    k += 1;
  } else if (lt(m, rat(2, 3))) {
    m = m.multiply(TWO);
    k -= 1;
  }
  const wp = bits + 8 + bitLen(BigInt(Math.abs(k)));
  let z = m.subtract(ONE3).divide(m.add(ONE3));
  let pad = null;
  if (bitLen(z.denominator) > wp + 8) {
    z = roundDyadic(z, wp + 8);
    const e = new Rational2(3n, 1n << BigInt(wp + 8));
    pad = new Iv(e.negate(), e);
  }
  let iv = twoAtanh(z, wp);
  if (pad)
    iv = iv.add(pad);
  if (k !== 0)
    iv = iv.add(ln2Iv(wp).scale(rat(k)));
  return iv.roundOut(bits + 4);
});
var fdiv = (n, d) => n >= 0n ? n / d : -((-n + d - 1n) / d);
var cdiv = (n, d) => -fdiv(-n, d);
function fixMul([a, b], [c, d], W) {
  const p = [a * c, a * d, b * c, b * d];
  let lo = p[0];
  let hi = p[0];
  for (const v of p) {
    if (v < lo)
      lo = v;
    if (v > hi)
      hi = v;
  }
  const s = 1n << W;
  return [fdiv(lo, s), cdiv(hi, s)];
}
var fixAbsMax = ([a, b]) => -a > b ? -a : b;
function sinCosFixed(x, wp) {
  const W = BigInt(wp + 24);
  const n = x.numerator;
  const d = x.denominator;
  const X = [fdiv(n << W, d), cdiv(n << W, d)];
  const sq = fixMul(X, X, W);
  const X2 = [sq[0] < 0n ? 0n : sq[0], sq[1]];
  const x2max = Number(X2[1] >> W) + 1;
  const eps = 1n << 8n;
  const series = (t, first) => {
    let sum = [t[0], t[1]];
    for (let k = 1;; k++) {
      const m = BigInt((first + 2 * k - 1) * (first + 2 * k));
      const p = fixMul(t, X2, W);
      t = [fdiv(-p[1], m), cdiv(-p[0], m)];
      sum = [sum[0] + t[0], sum[1] + t[1]];
      const decreasing = (first + 2 * k + 1) * (first + 2 * k + 2) > x2max;
      const big = fixAbsMax(t);
      if (decreasing && big <= eps)
        return [sum[0] - big, sum[1] + big];
      if (k > 1e5)
        refuse("budget", "series did not converge within the term budget");
    }
  };
  const den = 1n << W;
  const toIv = ([lo, hi]) => new Iv(new Rational2(lo, den), new Rational2(hi, den));
  return { sin: toIv(series(X, 1)), cos: toIv(series([den, den], 0)) };
}
var sinCosPoint = remembered(function sinCosPoint(q, bits = 96) {
  if (isZero3(q))
    return { sin: Iv.point(ZERO4), cos: Iv.point(ONE3) };
  let x = q;
  let slack = ZERO4;
  const e = log2Approx(q);
  const wp = bits + 12 + Math.max(0, e);
  if (gt(q.abs(), rat(4))) {
    const pi = piIv(wp + 8);
    const twoPiMid = pi.mid.multiply(TWO);
    const k = floorDiv(q.divide(twoPiMid).add(HALF).numerator, q.divide(twoPiMid).add(HALF).denominator);
    const r = Iv.point(q).sub(pi.scale(new Rational2(2n * k)));
    x = roundDyadic(r.mid, wp + 8);
    slack = r.lo.subtract(x).abs();
    const s2 = r.hi.subtract(x).abs();
    if (gt(s2, slack))
      slack = s2;
  }
  const { sin, cos } = sinCosFixed(x, wp);
  const widen = (iv) => isZero3(slack) ? iv : new Iv(iv.lo.subtract(slack), iv.hi.add(slack));
  return { sin: widen(sin).roundOut(bits + 4), cos: widen(cos).roundOut(bits + 4) };
});
function sqrtPoint(q, bits = 96) {
  if (lt(q, ZERO4))
    refuse("domain", `sqrt is undefined at ${q} (needs a non-negative argument)`);
  if (isZero3(q))
    return Iv.point(ZERO4);
  const n = q.numerator;
  const d = q.denominator;
  const s = BigInt(bits + 8);
  const S = isqrt(n * d << 2n * s);
  const den = d << s;
  if (S * S === n * d << 2n * s)
    return Iv.point(new Rational2(S, den));
  return new Iv(new Rational2(S, den), new Rational2(S + 1n, den)).roundOut(bits + 4);
}
function asinPoint(q, bits = 96) {
  if (gt(q.abs(), ONE3))
    refuse("domain", `asin and acos need an argument in [-1, 1], got ${q.toNumber()}`);
  if (isZero3(q))
    return Iv.point(ZERO4);
  if (eq(q.abs(), ONE3))
    return piIv(bits + 8).scale(sign3(q) > 0 ? HALF : HALF.negate()).roundOut(bits + 4);
  const wp = bits + 16;
  const s = sqrtPoint(ONE3.subtract(q.multiply(q)), wp);
  const t = Iv.point(q).div(s.add(Iv.point(ONE3))).roundOut(wp);
  return new Iv(atanPoint(t.lo, wp).lo, atanPoint(t.hi, wp).hi).scale(TWO).roundOut(bits + 4);
}
function acosPoint(q, bits = 96) {
  if (eq(q, ONE3))
    return Iv.point(ZERO4);
  return piIv(bits + 8).scale(HALF).sub(asinPoint(q, bits + 8)).roundOut(bits + 4);
}
function iroot(N, n) {
  if (N < 2n)
    return N;
  const k = BigInt(n);
  let x = 1n << BigInt(Math.ceil(bitLen(N) / n));
  for (;; ) {
    const y = ((k - 1n) * x + N / x ** (k - 1n)) / k;
    if (y >= x)
      break;
    x = y;
  }
  while (x ** k > N)
    x -= 1n;
  while ((x + 1n) ** k <= N)
    x += 1n;
  return x;
}
function rootPoint(q, n, bits = 96) {
  if (n === 2)
    return sqrtPoint(q, bits);
  if (sign3(q) < 0) {
    if (n % 2 === 0)
      refuse("domain", `an even root is undefined at ${q.toNumber()} (needs a non-negative argument)`);
    return rootPoint(q.negate(), n, bits).neg();
  }
  if (isZero3(q))
    return Iv.point(ZERO4);
  const k = BigInt(n);
  const a = q.numerator;
  const d = q.denominator;
  const s = BigInt(bits + 8);
  const N = a * d ** (k - 1n) << k * s;
  const S = iroot(N, n);
  const den = d << s;
  if (S ** k === N)
    return Iv.point(new Rational2(S, den));
  return new Iv(new Rational2(S, den), new Rational2(S + 1n, den)).roundOut(bits + 4);
}
function twoOverSqrtPi(bits) {
  const pi = piIv(bits + 8);
  return new Iv(sqrtPoint(pi.lo, bits + 8).lo, sqrtPoint(pi.hi, bits + 8).hi).recip().scale(TWO);
}
function erfPoint(q, bits = 96) {
  if (isZero3(q))
    return Iv.point(ZERO4);
  if (sign3(q) < 0)
    return erfPoint(q.negate(), bits).neg();
  const q2 = q.multiply(q);
  const growth = Math.ceil(q2.toNumber() * 1.4427) + 1;
  if (growth > bits + 12) {
    return new Iv(ONE3.subtract(pow2(-(bits + 12))), ONE3);
  }
  const wp = bits + growth + 24;
  let x = q;
  let pad = ZERO4;
  if (bitLen(q.denominator) > wp) {
    x = roundDyadic(q, wp + 4);
    pad = pow2(-(wp + 3));
  }
  const x2 = x.multiply(x);
  const slack = pow2(-(wp + 14));
  const kMin = Math.ceil(x2.toNumber()) + 1;
  let p = x;
  const sum = sumSeries(x, (_t, k) => {
    p = roundDyadic(p.multiply(x2).divide(new Rational2(BigInt(-k))), wp + 16);
    return p.divide(new Rational2(BigInt(2 * k + 1)));
  }, (k, t) => k < kMin ? null : t.abs().add(slack), wp);
  const e = pow2(-(bits + 16)).add(pad);
  return sum.add(new Iv(e.negate(), e)).mul(twoOverSqrtPi(bits + 16)).intersect(new Iv(ZERO4, ONE3)).roundOut(bits + 4);
}

// ../../shelf/analytic/src/elementary.js
function compose(g, name, spec) {
  if (!(g instanceof TaylorModel))
    refuse("bad-operand", `${name} expects a Taylor model here`);
  const n = g.order;
  const bits = g.bits;
  const c0 = g.coeffs[0];
  const hCoeffs = g.coeffs.slice();
  hCoeffs[0] = ZERO4;
  const h = new TaylorModel({ domain: g.domain, coeffs: hCoeffs, rem: g.rem, order: 2 * n, bits, notes: g.notes, assumed: g.assumed });
  const hZero = hCoeffs.every(isZero3) && g.rem.isPoint && isZero3(g.rem.lo);
  const Rh = hZero ? IV_ZERO : h.bound(2).hull(IV_ZERO);
  const X = Rh.add(c0);
  const { coeffs, lagrange, rule } = spec(c0, n, X, bits);
  let poly = [ZERO4];
  let rem = lagrange.mul(Rh.pow(n + 1));
  let hk = null;
  for (let k = 0;k <= n; k++) {
    const ck = coeffs[k];
    if (k > 0)
      hk = hk === null ? h : hk.multiply(h);
    const m = ck.isPoint ? ck.lo : roundMid(ck, bits);
    const r = max(ck.hi.subtract(m).abs(), ck.lo.subtract(m).abs());
    if (k === 0) {
      poly = [m];
      if (!isZero3(r))
        rem = rem.add(Iv.sym(r));
      continue;
    }
    if (isZero3(m) && isZero3(r))
      continue;
    const term = hk.multiply(m);
    poly = addPoly(poly, term.coeffs);
    rem = rem.add(term.rem);
    if (!isZero3(r))
      rem = rem.add(Iv.sym(r.multiply(poly_hb(hk).mag)));
  }
  return new TaylorModel({
    domain: g.domain,
    coeffs: poly,
    rem,
    order: n,
    bits,
    notes: [...g.notes, `${name} (${rule})`],
    assumed: g.assumed
  });
}
function addPoly(p, q) {
  const n = Math.max(p.length, q.length);
  const r = [];
  for (let i = 0;i < n; i++)
    r.push((p[i] ?? ZERO4).add(q[i] ?? ZERO4));
  return r;
}
function roundMid(iv, bits) {
  const m = iv.mid;
  const e = log2Approx(m.abs());
  return roundDyadic(m, bits + 24 - (Number.isFinite(e) ? e : 0));
}
var ivFact = (iv, n) => iv.scale(new Rational2(1n, factorial(n)));
var EXP_LIMIT = new Rational2(1n << 16n);
function expSpec(c0, n, X, bits) {
  if (gt(X.hi, EXP_LIMIT))
    refuse("overflow", `exp argument range reaches ${X.hi.toNumber()}, beyond the supported 2^16`);
  const E = expPoint(c0, bits + 8);
  const coeffs = [];
  for (let k = 0;k <= n; k++)
    coeffs.push(ivFact(E, k));
  const Xr = X.roundOut(40);
  const M = new Iv(expPoint(Xr.lo, 32).lo, expPoint(Xr.hi, 32).hi);
  return { coeffs, lagrange: ivFact(M, n + 1), rule: "Lagrange, |exp^(n+1)| ≤ e^max" };
}
function trigSpec(phase) {
  return (c0, n, X, bits) => {
    const { sin: sin2, cos: cos2 } = sinCosPoint(c0, bits + 8);
    const cyc = [sin2, cos2, sin2.neg(), cos2.neg()];
    const coeffs = [];
    for (let k = 0;k <= n; k++)
      coeffs.push(ivFact(cyc[(k + phase) % 4], k));
    return { coeffs, lagrange: ivFact(new Iv(rat(-1), ONE3), n + 1), rule: "Lagrange, |derivatives| ≤ 1" };
  };
}
function logSpec(c0, n, X, bits) {
  if (le(X.lo, ZERO4)) {
    refuse("domain", `log needs a positive argument, but the argument's range is ${X}`, { range: X.toRationalInterval() });
  }
  const coeffs = [logPoint(c0, bits + 8)];
  let p = ONE3;
  for (let k = 1;k <= n; k++) {
    p = p.multiply(c0);
    const v = new Rational2(k % 2 === 1 ? 1n : -1n).divide(p.multiply(new Rational2(BigInt(k))));
    coeffs.push(Iv.point(v));
  }
  const s = new Rational2(n % 2 === 0 ? 1n : -1n, BigInt(n + 1));
  const lag = X.pow(n + 1).recip().scale(s);
  return { coeffs, lagrange: lag, rule: "Lagrange, argument range bounded away from 0" };
}
function atanSpec(c0, n, X, bits) {
  const coeffs = [atanPoint(c0, bits + 8)];
  const A = ONE3.add(c0.multiply(c0));
  const B = TWO.multiply(c0);
  const b = [];
  for (let j = 0;j < n; j++) {
    let v = j === 0 ? ONE3 : ZERO4;
    if (j >= 1)
      v = v.subtract(B.multiply(b[j - 1]));
    if (j >= 2)
      v = v.subtract(b[j - 2]);
    b.push(v.divide(A));
  }
  for (let k = 1;k <= n; k++)
    coeffs.push(Iv.point(b[k - 1].divide(new Rational2(BigInt(k)))));
  const m = X.mig;
  const den = ONE3.add(m.multiply(m)).pow(Math.floor((n + 1) / 2)).multiply(new Rational2(BigInt(n + 1)));
  return { coeffs, lagrange: Iv.sym(den.reciprocal()), rule: "Lagrange, |atan^(k)| ≤ (k−1)!/(1+x²)^(k/2)" };
}
function invSqrtRatios(c, n) {
  const A = ONE3.subtract(c.multiply(c));
  const B = TWO.multiply(c);
  const r = [ONE3];
  for (let k = 0;k < n; k++) {
    let v = c.add(B.multiply(new Rational2(BigInt(k)))).multiply(r[k]);
    if (k >= 1)
      v = v.add(r[k - 1].multiply(new Rational2(BigInt(k))));
    r.push(v.divide(A.multiply(new Rational2(BigInt(k + 1)))));
  }
  return r;
}
function asinSpec(c0, n, X, bits) {
  const M = X.mag;
  if (gt(M, ONE3))
    refuse("domain", `asin and acos need an argument in [-1, 1], but the argument's range is ${X}`, { range: X.toRationalInterval() });
  if (eq(M, ONE3))
    refuse("not-smooth", `asin and acos are not smooth at ±1, and the argument's range ${X} reaches it; split the domain there`, { range: X.toRationalInterval() });
  const S = sqrtPoint(ONE3.subtract(c0.multiply(c0)), bits + 8).recip();
  const r = invSqrtRatios(c0, n);
  const coeffs = [asinPoint(c0, bits + 8)];
  for (let k = 1;k <= n; k++)
    coeffs.push(S.scale(r[k - 1].divide(new Rational2(BigInt(k)))));
  const SM = sqrtPoint(ONE3.subtract(M.multiply(M)), 40).recip();
  const top = SM.hi.multiply(invSqrtRatios(M, n)[n]).divide(new Rational2(BigInt(n + 1)));
  return { coeffs, lagrange: Iv.sym(top), rule: "Lagrange, |asin^(k)(ξ)| ≤ asin^(k)(max |argument|)" };
}
function erfSpec(c0, n, X, bits) {
  const pi = piIv(bits + 16);
  const scale = new Iv(sqrtPoint(pi.lo, bits + 16).lo, sqrtPoint(pi.hi, bits + 16).hi).recip().scale(TWO).mul(expPoint(c0.multiply(c0).negate(), bits + 16));
  const g = [ONE3];
  for (let k = 0;k < n; k++) {
    let v = TWO.multiply(c0).multiply(g[k]).negate();
    if (k >= 1)
      v = v.subtract(TWO.multiply(g[k - 1]));
    g.push(v.divide(new Rational2(BigInt(k + 1))));
  }
  const coeffs = [erfPoint(c0, bits + 8)];
  for (let k = 1;k <= n; k++)
    coeffs.push(scale.scale(g[k - 1].divide(new Rational2(BigInt(k)))));
  const sq = sqrtPoint(new Rational2((1n << BigInt(n)) * factorial(n)), 40).hi;
  const top = sq.multiply(new Rational2(124n, 100n)).divide(new Rational2(factorial(n + 1)));
  return { coeffs, lagrange: Iv.sym(top), rule: "Lagrange, Cramér's bound on Hermite functions" };
}
function ratPow(x, num, den, bits) {
  const root = den === 1 ? Iv.point(x) : rootPoint(x, den, bits);
  return num >= 0 ? root.pow(num) : root.pow(-num).recip();
}
function powSpec(q) {
  const num = Number(q.numerator);
  const den = Number(q.denominator);
  return (c0, n, X, bits) => {
    if (le(X.lo, ZERO4)) {
      refuse("not-smooth", `a fractional power is not smooth where its base is 0: the base's range ${X} reaches 0; split the domain there`, { range: X.toRationalInterval() });
    }
    const S = ratPow(c0, num, den, bits + 8);
    const bin = [ONE3];
    for (let k = 1;k <= n + 1; k++)
      bin.push(bin[k - 1].multiply(q.subtract(new Rational2(BigInt(k - 1)))).divide(new Rational2(BigInt(k))));
    const coeffs = [];
    let p = ONE3;
    for (let k = 0;k <= n; k++) {
      coeffs.push(S.scale(bin[k].divide(p)));
      p = p.multiply(c0);
    }
    const at = (x) => ratPow(x, num, den, 40).scale(x.pow(n + 1).reciprocal());
    return { coeffs, lagrange: at(X.lo).hull(at(X.hi)).scale(bin[n + 1]), rule: "Lagrange, base range bounded away from 0" };
  };
}
function sqrtSpec(c0, n, X, bits) {
  if (le(X.lo, ZERO4)) {
    refuse("domain", `sqrt models need the argument's range to stay above 0, but it is ${X}`, { range: X.toRationalInterval() });
  }
  const S = sqrtPoint(c0, bits + 8);
  const bin = [ONE3];
  for (let k = 1;k <= n + 1; k++)
    bin.push(bin[k - 1].multiply(HALF.subtract(new Rational2(BigInt(k - 1)))).divide(new Rational2(BigInt(k))));
  const coeffs = [];
  let p = ONE3;
  for (let k = 0;k <= n; k++) {
    coeffs.push(S.scale(bin[k].divide(p)));
    p = p.multiply(c0);
  }
  const hiVal = sqrtPoint(X.lo, 32).hi.divide(X.lo.pow(n + 1));
  const loVal = sqrtPoint(X.hi, 32).lo.divide(X.hi.pow(n + 1));
  const lag = new Iv(loVal, hiVal).scale(bin[n + 1]);
  return { coeffs, lagrange: lag, rule: "Lagrange, argument range bounded away from 0" };
}
function recipSpec(c0, n, X) {
  if (X.containsZero()) {
    refuse("division-by-zero", `cannot divide: the divisor's range ${X} contains 0`, { range: X.toRationalInterval() });
  }
  const coeffs = [];
  let p = c0;
  for (let k = 0;k <= n; k++) {
    coeffs.push(Iv.point(new Rational2(k % 2 === 0 ? 1n : -1n).divide(p)));
    p = p.multiply(c0);
  }
  const lag = X.pow(n + 2).recip().scale(new Rational2(n % 2 === 0 ? -1n : 1n));
  return { coeffs, lagrange: lag, rule: "Lagrange, divisor range excludes 0" };
}
var exp = (g) => compose(g, "exp", expSpec);
var sin = (g) => compose(g, "sin", trigSpec(0));
var cos = (g) => compose(g, "cos", trigSpec(1));
var log = (g) => compose(g, "log", logSpec);
var atan = (g) => compose(g, "atan", atanSpec);
var sqrt = (g) => compose(g, "sqrt", sqrtSpec);
var reciprocal = (g) => compose(g, "1/x", recipSpec);
var log1p = (g) => log(g.add(ONE3));
var tan = (g) => sin(g).divide(cos(g));
var sinh = (g) => exp(g).subtract(exp(g.negate())).multiply(HALF);
var cosh = (g) => exp(g).add(exp(g.negate())).multiply(HALF);
var tanh = (g) => {
  const e = exp(g);
  const ei = exp(g.negate());
  return e.subtract(ei).divide(e.add(ei));
};
var settingsOf = (g) => ({ order: g.order, bits: g.bits });
var asin = (g) => compose(g, "asin", asinSpec);
var erf = (g) => compose(g, "erf", erfSpec);
var acos = (g) => asin(g).negate().add(TaylorModel.constant(g.domain, piIv(g.bits + 8).scale(HALF).toRationalInterval(), settingsOf(g)));
function power2(g, a) {
  const q = a instanceof Rational2 ? a : new Rational2(BigInt(a));
  if (q.denominator === 1n)
    return g.pow(Number(q.numerator));
  if (eq(q, HALF))
    return sqrt(g);
  const small = q.denominator <= 64n && q.numerator <= 64n && q.numerator >= -64n;
  const pos = (m) => small ? compose(m, `power ${q}`, powSpec(q)) : exp(log(m).multiply(q));
  const r = g.bound(4);
  if (gt(r.lo, ZERO4))
    return pos(g);
  if (lt(r.hi, ZERO4)) {
    if (q.denominator % 2n === 0n)
      refuse("domain", `a power with an even root needs a non-negative base, but the base's range is ${r}`);
    const m = pos(g.negate());
    return q.numerator % 2n === 0n ? m : m.negate();
  }
  if (r.isPoint && gt(q, ZERO4))
    return TaylorModel.constant(g.domain, ZERO4, settingsOf(g));
  if (lt(r.lo, ZERO4) && q.denominator % 2n === 0n)
    refuse("domain", `a power with an even root needs a non-negative base, but the base's range is ${r}`);
  return refuse("not-smooth", `a fractional power is not smooth where its base is 0: the base's range ${r} contains 0; split the domain there`);
}
var cbrt = (g) => power2(g, new Rational2(1n, 3n));
function poly_hb(m) {
  return Iv.sym(magBound(m.coeffs, m.domain.t.mag)).add(m.rem);
}

// ../../shelf/analytic/src/model.js
var DEFAULTS = { order: 12, bits: 96 };

class DomainClass {
  constructor(lo, hi, centre) {
    if (gt(lo, hi))
      [lo, hi] = [hi, lo];
    if (centre === undefined)
      centre = lo.add(hi).divide(new Rational2(2n));
    if (lt(centre, lo) || gt(centre, hi)) {
      refuse("centre-outside", `centre ${centre} is not inside the domain [${lo}, ${hi}]`);
    }
    this.lo = lo;
    this.hi = hi;
    this.centre = centre;
    this.t = new Iv(lo.subtract(centre), hi.subtract(centre));
    Object.freeze(this);
  }
  get interval() {
    return new RationalInterval2(this.lo, this.hi);
  }
  get width() {
    return this.hi.subtract(this.lo);
  }
  get radius() {
    return this.t.mag;
  }
  contains(x) {
    const v = Iv.from(x);
    return le(this.lo, v.lo) && le(v.hi, this.hi);
  }
  equals(o) {
    return o instanceof DomainClass && eq(this.lo, o.lo) && eq(this.hi, o.hi) && eq(this.centre, o.centre);
  }
  toString() {
    return `[${this.lo}, ${this.hi}] about ${this.centre}`;
  }
  toJSON() {
    return { lo: this.lo.toString(), hi: this.hi.toString(), centre: this.centre.toString() };
  }
}
function Domain(a, b, opts) {
  const isOpts = (v) => v && typeof v === "object" && !Array.isArray(v) && (("centre" in v) || ("center" in v));
  if (a instanceof DomainClass) {
    const c = (isOpts(b) ? b : opts)?.centre ?? (isOpts(b) ? b : opts)?.center;
    return c === undefined ? a : new DomainClass(a.lo, a.hi, toQ(c));
  }
  let iv;
  if (b === undefined || isOpts(b)) {
    opts = b;
    iv = Iv.from(a);
  } else {
    iv = new Iv(toQ(a), toQ(b));
  }
  const c = opts?.centre ?? opts?.center;
  return new DomainClass(iv.lo, iv.hi, c === undefined ? undefined : toQ(c));
}
Domain.prototype = DomainClass.prototype;

class TaylorModel {
  constructor({ domain, coeffs, rem = IV_ZERO, order = DEFAULTS.order, bits = DEFAULTS.bits, notes = [], assumed = false }) {
    this.domain = domain;
    this.order = order;
    this.bits = bits;
    this.notes = [...new Set(notes)];
    this.assumed = assumed;
    let c = trim(coeffs.length ? coeffs : [ZERO4]);
    let r = rem;
    if (c.length - 1 > order) {
      const high = c.map((v, i) => i > order ? v : ZERO4);
      r = r.add(Iv.sym(magBound(high, domain.t.mag)));
      c = trim(c.slice(0, order + 1));
    }
    const limit = 2 * bits + 64;
    const tm = domain.t.mag;
    let tk = ONE3;
    for (let j = 0;j < c.length; j++) {
      if (bitLen(c[j].denominator) > limit) {
        const e = log2Approx(c[j].abs());
        const d = roundDyadic(c[j], Math.max(bits + 16 - (Number.isFinite(e) ? e : 0), 8));
        const diff = c[j].subtract(d).abs().multiply(tk);
        r = r.add(Iv.sym(diff));
        c[j] = d;
      }
      tk = tk.multiply(tm);
    }
    this.coeffs = c;
    this.rem = r.roundOut(bits + 8);
    Object.freeze(this);
  }
  static x(domain, opts = {}) {
    const D = Domain(domain);
    return new TaylorModel({ domain: D, coeffs: [D.centre, ONE3], ...settings(opts), notes: ["x"] });
  }
  static constant(domain, value, opts = {}) {
    const D = Domain(domain);
    const iv = Iv.from(value);
    if (iv.isPoint)
      return new TaylorModel({ domain: D, coeffs: [iv.lo], ...settings(opts), notes: ["constant"] });
    const m = iv.mid;
    return new TaylorModel({ domain: D, coeffs: [m], rem: iv.sub(m), ...settings(opts), notes: ["constant interval"] });
  }
  static polynomial(domain, coefficients, opts = {}) {
    const D = Domain(domain);
    const p = coefficients.map(toQ);
    return new TaylorModel({ domain: D, coeffs: shift2(p, D.centre), ...settings(opts), notes: ["polynomial"] });
  }
  get centre() {
    return this.domain.centre;
  }
  get coefficients() {
    return this.coeffs.slice();
  }
  get coefficientsInX() {
    return shift2(this.coeffs, this.domain.centre.negate());
  }
  get remainder() {
    return this.rem.toRationalInterval();
  }
  get isExact() {
    return this.rem.isPoint && isZero3(this.rem.lo) && !this.assumed;
  }
  get degree() {
    return this.coeffs.length - 1;
  }
  polyBound(depth = 0) {
    return range3(this.coeffs, this.domain.t.lo, this.domain.t.hi, { depth });
  }
  bound(depth = 0) {
    return this.polyBound(depth).add(this.rem);
  }
  at(x, { depth = 6 } = {}) {
    const v = Iv.from(x);
    if (!this.domain.contains(v)) {
      refuse("outside-domain", `${v.isPoint ? v.lo : v} is outside the model's domain ${this.domain}`);
    }
    const t = v.sub(this.domain.centre);
    const p = t.isPoint ? Iv.point(evaluate3(this.coeffs, t.lo)) : rangeOn(this.coeffs, t, { depth });
    return p.add(this.rem).toRationalInterval();
  }
  range({ depth = 6 } = {}) {
    return this.bound(depth).toRationalInterval();
  }
  #other(o, op) {
    if (o instanceof TaylorModel) {
      if (!o.domain.equals(this.domain)) {
        refuse("domain-mismatch", `cannot ${op} models on different domains (${this.domain} and ${o.domain})`);
      }
      return o;
    }
    try {
      return TaylorModel.constant(this.domain, o, { order: this.order, bits: this.bits });
    } catch (e) {
      if (e instanceof AnalyticError)
        refuse("bad-operand", `cannot ${op} a Taylor model and ${describeValue(o)}`);
      throw e;
    }
  }
  #make(coeffs, rem, o, extraNotes = []) {
    return new TaylorModel({
      domain: this.domain,
      coeffs,
      rem,
      order: o ? Math.min(this.order, o.order) : this.order,
      bits: o ? Math.max(this.bits, o.bits) : this.bits,
      notes: [...this.notes, ...o ? o.notes : [], ...extraNotes],
      assumed: this.assumed || (o ? o.assumed : false)
    });
  }
  add(o) {
    o = this.#other(o, "add");
    return this.#make(add(this.coeffs, o.coeffs), this.rem.add(o.rem), o);
  }
  subtract(o) {
    o = this.#other(o, "subtract");
    return this.#make(sub(this.coeffs, o.coeffs), this.rem.sub(o.rem), o);
  }
  negate() {
    return this.#make(this.coeffs.map((c) => c.negate()), this.rem.neg());
  }
  multiply(o) {
    if (!(o instanceof TaylorModel)) {
      const iv = Iv.from(o);
      if (iv.isPoint) {
        return this.#make(scale(this.coeffs, iv.lo), this.rem.scale(iv.lo));
      }
    }
    o = this.#other(o, "multiply");
    const order = Math.min(this.order, o.order);
    const { low, high } = mulSplit(this.coeffs, o.coeffs, order);
    const t = this.domain.t;
    let rem = high.length ? Iv.sym(magBound(high, t.mag)) : IV_ZERO;
    const bp = Iv.sym(magBound(this.coeffs, t.mag));
    const bq = Iv.sym(magBound(o.coeffs, t.mag));
    rem = rem.add(bp.mul(o.rem)).add(bq.mul(this.rem)).add(this.rem.mul(o.rem));
    return this.#make(low, rem, o);
  }
  divide(o) {
    if (!(o instanceof TaylorModel)) {
      const iv = Iv.from(o);
      if (iv.isPoint) {
        if (isZero3(iv.lo))
          refuse("division-by-zero", "division by zero");
        return this.multiply(iv.lo.reciprocal());
      }
    }
    o = this.#other(o, "divide");
    return this.multiply(reciprocal(o));
  }
  pow(n) {
    n = Number(typeof n === "object" ? toQ(n).toString() : n);
    if (!Number.isInteger(n))
      refuse("bad-exponent", `pow needs an integer exponent; use exp(a·log(f)) for ${n}`);
    if (n < 0)
      return reciprocal(this).pow(-n);
    let result = TaylorModel.constant(this.domain, ONE3, { order: this.order, bits: this.bits });
    let base = this;
    while (n > 0) {
      if (n & 1)
        result = result.multiply(base);
      n >>= 1;
      if (n)
        base = base.multiply(base);
    }
    return result;
  }
  integrate() {
    const P = antiderivative(this.coeffs);
    const rem = this.rem.mul(this.domain.t);
    return new TaylorModel({
      domain: this.domain,
      coeffs: P,
      rem,
      order: this.order,
      bits: this.bits,
      notes: [...this.notes, "integrate"],
      assumed: this.assumed
    });
  }
  integral(a = this.domain.lo, b = this.domain.hi) {
    a = toQ(a);
    b = toQ(b);
    for (const v of [a, b]) {
      if (!this.domain.contains(v))
        refuse("outside-domain", `integration limit ${v} is outside ${this.domain}`);
    }
    const P = antiderivative(this.coeffs);
    const c = this.domain.centre;
    const exact = evaluate3(P, b.subtract(c)).subtract(evaluate3(P, a.subtract(c)));
    return Iv.point(exact).add(this.rem.scale(b.subtract(a))).toRationalInterval();
  }
  derivative() {
    if (!(this.rem.isPoint && isZero3(this.rem.lo))) {
      refuse("derivative-of-model", "the remainder of a Taylor model does not bound the derivative's error; build a model of f' from its formula instead");
    }
    return new TaylorModel({
      domain: this.domain,
      coeffs: derivative2(this.coeffs),
      order: this.order,
      bits: this.bits,
      notes: [...this.notes, "derivative"],
      assumed: this.assumed
    });
  }
  describe() {
    const lines = [
      `Taylor model on ${this.domain}`,
      `  order ${this.order}, degree ${this.degree}, ${this.bits} bits`,
      `  remainder ${fmtIv(this.rem)} (width ${fmtQ(this.rem.width)})`,
      `  built from: ${this.notes.join(", ") || "—"}`
    ];
    if (this.assumed)
      lines.push("  note: uses an assumed bound supplied by the caller (not proven by the library)");
    return lines.join(`
`);
  }
  toString() {
    const c = this.domain.centre;
    const v = isZero3(c) ? "x" : `(x - ${c})`;
    const terms = this.coeffs.map((a, j) => isZero3(a) ? null : j === 0 ? fmtQ(a) : `${fmtQ(a)}·${v}${j > 1 ? "^" + j : ""}`).filter(Boolean);
    return `${terms.join(" + ") || "0"} + ${fmtIv(this.rem)}`;
  }
  toJSON() {
    return {
      type: "TaylorModel",
      domain: this.domain.toJSON(),
      order: this.order,
      coefficients: this.coeffs.map(String),
      remainder: [this.rem.lo.toString(), this.rem.hi.toString()],
      notes: this.notes,
      assumed: this.assumed
    };
  }
}
var TM = TaylorModel;
function settings(opts = {}) {
  return { order: opts.order ?? DEFAULTS.order, bits: opts.bits ?? DEFAULTS.bits };
}
function fmtQ(q, digits = 8) {
  if (q.denominator === 1n || q.toString().length <= 16)
    return q.toString();
  const n = q.toNumber();
  return Number.isFinite(n) && n !== 0 ? n.toPrecision(digits) : q.toDecimal(digits);
}
function fmtIv(iv) {
  if (iv.isPoint)
    return `[${fmtQ(iv.lo)}]`;
  return `[${fmtQ(iv.lo)}, ${fmtQ(iv.hi)}]`;
}
// ../../shelf/analytic/src/series.js
function series(domain, spec = {}) {
  const D = Domain(domain, spec.centre !== undefined ? { centre: spec.centre } : undefined);
  const { order, bits } = settings(spec);
  const p = spec.degree ?? order;
  const coef = typeof spec.coefficient === "function" ? (k) => toQ(spec.coefficient(k)) : Array.isArray(spec.coefficients) ? (k) => k < spec.coefficients.length ? toQ(spec.coefficients[k]) : ZERO4 : refuse("bad-series", "series needs coefficient: k => a_k or coefficients: [...]");
  const a = [];
  for (let k = 0;k <= p; k++)
    a.push(coef(k));
  const r = D.radius;
  const t = D.t;
  const rule = spec.rule ?? (Array.isArray(spec.coefficients) && spec.coefficients.length <= p + 1 ? "exact" : null);
  const look = spec.lookahead ?? 32;
  let rem;
  let assumed = false;
  let note;
  switch (rule) {
    case "exact": {
      rem = Iv.point(ZERO4);
      note = "polynomial";
      break;
    }
    case "lagrange": {
      if (spec.M === undefined)
        refuse("bad-series", "Lagrange rule needs M ≥ max |f^(p+1)| on the domain");
      const M = toQ(spec.M).abs();
      rem = Iv.sym(M.multiply(r.pow(p + 1)).divide(new Rational2(factorial(p + 1))));
      assumed = !spec.proven;
      note = `series (Lagrange, M = ${M})`;
      break;
    }
    case "ratio": {
      if (spec.q === undefined)
        refuse("bad-series", "ratio rule needs q < 1 with |a_{k+1}|·r ≤ q·|a_k| for k > p");
      const q = toQ(spec.q);
      if (!(ge(q, ZERO4) && lt(q, ONE3)))
        refuse("hypothesis", `ratio rule needs 0 ≤ q < 1, got ${q}`);
      let prev = coef(p + 1);
      for (let k = p + 2;k <= p + 1 + look; k++) {
        const next = coef(k);
        if (gt(next.abs().multiply(r), q.multiply(prev.abs()))) {
          refuse("hypothesis", `ratio rule fails at k = ${k - 1}: |a_${k}|·r > q·|a_${k - 1}| on this domain`, { k });
        }
        prev = next;
      }
      const first = coef(p + 1).abs().multiply(r.pow(p + 1));
      rem = Iv.sym(first.divide(ONE3.subtract(q)));
      assumed = !spec.proven;
      note = `series (ratio tail, q = ${q}, checked ${look} terms)`;
      break;
    }
    case "alternating": {
      const tail = [];
      for (let k = p + 1;k <= p + 1 + look; k++)
        tail.push(coef(k));
      const signs = tail.map(sign3);
      if (signs.some((s) => s === 0))
        refuse("hypothesis", "alternating rule needs nonzero tail coefficients");
      if (gt(t.hi, ZERO4) && !signs.every((s, i) => i === 0 || s === -signs[i - 1])) {
        refuse("hypothesis", "alternating rule fails for x > centre: tail coefficients do not alternate in sign");
      }
      if (lt(t.lo, ZERO4) && !signs.every((s) => s === signs[0])) {
        refuse("hypothesis", "alternating rule fails for x < centre: tail terms a_k (x−c)^k do not alternate");
      }
      for (let i = 1;i < tail.length; i++) {
        if (gt(tail[i].abs().multiply(r), tail[i - 1].abs())) {
          refuse("hypothesis", `alternating rule fails: terms grow at k = ${p + 1 + i} on this domain`);
        }
      }
      const first = Iv.point(tail[0]).mul(t.pow(p + 1));
      rem = first.hull(Iv.point(ZERO4));
      assumed = !spec.proven;
      note = `series (alternating, checked ${look} terms)`;
      break;
    }
    case "explicit": {
      if (spec.error === undefined)
        refuse("bad-series", "explicit rule needs error: an interval or bound for the tail");
      const e = Iv.from(spec.error);
      rem = e.isPoint ? Iv.sym(e.lo) : e;
      assumed = true;
      note = "series (explicit error, assumed)";
      break;
    }
    default:
      refuse("bad-series", `unknown or missing rule "${rule}": use lagrange, ratio, alternating or explicit`);
  }
  return new TaylorModel({ domain: D, coeffs: a, rem, order, bits, notes: [note], assumed });
}
// ../../shelf/analytic/src/special.js
var RN = (n, d = 1n) => new Rational2(BigInt(n), BigInt(d));
var pow22 = (k) => k >= 0 ? new Rational2(1n << BigInt(k)) : new Rational2(1n, 1n << BigInt(-k));
var BERN = [ONE3, RN(-1, 2)];
function bernoulli(m) {
  while (BERN.length <= m) {
    const n = BERN.length;
    let s = ZERO4;
    let c = 1n;
    for (let k = 0;k < n; k++) {
      s = s.add(new Rational2(c).multiply(BERN[k]));
      c = c * BigInt(n + 1 - k) / BigInt(k + 1);
    }
    BERN.push(s.divide(RN(n + 1)).negate());
  }
  return BERN[m];
}
var FACT = [1n];
var fact = (n) => {
  while (FACT.length <= n)
    FACT.push(FACT[FACT.length - 1] * BigInt(FACT.length));
  return FACT[n];
};
var isInteger = (q) => q.denominator === 1n;
function shiftTo(q, bits, m = 0) {
  const need = RN(Math.ceil(bits / 8) + 6 + 2 * m);
  if (!lt(q, need))
    return 0;
  const gap = need.subtract(q);
  const whole = gap.numerator / gap.denominator;
  return Number(gap.numerator % gap.denominator === 0n ? whole : whole + 1n);
}
function noPole(q, name) {
  if (isInteger(q) && q.numerator <= 0n)
    refuse("pole", `${name} has a pole at ${q}`);
}
function stirling(y, wp) {
  const pi = piIv(wp);
  const half = new Iv(logPoint(pi.lo.multiply(TWO), wp).lo, logPoint(pi.hi.multiply(TWO), wp).hi).scale(HALF);
  let s = logPoint(y, wp).scale(y.subtract(HALF)).sub(Iv.point(y)).add(half);
  const y2 = y.multiply(y);
  let ypow = y;
  const eps = pow22(-wp);
  for (let k = 1;; k++) {
    const term = bernoulli(2 * k).divide(RN(2 * k * (2 * k - 1)).multiply(ypow));
    if (le(term.abs(), eps) || k > 300) {
      const t = term.abs();
      return s.add(new Iv(t.negate(), t)).roundOut(wp, 6000);
    }
    s = s.add(Iv.point(term)).roundOut(wp + 8, 6000);
    ypow = ypow.multiply(y2);
  }
}
function lgammaPoint(q, bits = 96) {
  if (!gt(q, ZERO4))
    refuse("domain", `lgamma needs a positive argument, got ${q}`);
  if (isInteger(q) && q.numerator <= 2n)
    return Iv.point(ZERO4);
  const wp = bits + 40;
  const N = shiftTo(q, bits);
  let prod = ONE3;
  for (let j = 0;j < N; j++)
    prod = prod.multiply(q.add(RN(j)));
  const L = stirling(q.add(RN(N)), wp);
  return (N ? L.sub(logPoint(prod, wp)) : L).roundOut(bits + 4, 6000);
}
function gammaPoint(q, bits = 96) {
  noPole(q, "gamma");
  if (isInteger(q) && q.numerator <= 2000n)
    return Iv.point(new Rational2(fact(Number(q.numerator) - 1)));
  const wp = bits + 40;
  const N = shiftTo(q, bits);
  let prod = ONE3;
  for (let j = 0;j < N; j++)
    prod = prod.multiply(q.add(RN(j)));
  const L = stirling(q.add(RN(N)), wp);
  const G = new Iv(expPoint(L.lo, wp).lo, expPoint(L.hi, wp).hi);
  return G.scale(prod.reciprocal()).roundOut(bits + 4, 6000);
}
function polygammaPoint(m, q, bits = 96) {
  noPole(q, m === 0 ? "digamma" : "polygamma");
  const wp = bits + 40;
  const N = shiftTo(q, bits, m);
  const y = q.add(RN(N));
  const eps = pow22(-wp - 8 * m);
  const y2 = y.multiply(y);
  let s;
  let ypow;
  if (m === 0) {
    s = logPoint(y, wp).sub(Iv.point(y.multiply(TWO).reciprocal()));
    ypow = y2;
  } else {
    const ym = y.pow(m);
    s = Iv.point(new Rational2(fact(m - 1)).divide(ym).add(new Rational2(fact(m)).divide(ym.multiply(y).multiply(TWO))));
    ypow = ym.multiply(y2);
  }
  for (let k = 1;; k++) {
    const term = m === 0 ? bernoulli(2 * k).divide(RN(2 * k).multiply(ypow)).negate() : bernoulli(2 * k).multiply(new Rational2(fact(2 * k + m - 1), fact(2 * k))).divide(ypow);
    if (le(term.abs(), eps) || k > 300) {
      const t = term.abs();
      s = s.add(new Iv(t.negate(), t));
      break;
    }
    s = s.add(Iv.point(term)).roundOut(wp + 8, 6000);
    ypow = ypow.multiply(y2);
  }
  if (m > 0 && m % 2 === 0)
    s = s.neg();
  if (N) {
    let acc = Iv.point(ZERO4);
    for (let j = 0;j < N; j++)
      acc = acc.add(Iv.point(q.add(RN(j)).pow(m + 1).reciprocal())).roundOut(wp + 8, 6000);
    const c = new Rational2(m % 2 === 0 ? -fact(m) : fact(m));
    s = s.add(acc.scale(c));
  }
  return s.roundOut(bits + 4, 6000);
}
var fixed = (r, W) => {
  const n = r.numerator << W;
  const d = r.denominator;
  let lo = n / d;
  if (n < 0n && n % d !== 0n)
    lo -= 1n;
  return [lo, n % d === 0n ? lo : lo + 1n];
};
var cdiv2 = (n, d) => n % d === 0n ? n / d : n / d + 1n;
function besselJPoint(n, q, bits = 96) {
  if (!Number.isInteger(n))
    refuse("bad-order", "besselJ needs an integer order");
  if (n < 0) {
    const r = besselJPoint(-n, q, bits);
    return n % 2 === 0 ? r : r.neg();
  }
  if (q.numerator === 0n)
    return Iv.point(n === 0 ? ONE3 : ZERO4);
  const x = q.abs();
  if (gt(x, RN(4096)))
    refuse("too-large", "besselJ is only enclosed for |x| ≤ 4096");
  const W = BigInt(bits + 40 + Math.ceil(1.45 * x.toNumber()));
  const UNIT = 1n << W;
  const [hl, hh] = fixed(x.multiply(x).divide(RN(4)), W);
  let [tl, th] = fixed(x.divide(TWO).pow(n).divide(new Rational2(fact(n))), W);
  let lo = tl;
  let hi = th;
  for (let k = 1;; k++) {
    const d = BigInt(k) * BigInt(k + n);
    tl = tl * hl / (d << W);
    th = cdiv2(th * hh, d << W);
    if (k % 2) {
      lo -= th;
      hi -= tl;
    } else {
      lo += tl;
      hi += th;
    }
    if (th <= 1n && hh * 2n < d * UNIT)
      break;
  }
  let out = new Iv(new Rational2(lo - 4n, UNIT), new Rational2(hi + 4n, UNIT));
  if (q.numerator < 0n && n % 2)
    out = out.neg();
  return out.intersect(new Iv(RN(-1), ONE3)).roundOut(bits + 4, 6000);
}
function siPoint(q, bits = 96) {
  if (q.numerator === 0n)
    return Iv.point(ZERO4);
  const x = q.abs();
  if (gt(x, RN(4096)))
    refuse("too-large", "Si is only enclosed for |x| ≤ 4096");
  const W = BigInt(bits + 40 + Math.ceil(1.45 * x.toNumber()));
  const UNIT = 1n << W;
  const [yl, yh] = fixed(x.multiply(x), W);
  let [pl, ph] = fixed(x, W);
  let lo = pl;
  let hi = ph;
  for (let k = 1;; k++) {
    const d = BigInt(2 * k) * BigInt(2 * k + 1);
    pl = pl * yl / (d << W);
    ph = cdiv2(ph * yh, d << W);
    const tl = pl / BigInt(2 * k + 1);
    const th = cdiv2(ph, BigInt(2 * k + 1));
    if (k % 2) {
      lo -= th;
      hi -= tl;
    } else {
      lo += tl;
      hi += th;
    }
    if (ph <= 1n && yh * 2n < d * UNIT)
      break;
  }
  const out = new Iv(new Rational2(lo - 4n, UNIT), new Rational2(hi + 4n, UNIT));
  return (q.numerator < 0n ? out.neg() : out).roundOut(bits + 4, 6000);
}
function fresnelPoint(q, bits = 96) {
  if (q.numerator === 0n)
    return { S: Iv.point(ZERO4), C: Iv.point(ZERO4) };
  const x = q.abs();
  const zf = Math.PI / 2 * x.toNumber() ** 2;
  if (zf > 3000)
    refuse("too-large", "the Fresnel integrals are only enclosed for |x| ≤ 43");
  const Wn = bits + 40 + Math.ceil(1.45 * zf);
  const W = BigInt(Wn);
  const UNIT = 1n << W;
  const z = piIv(Wn + 8).scale(x.multiply(x).divide(TWO));
  const zl = fixed(z.lo, W)[0];
  const zh = fixed(z.hi, W)[1];
  let ql = UNIT;
  let qh = UNIT;
  const sum = { C: [UNIT, UNIT], S: [0n, 0n] };
  for (let j = 1;; j++) {
    ql = ql * zl / (BigInt(j) << W);
    qh = cdiv2(qh * zh, BigInt(j) << W);
    const tl = ql / BigInt(2 * j + 1);
    const th = cdiv2(qh, BigInt(2 * j + 1));
    const target = j % 2 ? sum.S : sum.C;
    if ((j >> 1) % 2) {
      target[0] -= th;
      target[1] -= tl;
    } else {
      target[0] += tl;
      target[1] += th;
    }
    if (qh <= 1n && zh * 2n < BigInt(j) * UNIT)
      break;
  }
  const finish = ([lo, hi]) => {
    const iv = new Iv(new Rational2(lo - 8n, UNIT), new Rational2(hi + 8n, UNIT)).scale(x);
    return (q.numerator < 0n ? iv.neg() : iv).roundOut(bits + 4, 6000);
  };
  return { S: finish(sum.S), C: finish(sum.C) };
}
function sameGap(v, name) {
  if (le(v.lo, ZERO4)) {
    const n = v.lo.numerator / v.lo.denominator;
    if (le(new Rational2(n), v.hi) && n <= 0n)
      refuse("pole", `${name} has a pole in ${v}`);
  }
}
function polygammaIv(m, v, bits = 96) {
  if (v.isPoint)
    return polygammaPoint(m, v.lo, bits);
  if (m === 0) {
    sameGap(v, "digamma");
    return new Iv(polygammaPoint(0, v.lo, bits).lo, polygammaPoint(0, v.hi, bits).hi);
  }
  if (!gt(v.lo, ZERO4))
    refuse("domain", "polygamma over an interval needs positive arguments");
  const a = polygammaPoint(m, v.lo, bits);
  const b = polygammaPoint(m, v.hi, bits);
  return a.hull(b);
}
var MIN_GAMMA = new Rational2(8856031944n, 10000000000n);
function gammaIv(v, bits = 96) {
  if (v.isPoint)
    return gammaPoint(v.lo, bits);
  sameGap(v, "gamma");
  const a = gammaPoint(v.lo, bits);
  const b = gammaPoint(v.hi, bits);
  const M = max(a.mag, b.mag);
  const positive = gt(a.lo, ZERO4);
  let ends = positive ? new Iv(ZERO4, M) : new Iv(M.negate(), ZERO4);
  if (gt(v.lo, ZERO4))
    ends = new Iv(MIN_GAMMA, max(M, MIN_GAMMA));
  const slope = ends.mul(polygammaIv(0, v, bits));
  const mid = v.mid;
  const mean = gammaPoint(mid, bits).add(slope.mul(new Iv(v.lo.subtract(mid), v.hi.subtract(mid))));
  return (mean.intersect(ends) ?? ends).roundOut(bits + 4, 6000);
}
function lgammaIv(v, bits = 96) {
  if (v.isPoint)
    return lgammaPoint(v.lo, bits);
  if (!gt(v.lo, ZERO4))
    refuse("domain", `lgamma needs positive arguments, got ${v}`);
  const a = lgammaPoint(v.lo, bits);
  const b = lgammaPoint(v.hi, bits);
  const mid = v.mid;
  const mean = lgammaPoint(mid, bits).add(polygammaIv(0, v, bits).mul(new Iv(v.lo.subtract(mid), v.hi.subtract(mid))));
  const top = max(a.hi, b.hi);
  return new Iv(mean.lo, lt(mean.hi, top) ? mean.hi : top).roundOut(bits + 4, 6000);
}
function lipschitz(point, bound) {
  return (v, bits = 96) => {
    if (v.isPoint)
      return point(v.lo, bits);
    const r = v.rad;
    const c = point(v.mid, bits);
    const iv = new Iv(c.lo.subtract(r), c.hi.add(r));
    return (iv.intersect(new Iv(bound.negate(), bound)) ?? iv).roundOut(bits + 4, 6000);
  };
}
var besselJIv = (n, v, bits) => lipschitz((q, b) => besselJPoint(n, q, b), ONE3)(v, bits);
var siIv = lipschitz(siPoint, RN(1852, 1000));
var fresnelSIv = lipschitz((q, b) => fresnelPoint(q, b).S, RN(72, 100));
var fresnelCIv = lipschitz((q, b) => fresnelPoint(q, b).C, RN(78, 100));
var floorD = (q, b) => floorDyadic(q, b);
var ceilD = (q, b) => ceilDyadic(q, b);
var UNIT = new Iv(ZERO4, ONE3);
var expIv = (v, wp) => new Iv(expPoint(v.lo, wp).lo, expPoint(v.hi, wp).hi);
function positiveSeries(first, ratio, settled, wp, grow) {
  const b = wp + 16 + grow;
  const eps = pow22(-wp);
  let lo = first;
  let hi = first;
  let sumLo = first;
  let sumHi = first;
  for (let n = 1;; n++) {
    if (n > 2000000)
      refuse("budget", "series did not converge within the term budget");
    const rho = settled(n);
    if (rho !== null) {
      const tail = hi.multiply(rho).divide(ONE3.subtract(rho));
      if (le(tail, eps))
        return new Iv(sumLo, sumHi.add(ceilD(tail, b)));
    }
    const r = ratio(n);
    lo = floorD(lo.multiply(r), b);
    hi = ceilD(hi.multiply(r), b);
    sumLo = sumLo.add(lo);
    sumHi = sumHi.add(hi);
  }
}
function gammaPPoint(a, x, bits = 96) {
  if (!gt(a, ZERO4))
    refuse("domain", `the incomplete gamma function needs a positive shape, got ${a}`);
  if (lt(x, ZERO4))
    refuse("domain", `the incomplete gamma function needs x ≥ 0, got ${x}`);
  if (x.numerator === 0n)
    return Iv.point(ZERO4);
  const af = a.toNumber();
  const xf = x.toNumber();
  if (xf > af + 1) {
    const est = ((af - 1) * Math.log(xf) - xf - lgammaFloat(af) + Math.log(xf / (xf - af + 1))) / Math.LN2;
    if (est < -(bits + 12)) {
      const lead = logPoint(x, 64).scale(a.subtract(ONE3)).sub(Iv.point(x)).sub(lgammaPoint(a, 64));
      const factor = x.divide(x.subtract(a).add(ONE3));
      const bound = expIv(lead, 64).scale(factor);
      if (le(bound.hi, pow22(-(bits + 6))))
        return new Iv(ONE3.subtract(bound.hi), ONE3).roundOut(bits + 4, 6000);
    }
  }
  const grow = Math.max(0, Math.ceil(xf * 1.4427)) + 2;
  const wp = bits + 40 + Math.max(0, Math.ceil(Math.log2(af + 1)));
  const sum = positiveSeries(a.reciprocal(), (n) => x.divide(a.add(RN(n))), (n) => {
    const r = x.divide(a.add(RN(n)));
    return lt(r, ONE3) ? r : null;
  }, wp, grow);
  const lead = logPoint(x, wp).scale(a).sub(Iv.point(x)).sub(lgammaPoint(a, wp));
  return (expIv(lead, wp).mul(sum).intersect(UNIT) ?? UNIT).roundOut(bits + 4, 6000);
}
function betaIPoint(x, a, b, bits = 96) {
  if (!gt(a, ZERO4) || !gt(b, ZERO4))
    refuse("domain", `the incomplete beta function needs positive parameters, got ${a} and ${b}`);
  if (lt(x, ZERO4) || gt(x, ONE3))
    refuse("domain", `the incomplete beta function needs 0 ≤ x ≤ 1, got ${x}`);
  if (x.numerator === 0n)
    return Iv.point(ZERO4);
  if (x.compareTo(ONE3) === 0)
    return Iv.point(ONE3);
  if (gt(x, HALF)) {
    const other = betaIPoint(ONE3.subtract(x), b, a, bits);
    return new Iv(ONE3.subtract(other.hi), ONE3.subtract(other.lo));
  }
  const ab = a.add(b);
  const ratio = (n) => x.multiply(ab.add(RN(n - 1))).divide(a.add(RN(n)));
  const [af, bf, xf] = [a.toNumber(), b.toNumber(), x.toNumber()];
  let climb = 0;
  let top = 0;
  for (let n = 1;n < 5000000; n++) {
    const r = xf * (af + bf + n - 1) / (af + n);
    if (r <= 1)
      break;
    climb += Math.log2(r);
    top = Math.max(top, climb);
  }
  const grow = Math.ceil(top) + 2;
  const wp = bits + 40;
  const bLarge = gt(b, ONE3);
  const sum = positiveSeries(ONE3, ratio, (n) => {
    const next = ratio(n + 1);
    const rho = bLarge ? next : max(next, x);
    return lt(rho, ONE3) ? rho : null;
  }, wp, grow);
  const lnB = lgammaPoint(a, wp).add(lgammaPoint(b, wp)).sub(lgammaPoint(ab, wp));
  const lead = logPoint(x, wp).scale(a).add(logPoint(ONE3.subtract(x), wp).scale(b)).sub(lnB);
  return (expIv(lead, wp).scale(a.reciprocal()).mul(sum).intersect(UNIT) ?? UNIT).roundOut(bits + 4, 6000);
}
var LANCZOS = [0.9999999999998099, 676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 0.000009984369578019572, 0.00000015056327351493116];
function gammaFloat(x) {
  if (x < 0.5)
    return Math.PI / (Math.sin(Math.PI * x) * gammaFloat(1 - x));
  if (Number.isInteger(x) && x <= 171) {
    let r = 1;
    for (let k = 2;k < x; k++)
      r *= k;
    return r;
  }
  const y = x - 1;
  let a = LANCZOS[0];
  for (let i = 1;i < 9; i++)
    a += LANCZOS[i] / (y + i);
  const t = y + 7.5;
  return Math.sqrt(2 * Math.PI) * t ** (y + 0.5) * Math.exp(-t) * a;
}
function lgammaFloat(x) {
  if (!(x > 0))
    return NaN;
  if (x < 0.5)
    return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgammaFloat(1 - x);
  const y = x - 1;
  let a = LANCZOS[0];
  for (let i = 1;i < 9; i++)
    a += LANCZOS[i] / (y + i);
  const t = y + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (y + 0.5) * Math.log(t) - t + Math.log(a);
}
function digammaFloat(x) {
  if (Number.isInteger(x) && x <= 0)
    return NaN;
  let s = 0;
  while (x < 8) {
    s -= 1 / x;
    x += 1;
  }
  const i = 1 / (x * x);
  return s + Math.log(x) - 0.5 / x - i * (1 / 12 - i * (1 / 120 - i * (1 / 252 - i * (1 / 240 - i / 132))));
}
function trigammaFloat(x) {
  if (Number.isInteger(x) && x <= 0)
    return NaN;
  let s = 0;
  while (x < 8) {
    s += 1 / (x * x);
    x += 1;
  }
  const i = 1 / (x * x);
  return s + 1 / x + i / 2 + i / x * (1 / 6 - i * (1 / 30 - i * (1 / 42 - i * (1 / 30 - i * 5 / 66))));
}
function besselJFloat(n, x) {
  const N = 2 * Math.ceil(Math.abs(x)) + 2 * Math.abs(n) + 48;
  let s = 0;
  for (let k = 0;k < N; k++) {
    const t = 2 * Math.PI * k / N;
    s += Math.cos(n * t - x * Math.sin(t));
  }
  return s / N;
}
var GX = [0.1834346424956498, 0.525532409916329, 0.7966664774136267, 0.9602898564975363];
var GW = [0.362683783378362, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
function gauss(g, a, b, panels) {
  const h = (b - a) / panels;
  let s = 0;
  for (let k = 0;k < panels; k++) {
    const m = a + (k + 0.5) * h;
    for (let i = 0;i < 4; i++)
      s += GW[i] * (g(m - GX[i] * h / 2) + g(m + GX[i] * h / 2));
  }
  return s * h / 2;
}
var siFloat = (x) => gauss((t) => t === 0 ? 1 : Math.sin(t) / t, 0, x, Math.ceil(Math.abs(x) / 2) + 1);
var fresnelSFloat = (x) => gauss((t) => Math.sin(Math.PI * t * t / 2), 0, x, Math.ceil(x * x) + 2);
var fresnelCFloat = (x) => gauss((t) => Math.cos(Math.PI * t * t / 2), 0, x, Math.ceil(x * x) + 2);

// ../../shelf/analytic/src/enclose.js
var out = (iv) => iv.toRationalInterval();
function monotone(pointFn, check) {
  return (x, bits = 96) => {
    const v = Iv.from(x);
    if (check)
      check(v);
    if (v.isPoint)
      return out(pointFn(v.lo, bits));
    return out(new Iv(pointFn(v.lo, bits).lo, pointFn(v.hi, bits).hi));
  };
}
var enclose = {
  exp: monotone(expPoint),
  log: monotone(logPoint, (v) => {
    if (le(v.lo, ZERO4))
      refuse("domain", `log needs positive arguments, got ${v}`);
  }),
  sqrt: monotone(sqrtPoint, (v) => {
    if (lt(v.lo, ZERO4))
      refuse("domain", `sqrt needs non-negative arguments, got ${v}`);
  }),
  atan: monotone(atanPoint),
  sin(x, bits = 96) {
    const v = Iv.from(x);
    if (v.isPoint)
      return out(sinCosPoint(v.lo, bits).sin);
    if (gt(v.width, rat(6)))
      return out(new Iv(rat(-1), ONE3));
    return pieces(v, bits, sin, new Iv(rat(-1), ONE3));
  },
  cos(x, bits = 96) {
    const v = Iv.from(x);
    if (v.isPoint)
      return out(sinCosPoint(v.lo, bits).cos);
    if (gt(v.width, rat(6)))
      return out(new Iv(rat(-1), ONE3));
    return pieces(v, bits, cos, new Iv(rat(-1), ONE3));
  },
  tan(x, bits = 96) {
    const v = Iv.from(x);
    if (v.isPoint) {
      const { sin, cos } = sinCosPoint(v.lo, bits + 8);
      return out(sin.div(cos).roundOut(bits + 4));
    }
    return pieces(v, bits, tan);
  }
};
var unitCheck = (name) => (v) => {
  if (lt(v.lo, rat(-1)) || gt(v.hi, ONE3))
    refuse("domain", `${name} needs arguments in [-1, 1], got ${v}`);
};
enclose.asin = monotone(asinPoint, unitCheck("asin"));
enclose.acos = (x, bits = 96) => {
  const v = Iv.from(x);
  unitCheck("acos")(v);
  return out(v.isPoint ? acosPoint(v.lo, bits) : new Iv(acosPoint(v.hi, bits).lo, acosPoint(v.lo, bits).hi));
};
enclose.cbrt = monotone((q, bits) => rootPoint(q, 3, bits));
enclose.erf = monotone(erfPoint);
enclose.gamma = (x, bits = 96) => out(gammaIv(Iv.from(x), bits));
enclose.lgamma = (x, bits = 96) => out(lgammaIv(Iv.from(x), bits));
enclose.digamma = (x, bits = 96) => out(polygammaIv(0, Iv.from(x), bits));
enclose.polygamma = (m, x, bits = 96) => out(polygammaIv(m, Iv.from(x), bits));
enclose.beta = (a, b, bits = 96) => {
  const A = Iv.from(a);
  const B = Iv.from(b);
  return out(gammaIv(A, bits + 8).mul(gammaIv(B, bits + 8)).div(gammaIv(A.add(B), bits + 8)).roundOut(bits + 4));
};
var pointOnly = (v, name, what) => {
  const iv = Iv.from(v);
  if (!iv.isPoint)
    refuse("unsupported", `${name} takes ${what} as an exact number, not an interval`);
  return iv.lo;
};
enclose.gammaP = (a, x, bits = 96) => {
  const A = pointOnly(a, "gammaP", "the shape a");
  const v = Iv.from(x);
  return out(v.isPoint ? gammaPPoint(A, v.lo, bits) : new Iv(gammaPPoint(A, v.lo, bits).lo, gammaPPoint(A, v.hi, bits).hi));
};
enclose.gammaQ = (a, x, bits = 96) => {
  const p = enclose.gammaP(a, x, bits);
  return new RationalInterval2(ONE3.subtract(p.high), ONE3.subtract(p.low));
};
enclose.betaI = (x, a, b, bits = 96) => {
  const A = pointOnly(a, "betaI", "the parameter a");
  const B = pointOnly(b, "betaI", "the parameter b");
  const v = Iv.from(x);
  return out(v.isPoint ? betaIPoint(v.lo, A, B, bits) : new Iv(betaIPoint(v.lo, A, B, bits).lo, betaIPoint(v.hi, A, B, bits).hi));
};
enclose.besselJ = (n, x, bits = 96) => out(besselJIv(n, Iv.from(x), bits));
enclose.Si = (x, bits = 96) => out(siIv(Iv.from(x), bits));
enclose.fresnelS = (x, bits = 96) => out(fresnelSIv(Iv.from(x), bits));
enclose.fresnelC = (x, bits = 96) => out(fresnelCIv(Iv.from(x), bits));
enclose.erfc = (x, bits = 96) => {
  const v = Iv.from(x);
  return out(Iv.point(ONE3).sub(new Iv(erfPoint(v.lo, bits).lo, erfPoint(v.hi, bits).hi)));
};
enclose.log1p = (x, bits = 96) => enclose.log(Iv.from(x).add(ONE3), bits);
enclose.sinh = (x, bits = 96) => {
  const v = Iv.from(x);
  const f = (q) => {
    const e = expPoint(q, bits + 8);
    return e.sub(e.recip()).scale(HALF);
  };
  return out(v.isPoint ? f(v.lo).roundOut(bits + 4) : new Iv(f(v.lo).lo, f(v.hi).hi));
};
enclose.cosh = (x, bits = 96) => {
  const v = Iv.from(x);
  const f = (q) => {
    const e = expPoint(q, bits + 8);
    return e.add(e.recip()).scale(HALF);
  };
  if (v.isPoint)
    return out(f(v.lo).roundOut(bits + 4));
  const a = f(v.lo);
  const b = f(v.hi);
  const lo = v.containsZero() ? ONE3 : lt(a.lo, b.lo) ? a.lo : b.lo;
  return out(new Iv(lo, gt(a.hi, b.hi) ? a.hi : b.hi));
};
enclose.tanh = (x, bits = 96) => {
  const v = Iv.from(x);
  const f = (q) => {
    const e = expPoint(q.multiply(TWO), bits + 8);
    return e.sub(ONE3).div(e.add(ONE3));
  };
  return out(v.isPoint ? f(v.lo).roundOut(bits + 4) : new Iv(f(v.lo).lo, f(v.hi).hi));
};
function pieces(v, bits, fn, clamp) {
  const n = Math.max(1, Math.min(64, Math.ceil(v.width.multiply(TWO).toNumber())));
  const step = v.width.divide(new Rational2(BigInt(n)));
  let acc = null;
  for (let i = 0;i < n; i++) {
    const a = v.lo.add(step.multiply(new Rational2(BigInt(i))));
    const b = i === n - 1 ? v.hi : a.add(step);
    const m = fn(TaylorModel.x(Domain(new Iv(a, b)), { order: 10, bits }));
    const r = m.bound(6);
    acc = acc ? acc.hull(r) : r;
  }
  if (clamp)
    acc = acc.intersect(clamp) ?? acc;
  return out(acc.roundOut(bits + 4));
}
var constants = {
  pi: (bits = 96) => out(piIv(bits)),
  e: (bits = 96) => out(expPoint(ONE3, bits))
};
// ../../shelf/analytic/src/expr.js
var num = (value) => ({ type: "num", value: toRational(value) });
var v = (name) => ({ type: "var", name });
var op = (o, ...args) => ({ type: "op", op: o, args });
var call = (name, ...args) => ({ type: "call", name, args });
function toRational(value) {
  if (value instanceof Rational2)
    return value;
  if (typeof value === "bigint")
    return new Rational2(value);
  if (typeof value === "number") {
    if (!Number.isFinite(value))
      throw new RangeError(`not a finite number: ${value}`);
    return parseDecimalString(String(value));
  }
  if (typeof value === "string")
    return parseDecimalString(value.trim());
  if (value && typeof value.numerator === "bigint")
    return new Rational2(value.numerator, value.denominator);
  throw new TypeError(`cannot read ${value} as a rational`);
}
function parseDecimalString(s) {
  const frac = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(s);
  if (frac)
    return new Rational2(BigInt(frac[1]), BigInt(frac[2]));
  const m = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(s);
  if (!m || m[2] === "" && (m[3] ?? "") === "")
    throw new SyntaxError(`not a number: ${s}`);
  const digits = (m[2] || "0") + (m[3] ?? "");
  let n = BigInt(digits) * (m[1] === "-" ? -1n : 1n);
  let d = 10n ** BigInt((m[3] ?? "").length);
  const e = m[4] ? Number(m[4]) : 0;
  if (e > 0)
    n *= 10n ** BigInt(e);
  else if (e < 0)
    d *= 10n ** BigInt(-e);
  return new Rational2(n, d);
}
var FUNCTIONS = new Set([
  "sin",
  "cos",
  "tan",
  "exp",
  "ln",
  "log",
  "sqrt",
  "abs",
  "min",
  "max",
  "atan",
  "log1p",
  "sinh",
  "cosh",
  "tanh",
  "asin",
  "acos",
  "cbrt",
  "erf",
  "gamma",
  "lgamma",
  "digamma",
  "trigamma",
  "beta",
  "besselJ",
  "Si",
  "fresnelS",
  "fresnelC",
  "erfc",
  "heaviside",
  "dirac"
]);
var BINARY = new Set(["min", "max", "beta", "besselJ"]);
function specialCall(name, args, text) {
  if (BINARY.has(name) !== (args.length === 2))
    throw new SyntaxError(`${name} takes ${BINARY.has(name) ? "two arguments" : "one argument"} in ${text}`);
  if (name === "erfc")
    return op("-", num(1), call("erf", args[0]));
  if (name === "beta")
    return op("/", op("*", call("gamma", args[0]), call("gamma", args[1])), call("gamma", op("+", args[0], args[1])));
  if (name === "besselJ") {
    const n = constantRational(args[0]);
    if (n === null || n.denominator !== 1n)
      throw new SyntaxError(`besselJ(n, x) needs a whole number n in ${text}`);
    return call("besselJ", num(n), args[1]);
  }
  return call(name, ...args);
}
var ALIASES = { arcsin: "asin", arccos: "acos", arctan: "atan", arcsinh: "asinh", arccosh: "acosh", arctanh: "atanh" };
var ONE_ = () => num(1);
var REWRITES = {
  sec: (u) => op("/", ONE_(), call("cos", u)),
  csc: (u) => op("/", ONE_(), call("sin", u)),
  cot: (u) => op("/", call("cos", u), call("sin", u)),
  sech: (u) => op("/", ONE_(), call("cosh", u)),
  csch: (u) => op("/", ONE_(), call("sinh", u)),
  coth: (u) => op("/", call("cosh", u), call("sinh", u)),
  asinh: (u) => call("log", op("+", u, call("sqrt", op("+", op("^", u, num(2)), ONE_())))),
  acosh: (u) => call("log", op("+", u, call("sqrt", op("-", op("^", u, num(2)), ONE_())))),
  atanh: (u) => op("/", call("log", op("/", op("+", ONE_(), u), op("-", ONE_(), u))), num(2))
};
var CONSTANTS = new Set(["pi", "e"]);
function parse(text) {
  const toks = tokenize3(text);
  let i = 0;
  const peek = () => toks[i];
  const next = () => toks[i++];
  const expect = (t) => {
    const k = next();
    if (!k || k.t !== t)
      throw new SyntaxError(`expected ${t} at ${k ? k.pos : text.length} in ${text}`);
    return k;
  };
  function expr() {
    let left = term();
    while (peek() && (peek().t === "+" || peek().t === "-")) {
      const o = next().t;
      left = op(o, left, term());
    }
    return left;
  }
  const startsFactor = (k) => k && (k.t === "num" || k.t === "name" || k.t === "(");
  function term() {
    let left = unary();
    for (;; ) {
      const k = peek();
      if (k && (k.t === "*" || k.t === "/")) {
        next();
        left = op(k.t, left, unary());
      } else if (startsFactor(k)) {
        left = op("*", left, power());
      } else
        return left;
    }
  }
  function unary() {
    if (peek() && peek().t === "-") {
      next();
      return op("neg", unary());
    }
    if (peek() && peek().t === "+") {
      next();
      return unary();
    }
    return power();
  }
  function power() {
    const base = primary();
    if (peek() && peek().t === "^") {
      next();
      return op("^", base, unary());
    }
    return base;
  }
  function primary() {
    const k = next();
    if (!k)
      throw new SyntaxError(`unexpected end of ${text}`);
    if (k.t === "num")
      return { type: "num", value: parseDecimalString(k.v) };
    if (k.t === "(") {
      const e = expr();
      expect(")");
      return e;
    }
    if (k.t === "name") {
      if (ALIASES[k.v])
        k.v = ALIASES[k.v];
      if (!FUNCTIONS.has(k.v) && k.v.endsWith("x") && FUNCTIONS.has(k.v.slice(0, -1)) && !(peek() && peek().t === "(")) {
        return call(k.v.slice(0, -1), v("x"));
      }
      if (FUNCTIONS.has(k.v)) {
        if (peek() && peek().t === "(") {
          next();
          const args = [expr()];
          while (peek() && peek().t === ",") {
            next();
            args.push(expr());
          }
          expect(")");
          return specialCall(k.v, args, text);
        }
        return specialCall(k.v, [power()], text);
      }
      if (REWRITES[k.v]) {
        if (peek() && peek().t === "(") {
          next();
          const arg = expr();
          if (peek() && peek().t === ",")
            throw new SyntaxError(`${k.v} takes one argument in ${text}`);
          expect(")");
          return REWRITES[k.v](arg);
        }
        return REWRITES[k.v](power());
      }
      if (CONSTANTS.has(k.v))
        return { type: "const", name: k.v };
      if (k.v.length >= 3 && peek() && peek().t === "(" && peek().pos === k.pos + k.v.length) {
        throw new SyntaxError(`unknown function ${k.v} at ${k.pos} in ${text} (write a product with *)`);
      }
      return v(k.v);
    }
    throw new SyntaxError(`unexpected ${k.t} at ${k.pos} in ${text}`);
  }
  const result = expr();
  if (i < toks.length)
    throw new SyntaxError(`unexpected ${toks[i].t} at ${toks[i].pos} in ${text}`);
  return result;
}
function tokenize3(text) {
  const out = [];
  const re = /\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z][A-Za-z0-9_]*)|(\*\*|[-+*/^(),]))/y;
  let pos = 0;
  while (pos < text.length) {
    if (/^\s*$/.test(text.slice(pos)))
      break;
    re.lastIndex = pos;
    const m = re.exec(text);
    if (!m)
      throw new SyntaxError(`cannot read ${JSON.stringify(text.slice(pos))}`);
    const at = m.index + (m[0].length - (m[1] ?? m[2] ?? m[3]).length);
    if (m[1] && /^[.\d]/.test(text.slice(re.lastIndex)) && /\./.test(m[1])) {
      throw new SyntaxError(`a number with two decimal points at ${at} in ${text}`);
    }
    if (m[1])
      out.push({ t: "num", v: m[1], pos: at });
    else if (m[2])
      out.push({ t: "name", v: m[2], pos: at });
    else
      out.push({ t: m[3] === "**" ? "^" : m[3], pos: at });
    pos = re.lastIndex;
  }
  return out;
}
function toAst(x) {
  if (typeof x === "string")
    return parse(x);
  if (x && typeof x === "object" && typeof x.type === "string")
    return x;
  throw new TypeError("expected an expression string or AST");
}
function freeVariables(ast, out = new Set) {
  if (ast.type === "var")
    out.add(ast.name);
  else if (ast.args)
    for (const a of ast.args)
      freeVariables(a, out);
  return out;
}
function constantRational(ast, env = null) {
  switch (ast.type) {
    case "num":
      return ast.value;
    case "var":
      return env && env[ast.name] instanceof Rational2 ? env[ast.name] : null;
    case "op": {
      const a = ast.args.map((x) => constantRational(x, env));
      if (a.some((q) => q === null))
        return null;
      switch (ast.op) {
        case "+":
          return a[0].add(a[1]);
        case "-":
          return a[0].subtract(a[1]);
        case "*":
          return a[0].multiply(a[1]);
        case "/":
          return isZero3(a[1]) ? null : a[0].divide(a[1]);
        case "neg":
          return a[0].negate();
        case "^": {
          if (a[1].denominator !== 1n)
            return null;
          const k = Number(a[1].numerator);
          if (Math.abs(k) > 4096 || k <= 0 && isZero3(a[0]))
            return null;
          return a[0].pow(k);
        }
      }
    }
  }
  return null;
}
var PREC = { "+": 1, "-": 1, "*": 2, "/": 2, neg: 3, "^": 4 };
function format(ast) {
  const go = (n, outer = 0, rightSide = false) => {
    let s;
    let p;
    switch (n.type) {
      case "num": {
        const q = n.value;
        s = q.denominator === 1n ? q.numerator.toString() : `${q.numerator}/${q.denominator}`;
        p = q.denominator !== 1n ? 2 : q.numerator < 0n ? 3 : 5;
        break;
      }
      case "var":
      case "const":
        s = n.name;
        p = 5;
        break;
      case "call":
        s = `${n.name}(${n.args.map((a) => go(a)).join(", ")})`;
        p = 5;
        break;
      case "op": {
        p = PREC[n.op];
        if (n.op === "neg")
          s = `-${go(n.args[0], 3)}`;
        else if (n.op === "^")
          s = `${go(n.args[0], 5)}^${go(n.args[1], 3)}`;
        else {
          const sym = n.op === "*" ? "*" : ` ${n.op} `;
          const l = go(n.args[0], p);
          const r = go(n.args[1], p, true);
          s = n.op === "*" || n.op === "/" ? `${l}${n.op === "*" ? "*" : "/"}${r}` : `${l}${sym}${r}`;
        }
        break;
      }
    }
    const needs = p < outer || rightSide && p === outer && (outer === 1 || outer === 2);
    return needs ? `(${s})` : s;
  };
  return go(ast);
}
function erfFloat(x) {
  const a = Math.abs(x);
  let r;
  if (a < 3) {
    let term = a;
    let sum = a;
    for (let k = 1;k < 120; k++) {
      term *= -a * a / k;
      sum += term / (2 * k + 1);
    }
    r = 2 / Math.sqrt(Math.PI) * sum;
  } else {
    let f = 0;
    for (let k = 60;k >= 1; k--)
      f = k / 2 / (a + f);
    r = 1 - Math.exp(-a * a) / Math.sqrt(Math.PI) / (a + f);
  }
  return x < 0 ? -r : r;
}
var FLOAT_FNS = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  exp: Math.exp,
  ln: Math.log,
  log: Math.log,
  sqrt: Math.sqrt,
  abs: Math.abs,
  atan: Math.atan,
  log1p: Math.log1p,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  asin: Math.asin,
  acos: Math.acos,
  cbrt: Math.cbrt,
  erf: erfFloat,
  gamma: gammaFloat,
  lgamma: lgammaFloat,
  digamma: digammaFloat,
  trigamma: trigammaFloat,
  Si: siFloat,
  fresnelS: fresnelSFloat,
  fresnelC: fresnelCFloat
};
function compileFloat(ast) {
  const go = (n) => {
    switch (n.type) {
      case "num": {
        const c = n.value.toNumber();
        return () => c;
      }
      case "const": {
        const c = n.name === "pi" ? Math.PI : Math.E;
        return () => c;
      }
      case "var": {
        const name = n.name;
        return (env) => {
          const x = env[name];
          if (x === undefined)
            throw new ReferenceError(`no value for ${name}`);
          return x;
        };
      }
      case "op": {
        const [a, b] = n.args.map(go);
        switch (n.op) {
          case "+":
            return (e) => a(e) + b(e);
          case "-":
            return (e) => a(e) - b(e);
          case "*":
            return (e) => a(e) * b(e);
          case "/":
            return (e) => a(e) / b(e);
          case "neg":
            return (e) => -a(e);
          case "^": {
            const q = constantRational(n.args[1]);
            if (q !== null && q.denominator !== 1n && q.denominator % 2n === 1n) {
              const ex = q.toNumber();
              const sgn = q.numerator % 2n === 0n ? 1 : -1;
              return (e) => {
                const x = a(e);
                return x < 0 ? sgn * Math.pow(-x, ex) : Math.pow(x, ex);
              };
            }
            return (e) => Math.pow(a(e), b(e));
          }
        }
        break;
      }
      case "call": {
        const [a, b] = n.args.map(go);
        const f = FLOAT_FNS[n.name];
        if (f)
          return (e) => f(a(e));
        if (n.name === "besselJ") {
          const order = Number(n.args[0].value.numerator);
          return (e) => besselJFloat(order, b(e));
        }
        if (n.name === "min")
          return (e) => Math.min(a(e), b(e));
        if (n.name === "max")
          return (e) => Math.max(a(e), b(e));
        break;
      }
    }
    throw new Error(`cannot compile ${n.type} ${n.op ?? n.name ?? ""}`);
  };
  return go(ast);
}
function floatEnv(params = {}) {
  const out = {};
  for (const [k, val] of Object.entries(params)) {
    if (typeof val === "number")
      out[k] = val;
    else {
      const iv = Iv.from(typeof val === "string" ? toRational(val) : val);
      out[k] = iv.mid.toNumber();
    }
  }
  return out;
}
function modelOf(ast, env, base) {
  const settings = { order: base.order, bits: base.bits };
  const lift = (val) => val instanceof TaylorModel ? val : TaylorModel.constant(base.domain, val, settings);
  const go = (n) => {
    switch (n.type) {
      case "num":
        return lift(n.value);
      case "const":
        return lift(n.name === "pi" ? constants.pi(base.bits + 8) : constants.e(base.bits + 8));
      case "var": {
        const val = env[n.name];
        if (val === undefined)
          refuse("unbound", `no value for ${n.name}`);
        return lift(typeof val === "string" ? toRational(val) : val);
      }
      case "op": {
        if (n.op === "^")
          return powerOf(n);
        const [a, b] = n.args.map(go);
        switch (n.op) {
          case "+":
            return a.add(b);
          case "-":
            return a.subtract(b);
          case "*":
            return a.multiply(b);
          case "/":
            return a.divide(b);
          case "neg":
            return a.negate();
        }
        break;
      }
      case "call": {
        const args = n.args.map(go);
        const [a, b] = args;
        switch (n.name) {
          case "ln":
          case "log":
            return log(a);
          case "abs": {
            const r = a.bound(4);
            if (ge(r.lo, ZERO4))
              return a;
            if (le(r.hi, ZERO4))
              return a.negate();
            return refuse("not-smooth", `abs is not smooth here: its argument's range ${r} contains 0; split the domain at the zero`);
          }
          case "min":
          case "max": {
            const r = a.subtract(b).bound(4);
            const aBig = ge(r.lo, ZERO4);
            const bBig = le(r.hi, ZERO4);
            if (!aBig && !bBig)
              return refuse("not-smooth", `${n.name} is not smooth here: its arguments cross; split the domain where they meet`);
            return n.name === "max" === aBig ? a : b;
          }
          default:
            if (exports_elementary[n.name])
              return exports_elementary[n.name](a);
        }
        break;
      }
    }
    return refuse("bad-expression", `cannot model ${n.type} ${n.op ?? n.name ?? ""}`);
  };
  const powerOf = (n) => {
    const q = constantRational(n.args[1]);
    const a = go(n.args[0]);
    if (q !== null) {
      if (isZero3(q)) {
        const r = a.bound(4);
        if (r.containsZero())
          refuse("zero-power", "0^0 is undefined: the base of ^0 can be 0 on this domain");
        return lift(ONE3);
      }
      return power2(a, q);
    }
    return exp(go(n.args[1]).multiply(log(a)));
  };
  return go(ast);
}
var ZN = () => num(0n);
var ON = () => num(1n);
var isNum = (n, q) => n.type === "num" && (q === undefined || n.value.compareTo(toRational(q)) === 0);
var S = {
  add(a, b) {
    if (isNum(a, 0))
      return b;
    if (isNum(b, 0))
      return a;
    if (a.type === "num" && b.type === "num")
      return num(a.value.add(b.value));
    if (b.type === "op" && b.op === "neg")
      return S.sub(a, b.args[0]);
    if (b.type === "num" && b.value.numerator < 0n)
      return S.sub(a, num(b.value.negate()));
    return op("+", a, b);
  },
  sub(a, b) {
    if (isNum(b, 0))
      return a;
    if (isNum(a, 0))
      return S.neg(b);
    if (a.type === "num" && b.type === "num")
      return num(a.value.subtract(b.value));
    if (b.type === "op" && b.op === "neg")
      return S.add(a, b.args[0]);
    if (b.type === "num" && b.value.numerator < 0n)
      return S.add(a, num(b.value.negate()));
    return op("-", a, b);
  },
  neg(a) {
    if (a.type === "num")
      return num(a.value.negate());
    if (a.type === "op" && a.op === "neg")
      return a.args[0];
    return op("neg", a);
  },
  mul(a, b) {
    if (isNum(a, 0) || isNum(b, 0))
      return ZN();
    if (isNum(a, 1))
      return b;
    if (isNum(b, 1))
      return a;
    if (isNum(a, -1))
      return S.neg(b);
    if (isNum(b, -1))
      return S.neg(a);
    if (a.type === "num" && b.type === "num")
      return num(a.value.multiply(b.value));
    if (b.type === "num")
      return S.mul(b, a);
    if (a.type === "op" && a.op === "neg")
      return S.neg(S.mul(a.args[0], b));
    if (b.type === "op" && b.op === "neg")
      return S.neg(S.mul(a, b.args[0]));
    return op("*", a, b);
  },
  div(a, b) {
    if (isNum(a, 0))
      return ZN();
    if (isNum(b, 1))
      return a;
    if (a.type === "num" && b.type === "num" && !isZero3(b.value))
      return num(a.value.divide(b.value));
    if (a.type === "op" && a.op === "neg")
      return S.neg(S.div(a.args[0], b));
    if (a.type === "num" && a.value.numerator < 0n)
      return S.neg(S.div(num(a.value.negate()), b));
    return op("/", a, b);
  },
  pow(a, b) {
    if (isNum(b, 1))
      return a;
    if (a.type === "op" && a.op === "^" && a.args[1].type === "num" && b.type === "num" && a.args[1].value.denominator === 1n && b.value.denominator === 1n) {
      return S.pow(a.args[0], num(a.args[1].value.multiply(b.value)));
    }
    return op("^", a, b);
  }
};
var depends = (n, name) => freeVariables(n).has(name);
var TOTAL_CALLS = new Set(["sin", "cos", "exp", "atan", "sinh", "cosh", "tanh", "abs", "min", "max", "cbrt", "erf", "besselJ", "Si", "fresnelS", "fresnelC"]);
function isTotal(n) {
  if (n.type === "num" || n.type === "var" || n.type === "const")
    return true;
  if (n.type === "call")
    return TOTAL_CALLS.has(n.name) && n.args.every(isTotal);
  if (n.op === "/")
    return false;
  if (n.op === "^") {
    const e = n.args[1];
    return e.type === "num" && e.value.denominator === 1n && e.value.numerator > 0n && isTotal(n.args[0]);
  }
  return n.args.every(isTotal);
}
var sameTree = (a, b) => format(a) === format(b);
function simplify(ast) {
  const isPosInt = (e) => e.type === "num" && e.value.denominator === 1n && e.value.numerator > 0n;
  const split = (t) => {
    if (t.type === "num")
      return [t.value, null];
    if (t.type === "op" && t.op === "neg") {
      const [c, core] = split(t.args[0]);
      return [c.negate(), core];
    }
    if (t.type === "op" && t.op === "*") {
      const fs = [];
      const flat = (u) => u.type === "op" && u.op === "*" ? u.args.forEach(flat) : fs.push(u);
      flat(t);
      if (fs[0].type === "num" && fs.length > 1)
        return [fs[0].value, fs.slice(1).reduce((acc, f) => op("*", acc, f))];
    }
    return [ONE3, t];
  };
  const withCoef = (c, rest) => {
    if (isZero3(c.subtract(ONE3)))
      return rest;
    if (isZero3(c.add(ONE3)))
      return op("neg", rest);
    const fs = [];
    const flat = (u) => u.type === "op" && u.op === "*" ? u.args.forEach(flat) : fs.push(u);
    flat(rest);
    return fs.reduce((acc, f) => op("*", acc, f), num(c));
  };
  const product = (n) => {
    let c = ONE3;
    const fs = [];
    let keepZero = false;
    const push = (base, k) => {
      const hit = fs.find((f) => sameTree(f.base, base));
      if (hit)
        hit.k += k;
      else
        fs.push({ base, k });
    };
    const walk = (t) => {
      if (t.type === "op" && t.op === "*")
        return t.args.forEach(walk);
      if (t.type === "op" && t.op === "neg") {
        c = c.negate();
        return walk(t.args[0]);
      }
      const g = go(t);
      if (g.type === "num")
        c = c.multiply(g.value);
      else if (g.type === "op" && (g.op === "*" || g.op === "neg"))
        walk(g);
      else if (g.type === "op" && g.op === "^" && isPosInt(g.args[1]) && g.args[1].value.numerator < 1000n)
        push(g.args[0], Number(g.args[1].value.numerator));
      else
        push(g, 1);
    };
    n.args.forEach(walk);
    let rest = null;
    for (const f of fs) {
      const t = f.k === 1 ? f.base : op("^", f.base, num(BigInt(f.k)));
      rest = rest ? op("*", rest, t) : t;
      if (!isTotal(f.base))
        keepZero = true;
    }
    if (!rest)
      return num(c);
    if (isZero3(c))
      return keepZero ? op("*", ZN(), rest) : ZN();
    return withCoef(c, rest);
  };
  const sum = (n) => {
    const terms = [];
    let constant = ZERO4;
    const walk = (t, sgn) => {
      if (t.type === "op" && t.op === "+") {
        walk(t.args[0], sgn);
        return walk(t.args[1], sgn);
      }
      if (t.type === "op" && t.op === "-") {
        walk(t.args[0], sgn);
        return walk(t.args[1], -sgn);
      }
      if (t.type === "op" && t.op === "neg")
        return walk(t.args[0], -sgn);
      const g = go(t);
      if (g.type === "op" && (g.op === "+" || g.op === "-"))
        return walk(g, sgn);
      let [c, core] = split(g);
      if (sgn < 0)
        c = c.negate();
      if (core === null) {
        if (!terms.some((x) => x.core === null))
          terms.push({ c: ZERO4, core: null });
        constant = constant.add(c);
      } else {
        const hit = terms.find((x) => x.core !== null && sameTree(x.core, core));
        if (hit)
          hit.c = hit.c.add(c);
        else
          terms.push({ c, core });
      }
    };
    walk(n, 1);
    let out = null;
    for (const term of terms) {
      const core = term.core;
      const c = core === null ? constant : term.c;
      if (core === null) {
        if (isZero3(c))
          continue;
        const mag = num(c.abs());
        if (!out)
          out = num(c);
        else
          out = c.numerator < 0n ? op("-", out, mag) : op("+", out, mag);
        continue;
      }
      if (isZero3(c)) {
        if (isTotal(core))
          continue;
        const z = op("*", ZN(), core);
        out = out ? op("+", out, z) : z;
        continue;
      }
      const mag = withCoef(c.abs(), core);
      if (!out)
        out = withCoef(c, core);
      else
        out = c.numerator < 0n ? op("-", out, mag) : op("+", out, mag);
    }
    return out ?? ZN();
  };
  const go = (n) => {
    if (n.type !== "op" && n.type !== "call")
      return n;
    if (n.type === "call")
      return call(n.name, ...n.args.map(go));
    switch (n.op) {
      case "+":
      case "-":
        return sum(n);
      case "*":
        return product(n);
      case "neg":
        return product(op("*", num(-1n), n.args[0]));
      case "/": {
        const a = go(n.args[0]);
        const b = go(n.args[1]);
        if (isNum(a, 0) && !isTotal(b))
          return op("/", a, b);
        const [ca, ua] = split(a);
        const [cb, ub] = split(b);
        if (isZero3(cb))
          return op("/", a, b);
        const c = ca.divide(cb);
        const q = ub === null ? ua === null ? null : ua : op("/", ua ?? ON(), ub);
        if (q === null)
          return num(c);
        if (ua === null && ub !== null)
          return S.div(num(c), ub);
        return S.mul(num(c), q);
      }
      case "^": {
        const a = go(n.args[0]);
        const b = go(n.args[1]);
        if (isNum(b, 0))
          return op("^", a, b);
        if (a.type === "num" && isPosInt(b) && b.value.numerator <= 64n)
          return num(a.value.pow(Number(b.value.numerator)));
        return S.pow(a, b);
      }
      default:
        return op(n.op, ...n.args.map(go));
    }
  };
  return go(toAst(ast));
}
function derivative(ast, name = "x") {
  const d = (n) => {
    if (!depends(n, name))
      return ZN();
    switch (n.type) {
      case "var":
        return ON();
      case "op": {
        const [a, b] = n.args;
        switch (n.op) {
          case "+":
            return S.add(d(a), d(b));
          case "-":
            return S.sub(d(a), d(b));
          case "neg":
            return S.neg(d(a));
          case "*":
            return S.add(S.mul(d(a), b), S.mul(a, d(b)));
          case "/":
            if (!depends(b, name))
              return S.div(d(a), b);
            return S.div(S.sub(S.mul(d(a), b), S.mul(a, d(b))), S.pow(b, num(2n)));
          case "^": {
            if (!depends(b, name)) {
              const q = constantRational(b);
              const bm1 = q !== null ? num(q.subtract(ONE3)) : S.sub(b, ON());
              if (q !== null && isZero3(q.subtract(ONE3)))
                return d(a);
              return S.mul(S.mul(b, S.pow(a, bm1)), d(a));
            }
            if (!depends(a, name))
              return S.mul(S.mul(n, call("log", a)), d(b));
            return S.mul(n, S.add(S.mul(d(b), call("log", a)), S.div(S.mul(b, d(a)), a)));
          }
        }
        break;
      }
      case "call": {
        if (n.name === "besselJ") {
          const k = n.args[0].value;
          const x = n.args[1];
          const J = (m) => call("besselJ", num(m), x);
          const slope = isZero3(k) ? S.neg(J(ONE3)) : S.div(S.sub(J(k.subtract(ONE3)), J(k.add(ONE3))), num(2n));
          return S.mul(slope, d(x));
        }
        const [a] = n.args;
        const da = d(a);
        const two = () => num(2n);
        const halfPi = (u) => S.div(S.mul({ type: "const", name: "pi" }, S.pow(u, two())), two());
        switch (n.name) {
          case "gamma":
            return S.mul(S.mul(n, call("digamma", a)), da);
          case "lgamma":
            return S.mul(call("digamma", a), da);
          case "digamma":
            return S.mul(call("trigamma", a), da);
          case "trigamma":
            return refuse("unsupported", "the derivative of trigamma is not available");
          case "Si":
            return S.mul(S.div(call("sin", a), a), da);
          case "fresnelS":
            return S.mul(call("sin", halfPi(a)), da);
          case "fresnelC":
            return S.mul(call("cos", halfPi(a)), da);
          case "sin":
            return S.mul(call("cos", a), da);
          case "cos":
            return S.neg(S.mul(call("sin", a), da));
          case "tan":
            return S.div(da, S.pow(call("cos", a), two()));
          case "exp":
            return S.mul(n, da);
          case "ln":
          case "log":
            return S.div(da, a);
          case "log1p":
            return S.div(da, S.add(ON(), a));
          case "sqrt":
            return S.div(da, S.mul(two(), n));
          case "atan":
            return S.div(da, S.add(ON(), S.pow(a, two())));
          case "asin":
            return S.div(da, call("sqrt", S.sub(ON(), S.pow(a, two()))));
          case "acos":
            return S.neg(S.div(da, call("sqrt", S.sub(ON(), S.pow(a, two())))));
          case "cbrt":
            return S.div(da, S.mul(num(3n), S.pow(n, two())));
          case "erf":
            return S.mul(S.div(S.mul(two(), call("exp", S.neg(S.pow(a, two())))), call("sqrt", { type: "const", name: "pi" })), da);
          case "sinh":
            return S.mul(call("cosh", a), da);
          case "cosh":
            return S.mul(call("sinh", a), da);
          case "tanh":
            return S.div(da, S.pow(call("cosh", a), two()));
          case "abs":
            return S.mul(S.div(a, n), da);
          case "min":
          case "max":
            return refuse("not-smooth", `${n.name} has no derivative formula; split the domain where its arguments meet`);
        }
        break;
      }
    }
    return refuse("bad-expression", `cannot differentiate ${n.type} ${n.op ?? n.name ?? ""}`);
  };
  return d(ast);
}

// ../../shelf/analytic/src/ieval.js
var R = (iv, bits) => iv.roundOut(bits, 6000);
function monotone2(pointFn, v, bits, up = true) {
  if (v.isPoint)
    return pointFn(v.lo, bits);
  const a = pointFn(v.lo, bits);
  const b = pointFn(v.hi, bits);
  return up ? new Iv(a.lo, b.hi) : new Iv(b.lo, a.hi);
}
function trig(v, bits, phase) {
  if (gt(v.width, rat(7)))
    return new Iv(rat(-1), ONE3);
  const at = (q) => phase === 0 ? sinCosPoint(q, bits).sin : sinCosPoint(q, bits).cos;
  const a = at(v.lo);
  if (v.isPoint)
    return a;
  const b = at(v.hi);
  let lo = min(a.lo, b.lo);
  let hi = max(a.hi, b.hi);
  const pi = piIv(bits);
  const off = phase === 0 ? pi.scale(HALF) : Iv.point(ZERO4);
  const k0 = Math.floor((v.lo.toNumber() - off.mid.toNumber()) / Math.PI) - 1;
  const k1 = Math.ceil((v.hi.toNumber() - off.mid.toNumber()) / Math.PI) + 1;
  for (let k = k0;k <= k1; k++) {
    const p = off.add(pi.scale(new Rational2(BigInt(k))));
    if (lt(v.hi, p.lo) || gt(v.lo, p.hi))
      continue;
    if (k % 2 === 0)
      hi = ONE3;
    else
      lo = rat(-1);
  }
  return new Iv(max(lo, rat(-1)), min(hi, ONE3));
}
var FNS = {
  exp: (v, b) => monotone2(expPoint, v, b),
  log(v, b) {
    if (le(v.lo, ZERO4))
      refuse("domain", `log needs positive arguments, got ${v}`);
    return monotone2(logPoint, v, b);
  },
  sqrt(v, b) {
    if (lt(v.lo, ZERO4))
      refuse("domain", `sqrt needs non-negative arguments, got ${v}`);
    return monotone2(sqrtPoint, v, b);
  },
  atan: (v, b) => monotone2(atanPoint, v, b),
  asin(v, b) {
    if (lt(v.lo, rat(-1)) || gt(v.hi, ONE3))
      refuse("domain", `asin needs arguments in [-1, 1], got ${v}`);
    return monotone2(asinPoint, v, b);
  },
  acos(v, b) {
    if (lt(v.lo, rat(-1)) || gt(v.hi, ONE3))
      refuse("domain", `acos needs arguments in [-1, 1], got ${v}`);
    return monotone2(acosPoint, v, b, false);
  },
  cbrt: (v, b) => monotone2((q, bits) => rootPoint(q, 3, bits), v, b),
  erf: (v, b) => monotone2(erfPoint, v, b),
  gamma: gammaIv,
  lgamma: lgammaIv,
  digamma: (v, b) => polygammaIv(0, v, b),
  trigamma: (v, b) => polygammaIv(1, v, b),
  Si: siIv,
  fresnelS: fresnelSIv,
  fresnelC: fresnelCIv,
  sin: (v, b) => trig(v, b, 0),
  cos: (v, b) => trig(v, b, 1),
  tan(v, b) {
    const c = trig(v, b + 8, 1);
    if (c.containsZero())
      refuse("division-by-zero", `tan has a pole in ${v}`);
    return trig(v, b + 8, 0).div(c);
  },
  log1p: (v, b) => FNS.log(v.add(ONE3), b),
  sinh(v, b) {
    const f = (q) => {
      const e = expPoint(q, b + 8);
      return e.sub(e.recip()).scale(HALF);
    };
    return monotone2(f, v, b);
  },
  cosh(v, b) {
    const f = (q) => {
      const e = expPoint(q, b + 8);
      return e.add(e.recip()).scale(HALF);
    };
    const r = f(v.lo).hull(f(v.hi));
    return v.containsZero() ? new Iv(ONE3, r.hi) : r;
  },
  tanh(v, b) {
    const f = (q) => {
      const e = expPoint(q.multiply(TWO), b + 8);
      return e.sub(ONE3).div(e.add(ONE3));
    };
    return monotone2(f, v, b);
  },
  abs(v) {
    if (ge(v.lo, ZERO4))
      return v;
    if (le(v.hi, ZERO4))
      return v.neg();
    return new Iv(ZERO4, v.mag);
  }
};
function encloseAst(ast, env, bits = 64) {
  const memo = new Map;
  const go = (n) => {
    if (n.type === "op" || n.type === "call") {
      let r = memo.get(n);
      if (r === undefined)
        memo.set(n, r = eval1(n));
      return r;
    }
    return eval1(n);
  };
  const eval1 = (n) => {
    switch (n.type) {
      case "num":
        return Iv.point(n.value);
      case "const":
        return n.name === "pi" ? piIv(bits) : expPoint(ONE3, bits);
      case "var": {
        const val = env[n.name];
        if (val === undefined)
          refuse("unbound", `no value for ${n.name}`);
        return val;
      }
      case "op": {
        if (n.op === "^")
          return power(n);
        const [a, b] = n.args.map(go);
        switch (n.op) {
          case "+":
            return R(a.add(b), bits);
          case "-":
            return R(a.sub(b), bits);
          case "*":
            return R(a.mul(b), bits);
          case "/":
            return R(a.div(b), bits);
          case "neg":
            return a.neg();
        }
        break;
      }
      case "call": {
        const args = n.args.map(go);
        if (n.name === "besselJ")
          return R(besselJIv(Number(n.args[0].value.numerator), args[1], bits), bits);
        if (n.name === "min")
          return new Iv(min(args[0].lo, args[1].lo), min(args[0].hi, args[1].hi));
        if (n.name === "max")
          return new Iv(max(args[0].lo, args[1].lo), max(args[0].hi, args[1].hi));
        const f = FNS[n.name === "ln" ? "log" : n.name];
        if (f)
          return R(f(args[0], bits), bits);
        break;
      }
    }
    return refuse("bad-expression", `cannot enclose ${n.type} ${n.op ?? n.name ?? ""}`);
  };
  const power = (n) => {
    const a = go(n.args[0]);
    const q = constantRational(n.args[1]);
    if (q !== null && q.denominator === 1n) {
      const k = Number(q.numerator);
      if (k === 0) {
        if (a.containsZero())
          refuse("zero-power", "0^0 is undefined");
        return Iv.point(ONE3);
      }
      return R(k > 0 ? a.pow(k) : a.pow(-k).recip(), bits);
    }
    if (q !== null && q.denominator === 2n && q.numerator === 1n)
      return R(FNS.sqrt(a, bits), bits);
    if (q !== null && q.denominator <= 64n && q.numerator <= 64n && q.numerator >= -64n && (q.denominator % 2n === 1n || ge(a.lo, ZERO4))) {
      const n = Number(q.denominator);
      const k = Number(q.numerator);
      const root = monotone2((x, b) => rootPoint(x, n, b), a, bits + 8);
      return R(k > 0 ? root.pow(k) : root.pow(-k).recip(), bits);
    }
    return R(FNS.exp(go(n.args[1]).mul(FNS.log(a, bits)), bits), bits);
  };
  return go(ast);
}

// ../../shelf/analytic/src/rpoly.js
var deg = (p) => p.length === 1 && isZero3(p[0]) ? -Infinity : p.length - 1;
var isZeroPoly = (p) => deg(p) === -Infinity;
var lead = (p) => p[p.length - 1];
function mul(p, q) {
  if (isZeroPoly(p) || isZeroPoly(q))
    return [ZERO4];
  const r = new Array(p.length + q.length - 1).fill(ZERO4);
  for (let i = 0;i < p.length; i++) {
    if (isZero3(p[i]))
      continue;
    for (let j = 0;j < q.length; j++)
      r[i + j] = r[i + j].add(p[i].multiply(q[j]));
  }
  return trim(r);
}
function divmod(p, q) {
  if (isZeroPoly(q))
    throw new RangeError("division by the zero polynomial");
  let r = trim(p.slice());
  const dq = deg(q);
  if (deg(r) < dq)
    return { quo: [ZERO4], rem: r };
  const quo = new Array(deg(r) - dq + 1).fill(ZERO4);
  const lq = lead(q);
  while (!isZeroPoly(r) && deg(r) >= dq) {
    const k = deg(r) - dq;
    const c = lead(r).divide(lq);
    quo[k] = c;
    const next = r.slice();
    for (let j = 0;j <= dq; j++)
      next[j + k] = next[j + k].subtract(c.multiply(q[j]));
    next.pop();
    r = trim(next.length ? next : [ZERO4]);
  }
  return { quo: trim(quo), rem: r };
}
var monic = (p) => isZeroPoly(p) ? p : scale(p, lead(p).reciprocal());
function gcd4(p, q) {
  let a = trim(p);
  let b = trim(q);
  while (!isZeroPoly(b))
    [a, b] = [b, divmod(a, b).rem];
  return monic(a);
}
function squareFree(p) {
  const out = [];
  if (deg(p) < 1)
    return out;
  let a = gcd4(p, derivative2(p));
  let b = divmod(p, a).quo;
  let c = divmod(derivative2(p), a).quo;
  let d = sub(c, derivative2(b));
  for (let i = 1;deg(b) >= 1; i++) {
    a = gcd4(b, d);
    if (deg(a) >= 1)
      out.push({ factor: monic(a), multiplicity: i });
    b = divmod(b, a).quo;
    c = divmod(d, a).quo;
    d = sub(c, derivative2(b));
  }
  return out;
}
function sturm(p) {
  const s = [p, derivative2(p)];
  while (deg(s.at(-1)) > 0) {
    const r = divmod(s.at(-2), s.at(-1)).rem;
    if (isZeroPoly(r))
      break;
    s.push(scale(r, new Rational2(-1n)));
  }
  return s;
}
function variations(seq, x) {
  let v = 0;
  let last = 0;
  for (const p of seq) {
    const s = sign3(evaluate3(p, x));
    if (s === 0)
      continue;
    if (last !== 0 && s !== last)
      v++;
    last = s;
  }
  return v;
}
var sturmCount = (seq, a, b) => variations(seq, a) - variations(seq, b);
var P1 = () => [ONE3];
function rationalFunction(ast, variable, params = {}, maxDegree = 256) {
  const go = (n) => {
    switch (n.type) {
      case "num":
        return { num: [n.value], den: P1() };
      case "var": {
        if (n.name === variable)
          return { num: [ZERO4, ONE3], den: P1() };
        const v = params[n.name];
        return v instanceof Rational2 ? { num: [v], den: P1() } : null;
      }
      case "op": {
        const [a, b] = n.args.map(go);
        if (!a || n.op !== "neg" && n.op !== "^" && !b)
          return null;
        switch (n.op) {
          case "neg":
            return { num: scale(a.num, new Rational2(-1n)), den: a.den };
          case "+":
            return { num: add(mul(a.num, b.den), mul(b.num, a.den)), den: mul(a.den, b.den) };
          case "-":
            return { num: sub(mul(a.num, b.den), mul(b.num, a.den)), den: mul(a.den, b.den) };
          case "*":
            return { num: mul(a.num, b.num), den: mul(a.den, b.den) };
          case "/":
            if (isZeroPoly(b.num))
              return null;
            return { num: mul(a.num, b.den), den: mul(a.den, b.num) };
          case "^": {
            const e = n.args[1];
            if (e.type !== "num" && !(e.type === "op" && e.op === "neg" && e.args[0].type === "num"))
              return null;
            const q = e.type === "num" ? e.value : e.args[0].value.negate();
            if (q.denominator !== 1n)
              return null;
            const k = Number(q.numerator);
            if (k === 0 || Math.abs(k) * Math.max(deg(a.num), deg(a.den), 0) > maxDegree)
              return null;
            let num = P1();
            let den = P1();
            for (let i = 0;i < Math.abs(k); i++) {
              num = mul(num, a.num);
              den = mul(den, a.den);
            }
            return k > 0 ? { num, den } : isZeroPoly(num) ? null : { num: den, den: num };
          }
        }
        return null;
      }
    }
    return null;
  };
  const r = go(ast);
  if (!r || deg(r.num) > maxDegree || deg(r.den) > maxDegree)
    return null;
  return r;
}

// ../../shelf/analytic/src/holes.js
function summands(ast, sgn = 1, out = []) {
  if (ast.type === "op" && ast.op === "+") {
    summands(ast.args[0], sgn, out);
    summands(ast.args[1], sgn, out);
  } else if (ast.type === "op" && ast.op === "-") {
    summands(ast.args[0], sgn, out);
    summands(ast.args[1], -sgn, out);
  } else if (ast.type === "op" && ast.op === "neg") {
    summands(ast.args[0], -sgn, out);
  } else
    out.push({ ast, sgn });
  return out;
}
function polyAst(p, variable) {
  const x = v(variable);
  let t = num(p[p.length - 1]);
  for (let i = p.length - 2;i >= 0; i--)
    t = S.add(S.mul(t, x), isZero3(p[i]) ? num(0) : num(p[i]));
  return t;
}
function cancelHoles(ast, variable, params = {}) {
  const terms = summands(ast);
  let N = null;
  let D = null;
  const rest = [];
  let count = 0;
  for (const t of terms) {
    const rf = rationalFunction(t.ast, variable, params);
    if (!rf || deg(rf.den) < 0) {
      rest.push(t);
      continue;
    }
    count++;
    const n = t.sgn < 0 ? scale(rf.num, new Rational2(-1n)) : rf.num;
    if (!N)
      [N, D] = [n, rf.den];
    else
      [N, D] = [add(mul(N, rf.den), mul(n, D)), mul(D, rf.den)];
  }
  if (!count || isZeroPoly(D))
    return null;
  const G = gcd4(N, D);
  if (deg(G) < 1)
    return null;
  let Nr = divmod(N, G).quo;
  let Dr = divmod(D, G).quo;
  const lead = Dr[Dr.length - 1];
  Nr = scale(Nr, lead.reciprocal());
  Dr = scale(Dr, lead.reciprocal());
  let tree = deg(Dr) === 0 ? polyAst(Nr, variable) : op("/", polyAst(Nr, variable), polyAst(Dr, variable));
  for (const t of rest)
    tree = t.sgn < 0 ? S.sub(tree, t.ast) : S.add(tree, t.ast);
  return { ast: tree, G };
}

// ../../shelf/analytic/src/roots.js
var q2 = (v) => v instanceof Rational2 ? v : toRational(typeof v === "object" && v.toString ? v.toString() : v);
var FOUR = new Rational2(4n);
function simplestBetween(lo, hi) {
  lo = toQ(lo);
  hi = toQ(hi);
  if (gt(lo, hi))
    [lo, hi] = [hi, lo];
  if (lo.numerator <= 0n && hi.numerator >= 0n)
    return ZERO4;
  if (hi.numerator < 0n)
    return simplestBetween(hi.negate(), lo.negate()).negate();
  const go = (p, qq, r, s) => {
    const a = p / qq;
    if (a * qq === p)
      return [a, 1n];
    if ((a + 1n) * s <= r)
      return [a + 1n, 1n];
    const [n, d] = go(s, r - a * s, qq, p - a * qq);
    return [a * n + d, n];
  };
  const [n, d] = go(lo.numerator, lo.denominator, hi.numerator, hi.denominator);
  return new Rational2(n, d);
}
var middle = (lo, hi) => {
  const w = hi.subtract(lo).divide(FOUR);
  return simplestBetween(lo.add(w), hi.subtract(w));
};
var ri = (iv) => iv.toRationalInterval();
var record = (r) => Object.freeze(r);
var isNumZero = (n) => n.type === "num" && isZero3(n.value);
function setup(f, interval, opts) {
  let F = fn(f, { variable: opts.variable, params: opts.params });
  const [a, b] = Array.isArray(interval) ? interval.map(q2) : [Iv.from(interval).lo, Iv.from(interval).hi];
  const tol = q2(opts.tolerance ?? "1/1000000");
  const params = evalParams(F.params);
  const exactParams = Object.values(params).every((v) => v instanceof Rational2);
  const rf = exactParams ? rationalFunction(F.ast, F.variable, params) : null;
  const bits = Math.max(64, bitLen(tol.denominator) - bitLen(tol.numerator) + 40);
  const env = {};
  for (const [k, v] of Object.entries(params))
    env[k] = Iv.from(v);
  const flat = new Rational2(1n, 1n << BigInt(opts.flatBits ?? 4 * bits));
  let holes = [];
  if (!rf && exactParams) {
    const c = cancelHoles(F.ast, F.variable, params);
    if (c) {
      holes = rationalFeatures({ num: c.G, den: [ONE3] }, a, b, tol).roots.filter((r) => r.tags.has("zero")).map(placeOf);
      F = fn(c.ast, { variable: F.variable, params: F.params });
    }
  }
  const st = { F, a, b, tol, rf, bits, env, opts, flat, holes, removable: [] };
  if (!rf && exactParams)
    findRemovable(st, params);
  return st;
}
var MAX_REMOVABLE_ORDER = 3;
var MAX_REMOVABLE_K = 4;
function exactZeroAt(ast, s, c) {
  const y = safe((X) => encloseAst(ast, { ...s.env, [s.F.variable]: X }, s.bits), Iv.point(c));
  return y && y.isPoint && isZero3(y.lo);
}
function asQuotient(ast, x, params) {
  const ONE_AST = { type: "num", value: ONE3 };
  const isOne = (t) => t.type === "num" && t.value.compareTo(ONE3) === 0;
  const go = (n) => {
    if (n.type === "op") {
      if (n.op === "/") {
        const rv = rationalFunction(n.args[1], x, params);
        if (rv && deg(rv.den) === 0 && deg(rv.num) >= 1) {
          const a = go(n.args[0]);
          return { u: a.u, v: isOne(a.v) ? n.args[1] : S.mul(a.v, n.args[1]) };
        }
        if (n.args[1].type === "num") {
          const a = go(n.args[0]);
          return { u: S.div ? S.div(a.u, n.args[1]) : { type: "op", op: "/", args: [a.u, n.args[1]] }, v: a.v };
        }
        return { u: n, v: ONE_AST };
      }
      if (n.op === "neg") {
        const a = go(n.args[0]);
        return { u: S.neg(a.u), v: a.v };
      }
      if (n.op === "*") {
        const a = go(n.args[0]);
        const b = go(n.args[1]);
        return { u: S.mul(a.u, b.u), v: isOne(a.v) ? b.v : isOne(b.v) ? a.v : S.mul(a.v, b.v) };
      }
      if (n.op === "+" || n.op === "-") {
        const a = go(n.args[0]);
        const b = go(n.args[1]);
        if (isOne(a.v) && isOne(b.v))
          return { u: n, v: ONE_AST };
        const comb = n.op === "+" ? S.add : S.sub;
        if (isOne(b.v))
          return { u: comb(a.u, S.mul(b.u, a.v)), v: a.v };
        if (isOne(a.v))
          return { u: comb(S.mul(a.u, b.v), b.u), v: b.v };
        return { u: comb(S.mul(a.u, b.v), S.mul(b.u, a.v)), v: S.mul(a.v, b.v) };
      }
    }
    return { u: n, v: ONE_AST };
  };
  const q = go(ast);
  return isOne(q.v) ? null : q;
}
function findRemovable(s, params) {
  const q = asQuotient(s.F.ast, s.F.variable, params);
  if (!q)
    return;
  const { u, v } = q;
  const rv = rationalFunction(v, s.F.variable, params);
  if (!rv || deg(rv.den) !== 0 || deg(rv.num) < 1)
    return;
  const roots = rationalFeatures({ num: rv.num, den: [ONE3] }, s.a, s.b, s.tol).roots.filter((r) => r.at && r.tags.has("zero"));
  const x = s.F.variable;
  for (const r of roots) {
    const c = r.at;
    let k = 0;
    let vd = v;
    let ud = u;
    let ok = true;
    while (k <= MAX_REMOVABLE_ORDER && exactZeroAt(vd, s, c)) {
      if (!exactZeroAt(ud, s, c)) {
        ok = false;
        break;
      }
      vd = derivative(vd, x);
      ud = derivative(ud, x);
      k++;
    }
    if (!ok || k === 0 || k > MAX_REMOVABLE_ORDER)
      continue;
    const rem = { c, k, u, v, orders: new Map };
    const lim = removableEval(rem, 0, s);
    const value = lim && safe(lim, Iv.point(c));
    if (!value)
      continue;
    rem.value = value;
    s.removable.push(rem);
    s.holes.push({ at: c, lo: c, hi: c });
  }
}
function removableEval(rem, m, s) {
  if (rem.orders.has(m))
    return rem.orders.get(m);
  const x = s.F.variable;
  let result = null;
  try {
    let N = rem.u;
    const dv = derivative(rem.v, x);
    for (let j = 0;j < m; j++)
      N = S.sub(S.mul(derivative(N, x), rem.v), S.mul(S.mul({ type: "num", value: new Rational2(BigInt(j + 1)) }, N), dv));
    let D = m === 0 ? rem.v : { type: "op", op: "^", args: [rem.v, { type: "num", value: new Rational2(BigInt(m + 1)) }] };
    const K = (m + 1) * rem.k;
    let ok = K <= MAX_REMOVABLE_K;
    if (!ok)
      throw new AnalyticError("budget", "removable order too high");
    for (let j = 0;j < K; j++) {
      if (!exactZeroAt(N, s, rem.c) || !exactZeroAt(D, s, rem.c)) {
        ok = false;
        break;
      }
      N = derivative(N, x);
      D = derivative(D, x);
    }
    if (ok) {
      const NK = N;
      const DK = D;
      result = (X) => {
        const env = { ...s.env, [x]: X };
        const d = encloseAst(DK, env, s.bits);
        if (d.containsZero())
          return null;
        return encloseAst(NK, env, s.bits).div(d);
      };
    }
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
  }
  rem.orders.set(m, result);
  return result;
}
function boxBounder(F, a, b, bits) {
  const params = evalParams(F.params);
  const env = {};
  for (const [k, v] of Object.entries(params))
    env[k] = Iv.from(v);
  const s = { F, a, b, tol: b.subtract(a).divide(new Rational2(1n << 30n)), bits, env, holes: [], removable: [] };
  const evals = [];
  if (lt(a, b) && Object.values(params).every((v) => v instanceof Rational2)) {
    try {
      findRemovable(s, params);
      for (const rem of s.removable)
        evals.push({ c: rem.c, f: removableEval(rem, 0, s) });
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
    }
  }
  return (X) => {
    try {
      return encloseAst(F.ast, { ...env, [F.variable]: X }, bits);
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      for (const r of evals) {
        if (!r.f || lt(r.c, X.lo) || gt(r.c, X.hi))
          continue;
        const y = r.f(X);
        if (y)
          return y;
      }
      throw e;
    }
  };
}
function rfDerivative({ num, den }) {
  return {
    num: sub(mul(derivative2(num), den), mul(num, derivative2(den))),
    den: mul(den, den)
  };
}
function reduce({ num, den }) {
  const G = gcd4(num, den);
  const Nr = divmod(num, G).quo;
  const Dr = divmod(den, G).quo;
  return { G, Nr, Dr };
}
var signAt = (p, x) => sign3(evaluate3(p, x));
var rfSign = (rf, x) => signAt(rf.num, x) * signAt(rf.den, x);
function isolate(tagged, a, b, tol, tick) {
  let P = [ONE3];
  for (const t of tagged)
    P = mul(P, t.factor);
  if (deg(P) < 1)
    return [];
  const S2 = divmod(P, gcd4(P, derivative2(P))).quo;
  const seq = sturm(S2);
  const val = (x) => evaluate3(S2, x);
  const open = (lo, hi) => sturmCount(seq, lo, hi) - (isZero3(val(hi)) ? 1 : 0);
  const out = [];
  const exactAt = (r) => {
    let w = ONE3;
    let lo = r.subtract(w);
    while (isZero3(val(lo)) || open(lo, r) > 0)
      lo = r.subtract(w = w.divide(TWO));
    w = ONE3;
    let hi = r.add(w);
    while (isZero3(val(hi)) || open(r, hi) > 0)
      hi = r.add(w = w.divide(TWO));
    out.push({ at: r, lo, hi });
  };
  const inward = (lo, hi, fromLow) => {
    let w = hi.subtract(lo).divide(TWO);
    for (;; ) {
      const c = fromLow ? lo.add(w) : hi.subtract(w);
      if (!isZero3(val(c)) && (fromLow ? open(c, hi) : open(lo, c)) === 1)
        return c;
      w = w.divide(TWO);
    }
  };
  const narrow = (lo, hi) => {
    if (isZero3(val(lo)))
      lo = inward(lo, hi, true);
    if (isZero3(val(hi)))
      hi = inward(lo, hi, false);
    while (gt(hi.subtract(lo), tol)) {
      const m = middle(lo, hi);
      const s = sign3(val(m));
      if (s === 0)
        return exactAt(m);
      if (s === sign3(val(lo)))
        lo = m;
      else
        hi = m;
    }
    out.push({ lo, hi });
  };
  const solve = (lo, hi) => {
    const c = open(lo, hi);
    if (c === 0)
      return;
    if (c === 1)
      return narrow(lo, hi);
    const m = middle(lo, hi);
    if (isZero3(val(m)))
      exactAt(m);
    solve(lo, m);
    solve(m, hi);
    tick?.();
  };
  if (isZero3(val(a)))
    exactAt(a);
  if (gt(b, a)) {
    solve(a, b);
    if (isZero3(val(b)))
      exactAt(b);
  }
  out.sort((x, y) => x.lo.compareTo(y.lo));
  for (const r of out) {
    r.tags = new Map;
    for (const t of tagged) {
      const hit = r.at ? isZero3(evaluate3(t.factor, r.at)) : signAt(t.factor, r.lo) !== signAt(t.factor, r.hi);
      if (hit)
        r.tags.set(t.tag, Math.max(r.tags.get(t.tag) ?? 0, t.multiplicity));
    }
  }
  return out;
}
function rationalFeatures(rf, a, b, tol, tick) {
  const { G, Nr, Dr } = reduce(rf);
  const tagged = [
    ...squareFree(Nr).map((f) => ({ ...f, tag: "zero" })),
    ...squareFree(G).map((f) => ({ ...f, tag: "hole" })),
    ...squareFree(Dr).map((f) => ({ ...f, tag: "pole" }))
  ];
  return { roots: isolate(tagged, a, b, tol, tick), Nr, Dr };
}
function rfValue(Nr, Dr, r) {
  if (r.at)
    return Iv.point(evaluate3(Nr, r.at).divide(evaluate3(Dr, r.at)));
  const X = new Iv(r.lo, r.hi);
  return hornerBound(Nr, X).div(hornerBound(Dr, X));
}
function placeOf(r) {
  return r.at ? { at: r.at, lo: r.at, hi: r.at } : { lo: r.lo, hi: r.hi };
}
function* everywhereZero(s) {
  return { value: [record({ kind: "everywhere", lo: s.a, hi: s.b })], via: "f is identically zero wherever it is defined" };
}
function* rationalZeros(s) {
  if (isZeroPoly(s.rf.num))
    return yield* everywhereZero(s);
  const { roots } = rationalFeatures(s.rf, s.a, s.b, s.tol);
  yield { done: 1, of: 1, step: "isolated" };
  const out = [];
  for (const r of roots) {
    if (r.tags.has("pole") || r.tags.has("hole") || !r.tags.has("zero"))
      continue;
    out.push(record({ kind: r.at ? "exact" : "sign-change", ...placeOf(r), unique: true, multiplicity: r.tags.get("zero") }));
  }
  return { value: out, via: "exact Sturm isolation of square-free factors" };
}
function* rationalPoles(s) {
  const { roots, Nr, Dr } = rationalFeatures(s.rf, s.a, s.b, s.tol);
  yield { done: 1, of: 1, step: "isolated" };
  const out = [];
  for (const r of roots) {
    if (r.tags.has("pole"))
      out.push(record({ kind: "pole", ...placeOf(r), order: r.tags.get("pole"), unique: true }));
    else if (r.tags.has("hole"))
      out.push(record({ kind: "hole", ...placeOf(r), value: ri(rfValue(Nr, Dr, r)), unique: true }));
  }
  return { value: out, via: "exact Sturm isolation of square-free factors" };
}
function* rationalCritical(s, kind) {
  let d = s.rf;
  const k = kind === "extrema" ? 1 : 2;
  for (let i = 0;i < k; i++)
    d = rfDerivative(d);
  const base = reduce(s.rf);
  if (kind === "extrema" && isZeroPoly(d.num)) {
    const value = ri(Iv.point(evaluate3(base.Nr, s.a.add(s.b).divide(TWO)).divide(evaluate3(base.Dr, s.a.add(s.b).divide(TWO)))));
    return { value: [record({ kind: "constant", lo: s.a, hi: s.b, value })], via: "f is constant" };
  }
  if (isZeroPoly(d.num))
    return { value: [], via: "f″ is identically zero" };
  const { roots } = rationalFeatures(d, s.a, s.b, s.tol);
  yield { done: 1, of: 1, step: "isolated" };
  const out = [];
  for (const r of roots) {
    if (!r.tags.has("zero") || r.tags.has("pole") || r.tags.has("hole"))
      continue;
    const left = rfSign(d, r.lo);
    const right = rfSign(d, r.hi);
    const value = ri(rfValue(base.Nr, base.Dr, r));
    if (kind === "extrema") {
      const k2 = left > 0 && right < 0 ? "max" : left < 0 && right > 0 ? "min" : "flat";
      out.push(record({ kind: k2, ...placeOf(r), value, unique: true }));
    } else if (left !== right) {
      out.push(record({ kind: "inflection", ...placeOf(r), value, unique: true }));
    }
  }
  return { value: out, via: "exact Sturm isolation of the derivative's numerator" };
}
function makeEval(ast, s, order) {
  const bits = s.bits;
  const plain = (X) => encloseAst(ast, { ...s.env, [s.F.variable]: X }, bits);
  if (order === undefined || order > MAX_REMOVABLE_ORDER + 2 || !s.removable.length)
    return plain;
  return (X) => {
    for (const rem of s.removable) {
      const dist = lt(rem.c, X.lo) ? X.lo.subtract(rem.c) : lt(X.hi, rem.c) ? rem.c.subtract(X.hi) : ZERO4;
      if (le(dist, X.width)) {
        const g = removableEval(rem, order, s);
        const H = g && safe(g, new Iv(min(X.lo, rem.c), max(X.hi, rem.c)));
        if (H) {
          const P = isZero3(dist) ? null : safe(plain, X);
          return P ? P.intersect(H) ?? H : H;
        }
      }
    }
    return plain(X);
  };
}
function safe(fnc, X) {
  try {
    return fnc(X);
  } catch (e) {
    if (e instanceof AnalyticError)
      return null;
    throw e;
  }
}
function* generalZeros(ast, s, { pieces = 16, maxDepth = 48, maxMultiplicity = 4, maxBoxes = 2000, maxMs = 8000, sliceMs = 15, order } = {}) {
  const f = makeEval(ast, s, order);
  const ds = [];
  let cur = ast;
  for (let i = 0;i < maxMultiplicity; i++) {
    try {
      cur = derivative(cur, s.F.variable);
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      break;
    }
    ds.push(makeEval(cur, s, order === undefined ? undefined : order + i + 1));
  }
  const df = ds[0];
  const out = [];
  const seen = new Set;
  const pointSign = (x) => {
    const y = safe(f, Iv.point(x));
    if (!y)
      return NaN;
    if (y.isPoint && isZero3(y.lo))
      return 0;
    return gt(y.lo, ZERO4) ? 1 : lt(y.hi, ZERO4) ? -1 : null;
  };
  const addExact = (x) => {
    const k = x.toString();
    if (seen.has(k))
      return;
    seen.add(k);
    out.push({ kind: "exact", at: x, lo: x, hi: x, unique: true });
  };
  const atMost = (X) => {
    for (let m = 1;m <= ds.length; m++) {
      const y = safe(ds[m - 1], X);
      if (y && !y.containsZero())
        return m;
    }
    return;
  };
  const finish = (X, sLo, sHi) => {
    const change = sLo !== null && sHi !== null && !Number.isNaN(sLo) && !Number.isNaN(sHi) && sLo * sHi < 0;
    const m = atMost(X);
    const rec = { kind: change ? "sign-change" : "possible", lo: X.lo, hi: X.hi, sLo, sHi };
    if (m !== undefined)
      rec.atMost = m;
    if (change && m === 1)
      rec.unique = true;
    out.push(rec);
  };
  const krawczyk = (X, allowSpill = false) => {
    let unique = false;
    for (let it = 0;it < 60; it++) {
      const m = X.isPoint ? X.lo : middle(X.lo, X.hi);
      const fm = safe(f, Iv.point(m));
      const dX = df ? safe(df, X) : null;
      if (!fm || !dX || dX.containsZero())
        return unique ? X : null;
      if (fm.isPoint && isZero3(fm.lo))
        return { exact: m, X };
      const Y = roundDyadic(ONE3.divide(dX.mid), s.bits);
      const K = Iv.point(m).sub(fm.scale(Y)).add(Iv.point(ONE3).sub(dX.scale(Y)).mul(X.sub(m))).roundOut(s.bits + 16);
      const N = K.intersect(X);
      if (!N)
        return unique ? X : "none";
      if (lt(X.lo, K.lo) && lt(K.hi, X.hi))
        unique = true;
      if (!unique && allowSpill && lt(K.width.multiply(TWO), X.width) && (lt(K.lo, X.lo) || lt(X.hi, K.hi)))
        return { spill: K };
      if (unique && le(N.width, s.tol))
        return N;
      if (!unique && ge(N.width.multiply(TWO), X.width))
        return null;
      X = N;
    }
    return unique ? X : null;
  };
  const accept = (k, kbox) => {
    const inside = (u, v) => le(v.lo, u.lo) && le(u.hi, v.hi);
    if (out.some((r) => r.kbox && (inside(k, r.kbox) || inside(r, kbox))))
      return;
    const c = simplestBetween(k.lo, k.hi);
    if (pointSign(c) === 0)
      return addExact(c);
    const sl = pointSign(k.lo);
    const sh = pointSign(k.hi);
    if (sl === 0)
      addExact(k.lo);
    else if (sh === 0)
      addExact(k.hi);
    else
      out.push({ kind: "sign-change", lo: k.lo, hi: k.hi, unique: true, atMost: 1, sLo: sl, sHi: sh, kbox });
  };
  const stack = [];
  const work = (lo, hi, depth) => {
    const X = new Iv(lo, hi);
    const y = safe(f, X);
    const width = hi.subtract(lo);
    if (y === null) {
      const anyPoint = [lo, middle(lo, hi), hi].some((x) => safe(f, Iv.point(x)) !== null);
      if (!anyPoint || le(width, s.tol) || depth >= maxDepth)
        out.push({ kind: "undefined", lo, hi });
      else
        split(lo, hi, depth);
      return;
    }
    if (!y.containsZero())
      return;
    if (seen.has(lo.toString()) || seen.has(hi.toString())) {
      const dX = df ? safe(df, X) : null;
      if (dX && !dX.containsZero())
        return;
    }
    let k = krawczyk(X, true);
    if (k && k.spill) {
      const w = max(k.spill.width, s.tol.divide(new Rational2(4n)));
      const Xs = new Iv(max(s.a, k.spill.lo.subtract(w)), min(s.b, k.spill.hi.add(w)));
      const ks = krawczyk(Xs);
      if (ks && ks !== "none" && !ks.exact && ks.lo) {
        accept(ks, Xs);
        if (lt(lo, Xs.lo))
          stack.push([lo, Xs.lo, depth + 1]);
        if (lt(Xs.hi, hi))
          stack.push([Xs.hi, hi, depth + 1]);
        return;
      }
      if (ks === "none" || ks === null && le(Xs.width, s.tol)) {
        if (ks === null)
          finish(Xs, pointSign(Xs.lo), pointSign(Xs.hi));
        if (lt(lo, Xs.lo))
          stack.push([lo, Xs.lo, depth + 1]);
        if (lt(Xs.hi, hi))
          stack.push([Xs.hi, hi, depth + 1]);
        return;
      }
      k = krawczyk(X);
    }
    if (k === "none")
      return;
    if (k && k.exact) {
      addExact(k.exact);
      if (lt(k.exact, k.X.hi))
        stack.push([k.exact, k.X.hi, depth + 1]);
      if (lt(k.X.lo, k.exact))
        stack.push([k.X.lo, k.exact, depth + 1]);
      return;
    }
    if (k)
      return accept(k, X);
    if (le(y.mag, s.flat) && !(df && safe(df, X) && !safe(df, X).containsZero())) {
      return out.push({ kind: "possible", lo, hi, bound: y.mag, sLo: pointSign(lo), sHi: pointSign(hi) });
    }
    if (le(width, s.tol) || depth >= maxDepth)
      return finish(X, pointSign(lo), pointSign(hi));
    split(lo, hi, depth);
  };
  const split = (lo, hi, depth) => {
    const m = middle(lo, hi);
    if (pointSign(m) === 0)
      addExact(m);
    stack.push([m, hi, depth + 1], [lo, m, depth + 1]);
  };
  const { a, b } = s;
  if (pointSign(a) === 0)
    addExact(a);
  if (pointSign(b) === 0)
    addExact(b);
  const step = b.subtract(a).divide(new Rational2(BigInt(pieces)));
  const budget = maxBoxes;
  const tStart = Date.now();
  let capped = false;
  for (let i = 0;i < pieces; i++) {
    const lo = a.add(step.multiply(new Rational2(BigInt(i))));
    const hi = i === pieces - 1 ? b : lo.add(step);
    if (i < pieces - 1 && pointSign(hi) === 0)
      addExact(hi);
    if (gt(hi, lo))
      stack.push([lo, hi, 0]);
    let boxes = 0;
    let t0 = Date.now();
    const deadline = t0 + Math.max(50, (maxMs - (t0 - tStart)) / (pieces - i));
    while (stack.length) {
      if (boxes >= budget || Date.now() > deadline) {
        capped = true;
        for (const [l, h] of stack.splice(0))
          out.push({ kind: "possible", lo: l, hi: h, sLo: null, sHi: null, budget: true });
        break;
      }
      const [l, h, d] = stack.pop();
      work(l, h, d);
      boxes++;
      if (Date.now() - t0 > sliceMs) {
        yield { done: i, of: pieces, step: `piece ${i + 1}: ${boxes} boxes` };
        t0 = Date.now();
      }
    }
    yield { done: i + 1, of: pieces, step: "piece", partial: out.map(clean) };
  }
  if (capped)
    out.capped = true;
  return absorbNearExact(mergeAdjacent(out, atMost), ds, atMost, s);
}
function absorbNearExact(list, ds, atMost, s) {
  const exact = list.filter((r) => r.kind === "exact");
  const drop = new Set;
  for (const r of exact) {
    let k = 1;
    for (const d of ds) {
      const y = safe(d, Iv.point(r.at));
      if (y && y.isPoint && isZero3(y.lo))
        k++;
      else
        break;
    }
    const near = new Iv(r.at.subtract(s.tol), r.at.add(s.tol));
    const m = atMost(near);
    if (m !== undefined && m <= k)
      r.multiplicity = k;
    for (const o of list) {
      if (o.kind !== "possible")
        continue;
      if (o.lo.compareTo(r.at) !== 0 && o.hi.compareTo(r.at) !== 0)
        continue;
      const hull = new Iv(min(o.lo, r.at), max(o.hi, r.at));
      const mm = atMost(hull);
      if (mm !== undefined && mm <= k) {
        drop.add(o);
        r.multiplicity = k;
      }
    }
  }
  return list.filter((r) => !drop.has(r));
}
function mergeAdjacent(list, atMost) {
  list.sort((x, y) => x.lo.compareTo(y.lo) || x.hi.compareTo(y.hi));
  const out = [];
  for (const r of list) {
    const last = out.at(-1);
    if (last && last.kind === r.kind && (r.kind === "possible" || r.kind === "undefined") && last.hi.compareTo(r.lo) === 0) {
      last.hi = r.hi;
      last.sHi = r.sHi;
      if (r.kind === "possible") {
        if (last.bound || r.bound)
          last.bound = last.bound && r.bound ? max(last.bound, r.bound) : undefined;
        if (!last.bound)
          delete last.bound;
        const m = atMost(new Iv(last.lo, last.hi));
        if (m === undefined)
          delete last.atMost;
        else
          last.atMost = m;
      }
      continue;
    }
    out.push({ ...r });
  }
  return out;
}
function offHoles(s, list) {
  if (!s.holes.length)
    return list;
  return list.filter((r) => !(r.at && s.holes.some((h) => h.at && h.at.compareTo(r.at) === 0)));
}
function holeRecords(s) {
  const g = makeEval(s.F.ast, s, 0);
  return s.holes.map((h) => {
    const y = safe(g, new Iv(h.lo, h.hi));
    return record({ kind: "hole", ...h, ...y ? { value: ri(y) } : {}, unique: true });
  });
}
var budgetNote = (list) => list.some((r) => r.budget) ? "; work budget hit, so some brackets are left as possible (raise maxBoxes)" : "";
function clean(r) {
  const { sLo, sHi, kbox, ...rest } = r;
  return record(rest);
}
function zeroCore(ast) {
  let power = ONE3;
  let even = false;
  for (;; ) {
    if (ast.type === "call" && ast.name === "cbrt" && ast.args.length === 1) {
      power = power.multiply(new Rational2(1n, 3n));
      ast = ast.args[0];
    } else if (ast.type === "call" && (ast.name === "sqrt" || ast.name === "abs") && ast.args.length === 1) {
      if (ast.name === "sqrt")
        power = power.multiply(new Rational2(1n, 2n));
      even = true;
      ast = ast.args[0];
    } else if (ast.type === "op" && ast.op === "neg")
      ast = ast.args[0];
    else if (ast.type === "op" && ast.op === "^" && ast.args[1].type === "num" && ast.args[1].value.numerator > 0n) {
      const p = ast.args[1].value;
      power = power.multiply(p);
      if (p.denominator !== 1n || p.numerator % 2n === 0n)
        even = true;
      ast = ast.args[0];
    } else if (ast.type === "op" && ast.op === "*" && ast.args[0].type === "num" && !isZero3(ast.args[0].value))
      ast = ast.args[1];
    else if (ast.type === "op" && ast.op === "*" && ast.args[1].type === "num" && !isZero3(ast.args[1].value))
      ast = ast.args[0];
    else if (ast.type === "op" && ast.op === "/" && ast.args[1].type === "num")
      ast = ast.args[0];
    else
      return { ast, power, even };
  }
}
function* generalZerosStage(s) {
  const core = s.removable.length ? { ast: s.F.ast } : zeroCore(s.F.ast);
  let list = yield* generalZeros(core.ast, s, { ...s.opts, order: core.ast === s.F.ast ? 0 : undefined });
  if (core.ast !== s.F.ast) {
    const f = makeEval(s.F.ast, s);
    list = list.filter((r) => r.kind === "undefined" || safe(f, Iv.point(r.at ?? middle(r.lo, r.hi))) !== null || r.at);
    list = list.map((r) => {
      const { multiplicity, atMost, ...rest } = r;
      const out = { ...rest };
      const intPow = core.power.denominator === 1n ? core.power.numerator : null;
      if (multiplicity !== undefined && intPow)
        out.multiplicity = multiplicity * Number(intPow);
      if (core.even && r.kind === "sign-change")
        out.kind = "isolated";
      return out;
    });
  }
  return { value: offHoles(s, list).map(clean), via: `interval bisection with Krawczyk uniqueness tests${s.holes.length ? "; holes cancelled exactly" : ""}${budgetNote(list)}` };
}
function* generalCritical(s, kind) {
  const k = kind === "extrema" ? 1 : 2;
  let ast = s.F.ast;
  for (let i = 0;i < k; i++)
    ast = derivative(ast, s.F.variable);
  const next = makeEval(derivative(ast, s.F.variable), s, k + 1);
  const f0 = makeEval(s.F.ast, s, 0);
  const list = offHoles(s, yield* generalZeros(ast, s, { maxMultiplicity: 2, ...s.opts, order: k }));
  const out = [];
  for (const r of list) {
    if (r.kind === "undefined")
      continue;
    const X = new Iv(r.lo, r.hi);
    const v = safe(f0, X);
    if (!v)
      continue;
    const nx = safe(next, X);
    const proven = r.kind === "exact" || r.kind === "sign-change";
    let label = "possible";
    let unique = false;
    if (proven && nx && !nx.containsZero()) {
      label = kind === "extrema" ? gt(nx.lo, ZERO4) ? "min" : "max" : "inflection";
      unique = true;
    } else if (r.kind === "sign-change" && r.sLo && r.sHi) {
      label = kind === "extrema" ? r.sLo > 0 ? "max" : "min" : "inflection";
      unique = !!r.unique;
    }
    const touching = label === "possible" && r.sLo && r.sHi && r.sLo === r.sHi ? { touching: true } : {};
    out.push(record({ kind: label, ...r.at ? { at: r.at } : {}, lo: r.lo, hi: r.hi, value: ri(v), unique, ...touching }));
  }
  return { value: out, via: `zeros of f${kind === "extrema" ? "′" : "″"} by Krawczyk, classified by f${kind === "extrema" ? "″" : "‴"} or sign changes${budgetNote(list)}` };
}
function poleCandidates(ast, guards = [], out = []) {
  const ONE_AST = { type: "num", value: ONE3 };
  if (ast.type === "op") {
    const [x, y] = ast.args;
    switch (ast.op) {
      case "/":
        out.push({ num: x, den: y, guards });
        poleCandidates(x, [...guards, { ast: y, need: "nonzero" }], out);
        return out;
      case "+":
      case "-":
        poleCandidates(x, [...guards, { ast: y, need: "bounded" }], out);
        poleCandidates(y, [...guards, { ast: x, need: "bounded" }], out);
        return out;
      case "*":
        poleCandidates(x, [...guards, { ast: y, need: "nonzero" }], out);
        poleCandidates(y, [...guards, { ast: x, need: "nonzero" }], out);
        return out;
      case "neg":
        return poleCandidates(x, guards, out);
      case "^": {
        const neg = y.type === "op" && y.op === "neg" && y.args[0].type === "num" && y.args[0].value.denominator === 1n;
        const pos = y.type === "num" && y.value.denominator === 1n && y.value.numerator > 0n;
        if (neg)
          out.push({ num: ONE_AST, den: x, guards });
        else if (pos)
          poleCandidates(x, guards, out);
        return out;
      }
    }
  }
  if (ast.type === "call" && (ast.name === "log" || ast.name === "ln") && ast.args.length === 1) {
    out.push({ num: ONE_AST, den: ast.args[0], guards, source: "log" });
  }
  if (ast.type === "call" && ast.name === "tan") {
    out.push({ num: { type: "call", name: "sin", args: ast.args }, den: { type: "call", name: "cos", args: ast.args }, guards });
  }
  return out;
}
function allDenominators(ast, out = []) {
  if (ast.type === "op" && ast.op === "/")
    out.push(ast.args[1]);
  if (ast.type === "op" && ast.op === "^" && ast.args[1].type === "op" && ast.args[1].op === "neg")
    out.push(ast.args[0]);
  if (ast.type === "call" && ast.name === "tan")
    out.push({ type: "call", name: "cos", args: ast.args });
  for (const a of ast.args ?? [])
    allDenominators(a, out);
  return out;
}
function* generalPoles(s) {
  const out = [];
  const cands = poleCandidates(s.F.ast);
  const dens = allDenominators(s.F.ast);
  const near = (r) => {
    const pad = s.tol;
    return new Iv(r.lo.subtract(pad), r.hi.add(pad));
  };
  const guardsHold = (guards, X) => guards.every((g) => {
    const y = safe(makeEval(g.ast, s), X);
    return y && (g.need === "bounded" || !y.containsZero());
  });
  const key = (r) => `${r.lo}|${r.hi}`;
  const poleKeys = new Set;
  let i = 0;
  for (const { num, den, guards, source } of cands) {
    const list = yield* generalZeros(den, s, { ...s.opts, maxMultiplicity: 2 });
    const numEval = makeEval(num, s);
    for (const r of list) {
      if (r.kind !== "exact" && r.kind !== "sign-change")
        continue;
      const X = near(r);
      const nv = safe(numEval, X);
      if (nv && !nv.containsZero() && guardsHold(guards, X)) {
        const where = r.at ? { at: r.at, lo: r.at, hi: r.at } : { lo: r.lo, hi: r.hi };
        if (!poleKeys.has(key(where))) {
          poleKeys.add(key(where));
          out.push(record({ kind: "pole", ...where, unique: !!r.unique, ...source ? { source } : {} }));
        }
      }
    }
    yield { done: ++i, of: cands.length + dens.length, step: "denominator" };
  }
  out.push(...holeRecords(s));
  for (const den of dens) {
    const list = yield* generalZeros(den, s, { ...s.opts, maxMultiplicity: 2 });
    for (const r of list) {
      if (r.kind !== "exact" && r.kind !== "sign-change")
        continue;
      const where = r.at ? { at: r.at, lo: r.at, hi: r.at } : { lo: r.lo, hi: r.hi };
      const hit = out.some((p) => le(p.lo, where.hi) && le(where.lo, p.hi));
      if (!hit)
        out.push(record({ kind: "undefined", ...where }));
    }
    yield { done: ++i, of: cands.length + dens.length, step: "denominator" };
  }
  out.sort((x, y) => x.lo.compareTo(y.lo));
  return { value: out, via: `zeros of denominators; poles where the blow-up provably reaches f${s.holes.length ? "; holes from the exact gcd of the rational part" : ""}` };
}
function isPiecewise(f, opts) {
  if (f && typeof f === "object" && typeof f.segments === "function")
    return true;
  return (typeof f === "string" || Array.isArray(f)) && fn(f, { variable: opts.variable, params: opts.params }).segments !== undefined;
}
function quickZeros(F, a, b, n = 512) {
  const g = compileFloat(F.ast);
  const env = floatEnv(F.params);
  const at = (x) => {
    env[F.variable] = x;
    return g(env);
  };
  const A = a.toNumber();
  const B = b.toNumber();
  const out = [];
  let x0 = A;
  let y0 = at(A);
  if (y0 === 0)
    out.push({ kind: "guess", at: A });
  for (let i = 1;i <= n; i++) {
    const x1 = A + (B - A) * i / n;
    const y1 = at(x1);
    if (y1 === 0)
      out.push({ kind: "guess", at: x1 });
    else if (Number.isFinite(y0) && Number.isFinite(y1) && y0 * y1 < 0) {
      let lo = x0;
      let hi = x1;
      let ylo = y0;
      for (let k = 0;k < 60; k++) {
        const m = (lo + hi) / 2;
        const ym = at(m);
        if (ym === 0 || m === lo || m === hi) {
          lo = hi = m;
          break;
        }
        if (Math.sign(ym) === Math.sign(ylo))
          [lo, ylo] = [m, ym];
        else
          hi = m;
      }
      const mid = (lo + hi) / 2;
      if (Math.abs(at(mid)) < 1e6)
        out.push({ kind: "guess", at: mid });
    }
    x0 = x1;
    y0 = y1;
  }
  return { value: out, trust: "rough" };
}
function quickCritical(F, a, b, k) {
  let d = F;
  for (let i = 0;i < k; i++)
    d = d.derivative();
  const z = quickZeros(d, a, b).value;
  return { value: z.map((g) => ({ kind: "guess", at: g.at, value: F.float(g.at) })), trust: "rough" };
}
function zeros(f, interval, opts = {}) {
  if (isPiecewise(f, opts))
    return fn(f, opts).zeros(interval, opts);
  const s = setup(f, interval, opts);
  if (!s.rf && isNumZero(simplify(s.F.ast)))
    return new Refinement(() => ({ value: [{ kind: "everywhere", lo: s.a, hi: s.b }], trust: "good" }), () => everywhereZero(s));
  return new Refinement(() => s.rf && isZeroPoly(s.rf.num) ? { value: [{ kind: "everywhere", lo: s.a, hi: s.b }], trust: "good" } : quickZeros(s.F, s.a, s.b), () => s.rf ? rationalZeros(s) : generalZerosStage(s));
}
function asQuotients(ast) {
  if (!ast.args)
    return ast;
  const args = ast.args.map(asQuotients);
  if (ast.type === "op" && ast.op === "^") {
    const c = constantRational(args[1]);
    if (c && c.numerator < 0n) {
      const one = { type: "num", value: new Rational2(1n) };
      return { type: "op", op: "/", args: [one, { type: "op", op: "^", args: [args[0], { type: "num", value: c.negate() }] }] };
    }
  }
  return { ...ast, args };
}
function poles(f, interval, opts = {}) {
  if (isPiecewise(f, opts))
    return fn(f, opts).poles(interval, opts);
  const s = setup(f, interval, opts);
  return new Refinement(() => ({ value: [], trust: "unsure" }), () => s.rf ? rationalPoles(s) : generalPoles({ ...s, F: fn(asQuotients(s.F.ast), { variable: s.F.variable, params: s.F.params }) }));
}
function extrema(f, interval, opts = {}) {
  if (isPiecewise(f, opts))
    return fn(f, opts).extrema(interval, opts);
  const s = setup(f, interval, opts);
  return new Refinement(() => quickCritical(s.F, s.a, s.b, 1), () => s.rf ? rationalCritical(s, "extrema") : generalCritical(s, "extrema"));
}
function inflections(f, interval, opts = {}) {
  if (isPiecewise(f, opts))
    return fn(f, opts).inflections(interval, opts);
  const s = setup(f, interval, opts);
  return new Refinement(() => quickCritical(s.F, s.a, s.b, 2), () => s.rf ? rationalCritical(s, "inflections") : generalCritical(s, "inflections"));
}

// ../../shelf/analytic/src/piecewise.js
var q3 = (v) => v instanceof Rational2 ? v : typeof v === "number" || typeof v === "string" ? toRational(v) : toQ(v);
var EVERYTHING = new Set(["all", "else", "otherwise", "always", ""]);
var CONSTANTS2 = new Set(["pi", "e"]);
function viaCore(run) {
  try {
    return run();
  } catch (error) {
    if (error instanceof AnalyticError)
      throw error;
    const message = String(error.message).replace(/^Region: /, "");
    return refuse(/more than \d+ pieces/.test(message) ? "budget" : "bad-region", message);
  }
}

class Region {
  static from(spec, opts = {}) {
    if (spec instanceof Region)
      return spec;
    return new Region(spec, opts);
  }
  constructor(spec, { variable = "x", params = {} } = {}) {
    this.variable = variable;
    this.params = evalParams(params);
    if (typeof spec === "function") {
      this.fn = spec;
      this.text = spec.toString();
      this.core = null;
      this.alternatives = null;
      this.integer = null;
      Object.freeze(this);
      return;
    }
    if (spec instanceof Region2)
      spec = spec.text;
    this.text = String(spec).trim();
    const text = EVERYTHING.has(this.text.toLowerCase()) ? `_:${variable}:_` : this.text;
    this.core = viaCore(() => Region2.parse(text, { variable, params: this.params }));
    if (CONSTANTS2.has(this.core.integer)) {
      refuse("bad-region", `bounds must be rational expressions; pi and e are not supported in bounds yet`);
    }
    this.integer = this.core.integer;
    this.alternatives = this.core.alternatives;
    Object.freeze(this);
  }
  match(x) {
    if (this.fn) {
      const r = this.fn(q3(x));
      return r ? { n: null } : null;
    }
    return viaCore(() => this.core.match(q3(x)));
  }
  test(x) {
    return this.match(x) !== null;
  }
  intervals(a, b) {
    if (this.fn)
      return null;
    return viaCore(() => this.core.intervals(q3(a), q3(b)));
  }
  breakpoints(a, b) {
    if (this.fn)
      return null;
    return viaCore(() => this.core.breakpoints(q3(a), q3(b)));
  }
  toString() {
    return this.text;
  }
}
function where(strings, ...values) {
  let text = strings[0];
  values.forEach((v, i) => text += String(v) + strings[i + 1]);
  return new Region(text);
}
function parsePiecewiseText(text) {
  if (!/\bif\b|\botherwise\b/.test(text))
    return null;
  const parts = text.split(/;|\n/).map((s) => s.trim()).filter(Boolean);
  return parts.map((p) => {
    const m = /^(.*?)\s+if\s+(.*)$/.exec(p);
    if (m)
      return [m[2], m[1]];
    const o = /^(.*?)\s+(otherwise|else)$/.exec(p);
    if (o)
      return ["all", o[1]];
    return refuse("bad-piecewise", `"${p}" should read "rule if region" or "rule otherwise"`);
  });
}

class PiecewiseFunction {
  #cache = new Map;
  constructor(pieces, { variable = "x", params = {} } = {}) {
    if (typeof pieces === "string")
      pieces = parsePiecewiseText(pieces) ?? refuse("bad-piecewise", "no pieces found");
    this.variable = variable;
    this.params = Object.freeze({ ...params });
    this.pieces = Object.freeze(pieces.map(([region, rule]) => {
      const R = Region.from(region, { variable, params });
      const ast = typeof rule === "number" || typeof rule === "bigint" ? { type: "num", value: q3(rule) } : rule instanceof AnalyticFunction ? rule.ast : toAst(rule);
      return Object.freeze({ region: R, ast });
    }));
    for (const p of this.pieces) {
      for (const name of freeVariables(p.ast)) {
        if (name !== variable && !(name in params) && name !== p.region.integer) {
          refuse("unbound", `${name} has no value in the rule ${format(p.ast)}`);
        }
      }
    }
    Object.freeze(this);
  }
  toString() {
    return this.pieces.map((p) => `${format(p.ast)} if ${p.region}`).join("; ");
  }
  with(p) {
    return new PiecewiseFunction(this.pieces.map((x) => [x.region.fn ?? x.region.text, x.ast]), { variable: this.variable, params: { ...this.params, ...p } });
  }
  rule(i, n = null) {
    const key = `${i}|${n}`;
    let f = this.#cache.get(key);
    if (!f) {
      const p = this.pieces[i];
      const params = { ...this.params };
      if (p.region.integer)
        params[p.region.integer] = new Rational2(BigInt(n ?? 0));
      f = new AnalyticFunction(p.ast, { variable: this.variable, params });
      this.#cache.set(key, f);
    }
    return f;
  }
  locate(x) {
    for (let i = 0;i < this.pieces.length; i++) {
      const m = this.pieces[i].region.match(x);
      if (m)
        return { index: i, n: m.n, f: this.rule(i, m.n) };
    }
    return null;
  }
  float(x) {
    let X;
    try {
      X = toRational(x);
    } catch {
      return NaN;
    }
    const at = this.locate(X);
    return at ? at.f.float(x) : NaN;
  }
  segments(a, b) {
    a = q3(a);
    b = q3(b);
    const pts = [a, b];
    for (const p of this.pieces) {
      const bp = p.region.breakpoints(a, b);
      if (bp === null)
        refuse("no-breakpoints", "a region given as a function has no known breakpoints; interval questions need chain regions");
      pts.push(...bp);
    }
    pts.sort((x, y) => x.compareTo(y));
    const uniq = pts.filter((p, i) => i === 0 || p.compareTo(pts[i - 1]) !== 0);
    const out = [];
    const put = (lo, hi, at) => {
      const probe = at ?? lo.add(hi).divide(new Rational2(2n));
      const m = this.locate(probe);
      out.push({ lo, hi, at, index: m?.index ?? null, n: m?.n ?? null, f: m?.f ?? null });
    };
    for (let i = 0;i < uniq.length; i++) {
      put(uniq[i], uniq[i], uniq[i]);
      if (i + 1 < uniq.length)
        put(uniq[i], uniq[i + 1], undefined);
    }
    return out;
  }
  derivative() {
    return new PiecewiseFunction(this.pieces.map((p) => [p.region, derivative(p.ast, this.variable)]), { variable: this.variable, params: this.params });
  }
  value(x, opts = {}) {
    const X = q3(x);
    const at = this.locate(X);
    if (!at) {
      return new Refinement(() => ({ value: NaN, trust: "good" }), function* () {
        return refuse("undefined", `no piece is defined at ${X}`);
      });
    }
    return at.f.value(X, opts);
  }
  range(interval, opts = {}) {
    const I = Iv.from(interval);
    const self = this;
    return new Refinement(() => {
      const n = 512;
      let lo = Infinity;
      let hi = -Infinity;
      const a = I.lo.toNumber();
      const b = I.hi.toNumber();
      for (let i = 0;i <= n; i++) {
        const y = self.float(a + (b - a) * i / n);
        if (Number.isFinite(y)) {
          lo = Math.min(lo, y);
          hi = Math.max(hi, y);
        }
      }
      return { value: [lo, hi], trust: "rough" };
    }, function* () {
      let acc = null;
      const segs = self.segments(I.lo, I.hi);
      let k = 0;
      for (const s of segs) {
        k++;
        if (!s.f)
          continue;
        let iv;
        if (s.at)
          iv = Iv.from(s.f.value(s.at, { digits: opts.digits ?? 6 }).exact());
        else {
          const r = s.f.range(new Iv(s.lo, s.hi), opts);
          for (const st of r.stages())
            if (st.stage === "progress")
              yield { done: k, of: segs.length, step: "piece", partial: acc?.toRationalInterval() };
          iv = Iv.from(r.exact());
        }
        acc = acc ? acc.hull(iv) : iv;
      }
      if (!acc)
        refuse("undefined", "no piece is defined on this interval");
      return { value: acc.toRationalInterval(), via: `certified range on ${segs.filter((s) => s.f && !s.at).length} pieces (closures of the pieces)` };
    });
  }
  integral(a, b, opts = {}) {
    const A = q3(a);
    const B = q3(b);
    const self = this;
    return new Refinement(() => {
      const value = gaussLegendre((t) => self.float(t), A.toNumber(), B.toNumber(), 64);
      return { value, trust: Number.isFinite(value) ? "rough" : "unsure" };
    }, function* () {
      const [lo, hi, sgn] = lt(A, B) ? [A, B, ONE3] : [B, A, ONE3.negate()];
      let acc = Iv.point(ZERO4);
      const segs = self.segments(lo, hi).filter((s) => !s.at && lt(s.lo, s.hi));
      let k = 0;
      for (const s of segs) {
        if (!s.f)
          refuse("undefined", `no piece is defined on (${s.lo}, ${s.hi})`);
        acc = acc.add(Iv.from(s.f.integral(s.lo, s.hi, opts).exact()));
        yield { done: ++k, of: segs.length, step: "piece", partial: acc.scale(sgn).toRationalInterval() };
      }
      return { value: acc.scale(sgn).toRationalInterval(), via: `sum of certified integrals over ${segs.length} pieces` };
    });
  }
  breaks(interval, opts = {}) {
    const I = Iv.from(interval);
    const self = this;
    const digits = opts.digits ?? 12;
    const valueOf = (f, x) => {
      if (!f)
        return null;
      try {
        return f.value(x, { digits }).exact();
      } catch (e) {
        if (e instanceof AnalyticError)
          return null;
        throw e;
      }
    };
    return new Refinement(() => ({ value: [], trust: "unsure" }), function* () {
      const segs = self.segments(I.lo, I.hi);
      const regionPoints = new Set(self.pieces.flatMap((p) => p.region.breakpoints(I.lo, I.hi).map(String)));
      const out = [];
      for (let i = 0;i < segs.length; i++) {
        const s = segs[i];
        if (!s.at)
          continue;
        const left = valueOf(segs[i - 1]?.f, s.at);
        const right = valueOf(segs[i + 1]?.f, s.at);
        const value = valueOf(s.f, s.at);
        const leftPiece = segs[i - 1]?.index ?? null;
        const rightPiece = segs[i + 1]?.index ?? null;
        const interior = i > 0 && i < segs.length - 1;
        if (!interior && !regionPoints.has(s.at.toString()))
          continue;
        if (interior && leftPiece === rightPiece && leftPiece === s.index && segs[i - 1].n === segs[i + 1].n)
          continue;
        const same = (u, v) => u && v && u.low.compareTo(v.low) === 0 && u.high.compareTo(v.high) === 0 && u.low.compareTo(u.high) === 0;
        const apart = (u, v) => u && v && (lt(u.high, v.low) || lt(v.high, u.low));
        let kind = "unproven";
        if (!left || !right)
          kind = "edge";
        else if (apart(left, right))
          kind = "jump";
        else if (same(left, right))
          kind = value && same(left, value) ? "continuous" : "removable";
        out.push(Object.freeze({ at: s.at, value, left, right, kind, defined: !!value }));
        yield { done: i + 1, of: segs.length, step: "break" };
      }
      return { value: out, via: "one-sided limits from each piece's rule" };
    });
  }
}
for (const name of ["zeros", "extrema", "inflections", "poles"]) {
  PiecewiseFunction.prototype[name] = function(interval, opts = {}) {
    const I = Iv.from(Array.isArray(interval) ? new Iv(q3(interval[0]), q3(interval[1])) : interval);
    const self = this;
    return new Refinement(() => {
      const out = [];
      for (const s of self.segments(I.lo, I.hi)) {
        if (!s.f || s.at)
          continue;
        out.push(...exports_roots[name](s.f, [s.lo, s.hi], opts).quick.value);
      }
      return { value: out, trust: "rough" };
    }, function* () {
      const out = [];
      const segs = self.segments(I.lo, I.hi);
      let k = 0;
      for (const s of segs) {
        k++;
        if (!s.f)
          continue;
        if (s.at) {
          if (name === "zeros") {
            try {
              const v = s.f.value(s.at).exact();
              if (isZero3(v.low) && isZero3(v.high))
                out.push(Object.freeze({ kind: "exact", at: s.at, lo: s.at, hi: s.at, unique: true }));
            } catch (e) {
              if (!(e instanceof AnalyticError))
                throw e;
            }
          }
          continue;
        }
        const list = exports_roots[name](s.f, [s.lo, s.hi], opts).exact();
        for (const r of list) {
          if (r.at && (r.at.compareTo(s.lo) === 0 || r.at.compareTo(s.hi) === 0))
            continue;
          out.push(Object.freeze({ ...r, piece: s.index, ...s.n !== null ? { n: s.n } : {} }));
        }
        yield { done: k, of: segs.length, step: "piece", partial: out.slice() };
      }
      out.sort((x, y) => x.lo.compareTo(y.lo));
      return { value: out, via: `${name} piece by piece on ${segs.filter((s) => s.f && !s.at).length} pieces` };
    });
  };
}
function piecewise(pieces, opts) {
  return new PiecewiseFunction(pieces, opts);
}

// ../../shelf/analytic/src/multi.js
var q4 = (x) => typeof x === "string" ? toRational(x) : typeof x === "number" && !Number.isInteger(x) ? toRational(x) : toQ(x);
var R3 = (iv, bits) => iv.roundOut(bits, 6000);
var IZ = Iv.point(ZERO4);
var HALF2 = new Rational2(1n, 2n);
function share(ast) {
  const seen = new Map;
  const ids = new Map;
  const go = (node) => {
    let key;
    let made = node;
    if (node.type === "num")
      key = `n${node.value}`;
    else if (node.type === "var" || node.type === "const")
      key = `${node.type[0]}${node.name}`;
    else {
      const args = node.args.map(go);
      key = `${node.type === "op" ? "o" : "c"}${node.op ?? node.name}(${args.map((a) => ids.get(a)).join(",")})`;
      if (args.some((a, i) => a !== node.args[i]))
        made = { ...node, args };
    }
    const have = seen.get(key);
    if (have)
      return have;
    seen.set(key, made);
    ids.set(made, ids.size);
    return made;
  };
  return go(ast);
}
var unaryCache = new Map;
function unaryDerivatives(key, make) {
  let r = unaryCache.get(key);
  if (!r) {
    const f = make(v("u"));
    const d1 = simplify(derivative(f, "u"));
    const d2 = simplify(derivative(d1, "u"));
    unaryCache.set(key, r = { f, d1, d2, higher: [f, d1, d2] });
  }
  return r;
}
function unaryOrder(trees, k) {
  while (trees.higher.length <= k)
    trees.higher.push(simplify(derivative(trees.higher[trees.higher.length - 1], "u")));
  return trees.higher[k];
}
var FACT2 = [1n];
for (let k = 1n;k <= 40n; k++)
  FACT2.push(FACT2[FACT2.length - 1] * k);
function unaryTaylor(key, make, a0, K, env, bits) {
  const at = { ...env, u: a0 };
  const U = v("u");
  const scaleK = (iv, k) => iv.scale(new Rational2(1n, FACT2[k]));
  if (key === "sqrt")
    key = "pow 1/2";
  if (key === "exp") {
    const e = encloseAst(call("exp", U), at, bits);
    return Array.from({ length: K + 1 }, (_, k) => scaleK(e, k));
  }
  if (key === "sin" || key === "cos") {
    const sn = encloseAst(call("sin", U), at, bits);
    const cs = encloseAst(call("cos", U), at, bits);
    const cycle = [sn, cs, sn.neg(), cs.neg()];
    const shift = key === "sin" ? 0 : 1;
    return Array.from({ length: K + 1 }, (_, k) => scaleK(cycle[(k + shift) % 4], k));
  }
  if (key === "sinh" || key === "cosh") {
    const sh = encloseAst(call("sinh", U), at, bits);
    const ch = encloseAst(call("cosh", U), at, bits);
    return Array.from({ length: K + 1 }, (_, k) => scaleK(k % 2 === 0 === (key === "sinh") ? sh : ch, k));
  }
  if (key === "recip" || key === "log") {
    const out = [encloseAst(key === "log" ? call("log", U) : op("/", num(1), U), at, bits)];
    const inv = key === "log" ? encloseAst(op("/", num(1), U), at, bits) : out[0];
    let power = key === "log" ? Iv.point(ONE3) : inv;
    for (let k = 1;k <= K; k++) {
      power = R3(power.mul(inv), bits);
      out.push(key === "log" ? power.scale(new Rational2(k % 2 ? 1n : -1n, BigInt(k))) : k % 2 ? power.neg() : power);
    }
    return out;
  }
  if (key.startsWith("pow ")) {
    const c = toRational(key.slice(4));
    if (c.denominator === 1n && c.numerator >= 0n && c.numerator <= 64n) {
      const n = Number(c.numerator);
      const out = [];
      let binom = 1n;
      for (let k = 0;k <= K; k++) {
        out.push(k > n ? IZ : R3(a0.pow(n - k).scale(new Rational2(binom)), bits));
        binom = binom * BigInt(n - k) / BigInt(k + 1);
      }
      return out;
    }
    if (le(a0.lo, ZERO4) && ge(a0.hi, ZERO4))
      refuse("not-smooth", "a fractional power has no derivative at 0");
    const inv = R3(encloseAst(op("/", num(1), U), at, bits), bits);
    let power = R3(encloseAst(op("^", U, num(c)), at, bits), bits);
    const out = [];
    let binom = ONE3;
    for (let k = 0;k <= K; k++) {
      out.push(power.scale(binom));
      power = R3(power.mul(inv), bits);
      binom = binom.multiply(c.subtract(new Rational2(BigInt(k)))).divide(new Rational2(BigInt(k + 1)));
    }
    return out;
  }
  const trees = unaryDerivatives(key, make);
  return Array.from({ length: K + 1 }, (_, k) => scaleK(encloseAst(unaryOrder(trees, k), at, bits), k));
}
function taylorAlong(ast, env, name, bits = 64, K = 4, scale = null) {
  const P = BigInt(bits + 64);
  const UNIT = 1n << P;
  const floor = (r) => {
    const n = r.numerator << P;
    const d = r.denominator;
    const quotient = n / d;
    return n < 0n && n % d !== 0n ? quotient - 1n : quotient;
  };
  const from = (iv) => [floor(iv.lo), -floor(iv.hi.negate())];
  const toIv = ([lo, hi]) => new Iv(new Rational2(lo, UNIT), new Rational2(hi, UNIT));
  const Z = [0n, 0n];
  const U1 = [UNIT, UNIT];
  const isZero = (x) => x[0] === 0n && x[1] === 0n;
  const zero = () => new Array(K + 1).fill(Z);
  const fdiv = (n, d) => {
    const quotient = n / d;
    return n % d !== 0n && n < 0n !== d < 0n ? quotient - 1n : quotient;
  };
  const cdiv = (n, d) => -fdiv(-n, d);
  const memo = new Map;
  let smooth = true;
  const go = (node) => {
    if (node.type !== "op" && node.type !== "call")
      return eval1(node);
    let r = memo.get(node);
    if (r === undefined)
      memo.set(node, r = eval1(node));
    return r;
  };
  const constant = (val) => {
    const c = zero();
    c[0] = val;
    return c;
  };
  const isConstant = (a) => a.every((x, k) => k === 0 || isZero(x));
  const wsum = (x, y, j, lo0, hi0, w) => {
    let lo = 0n;
    let hi = 0n;
    for (let i = lo0;i <= hi0; i++) {
      const p = x[i];
      const q2 = y[j - i];
      if (isZero(p) || isZero(q2))
        continue;
      const weight = w ? w(i) : 1n;
      if (weight === 0n)
        continue;
      let least;
      let most;
      if (p[0] >= 0n && q2[0] >= 0n) {
        least = p[0] * q2[0];
        most = p[1] * q2[1];
      } else {
        const p1 = p[0] * q2[0];
        const p2 = p[0] * q2[1];
        const p3 = p[1] * q2[0];
        const p4 = p[1] * q2[1];
        least = p1 < p2 ? p1 : p2;
        if (p3 < least)
          least = p3;
        if (p4 < least)
          least = p4;
        most = p1 > p2 ? p1 : p2;
        if (p3 > most)
          most = p3;
        if (p4 > most)
          most = p4;
      }
      if (weight > 0n) {
        lo += least * weight;
        hi += most * weight;
      } else {
        lo += most * weight;
        hi += least * weight;
      }
    }
    return [lo, hi];
  };
  const settle = ([lo, hi], d = 1n) => [fdiv(lo, d << P), cdiv(hi, d << P)];
  const mulI = (x, y) => settle(wsum([x], [y], 0, 0, 0));
  const recipI = (y) => {
    if (y[0] <= 0n && y[1] >= 0n)
      refuse("division-by-zero", "division by an interval that contains 0");
    const sq = UNIT * UNIT;
    return y[0] > 0n ? [fdiv(sq, y[1]), cdiv(sq, y[0])] : [fdiv(sq, y[1]), cdiv(sq, y[0])];
  };
  const mul = (a, b) => {
    const out = [];
    for (let k = 0;k <= K; k++)
      out.push(settle(wsum(a, b, k, 0, k)));
    return out;
  };
  const neg = (a) => a.map((x) => [-x[1], -x[0]]);
  const addS = (a, b) => a.map((x, k) => [x[0] + b[k][0], x[1] + b[k][1]]);
  const big = (i) => BigInt(i);
  const value = (a0, make) => from(encloseAst(make(v("u")), { ...env, u: toIv(a0) }, bits));
  const integrate = (a, b0, gOf) => {
    const b = zero();
    b[0] = b0;
    const g = [];
    for (let j = 1;j <= K; j++) {
      g[j - 1] = gOf(b, j - 1);
      b[j] = settle(wsum(a, g, j, 1, j, big), big(j));
    }
    return b;
  };
  const recipS = (a) => {
    const inv = recipI(a[0]);
    const b = zero();
    b[0] = inv;
    for (let j = 1;j <= K; j++) {
      const t = settle(wsum(a, b, j, 1, j));
      b[j] = mulI([-t[1], -t[0]], inv);
    }
    return b;
  };
  const expS = (a) => integrate(a, value(a[0], (u) => call("exp", u)), (b, i) => b[i]);
  const logS = (a) => {
    const b = zero();
    b[0] = value(a[0], (u) => call("log", u));
    const inv = recipI(a[0]);
    for (let j = 1;j <= K; j++) {
      const t = j > 1 ? settle(wsum(b, a, j, 1, j - 1, big), big(j)) : Z;
      b[j] = mulI([a[j][0] - t[1], a[j][1] - t[0]], inv);
    }
    return b;
  };
  const powS = (a, c) => {
    if (c.denominator === 1n && c.numerator >= 0n && c.numerator <= 64n) {
      let out = constant(U1);
      let base = a;
      for (let n = c.numerator;n > 0n; n >>= 1n) {
        if (n & 1n)
          out = mul(out, base);
        if (n > 1n)
          base = mul(base, base);
      }
      return out;
    }
    if (a[0][0] <= 0n && a[0][1] >= 0n)
      refuse("not-smooth", "a fractional or negative power has no derivative at 0");
    const b = zero();
    b[0] = value(a[0], (u) => op("^", u, num(c)));
    const inv = recipI(a[0]);
    for (let j = 1;j <= K; j++) {
      const t = settle(wsum(a, b, j, 1, j, (i) => c.numerator * big(i) - c.denominator * big(j - i)), big(j) * c.denominator);
      b[j] = mulI(t, inv);
    }
    return b;
  };
  const trig = (a, hyperbolic) => {
    const s = zero();
    const c = zero();
    s[0] = value(a[0], (u) => call(hyperbolic ? "sinh" : "sin", u));
    c[0] = value(a[0], (u) => call(hyperbolic ? "cosh" : "cos", u));
    for (let j = 1;j <= K; j++) {
      s[j] = settle(wsum(a, c, j, 1, j, big), big(j));
      const t = settle(wsum(a, s, j, 1, j, big), big(j));
      c[j] = hyperbolic ? t : [-t[1], -t[0]];
    }
    return [s, c];
  };
  const one = () => constant(U1);
  const square = (a) => mul(a, a);
  const apply = (fname, a) => {
    switch (fname) {
      case "exp":
        return expS(a);
      case "log":
        return logS(a);
      case "sin":
        return trig(a, false)[0];
      case "cos":
        return trig(a, false)[1];
      case "sinh":
        return trig(a, true)[0];
      case "cosh":
        return trig(a, true)[1];
      case "sqrt":
        return powS(a, new Rational2(1n, 2n));
      case "cbrt":
        return powS(a, new Rational2(1n, 3n));
      case "log1p":
        return logS(addS(one(), a));
      case "tan":
      case "tanh": {
        const sq = [];
        return integrate(a, value(a[0], (u) => call(fname, u)), (b, i) => {
          sq[i] = settle(wsum(b, b, i, 0, i));
          const t = fname === "tan" ? sq[i] : [-sq[i][1], -sq[i][0]];
          return i === 0 ? [t[0] + UNIT, t[1] + UNIT] : t;
        });
      }
      case "atan": {
        const g = recipS(addS(one(), square(a)));
        return integrate(a, value(a[0], (u) => call("atan", u)), (_b, i) => g[i]);
      }
      case "asin":
      case "acos": {
        const g = powS(addS(one(), neg(square(a))), new Rational2(-1n, 2n));
        const signed = fname === "asin" ? g : neg(g);
        return integrate(a, value(a[0], (u) => call(fname, u)), (_b, i) => signed[i]);
      }
      case "fresnelS":
      case "fresnelC": {
        const halfPi = from(encloseAst(op("/", { type: "const", name: "pi" }, num(2)), {}, bits));
        const g = trig(mul(constant(halfPi), square(a)), false)[fname === "fresnelS" ? 0 : 1];
        return integrate(a, value(a[0], (u) => call(fname, u)), (_b, i) => g[i]);
      }
      case "Si": {
        const g = mul(trig(a, false)[0], recipS(a));
        return integrate(a, value(a[0], (u) => call("Si", u)), (_b, i) => g[i]);
      }
      case "lgamma":
      case "gamma":
      case "digamma":
      case "trigamma": {
        const a0 = toIv(a[0]);
        const start = fname === "digamma" ? 0 : fname === "trigamma" ? 1 : -1;
        const F = [];
        for (let k = 0;k <= K; k++) {
          const m = start + k;
          const iv = m < 0 ? lgammaIv(a0, bits) : polygammaIv(m, a0, bits);
          F.push(from(iv.scale(new Rational2(1n, FACT2[k]))));
        }
        const out = zero();
        out[0] = F[0];
        const tail = a.map((x, k) => k === 0 ? Z : x);
        let power = constant(U1);
        for (let k = 1;k <= K; k++) {
          power = mul(power, tail);
          for (let j = k;j <= K; j++) {
            const t = mulI(F[k], power[j]);
            out[j] = [out[j][0] + t[0], out[j][1] + t[1]];
          }
        }
        return fname === "gamma" ? expS(out) : out;
      }
      case "erf": {
        const factor = from(encloseAst(op("/", num(2), call("sqrt", { type: "const", name: "pi" })), {}, bits));
        const g = mul(constant(factor), expS(neg(square(a))));
        return integrate(a, value(a[0], (u) => call("erf", u)), (_b, i) => g[i]);
      }
    }
    return refuse("bad-expression", `cannot expand ${fname}`);
  };
  const besselS = (a, n) => {
    const a0 = toIv(a[0]);
    const rows = new Map;
    for (let m = n - K;m <= n + K; m++) {
      const row = zero();
      row[0] = from(besselJIv(m, a0, bits));
      rows.set(m, row);
    }
    for (let j = 1;j <= K; j++) {
      for (let m = n - K + j;m <= n + K - j; m++) {
        const below = rows.get(m - 1);
        const above = rows.get(m + 1);
        const diff = [];
        for (let i = 0;i < j; i++)
          diff.push([below[i][0] - above[i][1], below[i][1] - above[i][0]]);
        rows.get(m)[j] = settle(wsum(a, diff, j, 1, j, big), 2n * big(j));
      }
    }
    return rows.get(n);
  };
  const compose = (a, fname, make, run) => {
    if (isConstant(a))
      return constant(value(a[0], make));
    try {
      return run();
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      const out = constant(value(a[0], make));
      smooth = false;
      return out;
    }
  };
  const eval1 = (node) => {
    switch (node.type) {
      case "num":
        return constant(from(Iv.point(node.value)));
      case "const":
        return constant(from(encloseAst(node, env, bits)));
      case "var": {
        const val = env[node.name];
        if (val === undefined)
          refuse("unbound", `no value for ${node.name}`);
        const c = constant(from(val));
        if (node.name === name)
          c[1] = scale ? from(Iv.point(scale)) : U1;
        return c;
      }
      case "op": {
        if (node.op === "neg")
          return neg(go(node.args[0]));
        if (node.op === "+")
          return addS(go(node.args[0]), go(node.args[1]));
        if (node.op === "-")
          return addS(go(node.args[0]), neg(go(node.args[1])));
        if (node.op === "*")
          return mul(go(node.args[0]), go(node.args[1]));
        if (node.op === "/") {
          const b = go(node.args[1]);
          return mul(go(node.args[0]), compose(b, "recip", (u) => op("/", num(1), u), () => recipS(b)));
        }
        if (node.op === "^") {
          const a = go(node.args[0]);
          const c = constantRational(node.args[1]);
          if (c !== null)
            return compose(a, "pow", (u) => op("^", u, num(c)), () => powS(a, c));
          const logu = compose(a, "log", (u) => call("log", u), () => logS(a));
          const e = mul(go(node.args[1]), logu);
          return compose(e, "exp", (u) => call("exp", u), () => expS(e));
        }
        break;
      }
      case "call": {
        if (node.name === "min" || node.name === "max" || node.name === "abs") {
          const a = go(node.args[0]);
          if (node.name === "abs") {
            if (a[0][0] >= 0n)
              return a;
            if (a[0][1] <= 0n)
              return neg(a);
            smooth = false;
            return constant([0n, -a[0][0] > a[0][1] ? -a[0][0] : a[0][1]]);
          }
          const b = go(node.args[1]);
          const isMin = node.name === "min";
          if (isMin ? a[0][1] <= b[0][0] : a[0][0] >= b[0][1])
            return a;
          if (isMin ? b[0][1] <= a[0][0] : b[0][0] >= a[0][1])
            return b;
          smooth = false;
          const pick = (x, y) => (isMin ? x < y : x > y) ? x : y;
          return constant([pick(a[0][0], b[0][0]), pick(a[0][1], b[0][1])]);
        }
        if (node.name === "besselJ") {
          const order = Number(node.args[0].value.numerator);
          const a = go(node.args[1]);
          return compose(a, "besselJ", (u) => call("besselJ", node.args[0], u), () => besselS(a, order));
        }
        const fname = node.name === "ln" ? "log" : node.name;
        const a = go(node.args[0]);
        return compose(a, fname, (u) => call(fname, u), () => apply(fname, a));
      }
    }
    return refuse("bad-expression", `cannot evaluate ${node.type} ${node.op ?? node.name ?? ""}`);
  };
  const out = go(ast);
  return smooth ? out.map(toIv) : null;
}
function jet(ast, env, names, bits = 64, order = 2) {
  const n = names.length;
  const index = new Map(names.map((name, i) => [name, i]));
  let smooth = true;
  const zeros = () => new Array(n).fill(IZ);
  const zeroH = () => Array.from({ length: n }, zeros);
  const constant = (val) => ({ v: val, g: order >= 1 ? zeros() : null, h: order >= 2 ? zeroH() : null });
  const memo = new Map;
  const go = (node) => {
    if (node.type !== "op" && node.type !== "call")
      return eval1(node);
    let r = memo.get(node);
    if (r === undefined)
      memo.set(node, r = eval1(node));
    return r;
  };
  const add = (a, b, sign) => ({
    v: R3(sign > 0 ? a.v.add(b.v) : a.v.sub(b.v), bits),
    g: order >= 1 ? a.g.map((x, i) => R3(sign > 0 ? x.add(b.g[i]) : x.sub(b.g[i]), bits)) : null,
    h: order >= 2 ? a.h.map((row, i) => row.map((x, j) => R3(sign > 0 ? x.add(b.h[i][j]) : x.sub(b.h[i][j]), bits))) : null
  });
  const mul = (a, b) => ({
    v: R3(a.v.mul(b.v), bits),
    g: order >= 1 ? a.g.map((x, i) => R3(x.mul(b.v).add(a.v.mul(b.g[i])), bits)) : null,
    h: order >= 2 ? a.h.map((row, i) => row.map((x, j) => j < i ? null : R3(x.mul(b.v).add(a.g[i].mul(b.g[j])).add(a.g[j].mul(b.g[i])).add(a.v.mul(b.h[i][j])), bits))).map((row, i, all) => row.map((x, j) => j < i ? all[j][i] : x)) : null
  });
  const compose = (a, key, make) => {
    if (order === 0)
      return { v: R3(encloseAst(make(v("u")), { ...env, u: a.v }, bits), bits), g: null, h: null };
    let F;
    try {
      F = unaryTaylor(key, make, a.v, order, env, bits);
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      smooth = false;
      F = [encloseAst(make(v("u")), { ...env, u: a.v }, bits), IZ, IZ];
    }
    const d1 = F[1];
    const d2 = order >= 2 ? F[2].scale(TWO) : IZ;
    return {
      v: R3(F[0], bits),
      g: a.g.map((x) => R3(d1.mul(x), bits)),
      h: order >= 2 ? a.h.map((row, i) => row.map((x, j) => R3(d2.mul(a.g[i]).mul(a.g[j]).add(d1.mul(x)), bits))) : null
    };
  };
  const eval1 = (node) => {
    switch (node.type) {
      case "num":
        return constant(Iv.point(node.value));
      case "const":
        return constant(encloseAst(node, env, bits));
      case "var": {
        const val = env[node.name];
        if (val === undefined)
          refuse("unbound", `no value for ${node.name}`);
        const out = constant(val);
        const i = index.get(node.name);
        if (i !== undefined && order >= 1)
          out.g[i] = Iv.point(ONE3);
        return out;
      }
      case "op": {
        if (node.op === "neg") {
          const a = go(node.args[0]);
          return { v: a.v.neg(), g: a.g && a.g.map((x) => x.neg()), h: a.h && a.h.map((row) => row.map((x) => x.neg())) };
        }
        if (node.op === "+")
          return add(go(node.args[0]), go(node.args[1]), 1);
        if (node.op === "-")
          return add(go(node.args[0]), go(node.args[1]), -1);
        if (node.op === "*")
          return mul(go(node.args[0]), go(node.args[1]));
        if (node.op === "/") {
          const b = go(node.args[1]);
          return mul(go(node.args[0]), compose(b, "recip", (u) => op("/", num(1), u)));
        }
        if (node.op === "^") {
          const c = constantRational(node.args[1]);
          if (c !== null)
            return compose(go(node.args[0]), `pow ${c}`, (u) => op("^", u, num(c)));
          const logu = compose(go(node.args[0]), "log", (u) => call("log", u));
          return compose(mul(go(node.args[1]), logu), "exp", (u) => call("exp", u));
        }
        break;
      }
      case "call": {
        if (node.name === "min" || node.name === "max") {
          const a = go(node.args[0]);
          const b = go(node.args[1]);
          const pickA = node.name === "min" ? le(a.v.hi, b.v.lo) : ge(a.v.lo, b.v.hi);
          const pickB = node.name === "min" ? le(b.v.hi, a.v.lo) : ge(b.v.lo, a.v.hi);
          if (pickA)
            return a;
          if (pickB)
            return b;
          smooth = false;
          const lo = node.name === "min" ? min(a.v.lo, b.v.lo) : max(a.v.lo, b.v.lo);
          const hi = node.name === "min" ? min(a.v.hi, b.v.hi) : max(a.v.hi, b.v.hi);
          return { v: new Iv(lo, hi), g: a.g, h: a.h };
        }
        if (node.name === "abs") {
          const a = go(node.args[0]);
          if (ge(a.v.lo, ZERO4))
            return a;
          if (le(a.v.hi, ZERO4))
            return { v: a.v.neg(), g: a.g && a.g.map((x) => x.neg()), h: a.h && a.h.map((row) => row.map((x) => x.neg())) };
          smooth = false;
          return { v: new Iv(ZERO4, a.v.mag), g: a.g, h: a.h };
        }
        const name = node.name === "ln" ? "log" : node.name;
        return compose(go(node.args[0]), name, (u) => call(name, u));
      }
    }
    return refuse("bad-expression", `cannot evaluate ${node.type} ${node.op ?? node.name ?? ""}`);
  };
  const out = go(ast);
  return { v: out.v, g: out.g, h: out.h, smooth };
}
var substitute2 = (ast, map) => {
  if (ast.type === "var")
    return map.has(ast.name) ? map.get(ast.name) : ast;
  if (!ast.args)
    return ast;
  return { ...ast, args: ast.args.map((a) => substitute2(a, map)) };
};
var affineAst = (bound, names) => {
  let out = num(bound.constant);
  bound.coefficients.forEach((c, i) => {
    if (c.numerator === 0n)
      return;
    out = op("+", out, op("*", num(c), v(names[i])));
  });
  return simplify(out);
};
function singleBounds(bounds, constraints, names, depth) {
  const same = (a, b) => a.constant.equals(b.constant) && a.coefficients.every((c, i) => c.equals(b.coefficients[i]));
  for (let k = 0;k < bounds.length; k++) {
    for (const which of ["lower", "upper"]) {
      const list = bounds[k][which];
      if (list.length < 2)
        continue;
      const [A, B] = list;
      const width = names.length;
      const diff = { coefficients: Array.from({ length: width }, (_, i) => (A.coefficients[i] ?? ZERO4).subtract(B.coefficients[i] ?? ZERO4)), constant: A.constant.subtract(B.constant) };
      const drop = (bs, gone) => bs.map((b, i) => i === k ? { ...b, [which]: b[which].filter((x) => !same(x, gone)) } : b);
      if (diff.coefficients.every((c) => c.numerator === 0n)) {
        const aWins = which === "lower" ? diff.constant.numerator >= 0n : diff.constant.numerator <= 0n;
        return singleBounds(drop(bounds, aWins ? B : A), constraints, names, depth);
      }
      if (depth > 24)
        refuse("bad-region", "the region has too many competing bounds to cut into simple pieces");
      const out = [];
      for (const sign of [1, -1]) {
        const extra = { coefficients: diff.coefficients.map((c) => sign > 0 ? c : c.negate()), constant: sign > 0 ? diff.constant : diff.constant.negate() };
        const loser = which === "lower" === sign > 0 ? B : A;
        const text = constraintsText([...constraints, extra], names);
        for (const cell of MultiRegion2.parse(text, { variables: names }).cells()) {
          if (cell.measure !== null && cell.measure.numerator === 0n)
            continue;
          out.push(...singleBounds(drop(cell.bounds, loser), cell.constraints, names, depth + 1));
        }
      }
      return out;
    }
  }
  return [bounds];
}
function constraintsText(constraints, names) {
  const chains = [];
  for (const { coefficients, constant } of constraints) {
    let j = coefficients.length - 1;
    while (j >= 0 && coefficients[j].numerator === 0n)
      j -= 1;
    if (j < 0)
      continue;
    const c = coefficients[j];
    let rest = `(${constant.negate().divide(c)})`;
    for (let i = 0;i < j; i++)
      if (coefficients[i].numerator !== 0n)
        rest += ` + (${coefficients[i].negate().divide(c)})*${names[i]}`;
    chains.push(c.numerator > 0n ? `(${rest}):${names[j]}:_` : `_:${names[j]}:(${rest})`);
  }
  return chains.join(" && ");
}
function piecesOf(region, names, params) {
  if (typeof region === "string")
    region = MultiRegion2.parse(region, { variables: names, params });
  if (region instanceof MultiRegion2) {
    if (region.variables.length !== names.length || region.variables.some((name, i) => name !== names[i])) {
      refuse("bad-region", `the region's variables (${region.variables.join(", ")}) must be the function's (${names.join(", ")}), in the same order`);
    }
    const cells = region.cells();
    for (let i = 0;i < cells.length; i++) {
      for (let j = i + 1;j < cells.length; j++) {
        if (cells[i].alternative === cells[j].alternative)
          continue;
        const apart = cells[i].box.some(([lo, hi], k) => ge(lo, cells[j].box[k][1]) || le(hi, cells[j].box[k][0]));
        if (!apart)
          refuse("bad-region", "the alternatives joined by || may overlap; give regions that do not overlap, or handle each one separately");
      }
    }
    return cells.flatMap((cell) => singleBounds(cell.bounds, cell.constraints, names, 0)).map((bounds) => bounds.map((b, k) => {
      if (!b.lower.length || !b.upper.length)
        refuse("bad-region", `the region is not bounded in ${names[k]}`);
      return { name: names[k], lo: affineAst(b.lower[0], names), hi: affineAst(b.upper[0], names) };
    }));
  }
  const sides = Array.isArray(region) ? names.map((_, i) => region[i]) : names.map((name) => region?.[name]);
  return [sides.map((side, k) => {
    let pair = side;
    if (side instanceof RationalInterval2)
      pair = [side.low, side.high];
    if (!Array.isArray(pair) || pair.length !== 2)
      refuse("bad-region", `the region needs [low, high] for ${names[k]}`);
    const tree = (x) => {
      if (typeof x === "string") {
        const t = toAst(x);
        for (const name of freeVariables(t)) {
          if (names.indexOf(name) >= k && !(name in params))
            refuse("bad-region", `the bounds of ${names[k]} may only use the variables before it (${names.slice(0, k).join(", ") || "none"}), not ${name}`);
        }
        return t;
      }
      return num(q4(x));
    };
    return { name: names[k], lo: tree(pair[0]), hi: tree(pair[1]) };
  })];
}
function flatten(ast, piece, paramEnv, bits) {
  const map = new Map;
  const names = [];
  const box = {};
  let weight = num(1);
  for (const { name, lo, hi } of piece) {
    const L = substitute2(lo, map);
    const H = substitute2(hi, map);
    const cl = constantInterval(L, paramEnv, bits);
    const ch = constantInterval(H, paramEnv, bits);
    if (cl && ch && cl.isPoint && ch.isPoint) {
      if (gt(cl.lo, ch.lo))
        refuse("bad-region", `the bounds of ${name} are reversed`);
      names.push(name);
      box[name] = new Iv(cl.lo, ch.lo);
      continue;
    }
    const s = `${name}′`;
    names.push(s);
    box[s] = new Iv(ZERO4, ONE3);
    const span = op("-", H, L);
    map.set(name, op("+", L, op("*", v(s), span)));
    weight = op("*", weight, span);
  }
  return { ast: substitute2(ast, map), weight, names, box };
}
function constantInterval(ast, paramEnv, bits) {
  for (const name of freeVariables(ast))
    if (!(name in paramEnv))
      return null;
  try {
    return encloseAst(ast, paramEnv, bits);
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
    return null;
  }
}
var tenTo = (d) => new Rational2(1n, 10n ** BigInt(d));

class ScalarField {
  #float;
  constructor(expression, variables, { params = {} } = {}) {
    this.ast = toAst(expression);
    if (!Array.isArray(variables) || !variables.length)
      refuse("bad-variables", 'give the variables in order, such as ["x", "y"]');
    this.variables = Object.freeze([...variables]);
    this.params = Object.freeze({ ...params });
    for (const name of freeVariables(this.ast)) {
      if (!this.variables.includes(name) && !(name in params))
        refuse("unbound", `${name} has no value: list it in the variables or pass it in params`);
    }
    Object.freeze(this);
  }
  get dimension() {
    return this.variables.length;
  }
  toString() {
    return format(this.ast);
  }
  with(p) {
    return new ScalarField(this.ast, this.variables, { params: { ...this.params, ...p } });
  }
  #same(ast) {
    return new ScalarField(ast, this.variables, { params: this.params });
  }
  #paramEnv() {
    const env = {};
    for (const [k, val] of Object.entries(this.params))
      env[k] = Iv.from(typeof val === "string" || typeof val === "number" ? q4(val) : val);
    return env;
  }
  #point(p) {
    const list = Array.isArray(p) ? p : this.variables.map((name) => p?.[name]);
    if (list.length !== this.dimension || list.some((x) => x === undefined))
      refuse("bad-point", `a point needs a value for each of ${this.variables.join(", ")}`);
    return list.map((x) => x instanceof RationalInterval2 || x instanceof Iv ? Iv.from(x) : Array.isArray(x) ? new Iv(q4(x[0]), q4(x[1])) : Iv.point(q4(x)));
  }
  #env(point) {
    const env = this.#paramEnv();
    this.variables.forEach((name, i) => env[name] = point[i]);
    return env;
  }
  float(p) {
    const f = this.#float ??= compileFloat(this.ast);
    const env = floatEnv(this.params);
    const list = Array.isArray(p) ? p : this.variables.map((name) => p[name]);
    this.variables.forEach((name, i) => env[name] = Number(list[i]));
    return f(env);
  }
  partial(...names) {
    let ast = this.ast;
    for (const name of names) {
      if (!this.variables.includes(name))
        refuse("unbound", `${name} is not one of the variables`);
      ast = simplify(derivative(ast, name));
    }
    return this.#same(ast);
  }
  gradient() {
    return this.variables.map((name) => this.partial(name));
  }
  hessian() {
    const g = this.gradient();
    return g.map((gi) => this.variables.map((name) => gi.partial(name)));
  }
  laplacian() {
    return this.#same(simplify(this.variables.map((name) => this.partial(name, name).ast).reduce((a, b) => op("+", a, b))));
  }
  substitute(values) {
    const map = new Map(Object.entries(values).map(([k, val]) => [k, typeof val === "string" ? toAst(val) : val?.type ? val : num(q4(val))]));
    const rest = this.variables.filter((name) => !map.has(name));
    const ast = simplify(substitute2(this.ast, map));
    if (rest.length === 1)
      return new AnalyticFunction(ast, { variable: rest[0], params: this.params });
    if (rest.length === 0)
      return new AnalyticFunction(ast, { params: this.params });
    return new ScalarField(ast, rest, { params: this.params });
  }
  along(curve, { variable: t = "t" } = {}) {
    const map = new Map(this.variables.map((name) => [name, toAst(String(curve[name]))]));
    return new AnalyticFunction(simplify(substitute2(this.ast, map)), { variable: t, params: this.params });
  }
  jet(p, { digits = 20, order = 2 } = {}) {
    const point = this.#point(p);
    const r = jet(this.ast, this.#env(point), this.variables, bitsForDigits(digits) + 24, order);
    const out = (x) => x.toRationalInterval();
    return {
      value: out(r.v),
      gradient: r.g && r.smooth ? r.g.map(out) : null,
      hessian: r.h && r.smooth ? r.h.map((row) => row.map(out)) : null,
      smooth: r.smooth
    };
  }
  value(p, opts = {}) {
    const digits = opts.digits ?? 20;
    const point = this.#point(p);
    return new Refinement(() => {
      const value = this.float(point.map((x) => x.mid.toNumber()));
      return { value, trust: Number.isFinite(value) ? "good" : "unsure" };
    }, function* () {
      let bits = Math.max(64, bitsForDigits(digits) + 16);
      for (let attempt = 1;; attempt++) {
        const r = encloseAst(this.ast, this.#env(point), bits);
        const narrow = r.isPoint || !r.containsZero() && le(r.width, r.mig.multiply(tenTo(digits))) || r.containsZero() && le(r.width, tenTo(digits * 4));
        if (narrow || bits >= 8192)
          return { value: r.toRationalInterval(), via: r.isPoint ? "exact rational arithmetic" : `certified enclosure at ${bits} bits` };
        yield { done: attempt, of: attempt + 1, step: `bits ${bits}`, partial: r.toRationalInterval() };
        bits *= 2;
      }
    }.bind(this));
  }
  directional(p, direction, opts = {}) {
    const dir = (Array.isArray(direction) ? direction : this.variables.map((name) => direction[name])).map((x) => typeof x === "string" && /[a-z(]/i.test(x) ? toAst(x) : num(q4(x)));
    let ast = this.gradient().map((g, i) => op("*", g.ast, dir[i])).reduce((a, b) => op("+", a, b));
    if (opts.unit !== false)
      ast = op("/", ast, call("sqrt", dir.map((d) => op("^", d, num(2))).reduce((a, b) => op("+", a, b))));
    return this.#same(simplify(ast)).value(p, opts);
  }
  linearization(p, opts = {}) {
    const point = this.#point(p);
    const j = this.jet(point, { ...opts, order: 1 });
    if (!j.smooth)
      refuse("not-smooth", "the function is not differentiable at this point");
    const mid = (iv) => num(iv.low.add(iv.high).divide(TWO));
    let ast = mid(j.value);
    this.variables.forEach((name, i) => {
      ast = op("+", ast, op("*", mid(j.gradient[i]), op("-", v(name), num(point[i].mid))));
    });
    return this.#same(simplify(ast));
  }
  range(region, opts = {}) {
    const pieces = piecesOf(region, this.variables, this.params);
    return new Refinement(() => {
      let lo = Infinity;
      let hi = -Infinity;
      for (const s of this.#samples(pieces, opts.samples ?? 24)) {
        if (Number.isNaN(s.value))
          return { value: [NaN, NaN], trust: "unsure" };
        if (s.value < lo)
          lo = s.value;
        if (s.value > hi)
          hi = s.value;
      }
      return { value: [lo, hi], trust: "rough" };
    }, () => rangeStages(this, pieces, this.#paramEnv(), opts));
  }
  integral(region, opts = {}) {
    const pieces = piecesOf(region, this.variables, this.params);
    return new Refinement(() => {
      let total = 0;
      for (const piece of pieces)
        total += this.#floatIntegral(piece, opts.nodes ?? 12);
      const boxy = pieces.every((piece) => piece.every(({ lo, hi }) => constantRational(lo) !== null && constantRational(hi) !== null));
      return { value: total, trust: !Number.isFinite(total) ? "unsure" : boxy ? "good" : "rough" };
    }, () => integralStages(this, pieces, this.#paramEnv(), opts));
  }
  criticalPoints(box, opts = {}) {
    const [piece] = piecesOf(box, this.variables, this.params);
    const B = piece.map(({ name, lo, hi }) => {
      const a = constantRational(lo);
      const b = constantRational(hi);
      if (a === null || b === null)
        refuse("bad-region", `criticalPoints needs a box with rational sides (${name})`);
      return new Iv(a, b);
    });
    return new Refinement(() => ({ value: this.#floatCritical(B, opts), trust: "rough" }), () => criticalStages(this, B, this.#paramEnv(), opts));
  }
  *#samples(pieces, n) {
    const fenv = floatEnv(this.params);
    for (const piece of pieces) {
      const bounds = piece.map(({ lo, hi }) => [compileFloat(lo), compileFloat(hi)]);
      const d = piece.length;
      const per = Math.max(3, Math.round(n ** (2 / d)));
      const idx = new Array(d).fill(0);
      for (;; ) {
        const env = { ...fenv };
        const pt = [];
        for (let k = 0;k < d; k++) {
          const a = bounds[k][0](env);
          const b = bounds[k][1](env);
          const x = a + (b - a) * idx[k] / (per - 1);
          env[piece[k].name] = x;
          pt.push(x);
        }
        yield { point: pt, value: this.float(pt) };
        let k = d - 1;
        while (k >= 0 && ++idx[k] === per)
          idx[k--] = 0;
        if (k < 0)
          break;
      }
    }
  }
  #floatIntegral(piece, nodes) {
    const [xs, ws] = gaussNodes(nodes);
    const fenv = floatEnv(this.params);
    const bounds = piece.map(({ lo, hi }) => [compileFloat(lo), compileFloat(hi)]);
    const rec = (k, env, pt) => {
      if (k === piece.length)
        return this.float(pt);
      const a = bounds[k][0](env);
      const b = bounds[k][1](env);
      let s = 0;
      for (let i = 0;i < xs.length; i++) {
        const x = (a + b) / 2 + (b - a) / 2 * xs[i];
        s += ws[i] * rec(k + 1, { ...env, [piece[k].name]: x }, [...pt, x]);
      }
      return s * (b - a) / 2;
    };
    return rec(0, fenv, []);
  }
  #floatCritical(B, opts) {
    const g = this.gradient();
    const H = this.hessian();
    const n = this.dimension;
    const per = Math.max(2, Math.round((opts.starts ?? 36) ** (1 / n)));
    const found = [];
    const idx = new Array(n).fill(0);
    const lo = B.map((b) => b.lo.toNumber());
    const hi = B.map((b) => b.hi.toNumber());
    for (;; ) {
      let x = idx.map((i, k) => lo[k] + (hi[k] - lo[k]) * (i + 0.5) / per);
      let ok = false;
      for (let it = 0;it < 40; it++) {
        const gv = g.map((gi) => gi.float(x));
        const Hv = H.map((row) => row.map((h) => h.float(x)));
        const step = solveFloat(Hv, gv);
        if (!step || step.some((s) => !Number.isFinite(s)))
          break;
        x = x.map((xi, k) => xi - step[k]);
        if (Math.max(...step.map(Math.abs)) < 0.000000000001) {
          ok = true;
          break;
        }
      }
      if (ok && x.every((xi, k) => xi >= lo[k] - 0.000000001 && xi <= hi[k] + 0.000000001) && !found.some((p) => p.point.every((pi, k) => Math.abs(pi - x[k]) < 0.0000001))) {
        found.push({ point: x, value: this.float(x) });
      }
      let k = n - 1;
      while (k >= 0 && ++idx[k] === per)
        idx[k--] = 0;
      if (k < 0)
        break;
    }
    return found;
  }
}
function field(expression, variables, opts) {
  if (expression instanceof ScalarField)
    return expression;
  return new ScalarField(expression, variables, opts);
}
function solveFloat(A, b) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0;c < n; c++) {
    let best = c;
    for (let r = c + 1;r < n; r++)
      if (Math.abs(M[r][c]) > Math.abs(M[best][c]))
        best = r;
    if (!(Math.abs(M[best][c]) > 0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001))
      return null;
    [M[c], M[best]] = [M[best], M[c]];
    for (let r = 0;r < n; r++) {
      if (r === c)
        continue;
      const f = M[r][c] / M[c][c];
      for (let j = c;j <= n; j++)
        M[r][j] -= f * M[c][j];
    }
  }
  return M.map((row, i) => row[n] / row[i]);
}
var gaussCache = new Map;
function gaussNodes(n) {
  let r = gaussCache.get(n);
  if (r)
    return r;
  const xs = [];
  const ws = [];
  for (let i = 1;i <= n; i++) {
    let x = Math.cos(Math.PI * (i - 0.25) / (n + 0.5));
    let dp = 1;
    for (let it = 0;it < 60; it++) {
      let p0 = 1;
      let p1 = x;
      for (let k = 2;k <= n; k++)
        [p0, p1] = [p1, ((2 * k - 1) * x * p1 - (k - 1) * p0) / k];
      dp = n * (x * p1 - p0) / (x * x - 1);
      const dx = p1 / dp;
      x -= dx;
      if (Math.abs(dx) < 0.000000000000001)
        break;
    }
    xs.push(x);
    ws.push(2 / ((1 - x * x) * dp * dp));
  }
  gaussCache.set(n, r = [xs, ws]);
  return r;
}
var volume = (box) => box.reduce((s, b) => s.multiply(b.width), ONE3);
var widestSide = (box) => box.reduce((best, b, i) => gt(b.width, box[best].width) ? i : best, 0);
var split = (box, i, at = HALF2) => {
  const m = box[i].lo.add(box[i].width.multiply(at));
  return [box.map((b, k) => k === i ? new Iv(b.lo, m) : b), box.map((b, k) => k === i ? new Iv(m, b.hi) : b)];
};
var envOf = (names, box, paramEnv) => {
  const env = { ...paramEnv };
  names.forEach((name, i) => env[name] = box[i]);
  return env;
};
function boxIntegral(ast, names, box, paramEnv, bits, cache) {
  const vol = volume(box);
  const env = envOf(names, box, paramEnv);
  let plain;
  try {
    plain = encloseAst(ast, env, bits).scale(vol);
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
    return null;
  }
  let side = widestSide(box);
  if (vol.numerator === 0n)
    return { iv: plain, side, smooth: true };
  const rules = [
    { order: 4, divisor: new Rational2(120n), error: ZERO4, best: ZERO4, side },
    { order: 6, divisor: new Rational2(2688n), error: ZERO4, best: ZERO4, side }
  ];
  try {
    for (let i = 0;i < names.length; i++) {
      const w = box[i].width;
      if (w.numerator === 0n)
        continue;
      const c = taylorAlong(ast, env, names[i], bits, 6);
      if (!c)
        return { iv: plain, side, smooth: false };
      for (const rule of rules) {
        const term = c[rule.order].mag.multiply(w.pow(rule.order)).divide(rule.divisor);
        rule.error = rule.error.add(term);
        if (gt(term, rule.best)) {
          rule.best = term;
          rule.side = i;
        }
      }
    }
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
    return { iv: plain, side, smooth: false };
  }
  const boole = lt(rules[1].error, rules[0].error);
  const { error } = rules[boole ? 1 : 0];
  side = rules[boole ? 1 : 0].side;
  const n = names.length;
  const sixth = (k) => new Rational2(BigInt(k), 6n);
  const ninetieth = (k) => new Rational2(BigInt(k), 90n);
  const quarter = (b, k) => b.lo.add(b.width.multiply(new Rational2(BigInt(k), 4n)));
  const pts = box.map((b) => b.width.numerator === 0n ? [[b.lo, ONE3]] : boole ? [[b.lo, ninetieth(7)], [quarter(b, 1), ninetieth(32)], [b.mid, ninetieth(12)], [quarter(b, 3), ninetieth(32)], [b.hi, ninetieth(7)]] : [[b.lo, sixth(1)], [b.mid, sixth(4)], [b.hi, sixth(1)]]);
  let sum = IZ;
  const idx = new Array(n).fill(0);
  try {
    for (;; ) {
      let weight = ONE3;
      const point = [];
      for (let k = 0;k < n; k++) {
        point.push(pts[k][idx[k]][0]);
        weight = weight.multiply(pts[k][idx[k]][1]);
      }
      const key = point.join(",");
      let val = cache.get(key);
      if (val === undefined) {
        val = encloseAst(ast, envOf(names, point.map((x) => Iv.point(x)), paramEnv), bits);
        cache.set(key, val);
      }
      sum = sum.add(val.scale(weight));
      let k = n - 1;
      while (k >= 0 && ++idx[k] === pts[k].length)
        idx[k--] = 0;
      if (k < 0)
        break;
    }
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
    return { iv: plain, side, smooth: false };
  }
  const err = error.multiply(vol);
  const simpson = sum.scale(vol).add(new Iv(err.negate(), err));
  return { iv: R3(simpson.intersect(plain) ?? simpson, bits), side, smooth: true };
}

class Heap {
  #a = [];
  get size() {
    return this.#a.length;
  }
  items() {
    return this.#a;
  }
  push(item) {
    const a = this.#a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = i - 1 >> 1;
      if (a[p].key >= a[i].key)
        break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.#a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l].key > a[m].key)
          m = l;
        if (r < a.length && a[r].key > a[m].key)
          m = r;
        if (m === i)
          break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}
function sideByWidth(ast, names, box, paramEnv, bits) {
  let side = widestSide(box);
  let best = null;
  for (let i = 0;i < box.length; i++) {
    if (box[i].width.numerator === 0n)
      continue;
    try {
      const thin = box.map((b, k) => k === i ? Iv.point(b.mid) : b);
      const w = encloseAst(ast, envOf(names, thin, paramEnv), bits).width;
      if (best === null || lt(w, best)) {
        best = w;
        side = i;
      }
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
    }
  }
  return side;
}
function* integralStages(f, pieces, paramEnv, opts) {
  const digits = opts.digits ?? 6;
  const bits = opts.bits ?? Math.max(64, bitsForDigits(digits) + 24);
  const maxBoxes = opts.maxBoxes ?? 4000;
  const flats = pieces.map((piece) => {
    const flat = flatten(f.ast, piece, paramEnv, bits);
    return { ...flat, ast: share(simplify(op("*", flat.ast, flat.weight))), start: flat.names.map((name) => flat.box[name]), cache: new Map };
  });
  const heap = new Heap;
  let sum = IZ;
  let width = ZERO4;
  let boxes = 0;
  const put = (flat, box, depth) => {
    const value = boxIntegral(flat.ast, flat.names, box, paramEnv, bits, flat.cache);
    boxes += 1;
    if (!value) {
      if (depth >= 40)
        refuse("not-integrable", `the integrand could not be bounded near ${flat.names.map((name, i) => `${name} = ${box[i].mid.toNumber()}`).join(", ")}`);
      for (const half of split(box, sideByWidth(flat.ast, flat.names, box, paramEnv, bits)))
        put(flat, half, depth + 1);
      return;
    }
    sum = sum.add(value.iv);
    width = width.add(value.iv.width);
    heap.push({ key: value.iv.width.toNumber(), flat, box, value, depth });
  };
  for (const flat of flats)
    put(flat, flat.start, 0);
  let tick = 0;
  for (;; ) {
    const tol = max(ONE3, sum.mig).multiply(tenTo(digits));
    if (le(width, tol) || boxes >= maxBoxes || !heap.size)
      break;
    const item = heap.pop();
    if (item.key === 0 || item.depth >= 200) {
      heap.push({ ...item, key: -1 });
      if (item.key === 0)
        break;
      continue;
    }
    sum = sum.sub(item.value.iv);
    width = width.subtract(item.value.iv.width);
    const side = item.value.smooth ? item.value.side : sideByWidth(item.flat.ast, item.flat.names, item.box, paramEnv, bits);
    for (const half of split(item.box, side))
      put(item.flat, half, item.depth + 1);
    if (++tick % 16 === 0) {
      sum = heap.items().reduce((acc, it) => acc.add(it.value.iv), IZ);
      yield { done: boxes, of: Math.max(maxBoxes, boxes), step: "boxes", partial: R3(sum, bits).toRationalInterval() };
    }
  }
  sum = heap.items().reduce((acc, it) => acc.add(it.value.iv), IZ);
  const out = R3(sum, bits);
  const met = le(out.width, max(ONE3, out.mig).multiply(tenTo(digits)).multiply(TWO));
  return { value: out.toRationalInterval(), via: `Simpson and Boole rules with derivative bounds on ${heap.size} boxes${met ? "" : " (budget hit: wider than asked)"}` };
}
function boxRange(ast, names, box, paramEnv, bits) {
  const over = jet(ast, envOf(names, box, paramEnv), names, bits, 1);
  let outer = over.v;
  const centre = box.map((b) => Iv.point(b.mid));
  let c = null;
  try {
    c = encloseAst(ast, envOf(names, centre, paramEnv), bits);
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
  }
  if (over.smooth && c) {
    let mv = c;
    box.forEach((b, i) => {
      mv = mv.add(over.g[i].mul(new Iv(b.rad.negate(), b.rad)));
    });
    outer = outer.intersect(mv) ?? outer;
  }
  return { outer, c, g: over.smooth ? over.g : null };
}
function* rangeStages(f, pieces, paramEnv, opts) {
  const digits = opts.digits ?? 6;
  const bits = opts.bits ?? Math.max(64, bitsForDigits(digits) + 24);
  const maxBoxes = opts.maxBoxes ?? 4000;
  const flats = pieces.map((piece) => flatten(f.ast, piece, paramEnv, bits));
  let items = [];
  const make = (flat, box) => {
    try {
      return { flat, box, ...boxRange(flat.ast, flat.names, box, paramEnv, bits) };
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      return refuse(e.code, `range: the function is not defined on the whole region (${e.message})`);
    }
  };
  for (const flat of flats)
    items.push(make(flat, flat.names.map((name) => flat.box[name])));
  let boxes = items.length;
  for (let round = 1;; round++) {
    let outLo = items[0].outer.lo;
    let outHi = items[0].outer.hi;
    let inLo = null;
    let inHi = null;
    for (const it of items) {
      outLo = min(outLo, it.outer.lo);
      outHi = max(outHi, it.outer.hi);
      if (it.c) {
        inLo = inLo === null ? it.c.hi : min(inLo, it.c.hi);
        inHi = inHi === null ? it.c.lo : max(inHi, it.c.lo);
      }
    }
    const target = max(ONE3, max(outLo.abs(), outHi.abs())).multiply(tenTo(digits));
    const loDone = inLo !== null && le(inLo.subtract(outLo), target);
    const hiDone = inHi !== null && le(outHi.subtract(inHi), target);
    if (loDone && hiDone || boxes >= maxBoxes) {
      const iv = R3(new Iv(outLo, outHi), bits);
      return { value: iv.toRationalInterval(), via: `mean value form on ${boxes} boxes${loDone && hiDone ? "" : " (budget hit: wider than asked)"}` };
    }
    const next = [];
    for (const it of items) {
      const mayMin = inLo === null || le(it.outer.lo, inLo);
      const mayMax = inHi === null || ge(it.outer.hi, inHi);
      if (!mayMin && !mayMax) {
        continue;
      }
      const needs = !loDone && mayMin && le(it.outer.lo.subtract(outLo), target) || !hiDone && mayMax && le(outHi.subtract(it.outer.hi), target);
      const tiny = it.box.every((b) => b.width.numerator === 0n);
      if (!needs || tiny) {
        next.push(it);
        continue;
      }
      let side = widestSide(it.box);
      if (it.g) {
        let best = null;
        it.box.forEach((b, i) => {
          const score = it.g[i].mag.multiply(b.width);
          if (best === null || gt(score, best)) {
            best = score;
            side = i;
          }
        });
        if (best !== null && best.numerator === 0n)
          side = widestSide(it.box);
      }
      for (const half of split(it.box, side)) {
        next.push(make(it.flat, half));
        boxes += 1;
      }
    }
    items = next;
    yield { done: round, of: round + 1, step: `boxes ${boxes}`, partial: new RationalInterval2(outLo, outHi) };
  }
}
function pivotSigns(H, bits) {
  let W = H.map((row) => [...row]);
  let pos = 0;
  let neg = 0;
  while (W.length) {
    const n = W.length;
    const p = W.findIndex((row, i) => !row[i].containsZero());
    if (p >= 0) {
      if (gt(W[p][p].lo, ZERO4))
        pos += 1;
      else
        neg += 1;
      const rest = W.map((_, i) => i).filter((i) => i !== p);
      W = rest.map((r) => rest.map((j) => R3(W[r][j].sub(W[r][p].mul(W[p][j]).div(W[p][p])), bits)));
      continue;
    }
    let block = null;
    for (let i = 0;i < n && !block; i++) {
      for (let j = i + 1;j < n && !block; j++) {
        const det = W[i][i].mul(W[j][j]).sub(W[i][j].mul(W[j][i]));
        if (lt(det.hi, ZERO4))
          block = [i, j, det];
      }
    }
    if (!block)
      return [pos, neg, n];
    pos += 1;
    neg += 1;
    const [i, j, det] = block;
    const rest = W.map((_, k) => k).filter((k) => k !== i && k !== j);
    const [a, b, d] = [W[i][i], W[i][j], W[j][j]];
    W = rest.map((r) => rest.map((c) => {
      const [u, w, x, y] = [W[r][i], W[r][j], W[i][c], W[j][c]];
      const t = u.mul(d.mul(x).sub(b.mul(y))).add(w.mul(a.mul(y).sub(b.mul(x))));
      return R3(W[r][c].sub(t.div(det)), bits);
    }));
  }
  return [pos, neg, 0];
}
function* criticalStages(f, B, paramEnv, opts) {
  const digits = opts.digits ?? 12;
  const bits = Math.max(96, bitsForDigits(digits) + 40);
  const maxBoxes = opts.maxBoxes ?? 6000;
  const names = f.variables;
  const n = names.length;
  const grad = f.gradient().map((g) => g.ast);
  const minWidth = max(ONE3, B.reduce((s, b) => max(s, b.mag), ZERO4)).multiply(new Rational2(1n, 1n << 30n));
  const gradOver = (box) => grad.map((g) => jet(g, envOf(names, box, paramEnv), names, bits, 1));
  const results = [];
  const possible = [];
  const CUT = new Rational2(13n, 29n);
  const stack = [B];
  let boxes = 0;
  const krawczyk = (X) => {
    let over;
    let at;
    const c = X.map((b) => Iv.point(b.mid));
    try {
      over = gradOver(X);
      at = grad.map((g) => encloseAst(g, envOf(names, c, paramEnv), bits));
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      return null;
    }
    if (over.some((j) => !j.smooth))
      return null;
    const J = over.map((j) => j.g);
    const Jm = J.map((row) => row.map((x) => x.mid.toNumber()));
    const Cf = invertFloat(Jm);
    if (!Cf)
      return null;
    const C = Cf.map((row) => row.map((x) => toRational(Number(x.toPrecision(12)))));
    const out = [];
    for (let i = 0;i < n; i++) {
      let acc = c[i];
      for (let k = 0;k < n; k++)
        acc = acc.sub(at[k].scale(C[i][k]));
      for (let j = 0;j < n; j++) {
        let m = Iv.point(i === j ? ONE3 : ZERO4);
        for (let k = 0;k < n; k++)
          m = m.sub(J[k][j].scale(C[i][k]));
        acc = acc.add(m.mul(new Iv(X[j].rad.negate(), X[j].rad)));
      }
      out.push(R3(acc, bits));
    }
    return out;
  };
  const inside = (K, X) => K.every((k, i) => gt(k.lo, X[i].lo) && lt(k.hi, X[i].hi));
  while (stack.length) {
    const box = stack.pop();
    boxes += 1;
    if (boxes % 32 === 0)
      yield { done: boxes, of: boxes + stack.length, step: "boxes" };
    let over;
    try {
      over = gradOver(box);
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      over = null;
    }
    if (over && over.some((j) => !j.v.containsZero()))
      continue;
    const small = box.every((b) => le(b.width, minWidth));
    const grown = box.map((b) => {
      const pad = b.width.divide(new Rational2(8n));
      return new Iv(b.lo.subtract(pad), b.hi.add(pad));
    });
    let K = over ? krawczyk(grown) : null;
    if (K && inside(K, grown)) {
      let X = K;
      for (let it = 0;it < 40; it++) {
        const next = krawczyk(X);
        if (!next)
          break;
        const tighter = next.map((k, i) => k.intersect(X[i]) ?? X[i]);
        const gain = tighter.some((k, i) => lt(k.width.multiply(new Rational2(10n)), X[i].width.multiply(new Rational2(9n))));
        X = tighter;
        if (!gain)
          break;
      }
      const dup = results.some((r) => {
        if (!r.box.every((b, i) => b.intersect(X[i]) !== null))
          return false;
        const hull = r.box.map((b, i) => b.hull(X[i]));
        if (hull.every((b, i) => le(r.box[i].lo, b.lo) && ge(r.box[i].hi, b.hi)) || hull.every((b, i) => le(X[i].lo, b.lo) && ge(X[i].hi, b.hi)))
          return true;
        const wide = hull.map((b) => {
          const pad = b.width.divide(new Rational2(8n));
          return new Iv(b.lo.subtract(pad), b.hi.add(pad));
        });
        const Kh = krawczyk(wide);
        return Kh !== null && inside(Kh, wide);
      });
      if (!dup && X.every((x, i) => ge(x.hi, B[i].lo) && le(x.lo, B[i].hi))) {
        let kind = "degenerate";
        let value = null;
        try {
          const j = jet(f.ast, envOf(names, X, paramEnv), names, bits, 2);
          value = j.v;
          if (j.smooth) {
            const [pos, neg, unknown] = pivotSigns(j.h, bits);
            if (!unknown)
              kind = neg === 0 ? "min" : pos === 0 ? "max" : "saddle";
          }
        } catch (e) {
          if (!(e instanceof AnalyticError))
            throw e;
        }
        results.push({ box: X, kind, value });
      }
      continue;
    }
    if (small || boxes >= maxBoxes) {
      possible.push(box);
      continue;
    }
    const side = widestSide(box);
    stack.push(...split(box, side, CUT));
  }
  const out = (iv) => iv.toRationalInterval();
  const records = results.map((r) => ({ kind: r.kind, unique: true, point: r.box.map(out), value: r.value ? out(R3(r.value, bits)) : null }));
  const loose = possible.filter((box) => !results.some((r) => r.box.every((b, i) => b.intersect(box[i]) !== null))).slice(0, 2000);
  const group = loose.map((_, i) => i);
  const find = (i) => {
    while (group[i] !== i)
      i = group[i] = group[group[i]];
    return i;
  };
  for (let i = 0;i < loose.length; i++) {
    for (let j = i + 1;j < loose.length; j++) {
      if (loose[i].every((b, k) => b.intersect(loose[j][k]) !== null))
        group[find(i)] = find(j);
    }
  }
  const hulls = new Map;
  loose.forEach((box, i) => {
    const g = find(i);
    const have = hulls.get(g);
    hulls.set(g, have ? have.map((b, k) => b.hull(box[k])) : box);
  });
  for (const box of hulls.values())
    records.push({ kind: "possible", unique: false, point: box.map(out), value: null });
  records.sort((a, b) => {
    for (let i = 0;i < n; i++) {
      const c = a.point[i].low.compareTo(b.point[i].low);
      if (c)
        return c;
    }
    return 0;
  });
  return { value: records, via: `krawczyk on the gradient, ${boxes} boxes` };
}
function invertFloat(A) {
  const n = A.length;
  const M = A.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => i === j ? 1 : 0)]);
  for (let c = 0;c < n; c++) {
    let best = c;
    for (let r = c + 1;r < n; r++)
      if (Math.abs(M[r][c]) > Math.abs(M[best][c]))
        best = r;
    if (!(Math.abs(M[best][c]) > 0.00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001))
      return null;
    [M[c], M[best]] = [M[best], M[c]];
    const piv = M[c][c];
    for (let j = 0;j < 2 * n; j++)
      M[c][j] /= piv;
    for (let r = 0;r < n; r++) {
      if (r === c)
        continue;
      const fac = M[r][c];
      if (fac === 0)
        continue;
      for (let j = 0;j < 2 * n; j++)
        M[r][j] -= fac * M[c][j];
    }
  }
  const out = M.map((row) => row.slice(n));
  return out.flat().every(Number.isFinite) ? out : null;
}
var asFields = (F, variables, opts) => F.map((c) => field(c, variables, opts));
function divergence(F, variables, opts) {
  const fs = asFields(F, variables, opts);
  return new ScalarField(simplify(fs.map((c, i) => c.partial(variables[i]).ast).reduce((a, b) => op("+", a, b))), variables, opts);
}
function curl(F, variables, opts) {
  const fs = asFields(F, variables, opts);
  const d = (i, j) => fs[i].partial(variables[j]).ast;
  const mk = (ast) => new ScalarField(simplify(ast), variables, opts);
  if (fs.length === 2 && variables.length === 2)
    return mk(op("-", d(1, 0), d(0, 1)));
  if (fs.length !== 3 || variables.length !== 3)
    refuse("bad-dimension", "curl needs two or three components and as many variables");
  return [mk(op("-", d(2, 1), d(1, 2))), mk(op("-", d(0, 2), d(2, 0))), mk(op("-", d(1, 0), d(0, 1)))];
}
function jacobian(F, variables, opts) {
  return asFields(F, variables, opts).map((c) => variables.map((name) => c.partial(name)));
}
function lineIntegral(F, variables, curve, [a, b], opts = {}) {
  const t = opts.variable ?? "t";
  const r = variables.map((name) => toAst(String(curve[name])));
  const dr = r.map((x) => simplify(derivative(x, t)));
  const map = new Map(variables.map((name, i) => [name, r[i]]));
  let ast;
  if (Array.isArray(F)) {
    ast = asFields(F, variables, opts).map((c, i) => op("*", substitute2(c.ast, map), dr[i])).reduce((x, y) => op("+", x, y));
  } else {
    const speed = call("sqrt", dr.map((d) => op("^", d, num(2))).reduce((x, y) => op("+", x, y)));
    ast = op("*", substitute2(field(F, variables, opts).ast, map), speed);
  }
  return new AnalyticFunction(simplify(ast), { variable: t, params: opts.params ?? {} }).integral(a, b, opts);
}
function surfaceIntegral(F, variables, surface, parameters, region, opts = {}) {
  if (variables.length !== 3 || parameters.length !== 2)
    refuse("bad-dimension", "a surface integral needs three variables and two parameters");
  const r = variables.map((name) => toAst(String(surface[name])));
  const ru = r.map((x) => simplify(derivative(x, parameters[0])));
  const rv = r.map((x) => simplify(derivative(x, parameters[1])));
  const cross = [
    op("-", op("*", ru[1], rv[2]), op("*", ru[2], rv[1])),
    op("-", op("*", ru[2], rv[0]), op("*", ru[0], rv[2])),
    op("-", op("*", ru[0], rv[1]), op("*", ru[1], rv[0]))
  ];
  const map = new Map(variables.map((name, i) => [name, r[i]]));
  let ast;
  if (Array.isArray(F)) {
    ast = asFields(F, variables, opts).map((c, i) => op("*", substitute2(c.ast, map), cross[i])).reduce((x, y) => op("+", x, y));
  } else {
    ast = op("*", substitute2(field(F, variables, opts).ast, map), call("sqrt", cross.map((c) => op("^", c, num(2))).reduce((x, y) => op("+", x, y))));
  }
  return new ScalarField(simplify(ast), parameters, { params: opts.params ?? {} }).integral(region, opts);
}

// ../../shelf/analytic/src/quad.js
function quad1(ast, name, env, a, b, { tol, bits = 96, maxPieces = 3000, order } = {}) {
  if (a.equals(b))
    return { iv: Iv.point(ZERO4), pieces: 0, met: true };
  const tree = share(ast);
  const K = order ?? 14;
  const float = compileFloat(tree);
  const fenv = {};
  for (const [k, val] of Object.entries(env))
    fenv[k] = val.mid.toNumber();
  const evenWeights = [];
  for (let k = 0;k < K; k += 2)
    evenWeights.push(new Rational2(2n, BigInt(k + 1)));
  const last = new Rational2(2n, BigInt(K + 1));
  const piece = (lo, hi, depth) => {
    const c = lo.add(hi).divide(TWO);
    const h = hi.subtract(lo).divide(TWO);
    const size = Math.abs(float({ ...fenv, [name]: c.toNumber() }));
    const extra = Number.isFinite(size) && size > 0 && size < 1 ? Math.min(900, Math.ceil(-Math.log2(size))) : 0;
    const B = bits + extra;
    const box = new Iv(lo, hi);
    let plain = null;
    try {
      plain = encloseAst(tree, { ...env, [name]: box }, B).scale(hi.subtract(lo));
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
    }
    let iv = null;
    try {
      const over = taylorAlong(tree, { ...env, [name]: box }, name, B, K, h);
      const at = over && taylorAlong(tree, { ...env, [name]: Iv.point(c) }, name, B, K, h);
      if (over && at) {
        let sum = Iv.point(ZERO4);
        for (let k = 0;k < K; k += 2)
          sum = sum.add(at[k].scale(evenWeights[k / 2]));
        const rest = over[K].mag.multiply(last);
        iv = sum.add(new Iv(rest.negate(), rest)).scale(h);
        if (plain)
          iv = iv.intersect(plain) ?? iv;
      }
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
    }
    iv ??= plain;
    if (!iv) {
      if (depth >= 60)
        refuse("not-integrable", `the integrand could not be bounded near ${name} = ${c.toNumber()}`);
      return null;
    }
    return { lo, hi, depth, iv: iv.roundOut(B, 6000), key: iv.width.toNumber() };
  };
  const heap = new Heap;
  let count = 0;
  let width = ZERO4;
  const put = (lo, hi, depth) => {
    const p = piece(lo, hi, depth);
    count += 1;
    if (p) {
      width = width.add(p.iv.width);
      return heap.push(p);
    }
    const m = lo.add(hi).divide(TWO);
    put(lo, m, depth + 1);
    put(m, hi, depth + 1);
  };
  const [lo, hi, sign] = le(a, b) ? [a, b, 1] : [b, a, -1];
  put(lo, hi, 0);
  const total = () => heap.items().reduce((acc, p) => acc.add(p.iv), Iv.point(ZERO4));
  let met = true;
  while (!le(width, tol)) {
    if (count >= maxPieces) {
      met = false;
      break;
    }
    const p = heap.pop();
    if (p.key === 0 || p.depth >= 200) {
      heap.push(p);
      met = false;
      break;
    }
    width = width.subtract(p.iv.width);
    const m = p.lo.add(p.hi).divide(TWO);
    put(p.lo, m, p.depth + 1);
    put(m, p.hi, p.depth + 1);
  }
  const sum = total();
  return { iv: sign < 0 ? sum.neg() : sum, pieces: heap.size, met };
}

// ../../shelf/analytic/src/asymptotic.js
var E0 = Object.freeze({ k: ZERO4, p: ZERO4, m: ZERO4 });
var cmpE = (a, b) => a.k.compareTo(b.k) || a.p.compareTo(b.p) || a.m.compareTo(b.m);
var signE = (e) => Math.sign(cmpE(e, E0));
var addE = (a, b) => ({ k: a.k.add(b.k), p: a.p.add(b.p), m: a.m.add(b.m) });
var subE = (a, b) => ({ k: a.k.subtract(b.k), p: a.p.subtract(b.p), m: a.m.subtract(b.m) });
var scaleE = (a, c) => ({ k: a.k.multiply(c), p: a.p.multiply(c), m: a.m.multiply(c) });
var negE = (a) => scaleE(a, ONE3.negate());
var isZeroQ = (x) => x.numerator === 0n;
var larger = (why) => {
  throw new AnalyticError("larger-x", why);
};
var pos = (x) => x.numerator > 0n ? x : ZERO4;
var PI = { type: "const", name: "pi" };
function termAt(e, ctx) {
  let r = Iv.point(ONE3);
  if (!isZeroQ(e.k))
    r = r.mul(encloseAst(call("exp", num(e.k.multiply(ctx.X))), {}, ctx.bits));
  if (!isZeroQ(e.p))
    r = r.mul(encloseAst(op("^", num(ctx.X), num(e.p)), {}, ctx.bits));
  if (!isZeroQ(e.m))
    r = r.mul(encloseAst(op("^", num(ctx.logX.lo), num(e.m)), {}, ctx.bits).hull(encloseAst(op("^", num(ctx.logX.hi), num(e.m)), {}, ctx.bits)));
  return r.roundOut(ctx.bits, 6000);
}
function decreasing(e, ctx) {
  const s = signE(e);
  if (s === 0)
    return true;
  if (s > 0)
    return false;
  const logLo = ctx.logX.lo;
  if (e.k.numerator < 0n)
    return le(pos(e.p).divide(ctx.X).add(pos(e.m).divide(ctx.X.multiply(logLo))).add(e.k), ZERO4);
  if (e.p.numerator < 0n)
    return le(e.p.add(pos(e.m).divide(logLo)), ZERO4);
  return true;
}
function supTerm(e, ctx) {
  if (signE(e) === 0)
    return ONE3;
  if (!decreasing(e, ctx))
    larger("a bound does not hold this early");
  return termAt(e, ctx).hi;
}
var up = (x, ctx) => Iv.point(x).roundOut(ctx.bits, 6000).hi;
var envAt = (env, ctx) => env.C.multiply(supTerm(env.e, ctx));
function envSum(envs, ctx) {
  const list = envs.filter((x) => x && !isZeroQ(x.C));
  if (!list.length)
    return null;
  let d = list[0];
  for (const x of list)
    if (cmpE(x.e, d.e) > 0)
      d = x;
  let C = ZERO4;
  for (const x of list)
    C = C.add(x === d ? x.C : x.C.multiply(supTerm(subE(x.e, d.e), ctx)));
  return { C: up(C, ctx), e: d.e };
}
var constNode = (iv) => ({ e: E0, L: iv, osc: false, r: null });
var R4 = (iv, ctx) => iv.roundOut(ctx.bits, 6000);
function spread(n, ctx) {
  if (!n.r)
    return n.L;
  const s = envAt(n.r, ctx);
  return new Iv(n.L.lo.subtract(s), n.L.hi.add(s));
}
function upperEnv(n, ctx) {
  if (!n.osc && n.r && isZeroQ(n.L.mag))
    return { C: n.r.C, e: addE(n.e, n.r.e) };
  return { C: spread(n, ctx).mag, e: n.e };
}
function mul2(A, B, ctx) {
  const e = addE(A.e, B.e);
  if (A.osc || B.osc)
    return { e, L: R4(spread(A, ctx).mul(spread(B, ctx)), ctx), osc: true, r: null };
  const envs = [];
  if (B.r)
    envs.push({ C: A.L.mag.multiply(B.r.C), e: B.r.e });
  if (A.r)
    envs.push({ C: B.L.mag.multiply(A.r.C), e: A.r.e });
  if (A.r && B.r)
    envs.push({ C: A.r.C.multiply(B.r.C), e: addE(A.r.e, B.r.e) });
  return { e, L: R4(A.L.mul(B.L), ctx), osc: false, r: envSum(envs, ctx) };
}
function nonzeroSpread(A, ctx, what) {
  const S = spread(A, ctx);
  if (S.containsZero()) {
    if (!A.osc && !A.L.containsZero())
      larger(`${what} is not yet bounded away from 0`);
    refuse("undecided", `${what} could not be bounded away from 0 near infinity`);
  }
  return S;
}
function recip(A, ctx) {
  const S = nonzeroSpread(A, ctx, "a denominator");
  if (A.osc)
    return { e: negE(A.e), L: R4(S.recip(), ctx), osc: true, r: null };
  const r = A.r ? { C: up(A.r.C.divide(A.L.mig.multiply(S.mig)), ctx), e: A.r.e } : null;
  return { e: negE(A.e), L: R4(A.L.recip(), ctx), osc: false, r };
}
function add2(A, B, ctx) {
  let c = cmpE(A.e, B.e);
  if (c < 0) {
    [A, B] = [B, A];
    c = -c;
  }
  if (c === 0) {
    if (A.osc || B.osc)
      return { e: A.e, L: R4(spread(A, ctx).add(spread(B, ctx)), ctx), osc: true, r: null };
    return { e: A.e, L: R4(A.L.add(B.L), ctx), osc: false, r: envSum([A.r, B.r], ctx) };
  }
  const ub = upperEnv(B, ctx);
  const shifted = { C: ub.C, e: subE(ub.e, A.e) };
  if (signE(shifted.e) >= 0) {
    const SA = upperEnv(A, ctx);
    const env = envSum([SA, ub], ctx);
    return { e: env.e, L: new Iv(env.C.negate(), env.C), osc: true, r: null };
  }
  if (A.osc) {
    const s = envAt(shifted, ctx);
    const S = spread(A, ctx);
    return { e: A.e, L: new Iv(S.lo.subtract(s), S.hi.add(s)), osc: true, r: null };
  }
  return { e: A.e, L: A.L, osc: false, r: envSum([A.r, shifted], ctx) };
}
var neg = (A) => ({ ...A, L: A.L.neg() });
function powNode(A, c, ctx) {
  if (isZeroQ(c))
    return constNode(Iv.point(ONE3));
  if (c.denominator === 1n) {
    if (c.numerator < 0n)
      return recip(powNode(A, c.negate(), ctx), ctx);
    if (c.numerator > 512n)
      refuse("undecided", "the power is too large to follow at infinity");
    let out = null;
    let base = A;
    for (let n = c.numerator;n > 0n; n >>= 1n) {
      if (n & 1n)
        out = out ? mul2(out, base, ctx) : base;
      if (n > 1n)
        base = mul2(base, base, ctx);
    }
    return out;
  }
  const S = nonzeroSpread(A, ctx, "the base of a fractional power");
  const at = (iv, expo) => encloseAst(op("^", v("u"), num(expo)), { u: iv }, ctx.bits);
  const e = scaleE(A.e, c);
  if (A.osc)
    return { e, L: R4(at(S, c), ctx), osc: true, r: null };
  const r = A.r ? { C: up(c.abs().multiply(at(S, c.subtract(ONE3)).mag).multiply(A.r.C), ctx), e: A.r.e } : null;
  return { e, L: R4(at(A.L, c), ctx), osc: false, r };
}
function finite(A, ctx) {
  const s = signE(A.e);
  if (s === 0)
    return A;
  if (s > 0)
    return null;
  return { e: E0, L: Iv.point(ZERO4), osc: false, r: upperEnv(A, ctx) };
}
var derivativeTrees = new Map;
function applyF(name, A, ctx) {
  const S = spread(A, ctx);
  const F = call(name, v("u"));
  try {
    if (A.osc)
      return { e: E0, L: R4(encloseAst(F, { u: S }, ctx.bits), ctx), osc: true, r: null };
    const L = R4(encloseAst(F, { u: A.L }, ctx.bits), ctx);
    if (!A.r)
      return { e: E0, L, osc: false, r: null };
    let d = derivativeTrees.get(name);
    if (!d)
      derivativeTrees.set(name, d = derivative(F, "u"));
    return { e: E0, L, osc: false, r: { C: up(encloseAst(d, { u: S }, ctx.bits).mag.multiply(A.r.C), ctx), e: A.r.e } };
  } catch (err) {
    if (err instanceof AnalyticError && err.code !== "larger-x" && A.r)
      larger(err.message);
    throw err;
  }
}
function small(name, A, ctx, factor = Iv.point(ONE3)) {
  if (A.osc || A.L.containsZero())
    return applyF(name, finite(A, ctx), ctx);
  const ub = upperEnv(A, ctx);
  if (gt(envAt(ub, ctx), new Rational2(1n, 2n)))
    larger("an argument is not yet small");
  const S = spread(A, ctx);
  const r = envSum([A.r, { C: S.mag.multiply(ub.C), e: ub.e }], ctx);
  const f = factor.mag;
  return { e: A.e, L: R4(A.L.mul(factor), ctx), osc: false, r: r && { C: up(r.C.multiply(f), ctx), e: r.e } };
}
function linearIn(ast, name) {
  switch (ast.type) {
    case "num":
      return { a: ZERO4, b: ast.value };
    case "var":
      return ast.name === name ? { a: ONE3, b: ZERO4 } : null;
    case "op": {
      const [x, y] = ast.args.map((n) => linearIn(n, name));
      if (!x || ast.args.length > 1 && !y)
        return null;
      if (ast.op === "neg")
        return { a: x.a.negate(), b: x.b.negate() };
      if (ast.op === "+")
        return { a: x.a.add(y.a), b: x.b.add(y.b) };
      if (ast.op === "-")
        return { a: x.a.subtract(y.a), b: x.b.subtract(y.b) };
      if (ast.op === "*" && isZeroQ(x.a))
        return { a: y.a.multiply(x.b), b: y.b.multiply(x.b) };
      if (ast.op === "*" && isZeroQ(y.a))
        return { a: x.a.multiply(y.b), b: x.b.multiply(y.b) };
      if (ast.op === "/" && isZeroQ(y.a) && !isZeroQ(y.b))
        return { a: x.a.divide(y.b), b: x.b.divide(y.b) };
      return null;
    }
  }
  return null;
}
function expNode(A, ctx, linear) {
  if (linear && !isZeroQ(linear.a)) {
    return { e: { k: linear.a, p: ZERO4, m: ZERO4 }, L: R4(encloseAst(call("exp", num(linear.b)), {}, ctx.bits), ctx), osc: false, r: null };
  }
  if (signE(A.e) <= 0)
    return applyF("exp", finite(A, ctx), ctx);
  const S = spread(A, ctx);
  if (lt(S.hi, ZERO4)) {
    const e1 = subE(A.e, { k: ZERO4, p: ONE3, m: ZERO4 });
    if (signE(e1) >= 0) {
      if (!decreasing(negE(e1), ctx))
        larger("a growth bound does not hold this early");
      const kappa = termAt(e1, ctx).lo.multiply(S.hi.negate());
      return { e: { k: Iv.point(kappa).roundOut(24).lo.negate(), p: ZERO4, m: ZERO4 }, L: new Iv(ZERO4, ONE3), osc: true, r: null };
    }
    const e2 = subE(A.e, { k: ZERO4, p: ZERO4, m: ONE3 });
    if (signE(e2) >= 0) {
      if (!decreasing(negE(e2), ctx))
        larger("a growth bound does not hold this early");
      const qq = termAt(e2, ctx).lo.multiply(S.hi.negate());
      return { e: { k: ZERO4, p: Iv.point(qq).roundOut(24).lo.negate(), m: ZERO4 }, L: new Iv(ZERO4, ONE3), osc: true, r: null };
    }
    refuse("undecided", "an exponential of a slowly growing argument could not be bounded");
  }
  if (gt(S.lo, ZERO4))
    refuse("growth", "an exponential of a growing argument has no simple bound here");
  if (!A.osc && !A.L.containsZero())
    larger("the sign of an exponent is not yet settled");
  return refuse("undecided", "an exponent may oscillate with growing size");
}
function logNode(A, ctx) {
  const S = spread(A, ctx);
  if (le(S.lo, ZERO4)) {
    if (!A.osc && gt(A.L.lo, ZERO4))
      larger("the argument of a logarithm is not yet positive");
    refuse("undecided", "the argument of a logarithm could not be shown positive near infinity");
  }
  if (!isZeroQ(A.e.m))
    refuse("undecided", "a logarithm of a logarithm is beyond the growth scale used here");
  let out = applyF("log", { e: E0, L: A.L, osc: A.osc, r: A.r }, ctx);
  if (!isZeroQ(A.e.p))
    out = add2({ e: { k: ZERO4, p: ZERO4, m: ONE3 }, L: Iv.point(A.e.p), osc: false, r: null }, out, ctx);
  if (!isZeroQ(A.e.k))
    out = add2({ e: { k: ZERO4, p: ONE3, m: ZERO4 }, L: Iv.point(A.e.k), osc: false, r: null }, out, ctx);
  return out;
}
function saturating(name, A, ctx, lim, factor) {
  const s = signE(A.e);
  if (s < 0)
    return small(name, A, ctx, factor);
  if (s === 0)
    return applyF(name, A, ctx);
  const S = spread(A, ctx);
  if (S.containsZero()) {
    if (!A.osc && !A.L.containsZero())
      larger("the sign of an argument is not yet settled");
    return { e: E0, L: new Iv(lim.hi.negate(), lim.hi), osc: true, r: null };
  }
  const L = gt(S.lo, ZERO4) ? lim : lim.neg();
  return { e: E0, L, osc: false, r: { C: up(S.mig.reciprocal(), ctx), e: negE(A.e) } };
}
function polyNode(p, ctx) {
  if (isZeroPoly(p))
    return constNode(Iv.point(ZERO4));
  const d = deg(p);
  const envs = [];
  for (let i = 0;i < d; i++)
    if (!isZeroQ(p[i]))
      envs.push({ C: p[i].abs(), e: { k: ZERO4, p: new Rational2(BigInt(i - d)), m: ZERO4 } });
  return { e: { k: ZERO4, p: new Rational2(BigInt(d)), m: ZERO4 }, L: Iv.point(p[d]), osc: false, r: envSum(envs, ctx) };
}
function evalNode(ast, ctx) {
  const go = (n) => evalNode(n, ctx);
  if (ast.type === "op") {
    const rf = rationalFunction(ast, ctx.name, {}, 64);
    if (rf)
      return mul2(polyNode(rf.num, ctx), recip(polyNode(rf.den, ctx), ctx), ctx);
  }
  if (ast.type === "op" && (ast.op === "*" || ast.op === "/")) {
    const merged = powerForm(ast, ctx.name);
    if (merged)
      return evalNode(merged, ctx);
  }
  switch (ast.type) {
    case "num":
      return constNode(Iv.point(ast.value));
    case "const":
      return constNode(R4(encloseAst(ast, {}, ctx.bits), ctx));
    case "var": {
      if (ast.name === ctx.name)
        return { e: { k: ZERO4, p: ONE3, m: ZERO4 }, L: Iv.point(ONE3), osc: false, r: null };
      const val = ctx.env[ast.name];
      if (val === undefined)
        refuse("unbound", `no value for ${ast.name}`);
      return constNode(val);
    }
    case "op": {
      const [a, b] = ast.args;
      switch (ast.op) {
        case "neg":
          return neg(go(a));
        case "+":
          return add2(go(a), go(b), ctx);
        case "-":
          return add2(go(a), neg(go(b)), ctx);
        case "*":
          return mul2(go(a), go(b), ctx);
        case "/":
          return mul2(go(a), recipAst(b, ctx), ctx);
        case "^": {
          const c = constantRational(b);
          if (c !== null) {
            if (c.numerator < 0n)
              return recipAst(c.equals(ONE3.negate()) ? a : op("^", a, num(c.negate())), ctx);
            if (a.type === "call" && a.name === "exp")
              return go(call("exp", op("*", num(c), a.args[0])));
            return powNode(go(a), c, ctx);
          }
          return go(call("exp", op("*", b, call("log", a))));
        }
      }
      break;
    }
    case "call": {
      const name = ast.name === "ln" ? "log" : ast.name;
      const arg = ast.args[0];
      if (name === "exp")
        return expNode(go(arg), ctx, linearIn(arg, ctx.name));
      if (name === "log") {
        if (arg.type === "op" && arg.op === "+") {
          const one = (n) => n.type === "num" && n.value.equals(ONE3);
          const h = one(arg.args[0]) ? arg.args[1] : one(arg.args[1]) ? arg.args[0] : null;
          if (h) {
            const H = go(h);
            if (signE(H.e) < 0)
              return small("log1p", H, ctx);
          }
        }
        const rf = rationalFunction(arg, ctx.name, {}, 64);
        if (rf && deg(rf.num) === deg(rf.den) && deg(rf.num) >= 0 && rf.num[deg(rf.num)].equals(rf.den[deg(rf.den)])) {
          const diff = trim(sub(rf.num, rf.den));
          if (isZeroPoly(diff))
            return constNode(Iv.point(ZERO4));
          const H = mul2(polyNode(diff, ctx), recip(polyNode(rf.den, ctx), ctx), ctx);
          if (signE(H.e) < 0)
            return small("log1p", H, ctx);
        }
        return logNode(go(arg), ctx);
      }
      const A = go(arg);
      const s = signE(A.e);
      switch (name) {
        case "sqrt":
          return powNode(A, new Rational2(1n, 2n), ctx);
        case "cbrt":
          return powNode(A, new Rational2(1n, 3n), ctx);
        case "abs": {
          const S = spread(A, ctx);
          if (!A.osc && !S.containsZero())
            return gt(S.lo, ZERO4) ? A : neg(A);
          return { e: A.osc || !A.r || !isZeroQ(A.L.mag) ? A.e : addE(A.e, A.r.e), L: new Iv(ZERO4, upperEnv(A, ctx).C), osc: true, r: null };
        }
        case "sin":
          if (s > 0)
            return { e: E0, L: new Iv(ONE3.negate(), ONE3), osc: true, r: null };
          return s < 0 ? small("sin", A, ctx) : applyF("sin", A, ctx);
        case "cos":
          if (s > 0)
            return { e: E0, L: new Iv(ONE3.negate(), ONE3), osc: true, r: null };
          return applyF("cos", finite(A, ctx), ctx);
        case "tan":
          if (s > 0)
            refuse("undecided", "tan of a growing argument has poles all the way out");
          return s < 0 ? small("tan", A, ctx) : applyF("tan", A, ctx);
        case "asin":
          if (s > 0)
            refuse("domain", "asin of a growing argument is not defined");
          return s < 0 ? small("asin", A, ctx) : applyF("asin", A, ctx);
        case "acos":
          if (s > 0)
            refuse("domain", "acos of a growing argument is not defined");
          return applyF("acos", finite(A, ctx), ctx);
        case "atan":
          return saturating("atan", A, ctx, R4(encloseAst(op("/", PI, num(2)), {}, ctx.bits), ctx));
        case "tanh":
          return saturating("tanh", A, ctx, Iv.point(ONE3));
        case "erf":
          return saturating("erf", A, ctx, Iv.point(ONE3), R4(encloseAst(op("/", num(2), call("sqrt", PI)), {}, ctx.bits), ctx));
        case "log1p":
          return s < 0 ? small("log1p", A, ctx) : logNode(add2(constNode(Iv.point(ONE3)), A, ctx), ctx);
        case "sinh":
        case "cosh": {
          if (s < 0 && name === "sinh")
            return small("sinh", A, ctx);
          if (s <= 0)
            return applyF(name, finite(A, ctx), ctx);
          const half = constNode(Iv.point(new Rational2(1n, 2n)));
          const plus = go(call("exp", arg));
          const minus = go(call("exp", op("neg", arg)));
          return mul2(half, add2(plus, name === "sinh" ? neg(minus) : minus, ctx), ctx);
        }
      }
      break;
    }
  }
  return refuse("undecided", `${ast.op ?? ast.name ?? ast.type} is not followed out to infinity`);
}
var dependsOn = (ast, name) => ast.type === "var" ? ast.name === name : ast.args ? ast.args.some((a) => dependsOn(a, name)) : false;
function powerForm(ast, name) {
  const plain = [];
  const powers = [];
  const walk = (node, w) => {
    if (node.type === "op") {
      if (node.op === "*")
        return walk(node.args[0], w), walk(node.args[1], w);
      if (node.op === "/")
        return walk(node.args[0], w), walk(node.args[1], -w);
      if (node.op === "^") {
        const [base, e] = node.args;
        const k = constantRational(e);
        if (k !== null && k.denominator === 1n && k.abs().numerator <= 8n && base.type === "op" && (base.op === "*" || base.op === "/" || base.op === "^"))
          return walk(base, w * Number(k.numerator));
        if (k === null && dependsOn(e, name))
          return void powers.push({ base, e, w });
      }
    }
    plain.push({ node, w });
    return;
  };
  walk(ast, 1);
  if (powers.length < 2)
    return null;
  const byDegree = [];
  const constants = [];
  for (const { base, e, w } of powers) {
    const ex = rationalFunction(e, name, {}, 8);
    if (!ex || deg(ex.den) !== 0 || !rationalFunction(base, name, {}, 64))
      return null;
    const W = new Rational2(BigInt(w));
    ex.num.forEach((c, j) => {
      const k = c.divide(ex.den[0]).multiply(W);
      if (isZeroQ(k))
        return;
      if (j === 0)
        return void constants.push({ node: base, k });
      if (k.denominator !== 1n || k.abs().numerator > 16n)
        return void (byDegree.bad = true);
      (byDegree[j] ??= []).push({ base, k });
    });
  }
  if (byDegree.bad)
    return null;
  const times = (a, b) => a === null ? b : op("*", a, b);
  let out = null;
  for (const { node, w } of plain)
    out = w === 1 ? times(out, node) : times(out, op("^", node, num(new Rational2(BigInt(w)))));
  for (const { node, k } of constants)
    out = times(out, op("^", node, num(k)));
  let exponent = null;
  for (let j = 1;j < byDegree.length; j++) {
    if (!byDegree[j])
      continue;
    let Rj = null;
    for (const { base, k } of byDegree[j])
      Rj = times(Rj, k.equals(ONE3) ? base : op("^", base, num(k)));
    const rf = rationalFunction(Rj, name, {}, 256);
    if (!rf)
      return null;
    if (deg(trim(sub(rf.num, rf.den))) === -Infinity)
      continue;
    const term = op("*", j === 1 ? v(name) : op("^", v(name), num(new Rational2(BigInt(j)))), call("log", Rj));
    exponent = exponent === null ? term : op("+", exponent, term);
  }
  if (exponent !== null)
    out = times(out, call("exp", exponent));
  return out ?? num(ONE3);
}
function reciprocalTree(ast) {
  if (ast.type === "call" && ast.name === "exp")
    return call("exp", op("neg", ast.args[0]));
  if (ast.type === "op" && ast.op === "*")
    return op("*", reciprocalTree(ast.args[0]), reciprocalTree(ast.args[1]));
  if (ast.type === "op" && ast.op === "/")
    return op("*", reciprocalTree(ast.args[0]), ast.args[1]);
  if (ast.type === "op" && ast.op === "^")
    return op("^", ast.args[0], op("neg", ast.args[1]));
  return op("/", num(ONE3), ast);
}
function positiveShape(ast, ctx) {
  if (ast.type === "call" && ast.name === "exp")
    return true;
  if (ast.type === "op" && (ast.op === "*" || ast.op === "/"))
    return positiveShape(ast.args[0], ctx) && positiveShape(ast.args[1], ctx);
  if (ast.type === "op" && ast.op === "^" && constantRational(ast.args[1]) === null)
    return true;
  try {
    const node = evalNode(ast, ctx);
    return !(node.osc && node.L.containsZero()) && gt(spread(node, ctx).lo, ZERO4);
  } catch (e) {
    if (e instanceof AnalyticError)
      return false;
    throw e;
  }
}
function recipAst(ast, ctx) {
  if (ast.type === "call" && ast.name === "exp")
    return evalNode(call("exp", op("neg", ast.args[0])), ctx);
  if (ast.type === "op" && ast.op === "*")
    return mul2(recipAst(ast.args[0], ctx), recipAst(ast.args[1], ctx), ctx);
  if (ast.type === "op" && ast.op === "/")
    return mul2(recipAst(ast.args[0], ctx), evalNode(ast.args[1], ctx), ctx);
  if (ast.type === "op" && ast.op === "^") {
    const c = constantRational(ast.args[1]);
    if (c !== null && ast.args[0].type === "call" && ast.args[0].name === "exp")
      return evalNode(call("exp", op("*", num(c.negate()), ast.args[0].args[0])), ctx);
    if (c !== null && c.numerator > 0n && c.denominator !== 1n)
      return powNode(evalNode(ast.args[0], ctx), c.negate(), ctx);
  }
  return recip(evalNode(ast, ctx), ctx);
}
function rayContext(name, env, X, bits) {
  return { name, env, X, bits, logX: encloseAst(call("log", num(X)), {}, bits) };
}
function nodeAt(ast, ctx) {
  return evalNode(ast, ctx);
}
function* rays(from = ZERO4) {
  let base = 4n;
  while (le(new Rational2(base), from))
    base *= 2n;
  for (let i = 0;i < 9; i++)
    yield new Rational2(base << BigInt(i));
  for (const s of [16n, 32n, 64n, 128n, 256n])
    yield new Rational2(base << s);
}
function onRay(ast, name, env, bits, use, from = ZERO4) {
  let last = null;
  for (const X of rays(from)) {
    const ctx = rayContext(name, env, X, bits);
    try {
      const out = use(evalNode(ast, ctx), ctx);
      if (out !== undefined)
        return out;
    } catch (e) {
      if (!(e instanceof AnalyticError) || e.code !== "larger-x" && e.code !== "overflow")
        throw e;
      last = e;
    }
  }
  return refuse("undecided", `the behaviour of ${format(ast)} at infinity could not be bounded${last ? ` (${last.message})` : ""}`);
}
function limitAtInfinity(ast, name, env, bits) {
  try {
    return finiteOrSignedLimit(ast, name, env, bits);
  } catch (e) {
    if (!(e instanceof AnalyticError) || e.code !== "growth")
      throw e;
    const inner = ast.type === "op" && ast.op === "neg" ? ast.args[0] : ast;
    const sign = inner === ast ? 1 : -1;
    let r = null;
    try {
      r = onRay(reciprocalTree(inner), name, env, bits, (found, ctx) => {
        if (signE(found.e) >= 0 && !(found.r && isZeroQ(found.L.mag) && signE(addE(found.e, found.r.e)) < 0))
          return null;
        upperEnv(found, ctx);
        return positiveShape(inner, ctx) ? { kind: "infinite", sign, node: found } : null;
      });
    } catch (e2) {
      if (!(e2 instanceof AnalyticError))
        throw e2;
    }
    if (r)
      return r;
    throw e;
  }
}
function finiteOrSignedLimit(ast, name, env, bits) {
  return onRay(ast, name, env, bits, (found, ctx) => {
    const node = !found.osc && found.r && isZeroQ(found.L.mag) ? { e: addE(found.e, found.r.e), L: new Iv(found.r.C.negate(), found.r.C), osc: true, r: null } : found;
    const s = signE(node.e);
    if (s < 0) {
      upperEnv(node, ctx);
      return { kind: "finite", iv: Iv.point(ZERO4), node };
    }
    if (s === 0) {
      if (node.osc) {
        if (node.L.isPoint)
          return { kind: "finite", iv: node.L, node };
        refuse("no-limit", `no limit could be proven: ${format(ast)} may keep oscillating, or its leading terms cancel`);
      }
      spread(node, ctx);
      return { kind: "finite", iv: node.L, node };
    }
    const S = spread(node, ctx);
    if (S.containsZero()) {
      if (!node.osc && !node.L.containsZero())
        larger("the sign is not yet settled");
      refuse("no-limit", `no limit could be proven: ${format(ast)} grows without settling on a sign`);
    }
    return { kind: "infinite", sign: gt(S.lo, ZERO4) ? 1 : -1, node };
  });
}
function describeNode(node, name = "x") {
  const parts = [];
  const q = (x) => x.denominator === 1n ? `${x.numerator}` : `(${x})`;
  if (!isZeroQ(node.e.k))
    parts.push(`exp(${node.e.k.equals(ONE3) ? "" : node.e.k.equals(ONE3.negate()) ? "-" : `${q(node.e.k)}*`}${name})`);
  if (!isZeroQ(node.e.p))
    parts.push(node.e.p.equals(ONE3) ? name : `${name}^${q(node.e.p)}`);
  if (!isZeroQ(node.e.m))
    parts.push(node.e.m.equals(ONE3) ? `log(${name})` : `log(${name})^${q(node.e.m)}`);
  return {
    exp: node.e.k,
    power: node.e.p,
    log: node.e.m,
    coefficient: node.L.toRationalInterval(),
    oscillates: node.osc,
    term: parts.join("*") || "1"
  };
}
function integrable(e) {
  if (!isZeroQ(e.k))
    return e.k.numerator < 0n;
  const c = e.p.compareTo(ONE3.negate());
  if (c !== 0)
    return c < 0;
  return lt(e.m, ONE3.negate());
}
function termTail(e, ctx) {
  const zk = isZeroQ(e.k);
  const zp = isZeroQ(e.p);
  const zm = isZeroQ(e.m);
  if (zk && zm)
    return termAt({ k: ZERO4, p: e.p.add(ONE3), m: ZERO4 }, ctx).scale(e.p.add(ONE3).negate().reciprocal());
  if (zp && zm)
    return termAt(e, ctx).scale(e.k.negate().reciprocal());
  if (zk && e.p.equals(ONE3.negate()))
    return termAt({ k: ZERO4, p: ZERO4, m: e.m.add(ONE3) }, ctx).scale(e.m.add(ONE3).negate().reciprocal());
  const whole = (x) => x.denominator === 1n && x.numerator > 0n && x.numerator <= 16n;
  if (zk && whole(e.m)) {
    const c = e.p.add(ONE3).negate().reciprocal();
    const lower = termTail({ k: ZERO4, p: e.p, m: e.m.subtract(ONE3) }, ctx);
    return termAt({ k: ZERO4, p: e.p.add(ONE3), m: e.m }, ctx).scale(c).add(lower.scale(e.m.multiply(c)));
  }
  if (zm && whole(e.p)) {
    const c = e.k.negate().reciprocal();
    const lower = termTail({ k: e.k, p: e.p.subtract(ONE3), m: ZERO4 }, ctx);
    return termAt(e, ctx).scale(c).add(lower.scale(e.p.multiply(c)));
  }
  return null;
}
function tailUpper(env, ctx) {
  const { e, C } = env;
  const exact = termTail(e, ctx);
  if (exact)
    return exact.hi.multiply(C);
  if (e.k.numerator < 0n) {
    const half = { k: e.k.divide(TWO), p: e.p, m: e.m };
    if (!decreasing(half, ctx))
      larger("a tail bound does not hold this early");
    return C.multiply(termAt(e, ctx).hi).multiply(TWO).divide(e.k.negate());
  }
  const p2 = e.p.subtract(ONE3).divide(TWO);
  if (!decreasing({ k: ZERO4, p: e.p.subtract(p2), m: e.m }, ctx))
    larger("a tail bound does not hold this early");
  return C.multiply(termAt({ k: ZERO4, p: e.p.add(ONE3), m: e.m }, ctx).hi).divide(p2.add(ONE3).negate());
}
function tailOf(node, ctx, text = "the integrand") {
  const ub = upperEnv(node, ctx);
  if (integrable(ub.e)) {
    if (!node.osc && !isZeroQ(node.L.mag)) {
      const I = termTail(node.e, ctx);
      if (I) {
        const rest = node.r ? tailUpper({ C: node.r.C, e: addE(node.e, node.r.e) }, ctx) : ZERO4;
        return { kind: "converges", iv: R4(node.L.mul(I).add(new Iv(rest.negate(), rest)), ctx) };
      }
    }
    const U = up(tailUpper(ub, ctx), ctx);
    const S = spread(node, ctx);
    return { kind: "converges", loose: true, oscillates: node.osc, iv: ge(S.lo, ZERO4) ? new Iv(ZERO4, U) : le(S.hi, ZERO4) ? new Iv(U.negate(), ZERO4) : new Iv(U.negate(), U) };
  }
  const S = spread(node, ctx);
  if (!S.containsZero())
    return { kind: "diverges", sign: gt(S.lo, ZERO4) ? 1 : -1 };
  if (!node.osc && !node.L.containsZero())
    larger("the sign is not yet settled");
  return refuse("undecided", `could not decide whether the integral converges: ${text} may change sign for ever while its size is not integrable`);
}

// ../../shelf/analytic/src/improper.js
var tenTo2 = (d) => new Rational2(1n, 10n ** BigInt(d));
var INF = Symbol("inf");
var NEG_INF = Symbol("-inf");
function endpoint(x, q) {
  if (x === Infinity || x === "inf" || x === "+inf" || x === "∞" || x === "+∞" || x === "infinity" || x === "oo")
    return INF;
  if (x === -Infinity || x === "-inf" || x === "-∞" || x === "-infinity" || x === "-oo")
    return NEG_INF;
  return q(x);
}
var isInfinite = (x) => x === INF || x === NEG_INF;
var substitute3 = (ast, name, by) => {
  if (ast.type === "var")
    return ast.name === name ? by : ast;
  if (ast.type === "op" || ast.type === "call")
    return { ...ast, args: ast.args.map((a) => substitute3(a, name, by)) };
  return ast;
};
var paramEnv = (f, evalParams) => {
  const env = {};
  for (const [k, val] of Object.entries(evalParams(f.params)))
    env[k] = Iv.from(val);
  return env;
};
var definedAt = (ast, name, env, x, bits) => {
  try {
    encloseAst(ast, { ...env, [name]: Iv.point(x) }, bits);
    return true;
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
    return false;
  }
};
function plan(f, A, B, env, bits, singular) {
  const name = f.variable;
  const X = v(name);
  const pieces = [];
  const defined = (x) => definedAt(f.ast, name, env, x, bits);
  const fromRight = (c, w) => ({ ast: simplify(op("/", substitute3(f.ast, name, op("+", num(c), op("/", num(1), X))), op("^", X, num(2)))), from: w.reciprocal(), what: `near ${c}` });
  const fromLeft = (c, w) => ({ ast: simplify(op("/", substitute3(f.ast, name, op("-", num(c), op("/", num(1), X))), op("^", X, num(2)))), from: w.reciprocal(), what: `near ${c}` });
  const toInfinity = (from) => ({ ast: f.ast, from, what: "at +∞" });
  const toMinusInfinity = (from) => ({ ast: simplify(substitute3(f.ast, name, op("neg", X))), from: from.negate(), what: "at -∞" });
  const finite = (a, b) => {
    if (a.equals(b))
      return;
    const sa = !defined(a);
    const sb = !defined(b);
    if (!sa && !sb)
      pieces.push({ ordinary: true, a, b });
    else if (sa && sb) {
      const m = a.add(b).divide(TWO);
      pieces.push(fromRight(a, m.subtract(a)), fromLeft(b, b.subtract(m)));
    } else if (sa)
      pieces.push(fromRight(a, b.subtract(a)));
    else
      pieces.push(fromLeft(b, b.subtract(a)));
  };
  const cuts = [...singular].sort((x, y) => x.compareTo(y));
  const inside = (x) => (A === NEG_INF || gt(x, A)) && (B === INF || lt(x, B));
  const marks = cuts.filter(inside);
  if (A === NEG_INF && B === INF && !marks.length)
    marks.push(ZERO4);
  let lo = A;
  for (const m of [...marks, B]) {
    if (lo === NEG_INF && m === INF)
      refuse("bad-interval", "no cut point");
    if (lo === NEG_INF) {
      if (defined(m))
        pieces.push(toMinusInfinity(m));
      else {
        pieces.push(toMinusInfinity(m.subtract(ONE3)));
        finite(m.subtract(ONE3), m);
      }
    } else if (m === INF) {
      if (defined(lo))
        pieces.push(toInfinity(lo));
      else {
        finite(lo, lo.add(ONE3));
        pieces.push(toInfinity(lo.add(ONE3)));
      }
    } else
      finite(lo, m);
    lo = m;
  }
  return pieces;
}
function* rayStages(f, piece, env, digits, bits, progress) {
  const name = f.variable;
  const tol = tenTo2(digits);
  let chosen = null;
  let tried = 0;
  for (const X of rays(piece.from)) {
    const ctx = rayContext(name, env, X, bits);
    let tail;
    try {
      tail = tailOf(nodeAt(piece.ast, ctx), ctx, format(piece.ast));
    } catch (e) {
      if (!(e instanceof AnalyticError) || e.code !== "larger-x" && e.code !== "overflow")
        throw e;
      continue;
    }
    if (tail.kind === "diverges")
      return { diverges: tail.sign };
    chosen = { X, tail: tail.iv };
    tried += 1;
    if (le(tail.iv.width, tol) || tail.loose && tail.oscillates && tried >= 8)
      break;
  }
  if (!chosen)
    refuse("undecided", `could not bound ${format(piece.ast)} ${piece.what}`);
  const marks = [piece.from];
  let c = lt(piece.from, TWO) ? TWO : piece.from.multiply(TWO);
  while (lt(c, chosen.X)) {
    marks.push(c);
    c = c.multiply(TWO);
  }
  marks.push(chosen.X);
  const each = max(tol, chosen.tail.width).divide(new Rational2(BigInt(4 * (marks.length - 1))));
  let sum = chosen.tail;
  let met = le(chosen.tail.width, tol);
  for (let i = 0;i + 1 < marks.length; i++) {
    const part = quad1(piece.ast, name, env, marks[i], marks[i + 1], { tol: each, bits });
    met &&= part.met;
    sum = sum.add(part.iv);
    yield progress(sum);
  }
  return { iv: sum, X: chosen.X, pieces: marks.length - 1, met };
}
function* improperStages(f, A, B, opts, evalParams) {
  const digits = opts.digits ?? 10;
  const bits = Math.max(96, bitsForDigits(digits) + 40);
  const env = paramEnv(f, evalParams);
  const q = (x) => typeof x === "string" ? toRational(x) : typeof x === "number" && !Number.isInteger(x) ? toRational(x) : x instanceof Rational2 ? x : new Rational2(BigInt(x));
  let sign = 1;
  if (A === INF && B !== INF || B === NEG_INF || !isInfinite(A) && !isInfinite(B) && gt(A, B)) {
    [A, B] = [B, A];
    sign = -1;
  }
  if (A === B)
    return { value: Iv.point(ZERO4).toRationalInterval(), via: "empty interval" };
  const pieces = plan(f, A, B, env, bits, (opts.singular ?? []).map(q));
  let total = Iv.point(ZERO4);
  const diverging = [];
  const notes = [];
  let wide = false;
  let done = 0;
  for (const piece of pieces) {
    if (piece.ordinary) {
      const part = quad1(f.ast, f.variable, env, piece.a, piece.b, { tol: tenTo2(digits + 1), bits });
      if (!part.met)
        wide = true;
      total = total.add(part.iv);
    } else {
      const r = yield* rayStages(f, piece, env, digits + 1, bits, (sum) => ({ done: ++done, of: done + 1, step: `tail ${piece.what}`, partial: total.add(sum).toRationalInterval() }));
      if (r.diverges)
        diverging.push({ sign: r.diverges, what: piece.what });
      else {
        if (!r.met)
          wide = true;
        total = total.add(r.iv);
        notes.push(`${piece.what}: tail beyond ${piece.what.startsWith("near") ? `distance 1/${r.X}` : r.X} from the leading behaviour`);
      }
    }
    yield { done: ++done, of: done + 1, step: "pieces", partial: total.toRationalInterval() };
  }
  if (diverging.length) {
    const signs = new Set(diverging.map((d) => d.sign * sign));
    const where = diverging.map((d) => d.what).join(" and ");
    if (signs.size > 1)
      return { value: NaN, via: `diverges ${where}, with opposite signs: no value` };
    return { value: [...signs][0] > 0 ? Infinity : -Infinity, via: `diverges ${where}: the integrand is of one sign there and too large to integrate` };
  }
  const out = sign < 0 ? total.neg() : total;
  return { value: out.roundOut(bits).toRationalInterval(), via: `converges; ${notes.join("; ") || "ordinary integral"}${wide ? " (wider than asked: the tail is only known by a bound)" : ""}` };
}
function improperFloat(f, A, B, gaussLegendre) {
  const g = (x) => f.float(x);
  const ray = (h, from) => gaussLegendre((s) => h(from + s / (1 - s)) / (1 - s) ** 2, 0, 1, 64);
  if (A === NEG_INF && B === INF)
    return ray(g, 0) + ray((x) => g(-x), 0);
  if (B === INF)
    return ray(g, A.toNumber());
  if (A === NEG_INF)
    return ray((x) => g(-x), -B.toNumber());
  if (A === INF)
    return -ray(g, B.toNumber());
  if (B === NEG_INF)
    return -ray((x) => g(-x), -A.toNumber());
  return gaussLegendre(g, A.toNumber(), B.toNumber(), 64);
}
function limitAt(f, where, side, opts, evalParams) {
  const bits = bitsForDigits(opts.digits ?? 20) + 24;
  const name = f.variable;
  const X = v(name);
  let ast = f.ast;
  if (where === NEG_INF)
    ast = substitute3(ast, name, op("neg", X));
  else if (where !== INF)
    ast = substitute3(ast, name, side === "left" ? op("-", num(where), op("/", num(1), X)) : op("+", num(where), op("/", num(1), X)));
  const r = limitAtInfinity(simplify(ast), name, paramEnv(f, evalParams), bits);
  return r.kind === "infinite" ? r.sign > 0 ? Infinity : -Infinity : r.iv.toRationalInterval();
}
function behaviourAt(f, where, opts, evalParams) {
  const bits = bitsForDigits(opts.digits ?? 20) + 24;
  const name = f.variable;
  const ast = where === NEG_INF ? simplify(substitute3(f.ast, name, op("neg", v(name)))) : f.ast;
  const node = onRay(ast, name, paramEnv(f, evalParams), bits, (n) => n);
  const d = describeNode(node, where === NEG_INF ? `(-${name})` : name);
  return d;
}

// ../../shelf/analytic/src/fn.js
var q5 = (v) => typeof v === "string" ? toRational(v) : typeof v === "number" && !Number.isInteger(v) ? toRational(v) : toQ(v);
var tenTo3 = (d) => new Rational2(1n, 10n ** BigInt(d));
var SPECIAL = new Set(["gamma", "lgamma", "digamma", "trigamma", "besselJ", "Si", "fresnelS", "fresnelC"]);
var usesSpecial = (ast) => ast.type === "call" && SPECIAL.has(ast.name) || (ast.type === "call" || ast.type === "op") && ast.args.some(usesSpecial);
var describeLimit = (x) => typeof x === "number" ? x > 0 ? "+∞" : "-∞" : `about ${Iv.from(x).mid.toNumber()}`;
function targetWidth(iv, digits) {
  const scale = max(ONE3, iv.mag);
  return scale.multiply(tenTo3(digits));
}
function valueNarrow(iv, digits) {
  if (iv.isPoint)
    return true;
  if (iv.containsZero())
    return false;
  return le(iv.width, iv.mig.multiply(tenTo3(digits)));
}
function evalParams(p) {
  const out = {};
  for (const [k, val] of Object.entries(p))
    out[k] = typeof val === "string" || typeof val === "number" ? q5(val) : val;
  return out;
}

class AnalyticFunction {
  #float;
  #regular;
  constructor(expression, { variable = "x", params: p = {} } = {}) {
    this.ast = toAst(expression);
    this.variable = variable;
    this.params = Object.freeze({ ...p });
    const free = freeVariables(this.ast);
    for (const name of free) {
      if (name !== variable && !(name in p))
        refuse("unbound", `${name} has no value: pass it in params, or set variable`);
    }
    Object.freeze(this);
  }
  toString() {
    return format(this.ast);
  }
  with(p) {
    return new AnalyticFunction(this.ast, { variable: this.variable, params: { ...this.params, ...p } });
  }
  derivative() {
    return new AnalyticFunction(simplify(derivative(this.ast, this.variable)), { variable: this.variable, params: this.params });
  }
  regular() {
    if (this.#regular === undefined) {
      const p = evalParams(this.params);
      const exact = Object.values(p).every((v) => v instanceof Rational2);
      const c = exact ? cancelHoles(this.ast, this.variable, p) : null;
      this.#regular = c ? new AnalyticFunction(c.ast, { variable: this.variable, params: this.params }) : this;
    }
    return this.#regular;
  }
  float(x) {
    const f = this.#float ??= compileFloat(this.ast);
    const env = floatEnv(this.params);
    env[this.variable] = x;
    return f(env);
  }
  model(domain, opts = {}) {
    const D = Domain(domain, opts.centre !== undefined ? { centre: q5(opts.centre) } : undefined);
    const x = TaylorModel.x(D, { order: opts.order ?? DEFAULTS.order, bits: opts.bits ?? DEFAULTS.bits });
    return modelOf(this.ast, { ...evalParams(this.params), [this.variable]: x }, x);
  }
  value(x, opts = {}) {
    const digits = opts.digits ?? 20;
    const X = Iv.from(typeof x === "number" || typeof x === "string" ? q5(x) : x);
    return new Refinement(() => {
      const value = this.float(X.mid.toNumber());
      return { value, trust: Number.isFinite(value) ? "good" : "unsure" };
    }, () => valueStages(this, X, digits, opts.maxBits ?? 8192));
  }
  taylor(c, n = 6, opts = {}) {
    if (!Number.isInteger(n) || n < 0 || n > 16)
      refuse("bad-order", "taylor needs an order between 0 and 16");
    const at = q5(c);
    const bits = bitsForDigits(opts.digits ?? 20) + 16;
    const quotient = removableQuotient(this, at, n, opts);
    if (quotient)
      return quotient;
    const out = [];
    let g = this;
    let fact = 1n;
    for (let k = 0;k <= n; k++) {
      if (k > 0) {
        g = g.derivative();
        fact *= BigInt(k);
      }
      let v = pointValue(g, at, bits);
      if (!v) {
        try {
          v = Iv.from(g.limit(at, opts));
        } catch (e) {
          if (!(e instanceof AnalyticError))
            throw e;
          refuse(e.code, `taylor: the derivative of order ${k} cannot be evaluated at ${at} (${e.message})`);
        }
      }
      out.push(v.scale(new Rational2(1n, fact)).toRationalInterval());
    }
    return out;
  }
  limit(c, opts = {}) {
    const where = endpoint(c, q5);
    if (isInfinite(where) || opts.side)
      return limitAt(this, where, opts.side, opts, evalParams);
    const at = where;
    const bits = bitsForDigits(opts.digits ?? 20) + 16;
    const direct = pointValue(this, at, bits);
    if (direct)
      return direct.toRationalInterval();
    try {
      return boxBounder(this, at.subtract(ONE3), at.add(ONE3), bits)(Iv.point(at)).toRationalInterval();
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      let left;
      let right;
      try {
        left = limitAt(this, at, "left", opts, evalParams);
        right = limitAt(this, at, "right", opts, evalParams);
      } catch (e2) {
        if (!(e2 instanceof AnalyticError))
          throw e2;
        throw e;
      }
      if (typeof left === "number" || typeof right === "number") {
        if (left === right)
          return left;
        return refuse("no-limit", `the one-sided limits at ${at} differ (${describeLimit(left)} from the left, ${describeLimit(right)} from the right)`);
      }
      const both = Iv.from(left).intersect(Iv.from(right));
      if (!both)
        refuse("no-limit", `the one-sided limits at ${at} differ (${describeLimit(left)} from the left, ${describeLimit(right)} from the right)`);
      return Iv.from(left).hull(Iv.from(right)).toRationalInterval();
    }
  }
  asymptotic(at = "inf", opts = {}) {
    const where = endpoint(at, q5);
    if (!isInfinite(where))
      refuse("bad-point", 'asymptotic(at) takes "inf" or "-inf"');
    return behaviourAt(this, where, opts, evalParams);
  }
  improperIntegral(a, b, opts = {}) {
    const A = endpoint(a, q5);
    const B = endpoint(b, q5);
    return new Refinement(() => {
      const value = improperFloat(this, A, B, gaussLegendre);
      return { value, trust: Number.isFinite(value) ? "rough" : "unsure" };
    }, () => improperStages(this, A, B, opts, evalParams));
  }
  range(interval, opts = {}) {
    const I = Iv.from(interval);
    return new Refinement(() => {
      const n = opts.samples ?? 256;
      let lo = Infinity;
      let hi = -Infinity;
      const a = I.lo.toNumber();
      const b = I.hi.toNumber();
      for (let i = 0;i <= n; i++) {
        const y = this.float(a + (b - a) * i / n);
        if (y < lo)
          lo = y;
        if (y > hi)
          hi = y;
        if (Number.isNaN(y))
          return { value: [NaN, NaN], trust: "unsure" };
      }
      return { value: [lo, hi], trust: "rough" };
    }, () => rangeStages2(this.regular(), I, opts));
  }
  integral(a, b, opts = {}) {
    const A = q5(a);
    const B = q5(b);
    return new Refinement(() => {
      const value = gaussLegendre((t) => this.float(t), A.toNumber(), B.toNumber(), 16);
      return { value, trust: Number.isFinite(value) ? "good" : "unsure" };
    }, () => integralStages2(this.regular(), A, B, opts));
  }
}
function removableQuotient(f, at, n, opts) {
  const a = f.ast;
  if (!(a.type === "op" && a.op === "/"))
    return null;
  const sub = (ast) => new AnalyticFunction(ast, { variable: f.variable, params: f.params });
  const zero = (iv) => iv.low.equals(ZERO4) && iv.high.equals(ZERO4);
  let den;
  try {
    den = sub(a.args[1]).taylor(at, Math.min(16, n + 4), opts);
  } catch (e) {
    if (e instanceof AnalyticError)
      return null;
    throw e;
  }
  let m = 0;
  while (m < den.length && zero(den[m]))
    m++;
  if (m === 0 || m > 4 || n + m > 16)
    return null;
  let numr;
  try {
    numr = sub(a.args[0]).taylor(at, n + m, opts);
  } catch (e) {
    if (e instanceof AnalyticError)
      return null;
    throw e;
  }
  if (!numr.slice(0, m).every(zero))
    return null;
  const N = numr.slice(m).map((v) => Iv.from(v));
  const D = den.slice(m, m + n + 1).map((v) => Iv.from(v));
  if (D[0].containsZero())
    return null;
  const out = [];
  for (let k = 0;k <= n; k++) {
    let acc = N[k];
    for (let j = 1;j <= k; j++)
      acc = acc.sub(D[j].mul(out[k - j]));
    out.push(acc.div(D[0]));
  }
  return out.map((v) => v.toRationalInterval());
}
function fn(expression, opts) {
  if (expression instanceof AnalyticFunction || expression instanceof PiecewiseFunction)
    return expression;
  if (typeof expression === "string" || Array.isArray(expression)) {
    const pieces = Array.isArray(expression) ? expression : parsePiecewiseText(expression);
    if (pieces)
      return new PiecewiseFunction(pieces, opts);
  }
  return new AnalyticFunction(expression, opts);
}
function* valueStages(f, X, digits, maxBits) {
  let bits = Math.max(64, bitsForDigits(digits) + 16);
  if (X.isPoint && !isZero3(X.lo) && lt(X.lo.abs(), ONE3))
    bits = Math.min(maxBits, bits + Math.max(0, -log2Approx(X.lo.abs())));
  const zeroBits = Math.min(maxBits, 16 * bits);
  const D = Domain(X);
  for (let attempt = 1;; attempt++) {
    let r;
    try {
      r = X.isPoint ? pointValue(f, X.lo, bits) : null;
      r ??= Iv.from(f.model(D, { order: X.isPoint ? 0 : 8, bits }).range());
    } catch (e) {
      if (!(e instanceof AnalyticError) || !X.isPoint || bits >= Math.min(maxBits, 1024))
        throw e;
      bits *= 2;
      continue;
    }
    const narrow = valueNarrow(r, digits);
    const zeroish = !narrow && r.containsZero() && bits >= zeroBits && le(r.width, targetWidth(r, digits));
    if (narrow || zeroish || bits >= maxBits) {
      const note = narrow ? "" : zeroish ? " (cannot be told apart from 0; digits are absolute)" : ` (budget hit: ${maxBits} bits)`;
      return { value: r.toRationalInterval(), via: `${r.isPoint ? "exact rational arithmetic" : `certified enclosure at ${bits} bits`}${note}` };
    }
    yield { done: attempt, of: attempt + 1, step: `bits ${bits}`, partial: r.toRationalInterval() };
    bits *= 2;
  }
}
function pointValue(f, x, bits) {
  const env = {};
  for (const [k, val] of Object.entries(evalParams(f.params)))
    env[k] = Iv.from(val);
  env[f.variable] = Iv.point(x);
  try {
    return encloseAst(f.ast, env, bits + 8);
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
    return null;
  }
}
function* rangeStages2(f, I, opts) {
  const digits = opts.digits ?? 6;
  const order = opts.order ?? 8;
  const bits = opts.bits ?? Math.max(64, bitsForDigits(digits) + 24);
  const maxPieces = opts.maxPieces ?? 256;
  let bounder = null;
  let rough = 0;
  const piece = (lo, hi) => {
    try {
      const m = f.model(Domain(new Iv(lo, hi)), { order, bits });
      const outer = m.bound(4);
      const c = Iv.from(m.at(m.domain.centre));
      return { lo, hi, outer, c };
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      bounder ??= boxBounder(f, I.lo, I.hi, bits);
      const outer = bounder(new Iv(lo, hi));
      let c;
      try {
        c = bounder(Iv.point(lo.add(hi).divide(TWO)));
      } catch (e2) {
        if (!(e2 instanceof AnalyticError))
          throw e2;
        c = new Iv(outer.hi, outer.lo);
      }
      rough++;
      return { lo, hi, outer, c, rough: true };
    }
  };
  let pieces = [piece(I.lo, I.hi)];
  for (let round = 1;; round++) {
    let U = pieces[0], L = pieces[0], innerHi = pieces[0].c.lo, innerLo = pieces[0].c.hi;
    for (const p of pieces) {
      if (lt(U.outer.hi, p.outer.hi))
        U = p;
      if (lt(p.outer.lo, L.outer.lo))
        L = p;
      innerHi = max(innerHi, p.c.lo);
      innerLo = min(innerLo, p.c.hi);
    }
    const outer = new Iv(L.outer.lo, U.outer.hi);
    const tol = targetWidth(outer, digits);
    const gapHi = U.outer.hi.subtract(innerHi);
    const gapLo = innerLo.subtract(L.outer.lo);
    const done = le(gapHi, tol) && le(gapLo, tol);
    if (done || pieces.length >= maxPieces) {
      const note = done ? "" : `, budget hit at ${maxPieces} pieces`;
      const how = pieces.some((p) => p.rough) ? ", interval bounds where the function is not smooth" : "";
      return { value: outer.toRationalInterval(), via: `Taylor models (order ${order}) on ${pieces.length} piece${pieces.length > 1 ? "s" : ""}${how}${note}` };
    }
    yield { done: pieces.length, of: maxPieces, step: `pieces ${pieces.length}`, partial: outer.toRationalInterval() };
    const split = new Set;
    if (lt(tol, gapHi))
      split.add(U);
    if (lt(tol, gapLo))
      split.add(L);
    const next = [];
    for (const p of pieces) {
      if (!split.has(p))
        next.push(p);
      else {
        const m = p.lo.add(p.hi).divide(TWO);
        next.push(piece(p.lo, m), piece(m, p.hi));
      }
    }
    pieces = next;
  }
}
function* integralStages2(f, A, B, opts) {
  const digits = opts.digits ?? 12;
  const order = opts.order ?? 12;
  const bits = opts.bits ?? Math.max(64, bitsForDigits(digits) + 24);
  const maxPieces = opts.maxPieces ?? 256;
  if (A.compareTo(B) === 0)
    return { value: Iv.point(ZERO4).toRationalInterval(), via: "empty interval" };
  if (usesSpecial(f.ast)) {
    const env = {};
    for (const [k, val] of Object.entries(evalParams(f.params)))
      env[k] = Iv.from(val);
    const first = quad1(f.ast, f.variable, env, A, B, { tol: tenTo3(Math.min(digits, 6)), bits });
    yield { done: 1, of: 2, step: "pieces", partial: first.iv.toRationalInterval() };
    const r = quad1(f.ast, f.variable, env, A, B, { tol: targetWidth(first.iv, digits), bits });
    return { value: r.iv.toRationalInterval(), via: `Taylor series (order 14) on ${r.pieces} piece${r.pieces > 1 ? "s" : ""}${r.met ? "" : ", budget hit: wider than asked"}` };
  }
  const [lo, hi, sgn] = lt(A, B) ? [A, B, ONE3] : [B, A, ONE3.negate()];
  let pieces = [{ lo, hi }];
  let bounder = null;
  let rough = false;
  const enclose = (p) => {
    if (p.iv)
      return p.iv;
    try {
      p.iv = Iv.from(f.model(Domain(new Iv(p.lo, p.hi)), { order, bits }).integral());
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      bounder ??= boxBounder(f, lo, hi, bits);
      p.iv = bounder(new Iv(p.lo, p.hi)).scale(p.hi.subtract(p.lo));
      rough = true;
    }
    return p.iv;
  };
  for (let round = 1;; round++) {
    let total = Iv.point(ZERO4);
    for (const p of pieces)
      total = total.add(enclose(p));
    const tol = targetWidth(total, digits);
    if (le(total.width, tol) || pieces.length >= maxPieces) {
      const note = le(total.width, tol) ? "" : `, budget hit at ${maxPieces} pieces`;
      const how = rough ? ", interval bounds where the function is not smooth" : "";
      return { value: total.scale(sgn).toRationalInterval(), via: `Taylor models (order ${order}) on ${pieces.length} piece${pieces.length > 1 ? "s" : ""}${how}${note}` };
    }
    yield { done: pieces.length, of: maxPieces, step: `pieces ${pieces.length}`, partial: total.scale(sgn).toRationalInterval() };
    const len = hi.subtract(lo);
    const next = [];
    let count = pieces.length;
    for (const p of pieces) {
      const share = tol.multiply(p.hi.subtract(p.lo)).divide(len);
      if (le(p.iv.width, share) || count >= maxPieces)
        next.push(p);
      else {
        count++;
        const m = p.lo.add(p.hi).divide(TWO);
        next.push({ lo: p.lo, hi: m }, { lo: m, hi: p.hi });
      }
    }
    pieces = next;
  }
}
var GL = (() => {
  const x = [0.1834346424956498, 0.525532409916329, 0.7966664774136267, 0.9602898564975363];
  const w = [0.362683783378362, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
  return { x, w };
})();
function gaussLegendre(g, a, b, panels = 8) {
  const h = (b - a) / panels;
  let s = 0;
  for (let k = 0;k < panels; k++) {
    const m = a + (k + 0.5) * h;
    for (let i = 0;i < 4; i++) {
      const dx = GL.x[i] * h / 2;
      s += GL.w[i] * (g(m - dx) + g(m + dx));
    }
  }
  return s * h / 2;
}

// ../../shelf/analytic/src/ode.js
var q6 = (v) => typeof v === "string" || typeof v === "number" && !Number.isInteger(v) ? toRational(v) : toQ(v);
function problem(spec) {
  const system = Array.isArray(spec.y0);
  const y0 = (system ? spec.y0 : [spec.y0]).map((v) => Iv.from(typeof v === "string" || typeof v === "number" ? q6(v) : v));
  const n = y0.length;
  const time = spec.time ?? "t";
  const vars = spec.vars ?? (system ? y0.map((_, i) => `y${i + 1}`) : ["y"]);
  if (vars.length !== n)
    refuse("bad-ode", `vars has ${vars.length} names but y0 has ${n} values`);
  const params = {};
  for (const [k, val] of Object.entries(spec.params ?? {}))
    params[k] = typeof val === "string" || typeof val === "number" ? q6(val) : val;
  let modelF;
  let floatF = null;
  let variational = null;
  if (typeof spec.f === "function") {
    modelF = (t, ys) => {
      const out = spec.f(t, system ? ys : ys[0]);
      return system ? out : [out];
    };
    if (spec.float)
      floatF = (t, ys) => system ? spec.float(t, ys) : [spec.float(t, ys[0])];
  } else {
    const fs = (system ? spec.f : [spec.f]).map(toAst);
    if (fs.length !== n)
      refuse("bad-ode", `f has ${fs.length} components but y0 has ${n} values`);
    for (const ast of fs) {
      for (const name of freeVariables(ast)) {
        if (name !== time && !vars.includes(name) && !(name in params))
          refuse("unbound", `${name} has no value: pass it in params`);
      }
    }
    modelF = (t, ys) => {
      const env = { ...params, [time]: t };
      vars.forEach((name, i) => env[name] = ys[i]);
      return fs.map((ast) => modelOf(ast, env, t));
    };
    try {
      if (spec.track === false)
        refuse("untracked", "asked not to track the initial value");
      const dF = fs.map((ast) => vars.map((name) => derivative(ast, name)));
      variational = (t, all) => {
        const ys = all.slice(0, n);
        const env = { ...params, [time]: t };
        vars.forEach((name, i) => env[name] = ys[i]);
        const A = dF.map((row) => row.map((ast) => modelOf(ast, env, t)));
        const out = fs.map((ast) => modelOf(ast, env, t));
        for (let i = 0;i < n; i++) {
          for (let k = 0;k < n; k++) {
            let acc = null;
            for (let j = 0;j < n; j++) {
              const term = lift(t.domain, A[i][j], { order: t.order, bits: t.bits }).multiply(all[n + j * n + k]);
              acc = acc ? acc.add(term) : term;
            }
            out.push(acc);
          }
        }
        return out;
      };
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
    }
    const compiled = fs.map(compileFloat);
    const fenv = floatEnv(spec.params ?? {});
    floatF = (t, ys) => {
      const env = { ...fenv, [time]: t };
      vars.forEach((name, i) => env[name] = ys[i]);
      return compiled.map((g) => g(env));
    };
  }
  return { system, n, y0, vars, time, modelF, floatF, variational };
}
var lift = (D, val, s) => val instanceof TaylorModel ? val : TaylorModel.constant(D, val, s);
function tryStep(pb, t0, h, Y0, { order, bits, attempts = 8 }) {
  const D = Domain(new Iv(t0, t0.add(h)), { centre: t0 });
  const s = { order, bits };
  const t = TaylorModel.x(D, s);
  const start = Y0.map((y) => TaylorModel.constant(D, y.toRationalInterval(), s));
  const F = (ys) => pb.modelF(t, ys).map((m) => lift(D, m, s));
  const phi = (ys) => F(ys).map((g, i) => start[i].add(g.integrate()));
  const strip = (m) => new TaylorModel({ domain: D, coeffs: m.coeffs, order, bits });
  try {
    let P = Y0.map((y) => TaylorModel.constant(D, y.mid, s));
    for (let k = 0;k <= order; k++)
      P = phi(P).map(strip);
    const defect = (I) => {
      const Y = P.map((p, i) => new TaylorModel({ domain: D, coeffs: p.coeffs, rem: I[i], order, bits }));
      return phi(Y).map((T, i) => {
        const diff = new TaylorModel({ domain: D, coeffs: T.coeffs, order: 2 * order, bits }).subtract(P[i]);
        return diff.bound(2).add(T.rem);
      });
    };
    const tiny = new Rational2(1n, 1n << BigInt(Math.min(bits, 200)));
    let I = defect(P.map(() => Iv.point(ZERO4))).map((d) => inflate(d, TWO, tiny));
    for (let a = 0;a < attempts; a++) {
      const Dn = defect(I);
      if (Dn.every((d, i) => I[i].contains(d))) {
        I = Dn;
        for (let k = 0;k < 2; k++) {
          const Dk = defect(I);
          if (!Dk.every((d, i) => I[i].contains(d)))
            break;
          I = Dk;
        }
        const models = P.map((p, i) => new TaylorModel({ domain: D, coeffs: p.coeffs, rem: I[i], order, bits, notes: ["ode step (Picard)"] }));
        return { t0, t1: t0.add(h), models };
      }
      I = I.map((iv, i) => inflate(iv.hull(Dn[i]), TWO, tiny));
      if (I.some((iv, i) => gt(iv.width, BIG.multiply(ONE3.add(Y0[i].mag)))))
        return null;
    }
    return null;
  } catch (e) {
    if (e instanceof AnalyticError)
      return null;
    throw e;
  }
}
function excessRate(step, Y) {
  let ex = ZERO4;
  step.models.forEach((m, i) => ex = max(ex, m.rem.width.subtract(Y[i].width)));
  step.excess = ex;
  return ex.divide(step.t1.subtract(step.t0));
}
var BIG = new Rational2(1n << 10n);
function inflate(iv, factor, tiny) {
  const m = iv.mid;
  const r = iv.rad.multiply(factor).add(tiny);
  return new Iv(m.subtract(r), m.add(r));
}
var ivZero = () => Iv.point(ZERO4);
function boxOf(set) {
  return set.c.map((ci, i) => set.B[i].reduce((acc, b, k) => acc.add(set.r[k].scale(b)), Iv.point(ci)));
}
function inverse(M) {
  const n = M.length;
  const A = M.map((row, i) => [...row, ...row.map((_, j) => i === j ? ONE3 : ZERO4)]);
  for (let c = 0;c < n; c++) {
    let p = c;
    for (let i = c + 1;i < n; i++)
      if (gt(A[i][c].abs(), A[p][c].abs()))
        p = i;
    if (A[p][c].numerator === 0n)
      return null;
    [A[c], A[p]] = [A[p], A[c]];
    const inv = A[c][c].reciprocal();
    A[c] = A[c].map((x) => x.multiply(inv));
    for (let i = 0;i < n; i++) {
      if (i === c || A[i][c].numerator === 0n)
        continue;
      const f = A[i][c];
      A[i] = A[i].map((x, j) => x.subtract(f.multiply(A[c][j])));
    }
  }
  return A.map((row) => row.slice(n));
}
var dyadic = (x) => new Rational2(BigInt(Math.round(x * 2 ** 30)), 1n << 30n);
function frameFor(M, r) {
  const n = M.length;
  if (n === 1)
    return [[ONE3]];
  const cols = [];
  for (let k = 0;k < n; k++) {
    const v = M.map((row) => row[k].mid.toNumber() * Math.max(r[k].mag.toNumber(), 0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001));
    cols.push(v);
  }
  cols.sort((a, b) => Math.hypot(...b) - Math.hypot(...a));
  const Q = [];
  for (const v0 of cols) {
    const v = v0.slice();
    for (const u of Q) {
      const d = u.reduce((acc, x, i) => acc + x * v[i], 0);
      for (let i = 0;i < n; i++)
        v[i] -= d * u[i];
    }
    const len = Math.hypot(...v);
    if (!(len > 0.000000000001 * Math.hypot(...v0)) || !Number.isFinite(len))
      continue;
    Q.push(v.map((x) => x / len));
  }
  for (let e = 0;Q.length < n && e < n; e++) {
    const v = Array.from({ length: n }, (_, i) => i === e ? 1 : 0);
    for (const u of Q) {
      const d = u[e];
      for (let i = 0;i < n; i++)
        v[i] -= d * u[i];
    }
    const len = Math.hypot(...v);
    if (len > 0.000001)
      Q.push(v.map((x) => x / len));
  }
  if (Q.length < n)
    return null;
  return Array.from({ length: n }, (_, i) => Q.map((u) => dyadic(u[i])));
}
function tightStep(pb, t0, h, set, opts) {
  const n = pb.n;
  const point = tryStep(pb, t0, h, set.c.map((x) => Iv.point(x)), opts);
  if (!point)
    return null;
  const t1 = t0.add(h);
  let excess = ZERO4;
  point.models.forEach((m) => excess = max(excess, m.rem.width));
  const complete = () => {
    const Y = boxOf(set);
    const eye = [];
    for (let i = 0;i < n; i++)
      for (let k = 0;k < n; k++)
        eye.push(Iv.point(i === k ? ONE3 : ZERO4));
    const wide = tryStep({ modelF: pb.variational }, t0, h, [...Y, ...eye], opts);
    if (!wide)
      return null;
    const Jt = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, k) => Iv.from(wide.models[n + i * n + k].at(t1))));
    const yc = point.models.map((m) => Iv.from(m.at(t1)));
    const c1 = yc.map((v) => roundDyadic(v.mid, opts.bits));
    const z = yc.map((v, i) => v.sub(c1[i]));
    const M = Jt.map((row) => set.B[0].map((_, k) => row.reduce((acc, a, j) => acc.add(a.scale(set.B[j][k])), ivZero())));
    let B1 = frameFor(M, set.r);
    let inv = B1 && inverse(B1);
    if (!inv) {
      B1 = c1.map((_, i) => c1.map((_, k) => i === k ? ONE3 : ZERO4));
      inv = B1;
    }
    const r1 = inv.map((row) => {
      let acc = ivZero();
      for (let k = 0;k < n; k++) {
        let m = ivZero();
        for (let j = 0;j < n; j++)
          m = m.add(M[j][k].scale(row[j]));
        acc = acc.add(m.mul(set.r[k]));
      }
      for (let j = 0;j < n; j++)
        acc = acc.add(z[j].scale(row[j]));
      return acc.roundOut(opts.bits);
    });
    return {
      t0,
      t1,
      models: wide.models.slice(0, n),
      excess,
      tight: { point: point.models, J: wide.models.slice(n), B: set.B, r: set.r },
      next: { c: c1, B: B1, r: r1 }
    };
  };
  return { t0, t1, excess, complete };
}

class ODESolution {
  constructor(pb, steps, complete, reason) {
    this.steps = steps;
    this.complete = complete;
    this.reason = reason;
    this.system = pb.system;
    this.vars = pb.vars;
    this.reversedFrom = pb.reverse ?? null;
    Object.freeze(this);
  }
  #time(sv) {
    return this.reversedFrom === null || sv === undefined ? sv : this.reversedFrom.subtract(sv);
  }
  get t0() {
    return this.#time(this.steps[0]?.t0);
  }
  get t1() {
    return this.#time(this.steps.at(-1)?.t1);
  }
  at(t) {
    let T = Iv.from(typeof t === "string" || typeof t === "number" ? q6(t) : t);
    if (this.reversedFrom !== null)
      T = new Iv(this.reversedFrom.subtract(T.hi), this.reversedFrom.subtract(T.lo));
    const parts = this.steps.filter((s) => le(s.t0, T.hi) && le(T.lo, s.t1));
    if (!parts.length)
      refuse("outside-domain", `t = ${typeof t === "object" ? Iv.from(t) : t} is outside the solved span`);
    let acc = null;
    for (const s of parts) {
      const sub = new Iv(max(T.lo, s.t0), lt(T.hi, s.t1) ? T.hi : s.t1);
      let vals = s.models.map((m) => Iv.from(m.at(sub)));
      if (s.tight) {
        const { point, J, B, r } = s.tight;
        const n = point.length;
        vals = vals.map((wide, i) => {
          let acc = Iv.from(point[i].at(sub));
          for (let k = 0;k < n; k++) {
            let m = Iv.point(ZERO4);
            for (let j = 0;j < n; j++)
              m = m.add(Iv.from(J[i * n + j].at(sub)).scale(B[j][k]));
            acc = acc.add(m.mul(r[k]));
          }
          return acc.intersect(wide) ?? acc;
        });
      }
      acc = acc ? acc.map((a, i) => a.hull(vals[i])) : vals;
    }
    const out = acc.map((a) => a.toRationalInterval());
    return this.system ? out : out[0];
  }
  get final() {
    return this.at(this.t1);
  }
  describe() {
    const w = this.steps.at(-1)?.models.map((m) => m.rem.width.toNumber().toExponential(2)).join(", ");
    return `${this.steps.length} validated steps on [${this.t0}, ${this.t1}]${this.complete ? "" : ` (stopped: ${this.reason})`}; last remainder widths ${w}`;
  }
}
function* solveStages(pb, opts) {
  const t0 = q6(opts.t0 ?? 0);
  const until = q6(opts.until);
  if (!gt(until, t0))
    refuse("bad-ode", "until must be after t0");
  const order = opts.order ?? 10;
  const bits = opts.bits ?? DEFAULTS.bits;
  const maxSteps = opts.maxSteps ?? 400;
  const minStep = opts.minStep ? q6(opts.minStep) : until.subtract(t0).divide(new Rational2(1n << 20n));
  const tol = opts.tol !== undefined ? q6(opts.tol) : new Rational2(1n, 1n << 40n);
  const h0 = opts.step ? q6(opts.step) : until.subtract(t0);
  let h = h0;
  let loose = null;
  let tightenings = 0;
  const maxTightenings = opts.maxTightenings ?? 8;
  let t = t0;
  let Y = pb.y0;
  let set = null;
  if (pb.variational && opts.track !== false) {
    const c = pb.y0.map((v) => v.mid);
    set = { c, B: c.map((_, i) => c.map((_, k) => i === k ? ONE3 : ZERO4)), r: pb.y0.map((v, i) => v.sub(c[i])) };
  }
  const steps = [];
  const span = until.subtract(t0);
  while (lt(t, until)) {
    if (steps.length >= maxSteps) {
      return { value: new ODESolution(pb, steps, false, `budget hit: ${maxSteps} steps`), via: "validated Picard steps (budget hit)" };
    }
    if (gt(t.add(h), until))
      h = until.subtract(t);
    let step = set ? tightStep(pb, t, h, set, { order, bits }) : tryStep(pb, t, h, Y, { order, bits });
    if (step) {
      step.rate = set ? step.excess.divide(h) : excessRate(step, Y);
      if (!le(step.excess, tol)) {
        if (loose && gt(step.rate.multiply(TWO), loose.rate)) {
          step = loose;
        } else if (tightenings < maxTightenings) {
          loose = step;
          tightenings++;
          h = h.divide(TWO);
          continue;
        }
      }
    } else if (loose) {
      step = loose;
    } else {
      h = h.divide(TWO);
    }
    if (!step) {
      if (lt(h, minStep)) {
        return { value: new ODESolution(pb, steps, false, `no enclosure with step ≥ ${minStep} at t = ${t}`), via: "validated Picard steps (stopped early)" };
      }
      continue;
    }
    if (step.complete) {
      const full = step.complete();
      if (!full) {
        h = step.t1.subtract(step.t0).divide(TWO);
        loose = null;
        if (lt(h, minStep)) {
          return { value: new ODESolution(pb, steps, false, `no enclosure with step ≥ ${minStep} at t = ${t}`), via: "validated Picard steps (stopped early)" };
        }
        continue;
      }
      step = full;
    }
    loose = null;
    tightenings = 0;
    h = step.t1.subtract(step.t0);
    steps.push({ t0: step.t0, t1: step.t1, models: step.models, tight: step.tight });
    t = step.t1;
    if (set) {
      set = step.next;
      Y = boxOf(set);
    } else
      Y = step.models.map((m) => Iv.from(m.at(step.t1)));
    const done = Math.round(1000 * t.subtract(t0).divide(span).toNumber());
    yield { done, of: 1000, step: `t = ${t}`, partial: new ODESolution(pb, steps.slice(), false, "in progress") };
    h = h.multiply(TWO);
    if (gt(h, h0))
      h = h0;
  }
  return { value: new ODESolution(pb, steps, true), via: `${steps.length} validated Picard steps (Taylor models, order ${order}${set ? ", initial value tracked" : ""})` };
}
function rk4(pb, t0, t1, steps) {
  const F = pb.floatF;
  const h = (t1 - t0) / steps;
  let y = pb.y0.map((v) => v.mid.toNumber());
  const ts = new Float64Array(steps + 1);
  const ys = pb.y0.map(() => new Float64Array(steps + 1));
  const put = (k, t) => {
    ts[k] = t;
    y.forEach((v, i) => ys[i][k] = v);
  };
  put(0, t0);
  const axpy = (a, x, b) => a.map((v, i) => v + b * x[i]);
  for (let k = 1;k <= steps; k++) {
    const t = t0 + (k - 1) * h;
    const k1 = F(t, y);
    const k2 = F(t + h / 2, axpy(y, k1, h / 2));
    const k3 = F(t + h / 2, axpy(y, k2, h / 2));
    const k4 = F(t + h, axpy(y, k3, h));
    y = y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    put(k, t + h);
  }
  return { t: ts, y: pb.system ? ys : ys[0] };
}
function solve2(spec) {
  let pb = problem(spec);
  const start = q6(spec.t0 ?? 0);
  if (lt(q6(spec.until), start)) {
    const fwd = pb;
    const flip = (run) => (sv, ys) => {
      const st = { order: sv.order, bits: sv.bits };
      return run(sv.negate().add(start), ys).map((m) => lift(sv.domain, m, st).negate());
    };
    pb = { ...fwd, modelF: flip(fwd.modelF), variational: fwd.variational && flip(fwd.variational), reverse: start };
    return new Refinement(() => {
      if (!fwd.floatF)
        return { value: null, trust: "unsure" };
      const value = rk4(fwd, start.toNumber(), q6(spec.until).toNumber(), spec.previewSteps ?? 200);
      const ys = fwd.system ? value.y : [value.y];
      return { value, trust: ys.every((a) => a.every(Number.isFinite)) ? "good" : "unsure" };
    }, () => solveStages(pb, { ...spec, t0: 0, until: start.subtract(q6(spec.until)) }));
  }
  return new Refinement(() => {
    if (!pb.floatF)
      return { value: null, trust: "unsure" };
    const value = rk4(pb, q6(spec.t0 ?? 0).toNumber(), q6(spec.until).toNumber(), spec.previewSteps ?? 200);
    const ys = pb.system ? value.y : [value.y];
    const finite = ys.every((a) => a.every(Number.isFinite));
    return { value, trust: finite ? "good" : "unsure" };
  }, () => solveStages(pb, spec));
}
function step(spec) {
  const pb = problem(spec);
  const t0 = q6(spec.t0 ?? 0);
  const h = q6(spec.step);
  const r = tryStep(pb, t0, h, pb.y0, { order: spec.order ?? 10, bits: spec.bits ?? DEFAULTS.bits });
  if (!r)
    refuse("no-enclosure", `no validated enclosure for a step of ${h} from t = ${t0}; try a smaller step`);
  return pb.system ? r : { ...r, model: r.models[0] };
}
var ode = { solve: solve2, step, ODESolution };

// ../../shelf/analytic/src/scope.js
var NAMES = ["exp", "log", "log1p", "sqrt", "sin", "cos", "tan", "atan", "asin", "acos", "cbrt", "erf", "sinh", "cosh", "tanh"];
function bitsForDigits(digits) {
  return Math.ceil(Number(digits) * 3.3219280948873626) + 8;
}
function createScope(opts = {}) {
  const bits = opts.bits ?? (opts.digits !== undefined ? bitsForDigits(opts.digits) : DEFAULTS.bits);
  const order = opts.order ?? DEFAULTS.order;
  const scope = {};
  for (const name of NAMES) {
    scope[name] = (x) => x instanceof TaylorModel ? exports_elementary[name](x) : enclose[name](x, bits);
  }
  scope.pow = (x, a) => x instanceof TaylorModel ? power2(x, toQ(a)) : refuse("bad-operand", "pow(x, a) here is for Taylor models; use Core's pow for numbers");
  scope.model = (f, domain, o = {}) => {
    const x = TaylorModel.x(Domain(domain), { order: o.order ?? order, bits: o.bits ?? bits });
    const m = f(x);
    return m instanceof TaylorModel ? m : TaylorModel.constant(x.domain, m, { order, bits });
  };
  scope.integral = (f, a, b, o = {}) => {
    const lo = toQ(a);
    const hi = toQ(b);
    const n = o.pieces ?? 4;
    const step = hi.subtract(lo).divide(new Rational2(BigInt(n)));
    let acc = Iv.point(new Rational2(0n));
    for (let i = 0;i < n; i++) {
      const p = lo.add(step.multiply(new Rational2(BigInt(i))));
      const q = i === n - 1 ? hi : p.add(step);
      acc = acc.add(Iv.from(scope.model(f, [p, q], o).integral()));
    }
    return acc.toRationalInterval();
  };
  scope.range = (f, interval, o = {}) => {
    const v = Iv.from(interval);
    const n = o.pieces ?? 4;
    const step = v.width.divide(new Rational2(BigInt(n)));
    let acc = null;
    for (let i = 0;i < n; i++) {
      const p = v.lo.add(step.multiply(new Rational2(BigInt(i))));
      const q = i === n - 1 ? v.hi : p.add(step);
      const r = Iv.from(scope.model(f, [p, q], o).range());
      acc = acc ? acc.hull(r) : r;
    }
    return acc.toRationalInterval();
  };
  scope.pi = constants.pi(bits);
  scope.e = constants.e(bits);
  scope.TM = TaylorModel;
  scope.Domain = Domain;
  scope.series = (domain, spec) => series(domain, { order, bits, ...spec });
  scope.fn = (expression, o) => fn(expression, o);
  scope.d = (expression, o) => fn(expression, o).derivative();
  scope.ode = { solve: (spec) => ode.solve({ order, bits, ...spec }), step: (spec) => ode.step({ order, bits, ...spec }) };
  Object.assign(scope, { zeros, poles, extrema, inflections });
  scope.AnalyticError = AnalyticError;
  scope.bits = bits;
  return scope;
}
// ../../shelf/analytic/src/fourier.js
var q7 = (x) => typeof x === "string" ? toRational(x) : typeof x === "number" && !Number.isInteger(x) ? toRational(x) : toQ(x);
var PI2 = { type: "const", name: "pi" };
var tenTo4 = (d) => new Rational2(1n, 10n ** BigInt(d));
var KINDS = new Set(["full", "sine", "cosine"]);
function stretches(f, A, B) {
  if (!(f instanceof PiecewiseFunction))
    return [{ lo: A, hi: B, f }];
  return f.segments(A, B).filter((s) => !s.at && lt(s.lo, s.hi)).map((s) => {
    if (!s.f)
      refuse("undefined", `no piece is defined on (${s.lo}, ${s.hi})`);
    return { lo: s.lo, hi: s.hi, f: s.f };
  });
}
var envOf2 = (f) => {
  const env = {};
  for (const [k, val] of Object.entries(evalParams(f.params)))
    env[k] = Iv.from(val);
  return env;
};
function angle(kind, n, name, A, L) {
  const x = v(name);
  if (kind === "full")
    return op("/", op("*", op("*", num(2 * n), PI2), x), num(L));
  return op("/", op("*", op("*", num(n), PI2), op("-", x, num(A))), num(L));
}

class FourierSeries {
  #f;
  #energy = null;
  constructor(f, A, B, kind, a, b, digits) {
    this.#f = f;
    this.interval = [A, B];
    this.length = B.subtract(A);
    this.period = kind === "full" ? this.length : this.length.multiply(TWO);
    this.kind = kind;
    this.variable = f.variable;
    this.digits = digits;
    this.a = a;
    this.b = b;
    this.terms = a.length - 1;
    Object.freeze(this);
  }
  coefficient(n) {
    if (!Number.isInteger(n) || n < 0 || n > this.terms)
      refuse("bad-order", `this series was computed for n up to ${this.terms}`);
    return { a: this.a[n], b: this.b[n] };
  }
  amplitude(n, bits = 96) {
    const { a, b } = this.coefficient(n);
    const s = Iv.from(a).mul(Iv.from(a)).add(Iv.from(b).mul(Iv.from(b)));
    return encloseAst(call("sqrt", v("u")), { u: new Iv(lt(s.lo, ZERO4) ? ZERO4 : s.lo, s.hi) }, bits).toRationalInterval();
  }
  #count(N) {
    const n = N ?? this.terms;
    if (!Number.isInteger(n) || n < 0 || n > this.terms)
      refuse("bad-order", `this series was computed for n up to ${this.terms}`);
    return n;
  }
  partial(N) {
    const n = this.#count(N);
    const [A] = this.interval;
    const mid = (iv) => {
      const m = iv.low.add(iv.high).divide(TWO);
      if (iv.low.numerator <= 0n && iv.high.numerator >= 0n && le(iv.high.subtract(iv.low), tenTo4(Math.max(4, this.digits - 2))))
        return null;
      return m.denominator <= 1000000n ? m : toRational(m.toNumber().toPrecision(15));
    };
    let ast = null;
    const add = (t) => {
      ast = ast ? op("+", ast, t) : t;
    };
    const a0 = mid(this.a[0]);
    if (a0)
      add(num(a0.divide(TWO)));
    for (let k = 1;k <= n; k++) {
      const th = angle(this.kind, k, this.variable, A, this.length);
      const ak = mid(this.a[k]);
      const bk = mid(this.b[k]);
      if (ak)
        add(op("*", num(ak), call("cos", th)));
      if (bk)
        add(op("*", num(bk), call("sin", th)));
    }
    return new AnalyticFunction(simplify(ast ?? num(0)), { variable: this.variable });
  }
  value(x, N, bits = 96) {
    const n = this.#count(N);
    const [A] = this.interval;
    const env = { [this.variable]: Iv.point(q7(x)) };
    let s = Iv.from(this.a[0]).scale(new Rational2(1n, 2n));
    for (let k = 1;k <= n; k++) {
      const th = angle(this.kind, k, this.variable, A, this.length);
      s = s.add(Iv.from(this.a[k]).mul(encloseAst(call("cos", th), env, bits))).add(Iv.from(this.b[k]).mul(encloseAst(call("sin", th), env, bits)));
    }
    return s.roundOut(bits).toRationalInterval();
  }
  meanSquare() {
    if (this.#energy)
      return this.#energy;
    const [A, B] = this.interval;
    let total = Iv.point(ZERO4);
    const parts = stretches(this.#f, A, B);
    for (const s of parts) {
      const part = quad1(op("^", s.f.ast, num(2)), s.f.variable, envOf2(s.f), s.lo, s.hi, { tol: tenTo4(this.digits).divide(new Rational2(BigInt(parts.length))), bits: bitsForDigits(this.digits) + 40 });
      total = total.add(part.iv);
    }
    return this.#energy = total.scale(this.length.reciprocal()).toRationalInterval();
  }
  meanSquareError(N) {
    const n = this.#count(N);
    const sq = (iv) => {
      const x = Iv.from(iv);
      return x.mul(x);
    };
    let used = sq(this.a[0]).scale(new Rational2(1n, 4n));
    for (let k = 1;k <= n; k++)
      used = used.add(sq(this.a[k]).add(sq(this.b[k])).scale(new Rational2(1n, 2n)));
    const rest = Iv.from(this.meanSquare()).sub(used);
    return new Iv(lt(rest.lo, ZERO4) ? ZERO4 : rest.lo, lt(rest.hi, ZERO4) ? ZERO4 : rest.hi).toRationalInterval();
  }
  toString(N, places = 6) {
    const n = this.#count(N);
    const [A] = this.interval;
    const x = A.numerator === 0n || this.kind === "full" ? this.variable : `(${this.variable} - ${A})`;
    const w = (k) => {
      const c = (this.kind === "full" ? new Rational2(BigInt(2 * k)) : new Rational2(BigInt(k))).divide(this.length);
      const head = c.equals(ONE3) ? "" : c.denominator === 1n ? `${c.numerator}*` : `${c.numerator === 1n ? "" : `${c.numerator}*`}`;
      return `${head}pi*${x}${c.denominator === 1n ? "" : `/${c.denominator}`}`;
    };
    const parts = [];
    const put = (iv, text) => {
      const m = iv.low.add(iv.high).divide(TWO).toNumber();
      if (Math.abs(m) < 0.5 * 10 ** -places)
        return;
      const size = Number(Math.abs(m).toFixed(places));
      parts.push(`${m < 0 ? parts.length ? " - " : "-" : parts.length ? " + " : ""}${size}${text}`);
    };
    put(new RationalInterval2(this.a[0].low.divide(TWO), this.a[0].high.divide(TWO)), "");
    for (let k = 1;k <= n; k++) {
      put(this.a[k], `*cos(${w(k)})`);
      put(this.b[k], `*sin(${w(k)})`);
    }
    return parts.join("") || "0";
  }
}
function fourier(f, interval, opts = {}) {
  const g = fn(f, opts.params || opts.variable ? { params: opts.params ?? {}, variable: opts.variable ?? "x" } : undefined);
  const A = q7(interval[0]);
  const B = q7(interval[1]);
  if (!lt(A, B))
    refuse("bad-interval", "fourier needs an interval [a, b] with a < b");
  const kind = opts.kind ?? "full";
  if (!KINDS.has(kind))
    refuse("bad-kind", 'kind is "full", "sine" or "cosine"');
  const N = opts.terms ?? 10;
  if (!Number.isInteger(N) || N < 0 || N > 500)
    refuse("bad-order", "terms is a whole number up to 500");
  const digits = opts.digits ?? 10;
  const L = B.subtract(A);
  const scale = TWO.divide(L);
  const wantA = kind !== "sine";
  const wantB = kind !== "cosine";
  return new Refinement(() => {
    const Lf = L.toNumber();
    const Af = A.toNumber();
    const parts = stretches(g, A, B);
    const coefficient = (n, trig) => {
      const w = kind === "full" ? 2 * Math.PI * n / Lf : Math.PI * n / Lf;
      const shift = kind === "full" ? 0 : Af;
      let s = 0;
      for (const p of parts)
        s += gaussLegendre((x) => p.f.float(x) * trig(w * (x - shift)), p.lo.toNumber(), p.hi.toNumber(), 16 + 2 * n);
      return 2 / Lf * s;
    };
    const a = [];
    const b = [];
    for (let n = 0;n <= N; n++) {
      a.push(wantA ? coefficient(n, Math.cos) : 0);
      b.push(wantB && n > 0 ? coefficient(n, Math.sin) : 0);
    }
    return { value: { a, b }, trust: [...a, ...b].every(Number.isFinite) ? "good" : "unsure" };
  }, function* () {
    const bits = bitsForDigits(digits) + 40;
    const parts = stretches(g, A, B);
    const tol = tenTo4(digits).divide(new Rational2(BigInt(2 * parts.length)));
    const zero = new RationalInterval2(ZERO4, ZERO4);
    let pieces = 0;
    const coefficient = (n, name) => {
      let s = Iv.point(ZERO4);
      for (const p of parts) {
        const ast = n === 0 ? p.f.ast : op("*", p.f.ast, call(name, angle(kind, n, p.f.variable, A, L)));
        const r = quad1(ast, p.f.variable, envOf2(p.f), p.lo, p.hi, { tol, bits });
        pieces += r.pieces;
        s = s.add(r.iv);
      }
      return s.scale(scale).roundOut(bits).toRationalInterval();
    };
    const a = [];
    const b = [];
    for (let n = 0;n <= N; n++) {
      a.push(wantA ? coefficient(n, "cos") : zero);
      b.push(wantB && n > 0 ? coefficient(n, "sin") : zero);
      yield { done: n + 1, of: N + 1, step: `harmonic ${n}` };
    }
    return { value: new FourierSeries(g, A, B, kind, a, b, digits), via: `${(wantA ? N + 1 : 0) + (wantB ? N : 0)} coefficient integrals by Taylor series on ${pieces} pieces` };
  });
}
// ../../shelf/analytic/src/tidy.js
var keyOf = (e) => e.join(",");
var expOf = (key) => key.split(",").map(Number);
var LIMIT = 400;
function addP(p, r, s = ONE3) {
  const out = new Map(p);
  for (const [key, c] of r) {
    const t = (out.get(key) ?? ZERO4).add(c.multiply(s));
    if (t.numerator === 0n)
      out.delete(key);
    else
      out.set(key, t);
  }
  return out;
}
function mulP(p, r) {
  const out = new Map;
  for (const [k1, c1] of p) {
    const e1 = expOf(k1);
    for (const [k2, c2] of r) {
      const e2 = expOf(k2);
      const key = keyOf(e1.map((x, i) => x + e2[i]));
      const t = (out.get(key) ?? ZERO4).add(c1.multiply(c2));
      if (t.numerator === 0n)
        out.delete(key);
      else
        out.set(key, t);
    }
  }
  return out;
}
var scaleP = (p, s) => new Map([...p].map(([k, c]) => [k, c.multiply(s)]));
var constP = (n, c) => c.numerator === 0n ? new Map : new Map([[keyOf(new Array(n).fill(0)), c]]);
var letterP = (n, i, d = 1) => new Map([[keyOf(Array.from({ length: n }, (_, j) => j === i ? d : 0)), ONE3]]);
var lexCmp = (a, b) => {
  for (let i = 0;i < a.length; i++)
    if (a[i] !== b[i])
      return a[i] - b[i];
  return 0;
};
function leading(p) {
  let best = null;
  let bc = null;
  for (const [key, c] of p) {
    const e = expOf(key);
    if (best === null || lexCmp(e, best) > 0) {
      best = e;
      bc = c;
    }
  }
  return { e: best, c: bc };
}
function divExact(a, b) {
  if (b.size === 0)
    return null;
  const lb = leading(b);
  let r = a;
  let q = new Map;
  for (let guard = 0;r.size > 0; guard++) {
    if (guard > 4000)
      return null;
    const lr = leading(r);
    const e = lr.e.map((x, i) => x - lb.e[i]);
    if (e.some((x) => x < 0))
      return null;
    const term = new Map([[keyOf(e), lr.c.divide(lb.c)]]);
    q = addP(q, term);
    r = addP(r, mulP(term, b), ONE3.negate());
  }
  return q;
}
var degIn = (p, j) => {
  let d = 0;
  for (const key of p.keys())
    d = Math.max(d, expOf(key)[j]);
  return d;
};
function coeffsIn(p, j) {
  const out = new Map;
  for (const [key, c] of p) {
    const e = expOf(key);
    const d = e[j];
    e[j] = 0;
    if (!out.has(d))
      out.set(d, new Map);
    out.get(d).set(keyOf(e), c);
  }
  return out;
}
var monic2 = (p) => p.size ? scaleP(p, leading(p).c.reciprocal()) : p;
function gcdP(a, b, n, from = 0) {
  if (a.size === 0)
    return monic2(b);
  if (b.size === 0)
    return monic2(a);
  let j = from;
  while (j < n && degIn(a, j) === 0 && degIn(b, j) === 0)
    j++;
  if (j >= n)
    return constP(n, ONE3);
  const content = (p) => {
    let g = new Map;
    for (const c of coeffsIn(p, j).values()) {
      g = gcdP(g, c, n, j + 1);
      if (g.size === 1 && leading(g).e.every((x) => x === 0))
        break;
    }
    return g;
  };
  const ca = content(a);
  const cb = content(b);
  let pa = divExact(a, ca);
  let pb = divExact(b, cb);
  const gc = gcdP(ca, cb, n, j + 1);
  if (degIn(pa, j) < degIn(pb, j))
    [pa, pb] = [pb, pa];
  for (let guard = 0;pb.size > 0; guard++) {
    if (guard > 200)
      return gc;
    const db = degIn(pb, j);
    if (db === 0)
      return gc;
    const lcb = coeffsIn(pb, j).get(db);
    let r = pa;
    while (r.size > 0 && degIn(r, j) >= db) {
      const dr = degIn(r, j);
      const lcr = coeffsIn(r, j).get(dr);
      r = addP(mulP(lcb, r), mulP(mulP(lcr, letterP(n, j, dr - db)), pb), ONE3.negate());
      if (r.size > 4 * LIMIT)
        return gc;
    }
    pa = pb;
    pb = r.size ? divExact(r, content(r)) : r;
  }
  return mulP(gc, monic2(pa));
}
function polyAst2(p, names) {
  const terms = [...p].map(([key, c]) => [expOf(key), c]).sort((s, t) => -lexCmp(s[0], t[0])).map(([e, c]) => {
    let m = null;
    let expo = null;
    e.forEach((d, i) => {
      if (!d)
        return;
      if (names[i].type === "call" && names[i].name === "exp") {
        const piece = d === 1 ? names[i].args[0] : op("*", num(d), names[i].args[0]);
        expo = expo ? op("+", expo, piece) : piece;
        return;
      }
      const f = d === 1 ? names[i] : op("^", names[i], num(d));
      m = m ? op("*", m, f) : f;
    });
    if (expo) {
      const f = call("exp", tidy(expo));
      m = m ? op("*", m, f) : f;
    }
    const neg = c.numerator < 0n;
    const a = neg ? c.negate() : c;
    const body = m === null ? num(a) : a.equals(ONE3) ? m : op("*", num(a), m);
    return { neg, body };
  });
  if (!terms.length)
    return num(0);
  let out = terms[0].neg ? op("neg", terms[0].body) : terms[0].body;
  for (const t of terms.slice(1))
    out = op(t.neg ? "-" : "+", out, t.body);
  return out;
}
function ratSqrt(c) {
  if (c.numerator < 0n)
    return null;
  const root = (x) => {
    if (x < 2n)
      return x;
    let r = BigInt(Math.floor(Math.sqrt(Number(x))));
    while (r * r > x)
      r--;
    while ((r + 1n) * (r + 1n) <= x)
      r++;
    return r * r === x ? r : null;
  };
  const a = root(c.numerator);
  const b = root(c.denominator);
  return a === null || b === null ? null : new Rational2(a, b);
}
function signedTerms(t, sign = 1) {
  if (t.type === "op" && t.op === "+")
    return [...signedTerms(t.args[0], sign), ...signedTerms(t.args[1], sign)];
  if (t.type === "op" && t.op === "-")
    return [...signedTerms(t.args[0], sign), ...signedTerms(t.args[1], -sign)];
  if (t.type === "op" && t.op === "neg")
    return signedTerms(t.args[0], -sign);
  return [{ sign, body: t }];
}

class Context {
  constructor() {
    this.letters = [];
    this.index = new Map;
    this.pending = [];
  }
  letter(tree) {
    const key = format(tree);
    if (!this.index.has(key)) {
      this.index.set(key, this.letters.length);
      this.letters.push(tree);
    }
    return { letter: this.index.get(key) };
  }
}
function build(ast, ctx) {
  const t = ast;
  if (t.type === "num")
    return (n) => ({ n: constP(n, t.value), d: constP(n, ONE3) });
  if (t.type === "var") {
    const { letter } = ctx.letter(t);
    return (n) => ({ n: letterP(n, letter), d: constP(n, ONE3) });
  }
  if (t.type === "call") {
    if (t.name === "sqrt" && t.args.length === 1)
      return root(t.args[0], ctx);
    const args = t.args.map((a) => tidy(a));
    if (args.length === 1) {
      const c0 = constantRational(args[0]);
      if (c0 !== null) {
        const fold = c0.numerator === 0n ? { exp: ONE3, sin: ZERO4, cos: ONE3, tan: ZERO4, atan: ZERO4, sinh: ZERO4, cosh: ONE3, tanh: ZERO4, asin: ZERO4 }[t.name] : c0.equals(ONE3) && (t.name === "log" || t.name === "ln") ? ZERO4 : t.name === "abs" ? c0.numerator < 0n ? c0.negate() : c0 : undefined;
        if (fold !== undefined)
          return (n) => ({ n: constP(n, fold), d: constP(n, ONE3) });
      }
    }
    if (t.name === "exp" && args.length === 1) {
      const factors = [];
      for (const { sign, body } of signedTerms(args[0])) {
        let c = ONE3;
        let m = body;
        const whole = constantRational(body);
        if (whole !== null) {
          c = whole.numerator < 0n ? ONE3.negate() : ONE3;
          m = num(whole.numerator < 0n ? whole.negate() : whole);
        } else if (body.type === "op" && body.op === "*" && body.args[0].type === "num") {
          c = body.args[0].value;
          m = body.args[1];
        }
        if (sign < 0)
          c = c.negate();
        if (m.type === "call" && (m.name === "log" || m.name === "ln") && c.denominator === 1n) {
          factors.push({ recipe: build(op("^", m.args[0], num(c)), ctx) });
          continue;
        }
        let power;
        if (c.denominator === 1n)
          power = Number(c.numerator);
        else {
          power = c.numerator < 0n ? -1 : 1;
          m = op("*", num(c.numerator < 0n ? c.negate() : c), m);
        }
        factors.push({ letter: ctx.letter(call("exp", m)).letter, power });
      }
      return (n) => {
        let pn = constP(n, ONE3);
        let pd = constP(n, ONE3);
        for (const f of factors) {
          if (f.recipe !== undefined) {
            if (f.recipe === null)
              throw new RangeError("not a rational form");
            const r = f.recipe(n);
            pn = mulP(pn, r.n);
            pd = mulP(pd, r.d);
            continue;
          }
          const l = letterP(n, f.letter, Math.abs(f.power));
          if (f.power >= 0)
            pn = mulP(pn, l);
          else
            pd = mulP(pd, l);
        }
        return { n: pn, d: pd };
      };
    }
    const { letter } = ctx.letter(call(t.name, ...args));
    if (t.name === "abs" && args.length === 1) {
      const sq = build(op("^", args[0], num(2)), ctx);
      if (sq)
        ctx.pending.push({ letter, square: sq });
    }
    return (n) => ({ n: letterP(n, letter), d: constP(n, ONE3) });
  }
  if (t.type !== "op")
    return null;
  if (t.op === "^") {
    const c = constantRational(t.args[1]);
    if (c === null) {
      const { letter } = ctx.letter(op("^", tidy(t.args[0]), tidy(t.args[1])));
      return (n) => ({ n: letterP(n, letter), d: constP(n, ONE3) });
    }
    if (c.denominator === 2n) {
      const k = (c.numerator - 1n) / 2n;
      const whole = build(op("^", t.args[0], num(new Rational2(k))), ctx);
      const r = root(t.args[0], ctx);
      if (!whole || !r)
        return null;
      return (n) => {
        const a = whole(n);
        const b = r(n);
        return { n: mulP(a.n, b.n), d: mulP(a.d, b.d) };
      };
    }
    if (c.denominator !== 1n) {
      const { letter } = ctx.letter(op("^", tidy(t.args[0]), num(c)));
      return (n) => ({ n: letterP(n, letter), d: constP(n, ONE3) });
    }
    const base = build(t.args[0], ctx);
    if (!base)
      return null;
    const k = Number(c.numerator < 0n ? -c.numerator : c.numerator);
    if (k > 24)
      return null;
    return (n) => {
      const b = base(n);
      let pn = constP(n, ONE3);
      let pd = constP(n, ONE3);
      for (let i = 0;i < k; i++) {
        pn = mulP(pn, b.n);
        pd = mulP(pd, b.d);
        if (pn.size > 4 * LIMIT || pd.size > 4 * LIMIT)
          throw new RangeError("too large");
      }
      return c.numerator < 0n ? { n: pd, d: pn } : { n: pn, d: pd };
    };
  }
  const parts = t.args.map((a) => build(a, ctx));
  if (parts.some((p) => p === null))
    return null;
  return (n) => {
    const a = parts.map((p) => p(n));
    const big = (r) => {
      if (r.n.size > 4 * LIMIT || r.d.size > 4 * LIMIT)
        throw new RangeError("too large");
      return r;
    };
    switch (t.op) {
      case "+":
      case "-": {
        const s = t.op === "+" ? ONE3 : ONE3.negate();
        if (a[1].d.size === 1 && a[0].d.size === 1 && [...a[0].d.keys()][0] === [...a[1].d.keys()][0]) {
          const scale = [...a[0].d.values()][0].divide([...a[1].d.values()][0]);
          return big({ n: addP(a[0].n, a[1].n, s.multiply(scale)), d: a[0].d });
        }
        return big({ n: addP(mulP(a[0].n, a[1].d), mulP(a[1].n, a[0].d), s), d: mulP(a[0].d, a[1].d) });
      }
      case "neg":
        return { n: scaleP(a[0].n, ONE3.negate()), d: a[0].d };
      case "*":
        return big({ n: mulP(a[0].n, a[1].n), d: mulP(a[0].d, a[1].d) });
      case "/":
        if (a[1].n.size === 0)
          throw new RangeError("division by zero");
        return big({ n: mulP(a[0].n, a[1].d), d: mulP(a[0].d, a[1].n) });
    }
    throw new RangeError("unknown operation");
  };
}
function root(arg, ctx) {
  const inner = tidy(arg);
  const c = constantRational(inner);
  if (c !== null) {
    const r = ratSqrt(c);
    if (r !== null)
      return (n) => ({ n: constP(n, r), d: constP(n, ONE3) });
  }
  const factors = [];
  const flat = (t, sign) => {
    if (t.type === "op" && t.op === "*")
      return flat(t.args[0], sign) && flat(t.args[1], sign);
    if (t.type === "op" && t.op === "/")
      return flat(t.args[0], sign) && flat(t.args[1], -sign);
    const k = constantRational(t);
    if (k !== null)
      return k.numerator > 0n && factors.push({ c: sign > 0 ? k : k.reciprocal() });
    if (t.type === "op" && t.op === "^") {
      const e = constantRational(t.args[1]);
      if (e !== null && e.denominator === 1n && e.numerator % 2n === 0n)
        return factors.push({ base: t.args[0], k: e.numerator / 2n * BigInt(sign) });
    }
    return false;
  };
  if (c === null && flat(inner, 1) && factors.some((f) => f.base)) {
    let cTotal = ONE3;
    let tree = null;
    for (const f of factors) {
      if (f.c) {
        cTotal = cTotal.multiply(f.c);
        continue;
      }
      const positive = f.base.type === "call" && ["sqrt", "exp", "abs", "cosh"].includes(f.base.name);
      const piece = op("^", positive ? f.base : call("abs", f.base), num(new Rational2(f.k)));
      tree = tree ? op("*", tree, piece) : piece;
    }
    const r = ratSqrt(cTotal);
    return build(op("*", r !== null ? num(r) : call("sqrt", num(cTotal)), tree), ctx);
  }
  const tree = call("sqrt", inner);
  const { letter } = ctx.letter(tree);
  const sq = build(inner, ctx);
  if (sq)
    ctx.pending.push({ letter, square: sq });
  return (n) => ({ n: letterP(n, letter), d: constP(n, ONE3) });
}
function reduceSquare(p, i, by, n) {
  for (let guard = 0;guard < 400; guard++) {
    let hit = null;
    for (const key of p.keys()) {
      if (expOf(key)[i] >= 2) {
        hit = key;
        break;
      }
    }
    if (hit === null)
      return p;
    const c = p.get(hit);
    const e = expOf(hit);
    e[i] -= 2;
    p = new Map(p);
    p.delete(hit);
    p = addP(p, mulP(new Map([[keyOf(e), c]]), by));
    if (p.size > 4 * LIMIT)
      throw new RangeError("too large");
  }
  return p;
}
function tidy(ast) {
  const start = simplify(ast);
  if (start.type === "num" || start.type === "var")
    return start;
  const ctx = new Context;
  let recipe;
  try {
    recipe = build(start, ctx);
  } catch {
    return start;
  }
  if (!recipe)
    return start;
  const n = ctx.letters.length;
  let r;
  try {
    r = recipe(n);
    for (const { letter, square } of ctx.pending) {
      const sq = square(n);
      if (sq.d.size !== 1 || !leading(sq.d).e.every((x) => x === 0))
        continue;
      const by = scaleP(sq.n, leading(sq.d).c.reciprocal());
      r = { n: reduceSquare(r.n, letter, by, n), d: reduceSquare(r.d, letter, by, n) };
    }
    ctx.letters.forEach((tree, i) => {
      if (tree.type !== "call" || tree.name !== "sin")
        return;
      const j = ctx.index.get(format(call("cos", tree.args[0])));
      const oneMinus = (k) => addP(constP(n, ONE3), letterP(n, k, 2), ONE3.negate());
      const viaCos = j === undefined ? null : { n: reduceSquare(r.n, i, oneMinus(j), n), d: reduceSquare(r.d, i, oneMinus(j), n) };
      const viaSin = j === undefined ? null : { n: reduceSquare(r.n, j, oneMinus(i), n), d: reduceSquare(r.d, j, oneMinus(i), n) };
      if (!viaCos)
        return;
      const size = (x) => x.n.size + x.d.size;
      r = size(viaSin) < size(viaCos) ? viaSin : viaCos;
    });
    ctx.letters.forEach((tree, i) => {
      if (tree.type !== "call" || tree.name !== "cosh")
        return;
      const j = ctx.index.get(format(call("sinh", tree.args[0])));
      if (j === undefined)
        return;
      const by = addP(constP(n, ONE3), letterP(n, j, 2));
      r = { n: reduceSquare(r.n, i, by, n), d: reduceSquare(r.d, i, by, n) };
    });
    if (r.n.size === 0)
      return num(0);
    if (r.d.size === 0)
      return start;
    if (r.n.size <= LIMIT && r.d.size <= LIMIT && !(r.d.size === 1 && leading(r.d).e.every((x) => x === 0))) {
      const g = gcdP(r.n, r.d, n);
      if (!(g.size === 1 && leading(g).e.every((x) => x === 0))) {
        const qn = divExact(r.n, g);
        const qd = divExact(r.d, g);
        if (qn && qd)
          r = { n: qn, d: qd };
      }
    }
  } catch {
    return start;
  }
  const dl = leading(r.d);
  let scale = dl.c.numerator < 0n ? ONE3.negate() : ONE3;
  const g2 = (a, b) => {
    while (b)
      [a, b] = [b, a % b];
    return a < 0n ? -a : a;
  };
  let lcm = 1n;
  let gcd = 0n;
  for (const c of r.d.values()) {
    lcm = lcm * c.denominator / g2(lcm, c.denominator);
  }
  for (const c of r.d.values())
    gcd = g2(gcd, c.numerator * lcm / c.denominator);
  scale = scale.multiply(new Rational2(lcm, gcd || 1n));
  const dn = scaleP(r.d, scale);
  const nn = scaleP(r.n, scale);
  const top0 = null;
  let nn2 = nn;
  let dn2 = dn;
  if (dn.size === 1) {
    const [dkey, dc] = [...dn][0];
    const de = expOf(dkey);
    const moved = de.map((d, i) => d > 0 && ctx.letters[i].type === "call" && ctx.letters[i].name === "exp" ? d : 0);
    if (moved.some((d) => d > 0)) {
      nn2 = new Map([...nn].map(([key, c]) => [keyOf(expOf(key).map((x, i) => x - moved[i])), c]));
      dn2 = new Map([[keyOf(de.map((d, i) => d - moved[i])), dc]]);
    }
  }
  return finish(nn2, dn2, ctx);
}
function finish(nn, dn, ctx) {
  const top = polyAst2(nn, ctx.letters);
  const constantDen = dn.size === 1 && leading(dn).e.every((x) => x === 0);
  return simplify(constantDen ? polyAst2(scaleP(nn, leading(dn).c.reciprocal()), ctx.letters) : op("/", top, polyAst2(dn, ctx.letters)));
}
function vanishesIdentically(ast) {
  const t = tidy(ast);
  const c = constantRational(t);
  return c !== null && c.numerator === 0n;
}

// ../../shelf/analytic/src/transform.js
var qOf = (x) => x instanceof Rational2 ? x : typeof x === "string" || typeof x === "number" ? toRational(x) : toQ(x);
var Q = (n, d = 1) => new Rational2(BigInt(n), BigInt(d));
var A = (x) => typeof x === "string" || typeof x === "number" ? toAst(String(x)) : x instanceof Rational2 ? num(x) : toAst(x);
var F = (ast) => format(ast);
var add3 = (a, b) => op("+", a, b);
var sub2 = (a, b) => op("-", a, b);
var mul3 = (a, b) => op("*", a, b);
var div = (a, b) => op("/", a, b);
var pw = (a, b) => op("^", a, b);
var neg2 = (a) => op("neg", a);
var isNum2 = (a, k) => a.type === "num" && a.value.equals(Q(k));
var out2 = (iv) => iv.toRationalInterval();
var overlap = (a, b) => a.low.compareTo(b.high) <= 0 && b.low.compareTo(a.high) <= 0;
var isInf = (x) => x === "inf" || x === "-inf" || x === Infinity || x === -Infinity;
function subst(ast, name, replacement) {
  switch (ast.type) {
    case "var":
      return ast.name === name ? replacement : ast;
    case "op":
      return op(ast.op, ...ast.args.map((a) => subst(a, name, replacement)));
    case "call":
      return call(ast.name, ...ast.args.map((a) => subst(a, name, replacement)));
    default:
      return ast;
  }
}
var depends2 = (ast, name) => freeVariables(ast).has(name);
function integral(ast, name, a, b, digits) {
  const c = constantRational(ast);
  if (c !== null && isZero3(c))
    return new RationalInterval2(ZERO4, ZERO4);
  if (isInf(a) || isInf(b)) {
    const r = fn(ast, { variable: name, params: {} }).improperIntegral(a, b, { digits }).exact();
    if (!(r instanceof RationalInterval2))
      refuse("no-transform", `the integral of ${F(ast)} does not converge absolutely, so it has no certified value here`);
    return r;
  }
  const bits = bitsForDigits(digits) + 32;
  return out2(quad1(ast, name, {}, qOf(a), qOf(b), { tol: new Rational2(1n, 10n ** BigInt(digits)), bits }).iv);
}
function flatten2(ast, power = 1, list = []) {
  if (ast.type === "op") {
    if (ast.op === "*")
      return flatten2(ast.args[1], power, flatten2(ast.args[0], power, list));
    if (ast.op === "/")
      return flatten2(ast.args[1], -power, flatten2(ast.args[0], power, list));
    if (ast.op === "neg") {
      list.push({ node: num(-1), power: 1 });
      return flatten2(ast.args[0], power, list);
    }
    if (ast.op === "^") {
      const e = constantRational(ast.args[1]);
      if (e !== null && e.denominator === 1n && ast.args[0].type !== "num")
        return flatten2(ast.args[0], power * Number(e.numerator), list);
    }
  }
  list.push({ node: ast, power });
  return list;
}
var product = (list) => {
  let top = null;
  let bottom = null;
  for (const { node, power } of list) {
    const f = Math.abs(power) === 1 ? node : pw(node, num(Math.abs(power)));
    if (power > 0)
      top = top ? mul3(top, f) : f;
    else
      bottom = bottom ? mul3(bottom, f) : f;
  }
  top = top ?? num(1);
  return bottom ? div(top, bottom) : top;
};
function terms2(ast, sign = 1, list = []) {
  if (ast.type === "op" && ast.op === "+")
    return terms2(ast.args[1], sign, terms2(ast.args[0], sign, list));
  if (ast.type === "op" && ast.op === "-")
    return terms2(ast.args[1], -sign, terms2(ast.args[0], sign, list));
  if (ast.type === "op" && ast.op === "neg")
    return terms2(ast.args[0], -sign, list);
  list.push(sign < 0 ? neg2(ast) : ast);
  return list;
}
var timesX = ({ re, im }, w) => ({ re: simplify(neg2(derivative(im, w))), im: simplify(derivative(re, w)) });
function applyPolynomial(poly, base, w) {
  let cur = base;
  let re = null;
  let im = null;
  for (let k = 0;k < poly.length; k++) {
    if (k > 0)
      cur = timesX(cur, w);
    if (isZero3(poly[k]))
      continue;
    const scale = (t) => poly[k].equals(ONE3) ? t : mul3(num(poly[k]), t);
    re = re ? add3(re, scale(cur.re)) : scale(cur.re);
    im = im ? add3(im, scale(cur.im)) : scale(cur.im);
  }
  return { re: simplify(re ?? num(0)), im: simplify(im ?? num(0)) };
}
function shift3({ re, im }, m, w) {
  if (isZero3(m))
    return { re, im };
  const mag = m.abs();
  const arg = mag.equals(ONE3) ? v(w) : mul3(num(mag), v(w));
  const c = call("cos", arg);
  const s = m.numerator < 0n ? neg2(call("sin", arg)) : call("sin", arg);
  const zero = (t) => {
    const q = constantRational(t);
    return q !== null && isZero3(q);
  };
  return {
    re: simplify(zero(im) ? mul3(re, c) : add3(mul3(re, c), mul3(im, s))),
    im: simplify(zero(im) ? neg2(mul3(re, s)) : sub2(mul3(im, c), mul3(re, s)))
  };
}
var sqrtAst = (q) => {
  const root = (n) => {
    const r = BigInt(Math.round(Math.sqrt(Number(n))));
    for (const c of [r - 1n, r, r + 1n])
      if (c >= 0n && c * c === n)
        return c;
    return null;
  };
  const a = root(q.numerator);
  const b = root(q.denominator);
  return a !== null && b !== null ? num(new Rational2(a, b)) : call("sqrt", num(q));
};
function pairOf(term, x, w, support) {
  const W = v(w);
  let constant = [];
  const rest = [];
  let expArg = null;
  for (const f of flatten2(term)) {
    if (!depends2(f.node, x))
      constant.push(f);
    else if (f.node.type === "call" && f.node.name === "exp") {
      const piece = f.power === 1 ? f.node.args[0] : mul3(num(f.power), f.node.args[0]);
      expArg = expArg ? add3(expArg, piece) : piece;
    } else
      rest.push(f);
  }
  const R = rationalFunction(product(rest), x);
  if (!R)
    return null;
  const g = gcd4(R.num, R.den);
  let top = divmod(R.num, g).quo;
  let bottom = divmod(R.den, g).quo;
  const lead = bottom[bottom.length - 1];
  top = scale(top, lead.reciprocal());
  bottom = scale(bottom, lead.reciprocal());
  const polynomial = deg(bottom) === 0;
  let name = null;
  let base = null;
  let poly = top;
  if (support) {
    const [a, b] = support;
    if (!isInf(a) && !isInf(b) && !expArg && polynomial && deg(top) === 0) {
      const arg = (q) => q.abs().equals(ONE3) ? W : mul3(num(q.abs()), W);
      const sinAt = (q) => isZero3(q) ? num(0) : q.numerator < 0n ? neg2(call("sin", arg(q))) : call("sin", arg(q));
      const cosAt = (q) => isZero3(q) ? num(1) : call("cos", arg(q));
      name = "box";
      const [qa, qb] = [qOf(a), qOf(b)];
      base = qa.negate().equals(qb) ? { re: div(mul3(num(2), sinAt(qb)), W), im: num(0) } : { re: simplify(div(sub2(sinAt(qb), sinAt(qa)), W)), im: simplify(div(sub2(cosAt(qb), cosAt(qa)), W)) };
    } else if (!isInf(a) && isZero3(qOf(a)) && isInf(b) && expArg && polynomial) {
      const e = rationalFunction(expArg, x);
      if (!e || deg(e.den) !== 0 || deg(e.num) !== 1)
        return null;
      const rate = e.num[1].divide(e.den[0]).negate();
      if (rate.numerator <= 0n)
        return null;
      const c0 = e.num[0].divide(e.den[0]);
      if (!isZero3(c0))
        constant.push({ node: call("exp", num(c0)), power: 1 });
      name = "one-sided exponential";
      let re = null;
      let im = null;
      let fact = ONE3;
      for (let k = 0;k < top.length; k++) {
        if (k > 0)
          fact = fact.multiply(Q(k));
        if (isZero3(top[k]))
          continue;
        const m = k + 1;
        let pr = [ZERO4];
        let pi = [ZERO4];
        let power = [ONE3];
        let ipower = [ZERO4];
        for (let j = 0;j < m; j++) {
          const nr = add(scale(power, rate), mul(ipower, [ZERO4, ONE3]));
          const ni = sub(scale(ipower, rate), mul(power, [ZERO4, ONE3]));
          power = nr;
          ipower = ni;
        }
        pr = power;
        pi = ipower;
        const den = pw(add3(num(rate.multiply(rate)), pw(W, num(2))), num(m));
        const coeff = top[k].multiply(fact);
        const piece = (p) => div(polyAst3(scale(p, coeff), w), m === 1 ? den.args[0] : den);
        re = re ? add3(re, piece(pr)) : piece(pr);
        im = im ? add3(im, piece(pi)) : piece(pi);
      }
      base = { re: simplify(re), im: simplify(im) };
      poly = [ONE3];
    } else
      return null;
  } else if (expArg) {
    if (!polynomial)
      return null;
    const e = rationalFunction(expArg, x);
    if (e && deg(e.den) === 0 && deg(e.num) === 2) {
      const d = e.den[0];
      const a = e.num[2].divide(d).negate();
      const b = e.num[1].divide(d);
      const c0 = e.num[0].divide(d);
      if (a.numerator <= 0n)
        return null;
      name = "Gaussian";
      const four = a.multiply(Q(4));
      const shiftConst = c0.add(b.multiply(b).divide(four));
      const exponent = isZero3(shiftConst) ? neg2(div(pw(W, num(2)), num(four))) : sub2(num(shiftConst), div(pw(W, num(2)), num(four)));
      const amp = mul3(a.equals(ONE3) ? call("sqrt", { type: "const", name: "pi" }) : call("sqrt", div({ type: "const", name: "pi" }, num(a))), call("exp", simplify(exponent)));
      base = shift3({ re: amp, im: num(0) }, b.divide(a.multiply(TWO)), w);
    } else {
      const fs = flatten2(expArg);
      let c = ONE3;
      let inner = null;
      for (const f of fs) {
        const q = constantRational(f.node);
        if (q !== null)
          c = f.power > 0 ? c.multiply(q.pow(f.power)) : c.divide(q.pow(-f.power));
        else if (f.node.type === "call" && f.node.name === "abs" && f.power === 1 && !inner)
          inner = f.node.args[0];
        else
          return null;
      }
      const lin = inner && rationalFunction(inner, x);
      if (!lin || deg(lin.den) !== 0 || deg(lin.num) !== 1)
        return null;
      const p1 = lin.num[1].divide(lin.den[0]);
      const p0 = lin.num[0].divide(lin.den[0]);
      const a = c.multiply(p1.abs()).negate();
      if (a.numerator <= 0n)
        return null;
      name = "two-sided exponential";
      base = shift3({ re: div(num(a.multiply(TWO)), add3(num(a.multiply(a)), pw(W, num(2)))), im: num(0) }, p0.divide(p1).negate(), w);
    }
  } else {
    if (deg(top) !== 0 || deg(bottom) !== 2)
      return null;
    const p = bottom[1];
    const q = bottom[0];
    const s2 = q.subtract(p.multiply(p).divide(Q(4)));
    if (s2.numerator <= 0n)
      return null;
    name = "Lorentzian";
    const s = sqrtAst(s2);
    const decay = call("exp", simplify(neg2(mul3(s, call("abs", W)))));
    base = shift3({ re: mul3(div({ type: "const", name: "pi" }, s), decay), im: num(0) }, p.divide(TWO).negate(), w);
  }
  let res = applyPolynomial(poly, base, w);
  const numeric = constant.reduce((c, f) => {
    const q = constantRational(f.node);
    return c === null || q === null ? null : f.power > 0 ? c.multiply(q.pow(f.power)) : c.divide(q.pow(-f.power));
  }, ONE3);
  const k = numeric !== null ? num(numeric) : product(constant);
  if (!isNum2(k, 1))
    res = { re: simplify(mul3(k, res.re)), im: simplify(mul3(k, res.im)) };
  return { name, ...res };
}
function polyAst3(p, name) {
  let outAst = null;
  for (let k = p.length - 1;k >= 0; k--) {
    if (isZero3(p[k]))
      continue;
    const mag = p[k].abs();
    const x = k === 0 ? null : k === 1 ? v(name) : pw(v(name), num(k));
    const t = x === null ? num(mag) : mag.equals(ONE3) ? x : mul3(num(mag), x);
    if (outAst === null)
      outAst = p[k].numerator < 0n ? neg2(t) : t;
    else
      outAst = p[k].numerator < 0n ? sub2(outAst, t) : add3(outAst, t);
  }
  return outAst ?? num(0);
}
var CONVENTIONS = {
  angular: { k: null, prefactor: null, back: "1/(2*pi)", kernel: "e^(-i*w*x)" },
  unitary: { k: null, prefactor: "1/sqrt(2*pi)", back: "1/sqrt(2*pi)", kernel: "e^(-i*w*x)/sqrt(2*pi)" },
  frequency: { k: "2*pi", prefactor: null, back: "1", kernel: "e^(-2*pi*i*w*x)" }
};
var conventionOf = (name = "angular") => CONVENTIONS[name] ?? refuse("bad-convention", "convention is angular, unitary or frequency");
var complex = (re, im) => ({ re, im, toString: () => `${re.low.toNumber()} + ${im.low.toNumber()}i` });

class FourierTransform {
  constructor(f, opts = {}) {
    this.variable = opts.variable ?? "x";
    this.frequency = opts.frequency ?? "w";
    this.convention = opts.convention ?? "angular";
    this.digits = opts.digits ?? 15;
    this.support = opts.support ? [opts.support[0], opts.support[1]] : ["-inf", "inf"];
    this.f = A(f);
    this.text = F(this.f);
    const conv = conventionOf(this.convention);
    this._k = conv.k ? A(conv.k) : null;
    this._pre = conv.prefactor ? A(conv.prefactor) : null;
    this.kernel = conv.kernel.replaceAll("w", this.frequency).replaceAll("x", this.variable);
    this.formula = null;
    this.pairs = [];
    this._formula(opts);
  }
  _formula(opts) {
    if (opts.formula === false)
      return;
    const w = this.frequency;
    const whole = isInf(this.support[0]) && isInf(this.support[1]);
    let re = null;
    let im = null;
    const names = [];
    for (const term of terms2(this.f)) {
      let p;
      try {
        p = pairOf(term, this.variable, w, whole ? null : this.support);
      } catch (e) {
        if (opts.debug)
          throw e;
        p = null;
      }
      if (!p)
        return;
      names.push(p.name);
      re = re ? add3(re, p.re) : p.re;
      im = im ? add3(im, p.im) : p.im;
    }
    re = simplify(re);
    im = simplify(im);
    if (this._k) {
      const arg = mul3(this._k, v(w));
      re = simplify(subst(re, w, arg));
      im = simplify(subst(im, w, arg));
    }
    const isZeroTree = (t) => {
      const q = constantRational(t);
      return q !== null && isZero3(q);
    };
    if (this._pre) {
      re = isZeroTree(re) ? re : simplify(mul3(this._pre, re));
      im = isZeroTree(im) ? im : simplify(mul3(this._pre, im));
    }
    const neat = (t) => {
      if (!rationalFunction(t, w))
        return t;
      try {
        const u = tidy(t);
        return F(u).length <= F(t).length ? u : t;
      } catch {
        return t;
      }
    };
    re = neat(re);
    im = neat(im);
    const candidate = { re, im };
    for (const probe of [Q(3, 7), Q(-5, 4)]) {
      const exact = this.at(probe, { digits: 8 });
      const got = this._evaluate(candidate, probe, 12);
      if (!overlap(exact.re, got.re) || !overlap(exact.im, got.im))
        return;
    }
    this._trees = candidate;
    this.formula = { re: F(re), im: F(im), text: isZeroTree(im) ? F(re) : isZeroTree(re) ? `i*(${F(im)})` : `${F(re)} + i*(${F(im)})`, trust: "checked" };
    this.pairs = names;
  }
  _evaluate(trees, w, digits) {
    const bits = bitsForDigits(digits) + 32;
    const env = { [this.frequency]: Iv.point(qOf(w)) };
    return complex(out2(encloseAst(trees.re, env, bits)), out2(encloseAst(trees.im, env, bits)));
  }
  at(w, opts = {}) {
    const digits = opts.digits ?? this.digits;
    const W = qOf(w);
    const X = v(this.variable);
    let phase = isZero3(W) ? null : mul3(num(W), X);
    if (phase && this._k)
      phase = mul3(this._k, phase);
    const [a, b] = this.support;
    let re = integral(phase ? mul3(this.f, call("cos", phase)) : this.f, this.variable, a, b, digits);
    let im = phase ? integral(neg2(mul3(this.f, call("sin", phase))), this.variable, a, b, digits) : new RationalInterval2(ZERO4, ZERO4);
    if (this._pre) {
      const c = encloseAst(this._pre, {}, bitsForDigits(digits) + 32);
      re = out2(Iv.from(re).mul(c));
      im = out2(Iv.from(im).mul(c));
    }
    return complex(re, im);
  }
  formulaAt(w, opts = {}) {
    if (!this._trees)
      refuse("no-formula", `${this.text} is not one of the standard pairs; at(ω) still gives certified values`);
    return this._evaluate(this._trees, w, opts.digits ?? this.digits);
  }
  check(w, opts = {}) {
    const integralValue = this.at(w, opts);
    const formulaValue = this.formulaAt(w, opts);
    return { integral: integralValue, formula: formulaValue, agrees: overlap(integralValue.re, formulaValue.re) && overlap(integralValue.im, formulaValue.im) };
  }
  inversion(x, opts = {}) {
    if (!this._trees)
      refuse("no-formula", "inversion is checked from the formula, and there is none for this function");
    const inv = new InverseFourier(this._trees, { variable: this.frequency, to: this.variable, convention: this.convention, digits: opts.digits ?? this.digits }).at(x);
    const X = qOf(x);
    const [a, b] = this.support;
    const inside = (isInf(a) || qOf(a).compareTo(X) < 0) && (isInf(b) || X.compareTo(qOf(b)) < 0);
    const value = inside ? out2(encloseAst(this.f, { [this.variable]: Iv.point(X) }, bitsForDigits(opts.digits ?? this.digits) + 32)) : new RationalInterval2(ZERO4, ZERO4);
    return { inverse: inv, value, agrees: overlap(inv.re, value) && inv.im.low.compareTo(ZERO4) <= 0 && inv.im.high.compareTo(ZERO4) >= 0 };
  }
  parseval(opts = {}) {
    if (!this._trees)
      refuse("no-formula", "the frequency side is integrated from the formula, and there is none for this function");
    const digits = opts.digits ?? this.digits;
    const [a, b] = this.support;
    const time = integral(pw(this.f, num(2)), this.variable, a, b, digits);
    const power = simplify(add3(pw(this._trees.re, num(2)), pw(this._trees.im, num(2))));
    const raw = integral(power, this.frequency, "-inf", "inf", digits);
    const back = this.convention === "angular" ? A("1/(2*pi)") : null;
    const frequency = back ? out2(Iv.from(raw).mul(encloseAst(back, {}, bitsForDigits(digits) + 32))) : raw;
    return { time, frequency, agrees: overlap(time, frequency) };
  }
}
function fourierTransform(f, opts = {}) {
  return new FourierTransform(f, opts);
}

class InverseFourier {
  constructor(Fw, opts = {}) {
    this.variable = opts.variable ?? "w";
    this.to = opts.to ?? "x";
    this.convention = opts.convention ?? "angular";
    this.digits = opts.digits ?? 15;
    const parts = Fw && typeof Fw === "object" && "re" in Fw ? Fw : { re: Fw, im: 0 };
    this.re = A(parts.re);
    this.im = A(parts.im ?? 0);
    const conv = conventionOf(this.convention);
    this._k = conv.k ? A(conv.k) : null;
    this._back = A(conv.back);
  }
  at(x, opts = {}) {
    const digits = opts.digits ?? this.digits;
    const X = qOf(x);
    const W = v(this.variable);
    let phase = isZero3(X) ? null : mul3(num(X), W);
    if (phase && this._k)
      phase = mul3(this._k, phase);
    const zeroIm = (() => {
      const q = constantRational(this.im);
      return q !== null && isZero3(q);
    })();
    let reAst = this.re;
    let imAst = this.im;
    if (phase) {
      const c = call("cos", phase);
      const s = call("sin", phase);
      reAst = zeroIm ? mul3(this.re, c) : sub2(mul3(this.re, c), mul3(this.im, s));
      imAst = zeroIm ? mul3(this.re, s) : add3(mul3(this.re, s), mul3(this.im, c));
    }
    const back = encloseAst(this._back, {}, bitsForDigits(digits) + 32);
    const side = (ast) => out2(Iv.from(integral(ast, this.variable, "-inf", "inf", digits)).mul(back));
    return complex(side(reAst), side(imAst));
  }
}
function inverseFourier(Fw, opts = {}) {
  return new InverseFourier(Fw, opts);
}
function convolution(f, g, opts = {}) {
  const x = opts.variable ?? "x";
  const digits = opts.digits ?? 15;
  const fa = A(f);
  const ga = A(g);
  const t = "t_";
  const at = (X) => {
    const integrand = mul3(subst(fa, x, v(t)), subst(ga, x, sub2(num(qOf(X)), v(t))));
    return integral(integrand, t, "-inf", "inf", digits);
  };
  return {
    at,
    theorem(X) {
      const Ff = new FourierTransform(fa, { variable: x, digits });
      const Fg = new FourierTransform(ga, { variable: x, digits });
      if (!Ff._trees || !Fg._trees)
        refuse("no-formula", "the convolution theorem is checked from the two transforms as formulas, and one of these functions is not a standard pair");
      const product = {
        re: simplify(sub2(mul3(Ff._trees.re, Fg._trees.re), mul3(Ff._trees.im, Fg._trees.im))),
        im: simplify(add3(mul3(Ff._trees.re, Fg._trees.im), mul3(Ff._trees.im, Fg._trees.re)))
      };
      const viaTransforms = new InverseFourier(product, { digits }).at(X).re;
      const direct = at(X);
      return { convolution: direct, viaTransforms, transform: { re: F(product.re), im: F(product.im) }, agrees: overlap(direct, viaTransforms) };
    }
  };
}
function heatLine(spec) {
  const k = qOf(spec.k ?? 1);
  if (k.numerator <= 0n)
    refuse("bad-problem", "k must be positive");
  const x = spec.x ?? "x";
  const digits = spec.digits ?? 12;
  const f = A(spec.initial);
  const support = spec.support ?? ["-inf", "inf"];
  const y = "y_";
  const at = (X, T) => {
    const xq = qOf(X);
    const tq = qOf(T);
    if (tq.numerator < 0n)
      refuse("bad-point", "the heat equation runs forward in time: t must not be negative");
    if (isZero3(tq))
      return out2(encloseAst(f, { [x]: Iv.point(xq) }, bitsForDigits(digits) + 32));
    const four = k.multiply(tq).multiply(Q(4));
    const kernel = div(call("exp", neg2(div(pw(sub2(num(xq), v(y)), num(2)), num(four)))), call("sqrt", mul3(num(four), { type: "const", name: "pi" })));
    return integral(mul3(subst(f, x, v(y)), kernel), y, support[0], support[1], digits);
  };
  let transform = null;
  const viaTransform = (X, T) => {
    transform ??= new FourierTransform(f, { variable: x, digits, support });
    if (!transform._trees)
      refuse("no-formula", "this route needs the transform of the initial temperature as a formula");
    const damp = call("exp", neg2(mul3(num(k.multiply(qOf(T))), pw(v("w"), num(2)))));
    return new InverseFourier({ re: mul3(transform._trees.re, damp), im: mul3(transform._trees.im, damp) }, { digits }).at(X).re;
  };
  return {
    equation: `u_t = ${k.equals(ONE3) ? "" : `${k}*`}u_xx on the whole line, u(${x}, 0) = ${F(f)}`,
    at,
    viaTransform,
    check(X, T) {
      const direct = at(X, T);
      const other = viaTransform(X, T);
      return { kernel: direct, viaTransform: other, agrees: overlap(direct, other) };
    },
    heat: () => integral(f, x, support[0], support[1], digits)
  };
}
var CYCLO = new Map;
function cyclotomic(n) {
  if (!Number.isInteger(n) || n < 1)
    refuse("bad-order", "n must be a positive whole number");
  if (CYCLO.has(n))
    return CYCLO.get(n);
  let p = new Array(n + 1).fill(ZERO4);
  p[0] = Q(-1);
  p[n] = ONE3;
  for (let d = 1;d < n; d++)
    if (n % d === 0)
      p = divmod(p, cyclotomic(d)).quo;
  CYCLO.set(n, p);
  return p;
}

class Cyclotomic {
  constructor(n, coefficients) {
    this.n = n;
    const phi = cyclotomic(n);
    let c = coefficients.map(qOf);
    if (c.length >= phi.length) {
      if (c.length > n) {
        const folded = new Array(n).fill(ZERO4);
        c.forEach((q, i) => folded[i % n] = folded[i % n].add(q));
        c = folded;
      }
      if ((n & n - 1) === 0 && n > 1) {
        const h = n / 2;
        c = Array.from({ length: h }, (_, i) => (c[i] ?? ZERO4).subtract(c[i + h] ?? ZERO4));
      } else
        c = divmod(trim(c), phi).rem;
    }
    c = c.slice();
    while (c.length < phi.length - 1)
      c.push(ZERO4);
    this.coefficients = c.slice(0, phi.length - 1);
  }
  static root(n, k = 1) {
    const c = new Array(n).fill(ZERO4);
    c[(k % n + n) % n] = ONE3;
    return new Cyclotomic(n, c);
  }
  static of(n, q) {
    return q instanceof Cyclotomic ? q.n === n ? q : refuse("bad-order", `this number lives with the ${q.n}-th roots of unity, not the ${n}-th`) : new Cyclotomic(n, [qOf(q)]);
  }
  _wide() {
    const c = this.coefficients.slice();
    while (c.length < this.n)
      c.push(ZERO4);
    return c;
  }
  add(o) {
    const b = Cyclotomic.of(this.n, o);
    return new Cyclotomic(this.n, this.coefficients.map((c, i) => c.add(b.coefficients[i])));
  }
  subtract(o) {
    const b = Cyclotomic.of(this.n, o);
    return new Cyclotomic(this.n, this.coefficients.map((c, i) => c.subtract(b.coefficients[i])));
  }
  scale(q) {
    const r = qOf(q);
    return new Cyclotomic(this.n, this.coefficients.map((c) => c.multiply(r)));
  }
  rotate(k) {
    const n = this.n;
    const s = (k % n + n) % n;
    const c = new Array(n).fill(ZERO4);
    this.coefficients.forEach((q, i) => c[(i + s) % n] = c[(i + s) % n].add(q));
    return new Cyclotomic(n, c);
  }
  multiply(o) {
    if (!(o instanceof Cyclotomic))
      return this.scale(o);
    Cyclotomic.of(this.n, o);
    return new Cyclotomic(this.n, mul(trim(this.coefficients.slice()), trim(o.coefficients.slice())));
  }
  conjugate() {
    const n = this.n;
    const c = new Array(n).fill(ZERO4);
    this.coefficients.forEach((q, i) => c[(n - i) % n] = c[(n - i) % n].add(q));
    return new Cyclotomic(n, c);
  }
  norm2() {
    return this.multiply(this.conjugate());
  }
  equals(o) {
    const b = Cyclotomic.of(this.n, o);
    return this.coefficients.every((c, i) => c.equals(b.coefficients[i]));
  }
  isRational() {
    return this.coefficients.slice(1).every(isZero3);
  }
  rational() {
    return this.isRational() ? this.coefficients[0] ?? ZERO4 : null;
  }
  enclose(digits = 20) {
    const bits = bitsForDigits(digits) + 32;
    let re = Iv.point(ZERO4);
    let im = Iv.point(ZERO4);
    this.coefficients.forEach((q, j) => {
      if (isZero3(q))
        return;
      const angle = { a_: Iv.point(new Rational2(BigInt(2 * j), BigInt(this.n))) };
      re = re.add(encloseAst(toAst("cos(a_*pi)"), angle, bits).scale(q));
      im = im.add(encloseAst(toAst("sin(a_*pi)"), angle, bits).scale(q));
    });
    return complex(out2(re), out2(im));
  }
  toNumber() {
    let re = 0;
    let im = 0;
    this.coefficients.forEach((q, j) => {
      re += q.toNumber() * Math.cos(2 * Math.PI * j / this.n);
      im += q.toNumber() * Math.sin(2 * Math.PI * j / this.n);
    });
    return { re, im };
  }
  toString() {
    const parts = [];
    this.coefficients.forEach((q, j) => {
      if (isZero3(q))
        return;
      const mag = q.abs();
      const z = j === 0 ? "" : j === 1 ? "ζ" : `ζ^${j}`;
      const body = j === 0 ? mag.toString() : mag.equals(ONE3) ? z : `${mag.denominator === 1n ? mag : `(${mag})`}${z}`;
      parts.push(parts.length ? `${q.numerator < 0n ? "-" : "+"} ${body}` : `${q.numerator < 0n ? "-" : ""}${body}`);
    });
    return parts.length ? parts.join(" ") : "0";
  }
}
var rootOfUnity = (n, k = 1) => Cyclotomic.root(n, k);
var listOf = (values) => {
  const n = values.length;
  if (n < 1)
    refuse("bad-input", "give at least one value");
  return values.map((x) => Cyclotomic.of(n, x));
};
var spectrumOf = (values, extra) => ({
  n: values.length,
  values,
  text: values.map(String),
  enclose: (digits = 20) => values.map((z) => z.enclose(digits)),
  power: () => values.map((z) => z.norm2().rational() ?? z.norm2()),
  ...extra
});
function dft(input, opts = {}) {
  const xs = listOf(input);
  const n = xs.length;
  const sign = opts.inverse ? 1 : -1;
  const wide = xs.map((z) => z._wide());
  const values = [];
  for (let k = 0;k < n; k++) {
    const acc = new Array(n).fill(ZERO4);
    for (let j = 0;j < n; j++) {
      const s = (sign * j * k % n + n) % n;
      const row = wide[j];
      for (let i = 0;i < n; i++)
        if (!isZero3(row[i]))
          acc[(i + s) % n] = acc[(i + s) % n].add(row[i]);
    }
    let z = new Cyclotomic(n, acc);
    if (opts.inverse)
      z = z.scale(new Rational2(1n, BigInt(n)));
    values.push(z);
  }
  return spectrumOf(values, { multiplications: n * n, inverse: !!opts.inverse });
}
function fft(input, opts = {}) {
  const xs = listOf(input);
  const n = xs.length;
  if (n & n - 1)
    refuse("bad-length", "this fast algorithm halves the list at every level, so the length must be a power of two");
  const sign = opts.inverse ? 1 : -1;
  let multiplications = 0;
  const levels = [];
  const rec = (list, step, depth) => {
    const m = list.length;
    if (m === 1)
      return list;
    const even = rec(list.filter((_, i) => i % 2 === 0), step * 2, depth + 1);
    const odd = rec(list.filter((_, i) => i % 2 === 1), step * 2, depth + 1);
    const res = new Array(m);
    for (let k = 0;k < m / 2; k++) {
      const t = odd[k].rotate(sign * step * k);
      multiplications++;
      res[k] = even[k].add(t);
      res[k + m / 2] = even[k].subtract(t);
    }
    levels[depth] = (levels[depth] ?? 0) + m / 2;
    return res;
  };
  let values = rec(xs, 1, 0);
  if (opts.inverse)
    values = values.map((z) => z.scale(new Rational2(1n, BigInt(n))));
  const check = opts.check ?? n <= 256;
  const agrees = check ? dft(input, opts).values.every((z, i) => z.equals(values[i])) : null;
  return spectrumOf(values, { multiplications, definition: n * n, levels: levels.length, perLevel: levels, agrees, inverse: !!opts.inverse });
}
function alias(frequency, rate) {
  const f = qOf(frequency);
  const r = qOf(rate);
  if (r.numerator <= 0n)
    refuse("bad-rate", "the sampling rate must be positive");
  const half = r.divide(TWO);
  const ratio = f.divide(r);
  let m = (TWO.multiply(ratio).numerator * 1n + TWO.multiply(ratio).denominator) / (TWO.multiply(ratio).denominator * 2n);
  let rem = f.subtract(r.multiply(new Rational2(m)));
  while (rem.compareTo(half) > 0)
    rem = rem.subtract(r);
  while (rem.compareTo(half.negate()) <= 0)
    rem = rem.add(r);
  return { frequency: f, rate: r, nyquist: half, alias: rem.abs(), sign: rem.numerator < 0n ? -1 : 1, aliased: f.abs().compareTo(half) > 0 };
}
function sinusoidSamples(spec) {
  const f = qOf(spec.frequency);
  const r = qOf(spec.rate);
  const n = spec.count;
  const turns = f.multiply(Q(n)).divide(r);
  if (turns.denominator !== 1n)
    refuse("bad-sampling", "frequency*count/rate must be a whole number, so the samples cover whole periods exactly");
  const m = Number(turns.numerator);
  const kind = spec.kind ?? "cos";
  if (kind === "sin" && n % 4)
    refuse("bad-sampling", "an exact sine needs i among the roots of unity: use a count divisible by 4");
  const half = new Rational2(1n, 2n);
  const samples = [];
  for (let k = 0;k < n; k++) {
    const up = Cyclotomic.root(n, m * k);
    const down = Cyclotomic.root(n, -m * k);
    samples.push(kind === "cos" ? up.add(down).scale(half) : up.subtract(down).scale(half).rotate(-n / 4));
  }
  return samples;
}
function sample(f, spec) {
  const name = spec.variable ?? "t";
  const r = qOf(spec.rate);
  const from = qOf(spec.from ?? 0);
  const ast = A(f);
  const bits = bitsForDigits(spec.digits ?? 15) + 32;
  const times = [];
  const values = [];
  for (let k = 0;k < spec.count; k++) {
    const t = from.add(Q(k).divide(r));
    times.push(t);
    values.push(out2(encloseAst(ast, { [name]: Iv.point(t) }, bits)));
  }
  return { times, values };
}
// ../../shelf/analytic/src/bvp.js
var q8 = (x) => typeof x === "string" ? toRational(x) : typeof x === "number" && !Number.isInteger(x) ? toRational(x) : toQ(x);
function condition(c, side, names) {
  const keys = Object.keys(c ?? {});
  if (keys.length !== 1 || keys[0] !== "y" && keys[0] !== "dy" && !names.includes(keys[0]))
    refuse("bad-bvp", `the ${side} condition is { y: value } or { dy: value }`);
  const index = keys[0] === "y" || keys[0] === names[0] ? 0 : 1;
  return { index, value: q8(c[keys[0]]) };
}

class BVPSolution {
  constructor(tube, unknown, start, info) {
    this.tube = tube;
    this.unknown = unknown;
    this.start = start;
    this.linear = info.linear;
    this.unique = info.linear;
    this.interval = info.interval;
    Object.freeze(this);
  }
  at(x) {
    return this.tube.at(x)[0];
  }
  slopeAt(x) {
    return this.tube.at(x)[1];
  }
}
function bvp(spec) {
  const time = spec.time ?? "x";
  const names = spec.vars ?? ["y", "dy"];
  if (names.length !== 2)
    refuse("bad-bvp", 'vars names y and its derivative, such as ["y", "dy"]');
  const ast = toAst(spec.f);
  const params = spec.params ?? {};
  for (const name of freeVariables(ast)) {
    if (name !== time && !names.includes(name) && !(name in params))
      refuse("unbound", `${name} has no value: pass it in params`);
  }
  const a = q8(spec.interval[0]);
  const b = q8(spec.interval[1]);
  if (!lt(a, b))
    refuse("bad-interval", "bvp needs an interval [a, b] with a < b");
  const left = condition(spec.left, "left", names);
  const right = condition(spec.right, "right", names);
  const free = 1 - left.index;
  const digits = spec.digits ?? 8;
  const linear = names.every((n1) => names.every((n2) => format(simplify(derivative(simplify(derivative(ast, n1)), n2))) === "0"));
  const F = compileFloat(ast);
  const fenv = floatEnv(params);
  const steps = spec.previewSteps ?? 400;
  const shoot = (s, keep) => {
    const af = a.toNumber();
    const h = (b.toNumber() - af) / steps;
    let y = left.index === 0 ? [left.value.toNumber(), s] : [s, left.value.toNumber()];
    const rhs = (t, u) => [u[1], F({ ...fenv, [time]: t, [names[0]]: u[0], [names[1]]: u[1] })];
    const ax = (u, k, c) => [u[0] + c * k[0], u[1] + c * k[1]];
    const out = keep ? { t: new Float64Array(steps + 1), y: new Float64Array(steps + 1), dy: new Float64Array(steps + 1) } : null;
    for (let k = 0;; k++) {
      const t = af + k * h;
      if (out) {
        out.t[k] = t;
        out.y[k] = y[0];
        out.dy[k] = y[1];
      }
      if (k === steps)
        break;
      const k1 = rhs(t, y);
      const k2 = rhs(t + h / 2, ax(y, k1, h / 2));
      const k3 = rhs(t + h / 2, ax(y, k2, h / 2));
      const k4 = rhs(t + h, ax(y, k3, h));
      y = [y[0] + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), y[1] + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
    }
    return keep ? out : y[right.index] - right.value.toNumber();
  };
  const floatStart = () => {
    let s0 = spec.guess ?? 0;
    let g0 = shoot(s0);
    let s1 = s0 + 1;
    let g1 = shoot(s1);
    for (let it = 0;it < 60 && Number.isFinite(g1); it++) {
      if (Math.abs(g1) < 0.0000000000001 * Math.max(1, Math.abs(right.value.toNumber())) || g1 === g0)
        break;
      const s2 = s1 - g1 * (s1 - s0) / (g1 - g0);
      [s0, g0, s1] = [s1, g1, s2];
      g1 = shoot(s1);
    }
    return Number.isFinite(g1) ? s1 : NaN;
  };
  const exactSolve = (start) => {
    const y0 = left.index === 0 ? [left.value, start] : [start, left.value];
    return solve2({ f: [names[1], ast], y0, vars: names, time, t0: a, until: b, params, order: spec.order }).exact();
  };
  const miss = (sol) => Iv.from(sol.final[right.index]).sub(Iv.point(right.value));
  return new Refinement(() => {
    const s = floatStart();
    if (!Number.isFinite(s))
      return { value: null, trust: "unsure" };
    return { value: { ...shoot(s, true), start: s }, trust: "good" };
  }, function* () {
    const s = floatStart();
    if (!Number.isFinite(s))
      refuse("no-solution-found", "the Float64 shooting did not converge; pass a guess for the unknown left-end value");
    const centre = toRational(s.toPrecision(15));
    const scale = Math.max(1, Math.abs(s));
    let attempt = 0;
    let last = "";
    for (let e = digits;e >= 1; e -= 2) {
      attempt += 1;
      const delta = toRational((scale * 10 ** -e).toPrecision(3));
      const lo = centre.subtract(delta);
      const hi = centre.add(delta);
      yield { done: attempt, of: attempt + 1, step: `bracket ±${delta.toNumber().toExponential(0)}` };
      let below;
      let above;
      try {
        below = exactSolve(lo);
        above = exactSolve(hi);
      } catch (err) {
        if (!(err instanceof AnalyticError))
          throw err;
        last = err.message;
        continue;
      }
      if (!below.complete || !above.complete) {
        last = "a validated solve stopped before the right end";
        continue;
      }
      const gl = miss(below);
      const gh = miss(above);
      const opposite = lt(gl.hi, ZERO4) && gt(gh.lo, ZERO4) || gt(gl.lo, ZERO4) && lt(gh.hi, ZERO4);
      if (!opposite) {
        last = "the end values at the two ends of the bracket do not straddle the condition";
        continue;
      }
      yield { done: attempt, of: attempt + 1, step: "tube" };
      let tube;
      try {
        tube = exactSolve(new Iv(lo, hi));
      } catch (err) {
        if (!(err instanceof AnalyticError))
          throw err;
        last = err.message;
        continue;
      }
      if (!tube.complete) {
        last = "the validated solve from the whole bracket stopped early";
        continue;
      }
      return {
        value: new BVPSolution(tube, free === 1 ? "dy" : "y", new Iv(lo, hi).toRationalInterval(), { linear, interval: [a, b] }),
        via: `shooting: validated solves from both ends of a bracket of width ${delta.multiply(new Rational2(2n)).toNumber().toExponential(0)} straddle the right-hand condition${linear ? "; the problem is linear, so this is the only solution" : ""}`
      };
    }
    return refuse("no-enclosure", `no bracket could be proven (${last})`);
  });
}
// ../../shelf/analytic/src/periodic.js
var depends3 = (ast, name) => freeVariables(ast).has(name);
var subst2 = (ast, name, by) => {
  if (ast.type === "var")
    return ast.name === name ? by : ast;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => subst2(a, name, by)) };
  return ast;
};
var gcd5 = (a, b) => b === 0n ? a < 0n ? -a : a : gcd5(b, a % b);
function piMultiple(ast) {
  switch (ast.type) {
    case "num":
      return ast.value.numerator === 0n ? ZERO4 : null;
    case "const":
      return ast.name === "pi" ? ONE3 : null;
    case "op": {
      const [a, b] = ast.args;
      if (ast.op === "neg")
        return piMultiple(a)?.negate() ?? null;
      if (ast.op === "+" || ast.op === "-") {
        const [x, y] = [piMultiple(a), piMultiple(b)];
        return x && y ? ast.op === "+" ? x.add(y) : x.subtract(y) : null;
      }
      if (ast.op === "*") {
        const [ca, cb] = [constantRational(a), constantRational(b)];
        if (ca !== null)
          return piMultiple(b)?.multiply(ca) ?? null;
        if (cb !== null)
          return piMultiple(a)?.multiply(cb) ?? null;
        return null;
      }
      if (ast.op === "/") {
        const cb = constantRational(b);
        if (cb !== null && cb.numerator !== 0n)
          return piMultiple(a)?.divide(cb) ?? null;
      }
      return null;
    }
  }
  return null;
}
function piLinear(u, n) {
  const d = simplify(derivative(u, n));
  if (depends3(d, n))
    return null;
  const s = piMultiple(d);
  return s === null ? null : { s };
}
function linear(u, n) {
  const a = constantRational(simplify(derivative(u, n)));
  return a === null ? null : { a, b: simplify(subst2(u, n, num(ZERO4))) };
}
function periodOf(ast, n) {
  let p = 1n;
  let parts = 0;
  let blocker = null;
  const lcm = (a, b) => a / gcd5(a, b) * b;
  const walk = (node) => {
    if (!node.args || !depends3(node, n))
      return;
    if (node.type === "op" && node.op === "^") {
      const [base, e] = node.args;
      const b = constantRational(base);
      if (b !== null && b.numerator < 0n && depends3(e, n)) {
        const l = linear(e, n);
        if (l && l.a.denominator === 1n && constantRational(l.b)?.denominator === 1n) {
          parts++;
          if (l.a.numerator % 2n !== 0n)
            p = lcm(p, 2n);
          return;
        }
      }
    }
    if (node.type === "call" && ["sin", "cos", "tan"].includes(node.name) && depends3(node.args[0], n)) {
      const l = piLinear(node.args[0], n);
      if (l) {
        parts++;
        const den = l.s.denominator * 1n;
        const need = 2n * den / gcd5(l.s.numerator < 0n ? -l.s.numerator : l.s.numerator, 2n * den);
        p = lcm(p, need);
        return;
      }
      const d = simplify(derivative(node.args[0], n));
      const c = constantRational(d);
      if (c !== null && c.numerator !== 0n)
        blocker ??= `${node.name} of a multiple of the index that is not a rational multiple of pi does not repeat on the whole numbers`;
    }
    node.args.forEach(walk);
  };
  walk(ast);
  if (p > 60n)
    return { period: null, parts, blocker: `the periodic factors repeat only every ${p} terms, more than the 60 followed here` };
  return { period: Number(p), parts, blocker };
}
var SQ = (k) => call("sqrt", num(new Rational2(BigInt(k))));
var half = (t) => op("/", t, num(new Rational2(2n)));
function cosPi(rho) {
  const two = new Rational2(2n);
  let r = rho.subtract(new Rational2(rho.divide(two).floor()).multiply(two));
  if (r.compareTo(ONE3) > 0)
    r = two.subtract(r);
  let sign = 1;
  if (r.compareTo(new Rational2(1n, 2n)) > 0) {
    r = ONE3.subtract(r);
    sign = -1;
  }
  const key = r.toString();
  const table = { 0: num(ONE3), "1/6": half(SQ(3)), "1/4": half(SQ(2)), "1/3": num(new Rational2(1n, 2n)), "1/2": num(ZERO4) };
  const t = table[key];
  if (!t)
    return null;
  if (sign > 0 || key === "1/2")
    return t;
  return t.type === "num" ? num(t.value.negate()) : op("neg", t);
}
function alongResidue(ast, n, p, r) {
  const P = new Rational2(BigInt(p));
  const Rr = new Rational2(BigInt(r));
  const shift = op("+", op("*", num(P), v(n)), num(Rr));
  const go = (node) => {
    if (!node.args || !depends3(node, n))
      return node;
    if (node.type === "op" && node.op === "^") {
      const [base, e] = node.args;
      const b = constantRational(base);
      if (b !== null && b.numerator < 0n && depends3(e, n)) {
        const l = linear(e, n);
        const b0 = l ? constantRational(l.b) : null;
        if (l && l.a.denominator === 1n && b0 !== null && b0.denominator === 1n) {
          const parity = (l.a.numerator * BigInt(r) + b0.numerator) % 2n !== 0n;
          const mag = b.abs().equals(ONE3) ? num(ONE3) : op("^", num(b.abs()), e);
          return parity ? op("neg", mag) : mag;
        }
      }
    }
    if (node.type === "call" && ["sin", "cos", "tan"].includes(node.name) && depends3(node.args[0], n)) {
      const l = piLinear(node.args[0], n);
      if (l) {
        const u0 = simplify(subst2(node.args[0], n, num(Rr)));
        const rho = piMultiple(u0);
        if (rho !== null) {
          const c = cosPi(rho);
          const s = cosPi(rho.subtract(new Rational2(1n, 2n)));
          if (c && s) {
            if (node.name === "cos")
              return c;
            if (node.name === "sin")
              return s;
            if (!(c.type === "num" && c.value.numerator === 0n))
              return op("/", s, c);
          }
        }
        return call(node.name, u0);
      }
    }
    return { ...node, args: node.args.map(go) };
  };
  return simplify(subst2(go(ast), n, shift));
}

// ../../shelf/analytic/src/uniform.js
var NEG = -Infinity;
var POS = Infinity;
var ALL = [NEG, POS];
var isInf2 = (x) => x === NEG || x === POS;
var cmp = (a, b) => a === b ? 0 : a === NEG || b === POS ? -1 : a === POS || b === NEG ? 1 : a.compareTo(b);
var minOf = (...xs) => xs.reduce((m, x) => cmp(x, m) < 0 ? x : m);
var maxOf = (...xs) => xs.reduce((m, x) => cmp(x, m) > 0 ? x : m);
var sgn = (x) => x === POS ? 1 : x === NEG ? -1 : Math.sign(Number(x.numerator));
var addX = (a, b) => isInf2(a) ? a : isInf2(b) ? b : a.add(b);
var mulX = (a, b) => {
  const s = sgn(a) * sgn(b);
  if (s === 0)
    return ZERO4;
  if (isInf2(a) || isInf2(b))
    return s > 0 ? POS : NEG;
  return a.multiply(b);
};
var nonneg = (r) => cmp(r[0], ZERO4) >= 0;
var nonpos = (r) => cmp(r[1], ZERO4) <= 0;
var positive = (r) => cmp(r[0], ZERO4) > 0;
var negative = (r) => cmp(r[1], ZERO4) < 0;
function mulR(a, b) {
  const c = [mulX(a[0], b[0]), mulX(a[0], b[1]), mulX(a[1], b[0]), mulX(a[1], b[1])];
  return [minOf(...c), maxOf(...c)];
}
function recipR(a, info) {
  if (!positive(a) && !negative(a) && info)
    info.partial = true;
  if (positive(a))
    return [isInf2(a[1]) ? ZERO4 : a[1].reciprocal(), a[0].reciprocal()];
  if (negative(a))
    return [a[1].reciprocal(), isInf2(a[0]) ? ZERO4 : a[0].reciprocal()];
  if (nonneg(a) && cmp(a[1], ZERO4) > 0)
    return [isInf2(a[1]) ? ZERO4 : a[1].reciprocal(), POS];
  if (nonpos(a) && cmp(a[0], ZERO4) < 0)
    return [NEG, isInf2(a[0]) ? ZERO4 : a[0].reciprocal()];
  return ALL;
}
function powInt(a, k, info) {
  if (k === 0)
    return [ONE3, ONE3];
  if (k < 0)
    return recipR(powInt(a, -k), info);
  const p = (x) => isInf2(x) ? x === POS || k % 2 === 0 ? POS : NEG : x.pow(k);
  if (k % 2 === 1)
    return [p(a[0]), p(a[1])];
  if (nonneg(a))
    return [p(a[0]), p(a[1])];
  if (nonpos(a))
    return [p(a[1]), p(a[0])];
  return [ZERO4, maxOf(p(a[0]), p(a[1]))];
}
function rangeOf(ast, env, info = {}) {
  const go = (t) => {
    switch (t.type) {
      case "num":
        return [t.value, t.value];
      case "const":
        return t.name === "pi" ? [new Rational2(3n), new Rational2(22n, 7n)] : t.name === "e" ? [new Rational2(2n), new Rational2(3n)] : ALL;
      case "var":
        return env[t.name] ?? ALL;
      case "op": {
        const a = go(t.args[0]);
        if (t.op === "neg")
          return [isInf2(a[1]) ? a[1] === POS ? NEG : POS : a[1].negate(), isInf2(a[0]) ? a[0] === NEG ? POS : NEG : a[0].negate()];
        const b = go(t.args[1]);
        switch (t.op) {
          case "+":
            return [a[0] === NEG || b[0] === NEG ? NEG : addX(a[0], b[0]), a[1] === POS || b[1] === POS ? POS : addX(a[1], b[1])];
          case "-":
            return go({ type: "op", op: "+", args: [t.args[0], { type: "op", op: "neg", args: [t.args[1]] }] });
          case "*":
            return mulR(a, b);
          case "/":
            return mulR(a, recipR(b, info));
          case "^": {
            const k = constantRational(t.args[1]);
            if (k !== null && k.denominator === 1n && k.abs().numerator <= 64n)
              return powInt(a, Number(k.numerator), info);
            if (!nonneg(a)) {
              info.partial = true;
              return ALL;
            }
            if (!positive(a) && !nonneg(b))
              info.partial = true;
            if (nonneg(b)) {
              if (cmp(a[1], ONE3) <= 0)
                return [ZERO4, ONE3];
              if (cmp(a[0], ONE3) >= 0)
                return [ONE3, POS];
              return [ZERO4, POS];
            }
            if (nonpos(b)) {
              if (!positive(a))
                return [ZERO4, POS];
              if (cmp(a[0], ONE3) >= 0)
                return [ZERO4, ONE3];
              if (cmp(a[1], ONE3) <= 0)
                return [ONE3, POS];
            }
            return [ZERO4, POS];
          }
        }
        return ALL;
      }
      case "call": {
        const a = go(t.args[0]);
        switch (t.name) {
          case "exp":
            return nonneg(a) ? [ONE3, POS] : nonpos(a) ? [ZERO4, ONE3] : [ZERO4, POS];
          case "log":
          case "ln":
            if (!positive(a))
              info.partial = true;
            if (!positive(a) && !(nonneg(a) && cmp(a[1], ZERO4) > 0))
              return ALL;
            return cmp(a[0], ONE3) >= 0 ? [ZERO4, POS] : cmp(a[1], ONE3) <= 0 ? [NEG, ZERO4] : ALL;
          case "sqrt":
            if (!nonneg(a)) {
              info.partial = true;
              return ALL;
            }
            return cmp(a[1], ONE3) <= 0 ? [ZERO4, ONE3] : cmp(a[0], ONE3) >= 0 ? [ONE3, POS] : [ZERO4, POS];
          case "abs":
            return nonneg(a) ? a : [ZERO4, POS];
          case "sin":
          case "cos":
          case "tanh":
          case "erf":
            return [ONE3.negate(), ONE3];
          case "atan":
            return nonneg(a) ? [ZERO4, new Rational2(2n)] : nonpos(a) ? [new Rational2(-2n), ZERO4] : [new Rational2(-2n), new Rational2(2n)];
          case "cosh":
            return [ONE3, POS];
          case "sinh":
            return nonneg(a) ? [ZERO4, POS] : nonpos(a) ? [NEG, ZERO4] : ALL;
        }
        info.partial = true;
        return ALL;
      }
    }
    return ALL;
  };
  return go(ast);
}
function weakSign(ast, env) {
  const info = {};
  const r = rangeOf(ast, env, info);
  if (info.partial)
    return 0;
  return nonneg(r) ? 1 : nonpos(r) ? -1 : 0;
}
function definedOn(ast, env) {
  const info = {};
  rangeOf(ast, env, info);
  return !info.partial;
}
var UNBOUNDED2 = POS;

// ../../shelf/analytic/src/sequences.js
var tenTo5 = (d) => new Rational2(1n, 10n ** BigInt(d));
var q9 = (x) => typeof x === "string" || typeof x === "number" && !Number.isInteger(x) ? toRational(x) : toQ(x);
var RI = (iv) => iv.toRationalInterval();
var subst3 = (ast, name, by) => {
  if (ast.type === "var")
    return ast.name === name ? by : ast;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => subst3(a, name, by)) };
  return ast;
};
var depends4 = (ast, name) => freeVariables(ast).has(name);
var soft = (f, fallback = null) => {
  try {
    return f();
  } catch (e) {
    if (e instanceof AnalyticError)
      return fallback;
    throw e;
  }
};
var readTerm = (x) => {
  if (typeof x !== "string")
    return toAst(x);
  let text = x;
  for (let i = 0;i < 8 && text.includes("!"); i++) {
    text = text.replace(/\(([^()]*)\)!/g, "gamma(($1)+1)").replace(/([A-Za-z_]\w*|\d+)!/g, "gamma($1+1)");
  }
  return toAst(text);
};
var paramEnv2 = (params) => {
  const env = {};
  for (const [k, val] of Object.entries(evalParams(params ?? {})))
    env[k] = Iv.from(val);
  return env;
};
var NS = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384];
function decompose(ast, n, env, bits) {
  const out = { alternating: false, geo: [], gammas: [], rest: [] };
  const linear = (u) => {
    const a = constantRational(simplify(derivative(u, n)));
    if (a === null)
      return null;
    return { a, b: simplify(subst3(u, n, num(0))) };
  };
  const push = (node, p) => out.rest.push(p === 1 ? node : op("^", node, num(p)));
  const walk = (node, p) => {
    if (!depends4(node, n))
      return push(node, p);
    if (node.type === "op") {
      if (node.op === "*")
        return node.args.forEach((a) => walk(a, p));
      if (node.op === "/")
        return walk(node.args[0], p), walk(node.args[1], -p);
      if (node.op === "neg")
        return push(num(-1), Math.abs(p) % 2), walk(node.args[0], p);
      if (node.op === "^") {
        const [base, e] = node.args;
        const k = constantRational(e);
        if (k !== null && k.denominator === 1n && k.abs().numerator < 64n)
          return walk(base, p * Number(k.numerator));
        if (!depends4(base, n)) {
          const l = linear(e);
          const b = constantRational(base);
          if (l && b !== null && b.numerator < 0n && l.a.denominator === 1n) {
            const b0 = constantRational(l.b);
            if (b0 !== null && b0.denominator === 1n) {
              if (l.a.numerator % 2n !== 0n && p % 2 !== 0)
                out.alternating = !out.alternating;
              if (b0.numerator % 2n !== 0n && p % 2 !== 0)
                out.rest.push(num(-1));
              if (!b.abs().equals(ONE3))
                walk(op("^", num(b.abs()), e), p);
              return;
            }
          }
          const positive = soft(() => gt(encloseAst(base, env, bits).lo, ZERO4), false);
          if (l && b !== null && b.equals(ONE3))
            return;
          if (l && positive) {
            out.geo.push({ base, alpha: l.a.multiply(new Rational2(BigInt(p))) });
            return push(op("^", base, l.b), p);
          }
        }
      }
    }
    if (node.type === "call" && node.name === "exp") {
      const l = linear(node.args[0]);
      if (l) {
        out.geo.push({ base: { type: "const", name: "e" }, alpha: l.a.multiply(new Rational2(BigInt(p))) });
        return push(call("exp", l.b), p);
      }
    }
    if (node.type === "call" && node.name === "gamma") {
      const l = linear(node.args[0]);
      if (l && l.a.denominator === 1n && l.a.numerator > 0n && l.a.numerator <= 6n) {
        out.gammas.push({ s: Number(l.a.numerator), u: node.args[0], power: p });
        return;
      }
    }
    return push(node, p);
  };
  walk(ast, 1);
  const rest = out.rest.length ? simplify(out.rest.reduce((a, b) => op("*", a, b))) : num(1);
  let Q = Iv.point(ONE3);
  for (const g of out.geo) {
    const exact = constantRational(op("^", g.base, num(g.alpha)));
    Q = Q.mul(exact !== null ? Iv.point(exact) : encloseAst(op("^", g.base, num(g.alpha)), env, bits));
  }
  let gammaRatio = num(1);
  for (const g of out.gammas) {
    let poly = num(1);
    for (let j = 0;j < g.s; j++)
      poly = op("*", poly, op("+", g.u, num(j)));
    gammaRatio = g.power >= 0 ? op("*", gammaRatio, op("^", poly, num(g.power))) : op("/", gammaRatio, op("^", poly, num(-g.power)));
  }
  const hasGamma = out.gammas.length > 0;
  const plain = !hasGamma && (out.geo.length === 0 || Q.isPoint && Q.lo.equals(ONE3));
  const ratioRest = simplify(op("*", gammaRatio, op("/", subst3(rest, n, op("+", v(n), num(1))), rest)));
  return { alternating: out.alternating, Q, rest, ratioRest, hasGamma, plain, geo: out.geo };
}
function exactAt(ast, n, k) {
  const go = (t) => {
    switch (t.type) {
      case "num":
        return t.value;
      case "var":
        return t.name === n ? k : null;
      case "op": {
        const a = t.args.map(go);
        if (a.some((x) => x === null))
          return null;
        switch (t.op) {
          case "+":
            return a[0].add(a[1]);
          case "-":
            return a[0].subtract(a[1]);
          case "*":
            return a[0].multiply(a[1]);
          case "/":
            return a[1].numerator === 0n ? null : a[0].divide(a[1]);
          case "neg":
            return a[0].negate();
          case "^": {
            if (a[1].denominator !== 1n)
              return null;
            const e = Number(a[1].numerator);
            if (Math.abs(e) > 1e5 || e <= 0 && a[0].numerator === 0n)
              return null;
            return a[0].pow(e);
          }
        }
        return null;
      }
      case "call": {
        if (t.name === "gamma" && t.args.length === 1) {
          const a = go(t.args[0]);
          if (a !== null && a.denominator === 1n && a.numerator > 0n && a.numerator < 3000n)
            return new Rational2(factorial(Number(a.numerator) - 1));
        }
        if (t.name === "abs" && t.args.length === 1) {
          const a = go(t.args[0]);
          return a === null ? null : a.abs();
        }
        return null;
      }
    }
    return null;
  };
  return go(ast);
}
function onRays(n, env, bits, from, f, list = NS) {
  for (const N of list) {
    if (N < from)
      continue;
    const ctx = rayContext(n, env, new Rational2(BigInt(N)), bits);
    try {
      const r = f(ctx, N);
      if (r !== undefined)
        return r;
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
    }
  }
  return null;
}
function supOnRay(ast, ctx) {
  const node = nodeAt(ast, ctx);
  const s = signE(node.e);
  if (s > 0)
    refuse("unbounded", "grows without bound");
  if (s === 0)
    return spread(node, ctx).mag;
  return envAt(upperEnv(node, ctx), ctx);
}
function signOnRay(ast, ctx) {
  const node = nodeAt(ast, ctx);
  if (node.osc && node.L.containsZero())
    return 0;
  const S = spread(node, ctx);
  return gt(S.lo, ZERO4) ? 1 : lt(S.hi, ZERO4) ? -1 : 0;
}
function chainSign(H, n, ctx, depth = 0) {
  const node = nodeAt(H, ctx);
  if (!(node.osc && node.L.containsZero())) {
    const S = spread(node, ctx);
    if (gt(S.lo, ZERO4))
      return 1;
    if (lt(S.hi, ZERO4))
      return -1;
  }
  const decays = signE(node.e) < 0 || !node.osc && node.r && node.L.mag.numerator === 0n && signE(addE(node.e, node.r.e)) < 0;
  if (!decays || depth >= 4)
    return 0;
  upperEnv(node, ctx);
  return -chainSign(simplify(derivative(H, n)), n, ctx, depth + 1);
}
function logTree(ast) {
  if (ast.type === "op" && ast.op === "*")
    return op("+", logTree(ast.args[0]), logTree(ast.args[1]));
  if (ast.type === "op" && ast.op === "/")
    return op("-", logTree(ast.args[0]), logTree(ast.args[1]));
  if (ast.type === "op" && ast.op === "^")
    return op("*", ast.args[1], call("log", ast.args[0]));
  if (ast.type === "call" && ast.name === "exp")
    return ast.args[0];
  return call("log", ast);
}
var describeLimit2 = (L) => L === Infinity ? "∞" : L === -Infinity ? "-∞" : L.low.equals(L.high) ? `${L.low}` : `about ${L.low.add(L.high).divide(TWO).toNumber()}`;
function ratioLimit(d, n, env, bits) {
  return onRays(n, env, bits, 0, (ctx) => {
    const node = nodeAt(d.ratioRest, ctx);
    const s = signE(node.e);
    if (s > 0)
      return { kind: "infinite" };
    if (s < 0) {
      upperEnv(node, ctx);
      return { kind: "finite", iv: Iv.point(ZERO4) };
    }
    if (node.osc && !node.L.isPoint)
      return;
    spread(node, ctx);
    const L = node.L.mul(d.Q);
    return { kind: "finite", iv: new Iv(L.mig, L.mag) };
  });
}

class Sequence {
  constructor(term, { variable: n = "n", from = 1, params = {} } = {}) {
    this.ast = readTerm(term);
    this.variable = n;
    this.from = from;
    this.params = Object.freeze({ ...params });
    for (const name of freeVariables(this.ast))
      if (name !== n && !(name in params))
        refuse("unbound", `${name} has no value: pass it in params, or set variable`);
    Object.freeze(this);
  }
  toString() {
    return format(this.ast);
  }
  get #env() {
    return paramEnv2(this.params);
  }
  term(k, { digits = 20 } = {}) {
    const K = new Rational2(BigInt(k));
    const exact = Object.keys(this.params).length ? null : exactAt(this.ast, this.variable, K);
    if (exact !== null)
      return exact;
    return RI(encloseAst(this.ast, { ...this.#env, [this.variable]: Iv.point(K) }, bitsForDigits(digits) + 16));
  }
  terms(count = 10, opts) {
    return Array.from({ length: count }, (_, i) => this.term(this.from + i, opts));
  }
  limit({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const f = new AnalyticFunction(this.ast, { variable: this.variable, params: this.params });
    try {
      return f.limit("inf", { digits });
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      const d = soft(() => decompose(this.ast, this.variable, this.#env, bits));
      const L = d && !d.plain ? ratioLimit(d, this.variable, this.#env, bits) : null;
      if (L?.kind === "finite" && lt(L.iv.hi, ONE3))
        return new RationalInterval2(ZERO4, ZERO4);
      if (L && (L.kind === "infinite" || gt(L.iv.lo, ONE3)) && !d.alternating) {
        const s = onRays(this.variable, this.#env, bits, 0, (ctx) => soft(() => signOnRay(d.rest, ctx), 0) || (positiveShape(d.rest, ctx) ? 1 : undefined));
        if (s)
          return s > 0 ? Infinity : -Infinity;
      }
      const acc = soft(() => accumulation(this, { digits }));
      if (acc) {
        if (acc.converges)
          return acc.limsup;
        refuse("no-limit", `no limit: the terms oscillate, with lim sup ${showValue(acc.limsup)} and lim inf ${showValue(acc.liminf)} (${acc.subsequences.map((u) => `${u.along} tends to ${showValue(u.limit)}`).join("; ")})`);
      }
      const per = periodOf(this.ast, this.variable);
      if (per.blocker)
        refuse("no-limit", `no limit could be proven: ${per.blocker}, so the terms are not split into subsequences (${e.message})`);
      throw e;
    }
  }
  monotone({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const n = this.variable;
    const env = this.#env;
    const da = simplify(derivative(this.ast, n));
    if (da.type === "num" && da.value.numerator === 0n)
      return { direction: "constant", from: this.from, proven: `for every n ≥ ${this.from}` };
    let found = onRays(n, env, bits, this.from, (ctx, N) => {
      const s = signOnRay(da, ctx);
      return s ? { s, N } : undefined;
    }, [4, 8, ...NS]);
    found ??= onRays(n, env, bits, this.from, (ctx, N) => {
      const s = chainSign(da, n, ctx);
      return s ? { s, N } : undefined;
    }, [4, 8, ...NS]);
    let how = null;
    if (!found) {
      const logDa = soft(() => simplify(derivative(logTree(this.ast), n)));
      found = logDa && onRays(n, env, bits, this.from, (ctx, N) => {
        if (!positiveShape(this.ast, ctx))
          return;
        const s = chainSign(logDa, n, ctx);
        return s ? { s, N } : undefined;
      }, [4, 8, ...NS]);
      if (found)
        how = `(log a)′ = ${format(logDa)} tends to 0 and is ${found.s > 0 ? "decreasing" : "increasing"} for x ≥ ${found.N}, so it is ${found.s > 0 ? "positive" : "negative"} there`;
    }
    if (!found)
      return refuse("undecided", `no ray was found on which ${format(this.ast)} is proven monotone`);
    let N = found.N;
    let next = Iv.from(this.term(N, { digits }));
    while (N > this.from) {
      const here = soft(() => Iv.from(this.term(N - 1, { digits })));
      if (!here)
        break;
      const ok = found.s > 0 ? lt(here.hi, next.lo) : gt(here.lo, next.hi);
      if (!ok)
        break;
      next = here;
      N -= 1;
    }
    return { direction: found.s > 0 ? "increasing" : "decreasing", from: N, proven: `for every n ≥ ${N}`, ...how ? { reason: how } : {} };
  }
  bounds({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const n = this.variable;
    const env = this.#env;
    const tail = onRays(n, env, bits, this.from, (ctx, N) => {
      const node = nodeAt(this.ast, ctx);
      const s = signE(node.e);
      if (s > 0) {
        const sg = signOnRay(this.ast, ctx);
        if (!sg)
          return;
        return { N, unbounded: sg };
      }
      if (s === 0)
        return { N, iv: spread(node, ctx) };
      const m = envAt(upperEnv(node, ctx), ctx);
      const sg = soft(() => signOnRay(this.ast, ctx), 0);
      if (!sg && N < 64)
        return;
      return { N, iv: sg > 0 ? new Iv(ZERO4, m) : sg < 0 ? new Iv(m.negate(), ZERO4) : new Iv(m.negate(), m) };
    }, [4, 8, ...NS]);
    if (!tail)
      return refuse("undecided", `no bound on ${format(this.ast)} was proven`);
    let lo = tail.iv?.lo ?? null;
    let hi = tail.iv?.hi ?? null;
    for (let k = this.from;k < tail.N; k++) {
      const t = Iv.from(this.term(k, { digits }));
      if (lo === null || lt(t.lo, lo))
        lo = t.lo;
      if (hi === null || gt(t.hi, hi))
        hi = t.hi;
    }
    if (tail.unbounded > 0)
      hi = null;
    if (tail.unbounded < 0)
      lo = null;
    return { lower: lo, upper: hi, bounded: lo !== null && hi !== null };
  }
  series() {
    return new Series(this.ast, { variable: this.variable, from: this.from, params: this.params });
  }
}
var sequence = (term, opts) => new Sequence(term, opts);

class RecursiveSequence {
  constructor(next, { start, variable: x = "x", params = {} } = {}) {
    if (start === undefined)
      refuse("bad-sequence", "a recursive sequence needs start: its first term");
    this.ast = toAst(next);
    this.variable = x;
    this.start = q9(start);
    this.params = Object.freeze({ ...params });
    Object.freeze(this);
  }
  toString() {
    return `${this.variable} -> ${format(this.ast)}, starting at ${this.start}`;
  }
  terms(count = 10, { digits = 30, maxDigits = 300 } = {}) {
    const bits = bitsForDigits(digits) + 16;
    const env = paramEnv2(this.params);
    const exactOK = !Object.keys(this.params).length;
    const out = [this.start];
    let exact = this.start;
    let iv = Iv.point(this.start);
    for (let i = 1;i < count; i++) {
      if (exact !== null) {
        const nextExact = exactOK ? exactAt(this.ast, this.variable, exact) : null;
        if (nextExact !== null && nextExact.denominator.toString().length + nextExact.numerator.toString().length <= maxDigits) {
          exact = nextExact;
          iv = Iv.point(exact);
          out.push(exact);
          continue;
        }
        exact = null;
      }
      iv = encloseAst(this.ast, { ...env, [this.variable]: iv }, bits).roundOut(bits);
      out.push(RI(iv));
    }
    return out;
  }
  fixedPoints(interval, { digits = 20 } = {}) {
    const x = this.variable;
    const bits = bitsForDigits(digits) + 24;
    const env = paramEnv2(this.params);
    const dg = simplify(derivative(this.ast, x));
    const found = zeros(simplify(op("-", this.ast, v(x))), interval, { variable: x, params: this.params, digits }).exact();
    return found.filter((z) => z.lo !== undefined).map((z) => {
      const at = new Iv(q9(z.lo), q9(z.hi));
      const m = soft(() => encloseAst(dg, { ...env, [x]: at }, bits));
      const kind = !m ? "neutral or undecided" : lt(m.mag, ONE3) ? "attracting" : gt(m.mig, ONE3) ? "repelling" : "neutral or undecided";
      return { point: RI(at), multiplier: m ? RI(m) : null, kind, unique: z.unique ?? null };
    });
  }
  limit(interval, { digits = 20, maxSteps = 400 } = {}) {
    const x = this.variable;
    const bits = bitsForDigits(digits) + 32;
    const env = paramEnv2(this.params);
    const dg = simplify(derivative(this.ast, x));
    const basins = [];
    for (const p of this.fixedPoints(interval, { digits })) {
      if (p.kind !== "attracting")
        continue;
      const P = Iv.from(p.point);
      for (let j = 1;j <= 40; j++) {
        const d = new Rational2(1n, 1n << BigInt(j));
        const I = new Iv(P.lo.subtract(d), P.hi.add(d));
        const slope = soft(() => encloseAst(dg, { ...env, [x]: I }, bits));
        if (!slope || !lt(slope.mag, ONE3))
          continue;
        const image = soft(() => encloseAst(this.ast, { ...env, [x]: P }, bits).add(slope.mul(I.sub(P))));
        if (image && I.contains(image)) {
          basins.push({ p, I, rate: slope.mag });
          break;
        }
      }
    }
    if (!basins.length)
      return refuse("undecided", "no attracting fixed point with a proven basin was found in the interval");
    let X = Iv.point(this.start);
    for (let k = 0;k <= maxSteps; k++) {
      const hit = basins.find((b) => b.I.contains(X));
      if (hit)
        return { limit: hit.p.point, enters: k, rate: hit.rate, basin: RI(hit.I) };
      const next = soft(() => encloseAst(this.ast, { ...env, [x]: X }, bits).roundOut(bits));
      if (!next)
        return refuse("undefined", `the recursion is undefined at term ${k + 1}`);
      X = next;
    }
    return refuse("undecided", `no term among the first ${maxSteps} was proven to lie in the basin of a fixed point`);
  }
}
var recursive = (next, opts) => new RecursiveSequence(next, opts);
var verdict = (test, v, reason, more = {}) => ({ test, verdict: v, reason, ...more });

class Series {
  #d = null;
  constructor(term, { variable: n = "n", from = 1, params = {} } = {}) {
    this.ast = readTerm(term);
    this.variable = n;
    this.from = from;
    this.params = Object.freeze({ ...params });
    for (const name of freeVariables(this.ast))
      if (name !== n && !(name in params))
        refuse("unbound", `${name} has no value: pass it in params, or set variable`);
  }
  toString() {
    return `sum of ${format(this.ast)} for ${this.variable} from ${this.from}`;
  }
  get #env() {
    return paramEnv2(this.params);
  }
  #parts(bits = 96) {
    this.#d ??= decompose(this.ast, this.variable, this.#env, bits);
    return this.#d;
  }
  term(k, opts) {
    return new Sequence(this.ast, { variable: this.variable, from: this.from, params: this.params }).term(k, opts);
  }
  #termIv(k, bits) {
    const K = new Rational2(BigInt(k));
    const exact = Object.keys(this.params).length ? null : exactAt(this.ast, this.variable, K);
    return exact !== null ? Iv.point(exact) : encloseAst(this.ast, { ...this.#env, [this.variable]: Iv.point(K) }, bits);
  }
  #partialIv(N, bits) {
    let sum = Iv.point(ZERO4);
    for (let k = this.from;k <= N; k++) {
      sum = sum.add(this.#termIv(k, bits));
      if (N - this.from > 48)
        sum = sum.roundOut(bits + 32);
    }
    return sum;
  }
  partial(N, { digits = 20 } = {}) {
    const sum = this.#partialIv(N, bitsForDigits(digits) + 32);
    return sum.isPoint ? sum.lo : RI(sum);
  }
  divergenceTest({ digits = 20 } = {}) {
    const name = "nth term";
    let L;
    try {
      L = new Sequence(this.#absAst(), { variable: this.variable, from: this.from, params: this.params }).limit({ digits });
    } catch (e) {
      if (!(e instanceof AnalyticError))
        throw e;
      return verdict(name, "inconclusive", `the limit of the terms was not found (${e.message})`);
    }
    if (L === Infinity || L === -Infinity)
      return verdict(name, "divergent", "the terms grow without bound", { limit: L });
    if (gt(L.low, ZERO4))
      return verdict(name, "divergent", `|a(n)| tends to ${describeLimit2(L)}, which is not 0`, { limit: L });
    if (L.low.equals(ZERO4) && L.high.equals(ZERO4))
      return verdict(name, "inconclusive", "the terms tend to 0, which every convergent series does and some divergent ones do", { limit: L });
    return verdict(name, "inconclusive", "the limit of the terms could not be told from 0", { limit: L });
  }
  #absAst() {
    const d = this.#parts();
    let ast = call("abs", d.rest);
    for (const g of d.geo)
      ast = op("*", ast, op("^", g.base, op("*", num(g.alpha), v(this.variable))));
    return d.hasGamma ? this.ast : simplify(ast);
  }
  ratioTest({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const d = this.#parts();
    const L = ratioLimit(d, this.variable, this.#env, bits);
    if (!L)
      return verdict("ratio", "inconclusive", "the limit of |a(n+1)/a(n)| was not found");
    if (L.kind === "infinite")
      return verdict("ratio", "divergent", "|a(n+1)/a(n)| grows without bound", { limit: Infinity });
    const limit = RI(L.iv);
    const text = describeLimit2(limit);
    if (lt(L.iv.hi, ONE3))
      return verdict("ratio", "convergent", `|a(n+1)/a(n)| tends to ${text}, which is below 1: the series converges absolutely`, { limit });
    if (gt(L.iv.lo, ONE3))
      return verdict("ratio", "divergent", `|a(n+1)/a(n)| tends to ${text}, which is above 1`, { limit });
    return verdict("ratio", "inconclusive", `|a(n+1)/a(n)| tends to ${text}: the test says nothing at 1`, { limit });
  }
  rootTest({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const d = this.#parts();
    if (d.hasGamma)
      return verdict("root", "inconclusive", "the nth root of a factorial is not followed here: use the ratio test");
    const n = this.variable;
    const k = onRays(n, this.#env, bits, 0, (ctx) => {
      const node = nodeAt(d.rest, ctx);
      if (node.osc || node.L.containsZero())
        return;
      spread(node, ctx);
      return { k: node.e.k };
    });
    if (!k)
      return verdict("root", "inconclusive", "the limit of |a(n)|^(1/n) was not found");
    const L = d.Q.mul(encloseAst(call("exp", num(k.k)), {}, bits));
    const limit = RI(L);
    const text = describeLimit2(limit);
    if (lt(L.hi, ONE3))
      return verdict("root", "convergent", `|a(n)|^(1/n) tends to ${text}, which is below 1: the series converges absolutely`, { limit });
    if (gt(L.lo, ONE3))
      return verdict("root", "divergent", `|a(n)|^(1/n) tends to ${text}, which is above 1`, { limit });
    return verdict("root", "inconclusive", `|a(n)|^(1/n) tends to ${text}: the test says nothing at 1`, { limit });
  }
  comparisonTest({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const d = this.#parts();
    if (!d.plain)
      return verdict("comparison", "inconclusive", "the term has powers of n in an exponent or factorials: use the ratio test");
    const n = this.variable;
    const r = onRays(n, this.#env, bits, 0, (ctx) => {
      const node = nodeAt(d.rest, ctx);
      const ub = upperEnv(node, ctx);
      const leading = !node.osc && !node.L.containsZero();
      if (!leading && !(lt(ub.e.p, ONE3.negate()) || ub.e.k.numerator < 0n || ub.e.p.equals(ONE3.negate()) && lt(ub.e.m, ONE3.negate())))
        return;
      if (leading)
        spread(node, ctx);
      return { e: leading ? node.e : ub.e, L: leading ? node.L : null, C: ub.C };
    });
    if (!r)
      return verdict("comparison", "inconclusive", "no comparison with a power of n was proven");
    const part = (x, s) => x.numerator === 0n ? "" : s(x.denominator === 1n ? `${x.numerator}` : `(${x})`);
    const like = [part(r.e.k, (t) => `exp(${t}*${n})`), part(r.e.p, (t) => t === "1" ? n : `${n}^${t}`), part(r.e.m, (t) => t === "1" ? `log(${n})` : `log(${n})^${t}`)].filter(Boolean).join("*") || "1";
    const converges = r.e.k.numerator < 0n || r.e.k.numerator === 0n && (lt(r.e.p, ONE3.negate()) || r.e.p.equals(ONE3.negate()) && lt(r.e.m, ONE3.negate()));
    const more = { like, exponent: r.e.p, log: r.e.m, coefficient: r.L ? RI(r.L) : null };
    if (converges)
      return verdict("comparison", "convergent", r.L ? `|a(n)| behaves like ${describeLimit2(RI(new Iv(r.L.mig, r.L.mag)))}·${like}, and the sum of ${like} converges: the series converges absolutely` : `|a(n)| is at most a constant times ${like}, and the sum of ${like} converges: the series converges absolutely`, more);
    if (r.L)
      return verdict("comparison", "divergent", `|a(n)| behaves like ${describeLimit2(RI(new Iv(r.L.mig, r.L.mag)))}·${like}, and the sum of ${like} diverges${d.alternating ? ": the series does not converge absolutely" : ""}`, { ...more, absoluteOnly: d.alternating });
    return verdict("comparison", "inconclusive", "only an upper bound was found, and it is not summable", more);
  }
  integralTest({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const d = this.#parts();
    if (!d.plain || d.alternating)
      return verdict("integral", "inconclusive", "the test needs a positive decreasing function of n; this term alternates or has n in an exponent");
    const n = this.variable;
    const da = simplify(derivative(d.rest, n));
    const r = onRays(n, this.#env, bits, this.from, (ctx, N) => {
      if (signOnRay(d.rest, ctx) <= 0 || signOnRay(da, ctx) >= 0)
        return;
      const tail = tailOf(nodeAt(d.rest, ctx), ctx, format(d.rest));
      return { N, tail };
    });
    if (!r)
      return verdict("integral", "inconclusive", "the term was not proven positive and decreasing on a ray");
    if (r.tail.kind === "diverges")
      return verdict("integral", "divergent", `the term is positive and decreasing for ${n} ≥ ${r.N}, and its integral from ${r.N} to ∞ diverges`, { from: r.N });
    return verdict("integral", "convergent", `the term is positive and decreasing for ${n} ≥ ${r.N}, and its integral from ${r.N} to ∞ converges`, { from: r.N, integral: RI(r.tail.iv) });
  }
  alternatingTest({ digits = 20 } = {}) {
    const bits = bitsForDigits(digits) + 24;
    const d = this.#parts();
    if (!d.alternating)
      return verdict("alternating", "inconclusive", "the signs of the terms do not alternate as (-1)^n");
    const r = this.#decreasingToZero(d, bits);
    if (!r)
      return verdict("alternating", "inconclusive", "the sizes of the terms were not proven to decrease to 0");
    return verdict("alternating", "convergent", `the signs alternate and |a(n)| decreases to 0 for ${this.variable} ≥ ${r.N}; the error after N terms is below the next term`, { from: r.N });
  }
  termsForError(eps, { digits = 20 } = {}) {
    const e = toQ(eps);
    if (e.numerator <= 0n)
      refuse("bad-argument", "ε must be positive");
    const t = this.alternatingTest({ digits });
    if (t.verdict !== "convergent")
      refuse("not-alternating", `termsForError needs an alternating series whose terms are proven to decrease to 0 (${t.reason})`);
    const n0 = Math.max(t.from ?? this.from, this.from + 1);
    const small = (k) => {
      for (let bits = bitsForDigits(digits) + 24;bits <= 8192; bits *= 2) {
        const a = this.#termIv(k, bits);
        if (le(a.mag, e))
          return true;
        if (gt(a.mig, e))
          return false;
      }
      refuse("precision", `|a(${k})| is too close to ε to decide`);
    };
    let lo = n0 - 1;
    let hi = n0;
    while (!small(hi)) {
      lo = hi;
      hi = hi + Math.max(1, hi - n0 + 1);
      if (hi > 2 ** 52)
        refuse("budget", "the terms stay above ε for every index tried");
    }
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (small(mid))
        hi = mid;
      else
        lo = mid;
    }
    const last = hi - 1;
    const bound = this.#termIv(hi, bitsForDigits(digits) + 24);
    return { terms: last - this.from + 1, last, bound: bound.isPoint ? bound.lo.abs() : RI(new Iv(bound.mig, bound.mag)), from: n0, reason: `|a(n)| decreases to 0 for ${this.variable} ≥ ${t.from}, so the error after ${this.variable} = ${last} is below |a(${hi})| ≤ ${e}` };
  }
  #decreasingToZero(d, bits, from = this.from) {
    const n = this.variable;
    return onRays(n, this.#env, bits, from, (ctx, N) => {
      if (d.plain) {
        const node = nodeAt(d.rest, ctx);
        if (signE(node.e) >= 0)
          return;
        upperEnv(node, ctx);
        const sg = signOnRay(d.rest, ctx);
        if (!sg)
          return;
        const slope = signOnRay(simplify(derivative(d.rest, n)), ctx);
        return slope === -sg ? { N } : undefined;
      }
      const rho = d.Q.mag.multiply(supOnRay(d.ratioRest, ctx));
      return lt(rho, ONE3) ? { N, rho } : undefined;
    });
  }
  tests(opts) {
    return [this.divergenceTest(opts), this.ratioTest(opts), this.rootTest(opts), this.comparisonTest(opts), this.integralTest(opts), this.alternatingTest(opts)];
  }
  convergence(opts = {}) {
    const d = this.#parts();
    const first = d.plain ? [this.comparisonTest(opts)] : [this.ratioTest(opts), this.rootTest(opts)];
    for (const t of first)
      if (t.verdict === "convergent")
        return { convergence: "absolutely convergent", by: t.test, reason: t.reason, test: t };
    const div = [...first.filter((t) => !t.absoluteOnly), this.divergenceTest(opts)].find((t) => t.verdict === "divergent");
    if (div)
      return { convergence: "divergent", by: div.test, reason: div.reason, test: div };
    const alt = this.alternatingTest(opts);
    if (alt.verdict === "convergent") {
      const absDiverges = first.find((t) => t.verdict === "divergent");
      if (absDiverges)
        return { convergence: "conditionally convergent", by: "alternating", reason: `${alt.reason}; and ${absDiverges.reason}`, test: alt };
      return { convergence: "convergent", by: "alternating", reason: `${alt.reason} (whether it converges absolutely was not decided)`, test: alt };
    }
    const integral = this.integralTest(opts);
    if (integral.verdict !== "inconclusive")
      return { convergence: integral.verdict === "convergent" ? "absolutely convergent" : "divergent", by: "integral", reason: integral.reason, test: integral };
    return { convergence: "undecided", by: null, reason: "no test decided" };
  }
  #tail(N, ctx, d, bits) {
    const n = this.variable;
    const env = this.#env;
    if (!d.plain) {
      const rho = d.Q.mag.multiply(supOnRay(d.ratioRest, ctx));
      if (!lt(rho, ONE3))
        refuse("larger-x", "the ratio is not yet below 1");
      const first = this.#termIv(N + 1, bits);
      if (d.alternating) {
        return { iv: first.hull(Iv.point(ZERO4)), by: "alternating series bound: the tail lies between 0 and its first term" };
      }
      const U = first.mag.divide(ONE3.subtract(rho));
      const sg = signOnRay(d.rest, ctx);
      return { iv: sg > 0 ? new Iv(first.lo, U) : sg < 0 ? new Iv(U.negate(), first.hi) : new Iv(U.negate(), U), by: `ratio bound: |a(n+1)/a(n)| ≤ ${rho.toNumber().toPrecision(4)} from n = ${N}, so the tail is at most |a(${N + 1})|/(1 − ratio)` };
    }
    const a = d.rest;
    if (d.alternating) {
      const node = nodeAt(a, ctx);
      if (signE(node.e) >= 0)
        refuse("divergent", "the terms do not tend to 0");
      upperEnv(node, ctx);
      const sg = signOnRay(a, ctx);
      const slope = signOnRay(simplify(derivative(a, n)), ctx);
      if (!sg || slope !== -sg)
        refuse("larger-x", "the sizes are not yet decreasing");
      const first = this.#termIv(N + 1, bits);
      const convex = soft(() => signOnRay(simplify(derivative(derivative(a, n), n)), ctx) === sg, false);
      if (convex) {
        const prev = this.#termIv(N, bits);
        return { iv: first.scale(HALF).hull(prev.scale(HALF).neg()), by: `alternating series with convex sizes: the tail lies between a(${N + 1})/2 and −a(${N})/2` };
      }
      return { iv: first.hull(Iv.point(ZERO4)), by: "alternating series bound: the tail lies between 0 and its first term" };
    }
    const node = nodeAt(a, ctx);
    const sg = signOnRay(a, ctx);
    const d1 = simplify(derivative(a, n));
    if (sg && signOnRay(d1, ctx) === -sg) {
      const tail = tailOf(node, ctx, format(a));
      if (tail.kind === "diverges")
        refuse("divergent", "the integral test shows the series diverges");
      if (!tail.loose) {
        const I = tail.iv;
        const aN = this.#termIv(N, bits);
        const convex = soft(() => signOnRay(simplify(derivative(d1, n)), ctx) === sg, false);
        if (convex) {
          const half = quad1(a, n, env, new Rational2(BigInt(N)), new Rational2(BigInt(2 * N + 1), 2n), { tol: new Rational2(1n, 1n << BigInt(bits - 8)), bits }).iv;
          const lo = I.sub(aN.scale(HALF));
          const hi = I.sub(half);
          const iv = sg > 0 ? new Iv(lo.lo, hi.hi) : new Iv(hi.lo, lo.hi);
          return { iv, by: `integral bounds for a convex term: the tail lies between ∫ from ${N} to ∞ minus a(${N})/2 and ∫ from ${N} + 1/2 to ∞` };
        }
        const iv = sg > 0 ? new Iv(I.lo.subtract(aN.hi), I.hi) : new Iv(I.lo, I.hi.subtract(aN.lo));
        return { iv, by: `integral test bounds: the tail lies between ∫ from ${N + 1} to ∞ and ∫ from ${N} to ∞` };
      }
    }
    const ub = upperEnv(node, ctx);
    if (!decreasing(ub.e, ctx))
      refuse("larger-x", "the bound is not yet decreasing");
    if (!(ub.e.k.numerator < 0n || lt(ub.e.p, ONE3.negate()) || ub.e.p.equals(ONE3.negate()) && lt(ub.e.m, ONE3.negate())))
      refuse("undecided", "the bound on the terms is not summable");
    const U = tailUpper(ub, ctx);
    return { iv: new Iv(U.negate(), U), by: `comparison: |a(n)| is below a multiple of a summable power from n = ${N}, and the tail is below its integral` };
  }
  sum({ digits = 8, maxTerms = 8192 } = {}) {
    const bits = Math.max(96, bitsForDigits(digits) + 48);
    const d = this.#parts();
    const tol = tenTo5(digits);
    let best = null;
    let why = null;
    for (const N of NS) {
      if (N < this.from || N > maxTerms)
        continue;
      const ctx = rayContext(this.variable, this.#env, new Rational2(BigInt(N)), bits);
      let t;
      try {
        t = this.#tail(N, ctx, d, bits);
      } catch (e) {
        if (!(e instanceof AnalyticError))
          throw e;
        why = e;
        if (e.code === "divergent")
          break;
        continue;
      }
      best = { N, ...t };
      if (le(t.iv.width, tol))
        break;
    }
    if (!best) {
      const c = this.convergence();
      if (c.convergence === "divergent")
        return refuse("divergent", `the series diverges (${c.by} test: ${c.reason})`);
      return refuse("undecided", `no bound on the tail of the series was proven${why ? ` (${why.message})` : ""}`);
    }
    const partial = this.#partialIv(best.N, bits);
    const total = partial.add(best.iv);
    return { enclosure: RI(total), terms: best.N - this.from + 1, upTo: best.N, partial: partial.isPoint ? partial.lo : RI(partial), tail: RI(best.iv), by: best.by, met: le(total.width, tol) };
  }
}
var sum = (term, opts) => new Series(term, opts);

class PowerSeries {
  constructor(coefficient, { index = "n", from = 0, centre = 0, variable: x = "x" } = {}) {
    this.coefficientAst = readTerm(coefficient);
    this.index = index;
    this.from = from;
    this.centre = q9(centre);
    this.variable = x;
    Object.freeze(this);
  }
  toString() {
    const h = this.centre.numerator === 0n ? this.variable : `(${this.variable} - ${this.centre})`;
    return `sum of (${format(this.coefficientAst)})*${h}^${this.index} for ${this.index} from ${this.from}`;
  }
  coefficient(k, opts) {
    return new Sequence(this.coefficientAst, { variable: this.index }).term(k, opts);
  }
  radius({ digits = 20 } = {}) {
    const t = new Series(this.coefficientAst, { variable: this.index, from: this.from }).ratioTest({ digits });
    if (t.limit === undefined)
      return refuse("undecided", `the radius of convergence was not found: ${t.reason}`);
    if (t.limit === Infinity)
      return { radius: 0, limit: Infinity, by: "ratio" };
    if (t.limit.high.numerator === 0n)
      return { radius: Infinity, limit: t.limit, by: "ratio" };
    if (t.limit.low.numerator === 0n)
      return refuse("undecided", "the limit of |c(n+1)/c(n)| could not be told from 0");
    return { radius: new RationalInterval2(t.limit.high.reciprocal(), t.limit.low.reciprocal()), limit: t.limit, by: "ratio" };
  }
  at(x) {
    const h = q9(x).subtract(this.centre);
    return new Series(op("*", this.coefficientAst, op("^", num(h), v(this.index))), { variable: this.index, from: this.from });
  }
  interval(opts = {}) {
    const r = this.radius(opts);
    const c = this.centre;
    if (r.radius === Infinity)
      return { radius: Infinity, left: null, right: null, text: "(-inf, inf)" };
    if (r.radius === 0)
      return { radius: 0, left: null, right: null, text: `{${c}}` };
    if (!r.radius.low.equals(r.radius.high))
      return { radius: r.radius, left: null, right: null, text: `centre ${c}, radius about ${r.radius.low.toNumber()}; the ends were not examined because the radius is not an exact rational` };
    const R = r.radius.low;
    const end = (point) => ({ point, ...this.at(point).convergence(opts) });
    const left = end(c.subtract(R));
    const right = end(c.add(R));
    const closed = (e) => /convergent/.test(e.convergence) && e.convergence !== "undecided";
    const mark = (e, open, shut) => e.convergence === "undecided" ? "?" : closed(e) ? shut : open;
    return { radius: R, left, right, text: `${mark(left, "(", "[")}${left.point}, ${right.point}${mark(right, ")", "]")}` };
  }
  partial(N) {
    let ast = num(0);
    const h = this.centre.numerator === 0n ? v(this.variable) : op("-", v(this.variable), num(this.centre));
    for (let k = this.from;k <= N; k++) {
      const c = this.coefficient(k);
      if (!(c instanceof Rational2))
        refuse("not-exact", "partial(N) needs coefficients that are exact rationals");
      if (c.numerator !== 0n)
        ast = op("+", ast, k === 0 ? num(c) : op("*", num(c), op("^", h, num(k))));
    }
    return new AnalyticFunction(simplify(ast), { variable: this.variable });
  }
  value(x, opts) {
    return this.at(x).sum(opts);
  }
  derivative() {
    const n = v(this.index);
    const shifted = subst3(this.coefficientAst, this.index, op("+", n, num(1)));
    return new PowerSeries(simplify(op("*", op("+", n, num(1)), shifted)), { index: this.index, from: Math.max(0, this.from - 1), centre: this.centre, variable: this.variable });
  }
  integral() {
    const n = v(this.index);
    const shifted = subst3(this.coefficientAst, this.index, op("-", n, num(1)));
    return new PowerSeries(simplify(op("/", shifted, n)), { index: this.index, from: this.from + 1, centre: this.centre, variable: this.variable });
  }
}
var powerSeries = (coefficient, opts) => new PowerSeries(coefficient, opts);
function taylorRemainder(f, { about = 0, order = 4, on, variable: x = "x", digits = 10 } = {}) {
  if (!on)
    refuse("bad-arguments", "taylorRemainder needs on: [a, b]");
  const F = f instanceof AnalyticFunction ? f : new AnalyticFunction(f, { variable: x });
  const c = q9(about);
  const I = Iv.from([q9(on[0]), q9(on[1])]);
  const coefficients = F.taylor(c, order, { digits: digits + 10 });
  let d = F.ast;
  for (let k = 0;k <= order; k++)
    d = simplify(derivative(d, F.variable));
  const range = new AnalyticFunction(d, { variable: F.variable }).range(I.toRationalInterval(), { digits }).exact();
  const M = Iv.from(range).mag;
  const r = lt(c.subtract(I.lo).abs(), I.hi.subtract(c).abs()) ? I.hi.subtract(c).abs() : c.subtract(I.lo).abs();
  const bound = M.multiply(r.pow(order + 1)).divide(new Rational2(factorial(order + 1)));
  const h = c.numerator === 0n ? v(F.variable) : op("-", v(F.variable), num(c));
  let T = num(0);
  let slack = ZERO4;
  coefficients.forEach((iv, k) => {
    const mid = iv.low.add(iv.high).divide(TWO);
    T = op("+", T, k === 0 ? num(mid) : op("*", num(mid), op("^", h, num(k))));
    slack = slack.add(iv.high.subtract(iv.low).divide(TWO).multiply(r.pow(k)));
  });
  const diff = new AnalyticFunction(simplify(op("-", F.ast, T)), { variable: F.variable }).range(I.toRationalInterval(), { digits }).exact();
  const D = Iv.from(diff);
  const ends = [I.lo, I.hi].map((p) => soft(() => encloseAst(op("-", F.ast, T), { [F.variable]: Iv.point(p) }, bitsForDigits(digits) + 32).mig, ZERO4));
  const seen = ends.reduce((m, e) => gt(e, m) ? e : m, ZERO4);
  const actual = new RationalInterval2(gt(seen.subtract(slack), ZERO4) ? seen.subtract(slack) : ZERO4, D.mag.add(slack));
  return { coefficients, M: new RationalInterval2(Iv.from(range).mig, M), radius: r, bound, actual, holds: le(actual.low, bound) };
}
function foldPowers(ast, n) {
  if (ast.type !== "op" && ast.type !== "call")
    return ast;
  const args = ast.args.map((a) => foldPowers(a, n));
  if (ast.type === "op" && ast.op === "^") {
    const base = constantRational(args[0]);
    if (base !== null && base.equals(ONE3))
      return num(ONE3);
    if (base !== null && base.numerator === 0n) {
      const e = args[1];
      const k = e.type === "var" && e.name === n ? ONE3 : e.type === "op" && e.op === "*" && e.args[1]?.type === "var" && e.args[1].name === n ? constantRational(e.args[0]) : null;
      if (k !== null && gt(k, ZERO4))
        return num(ZERO4);
    }
  }
  const out = { ...ast, args };
  return args.every((a, i) => a === ast.args[i]) ? ast : simplify(out);
}

class FunctionSequence {
  constructor(term, { variable: x = "x", index = "n" } = {}) {
    this.ast = readTerm(term);
    this.variable = x;
    this.index = index;
    Object.freeze(this);
  }
  toString() {
    return format(this.ast);
  }
  member(n) {
    return new AnalyticFunction(simplify(subst3(this.ast, this.index, num(n))), { variable: this.variable });
  }
  pointwise(x, opts) {
    const term = foldPowers(simplify(subst3(this.ast, this.variable, num(q9(x)))), this.index);
    const lone = constantRational(term);
    if (lone !== null)
      return new RationalInterval2(lone, lone);
    return new Sequence(term, { variable: this.index }).limit(opts);
  }
  supDistance(n, interval, limit = "0", { digits = 8, samples = 33 } = {}) {
    const I = Iv.from([q9(interval[0]), q9(interval[1])]);
    const diff = simplify(op("-", subst3(this.ast, this.index, num(n)), toAst(limit)));
    const range = Iv.from(new AnalyticFunction(diff, { variable: this.variable }).range(I.toRationalInterval(), { digits }).exact());
    const bits = bitsForDigits(digits) + 24;
    let seen = ZERO4;
    for (let i = 0;i < samples; i++) {
      const p = I.lo.add(I.width.multiply(new Rational2(BigInt(i), BigInt(samples - 1))));
      const val = soft(() => encloseAst(diff, { [this.variable]: Iv.point(p) }, bits).mig, ZERO4);
      if (gt(val, seen))
        seen = val;
    }
    return new RationalInterval2(seen, range.mag);
  }
  uniform(interval, limit = "0", { ns = [1, 2, 4, 8, 16, 32], digits = 8 } = {}) {
    const I = Iv.from([q9(interval[0]), q9(interval[1])]);
    const table = ns.map((n) => ({ n, sup: soft(() => this.supDistance(n, interval, limit, { digits })) }));
    const bits = bitsForDigits(digits) + 32;
    const diff = simplify(op("-", this.ast, toAst(limit)));
    const decided = decideUniform(this, diff, I, digits);
    if (decided)
      return { ...decided, table };
    if (table.some((r) => r.sup === null))
      return { verdict: "undecided", table, reason: "the difference could not be bounded on the interval" };
    const proof = onRays(this.index, { [this.variable]: I }, bits, 0, (ctx, N) => {
      const node = nodeAt(diff, ctx);
      if (signE(node.e) >= 0)
        return;
      const ub = upperEnv(node, ctx);
      return { N, bound: envAt(ub, ctx) };
    }, [4, 8, 16, 32, 64, 128, 256, 1024, 4096]);
    if (proof)
      return { verdict: "uniform", table, reason: `for every x in the interval at once, |f_n(x) − f(x)| is below a bound that tends to 0 (it is at most ${proof.bound.toNumber().toPrecision(3)} from n = ${proof.N})`, from: proof.N };
    const last = table[table.length - 1].sup;
    const floor = table.reduce((m, r) => lt(r.sup.low, m) ? r.sup.low : m, table[0].sup.low);
    if (gt(floor, ZERO4) && ge(last.low, table[0].sup.low.divide(new Rational2(4n))))
      return { verdict: "not uniform so far", table, reason: `the supremum of |f_n − f| stays above ${floor.toNumber().toPrecision(3)} for every n tried; that is evidence against uniform convergence, not a proof for all n` };
    return { verdict: "undecided", table, reason: "the suprema in the table shrink, but no bound for every n was proven" };
  }
}
var functionSequence = (term, opts) => new FunctionSequence(term, opts);
var showValue = (L) => L === Infinity ? "∞" : L === -Infinity ? "-∞" : L instanceof Rational2 ? `${L}` : L.low.equals(L.high) ? `${L.low}` : `about ${L.low.add(L.high).divide(TWO).toNumber()}`;
var lowEnd = (L) => L === Infinity || L === -Infinity ? L : L instanceof Rational2 ? L : L.low;
var highEnd = (L) => L === Infinity || L === -Infinity ? L : L instanceof Rational2 ? L : L.high;
var below = (a, b) => a === b ? false : a === -Infinity || b === Infinity ? true : a === Infinity || b === -Infinity ? false : lt(a, b);
function compareValues(a, b) {
  if (below(highEnd(a), lowEnd(b)))
    return -1;
  if (below(highEnd(b), lowEnd(a)))
    return 1;
  const point = (L) => L === Infinity || L === -Infinity || L instanceof Rational2 || L.low.equals(L.high);
  if (point(a) && point(b))
    return 0;
  return null;
}
var tidyValue = (L) => L instanceof RationalInterval2 && L.low.equals(L.high) ? L.low : L;
function subsequencesOf(seq) {
  const n = seq.variable;
  const per = periodOf(seq.ast, n);
  if (per.period === null)
    refuse("undecided", per.blocker);
  const p = per.period;
  if (p === 1)
    return { period: 1, list: [{ residue: 0, period: 1, along: n, sequence: seq, index: (m) => m }] };
  const list = [];
  const mv = n === "m" ? "k" : "m";
  const rename = (t) => t.type === "var" ? t.name === n ? v(mv) : t : t.args ? { ...t, args: t.args.map(rename) } : t;
  for (let r = 0;r < p; r++) {
    const term = rename(alongResidue(seq.ast, n, p, r));
    const m0 = Math.ceil((seq.from - r) / p);
    list.push({
      residue: r,
      period: p,
      along: `${n} = ${p}${mv}${r ? ` + ${r}` : ""}`,
      sequence: new Sequence(term, { variable: mv, from: m0, params: seq.params }),
      index: (m) => p * m + r
    });
  }
  return { period: p, list };
}
function accumulation(seq, { digits = 20 } = {}) {
  const { period, list } = subsequencesOf(seq);
  if (period === 1) {
    const f = new AnalyticFunction(seq.ast, { variable: seq.variable, params: seq.params });
    const L = f.limit("inf", { digits });
    return { period, subsequences: [{ along: seq.variable, term: format(seq.ast), limit: L }], limsup: L, liminf: L, converges: true };
  }
  const subs = list.map((u) => ({ along: u.along, term: format(u.sequence.ast), limit: u.sequence.limit({ digits }) }));
  let hi = subs[0].limit;
  let lo = subs[0].limit;
  let converges = true;
  for (const u of subs.slice(1)) {
    const c = compareValues(u.limit, hi);
    if (c === null || compareValues(u.limit, lo) === null)
      refuse("undecided", `the limits along ${subs.map((x) => x.along).join(" and ")} are too close to tell apart at this precision`);
    if (c > 0)
      hi = u.limit;
    if (compareValues(u.limit, lo) < 0)
      lo = u.limit;
  }
  converges = compareValues(hi, lo) === 0;
  return { period, subsequences: subs, limsup: hi, liminf: lo, converges };
}
Sequence.prototype.accumulation = function(opts) {
  return accumulation(this, opts);
};
Sequence.prototype.limsup = function(opts) {
  return accumulation(this, opts).limsup;
};
Sequence.prototype.liminf = function(opts) {
  return accumulation(this, opts).liminf;
};
function extremeOfPlain(seq, sign, digits) {
  const mono = seq.monotone({ digits });
  const val = (k) => seq.term(k, { digits });
  const better = (a, b) => {
    const c = compareValues(a, b);
    if (c === null)
      refuse("precision", "two candidates for the extreme value are too close to tell apart");
    return sign > 0 ? c : -c;
  };
  if (mono.direction === "constant")
    return { value: val(seq.from), attained: true, at: seq.from, reason: "the sequence is constant" };
  const rising = mono.direction === "increasing" === sign > 0;
  let best;
  if (rising) {
    const L = seq.limit({ digits });
    best = { value: tidyValue(L), attained: false, at: null, reason: `the terms ${mono.direction === "increasing" ? "rise" : "fall"} for ${seq.variable} ≥ ${mono.from}, so they approach their limit ${showValue(L)} without reaching it` };
  } else {
    best = { value: val(mono.from), attained: true, at: mono.from, reason: `the terms ${mono.direction === "increasing" ? "rise" : "fall"} for ${seq.variable} ≥ ${mono.from}, so the term at ${seq.variable} = ${mono.from} is the ${sign > 0 ? "largest" : "smallest"} of them` };
  }
  for (let k = mono.from - 1;k >= seq.from; k--) {
    const t = val(k);
    const c = better(t, best.value);
    if (c > 0 || c === 0 && !best.attained)
      best = { value: t, attained: true, at: k, reason: `the term at ${seq.variable} = ${k} is ${sign > 0 ? "above" : "below"} every later term` };
  }
  return best;
}
function extremeOf(seq, sign, { digits = 20 } = {}) {
  const { period, list } = subsequencesOf(seq);
  let best = null;
  for (const u of list) {
    const e = extremeOfPlain(u.sequence, sign, digits);
    const cand = { ...e, at: e.at === null ? null : u.index(e.at), along: period > 1 ? u.along : undefined };
    if (best === null)
      best = cand;
    else {
      const c = compareValues(cand.value, best.value);
      if (c === null)
        refuse("precision", "two candidates for the extreme value are too close to tell apart");
      if ((sign > 0 ? c : -c) > 0 || c === 0 && cand.attained && !best.attained)
        best = cand;
    }
  }
  const out = { value: best.value, attained: best.attained, at: best.at, reason: period > 1 ? `along ${best.along}: ${best.reason}` : best.reason };
  if (out.value === Infinity || out.value === -Infinity)
    out.reason = `the terms are unbounded ${sign > 0 ? "above" : "below"}`;
  return out;
}
Sequence.prototype.supremum = function(opts) {
  return extremeOf(this, 1, opts);
};
Sequence.prototype.infimum = function(opts) {
  return extremeOf(this, -1, opts);
};
var memoBits = (f) => {
  const seen = new Map;
  return (bits) => {
    if (!seen.has(bits))
      seen.set(bits, f(bits));
    return seen.get(bits);
  };
};
function distanceAt(seq, k, L, bits) {
  const K = new Rational2(BigInt(k));
  const moving = (t) => t.type === "op" && t.op === "^" && depends4(t.args[1], seq.variable) || (t.args ? t.args.some(moving) : false);
  const exact = Object.keys(seq.params).length || k > 512 && moving(seq.ast) ? null : exactAt(seq.ast, seq.variable, K);
  let a = null;
  if (exact !== null)
    a = Iv.point(exact);
  else {
    try {
      a = encloseAst(seq.ast, { ...paramEnv2(seq.params), [seq.variable]: Iv.point(K) }, bits);
    } catch (err) {
      const ex = err instanceof AnalyticError ? exactAt(seq.ast, seq.variable, K) : null;
      if (ex === null)
        throw err;
      a = Iv.point(ex);
    }
  }
  const d = a.sub(L);
  return new Iv(d.mig, d.mag);
}
function closeAt(seq, k, L, e, digits) {
  for (let bits = bitsForDigits(digits) + 24;bits <= 4096; bits *= 2) {
    const d = distanceAt(seq, k, L(bits), bits);
    if (lt(d.hi, e))
      return true;
    if (ge(d.lo, e))
      return false;
  }
  return refuse("precision", `|a(${k}) − L| is too close to ε to decide`);
}
function thresholdPlain(seq, L, e, { digits, maxWalk }) {
  const n = seq.variable;
  const ok = (k) => closeAt(seq, k, L, e, digits);
  const mono = soft(() => seq.monotone({ digits }));
  if (mono && mono.direction === "constant")
    return { N: seq.from, least: true, method: "constant", detail: "the sequence is constant" };
  if (mono) {
    const M = mono.from;
    let hi = M;
    let lo = M - 1;
    for (let step = 1;!ok(hi); step *= 2) {
      lo = hi;
      hi += step;
      if (hi > 2 ** 52)
        refuse("budget", "no index was found where the terms are within ε of the limit");
    }
    while (hi - lo > 1 && lo >= M) {
      const mid = Math.floor((lo + hi) / 2);
      if (ok(mid))
        hi = mid;
      else
        lo = mid;
    }
    let N = hi;
    if (N === M)
      for (let k = M - 1;k >= seq.from && ok(k); k--)
        N = k;
    return {
      N,
      least: true,
      method: "monotone tail",
      monotone: mono,
      detail: `the terms ${mono.direction === "increasing" ? "rise" : "fall"} to the limit for ${n} ≥ ${M}, so |a(${n}) − L| never grows from there; it is below ε at ${n} = ${N}${N > seq.from ? ` and not at ${n} = ${N - 1}` : ""}`
    };
  }
  const bits = bitsForDigits(digits) + 24;
  const diff = op("-", seq.ast, v("__limit"));
  const env = { ...paramEnv2(seq.params), __limit: L(bits) };
  const dom = onRays(n, env, bits, seq.from, (ctx, X) => {
    const node = nodeAt(diff, ctx);
    const ub = !node.osc && node.r && node.L.mag.numerator === 0n ? { C: node.r.C, e: addE(node.e, node.r.e) } : upperEnv(node, ctx);
    if (signE(ub.e) >= 0 || !decreasing(ub.e, ctx))
      return;
    envAt(ub, ctx);
    return { X, ub };
  }, [4, 8, ...NS]);
  if (!dom)
    refuse("undecided", `no bound on |a(${n}) − L| that tends to 0 was proven`);
  const boundAt = (k) => envAt(dom.ub, rayContext(n, env, new Rational2(BigInt(k)), bits));
  let hi = dom.X;
  let lo = dom.X - 1;
  for (let step = 1;!lt(boundAt(hi), e); step *= 2) {
    lo = hi;
    hi += step;
    if (hi > 2 ** 52)
      refuse("budget", "the dominating sequence stays above ε for every index tried");
  }
  while (hi - lo > 1 && lo >= dom.X) {
    const mid = Math.floor((lo + hi) / 2);
    if (lt(boundAt(mid), e))
      hi = mid;
    else
      lo = mid;
  }
  let N = hi;
  let least = false;
  for (let steps = 0;steps <= maxWalk; steps++) {
    if (N === seq.from) {
      least = true;
      break;
    }
    if (!ok(N - 1)) {
      least = true;
      break;
    }
    N -= 1;
  }
  const { C, e: E } = dom.ub;
  const parts = [];
  if (E.k.numerator !== 0n)
    parts.push(`e^(${E.k}·${n})`);
  if (E.p.numerator !== 0n)
    parts.push(`${n}^(${E.p})`);
  if (E.m.numerator !== 0n)
    parts.push(`(log ${n})^(${E.m})`);
  const text = `${C.toNumber().toPrecision(4)}·${parts.join("·")}`;
  return {
    N,
    least,
    method: "dominating sequence",
    bound: { C, exponents: E, from: dom.X, text, belowEpsilonFrom: hi },
    detail: `|a(${n}) − L| ≤ ${text} for ${n} ≥ ${dom.X}, which decreases and is below ε from ${n} = ${hi}; the terms before that were checked one by one${least ? `, and ${N > seq.from ? `the term at ${n} = ${N - 1} is not within ε` : "all of them are within ε"}` : ` back to ${n} = ${N}`}`
  };
}
Sequence.prototype.nFor = function(eps, { limit, digits = 20, maxWalk = 200000 } = {}) {
  const e = q9(eps);
  if (e.numerator <= 0n)
    refuse("bad-argument", "ε must be positive");
  const found = this.limit({ digits: Math.max(digits, 30) });
  if (found === Infinity || found === -Infinity)
    refuse("no-limit", "the sequence is unbounded, so no N exists for any ε");
  let L = memoBits((bits) => bits <= bitsForDigits(Math.max(digits, 30)) ? Iv.from(found) : Iv.from(this.limit({ digits: Math.ceil(bits / 3) })));
  let limitText = showValue(found);
  if (limit !== undefined) {
    const ast = toAst(typeof limit === "number" ? String(limit) : limit instanceof Rational2 ? num(limit) : limit);
    const given = (bits) => encloseAst(ast, {}, bits);
    const g = given(bitsForDigits(digits) + 24);
    const f = Iv.from(found);
    if (lt(g.hi, f.lo) || gt(g.lo, f.hi))
      refuse("bad-argument", `${format(ast)} is not the limit, which is ${limitText}`);
    L = memoBits(given);
    limitText = format(ast);
  }
  const { period, list } = subsequencesOf(this);
  const parts = list.map((u) => ({ u, t: thresholdPlain(u.sequence, L, e, { digits, maxWalk }) }));
  let N = this.from;
  let least = true;
  for (const { u, t } of parts) {
    if (!t.least)
      least = false;
    if (t.N > u.sequence.from || !t.least)
      N = Math.max(N, u.index(t.N - 1) + 1);
  }
  if (period > 1 && least) {}
  const method = parts.map((x) => x.t.method).every((m) => m === parts[0].t.method) ? parts[0].t.method : "mixed";
  const reason = period === 1 ? parts[0].t.detail : parts.map((x) => `along ${x.u.along}: ${x.t.detail}`).join("; ");
  const certificate = Object.freeze({
    kind: "N for ε",
    claim: `|a(${this.variable}) − L| < ε for every ${this.variable} ≥ N`,
    term: format(this.ast),
    variable: this.variable,
    from: this.from,
    params: this.params,
    limit: limitText,
    epsilon: e,
    N,
    least,
    parts: parts.map((x) => ({ along: x.u.along, period: x.u.period, residue: x.u.residue, term: format(x.u.sequence.ast), variable: x.u.sequence.variable, from: x.u.sequence.from, N: x.t.N, method: x.t.method, monotone: x.t.monotone ?? null, bound: x.t.bound ?? null }))
  });
  return { N, least, limit: tidyValue(found), epsilon: e, method, reason, certificate };
};
function verifySequenceCertificate(cert) {
  const checks = [];
  const note = (check, ok) => checks.push({ check, ok: !!ok });
  const seq = new Sequence(cert.term, { variable: cert.variable, from: cert.from, params: cert.params });
  const digits = 40;
  const limAst = soft(() => toAst(cert.limit));
  const found = seq.limit({ digits });
  const L = memoBits((bits) => limAst && !/^about/.test(cert.limit) ? encloseAst(limAst, {}, bits) : bits <= bitsForDigits(digits) ? Iv.from(found) : Iv.from(seq.limit({ digits: Math.ceil(bits / 3) })));
  note("the limit agrees with the one found afresh", !lt(L(160).hi, Iv.from(found).lo) && !gt(L(160).lo, Iv.from(found).hi));
  const e = cert.epsilon;
  const ok = (k) => closeAt(seq, k, L, e, digits);
  note(`|a(${cert.N}) − L| < ε`, ok(cert.N));
  if (cert.least && cert.N > cert.from)
    note(`|a(${cert.N - 1}) − L| ≥ ε, so N is least`, !ok(cert.N - 1));
  const classes = soft(() => subsequencesOf(seq));
  const parts = Array.isArray(cert.parts) ? cert.parts : [];
  const bound = classes !== null && parts.length === classes.list.length && classes.list.every((u) => parts.some((p) => p.period === u.period && p.residue === u.residue && p.from === u.sequence.from && p.term === format(u.sequence.ast)));
  note(classes && classes.period > 1 ? `the parts are the ${classes.period} subsequences n = ${classes.period}m + r of the sequence` : "the part is the sequence itself", bound);
  let tailStart = cert.N;
  let covered = bound;
  for (const part of parts) {
    const pv = part.variable ?? cert.variable;
    const sub = new Sequence(part.term, { variable: pv, from: part.from, params: cert.params });
    const index = (m) => part.period * m + part.residue;
    let T = null;
    if (part.method === "constant")
      T = part.from;
    else if (part.method === "monotone tail" && part.monotone)
      T = Math.max(part.from, part.N, part.monotone.from);
    else if (part.method === "dominating sequence" && part.bound)
      T = Math.max(part.from, part.bound.from, part.bound.belowEpsilonFrom);
    if (T === null || !Number.isSafeInteger(T))
      covered = false;
    else {
      const okT = soft(() => closeAt(sub, T, L, e, digits), false);
      if (!okT)
        covered = false;
      tailStart = Math.max(tailStart, index(T));
    }
    if (part.method === "constant") {
      const again = soft(() => sub.monotone({ digits }));
      note(`along ${part.along}: the terms are constant`, again && again.direction === "constant");
    } else if (part.method === "monotone tail") {
      const again = soft(() => sub.monotone({ digits }));
      note(`along ${part.along}: the tail is ${part.monotone.direction} from ${part.monotone.from}`, again && again.direction === part.monotone.direction && again.from <= part.monotone.from);
    } else if (part.method === "dominating sequence") {
      const { C, exponents: E, from: X, belowEpsilonFrom: B } = part.bound;
      const bits = 200;
      const env = paramEnv2(cert.params);
      const boundAt = (k) => envAt({ C, e: E }, rayContext(pv, env, new Rational2(BigInt(k)), bits));
      note(`along ${part.along}: the dominating sequence decays`, signE(E) < 0 && decreasing(E, rayContext(pv, env, new Rational2(BigInt(X)), bits)));
      note(`along ${part.along}: it is below ε at ${B}`, lt(boundAt(B), e));
      let dominated = true;
      for (let k = X, i = 0;i < 40 && k <= 1e5; i++, k = Math.ceil(k * 1.5) + 1) {
        const d = soft(() => distanceAt(sub, k, L(bits), bits));
        if (d && gt(d.lo, boundAt(k)))
          dominated = false;
      }
      note(`along ${part.along}: the terms stay under it at sampled indices`, dominated);
    }
  }
  const gap = tailStart - cert.N;
  let between = covered && Number.isSafeInteger(gap) && gap <= 200000;
  for (let k = cert.N;between && k < tailStart; k++)
    if (!soft(() => ok(k), false))
      between = false;
  note(gap > 0 ? `|a(n) − L| < ε at each of the ${gap} indices from ${cert.N} to ${tailStart - 1}, before the tail arguments take over at ${tailStart}` : `the tail arguments cover every n ≥ ${cert.N}`, between);
  let later = true;
  let tried = 0;
  for (let k = cert.N, i = 0;i < 60; i++, k = i < 30 ? k + 1 : Math.ceil(k * 1.7) + 1) {
    if (k > Math.max(1e5, 2 * cert.N))
      break;
    const good = soft(() => ok(k), null);
    if (good === null)
      break;
    tried++;
    if (!good)
      later = false;
  }
  note(`the inequality holds at ${tried} later indices`, later && tried > 0);
  return { valid: checks.every((c) => c.ok), checks };
}
function limitOfTree(term, n, digits) {
  const folded = foldPowers(simplify(term), n);
  const lone = constantRational(folded);
  if (lone !== null)
    return new RationalInterval2(lone, lone);
  return soft(() => new Sequence(folded, { variable: n }).limit({ digits }));
}
var isZeroLimit = (L) => L instanceof RationalInterval2 && L.low.numerator === 0n && L.high.numerator === 0n;
var awayFromZero = (L) => L === Infinity || L === -Infinity || L instanceof RationalInterval2 && (gt(L.low, ZERO4) || lt(L.high, ZERO4));
function decideUniform(fs, diff, I, digits) {
  const [x, n] = [fs.variable, fs.index];
  const [a, b] = [I.lo, I.hi];
  const at = (p) => subst3(diff, x, typeof p === "object" && p.type ? p : num(p));
  const showL = (L) => showValue(L);
  const dx = soft(() => simplify(derivative(diff, x)));
  if (dx) {
    for (const n0 of [1, 2, 4, 16]) {
      const env = { [x]: [a, b], [n]: [new Rational2(BigInt(n0)), UNBOUNDED2] };
      const s = weakSign(dx, env);
      if (!s || !definedOn(diff, env))
        continue;
      const [La, Lb] = [limitOfTree(at(a), n, digits), limitOfTree(at(b), n, digits)];
      if (La === null || Lb === null)
        break;
      const sup = `sup |f_n − f| on [${a}, ${b}] is the larger of |f_n − f| at ${x} = ${a} and at ${x} = ${b}, because f_n − f is ${s > 0 ? "increasing" : "decreasing"} in ${x} there for every ${n} ≥ ${n0}`;
      if (isZeroLimit(La) && isZeroLimit(Lb))
        return { verdict: "uniform", method: "monotone in x", from: n0, reason: `${sup}; both end values tend to 0` };
      const bad = awayFromZero(La) ? [a, La] : awayFromZero(Lb) ? [b, Lb] : null;
      if (bad)
        return { verdict: "not uniform", method: "monotone in x", from: n0, witness: { x: `${bad[0]}`, limit: bad[1] }, reason: `${sup}; at ${x} = ${bad[0]} it tends to ${showL(bad[1])}, not 0, so the sup does not tend to 0 (on the interval without that end the sup is the same, by continuity)` };
      break;
    }
  }
  const bits = bitsForDigits(digits) + 32;
  const proof = soft(() => onRays(n, { [x]: I }, bits, 0, (ctx, N) => {
    const node = nodeAt(diff, ctx);
    if (signE(node.e) >= 0)
      return;
    const ub = upperEnv(node, ctx);
    return { N, bound: envAt(ub, ctx) };
  }, [4, 8, 16, 32, 64, 128, 256, 1024, 4096]));
  if (proof)
    return { verdict: "uniform", method: "uniform bound", from: proof.N, reason: `for every x in the interval at once, |f_n(x) − f(x)| is below a bound that tends to 0 (it is at most ${proof.bound.toNumber().toPrecision(3)} from n = ${proof.N})` };
  const N = v(n);
  const w = I.width;
  const moving = [];
  for (const c of [ONE3, TWO, HALF]) {
    const step = op("/", num(c.multiply(w)), N);
    moving.push({ tree: op("-", num(b), step), text: `${b} − ${c.multiply(w)}/${n}` });
    moving.push({ tree: op("+", num(a), step), text: a.numerator === 0n ? `${c.multiply(w)}/${n}` : `${a} + ${c.multiply(w)}/${n}` });
  }
  if (le(a, ZERO4) && gt(b, ZERO4))
    for (const c of [ONE3, TWO, HALF])
      moving.push({ tree: op("/", num(c), N), text: `${c}/${n}` });
  for (const cand of moving) {
    const L = limitOfTree(simplify(at(cand.tree)), n, digits);
    if (L !== null && awayFromZero(L))
      return { verdict: "not uniform", method: "witness", witness: { x: cand.text, limit: L }, reason: `at ${x} = ${cand.text}, which lies in the interval for large ${n}, f_n − f tends to ${showL(L)}, not 0; so sup |f_n − f| does not tend to 0` };
  }
  return null;
}
// ../../shelf/analytic/src/theorems.js
var A2 = (x) => typeof x === "number" ? num(toRational(x)) : typeof x === "bigint" || x instanceof Rational2 ? num(toQ(x)) : toAst(x);
var subst4 = (ast, map) => {
  if (ast.type === "var")
    return map[ast.name] ?? ast;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => subst4(a, map)) };
  return ast;
};
var D = (ast, name) => simplify(derivative(ast, name));
var add4 = (a, b) => op("+", a, b);
var sub3 = (a, b) => op("-", a, b);
var mul4 = (a, b) => op("*", a, b);
var isZero4 = (ast) => {
  const c = constantRational(simplify(ast));
  return c !== null && c.numerator === 0n;
};
var meet = (a, b) => {
  const lo = gt(a.low, b.low) ? a.low : b.low;
  const hi = lt(a.high, b.high) ? a.high : b.high;
  return gt(lo, hi) ? null : new RationalInterval2(lo, hi);
};
var total = (ivs) => {
  let s = Iv.point(ZERO4);
  for (const iv of ivs)
    s = s.add(Iv.from(iv));
  return s.toRationalInterval();
};
var bounds = (region, names) => names.map((name) => {
  const b = region[name];
  if (!Array.isArray(b) || b.length !== 2)
    refuse("bad-region", `the region needs ${name}: [low, high]`);
  return [A2(b[0]), A2(b[1])];
});
var fmtRegion = (names, bs) => Object.fromEntries(names.map((name, i) => [name, bs[i].map((b) => constantRational(b) ?? format(b))]));
var T = v("t");
var along = (from, to) => simplify(add4(from, mul4(sub3(to, from), T)));
var report = (statement, left, right) => {
  const overlap = meet(left.value, right.value);
  return { statement, left, right, agree: overlap !== null, overlap };
};
function sides(names, bs) {
  const [u, v] = names;
  const [[a, b], [lo, hi]] = bs;
  const at = (g, x) => simplify(subst4(g, { [u]: x }));
  const out = [];
  const bottomU = along(a, b);
  out.push({ name: `${v} = ${format(lo)}`, u: bottomU, v: at(lo, bottomU) });
  out.push({ name: `${u} = ${format(b)}`, u: b, v: along(at(lo, b), at(hi, b)) });
  const topU = along(b, a);
  out.push({ name: `${v} = ${format(hi)}, backwards`, u: topU, v: at(hi, topU) });
  out.push({ name: `${u} = ${format(a)}, downwards`, u: a, v: along(at(hi, a), at(lo, a)) });
  return out.filter((s) => !(isZero4(D(s.u, "t")) && isZero4(D(s.v, "t"))));
}
function greens(F, variables, region, opts = {}) {
  if (F.length !== 2 || variables.length !== 2)
    refuse("bad-dimension", "Green's theorem needs two components and two variables");
  const [x, y] = variables;
  const bs = bounds(region, variables);
  const digits = opts.digits ?? 8;
  const [P, Q] = F.map(A2);
  const G = opts.flux ? [op("neg", Q), P] : [P, Q];
  const pieces = sides(variables, bs).map((s) => ({
    side: s.name,
    curve: { [x]: format(s.u), [y]: format(s.v) },
    value: lineIntegral(G, variables, { [x]: format(s.u), [y]: format(s.v) }, [0, 1], { digits: digits + 1 }).exact()
  }));
  const inside = opts.flux ? divergence([P, Q], variables) : curl([P, Q], variables);
  const double = inside.integral(fmtRegion(variables, bs), { digits }).exact();
  return report(opts.flux ? "∮ F·n ds = ∬ div F dA" : "∮ P dx + Q dy = ∬ (∂Q/∂x − ∂P/∂y) dA", { name: opts.flux ? "flux out through the boundary" : "circulation around the boundary", value: total(pieces.map((p) => p.value)), pieces }, { name: opts.flux ? "integral of the divergence" : "integral of the curl", integrand: inside, value: double });
}
function stokes(F, variables, surface, parameters, region, opts = {}) {
  if (F.length !== 3 || variables.length !== 3 || parameters.length !== 2)
    refuse("bad-dimension", "Stokes' theorem needs three components, three variables and two parameters");
  const digits = opts.digits ?? 6;
  const bs = bounds(region, parameters);
  const r = variables.map((name) => A2(surface[name]));
  const pieces = sides(parameters, bs).map((s) => {
    const curve = Object.fromEntries(variables.map((name, i) => [name, format(simplify(subst4(r[i], { [parameters[0]]: s.u, [parameters[1]]: s.v })))]));
    return { side: s.name, curve, value: lineIntegral(F.map(A2), variables, curve, [0, 1], { digits: digits + 1 }).exact() };
  });
  const C = curl(F.map(A2), variables);
  const ru = r.map((c) => D(c, parameters[0]));
  const rv = r.map((c) => D(c, parameters[1]));
  const normal = [sub3(mul4(ru[1], rv[2]), mul4(ru[2], rv[1])), sub3(mul4(ru[2], rv[0]), mul4(ru[0], rv[2])), sub3(mul4(ru[0], rv[1]), mul4(ru[1], rv[0]))].map(simplify);
  const onSurface = Object.fromEntries(variables.map((name, i) => [name, r[i]]));
  const integrand = simplify(C.map((c, i) => mul4(subst4(c.ast, onSurface), normal[i])).reduce(add4));
  const flux = new ScalarField(integrand, parameters).integral(fmtRegion(parameters, bs), { digits }).exact();
  return report("∮ F·dr = ∬ (curl F)·n dS", { name: "circulation around the boundary", value: total(pieces.map((p) => p.value)), pieces }, { name: "flux of the curl through the surface", curl: C, normal: normal.map(format), integrand: format(integrand), value: flux });
}
function divergenceTheorem(F, variables, solid, opts = {}) {
  if (F.length !== 3 || variables.length !== 3)
    refuse("bad-dimension", "the divergence theorem needs three components and three variables");
  const digits = opts.digits ?? 5;
  const [x, y, z] = variables;
  const bs = bounds(solid, variables);
  const [[a, b], [c, d], [e, f]] = bs;
  const Fa = F.map(A2);
  const pieces = [];
  const face = (name, names, at, normal, region) => {
    const integrand = simplify(Fa.map((comp, i) => mul4(subst4(comp, at), normal[i])).reduce(add4));
    const flat = isZero4(sub3(region[1][1], region[1][0])) || isZero4(sub3(region[0][1], region[0][0]));
    const value = flat || isZero4(integrand) ? new RationalInterval2(ZERO4, ZERO4) : new ScalarField(integrand, names).integral(fmtRegion(names, region), { digits: digits + 1 }).exact();
    pieces.push({ face: name, integrand: format(integrand), value });
  };
  if (opts.surface) {
    for (const piece of opts.surface) {
      const ps = piece.parameters;
      const r = variables.map((name) => A2(piece.r[name]));
      const ru = r.map((comp) => D(comp, ps[0]));
      const rv = r.map((comp) => D(comp, ps[1]));
      const s = num(piece.orientation === -1 ? -1 : 1);
      const normal = [sub3(mul4(ru[1], rv[2]), mul4(ru[2], rv[1])), sub3(mul4(ru[2], rv[0]), mul4(ru[0], rv[2])), sub3(mul4(ru[0], rv[1]), mul4(ru[1], rv[0]))].map((n) => simplify(mul4(s, n)));
      face(piece.name ?? `piece ${pieces.length + 1}`, ps, Object.fromEntries(variables.map((name, i) => [name, r[i]])), normal, bounds(piece.region, ps));
    }
  } else {
    const one = num(1);
    const zero = num(0);
    const neg = (t) => simplify(op("neg", t));
    const onY = (g, yv) => simplify(subst4(g, { [y]: yv }));
    const onX = (g, xv) => simplify(subst4(g, { [x]: xv }));
    face(`top, ${z} = ${format(f)}`, [x, y], { [z]: f }, [neg(D(f, x)), neg(D(f, y)), one], [[a, b], [c, d]]);
    face(`bottom, ${z} = ${format(e)}`, [x, y], { [z]: e }, [D(e, x), D(e, y), num(-1)], [[a, b], [c, d]]);
    face(`wall ${y} = ${format(d)}`, [x, z], { [y]: d }, [neg(D(d, x)), one, zero], [[a, b], [onY(e, d), onY(f, d)]]);
    face(`wall ${y} = ${format(c)}`, [x, z], { [y]: c }, [D(c, x), num(-1), zero], [[a, b], [onY(e, c), onY(f, c)]]);
    face(`wall ${x} = ${format(b)}`, [y, z], { [x]: b }, [one, zero, zero], [[onX(c, b), onX(d, b)], [onX(e, b), onX(f, b)]]);
    face(`wall ${x} = ${format(a)}`, [y, z], { [x]: a }, [num(-1), zero, zero], [[onX(c, a), onX(d, a)], [onX(e, a), onX(f, a)]]);
  }
  const div = divergence(Fa, variables);
  const inside = isZero4(div.ast) ? new RationalInterval2(ZERO4, ZERO4) : div.integral(fmtRegion(variables, bs), { digits }).exact();
  return report("∯ F·n dS = ∭ div F dV", { name: "flux out through the surface", value: total(pieces.map((p) => p.value)), pieces }, { name: "integral of the divergence", integrand: div, value: inside });
}
function changeOfVariables(f, variables, map, newVariables, region, opts = {}) {
  const n = variables.length;
  if (newVariables.length !== n || n !== 2 && n !== 3)
    refuse("bad-dimension", "change of variables is for two or three variables, with as many new ones");
  const digits = opts.digits ?? 8;
  const Tm = variables.map((name) => A2(map[name]));
  const J = Tm.map((row) => newVariables.map((u) => D(row, u)));
  const det = tidy3(simplify(n === 2 ? sub3(mul4(J[0][0], J[1][1]), mul4(J[0][1], J[1][0])) : add4(sub3(mul4(J[0][0], sub3(mul4(J[1][1], J[2][2]), mul4(J[1][2], J[2][1]))), mul4(J[0][1], sub3(mul4(J[1][0], J[2][2]), mul4(J[1][2], J[2][0])))), mul4(J[0][2], sub3(mul4(J[1][0], J[2][1]), mul4(J[1][1], J[2][0]))))), newVariables);
  const bs = bounds(region, newVariables);
  const S = fmtRegion(newVariables, bs);
  let sign = 0;
  try {
    const range = new ScalarField(det, newVariables).range(S, { digits: 4 }).exact();
    sign = range.low.numerator >= 0n ? 1 : range.high.numerator <= 0n ? -1 : 0;
  } catch (e) {
    if (!(e instanceof AnalyticError))
      throw e;
  }
  const factor = simplify(sign > 0 ? det : sign < 0 ? op("neg", det) : call("abs", det));
  const integrand = simplify(mul4(tidy3(subst4(A2(f), Object.fromEntries(variables.map((name, i) => [name, Tm[i]]))), newVariables), factor));
  const value = new ScalarField(integrand, newVariables).integral(S, { digits }).exact();
  const out = {
    jacobian: J.map((row) => row.map(format)),
    determinant: format(det),
    sign: sign > 0 ? "positive on the region" : sign < 0 ? "negative on the region" : "not of one sign on the region: the absolute value is kept",
    factor: format(factor),
    integrand: format(integrand),
    value
  };
  if (opts.original) {
    out.direct = field(A2(f), variables).integral(opts.original, { digits: opts.directDigits ?? Math.min(digits, 5) }).exact();
    out.overlap = meet(out.direct, value);
    out.agree = out.overlap !== null;
  }
  return out;
}
function polyOf(ast, names) {
  const k = (e) => e.join(",");
  const one = (e) => new Map([[k(e), ONE3]]);
  const zeroE = names.map(() => 0);
  const addP = (p, r, s = ONE3) => {
    const out = new Map(p);
    for (const [key, c] of r) {
      const t = (out.get(key) ?? ZERO4).add(c.multiply(s));
      if (t.numerator === 0n)
        out.delete(key);
      else
        out.set(key, t);
    }
    return out;
  };
  const mulP = (p, r) => {
    let out = new Map;
    for (const [k1, c1] of p)
      for (const [k2, c2] of r) {
        const e1 = k1.split(",").map(Number);
        const e2 = k2.split(",").map(Number);
        out = addP(out, new Map([[k(e1.map((x, i) => x + e2[i])), c1.multiply(c2)]]));
      }
    return out;
  };
  const go = (t) => {
    if (t.type === "num")
      return t.value.numerator === 0n ? new Map : new Map([[k(zeroE), t.value]]);
    if (t.type === "var") {
      const i = names.indexOf(t.name);
      return i < 0 ? null : one(zeroE.map((_, j) => j === i ? 1 : 0));
    }
    if (t.type !== "op")
      return null;
    const a = t.args.map(go);
    if (a.some((p) => p === null))
      return null;
    switch (t.op) {
      case "+":
        return addP(a[0], a[1]);
      case "-":
        return addP(a[0], a[1], ONE3.negate());
      case "neg":
        return addP(new Map, a[0], ONE3.negate());
      case "*":
        return mulP(a[0], a[1]);
      case "/": {
        const c = constantRational(t.args[1]);
        return c === null || c.numerator === 0n ? null : addP(new Map, a[0], c.reciprocal());
      }
      case "^": {
        const c = constantRational(t.args[1]);
        if (c === null || c.denominator !== 1n || c.numerator < 0n || c.numerator > 40n)
          return null;
        let out = one(zeroE);
        for (let i = 0n;i < c.numerator; i++)
          out = mulP(out, a[0]);
        return out;
      }
    }
    return null;
  };
  return go(ast);
}
function polyAst4(p, names) {
  const terms = [...p].sort((s, t) => s[0] < t[0] ? 1 : -1).map(([key, c]) => {
    const e = key.split(",").map(Number);
    let m = null;
    e.forEach((d, i) => {
      if (!d)
        return;
      const f = d === 1 ? v(names[i]) : op("^", v(names[i]), num(d));
      m = m ? mul4(m, f) : f;
    });
    return m === null ? num(c) : c.equals(ONE3) ? m : mul4(num(c), m);
  });
  return terms.length ? simplify(terms.reduce(add4)) : num(0);
}
function kernelPoly(ast, variables) {
  const kernels = new Map;
  const hide = (t) => {
    if (t.type === "call") {
      const key = format(t);
      if (!kernels.has(key))
        kernels.set(key, { name: `k${kernels.size}_`, tree: t });
      return v(kernels.get(key).name);
    }
    return t.args ? { ...t, args: t.args.map(hide) } : t;
  };
  const hidden = hide(ast);
  const names = [...variables, ...[...kernels.values()].map((k) => k.name)];
  const poly = polyOf(hidden, names);
  const back = Object.fromEntries([...kernels.values()].map((k) => [k.name, k.tree]));
  return poly && { poly, names, back, kernels };
}
function vanishes(ast, variables) {
  if (isZero4(ast))
    return true;
  const k = kernelPoly(ast, variables);
  return k !== null && k.poly.size === 0;
}
function tidy3(ast, variables) {
  const k = kernelPoly(ast, variables);
  if (!k)
    return ast;
  let p = k.poly;
  for (const [key, { name, tree }] of k.kernels) {
    if (tree.name !== "sin")
      continue;
    const cosKey = format(call("cos", tree.args[0]));
    if (!k.kernels.has(cosKey))
      continue;
    const si = k.names.indexOf(name);
    const ci = k.names.indexOf(k.kernels.get(cosKey).name);
    for (let guard = 0;guard < 64; guard++) {
      const big = [...p].find(([m]) => Number(m.split(",")[si]) >= 2);
      if (!big)
        break;
      const [m, c] = big;
      const e = m.split(",").map(Number);
      p = new Map(p);
      p.delete(m);
      const put = (ee, cc) => {
        const kk = ee.join(",");
        const t = (p.get(kk) ?? ZERO4).add(cc);
        if (t.numerator === 0n)
          p.delete(kk);
        else
          p.set(kk, t);
      };
      e[si] -= 2;
      put(e, c);
      const e2 = [...e];
      e2[ci] += 2;
      put(e2, c.negate());
    }
  }
  return simplify(subst4(polyAst4(p, k.names), k.back));
}
function potential(F, variables, opts = {}) {
  const n = variables.length;
  if (F.length !== n || n !== 2 && n !== 3)
    refuse("bad-dimension", "a potential is looked for in two or three variables");
  const Fa = F.map(A2);
  const C = n === 2 ? [curl(Fa, variables)] : curl(Fa, variables);
  const zero = C.every((c) => vanishes(c.ast, variables));
  let witness = null;
  if (!zero) {
    const bits = bitsForDigits(opts.digits ?? 10) + 16;
    outer:
      for (const base of [[1, 2, 3], [1, 1, 1], [-1, 2, 1], [2, -3, 1], [1, 3, -2]]) {
        const env = Object.fromEntries(variables.map((name, i) => [name, Iv.point(new Rational2(BigInt(base[i]), 2n))]));
        for (const c of C) {
          try {
            const val = encloseAst(c.ast, env, bits);
            if (!val.containsZero()) {
              witness = { point: Object.fromEntries(variables.map((name, i) => [name, new Rational2(BigInt(base[i]), 2n)])), curl: val.toRationalInterval() };
              break outer;
            }
          } catch (e) {
            if (!(e instanceof AnalyticError))
              throw e;
          }
        }
      }
  }
  const conservative = zero ? true : witness ? false : null;
  let phi = null;
  let check = null;
  if (zero) {
    const ps = Fa.map((c) => polyOf(c, variables));
    if (ps.every((p) => p !== null)) {
      const out = new Map;
      ps.forEach((p, i) => {
        for (const [key, c] of p) {
          const e = key.split(",").map(Number);
          const deg = e.reduce((s, d) => s + d, 0);
          e[i] += 1;
          const k2 = e.join(",");
          const t = (out.get(k2) ?? ZERO4).add(c.divide(new Rational2(BigInt(deg + 1))));
          if (t.numerator === 0n)
            out.delete(k2);
          else
            out.set(k2, t);
        }
      });
      phi = polyAst4(out, variables);
      check = variables.map((name, i) => format(simplify(polyAst4(polyOf(sub3(D(phi, name), Fa[i]), variables), variables))));
    }
  }
  return {
    conservative,
    curl: C.map((c) => format(c.ast)),
    witness,
    potential: phi ? field(phi, variables) : null,
    check,
    value(p, from = variables.map(() => 0), o = {}) {
      const P = p.map((c) => A2(c));
      const O = from.map((c) => A2(c));
      const curve = Object.fromEntries(variables.map((name, i) => [name, format(along(O[i], P[i]))]));
      return lineIntegral(Fa, variables, curve, [0, 1], { digits: o.digits ?? 10 }).exact();
    }
  };
}
function lagrange(f, constraint, variables, box, opts = {}) {
  const lam = opts.multiplierName ?? "lambda_";
  const g = A2(constraint);
  const L = simplify(sub3(A2(f), mul4(v(lam), g)));
  for (const name of freeVariables(L))
    if (name !== lam && !variables.includes(name))
      refuse("unbound", `${name} is not one of the variables`);
  const names = [...variables, lam];
  const region = { ...box, [lam]: opts.multiplier ?? [-16, 16] };
  const found = new ScalarField(L, names).criticalPoints(region, { digits: opts.digits ?? 10, ...opts.maxBoxes ? { maxBoxes: opts.maxBoxes } : {} }).exact();
  const candidates = found.map((p) => ({
    point: Object.fromEntries(variables.map((name, i) => [name, p.point[i]])),
    multiplier: p.point[variables.length],
    value: p.value,
    unique: p.unique ?? null,
    proven: p.kind !== "possible"
  }));
  const proven = candidates.filter((c) => c.proven && c.value);
  const above = (c, d) => gt(c.value.low, d.value.high);
  const tops = proven.filter((c) => !proven.some((d) => above(d, c)));
  const bottoms = proven.filter((c) => !proven.some((d) => above(c, d)));
  const hull = (list) => list.length ? new RationalInterval2(list.reduce((m, c) => lt(c.value.low, m) ? c.value.low : m, list[0].value.low), list.reduce((m, c) => gt(c.value.high, m) ? c.value.high : m, list[0].value.high)) : null;
  return {
    lagrangian: format(L),
    candidates,
    max: tops.length ? { value: hull(tops), at: tops.map((c) => c.point) } : null,
    min: bottoms.length ? { value: hull(bottoms), at: bottoms.map((c) => c.point) } : null,
    complete: candidates.every((c) => c.proven)
  };
}
// ../../shelf/analytic/src/geometry.js
var A3 = (x) => typeof x === "number" ? num(toRational(x)) : typeof x === "bigint" || x instanceof Rational2 ? num(toQ(x)) : toAst(x);
var subst5 = (ast, map) => {
  if (ast.type === "var")
    return map[ast.name] ?? ast;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => subst5(a, map)) };
  return ast;
};
var D2 = (ast, name) => tidy(derivative(ast, name));
var add5 = (a, b) => op("+", a, b);
var sub4 = (a, b) => op("-", a, b);
var mul5 = (a, b) => op("*", a, b);
var div2 = (a, b) => op("/", a, b);
var sqrt2 = (a) => call("sqrt", a);
var neg3 = (a) => op("neg", a);
var S2 = tidy;
var sum3 = (list) => list.reduce(add5);
var dot = (a, b) => S2(sum3(a.map((x, i) => mul5(x, b[i]))));
var cross = (a, b) => [sub4(mul5(a[1], b[2]), mul5(a[2], b[1])), sub4(mul5(a[2], b[0]), mul5(a[0], b[2])), sub4(mul5(a[0], b[1]), mul5(a[1], b[0]))].map(S2);
var isZero5 = vanishesIdentically;
var bitsOf = (opts) => bitsForDigits(opts?.digits ?? 15) + 16;
var tolOf = (digits) => new Rational2(1n, 10n ** BigInt(digits));
var pointIv = (x, bits) => {
  if (x instanceof Iv)
    return x;
  if (x instanceof RationalInterval2)
    return Iv.from(x);
  if (typeof x === "string") {
    const ast = toAst(x);
    const c = constantRational(ast);
    return c !== null ? Iv.point(c) : encloseAst(ast, {}, bits);
  }
  return Iv.point(typeof x === "number" ? toRational(x) : toQ(x));
};
var out3 = (iv) => iv.toRationalInterval();
var evalAt = (ast, env, bits) => {
  try {
    return encloseAst(ast, env, bits);
  } catch (err) {
    refuse("not-regular", `the formula ${format(ast)} has no value there: ${err.message}`);
  }
};
var ivSqrt = (iv, bits) => encloseAst(sqrt2(v("s_")), { s_: iv }, bits);
var sign4 = (iv) => iv.lo.numerator > 0n ? 1 : iv.hi.numerator < 0n ? -1 : iv.lo.numerator === 0n && iv.hi.numerator === 0n ? 0 : null;

class Curve {
  constructor(components, parameter = "t", opts = {}) {
    if (!Array.isArray(components) || components.length !== 2 && components.length !== 3)
      refuse("bad-dimension", "a curve needs two or three component formulas");
    this.parameter = parameter;
    this.params = opts.params ?? {};
    this.r = components.map(A3);
    for (const c of this.r)
      for (const name of freeVariables(c))
        if (name !== parameter && !(name in this.params))
          refuse("unbound", `${name} has no value: pass it in params`);
    this.dimension = this.r.length;
    this.d1 = this.r.map((c) => D2(c, parameter));
    this.d2 = this.d1.map((c) => D2(c, parameter));
    this.d3 = this.d2.map((c) => D2(c, parameter));
    this.speed2 = dot(this.d1, this.d1);
  }
  #env(t, bits) {
    const env = { [this.parameter]: pointIv(t, bits) };
    for (const [k, val] of Object.entries(this.params))
      env[k] = pointIv(val, bits);
    return env;
  }
  get position() {
    return this.r.map(format);
  }
  get velocity() {
    return this.d1.map(format);
  }
  get acceleration() {
    return this.d2.map(format);
  }
  speed() {
    return format(S2(sqrt2(this.speed2)));
  }
  #turn() {
    if (this.dimension === 2)
      return S2(sub4(mul5(this.d1[0], this.d2[1]), mul5(this.d1[1], this.d2[0])));
    return cross(this.d1, this.d2);
  }
  curvatureAst() {
    const w = this.#turn();
    const denom = op("^", this.speed2, num(new Rational2(3n, 2n)));
    return S2(this.dimension === 2 ? div2(w, denom) : div2(sqrt2(dot(w, w)), denom));
  }
  curvature() {
    return format(this.curvatureAst());
  }
  torsionAst() {
    if (this.dimension !== 3)
      refuse("bad-dimension", "torsion belongs to curves in space");
    const w = this.#turn();
    return S2(div2(dot(w, this.d3), dot(w, w)));
  }
  torsion() {
    return format(this.torsionAst());
  }
  evolute() {
    if (this.dimension !== 2)
      refuse("bad-dimension", "the evolute here is for plane curves");
    const w = this.#turn();
    const k = div2(this.speed2, w);
    return new Curve([S2(sub4(this.r[0], mul5(this.d1[1], k))), S2(add5(this.r[1], mul5(this.d1[0], k)))].map(format), this.parameter, { params: this.params });
  }
  length([a, b], opts = {}) {
    const digits = opts.digits ?? 12;
    const bits = bitsForDigits(digits) + 24;
    const env = this.#env(0, bits);
    delete env[this.parameter];
    const lo = pointIv(a, bits);
    const hi = pointIv(b, bits);
    if (!lo.isPoint || !hi.isPoint) {
      const s = v("s_");
      const map = S2(add5(A3(a), mul5(sub4(A3(b), A3(a)), s)));
      const inner = S2(mul5(sqrt2(subst5(this.speed2, { [this.parameter]: map })), sub4(A3(b), A3(a))));
      return out3(quad1(inner, "s_", env, ZERO4, ONE3, { tol: tolOf(digits), bits }).iv);
    }
    return out3(quad1(S2(sqrt2(this.speed2)), this.parameter, env, lo.lo, hi.lo, { tol: tolOf(digits), bits }).iv);
  }
  totalCurvature([a, b], opts = {}) {
    const digits = opts.digits ?? 10;
    const bits = bitsForDigits(digits) + 24;
    const env = this.#env(0, bits);
    delete env[this.parameter];
    const s = v("s_");
    const map = S2(add5(A3(a), mul5(sub4(A3(b), A3(a)), s)));
    const integrand = S2(mul5(subst5(S2(mul5(this.curvatureAst(), sqrt2(this.speed2))), { [this.parameter]: map }), sub4(A3(b), A3(a))));
    return out3(quad1(integrand, "s_", env, ZERO4, ONE3, { tol: tolOf(digits), bits }).iv);
  }
  at(t, opts = {}) {
    const bits = bitsOf(opts);
    const env = this.#env(t, bits);
    const ev = (ast) => evalAt(ast, env, bits);
    const p = this.r.map(ev);
    const v1 = this.d1.map(ev);
    const v2 = this.d2.map(ev);
    const s2 = v1.map((c) => c.mul(c)).reduce((x, y) => x.add(y));
    if (sign4(s2) !== 1)
      refuse("not-regular", "the velocity may vanish there, so the curve has no certain tangent");
    const speed = ivSqrt(s2, bits);
    const T = v1.map((c) => c.div(speed));
    const res = { point: p.map(out3), velocity: v1.map(out3), speed: out3(speed), tangent: T.map(out3) };
    let kappa;
    let N;
    if (this.dimension === 2) {
      const w = v1[0].mul(v2[1]).sub(v1[1].mul(v2[0]));
      kappa = w.div(speed.mul(s2));
      N = [T[1].neg(), T[0]];
      res.normal = N.map(out3);
    } else {
      const w = [v1[1].mul(v2[2]).sub(v1[2].mul(v2[1])), v1[2].mul(v2[0]).sub(v1[0].mul(v2[2])), v1[0].mul(v2[1]).sub(v1[1].mul(v2[0]))];
      const w2 = w.map((c) => c.mul(c)).reduce((x, y) => x.add(y));
      const wn = sign4(w2) === 1 ? ivSqrt(w2, bits) : null;
      kappa = wn ? wn.div(speed.mul(s2)) : Iv.from(new RationalInterval2(ZERO4, ivSqrt(Iv.point(w2.hi), bits).div(speed.mul(s2)).hi));
      if (wn) {
        const B = w.map((c) => c.div(wn));
        N = [B[1].mul(T[2]).sub(B[2].mul(T[1])), B[2].mul(T[0]).sub(B[0].mul(T[2])), B[0].mul(T[1]).sub(B[1].mul(T[0]))];
        const v3 = this.d3.map(ev);
        res.normal = N.map(out3);
        res.binormal = B.map(out3);
        res.torsion = out3(w.map((c, i) => c.mul(v3[i])).reduce((x, y) => x.add(y)).div(w2));
      } else {
        res.normal = null;
        res.binormal = null;
        res.torsion = null;
      }
    }
    res.curvature = out3(kappa);
    const ks = sign4(kappa);
    if (ks === 1 || ks === -1) {
      const rho = Iv.point(ONE3).div(kappa);
      res.radius = out3(ks === 1 ? rho : rho.neg());
      res.centre = N ? p.map((c, i) => out3(c.add(N[i].mul(rho)))) : null;
    } else {
      res.radius = null;
      res.centre = null;
    }
    return res;
  }
}
function curve(components, parameter, opts) {
  return new Curve(components, parameter, opts);
}
var T_ = v("t");
var along2 = (from, to) => S2(add5(from, mul5(sub4(to, from), T_)));

class Metric {
  constructor(g, parameters = ["u", "v"], opts = {}) {
    if (parameters.length !== 2)
      refuse("bad-dimension", "a surface has two parameters");
    this.parameters = parameters;
    this.params = opts.params ?? {};
    this.E = S2(A3(g.E));
    this.F = S2(A3(g.F ?? 0));
    this.G = S2(A3(g.G));
    this.det = S2(sub4(mul5(this.E, this.G), mul5(this.F, this.F)));
    this._gamma = null;
    this._K = null;
  }
  _env(point, bits) {
    const env = {};
    this.parameters.forEach((name, i) => env[name] = pointIv(point[i], bits));
    for (const [k, val] of Object.entries(this.params))
      env[k] = pointIv(val, bits);
    return env;
  }
  first() {
    return { E: format(this.E), F: format(this.F), G: format(this.G) };
  }
  christoffelAst() {
    if (this._gamma)
      return this._gamma;
    const g = [[this.E, this.F], [this.F, this.G]];
    const inv = [[div2(this.G, this.det), neg3(div2(this.F, this.det))], [neg3(div2(this.F, this.det)), div2(this.E, this.det)]];
    const dg = (i, j, k) => D2(g[i][j], this.parameters[k]);
    const gamma = [0, 1].map((k) => [0, 1].map((i) => [0, 1].map((j) => S2(mul5(num(new Rational2(1n, 2n)), sum3([0, 1].map((l) => mul5(inv[k][l], sub4(add5(dg(l, i, j), dg(l, j, i)), dg(i, j, l))))))))));
    return this._gamma = gamma;
  }
  christoffel() {
    const gamma = this.christoffelAst();
    const [u, v] = this.parameters;
    const names = [u, v];
    const res = {};
    for (const k of [0, 1])
      for (const i of [0, 1])
        for (const j of [i, 1])
          res[`${names[k]}_${names[i]}${names[j]}`] = format(gamma[k][i][j]);
    return res;
  }
  gaussianAst() {
    if (this._K)
      return this._K;
    const G = this.christoffelAst();
    const [u, v] = this.parameters;
    const g = [this.E, this.F];
    const Rl = [0, 1].map((l) => sum3([D2(G[l][1][1], u), neg3(D2(G[l][1][0], v)), ...[0, 1].map((m) => sub4(mul5(G[l][0][m], G[m][1][1]), mul5(G[l][1][m], G[m][1][0])))]));
    return this._K = S2(div2(add5(mul5(g[0], Rl[0]), mul5(g[1], Rl[1])), this.det));
  }
  gaussian() {
    return format(this.gaussianAst());
  }
  area(region, opts = {}) {
    return new ScalarField(S2(sqrt2(this.det)), this.parameters).integral(region, { digits: opts.digits ?? 8 }).exact();
  }
  totalCurvature(region, opts = {}) {
    const integrand = S2(mul5(this.gaussianAst(), sqrt2(this.det)));
    if (isZero5(integrand))
      return new RationalInterval2(ZERO4, ZERO4);
    return new ScalarField(integrand, this.parameters).integral(region, { digits: opts.digits ?? 8 }).exact();
  }
  #velocityNames() {
    const [u, v] = this.parameters;
    return [`d${u}_`, `d${v}_`];
  }
  geodesic({ from, direction, until, unit = false, ...rest }) {
    const G = this.christoffelAst();
    const [u, v2] = this.parameters;
    const [p, q] = this.#velocityNames();
    const vel = [v(p), v(q)];
    const rhs = [0, 1].map((k) => S2(neg3(sum3([0, 1].flatMap((i) => [0, 1].map((j) => mul5(G[k][i][j], mul5(vel[i], vel[j]))))))));
    let dir = direction.map((x) => pointIv(x, 96));
    if (unit) {
      const env = this._env(from, 96);
      const [E, F, Gv] = [this.E, this.F, this.G].map((a) => evalAt(a, env, 96));
      const n2 = E.mul(dir[0]).mul(dir[0]).add(F.mul(dir[0]).mul(dir[1]).scale(new Rational2(2n))).add(Gv.mul(dir[1]).mul(dir[1]));
      const n = ivSqrt(n2, 96);
      dir = dir.map((c) => Iv.point(roundDyadic(c.div(n).mid, 80)));
    }
    const y0 = [...from.map((x) => pointIv(x, 96)), ...dir].map((iv) => iv.isPoint ? iv.lo : iv.toRationalInterval());
    const points = y0.every((x) => x instanceof Rational2);
    return solve2({ f: [format(vel[0]), format(vel[1]), ...rhs.map(format)], vars: [u, v2, p, q], y0, time: "s_", until, params: this.params, order: 6, tol: "1e-6", bits: 64, track: !points, ...rest });
  }
  #inner(env, a, b, bits) {
    const [E, F, G] = [this.E, this.F, this.G].map((x) => evalAt(x, env, bits));
    return E.mul(a[0]).mul(b[0]).add(F.mul(a[0].mul(b[1]).add(a[1].mul(b[0])))).add(G.mul(a[1]).mul(b[1]));
  }
  transport(path, [a, b], vector, opts = {}) {
    const G = this.christoffelAst();
    const [u, v2] = this.parameters;
    const time = opts.parameter ?? "t";
    const c = [A3(path[u]), A3(path[v2])];
    const dc = c.map((x) => D2(x, time));
    const on = { [u]: c[0], [v2]: c[1] };
    const names = ["V1_", "V2_"];
    const V = names.map(v);
    const rhs = [0, 1].map((k) => S2(neg3(sum3([0, 1].flatMap((i) => [0, 1].map((j) => mul5(subst5(G[k][i][j], on), mul5(dc[i], V[j]))))))));
    const bits = 96;
    const v0 = vector.map((x) => pointIv(x, bits));
    const sol = solve2({ f: rhs.map(format), vars: names, y0: v0.map((iv) => iv.isPoint ? iv.lo : iv.toRationalInterval()), time, t0: a, until: b, params: this.params, order: opts.order ?? 8, tol: opts.tol ?? "1e-8", step: opts.step }).exact();
    if (!sol.complete)
      refuse("no-enclosure", `transport stopped early: ${sol.reason ?? "no validated step"}`);
    const v1 = sol.final.map((x) => Iv.from(x));
    const envAt = (t) => {
      const tt = { [time]: pointIv(t, bits) };
      for (const [k, val] of Object.entries(this.params))
        tt[k] = pointIv(val, bits);
      return this._env(c.map((x) => evalAt(x, tt, bits)), bits);
    };
    const e0 = envAt(a);
    const e1 = envAt(b);
    const l0 = ivSqrt(this.#inner(e0, v0, v0, bits), bits);
    const l1sq = this.#inner(e1, v1, v1, bits);
    const res = { start: v0.map(out3), vector: v1.map(out3), length: out3(l0), lengthAfter: sign4(l1sq) === 1 ? out3(ivSqrt(l1sq, bits)) : null, solution: sol };
    try {
      const cosang = this.#inner(e1, v0, v1, bits).div(l0.mul(l0));
      const clamp = new Iv(cosang.lo.compareTo(ONE3.negate()) < 0 ? ONE3.negate() : cosang.lo, cosang.hi.compareTo(ONE3) > 0 ? ONE3 : cosang.hi);
      res.angle = out3(encloseAst(call("acos", v("c_")), { c_: clamp }, bits));
    } catch {
      res.angle = null;
    }
    return res;
  }
  #bend(c, time) {
    const G = this.christoffelAst();
    const [u, v] = this.parameters;
    const on = { [u]: c[0], [v]: c[1] };
    const d1 = c.map((x) => D2(x, time));
    const d2 = d1.map((x) => D2(x, time));
    const acc = [0, 1].map((k) => add5(d2[k], sum3([0, 1].flatMap((i) => [0, 1].map((j) => mul5(subst5(G[k][i][j], on), mul5(d1[i], d1[j])))))));
    const speed2 = S2(sum3([mul5(subst5(this.E, on), mul5(d1[0], d1[0])), mul5(num(2), mul5(subst5(this.F, on), mul5(d1[0], d1[1]))), mul5(subst5(this.G, on), mul5(d1[1], d1[1]))]));
    const numer = S2(mul5(sqrt2(subst5(this.det, on)), sub4(mul5(d1[0], acc[1]), mul5(d1[1], acc[0]))));
    return { numer, speed2, d1 };
  }
  geodesicCurvatureAst(path, parameter = "t") {
    const [u, v] = this.parameters;
    const { numer, speed2 } = this.#bend([A3(path[u]), A3(path[v])], parameter);
    return S2(div2(numer, op("^", speed2, num(new Rational2(3n, 2n)))));
  }
  geodesicCurvature(path, t, opts = {}) {
    const time = opts.parameter ?? "t";
    const ast = this.geodesicCurvatureAst(path, time);
    if (t === undefined)
      return format(ast);
    const bits = bitsOf(opts);
    const env = { [time]: pointIv(t, bits) };
    for (const [k, val] of Object.entries(this.params))
      env[k] = pointIv(val, bits);
    return out3(evalAt(ast, env, bits));
  }
  gaussBonnet(region, opts = {}) {
    const digits = opts.digits ?? 7;
    const bits = bitsForDigits(digits) + 32;
    const [u, v2] = this.parameters;
    const bs = [u, v2].map((name) => {
      const b = region[name];
      if (!Array.isArray(b) || b.length !== 2)
        refuse("bad-region", `the region needs ${name}: [low, high]`);
      return [A3(b[0]), A3(b[1])];
    });
    const [[a, b], [lo, hi]] = bs;
    const at = (g, x) => S2(subst5(g, { [u]: x }));
    const all = [];
    const bottomU = along2(a, b);
    all.push({ name: `${v2} = ${format(lo)}`, c: [bottomU, at(lo, bottomU)] });
    all.push({ name: `${u} = ${format(b)}`, c: [b, along2(at(lo, b), at(hi, b))] });
    const topU = along2(b, a);
    all.push({ name: `${v2} = ${format(hi)}, backwards`, c: [topU, at(hi, topU)] });
    all.push({ name: `${u} = ${format(a)}, downwards`, c: [a, along2(at(hi, a), at(lo, a))] });
    const sidesList = all.filter((s) => !(isZero5(D2(s.c[0], "t")) && isZero5(D2(s.c[1], "t"))));
    const penv = {};
    for (const [k, val] of Object.entries(this.params))
      penv[k] = pointIv(val, bits);
    const tol = tolOf(digits + 1);
    const pieces = sidesList.map((s) => {
      const { numer, speed2, d1 } = this.#bend(s.c, "t");
      s.d1 = d1;
      const integrand = S2(div2(numer, speed2));
      const value = isZero5(integrand) ? new RationalInterval2(ZERO4, ZERO4) : out3(quad1(integrand, "t", penv, ZERO4, ONE3, { tol, bits }).iv);
      return { side: s.name, path: { [u]: format(s.c[0]), [v2]: format(s.c[1]) }, value };
    });
    const corners = sidesList.map((s, i) => {
      const next = sidesList[(i + 1) % sidesList.length];
      const end = (side, t) => {
        const env = { ...penv, t: Iv.point(t) };
        return { point: side.c.map((x) => evalAt(x, env, bits)), dir: side.d1.map((x) => evalAt(x, env, bits)) };
      };
      const e1 = end(s, ONE3);
      const e2 = end(next, ZERO4);
      const env = this._env(e1.point, bits);
      const cosang = this.#inner(env, e1.dir, e2.dir, bits).div(ivSqrt(this.#inner(env, e1.dir, e1.dir, bits).mul(this.#inner(env, e2.dir, e2.dir, bits)), bits));
      const clamp = new Iv(cosang.lo.compareTo(ONE3.negate()) < 0 ? ONE3.negate() : cosang.lo, cosang.hi.compareTo(ONE3) > 0 ? ONE3 : cosang.hi);
      const exterior = encloseAst(call("acos", v("c_")), { c_: clamp }, bits);
      return { at: e1.point.map(out3), exterior: out3(exterior) };
    });
    const fmt = Object.fromEntries([u, v2].map((name, i) => [name, bs[i].map((x) => constantRational(x) ?? format(x))]));
    const curvature = this.totalCurvature(fmt, { digits });
    const addAll = (list) => out3(list.reduce((s, x) => s.add(Iv.from(x)), Iv.point(ZERO4)));
    const boundary = { value: addAll(pieces.map((p) => p.value)), pieces };
    const angles = { value: addAll(corners.map((c) => c.exterior)), corners };
    const total = addAll([curvature, boundary.value, angles.value]);
    const twoPi = encloseAst(toAst("2*pi"), {}, bits);
    const expected = out3(twoPi);
    return {
      statement: "∬ K dA + ∮ k_g ds + Σ exterior angles = 2π",
      curvature: { name: "integral of the Gaussian curvature", value: curvature },
      boundary: { name: "geodesic curvature of the sides", ...boundary },
      angles: { name: "exterior angles at the corners", ...angles },
      total,
      expected,
      agree: !(total.low.compareTo(expected.high) > 0 || total.high.compareTo(expected.low) < 0)
    };
  }
}
function metric(g, parameters, opts) {
  return new Metric(g, parameters, opts);
}

class Surface extends Metric {
  constructor(components, parameters = ["u", "v"], opts = {}) {
    if (!Array.isArray(components) || components.length !== 3)
      refuse("bad-dimension", "a surface needs three component formulas");
    const r = components.map(A3);
    const [u, v] = parameters;
    const ru = r.map((c) => D2(c, u));
    const rv = r.map((c) => D2(c, v));
    super({ E: dot(ru, ru), F: dot(ru, rv), G: dot(rv, rv) }, parameters, opts);
    for (const c of r)
      for (const name of freeVariables(c))
        if (!parameters.includes(name) && !(name in this.params))
          refuse("unbound", `${name} has no value: pass it in params`);
    this.r = r;
    this.ru = ru;
    this.rv = rv;
    this.n = cross(ru, rv);
    const ruu = ru.map((c) => D2(c, u));
    const ruv = ru.map((c) => D2(c, v));
    const rvv = rv.map((c) => D2(c, v));
    this.l = dot(ruu, this.n);
    this.m = dot(ruv, this.n);
    this.nn = dot(rvv, this.n);
  }
  get position() {
    return this.r.map(format);
  }
  normal() {
    return this.n.map(format);
  }
  second() {
    const w = sqrt2(this.det);
    return { L: format(S2(div2(this.l, w))), M: format(S2(div2(this.m, w))), N: format(S2(div2(this.nn, w))) };
  }
  gaussianAst() {
    if (this._K)
      return this._K;
    return this._K = S2(div2(sub4(mul5(this.l, this.nn), mul5(this.m, this.m)), mul5(this.det, this.det)));
  }
  intrinsicGaussian() {
    const keep = this._K;
    this._K = null;
    const K = Metric.prototype.gaussianAst.call(this);
    this._K = keep;
    return format(K);
  }
  meanAst() {
    return S2(div2(add5(sub4(mul5(this.E, this.nn), mul5(num(2), mul5(this.F, this.m))), mul5(this.G, this.l)), mul5(num(2), op("^", this.det, num(new Rational2(3n, 2n))))));
  }
  mean() {
    return format(this.meanAst());
  }
  at(u, v, opts = {}) {
    const bits = bitsOf(opts);
    const env = this._env([u, v], bits);
    const ev = (ast) => evalAt(ast, env, bits);
    const [E, F, G] = [this.E, this.F, this.G].map(ev);
    const det = E.mul(G).sub(F.mul(F));
    if (sign4(det) !== 1)
      refuse("not-regular", "EG − F² may vanish there: the parametrisation is not regular at that point");
    const w = ivSqrt(det, bits);
    const [L, M, N] = [this.l, this.m, this.nn].map((a) => ev(a).div(w));
    const K = L.mul(N).sub(M.mul(M)).div(det);
    const H = E.mul(N).sub(F.mul(M).scale(new Rational2(2n))).add(G.mul(L)).div(det.scale(new Rational2(2n)));
    let disc = H.mul(H).sub(K);
    if (disc.lo.numerator < 0n)
      disc = new Iv(ZERO4, disc.hi.numerator < 0n ? ZERO4 : disc.hi);
    const root = disc.isPoint && disc.lo.numerator === 0n ? Iv.point(ZERO4) : disc.lo.numerator === 0n ? new Iv(ZERO4, ivSqrt(Iv.point(disc.hi), bits).hi) : ivSqrt(disc, bits);
    const sK = sign4(K);
    let kind = sK === 1 ? "elliptic" : sK === -1 ? "hyperbolic" : null;
    if (sK === 0 || kind === null && isZero5(subst5(this.gaussianAst(), this.#exact(u, v)))) {
      const flat = [this.l, this.m, this.nn].every((a) => isZero5(subst5(a, this.#exact(u, v))));
      kind = flat ? "planar" : "parabolic";
    }
    return {
      point: this.r.map((c) => out3(ev(c))),
      normal: this.n.map((c) => out3(ev(c).div(w))),
      E: out3(E),
      F: out3(F),
      G: out3(G),
      L: out3(L),
      M: out3(M),
      N: out3(N),
      gaussian: out3(K),
      mean: out3(H),
      principal: [out3(H.sub(root)), out3(H.add(root))],
      kind
    };
  }
  #exact(u, v2) {
    const [a, b] = this.parameters;
    const lift = (x) => typeof x === "string" ? toAst(x) : x instanceof Iv || x instanceof RationalInterval2 ? v("?") : A3(x);
    return { [a]: lift(u), [b]: lift(v2) };
  }
}
function surface(components, parameters, opts) {
  return new Surface(components, parameters, opts);
}
// ../../shelf/analytic/src/antiderivative.js
var add6 = (a, b) => op("+", a, b);
var sub5 = (a, b) => op("-", a, b);
var mul6 = (a, b) => op("*", a, b);
var div3 = (a, b) => op("/", a, b);
var pw2 = (a, b) => op("^", a, b);
var Q2 = (n, d = 1) => new Rational2(BigInt(n), BigInt(d));
var has = (ast, name) => freeVariables(ast).has(name);
var subst6 = (ast, map) => {
  if (ast.type === "var")
    return map[ast.name] ?? ast;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => subst6(a, map)) };
  return ast;
};
var replaceTree = (ast, key, by) => {
  if (format(ast) === key)
    return by;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => replaceTree(a, key, by)) };
  return ast;
};
function sumAst(list) {
  let out = null;
  for (const t of list) {
    const c = constantRational(t);
    if (c !== null && isZero3(c))
      continue;
    const negative = t.type === "op" && t.op === "neg";
    const lead = t.type === "op" && t.op === "*" && t.args[0].type === "num" && t.args[0].value.numerator < 0n;
    if (out === null)
      out = t;
    else if (negative)
      out = sub5(out, t.args[0]);
    else if (lead)
      out = sub5(out, t.args[0].value.equals(Q2(-1)) ? t.args[1] : mul6(num(t.args[0].value.negate()), t.args[1]));
    else
      out = add6(out, t);
  }
  return out ?? num(0);
}
var polyAst5 = (p, x) => {
  let out = null;
  for (let k = p.length - 1;k >= 0; k--) {
    if (isZero3(p[k]))
      continue;
    const m = k === 0 ? num(p[k]) : mul6(num(p[k]), k === 1 ? x : pw2(x, num(k)));
    out = out ? add6(out, m) : m;
  }
  return out ?? num(0);
};
var isqrtBig = (n) => {
  if (n < 0n)
    return null;
  if (n < 2n)
    return n;
  let r = BigInt(Math.floor(Math.sqrt(Number(n))));
  while (r * r > n)
    r--;
  while ((r + 1n) * (r + 1n) <= n)
    r++;
  return r * r === n ? r : null;
};
function rationalSqrt(c) {
  if (c.numerator < 0n)
    return null;
  const a = isqrtBig(c.numerator);
  const b = isqrtBig(c.denominator);
  return a === null || b === null ? null : new Rational2(a, b);
}
function divisors(n) {
  if (n < 0n)
    n = -n;
  const out = [];
  if (n > 10n ** 12n)
    return null;
  const lim = Number(n);
  for (let i = 1;i * i <= lim; i++) {
    if (lim % i === 0) {
      out.push(BigInt(i));
      if (i * i !== lim)
        out.push(BigInt(lim / i));
    }
  }
  return out;
}
function rationalRoots(p) {
  let rest = trim(p.slice());
  const roots = [];
  const bump = (r) => {
    const hit = roots.find((x) => x.root.equals(r));
    if (hit)
      hit.multiplicity++;
    else
      roots.push({ root: r, multiplicity: 1 });
  };
  while (deg(rest) >= 1 && isZero3(rest[0])) {
    bump(ZERO4);
    rest = rest.slice(1);
  }
  for (let guard = 0;guard < 64 && deg(rest) >= 1; guard++) {
    let lcm = 1n;
    const g = (a, b) => {
      while (b)
        [a, b] = [b, a % b];
      return a < 0n ? -a : a;
    };
    for (const c of rest)
      lcm = lcm * c.denominator / g(lcm, c.denominator);
    const ints = rest.map((c) => c.numerator * lcm / c.denominator);
    const ps = divisors(ints[0]);
    const qs = divisors(ints[ints.length - 1]);
    if (!ps || !qs)
      break;
    let found = null;
    outer:
      for (const a of ps)
        for (const b of qs)
          for (const s of [1n, -1n]) {
            const r = new Rational2(s * a, b);
            if (isZero3(evaluate3(rest, r))) {
              found = r;
              break outer;
            }
          }
    if (found === null)
      break;
    bump(found);
    rest = divmod(rest, [found.negate(), ONE3]).quo;
  }
  return { roots, rest };
}
function solveLinear(M, b) {
  const n = b.length;
  const A = M.map((row, i) => [...row, b[i]]);
  for (let c = 0;c < n; c++) {
    let piv = -1;
    for (let r = c;r < n; r++)
      if (!isZero3(A[r][c])) {
        piv = r;
        break;
      }
    if (piv < 0)
      return null;
    [A[c], A[piv]] = [A[piv], A[c]];
    const inv = A[c][c].reciprocal();
    A[c] = A[c].map((x) => x.multiply(inv));
    for (let r = 0;r < n; r++) {
      if (r === c || isZero3(A[r][c]))
        continue;
      const f = A[r][c];
      A[r] = A[r].map((x, j) => x.subtract(f.multiply(A[c][j])));
    }
  }
  return A.map((row) => row[n]);
}
function partialFractions(N, D) {
  const lead = D[D.length - 1];
  D = scale(D, lead.reciprocal());
  N = scale(N, lead.reciprocal());
  const g = gcd4(N, D);
  if (deg(g) >= 1) {
    N = divmod(N, g).quo;
    D = monic(divmod(D, g).quo);
    N = scale(N, ONE3);
  }
  const { quo, rem } = divmod(N, D);
  const { roots, rest } = rationalRoots(D);
  const quads = [];
  const r = monic(rest);
  if (deg(r) === 2)
    quads.push({ p: r[1], q: r[0] });
  else if (deg(r) === 4 && isZero3(r[1]) && isZero3(r[3])) {
    const { roots: zr, rest: zrest } = rationalRoots([r[0], r[2], ONE3]);
    if (deg(zrest) >= 1)
      return null;
    for (const z of zr)
      for (let i = 0;i < z.multiplicity; i++)
        quads.push({ p: ZERO4, q: z.root.negate() });
    if (quads.length === 2 && quads[0].q.equals(quads[1].q))
      return null;
  } else if (deg(r) >= 1)
    return null;
  const unknowns = [];
  for (const { root, multiplicity } of roots)
    for (let k = 1;k <= multiplicity; k++)
      unknowns.push({ kind: "linear", root, power: k });
  for (const qd of quads)
    unknowns.push({ kind: "alpha", qd }, { kind: "beta", qd });
  const n = deg(D);
  if (unknowns.length !== n)
    return null;
  const columns = unknowns.map((u) => {
    if (u.kind === "linear") {
      let den = [ONE3];
      for (let i = 0;i < u.power; i++)
        den = mul(den, [u.root.negate(), ONE3]);
      return divmod(D, den).quo;
    }
    const base = divmod(D, [u.qd.q, u.qd.p, ONE3]).quo;
    return u.kind === "alpha" ? mul(base, [ZERO4, ONE3]) : base;
  });
  const M = Array.from({ length: n }, (_, i) => columns.map((c) => c[i] ?? ZERO4));
  const b = Array.from({ length: n }, (_, i) => rem[i] ?? ZERO4);
  const sol = n ? solveLinear(M, b) : [];
  if (!sol)
    return null;
  const linear = [];
  const quadratic = quads.map((qd) => ({ ...qd, alpha: ZERO4, beta: ZERO4 }));
  unknowns.forEach((u, i) => {
    if (u.kind === "linear")
      linear.push({ root: u.root, power: u.power, coeff: sol[i] });
    else
      quadratic[quads.indexOf(u.qd)][u.kind] = sol[i];
  });
  return { poly: quo, linear: linear.filter((t) => !isZero3(t.coeff)), quadratic: quadratic.filter((t) => !isZero3(t.alpha) || !isZero3(t.beta)) };
}
function integrateRational(ast, name) {
  const rf = rationalFunction(ast, name);
  if (!rf || deg(rf.den) < 1)
    return null;
  const pf = partialFractions(rf.num, rf.den);
  if (!pf)
    return null;
  const x = v(name);
  const parts = [];
  if (!isZeroPoly(pf.poly))
    parts.push(polyAst5(pf.poly.map((c, k) => c.divide(Q2(k + 1))).reduce((acc, c) => [...acc, c], [ZERO4]), x));
  for (const t of pf.linear) {
    const u = isZero3(t.root) ? x : sub5(x, num(t.root));
    if (t.power === 1)
      parts.push(mul6(num(t.coeff), call("log", call("abs", u))));
    else
      parts.push(div3(num(t.coeff.divide(Q2(1 - t.power))), pw2(u, num(t.power - 1))));
  }
  for (const t of pf.quadratic) {
    const quad = add6(add6(pw2(x, num(2)), mul6(num(t.p), x)), num(t.q));
    if (!isZero3(t.alpha))
      parts.push(mul6(num(t.alpha.divide(TWO)), call("log", call("abs", quad))));
    const k = t.beta.subtract(t.alpha.multiply(t.p).divide(TWO));
    if (isZero3(k))
      continue;
    const c = t.q.subtract(t.p.multiply(t.p).divide(Q2(4)));
    const shifted = isZero3(t.p) ? x : add6(x, num(t.p.divide(TWO)));
    if (c.numerator > 0n) {
      const r = rationalSqrt(c);
      const root = r ? num(r) : call("sqrt", num(c));
      parts.push(mul6(div3(num(k), root), call("atan", div3(shifted, root))));
    } else {
      const m = c.negate();
      const r = rationalSqrt(m);
      const root = r ? num(r) : call("sqrt", num(m));
      parts.push(mul6(div3(num(k), mul6(num(2), root)), call("log", call("abs", div3(sub5(shifted, root), add6(shifted, root))))));
    }
  }
  return parts.length ? parts.reduce(add6) : num(0);
}
function linearIn2(ast, name) {
  const rf = rationalFunction(ast, name);
  if (!rf || deg(rf.den) !== 0 || deg(rf.num) !== 1)
    return null;
  return { a: rf.num[1].divide(rf.den[0]), b: rf.num[0].divide(rf.den[0]) };
}
function expTrigTerm(ast, name) {
  let c = ONE3;
  let k = 0;
  let a = ZERO4;
  let w = null;
  let trig = null;
  const eat = (t, sign) => {
    const cr = constantRational(t);
    if (cr !== null) {
      c = sign > 0 ? c.multiply(cr) : c.divide(cr);
      return !isZero3(cr);
    }
    if (t.type === "op" && t.op === "neg") {
      c = c.negate();
      return eat(t.args[0], sign);
    }
    if (t.type === "op" && t.op === "*")
      return eat(t.args[0], sign) && eat(t.args[1], sign);
    if (t.type === "op" && t.op === "/")
      return eat(t.args[0], sign) && eat(t.args[1], -sign);
    if (t.type === "var" && t.name === name) {
      k += sign;
      return true;
    }
    if (t.type === "op" && t.op === "^") {
      const e = constantRational(t.args[1]);
      if (e !== null && e.denominator === 1n && t.args[0].type === "var" && t.args[0].name === name) {
        k += sign * Number(e.numerator);
        return true;
      }
      if (e !== null && e.denominator === 1n && t.args[0].type === "call" && t.args[0].name === "exp") {
        const lin = linearIn2(t.args[0].args[0], name);
        if (!lin || !isZero3(lin.b))
          return false;
        a = a.add(lin.a.multiply(e).multiply(Q2(sign)));
        return true;
      }
      return false;
    }
    if (t.type === "call" && t.name === "exp") {
      const lin = linearIn2(t.args[0], name);
      if (!lin || !isZero3(lin.b))
        return false;
      a = a.add(lin.a.multiply(Q2(sign)));
      return true;
    }
    if (t.type === "call" && (t.name === "sin" || t.name === "cos") && sign > 0 && trig === null) {
      const lin = linearIn2(t.args[0], name);
      if (!lin || !isZero3(lin.b))
        return false;
      trig = t.name;
      w = lin.a;
      return true;
    }
    return false;
  };
  if (!eat(ast, 1) || k < 0)
    return null;
  if (trig && w.numerator < 0n) {
    w = w.negate();
    if (trig === "sin")
      c = c.negate();
  }
  return { c, k, a, w: w ?? ZERO4, trig };
}
function expTrigAst({ k, a, w, trig }, name) {
  const x = v(name);
  let t = null;
  const put = (f) => t = t ? mul6(t, f) : f;
  if (k > 0)
    put(k === 1 ? x : pw2(x, num(k)));
  if (!isZero3(a))
    put(call("exp", a.equals(ONE3) ? x : mul6(num(a), x)));
  if (trig)
    put(call(trig, w.equals(ONE3) ? x : mul6(num(w), x)));
  return t ?? num(1);
}
function expTrigDerivativeMatrix(K, a, w) {
  const two = !isZero3(w);
  const size = (K + 1) * (two ? 2 : 1);
  const M = Array.from({ length: size }, () => new Array(size).fill(ZERO4));
  const idx = (j, s) => two ? 2 * j + s : j;
  for (let j = 0;j <= K; j++) {
    for (const s of two ? [0, 1] : [0]) {
      const col = idx(j, s);
      if (j > 0)
        M[idx(j - 1, s)][col] = M[idx(j - 1, s)][col].add(Q2(j));
      M[idx(j, s)][col] = M[idx(j, s)][col].add(a);
      if (two) {
        if (s === 0)
          M[idx(j, 1)][col] = M[idx(j, 1)][col].add(w.negate());
        else
          M[idx(j, 0)][col] = M[idx(j, 0)][col].add(w);
      }
    }
  }
  return M;
}
function integrateExpTrig(ast, name) {
  const t = expTrigTerm(ast, name);
  if (!t || isZero3(t.a) && !t.trig)
    return null;
  const two = !isZero3(t.w);
  const M = expTrigDerivativeMatrix(t.k, t.a, t.w);
  const b = new Array(M.length).fill(ZERO4);
  b[two ? 2 * t.k + (t.trig === "sin" ? 1 : 0) : t.k] = t.c;
  const sol = solveLinear(M, b);
  if (!sol)
    return null;
  let out = null;
  sol.forEach((coef, i) => {
    if (isZero3(coef))
      return;
    const j = two ? Math.floor(i / 2) : i;
    const trig = two ? i % 2 ? "sin" : "cos" : null;
    const term = mul6(num(coef), expTrigAst({ k: j, a: t.a, w: t.w, trig }, name));
    out = out ? add6(out, term) : term;
  });
  return out ?? num(0);
}
var TABLE = {
  exp: (u) => call("exp", u),
  sin: (u) => op("neg", call("cos", u)),
  cos: (u) => call("sin", u),
  tan: (u) => op("neg", call("log", call("abs", call("cos", u)))),
  sinh: (u) => call("cosh", u),
  cosh: (u) => call("sinh", u),
  log: (u) => sub5(mul6(u, call("log", u)), u),
  ln: (u) => sub5(mul6(u, call("log", u)), u),
  atan: (u) => sub5(mul6(u, call("atan", u)), mul6(num(Q2(1, 2)), call("log", add6(num(1), pw2(u, num(2))))))
};
function terms3(ast) {
  if (ast.type === "op" && ast.op === "+")
    return [...terms3(ast.args[0]), ...terms3(ast.args[1])];
  if (ast.type === "op" && ast.op === "-")
    return [...terms3(ast.args[0]), ...terms3(ast.args[1]).map((t) => op("neg", t))];
  if (ast.type === "op" && ast.op === "neg")
    return terms3(ast.args[0]).map((t) => op("neg", t));
  if (ast.type === "op" && ast.op === "/" && constantRational(ast.args[1]) !== null)
    return terms3(ast.args[0]).map((t) => div3(t, ast.args[1]));
  return [ast];
}
function splitConstant(ast, name) {
  if (!has(ast, name))
    return [ast, num(1)];
  if (ast.type === "op" && ast.op === "neg") {
    const [c, r] = splitConstant(ast.args[0], name);
    return [op("neg", c), r];
  }
  if (ast.type === "op" && ast.op === "*") {
    const [c1, r1] = splitConstant(ast.args[0], name);
    const [c2, r2] = splitConstant(ast.args[1], name);
    return [mul6(c1, c2), mul6(r1, r2)];
  }
  if (ast.type === "op" && ast.op === "/") {
    const [c1, r1] = splitConstant(ast.args[0], name);
    const [c2, r2] = splitConstant(ast.args[1], name);
    return [div3(c1, c2), div3(r1, r2)];
  }
  return [num(1), ast];
}
function one(term, name, depth) {
  const x = v(name);
  if (!has(term, name))
    return mul6(term, x);
  const [c, body0] = splitConstant(term, name);
  const body = tidy(body0);
  const scale = (r) => r === null ? null : terms3(r).map((t) => mul6(c, t)).reduce(add6);
  if (!has(body, name))
    return mul6(mul6(c, body), x);
  if (body.type === "var")
    return scale(div3(pw2(x, num(2)), num(2)));
  if (body.type === "op" && body.op === "^" && body.args[0].type === "var" && !has(body.args[1], name)) {
    const e = constantRational(body.args[1]);
    if (e !== null && e.equals(Q2(-1)))
      return scale(call("log", call("abs", x)));
    const e1 = tidy(add6(body.args[1], num(1)));
    return scale(div3(pw2(x, e1), e1));
  }
  const rational = integrateRational(body, name);
  if (rational)
    return scale(rational);
  const et = integrateExpTrig(body, name);
  if (et)
    return scale(et);
  if (body.type === "call" && body.args.length === 1 && TABLE[body.name]) {
    const lin = linearIn2(body.args[0], name);
    if (lin)
      return scale(div3(TABLE[body.name](body.args[0]), num(lin.a)));
  }
  if (body.type === "op" && body.op === "^" && !has(body.args[1], name)) {
    const lin = linearIn2(body.args[0], name);
    const e = constantRational(body.args[1]);
    if (lin && e !== null) {
      if (e.equals(Q2(-1)))
        return scale(div3(call("log", call("abs", body.args[0])), num(lin.a)));
      return scale(div3(pw2(body.args[0], num(e.add(ONE3))), num(lin.a.multiply(e.add(ONE3)))));
    }
  }
  if (body.type === "op" && body.op === "^" && constantRational(body.args[1])?.equals(TWO) && body.args[0].type === "call" && (body.args[0].name === "sin" || body.args[0].name === "cos")) {
    const u = body.args[0].args[0];
    const lin = linearIn2(u, name);
    if (lin) {
      const s2 = div3(call("sin", mul6(num(2), u)), num(lin.a.multiply(Q2(4))));
      return scale(body.args[0].name === "sin" ? sub5(div3(x, num(2)), s2) : add6(div3(x, num(2)), s2));
    }
  }
  if (body.type === "call" && body.name === "sqrt") {
    const lin = linearIn2(body.args[0], name);
    if (lin)
      return scale(div3(pw2(body.args[0], num(Q2(3, 2))), num(lin.a.multiply(Q2(3, 2)))));
  }
  if (depth < 2) {
    const candidates = new Map;
    const collect = (t) => {
      if (t.type === "call") {
        candidates.set(format(t), t);
        for (const a of t.args)
          if (a.type !== "var" && has(a, name))
            candidates.set(format(a), a);
      }
      if (t.type === "op" && t.op === "^" && t.args[0].type !== "var" && has(t.args[0], name))
        candidates.set(format(t.args[0]), t.args[0]);
      if (t.type === "op" && t.op === "/" && t.args[1].type !== "var" && has(t.args[1], name))
        candidates.set(format(t.args[1]), t.args[1]);
      if (t.args)
        t.args.forEach(collect);
    };
    collect(body);
    for (const [key, g] of candidates) {
      const dg = tidy(derivative(g, name));
      if (vanishesIdentically(dg))
        continue;
      const quotient = tidy(div3(body, dg));
      const inU = replaceTree(quotient, key, v("u_"));
      if (has(inU, name))
        continue;
      const inner = go(inU, "u_", depth + 1);
      if (inner)
        return scale(subst6(inner, { u_: g }));
    }
  }
  return null;
}
function go(ast, name, depth) {
  const parts = terms3(tidy(ast));
  let out = null;
  for (const t of parts) {
    const r = one(t, name, depth);
    if (r === null)
      return null;
    out = out ? add6(out, r) : r;
  }
  return out;
}
function antiderivative2(ast, name = "x") {
  const f = tidy(ast);
  if (vanishesIdentically(f))
    return { tree: num(0), trust: "proven" };
  let F;
  try {
    F = go(f, name, 0);
  } catch {
    return null;
  }
  if (F === null)
    return null;
  F = sumAst(terms3(F).map((t) => tidy(t)));
  const diff = sub5(derivative(F, name), f);
  if (vanishesIdentically(diff))
    return { tree: F, trust: "proven" };
  try {
    const d = compileFloat(diff);
    const others = [...freeVariables(diff)].filter((n) => n !== name);
    let seen = 0;
    for (const x0 of [0.37, 1.13, 2.71, -0.53, -1.9, 4.2, 0.08, 7.3]) {
      const env = { [name]: x0 };
      others.forEach((n, i) => env[n] = 0.61 + 0.37 * i);
      const val = d(env);
      if (!Number.isFinite(val))
        continue;
      const size = Math.abs(compileFloat(f)(env)) + 1;
      if (Math.abs(val) > 0.00000001 * size)
        return null;
      seen++;
    }
    return seen >= 4 ? { tree: F, trust: "checked" } : null;
  } catch {
    return null;
  }
}

// ../../shelf/analytic/src/diffeq.js
var A4 = (x) => typeof x === "number" ? num(toRational(x)) : typeof x === "bigint" || x instanceof Rational2 ? num(toQ(x)) : toAst(x);
var qOf2 = (x) => x instanceof Rational2 ? x : typeof x === "string" || typeof x === "number" ? toRational(x) : toQ(x);
var Q3 = (n, d = 1) => new Rational2(BigInt(n), BigInt(d));
var add7 = (a, b) => op("+", a, b);
var sub6 = (a, b) => op("-", a, b);
var mul7 = (a, b) => op("*", a, b);
var div4 = (a, b) => op("/", a, b);
var pw3 = (a, b) => op("^", a, b);
var neg4 = (a) => op("neg", a);
var D3 = (ast, name) => tidy(derivative(ast, name));
var has2 = (ast, name) => freeVariables(ast).has(name);
var subst7 = (ast, map) => {
  if (ast.type === "var")
    return map[ast.name] ?? ast;
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => subst7(a, map)) };
  return ast;
};
var F2 = format;
var meets = (a, b) => !(a.low.compareTo(b.high) > 0 || a.high.compareTo(b.low) < 0);
var ivOf = (x, bits) => {
  if (x instanceof RationalInterval2)
    return Iv.from(x);
  if (typeof x === "string") {
    const ast = toAst(x);
    const c = constantRational(ast);
    return c !== null ? Iv.point(c) : encloseAst(ast, {}, bits);
  }
  return Iv.point(qOf2(x));
};
var integral2 = (ast, name) => {
  const r = antiderivative2(ast, name);
  return r ? r.tree : null;
};
var C = v("C");
var stripAbs = (ast) => ast.type === "call" && ast.name === "abs" ? stripAbs(ast.args[0]) : ast.args ? { ...ast, args: ast.args.map(stripAbs) } : ast;

class Particular {
  constructor(parent, x0, y0, constant, solution, relation) {
    this.x0 = x0;
    this.y0 = y0;
    this.constant = F2(constant);
    this.solution = solution ? F2(solution) : null;
    this.relation = relation ? `${F2(relation)} = ${F2(constant)}` : null;
    this._parent = parent;
    this._solution = solution;
    this._relation = relation;
    this._constant = constant;
  }
  at(x, opts = {}) {
    if (!this._solution)
      refuse("implicit", "this method gives the solution as a relation, not as a formula for y");
    const bits = bitsForDigits(opts.digits ?? 15) + 16;
    return encloseAst(this._solution, { [this._parent.x]: ivOf(x, bits) }, bits).toRationalInterval();
  }
  check(x1, opts = {}) {
    const p = this._parent;
    const bits = bitsForDigits(opts.digits ?? 12) + 24;
    const sol = solve2({ f: F2(p.rhs), vars: [p.y], time: p.x, y0: this.y0, t0: this.x0, until: x1, order: opts.order ?? 8, tol: opts.tol ?? "1e-8", track: opts.track ?? false }).exact();
    if (!sol.complete)
      refuse("no-enclosure", `the validated solution stopped before x = ${x1}: ${sol.reason}`);
    const numeric = sol.final;
    if (this._solution) {
      const formula = encloseAst(this._solution, { [p.x]: ivOf(x1, bits) }, bits).toRationalInterval();
      return { agree: meets(numeric, formula), numeric, formula };
    }
    const env = { [p.x]: ivOf(x1, bits), [p.y]: Iv.from(numeric) };
    const relation = encloseAst(this._relation, env, bits).toRationalInterval();
    const constant = encloseAst(this._constant, {}, bits).toRationalInterval();
    return { agree: meets(relation, constant), numeric, relation, constant };
  }
}

class FirstOrder {
  constructor(rhs, x, y) {
    this.rhs = rhs;
    this.x = x;
    this.y = y;
    this.equation = `${y}' = ${F2(rhs)}`;
    this.types = [];
    this.type = null;
    this.steps = [];
    this._explicit = null;
    this._relation = null;
    this._constantAt = null;
    this.singular = [];
  }
  step(what, formula) {
    this.steps.push({ what, formula: typeof formula === "string" ? formula : F2(formula) });
  }
  get general() {
    return this._explicit ? `${this.y} = ${F2(this._explicit)}` : null;
  }
  get implicit() {
    return this._relation ? `${F2(this._relation)} = C` : null;
  }
  through(x0, y0) {
    const at = { [this.x]: A4(x0), [this.y]: A4(y0) };
    if (this._explicit) {
      const c = tidy(this._constantAt(A4(x0), A4(y0)));
      return new Particular(this, x0, y0, c, tidy(subst7(this._explicit, { C: c })), null);
    }
    if (!this._relation)
      refuse("no-method", "no closed form was found for this equation");
    return new Particular(this, x0, y0, tidy(subst7(this._relation, at)), null, this._relation);
  }
}
function dropAbsInLog(t) {
  if (!t || t.type !== "op" && t.type !== "call")
    return t;
  if (t.type === "call" && (t.name === "log" || t.name === "ln") && t.args[0]?.type === "call" && t.args[0].name === "abs")
    return call(t.name, dropAbsInLog(t.args[0].args[0]));
  const args = t.args.map(dropAbsInLog);
  return args.every((a, i) => a === t.args[i]) ? t : { ...t, args };
}
function firstOrder(rhs, opts = {}) {
  const x = opts.x ?? "x";
  const y = opts.y ?? "y";
  const f = tidy(A4(rhs));
  const out = new FirstOrder(f, x, y);
  const X = v(x);
  const Y = v(y);
  const fy = D3(f, y);
  const linear = vanishesIdentically(D3(fy, y));
  let separable = null;
  {
    const [a, b] = [v("a_"), v("b_")];
    const lhs = mul7(f, subst7(f, { [x]: a, [y]: b }));
    const rhs2 = mul7(subst7(f, { [y]: b }), subst7(f, { [x]: a }));
    if (vanishesIdentically(sub6(lhs, rhs2))) {
      for (const [a0, b0] of [[1, 1], [0, 1], [1, 2], [2, 1], [1, -1], [3, 2], [0, 0]]) {
        try {
          const c = constantRational(tidy(subst7(f, { [x]: num(a0), [y]: num(b0) })));
          const gx = tidy(subst7(f, { [y]: num(b0) }));
          if (c === null || isZero3(c))
            continue;
          separable = { g: gx, h: tidy(div4(subst7(f, { [x]: num(a0) }), num(c))) };
          break;
        } catch {}
      }
    }
  }
  let bernoulli = null;
  if (!linear) {
    const w = tidy(sub6(mul7(Y, fy), f));
    if (!vanishesIdentically(w)) {
      const n = constantRational(tidy(div4(mul7(Y, D3(w, y)), w)));
      if (n !== null && !n.equals(ONE3) && !isZero3(n)) {
        const qx = tidy(div4(w, mul7(num(n.subtract(ONE3)), pw3(Y, num(n)))));
        const px = tidy(div4(sub6(f, mul7(qx, pw3(Y, num(n)))), Y));
        if (!has2(qx, y) && !has2(px, y))
          bernoulli = { n, p: px, q: qx };
      }
    }
  }
  let homogeneous = null;
  {
    const V = v("v_");
    const g = tidy(subst7(f, { [y]: mul7(V, X) }));
    if (!has2(g, x) && !linear)
      homogeneous = { F: g };
  }
  if (linear)
    out.types.push("linear");
  if (separable)
    out.types.push("separable");
  if (bernoulli)
    out.types.push("bernoulli");
  if (homogeneous)
    out.types.push("homogeneous");
  const tryLinear = () => {
    const b = fy;
    const a = tidy(sub6(f, mul7(b, Y)));
    const B0 = integral2(b, x);
    if (!B0)
      return false;
    const B = dropAbsInLog(B0);
    const mu = tidy(call("exp", neg4(B)));
    const I = integral2(tidy(mul7(a, mu)), x);
    if (!I)
      return false;
    out.step("write it as y′ − b(x)·y = a(x)", `${y}' - (${F2(b)})*${y} = ${F2(a)}`);
    out.step("integrating factor μ = exp(−∫ b dx)", mu);
    out.step("then (μ·y)′ = μ·a, so μ·y = ∫ μ·a dx + C", `${F2(tidy(mul7(mu, Y)))} = ${F2(I)} + C`);
    out._explicit = tidy(div4(add7(I, C), mu));
    out._constantAt = (x0, y0) => sub6(mul7(subst7(mu, { [x]: x0 }), y0), subst7(I, { [x]: x0 }));
    out.step("solve for y", `${y} = ${F2(out._explicit)}`);
    return true;
  };
  const trySeparable = () => {
    const { g, h } = separable;
    const H = integral2(tidy(div4(num(1), h)), y);
    const G = integral2(g, x);
    if (!H || !G)
      return false;
    out.step("separate the variables", `d${y}/(${F2(h)}) = (${F2(g)}) d${x}`);
    out.step("integrate both sides", `${F2(H)} = ${F2(G)} + C`);
    out._relation = tidy(sub6(H, G));
    const rf = rationalFunction(h, y);
    if (rf)
      for (const r of rationalRoots(rf.num).roots)
        out.singular.push(`${y} = ${r.root}`);
    if (out.singular.length)
      out.step("constant solutions, lost when dividing", out.singular.join(", "));
    const c = constantRational(tidy(div4(H, call("log", call("abs", Y)))));
    if (c !== null) {
      out._explicit = tidy(mul7(C, call("exp", div4(G, num(c)))));
      out._constantAt = (x0, y0) => div4(y0, call("exp", div4(subst7(G, { [x]: x0 }), num(c))));
      out.step("solve for y (C renamed)", `${y} = ${F2(out._explicit)}`);
    } else if (vanishesIdentically(sub6(H, Y))) {
      out._explicit = tidy(add7(G, C));
      out._constantAt = (x0, y0) => sub6(y0, subst7(G, { [x]: x0 }));
    } else {
      const k = constantRational(tidy(mul7(H, Y)));
      if (k !== null) {
        out._explicit = tidy(div4(num(k), add7(G, C)));
        out._constantAt = (x0, y0) => sub6(div4(num(k), y0), subst7(G, { [x]: x0 }));
        out.step("solve for y", `${y} = ${F2(out._explicit)}`);
      } else {
        const ka = constantRational(tidy(div4(H, call("atan", Y))));
        if (ka !== null) {
          out._explicit = call("tan", tidy(div4(add7(G, C), num(ka))));
          out._constantAt = (x0, y0) => sub6(mul7(num(ka), call("atan", y0)), subst7(G, { [x]: x0 }));
          out.step("solve for y", `${y} = ${F2(out._explicit)}`);
        }
      }
    }
    return true;
  };
  const tryBernoulli = () => {
    const { n, p, q } = bernoulli;
    const m = ONE3.subtract(n);
    const b = tidy(mul7(num(m), p));
    const a = tidy(mul7(num(m), q));
    const B0 = integral2(b, x);
    if (!B0)
      return false;
    const B = dropAbsInLog(B0);
    const mu = tidy(call("exp", neg4(B)));
    const I = integral2(tidy(mul7(a, mu)), x);
    if (!I)
      return false;
    out.step(`Bernoulli with n = ${n}: substitute v = ${y}^(${m})`, `v' = (${F2(b)})*v + ${F2(a)}`);
    out.step("integrating factor for the linear equation in v", mu);
    const v = tidy(div4(add7(I, C), mu));
    out.step("its solution", `v = ${F2(v)}`);
    out._explicit = m.reciprocal().denominator === 1n ? tidy(pw3(v, num(m.reciprocal()))) : pw3(v, num(m.reciprocal()));
    out._constantAt = (x0, y0) => sub6(mul7(subst7(mu, { [x]: x0 }), pw3(y0, num(m))), subst7(I, { [x]: x0 }));
    out.step("back to y", `${y} = ${F2(out._explicit)}`);
    if (n.numerator > 0n)
      out.singular.push(`${y} = 0`);
    return true;
  };
  const tryHomogeneous = () => {
    const V = v("v_");
    const g = tidy(sub6(homogeneous.F, V));
    if (vanishesIdentically(g))
      return false;
    const H = integral2(tidy(div4(num(1), g)), "v_");
    if (!H)
      return false;
    out.step(`the right side depends only on ${y}/${x}: substitute ${y} = v·${x}`, `${x}*v' = ${F2(subst7(g, { v_: v("v") }))}`);
    out.step("separate and integrate", `${F2(subst7(H, { v_: v("v") }))} = log(abs(${x})) + C`);
    out._relation = tidy(sub6(subst7(H, { v_: div4(Y, X) }), call("log", call("abs", X))));
    out.step(`put v = ${y}/${x} back`, `${F2(out._relation)} = C`);
    return true;
  };
  const neat = bernoulli && ONE3.subtract(bernoulli.n).reciprocal().denominator === 1n;
  const order = [["linear", linear, tryLinear], ...neat ? [["bernoulli", bernoulli, tryBernoulli]] : [], ["separable", separable, trySeparable], ...neat ? [] : [["bernoulli", bernoulli, tryBernoulli]], ["homogeneous", homogeneous, tryHomogeneous]];
  const wanted = opts.method ? order.filter(([name]) => name === opts.method) : order;
  for (const [name, applies, run] of wanted) {
    if (!applies)
      continue;
    out.steps = [];
    out.singular = [];
    if (run()) {
      out.type = name;
      break;
    }
  }
  if (opts.method && out.type === null)
    refuse("no-method", `the ${opts.method} method does not apply or its integrals were not found`);
  return out;
}
function exactEquation(M, N, opts = {}) {
  const x = opts.x ?? "x";
  const y = opts.y ?? "y";
  let m = tidy(A4(M));
  let n = tidy(A4(N));
  const out = new FirstOrder(tidy(neg4(div4(m, n))), x, y);
  out.equation = `(${F2(m)}) d${x} + (${F2(n)}) d${y} = 0`;
  const gap = tidy(sub6(D3(m, y), D3(n, x)));
  out.exact = vanishesIdentically(gap);
  out.factor = null;
  out.step("test: ∂M/∂y − ∂N/∂x", gap);
  if (!out.exact) {
    const viaX = tidy(div4(gap, n));
    const viaY = tidy(div4(neg4(gap), m));
    let mu = null;
    if (!has2(viaX, y)) {
      const I = integral2(viaX, x);
      if (I) {
        mu = tidy(call("exp", stripAbs(I)));
        out.step(`(M_y − N_x)/N = ${F2(viaX)} depends on ${x} alone: factor μ(${x}) = exp(∫ that)`, mu);
      }
    }
    if (!mu && !has2(viaY, x)) {
      const I = integral2(viaY, y);
      if (I) {
        mu = tidy(call("exp", stripAbs(I)));
        out.step(`(N_x − M_y)/M = ${F2(viaY)} depends on ${y} alone: factor μ(${y}) = exp(∫ that)`, mu);
      }
    }
    if (!mu) {
      out.potential = null;
      return out;
    }
    out.factor = F2(mu);
    m = tidy(mul7(mu, m));
    n = tidy(mul7(mu, n));
  }
  const Fx = integral2(m, x);
  if (!Fx)
    return Object.assign(out, { potential: null });
  const restY = tidy(sub6(n, D3(Fx, y)));
  if (has2(restY, x))
    return Object.assign(out, { potential: null });
  const Gy = integral2(restY, y);
  if (!Gy)
    return Object.assign(out, { potential: null });
  const phi = sumAst([...terms3(Fx), ...terms3(Gy)]);
  out.step(`integrate M in ${x}`, Fx);
  out.step(`what N still needs, a function of ${y} alone, integrated`, Gy);
  out._relation = phi;
  out.potential = F2(phi);
  out.type = "exact";
  out.types.push("exact");
  out.step("solutions are the level curves", `${F2(phi)} = C`);
  return out;
}
var cadd = (a, b) => [a[0].add(b[0]), a[1].add(b[1])];
var cmul = (a, b) => [a[0].multiply(b[0]).subtract(a[1].multiply(b[1])), a[0].multiply(b[1]).add(a[1].multiply(b[0]))];
var cIsZero = (a) => isZero3(a[0]) && isZero3(a[1]);
function polyAtComplex(p, z) {
  let acc = [ZERO4, ZERO4];
  for (let k = p.length - 1;k >= 0; k--)
    acc = cadd(cmul(acc, z), [p[k], ZERO4]);
  return acc;
}
var polyText = (p, name) => F2(tidy(p.map((c, k) => mul7(num(c), pw3(v(name), num(k)))).reduce(add7)));
function characteristicRoots(p) {
  const { roots, rest } = rationalRoots(p);
  const out = roots.map(({ root, multiplicity }) => ({ kind: "real", value: root, surd: null, multiplicity, text: `${root}` }));
  const r = monic(rest);
  const quads = [];
  if (deg(r) === 2)
    quads.push([r[1], r[0], 1]);
  else if (deg(r) === 4 && isZero3(r[1]) && isZero3(r[3])) {
    const z = rationalRoots([r[0], r[2], ONE3]);
    if (deg(z.rest) >= 1)
      return null;
    for (const t of z.roots)
      quads.push([ZERO4, t.root.negate(), t.multiplicity]);
  } else if (deg(r) >= 1) {
    const sf = squareFree(r);
    if (sf.length === 1 && deg(sf[0].factor) === 2)
      quads.push([sf[0].factor[1], sf[0].factor[0], sf[0].multiplicity]);
    else
      return null;
  }
  for (const [p1, q1, mult] of quads) {
    const re = p1.divide(TWO).negate();
    const disc = p1.multiply(p1).divide(Q3(4)).subtract(q1);
    if (disc.numerator < 0n) {
      const im2 = disc.negate();
      const s = rationalSqrt(im2);
      const imText = s ? s.equals(ONE3) ? "" : `${s}*` : `sqrt(${im2})*`;
      out.push({ kind: "complex", re, im2, im: s, multiplicity: mult, text: `${isZero3(re) ? "" : `${re} `}± ${imText}i` });
    } else {
      for (const sgn of [1, -1])
        out.push({ kind: "real", value: null, re, surd: disc, sign: sgn, multiplicity: mult, text: `${isZero3(re) ? "" : `${re} `}${sgn > 0 ? "+" : "-"} sqrt(${disc})` });
    }
  }
  return out;
}

class LinearODE {
  constructor(coeffs, forcing, x, y) {
    this.x = x;
    this.y = y;
    this.order = coeffs.length - 1;
    this.coefficients = coeffs;
    this.forcing = forcing;
    this.steps = [];
  }
  step(what, formula) {
    this.steps.push({ what, formula: typeof formula === "string" ? formula : F2(formula) });
  }
  get general() {
    if (!this._particular && !vanishesIdentically(this.forcing))
      return null;
    const hom = this._basis.map((b, i) => tidy(mul7(v(`C${i + 1}`), b)));
    return `${this.y} = ${F2(sumAst([...hom, ...this._particular ? terms3(this._particular) : []]))}`;
  }
  initial(values, x0 = 0) {
    const n = this.order;
    if (values.length !== n)
      refuse("bad-initial", `an equation of order ${n} needs ${n} initial values`);
    if (!this._particular && !vanishesIdentically(this.forcing))
      refuse("no-method", "no particular solution was found, so there is no formula to fit");
    const at = { [this.x]: A4(x0) };
    const yp = this._particular ?? num(0);
    const rows = [];
    const rhs = [];
    let ds = this._basis.slice();
    let dp = yp;
    for (let k = 0;k < n; k++) {
      rows.push(ds.map((b) => tidy(subst7(b, at))));
      rhs.push(tidy(sub6(A4(values[k]), subst7(dp, at))));
      ds = ds.map((b) => D3(b, this.x));
      dp = D3(dp, this.x);
    }
    const consts = solveSymbolic(rows, rhs);
    if (!consts)
      refuse("singular", "the initial conditions do not determine the constants");
    const solution = tidy(add7(sumAst(this._basis.map((b, i) => mul7(consts[i], b))), yp));
    const self = this;
    return {
      constants: consts.map(F2),
      solution: `${this.y} = ${F2(solution)}`,
      tree: solution,
      at(xv, opts = {}) {
        const bits = bitsForDigits(opts.digits ?? 15) + 16;
        return encloseAst(solution, { [self.x]: ivOf(xv, bits) }, bits).toRationalInterval();
      },
      check(x1, opts = {}) {
        const bits = bitsForDigits(opts.digits ?? 12) + 24;
        const names = Array.from({ length: n }, (_, i) => `y${i}_`);
        const lead = self.coefficients[0];
        const top = tidy(div4(sub6(self.forcing, self.coefficients.slice(1).map((c, i) => mul7(num(c), v(names[n - 1 - i]))).reduce(add7)), num(lead)));
        const sol = solve2({ f: [...names.slice(1), F2(top)], vars: names, time: self.x, y0: values.map((val) => typeof val === "string" ? toRational(val) : val), t0: x0, until: x1, order: opts.order ?? 8, tol: opts.tol ?? "1e-8", track: opts.track ?? false }).exact();
        if (!sol.complete)
          refuse("no-enclosure", `the validated solution stopped before x = ${x1}: ${sol.reason}`);
        const numeric = sol.final[0];
        const formula = encloseAst(solution, { [self.x]: ivOf(x1, bits) }, bits).toRationalInterval();
        return { agree: meets(numeric, formula), numeric, formula };
      }
    };
  }
}
function solveSymbolic(M, b) {
  const n = b.length;
  const rows = M.map((row, i) => [...row, b[i]]);
  for (let c = 0;c < n; c++) {
    let piv = -1;
    for (let r = c;r < n; r++)
      if (!vanishesIdentically(rows[r][c])) {
        piv = r;
        break;
      }
    if (piv < 0)
      return null;
    [rows[c], rows[piv]] = [rows[piv], rows[c]];
    const p = rows[c][c];
    rows[c] = rows[c].map((e) => tidy(div4(e, p)));
    for (let r = 0;r < n; r++) {
      if (r === c || vanishesIdentically(rows[r][c]))
        continue;
      const f = rows[r][c];
      rows[r] = rows[r].map((e, j) => tidy(sub6(e, mul7(f, rows[c][j]))));
    }
  }
  return rows.map((row) => row[n]);
}
function solveConsistent(M, b) {
  const rows = M.map((row, i) => [...row, b[i]]);
  const m = rows.length;
  const n = M[0].length;
  const pivots = [];
  let r = 0;
  for (let c = 0;c < n && r < m; c++) {
    let piv = -1;
    for (let i = r;i < m; i++)
      if (!isZero3(rows[i][c])) {
        piv = i;
        break;
      }
    if (piv < 0)
      continue;
    [rows[r], rows[piv]] = [rows[piv], rows[r]];
    const inv = rows[r][c].reciprocal();
    rows[r] = rows[r].map((e) => e.multiply(inv));
    for (let i = 0;i < m; i++) {
      if (i === r || isZero3(rows[i][c]))
        continue;
      const f = rows[i][c];
      rows[i] = rows[i].map((e, j) => e.subtract(f.multiply(rows[r][j])));
    }
    pivots.push(c);
    r++;
  }
  for (let i = r;i < m; i++)
    if (!isZero3(rows[i][n]))
      return null;
  const x = new Array(n).fill(ZERO4);
  pivots.forEach((c, i) => x[c] = rows[i][n]);
  return x;
}
var matMul = (X, Y) => X.map((row) => Y[0].map((_, j) => row.reduce((s, e, k) => s.add(e.multiply(Y[k][j])), ZERO4)));
var matAdd = (X, Y, s = ONE3) => X.map((row, i) => row.map((e, j) => e.add(Y[i][j].multiply(s))));
var identity = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? ONE3 : ZERO4));
function linearODE(coefficients, forcing = 0, opts = {}) {
  const x = opts.x ?? "x";
  const y = opts.y ?? "y";
  const cs = coefficients.map(qOf2);
  if (cs.length < 2 || isZero3(cs[0]))
    refuse("bad-equation", "give the coefficients highest derivative first, the first one not zero");
  const g = tidy(A4(forcing));
  const out = new LinearODE(cs, g, x, y);
  const n = cs.length - 1;
  const p = cs.slice().reverse();
  out.characteristic = `${polyText(p, "r")} = 0`;
  out.step("characteristic equation", out.characteristic);
  const roots = characteristicRoots(p);
  if (!roots)
    refuse("no-closed-form", "the characteristic polynomial has roots that square roots do not reach; use ode.solve for values");
  out.roots = roots.map((r) => ({ root: r.text, kind: r.kind, multiplicity: r.multiplicity }));
  out.step("roots", roots.map((r) => r.multiplicity > 1 ? `${r.text} (${r.multiplicity} times)` : r.text).join(",  "));
  const X = v(x);
  const basis = [];
  for (const r of roots) {
    for (let j = 0;j < r.multiplicity; j++) {
      const xj = j === 0 ? null : j === 1 ? X : pw3(X, num(j));
      const withPower = (t) => xj ? t ? mul7(xj, t) : xj : t ?? num(1);
      if (r.kind === "real") {
        const rate = r.value !== null ? num(r.value) : r.sign > 0 ? add7(num(r.re), call("sqrt", num(r.surd))) : sub6(num(r.re), call("sqrt", num(r.surd)));
        const zero = r.value !== null && isZero3(r.value);
        basis.push(withPower(zero ? null : call("exp", tidy(mul7(rate, X)))));
      } else {
        const w = r.im ? num(r.im) : call("sqrt", num(r.im2));
        const e = isZero3(r.re) ? null : call("exp", tidy(mul7(num(r.re), X)));
        for (const trig of ["cos", "sin"]) {
          const t = call(trig, tidy(mul7(w, X)));
          basis.push(withPower(e ? mul7(e, t) : t));
        }
      }
    }
  }
  out._basis = basis.map(tidy);
  out.basis = out._basis.map(F2);
  out.homogeneous = F2(sumAst(out._basis.map((b, i) => tidy(mul7(v(`C${i + 1}`), b)))));
  out.step("solutions of the homogeneous equation", out.basis.join(",  "));
  out._particular = null;
  out.particular = null;
  out.method = null;
  if (vanishesIdentically(g)) {
    out._particular = num(0);
    out.particular = "0";
    return out;
  }
  const ts = terms3(g).map((t) => expTrigTerm(tidy(t), x));
  if (ts.every((t) => t !== null)) {
    const groups = new Map;
    for (const t of ts) {
      const key = `${t.a}|${t.w}`;
      if (!groups.has(key))
        groups.set(key, { a: t.a, w: t.w, terms: [] });
      groups.get(key).terms.push(t);
    }
    const parts = [];
    for (const grp of groups.values()) {
      let s = 0;
      let dp = p;
      while (cIsZero(polyAtComplex(dp, [grp.a, grp.w])) && s <= n) {
        s++;
        dp = derivative2(dp);
      }
      const K = Math.max(...grp.terms.map((t) => t.k)) + s;
      const two = !isZero3(grp.w);
      const M = expTrigDerivativeMatrix(K, grp.a, grp.w);
      const size = M.length;
      let L = Array.from({ length: size }, () => new Array(size).fill(ZERO4));
      let Mk = identity(size);
      for (let j = 0;j <= n; j++) {
        L = matAdd(L, Mk, p[j]);
        Mk = matMul(M, Mk);
      }
      const b = new Array(size).fill(ZERO4);
      for (const t of grp.terms) {
        const i = two ? 2 * t.k + (t.trig === "sin" ? 1 : 0) : t.k;
        b[i] = b[i].add(t.c);
      }
      const keep = [];
      for (let i = 0;i < size; i++)
        if ((two ? Math.floor(i / 2) : i) >= s)
          keep.push(i);
      const sol = solveConsistent(L.map((row) => keep.map((i) => row[i])), b);
      if (!sol)
        refuse("internal", "undetermined coefficients found no solution");
      const deg = K - s;
      const polyName = deg === 0 ? "A" : `(polynomial of degree ${deg})`;
      const xs = s === 0 ? "" : s === 1 ? "x·" : `x^${s}·`;
      const shape = two ? `${xs}${isZero3(grp.a) ? "" : `exp(${grp.a}x)·`}(${deg === 0 ? "A" : "P(x)"}·cos(${grp.w}x) + ${deg === 0 ? "B" : "Q(x)"}·sin(${grp.w}x))${deg === 0 ? "" : `, P and Q of degree ${deg}`}` : `${xs}${polyName}${isZero3(grp.a) ? "" : `·exp(${grp.a}x)`}`;
      const rootName = isZero3(grp.w) ? `${grp.a}` : `${isZero3(grp.a) ? "" : `${grp.a} `}± ${grp.w.equals(ONE3) ? "" : grp.w}i`;
      out.step(s > 0 ? `trial solution, with the extra factor ${xs.slice(0, -1)} because ${rootName} is a characteristic root${s > 1 ? ` ${s} times` : ""}` : "trial solution", shape);
      sol.forEach((coef, idx) => {
        if (isZero3(coef))
          return;
        const i = keep[idx];
        parts.push(mul7(num(coef), expTrigAst({ k: two ? Math.floor(i / 2) : i, a: grp.a, w: grp.w, trig: two ? i % 2 ? "sin" : "cos" : null }, x)));
      });
    }
    out._particular = tidy(sumAst(parts));
    out.method = "undetermined coefficients";
  } else if (n === 2) {
    const [y1, y2] = out._basis;
    const W = tidy(sub6(mul7(y1, D3(y2, x)), mul7(y2, D3(y1, x))));
    const gn = tidy(div4(g, num(cs[0])));
    const u1 = integral2(tidy(neg4(div4(mul7(y2, gn), W))), x);
    const u2 = integral2(tidy(div4(mul7(y1, gn), W)), x);
    out.step("Wronskian of the two solutions", W);
    if (u1 && u2) {
      out.step("u₁ = −∫ y₂ g / W", u1);
      out.step("u₂ = ∫ y₁ g / W", u2);
      out._particular = tidy(add7(mul7(u1, y1), mul7(u2, y2)));
      out.method = "variation of parameters";
    }
  }
  if (out._particular) {
    let res = neg4(g);
    let d = out._particular;
    for (let j = 0;j <= n; j++) {
      res = add7(res, mul7(num(p[j]), d));
      d = D3(d, x);
    }
    out.verified = vanishesIdentically(res);
    out.particular = F2(out._particular);
    out.step(`particular solution, by ${out.method}`, out.particular);
  }
  return out;
}
var fact2 = (k) => {
  let f = 1n;
  for (let i = 2n;i <= BigInt(k); i++)
    f *= i;
  return new Rational2(f);
};
var binom = (n, k) => {
  let r = 1n;
  for (let i = 0n;i < BigInt(k); i++)
    r = r * (BigInt(n) - i) / (i + 1n);
  return new Rational2(r);
};
var STEP_NAMES = new Set(["heaviside"]);
var IMPULSE_NAMES = new Set(["dirac"]);
var factorsOf = (ast) => {
  if (ast.type === "op" && ast.op === "*")
    return [...factorsOf(ast.args[0]), ...factorsOf(ast.args[1])];
  return [ast];
};
var productOf = (fs) => fs.length ? fs.reduce((a, b) => mul7(a, b)) : num(1);
function switchOf(ast, t) {
  if (ast.type !== "call" || ast.args.length !== 1)
    return null;
  const kind = STEP_NAMES.has(ast.name) ? "step" : IMPULSE_NAMES.has(ast.name) ? "impulse" : null;
  if (!kind)
    return null;
  const arg = tidy(ast.args[0]);
  const lin = arg.type === "var" && arg.name === t ? { a: ONE3, b: ZERO4 } : linearInVar(arg, t);
  if (!lin || !lin.a.equals(ONE3))
    refuse("no-transform", `write ${ast.name}(${t} - c) with a rational c ≥ 0`);
  const c = lin.b.negate();
  if (c.numerator < 0n)
    refuse("no-transform", `${ast.name}(${F2(arg)}) switches at a negative time; the transform starts at ${t} = 0`);
  return { kind, c };
}
function linearInVar(ast, name) {
  const rf = rationalFunction(ast, name);
  if (!rf || deg(rf.den) !== 0 || deg(rf.num) !== 1)
    return null;
  return { a: rf.num[1].divide(rf.den[0]), b: rf.num[0].divide(rf.den[0]) };
}
function transformTerm(e, Sv) {
  const u = isZero3(e.a) ? Sv : tidy(sub6(Sv, num(e.a)));
  const power = (base, m) => m === 1 ? base : pw3(base, num(m));
  if (!e.trig || isZero3(e.w)) {
    if (e.trig === "sin")
      return num(ZERO4);
    return div4(num(e.c.multiply(fact2(e.k))), power(u, e.k + 1));
  }
  const m = e.k + 1;
  let top = null;
  for (let j = e.trig === "cos" ? 0 : 1;j <= m; j += 2) {
    const sgn = Math.floor(j / 2) % 2 === 0 ? ONE3 : ONE3.negate();
    const coef = binom(m, j).multiply(sgn);
    let wj = ONE3;
    for (let i = 0;i < j; i++)
      wj = wj.multiply(e.w);
    const piece = mul7(num(coef.multiply(wj)), pw3(u, num(m - j)));
    top = top ? add7(top, piece) : piece;
  }
  return div4(tidy(mul7(num(e.c.multiply(fact2(e.k))), top)), power(add7(pw3(u, num(2)), num(e.w.multiply(e.w))), m));
}
function shiftedTransform(e, c, Sv) {
  const parts = [];
  const expC = isZero3(e.a) || isZero3(c) ? null : call("exp", num(e.a.multiply(c)));
  const wc = e.w.multiply(c);
  const trigPieces = !e.trig || isZero3(e.w) ? [{ trig: e.trig, k: null }] : isZero3(wc) ? [{ trig: e.trig, k: num(1) }] : e.trig === "cos" ? [{ trig: "cos", k: call("cos", num(wc)) }, { trig: "sin", k: neg4(call("sin", num(wc))) }] : [{ trig: "cos", k: call("sin", num(wc)) }, { trig: "sin", k: call("cos", num(wc)) }];
  for (let j = 0;j <= e.k; j++) {
    let cj = binom(e.k, j);
    for (let i = 0;i < e.k - j; i++)
      cj = cj.multiply(c);
    if (isZero3(cj))
      continue;
    for (const tp of trigPieces) {
      const inner = transformTerm({ c: e.c.multiply(cj), k: j, a: e.a, w: e.w, trig: tp.trig }, Sv);
      let piece = inner;
      if (tp.k)
        piece = mul7(tp.k, piece);
      if (expC)
        piece = mul7(expC, piece);
      parts.push(piece);
    }
  }
  return sumAst(parts);
}
function transformGroups(f, t, s) {
  const Sv = v(s);
  const groups = new Map;
  const put = (c, ast) => {
    const key = String(c);
    const g = groups.get(key);
    groups.set(key, g ? { c, parts: [...g.parts, ast] } : { c, parts: [ast] });
  };
  for (const term of terms3(tidy(A4(f)))) {
    let sign = 1;
    let body = tidy(term);
    while (body.type === "op" && body.op === "neg") {
      sign = -sign;
      body = body.args[0];
    }
    const fs = factorsOf(body);
    const switches = fs.map((x) => switchOf(x, t));
    const rest = productOf(fs.filter((_, i) => !switches[i]));
    const sw = switches.filter(Boolean);
    const signed = (ast) => sign < 0 ? neg4(ast) : ast;
    if (sw.length > 1)
      refuse("no-transform", "one switch (heaviside or dirac) per term; split the term");
    if (sw.length === 1 && sw[0].kind === "impulse") {
      put(sw[0].c, signed(tidy(subst7(rest, { [t]: num(sw[0].c) }))));
      continue;
    }
    let e = expTrigTerm(tidy(rest), t);
    if (!e && sw.length === 1) {
      const moved = expTrigTerm(tidy(subst7(rest, { [t]: add7(v(t), num(sw[0].c)) })), t);
      if (moved) {
        if (sign < 0)
          moved.c = moved.c.negate();
        put(sw[0].c, transformTerm(moved, Sv));
        continue;
      }
    }
    if (!e)
      refuse("no-transform", `${F2(rest)} is not a product of a power of ${t}, an exponential and a sine or cosine`);
    if (sign < 0)
      e.c = e.c.negate();
    if (sw.length === 1)
      put(sw[0].c, shiftedTransform(e, sw[0].c, Sv));
    else
      put(ZERO4, transformTerm(e, Sv));
  }
  return [...groups.values()].map((g) => ({ c: g.c, ast: sumAst(g.parts) })).sort((a, b) => a.c.compareTo(b.c));
}
function withFactor(f, ast, skip = false) {
  if (skip)
    return ast;
  if (ast.type === "op" && ast.op === "neg")
    return neg4(withFactor(f, ast.args[0]));
  if (ast.type === "num") {
    if (ast.value.equals(ONE3))
      return f;
    if (ast.value.numerator < 0n)
      return neg4(withFactor(f, num(ast.value.negate())));
    return mul7(ast, f);
  }
  if (ast.type === "op" && ast.op === "/") {
    const top = withFactor(f, ast.args[0]);
    return top.type === "op" && top.op === "neg" ? neg4(div4(top.args[0], ast.args[1])) : div4(top, ast.args[1]);
  }
  return mul7(f, ast);
}
var delayFactor = (c, Sv) => call("exp", tidy(neg4(mul7(num(c), Sv))));
function joinGroups(groups, Sv) {
  const parts = groups.map(({ c, ast: raw }) => {
    return withFactor(delayFactor(c, Sv), raw, isZero3(c));
  });
  return sumAst(parts);
}
function laplace(f, opts = {}) {
  const t = opts.t ?? "t";
  const s = opts.s ?? "s";
  const Sv = v(s);
  let groups = transformGroups(f, t, s);
  if (opts.delay !== undefined) {
    const d = qOf2(opts.delay);
    groups = groups.map((g) => ({ c: g.c.add(d), ast: g.ast }));
  }
  return F2(joinGroups(groups, Sv));
}
function inverseRational(rf, t, s) {
  const pf = partialFractions(rf.num, rf.den);
  if (!pf)
    refuse("no-transform", "the denominator does not split into linear factors and single quadratics over the rationals");
  let impulse = null;
  if (!isZeroPoly(pf.poly)) {
    if (deg(pf.poly) > 0)
      refuse("no-transform", "the numerator's degree exceeds the denominator's: the inverse would contain derivatives of an impulse");
    impulse = pf.poly[0];
  }
  const Tv = v(t);
  const Sv = v(s);
  const fractions = impulse ? [num(impulse)] : [];
  const terms = [];
  for (const L of pf.linear) {
    const u = isZero3(L.root) ? Sv : sub6(Sv, num(L.root));
    fractions.push(div4(num(L.coeff), L.power === 1 ? u : pw3(u, num(L.power))));
    terms.push(mul7(num(L.coeff.divide(fact2(L.power - 1))), expTrigAst({ k: L.power - 1, a: L.root, w: ZERO4, trig: null }, t)));
  }
  for (const qd of pf.quadratic) {
    const quad = sumAst([pw3(Sv, num(2)), mul7(num(qd.p), Sv), num(qd.q)]);
    fractions.push(div4(sumAst([mul7(num(qd.alpha), Sv), num(qd.beta)]), quad));
    const a = qd.p.divide(TWO).negate();
    const c = qd.q.subtract(qd.p.multiply(qd.p).divide(Q3(4)));
    const k = qd.beta.add(qd.alpha.multiply(a));
    const e = isZero3(a) ? null : call("exp", mul7(num(a), Tv));
    const withE = (x) => e ? mul7(e, x) : x;
    const pos = c.numerator > 0n;
    const m = pos ? c : c.negate();
    const r = rationalSqrt(m);
    const root = r ? num(r) : call("sqrt", num(m));
    const arg = tidy(mul7(root, Tv));
    if (!isZero3(qd.alpha))
      terms.push(mul7(num(qd.alpha), withE(call(pos ? "cos" : "cosh", arg))));
    if (!isZero3(k))
      terms.push(mul7(div4(num(k), root), withE(call(pos ? "sin" : "sinh", arg))));
  }
  return { fractions: sumAst(fractions.map(tidy)), terms: sumAst(terms.map(tidy)), impulse };
}
function splitDelay(ast, s) {
  const walk = (x) => {
    if (x.type === "call" && x.name === "exp") {
      const lin = linearInVar(tidy(x.args[0]), s);
      if (lin && isZero3(lin.b))
        return { a: lin.a, rest: num(1) };
      return null;
    }
    if (x.type === "op" && (x.op === "*" || x.op === "/")) {
      const l = walk(x.args[0]);
      const r = walk(x.args[1]);
      if (!l && !r)
        return null;
      const a = (l?.a ?? ZERO4)[x.op === "*" ? "add" : "subtract"](r?.a ?? ZERO4);
      return { a, rest: op(x.op, l ? l.rest : x.args[0], r ? r.rest : x.args[1]) };
    }
    if (x.type === "op" && x.op === "neg") {
      const y = walk(x.args[0]);
      return y && { a: y.a, rest: neg4(y.rest) };
    }
    return null;
  };
  const w = walk(ast);
  if (!w)
    return null;
  if (w.a.numerator > 0n)
    refuse("no-transform", `a factor e^(${w.a}*${s}) would switch on before time 0`);
  return { c: w.a.negate(), rest: w.rest };
}
function switchedOn(c, ast, t, kind = "heaviside") {
  const Tv = v(t);
  if (isZero3(c))
    return ast;
  const shifted = tidy(subst7(ast, { [t]: sub6(Tv, num(c)) }));
  return withFactor(call(kind, tidy(sub6(Tv, num(c)))), shifted);
}
function inverseLaplace(Fs, opts = {}) {
  const t = opts.t ?? "t";
  const s = opts.s ?? "s";
  const Sv = v(s);
  const Tv = v(t);
  const groups = new Map;
  for (const term of terms3(A4(Fs))) {
    const d = splitDelay(term, s) ?? { c: ZERO4, rest: term };
    const key = String(d.c);
    const g = groups.get(key);
    groups.set(key, { c: d.c, parts: [...g?.parts ?? [], d.rest] });
  }
  const fractions = [];
  const terms = [];
  for (const { c, parts } of [...groups.values()].sort((a, b) => a.c.compareTo(b.c))) {
    const rf = rationalFunction(tidy(sumAst(parts)), s);
    if (!rf)
      refuse("no-transform", "the inverse here is for sums of e^(-c*s) times rational functions of s with rational coefficients");
    const inv = inverseRational(rf, t, s);
    fractions.push(withFactor(delayFactor(c, Sv), inv.fractions, isZero3(c)));
    if (inv.impulse)
      terms.push(withFactor(isZero3(c) ? call("dirac", Tv) : call("dirac", tidy(sub6(Tv, num(c)))), num(inv.impulse)));
    const body = inv.terms;
    if (!(body.type === "num" && isZero3(body.value)))
      terms.push(isZero3(c) ? body : switchedOn(c, body, t));
  }
  const result = sumAst(terms);
  return { partialFractions: F2(sumAst(fractions)), result: F2(result), tree: result };
}
function onInterval(ast, t, from) {
  if (ast.type === "call") {
    const sw = ast.args.length === 1 && (STEP_NAMES.has(ast.name) || IMPULSE_NAMES.has(ast.name)) ? switchOf(ast, t) : null;
    if (sw)
      return num(sw.kind === "impulse" ? ZERO4 : sw.c.compareTo(from) <= 0 ? ONE3 : ZERO4);
  }
  if (ast.args)
    return { ...ast, args: ast.args.map((a) => onInterval(a, t, from)) };
  return ast;
}
function switchTimes(ast, t, out = new Map) {
  if (ast.type === "call" && ast.args.length === 1 && (STEP_NAMES.has(ast.name) || IMPULSE_NAMES.has(ast.name))) {
    const sw = switchOf(ast, t);
    const prev = out.get(String(sw.c));
    out.set(String(sw.c), { c: sw.c, impulse: (prev?.impulse ?? false) || sw.kind === "impulse" });
  }
  if (ast.args)
    for (const a of ast.args)
      switchTimes(a, t, out);
  return out;
}
function laplaceSolve(coefficients, forcing = 0, initial = [], opts = {}) {
  const t = opts.t ?? "t";
  const s = opts.s ?? "s";
  const Sv = v(s);
  const Tv = v(t);
  const a = coefficients.map(qOf2);
  const n = a.length - 1;
  if (n < 1 || isZero3(a[0]))
    refuse("bad-equation", "give the coefficients highest derivative first, the first one not zero");
  const y0 = Array.from({ length: n }, (_, i) => qOf2(initial[i] ?? 0));
  const steps = [];
  const step = (what, value) => steps.push({ what, value });
  const p = a.slice().reverse();
  step("characteristic polynomial", polyText(p, s));
  const q = new Array(n).fill(ZERO4);
  for (let j = 1;j <= n; j++)
    for (let i = 0;i < j; i++)
      q[j - 1 - i] = q[j - 1 - i].add(p[j].multiply(y0[i]));
  const groups = transformGroups(forcing, t, s);
  step("transform of the forcing", F2(joinGroups(groups, Sv)) || "0");
  const pAst = polyAst6(p, Sv);
  const qAst = polyAst6(q, Sv);
  const byDelay = new Map(groups.map((g) => [String(g.c), g]));
  if (!byDelay.has("0"))
    byDelay.set("0", { c: ZERO4, ast: num(ZERO4) });
  const ys = [...byDelay.values()].sort((x, y) => x.c.compareTo(y.c)).map((g) => ({ c: g.c, ast: tidy(div4(isZero3(g.c) ? add7(g.ast, qAst) : g.ast, pAst)) }));
  const transform = F2(joinGroups(ys, Sv));
  step("Y(s)", transform);
  const inv = inverseLaplace(transform, { t, s });
  step("partial fractions", inv.partialFractions);
  step("y(t)", inv.result);
  const g = tidy(A4(forcing));
  const y = inv.tree;
  const times = [...switchTimes(g, t).values(), ...switchTimes(y, t).values()].sort((u, v) => u.c.compareTo(v.c));
  const breaks = [];
  for (const x of times) {
    const last = breaks[breaks.length - 1];
    if (last && last.c.equals(x.c))
      last.impulse ||= x.impulse;
    else
      breaks.push({ ...x });
  }
  const starts = [ZERO4, ...breaks.map((b) => b.c).filter((c) => c.numerator > 0n)];
  const pieces = starts.map((from) => ({ from: String(from), y: tidy(onInterval(y, t, from)), g: tidy(onInterval(g, t, from)) }));
  const derivs = (ast) => {
    const out = [ast];
    for (let j = 1;j <= n; j++)
      out.push(D3(out[j - 1], t));
    return out;
  };
  let verified = true;
  const reasons = [];
  for (const piece of pieces) {
    const d = derivs(piece.y);
    let lhs = num(ZERO4);
    for (let j = 0;j <= n; j++)
      lhs = add7(lhs, mul7(num(p[j]), d[j]));
    if (!vanishesIdentically(sub6(lhs, piece.g))) {
      verified = false;
      reasons.push(`the equation on t > ${piece.from}`);
    }
  }
  const at = (ast, c) => tidy(subst7(ast, { [t]: num(c) }));
  const kicks = new Map;
  for (const term of terms3(g)) {
    let sign = 1;
    let body = term;
    while (body.type === "op" && body.op === "neg") {
      sign = -sign;
      body = body.args[0];
    }
    const fs = factorsOf(body);
    const k = fs.findIndex((x) => x.type === "call" && IMPULSE_NAMES.has(x.name));
    if (k < 0)
      continue;
    const c = switchOf(fs[k], t).c;
    const w = at(productOf(fs.filter((_, i) => i !== k)), c);
    const key = String(c);
    kicks.set(key, tidy(add7(kicks.get(key) ?? num(ZERO4), sign < 0 ? neg4(w) : w)));
  }
  const jump = (c) => tidy(div4(kicks.get(String(c)) ?? num(ZERO4), num(p[n])));
  const d0 = derivs(pieces[0].y);
  for (let i = 0;i < n; i++) {
    const want = i === n - 1 ? add7(num(y0[i]), jump(ZERO4)) : num(y0[i]);
    if (!vanishesIdentically(sub6(at(d0[i], ZERO4), want))) {
      verified = false;
      reasons.push(`y${"'".repeat(i)}(0)`);
    }
  }
  for (let k = 1;k < pieces.length; k++) {
    const c = qOf2(pieces[k].from);
    const before = derivs(pieces[k - 1].y);
    const after = derivs(pieces[k].y);
    for (let i = 0;i < n; i++) {
      const want = i === n - 1 ? jump(c) : num(ZERO4);
      if (!vanishesIdentically(sub6(sub6(at(after[i], c), at(before[i], c)), want))) {
        verified = false;
        reasons.push(`the join of y${"'".repeat(i)} at t = ${c}`);
      }
    }
  }
  step(verified ? "verified: each piece solves the equation, the start matches, the pieces join" : `not verified: ${reasons.join("; ")}`, "");
  return {
    transform,
    partialFractions: inv.partialFractions,
    solution: inv.result,
    pieces: pieces.map((x) => ({ from: x.from, y: F2(x.y) })),
    verified,
    steps,
    at(time) {
      const c = qOf2(time);
      return F2(tidy(at(onInterval(y, t, c), c)));
    }
  };
}
function polyAst6(p, X) {
  const parts = [];
  p.forEach((c, j) => {
    if (isZero3(c))
      return;
    parts.push(j === 0 ? num(c) : mul7(num(c), j === 1 ? X : pw3(X, num(j))));
  });
  return parts.length ? tidy(sumAst(parts)) : num(ZERO4);
}
function classify(tr, det, disc) {
  const s = (v) => v > 0 ? 1 : v < 0 ? -1 : 0;
  if (s(det) < 0)
    return { kind: "saddle", stability: "unstable" };
  if (s(det) === 0)
    return { kind: s(tr) === 0 ? "degenerate (zero matrix or shear)" : "line of equilibria", stability: s(tr) < 0 ? "stable, not asymptotically" : "unstable" };
  if (s(disc) < 0) {
    if (s(tr) === 0)
      return { kind: "centre", stability: "stable, not asymptotically" };
    return { kind: "spiral", stability: s(tr) < 0 ? "asymptotically stable" : "unstable" };
  }
  return { kind: s(disc) === 0 ? "degenerate node" : "node", stability: s(tr) < 0 ? "asymptotically stable" : "unstable" };
}
function linearSystem(matrix, opts = {}) {
  const t = opts.t ?? "t";
  const n = matrix.length;
  if (!n || matrix.some((row) => row.length !== n))
    refuse("bad-dimension", "linearSystem needs a square matrix");
  if (n !== 2)
    return linearSystemN(matrix.map((row) => row.map(qOf2)), t, opts);
  const [[a, b], [c, d]] = matrix.map((row) => row.map(qOf2));
  const tr = a.add(d);
  const det = a.multiply(d).subtract(b.multiply(c));
  const tau = tr.divide(TWO);
  const delta = tau.multiply(tau).subtract(det);
  const sg = (v) => v.numerator > 0n ? 1 : v.numerator < 0n ? -1 : 0;
  const cls = classify(sg(tr), sg(det), sg(delta));
  if (cls.kind === "degenerate node" && isZero3(b) && isZero3(c))
    cls.kind = "star node";
  const Tv = v(t);
  const root = (m) => {
    const r = rationalSqrt(m);
    return r ? num(r) : call("sqrt", num(m));
  };
  let Cf;
  let Sf;
  let eigenvalues;
  let eigenvectors = null;
  if (delta.numerator > 0n) {
    const w = root(delta);
    Cf = call("cosh", tidy(mul7(w, Tv)));
    Sf = div4(call("sinh", tidy(mul7(w, Tv))), w);
    eigenvalues = [tidy(sub6(num(tau), w)), tidy(add7(num(tau), w))];
    eigenvectors = eigenvalues.map((lam) => isZero3(b) ? isZero3(c) ? null : [tidy(sub6(lam, num(d))), num(c)] : [num(b), tidy(sub6(lam, num(a)))]);
    if (isZero3(b) && isZero3(c))
      eigenvectors = a.compareTo(d) < 0 ? [[num(1), num(0)], [num(0), num(1)]] : [[num(0), num(1)], [num(1), num(0)]];
  } else if (delta.numerator < 0n) {
    const w = root(delta.negate());
    Cf = call("cos", tidy(mul7(w, Tv)));
    Sf = div4(call("sin", tidy(mul7(w, Tv))), w);
    const wt = F2(w);
    const im = `${wt === "1" ? "" : `${wt}*`}i`;
    eigenvalues = isZero3(tau) ? [`-${im}`, im] : [`${tau} - ${im}`, `${tau} + ${im}`];
  } else {
    Cf = num(1);
    Sf = Tv;
    eigenvalues = [num(tau), num(tau)];
    eigenvectors = isZero3(b) && isZero3(c) ? [[num(1), num(0)], [num(0), num(1)]] : [isZero3(b) ? [num(0), num(1)] : [num(b), num(tau.subtract(a))]];
  }
  const E = isZero3(tau) ? null : call("exp", tidy(mul7(num(tau), Tv)));
  const withE = (x) => tidy(E ? mul7(E, x) : x);
  const N = [[a.subtract(tau), b], [c, d.subtract(tau)]];
  let exponential = N.map((row, i) => row.map((e, j) => withE(add7(i === j ? Cf : num(0), mul7(num(e), Sf)))));
  if (delta.numerator > 0n) {
    const w = root(delta);
    const [l2, l1] = eigenvalues;
    const e1 = call("exp", tidy(mul7(l1, Tv)));
    const e2 = call("exp", tidy(mul7(l2, Tv)));
    const M = [[a, b], [c, d]];
    exponential = M.map((row, i) => row.map((e, j) => tidy(div4(sub6(mul7(sub6(num(e), i === j ? l2 : num(0)), e1), mul7(sub6(num(e), i === j ? l1 : num(0)), e2)), mul7(num(2), w)))));
  }
  const txt = (v) => typeof v === "string" ? v : F2(v);
  return {
    matrix: [[a, b], [c, d]],
    trace: tr,
    determinant: det,
    discriminant: tr.multiply(tr).subtract(det.multiply(Q3(4))),
    eigenvalues: eigenvalues.map(txt),
    eigenvectors: eigenvectors && eigenvectors.map((vec) => vec && vec.map(txt)),
    kind: cls.kind === "node" || cls.kind === "spiral" || cls.kind === "degenerate node" || cls.kind === "star node" ? `${cls.stability === "unstable" ? "unstable" : "stable"} ${cls.kind}` : cls.kind,
    stability: cls.stability,
    exponential: exponential.map((row) => row.map(F2)),
    solution(x0) {
      const v0 = x0.map(A4);
      return exponential.map((row) => F2(tidy(add7(mul7(row[0], v0[0]), mul7(row[1], v0[1])))));
    }
  };
}
function rankQ(M) {
  const R = M.map((r) => [...r]);
  let rank = 0;
  const cols = R[0]?.length ?? 0;
  for (let c = 0;c < cols && rank < R.length; c++) {
    const p = R.findIndex((r, i) => i >= rank && !isZero3(r[c]));
    if (p < 0)
      continue;
    [R[rank], R[p]] = [R[p], R[rank]];
    for (let i = 0;i < R.length; i++) {
      if (i === rank || isZero3(R[i][c]))
        continue;
      const f = R[i][c].divide(R[rank][c]);
      R[i] = R[i].map((v, k) => v.subtract(f.multiply(R[rank][k])));
    }
    rank++;
  }
  return rank;
}
var matMulQ = (X, Y) => X.map((r) => Y[0].map((_, j) => r.reduce((acc, v, k) => acc.add(v.multiply(Y[k][j])), ZERO4)));
var signOfRoot = (r) => {
  if (r.kind === "complex")
    return r.re.numerator > 0n ? 1 : r.re.numerator < 0n ? -1 : 0;
  if (r.value !== null)
    return r.value.numerator > 0n ? 1 : r.value.numerator < 0n ? -1 : 0;
  const re = r.re;
  const reSign = re.numerator > 0n ? 1 : re.numerator < 0n ? -1 : 0;
  if (r.sign > 0 && reSign >= 0)
    return 1;
  if (r.sign < 0 && reSign <= 0)
    return -1;
  const c = re.multiply(re).compareTo(r.surd);
  return c === 0 ? 0 : c > 0 ? reSign : r.sign;
};
function linearSystemN(M, t, opts) {
  const n = M.length;
  const I = M.map((_, i) => M.map((_, j) => i === j ? ONE3 : ZERO4));
  const c = new Array(n + 1).fill(ZERO4);
  c[n] = ONE3;
  const Ms = [];
  let Mk = M.map((r) => r.map(() => ZERO4));
  for (let k = 1;k <= n; k++) {
    Mk = matMulQ(M, Mk).map((r, i) => r.map((v, j) => i === j ? v.add(c[n - k + 1]) : v));
    Ms.push(Mk);
    const AM = matMulQ(M, Mk);
    c[n - k] = AM.reduce((acc, r, i) => acc.add(r[i]), ZERO4).divide(Q3(k)).negate();
  }
  const roots = characteristicRoots(c);
  const exponential = M.map((_, i) => M.map((_, j) => {
    const numer = new Array(n).fill(ZERO4);
    Ms.forEach((Mk2, k) => numer[n - 1 - k] = Mk2[i][j]);
    while (numer.length > 1 && isZero3(numer[numer.length - 1]))
      numer.pop();
    if (numer.every(isZero3))
      return num(ZERO4);
    return inverseRational({ num: numer, den: c }, t, "s").terms;
  }));
  let stability = null;
  if (roots) {
    const signs = roots.map(signOfRoot);
    if (signs.some((x) => x > 0))
      stability = "unstable";
    else if (signs.every((x) => x < 0))
      stability = "asymptotically stable";
    else {
      let semisimple = true;
      roots.forEach((r, k) => {
        if (signs[k] !== 0 || r.multiplicity === 1)
          return;
        if (r.kind === "real")
          semisimple &&= rankQ(M.map((row, i) => row.map((v, j) => i === j ? v.subtract(r.value) : v))) === n - r.multiplicity;
        else {
          const w2 = r.im2;
          semisimple &&= rankQ(matMulQ(M, M).map((row, i) => row.map((v, j) => i === j ? v.add(w2) : v))) === n - 2 * r.multiplicity;
        }
      });
      stability = semisimple ? "stable, not asymptotically" : "unstable";
    }
  }
  let verified = true;
  for (let i = 0;i < n && verified; i++)
    for (let j = 0;j < n && verified; j++) {
      let rhs = num(ZERO4);
      for (let k = 0;k < n; k++)
        if (!isZero3(M[i][k]))
          rhs = add7(rhs, mul7(num(M[i][k]), exponential[k][j]));
      if (!vanishesIdentically(sub6(D3(exponential[i][j], t), rhs)))
        verified = false;
      if (!vanishesIdentically(sub6(tidy(subst7(exponential[i][j], { [t]: num(ZERO4) })), num(i === j ? ONE3 : ZERO4))))
        verified = false;
    }
  return {
    matrix: M,
    verified,
    trace: M.reduce((acc, r, i) => acc.add(r[i]), ZERO4),
    characteristic: `${polyText(c, "s")} = 0`,
    eigenvalues: roots ? roots.flatMap((r) => {
      const texts = r.kind === "complex" ? ["-", "+"].map((sg) => r.text.replace("± ", sg === "-" ? "- " : "+ ").replace(/^([-+]) /, (m, x) => x === "-" ? "-" : "")) : [r.text];
      return Array(r.multiplicity).fill(texts).flat();
    }) : null,
    eigenvectors: null,
    kind: null,
    stability,
    exponential: exponential.map((row) => row.map(F2)),
    solution(x0) {
      const v0 = x0.map(A4);
      return exponential.map((row) => F2(tidy(row.reduce((acc, e, j) => add7(acc, mul7(e, v0[j])), num(ZERO4)))));
    }
  };
}

class PlanarSystem {
  constructor(field, variables = ["x", "y"], opts = {}) {
    if (field.length !== 2 || variables.length !== 2)
      refuse("bad-dimension", "a planar system has two equations in two unknowns");
    this.variables = variables;
    this.params = opts.params ?? {};
    this.f = field.map((c) => tidy(A4(c)));
    this.J = this.f.map((c) => variables.map((name) => D3(c, name)));
  }
  jacobian() {
    return this.J.map((row) => row.map(F2));
  }
  nullclines() {
    const [x, y] = this.variables;
    return { [x]: `${F2(this.f[0])} = 0`, [y]: `${F2(this.f[1])} = 0` };
  }
  #env(box, bits) {
    const env = {};
    this.variables.forEach((name, i) => env[name] = box[i]);
    for (const [k, val] of Object.entries(this.params))
      env[k] = ivOf(val, bits);
    return env;
  }
  equilibria(region, opts = {}) {
    const bits = bitsForDigits(opts.digits ?? 12) + 24;
    const [xn, yn] = this.variables;
    const start = [xn, yn].map((name) => new Iv(qOf2(region[name][0]), qOf2(region[name][1])));
    const tol = opts.tol ? qOf2(opts.tol) : new Rational2(1n, 1n << 30n);
    const found = [];
    let undecided = 0;
    const stack = [start];
    let budget = opts.maxBoxes ?? 20000;
    const evalBox = (asts, box) => asts.map((a) => {
      try {
        return encloseAst(a, this.#env(box, bits), bits);
      } catch {
        return null;
      }
    });
    while (stack.length && budget-- > 0) {
      const box = stack.pop();
      if (found.some((e) => e._box.every((iv, i) => iv.contains(box[i]))))
        continue;
      const val = evalBox(this.f, box);
      if (val.some((iv) => iv !== null && !iv.containsZero()))
        continue;
      const width = box[0].width.compareTo(box[1].width) > 0 ? box[0].width : box[1].width;
      if (val.every((iv) => iv !== null)) {
        const hit = this.#krawczyk(box, bits);
        if (hit) {
          if (!found.some((e) => e._box.every((iv, i) => iv.intersect(hit[i]) !== null)))
            found.push(this.#describe(hit, bits));
          continue;
        }
      }
      if (width.compareTo(tol) < 0) {
        undecided++;
        continue;
      }
      const k = box[0].width.compareTo(box[1].width) >= 0 ? 0 : 1;
      const mid = box[k].mid;
      const left = box.slice();
      const right = box.slice();
      left[k] = new Iv(box[k].lo, mid);
      right[k] = new Iv(mid, box[k].hi);
      stack.push(left, right);
    }
    const list = found.map(({ _box, ...rest }) => rest);
    list.sort((p, q) => p.point[0].low.compareTo(q.point[0].low) || p.point[1].low.compareTo(q.point[1].low));
    list.complete = stack.length === 0 && undecided === 0;
    return list;
  }
  #krawczyk(box, bits) {
    const inflate = (iv) => {
      const r = iv.width.multiply(new Rational2(1n, 8n));
      return new Iv(iv.lo.subtract(r), iv.hi.add(r)).roundOut(bits);
    };
    let Xb = box.map(inflate);
    for (let iter = 0;iter < 12; iter++) {
      const m = Xb.map((iv) => iv.mid);
      let Fm;
      let Jx;
      let Jm;
      try {
        Fm = this.f.map((a) => encloseAst(a, this.#env(m.map((v) => Iv.point(v)), bits), bits));
        Jx = this.J.map((row) => row.map((a) => encloseAst(a, this.#env(Xb, bits), bits)));
        Jm = this.J.map((row) => row.map((a) => encloseAst(a, this.#env(m.map((v) => Iv.point(v)), bits), bits).mid));
      } catch {
        return null;
      }
      const det = Jm[0][0].multiply(Jm[1][1]).subtract(Jm[0][1].multiply(Jm[1][0]));
      if (isZero3(det))
        return null;
      const Y = [[Jm[1][1].divide(det), Jm[0][1].negate().divide(det)], [Jm[1][0].negate().divide(det), Jm[0][0].divide(det)]];
      const K = [0, 1].map((i) => {
        let acc = Iv.point(m[i]).sub(Fm[0].scale(Y[i][0]).add(Fm[1].scale(Y[i][1])));
        for (let j = 0;j < 2; j++) {
          const e = Iv.point(i === j ? ONE3 : ZERO4).sub(Jx[0][j].scale(Y[i][0]).add(Jx[1][j].scale(Y[i][1])));
          acc = acc.add(e.mul(Xb[j].sub(Iv.point(m[j]))));
        }
        return acc.roundOut(bits);
      });
      const inside = K.every((iv, i) => iv.lo.compareTo(Xb[i].lo) > 0 && iv.hi.compareTo(Xb[i].hi) < 0);
      if (inside) {
        let cur = K;
        for (let r = 0;r < 6; r++) {
          const nx = this.#krawczykStep(cur, bits);
          if (!nx)
            break;
          cur = nx;
        }
        return cur;
      }
      const next = K.map((iv, i) => iv.intersect(Xb[i]));
      if (next.some((iv) => iv === null))
        return null;
      if (next.every((iv, i) => iv.width.multiply(TWO).compareTo(Xb[i].width) > 0))
        return null;
      Xb = next;
    }
    return null;
  }
  #krawczykStep(Xb, bits) {
    const m = Xb.map((iv) => iv.mid);
    try {
      const Fm = this.f.map((a) => encloseAst(a, this.#env(m.map((v) => Iv.point(v)), bits), bits));
      const Jx = this.J.map((row) => row.map((a) => encloseAst(a, this.#env(Xb, bits), bits)));
      const Jm = Jx.map((row) => row.map((iv) => iv.mid));
      const det = Jm[0][0].multiply(Jm[1][1]).subtract(Jm[0][1].multiply(Jm[1][0]));
      if (isZero3(det))
        return null;
      const Y = [[Jm[1][1].divide(det), Jm[0][1].negate().divide(det)], [Jm[1][0].negate().divide(det), Jm[0][0].divide(det)]];
      const K = [0, 1].map((i) => {
        let acc = Iv.point(m[i]).sub(Fm[0].scale(Y[i][0]).add(Fm[1].scale(Y[i][1])));
        for (let j = 0;j < 2; j++) {
          const e = Iv.point(i === j ? ONE3 : ZERO4).sub(Jx[0][j].scale(Y[i][0]).add(Jx[1][j].scale(Y[i][1])));
          acc = acc.add(e.mul(Xb[j].sub(Iv.point(m[j]))));
        }
        return acc.roundOut(bits);
      });
      const next = K.map((iv, i) => iv.intersect(Xb[i]));
      if (next.some((iv) => iv === null))
        return null;
      if (next.every((iv, i) => iv.width.compareTo(Xb[i].width) >= 0))
        return null;
      return next;
    } catch {
      return null;
    }
  }
  #describe(box, bits) {
    const Jb = this.J.map((row) => row.map((a) => encloseAst(a, this.#env(box, bits), bits)));
    const tr = Jb[0][0].add(Jb[1][1]);
    const det = Jb[0][0].mul(Jb[1][1]).sub(Jb[0][1].mul(Jb[1][0]));
    const disc = tr.mul(tr).sub(det.scale(Q3(4)));
    const sg = (iv) => iv.lo.numerator > 0n ? 1 : iv.hi.numerator < 0n ? -1 : iv.isPoint ? 0 : null;
    const [st, sd, sc] = [sg(tr), sg(det), sg(disc)];
    let kind = null;
    let stability = null;
    let hyperbolic = null;
    if (sd === -1)
      [kind, stability, hyperbolic] = ["saddle", "unstable", true];
    else if (sd === 1 && st !== null && st !== 0) {
      hyperbolic = true;
      stability = st < 0 ? "asymptotically stable" : "unstable";
      kind = sc === -1 ? `${st < 0 ? "stable" : "unstable"} spiral` : sc === 1 ? `${st < 0 ? "stable" : "unstable"} node` : `${st < 0 ? "stable" : "unstable"} node or spiral`;
    } else if (sd === 1 && st === null) {
      [kind, stability, hyperbolic] = ["centre or spiral: the trace is not separated from 0", null, null];
    } else if (sd === 1 && st === 0) {
      [kind, stability, hyperbolic] = ["centre of the linear part (a centre or a weak spiral)", null, false];
    }
    return {
      _box: box,
      point: box.map((iv) => iv.toRationalInterval()),
      unique: true,
      jacobian: Jb.map((row) => row.map((iv) => iv.toRationalInterval())),
      trace: tr.toRationalInterval(),
      determinant: det.toRationalInterval(),
      kind,
      stability,
      hyperbolic
    };
  }
  conserves(H) {
    const h = A4(H);
    return vanishesIdentically(add7(mul7(D3(h, this.variables[0]), this.f[0]), mul7(D3(h, this.variables[1]), this.f[1])));
  }
  along(V) {
    const h = A4(V);
    return F2(tidy(add7(mul7(D3(h, this.variables[0]), this.f[0]), mul7(D3(h, this.variables[1]), this.f[1]))));
  }
  orbit({ from, until, ...rest }) {
    return solve2({ f: this.f.map(F2), vars: this.variables, y0: from, until, params: this.params, ...rest });
  }
}
function planarSystem(field, variables, opts) {
  return new PlanarSystem(field, variables, opts);
}
function seriesOf(N, D0, n) {
  const out = [];
  for (let k = 0;k <= n; k++) {
    let s = N[k] ?? ZERO4;
    for (let j = 1;j <= k; j++)
      s = s.subtract((D0[j] ?? ZERO4).multiply(out[k - j]));
    out.push(s.divide(D0[0]));
  }
  return out;
}
var shiftPoly = (p, c) => {
  let out = [ZERO4];
  for (let k = p.length - 1;k >= 0; k--)
    out = add(mul(out, [c, ONE3]), [p[k]]);
  return out;
};
var seriesText = (coeffs, x, r) => {
  const parts = [];
  coeffs.forEach((c, k) => {
    if (isZero3(c))
      return;
    const X = v(x);
    const m = k === 0 ? num(c) : mul7(num(c), k === 1 ? X : pw3(X, num(k)));
    parts.push(m);
  });
  const body = F2(sumAst(parts.map(tidy)));
  if (isZero3(r))
    return `${body} + …`;
  const lead = r.equals(ONE3) ? x : `${x}^(${r})`;
  return `${lead}*(${body} + …)`;
};
function seriesSolution({ p = 0, q = 0, about = 0, order = 8, x = "x" }) {
  const c = qOf2(about);
  const read = (e) => {
    const rf = rationalFunction(tidy(A4(e)), x);
    if (!rf)
      refuse("no-series", "series solutions here need p and q to be rational functions with rational coefficients");
    const g = gcd4(rf.num, rf.den);
    return { num: shiftPoly(divmod(rf.num, g).quo, c), den: shiftPoly(divmod(rf.den, g).quo, c) };
  };
  const pr = read(p);
  const qr = read(q);
  const pole = (r) => {
    let k = 0;
    let d = r.den;
    while (isZero3(d[0])) {
      d = d.slice(1);
      k++;
    }
    return { k, den: d };
  };
  const pp = pole(pr);
  const qp = pole(qr);
  const out = { about: c, notes: [], solutions: [] };
  const shiftedX = isZero3(c) ? x : `(${x} - ${c})`;
  out.radius = nearestRoot([pp.den, qp.den]);
  const W = [pp.den, qp.den].map(inverseRootBound).reduce((u, v) => u.compareTo(v) > 0 ? u : v);
  out.provenRadius = isZero3(W) ? Infinity : ONE3.divide(W);
  const attach = (sol, r, delta, Pnum, Qnum) => {
    const data = { a: sol.coefficients, r, delta, N: order, P: { num: Pnum, den: pp.den }, Q: { num: Qnum, den: qp.den }, R: out.provenRadius };
    sol.remainder = (rho) => seriesTail(data, qOf2(rho));
    sol.enclose = (at) => {
      const h = qOf2(at).subtract(c);
      let partial = ZERO4;
      for (let k = sol.coefficients.length - 1;k >= 0; k--)
        partial = partial.multiply(h).add(sol.coefficients[k]);
      const bound = isZero3(h) ? ZERO4 : seriesTail(data, h.abs()).bound;
      return { at: qOf2(at), partial, bound, low: partial.subtract(bound), high: partial.add(bound), exponent: sol.exponent };
    };
    return sol;
  };
  if (pp.k === 0 && qp.k === 0) {
    out.kind = "ordinary";
    const ps = seriesOf(pr.num, pr.den, order);
    const qs = seriesOf(qr.num, qr.den, order);
    for (const [a0, a1] of [[ONE3, ZERO4], [ZERO4, ONE3]]) {
      const a = [a0, a1];
      for (let n = 0;n + 2 <= order; n++) {
        let s = ZERO4;
        for (let k = 0;k <= n; k++)
          s = s.add(ps[k].multiply(Q3(n - k + 1)).multiply(a[n - k + 1])).add(qs[k].multiply(a[n - k]));
        a.push(s.negate().divide(Q3((n + 2) * (n + 1))));
      }
      out.solutions.push(attach({ exponent: ZERO4, coefficients: a, text: seriesText(a, shiftedX, ZERO4) }, ZERO4, ONE3.negate(), [ZERO4, ...pr.num], [ZERO4, ZERO4, ...qr.num]));
    }
    return out;
  }
  if (pp.k > 1 || qp.k > 2) {
    out.kind = "irregular singular";
    out.notes.push("the point is an irregular singular point: the Frobenius method does not apply");
    return out;
  }
  out.kind = "regular singular";
  const Pnum = pp.k === 1 ? pr.num : [ZERO4, ...pr.num];
  const Qnum = qp.k === 2 ? qr.num : qp.k === 1 ? [ZERO4, ...qr.num] : [ZERO4, ZERO4, ...qr.num];
  const Ps = seriesOf(Pnum, pp.den, order);
  const Qs = seriesOf(Qnum, qp.den, order);
  const ind = [Qs[0], Ps[0].subtract(ONE3), ONE3];
  out.indicial = `${polyText(ind, "r")} = 0`;
  const roots = characteristicRoots(ind);
  if (!roots || roots.some((r) => r.kind !== "real" || r.value === null)) {
    out.exponents = roots ? roots.map((r) => r.text) : null;
    out.notes.push("the exponents are not rational: the series have irrational or complex powers and are not built here");
    return out;
  }
  const rs = roots.flatMap((r) => Array.from({ length: r.multiplicity }, () => r.value)).sort((u, v) => v.compareTo(u));
  out.exponents = rs;
  const indAt = (r) => r.multiply(r.subtract(ONE3)).add(Ps[0].multiply(r)).add(Qs[0]);
  const build = (r) => {
    const a = [ONE3];
    for (let n = 1;n <= order; n++) {
      let s = ZERO4;
      for (let k = 1;k <= n; k++)
        s = s.add(Ps[k].multiply(r.add(Q3(n - k))).add(Qs[k]).multiply(a[n - k]));
      const lead = indAt(r.add(Q3(n)));
      if (isZero3(lead)) {
        if (!isZero3(s))
          return null;
        a.push(ZERO4);
      } else
        a.push(s.negate().divide(lead));
    }
    return a;
  };
  const deltaAt = (r) => r.multiply(TWO).subtract(ONE3).add(Ps[0]);
  const first = build(rs[0]);
  out.solutions.push(attach({ exponent: rs[0], coefficients: first, text: seriesText(first, shiftedX, rs[0]) }, rs[0], deltaAt(rs[0]), Pnum, Qnum));
  const gap = rs[0].subtract(rs[1]);
  if (isZero3(gap))
    out.notes.push("the exponents are equal: the second solution is y₁·log x plus another series");
  else {
    const second = build(rs[1]);
    if (second)
      out.solutions.push(attach({ exponent: rs[1], coefficients: second, text: seriesText(second, shiftedX, rs[1]) }, rs[1], deltaAt(rs[1]), Pnum, Qnum));
    else
      out.notes.push(`the exponents differ by the whole number ${gap} and the smaller one needs a logarithm: the second solution is c·y₁·log x plus a series`);
  }
  return out;
}
var lnBig = (n) => {
  if (n < 0n)
    n = -n;
  if (n === 0n)
    return -Infinity;
  const bits = n.toString(2).length;
  const shift = Math.max(0, bits - 53);
  return Math.log(Number(n >> BigInt(shift))) + shift * Math.LN2;
};
var lnQ = (q) => lnBig(q.numerator) - lnBig(q.denominator);
var powQ = (q, n) => {
  let r = ONE3;
  let b = q;
  let e = n;
  while (e > 0) {
    if (e & 1)
      r = r.multiply(b);
    b = b.multiply(b);
    e >>= 1;
  }
  return r;
};
function roundUp(x, digits = 3) {
  if (isZero3(x))
    return ZERO4;
  const e = Math.floor(lnQ(x) / Math.LN10);
  const k = digits - 1 - e;
  const scale = k >= 0 ? new Rational2(10n ** BigInt(k)) : new Rational2(1n, 10n ** BigInt(-k));
  return new Rational2(x.multiply(scale).ceil()).divide(scale);
}
function inverseRootBound(d) {
  let e = [...d];
  while (e.length > 1 && isZero3(e[e.length - 1]))
    e.pop();
  const m = e.length - 1;
  if (m < 1)
    return ZERO4;
  e.reverse();
  let steps = 0;
  while (steps < 6) {
    const size = e.reduce((s, v) => Math.max(s, v.numerator.toString(2).length + v.denominator.toString(2).length), 0);
    if (size > 6000)
      break;
    const flipped = e.map((v, k) => k % 2 ? v.negate() : v);
    const prod = mul(e, flipped);
    e = Array.from({ length: m + 1 }, (_, k) => prod[2 * k] ?? ZERO4);
    const lead = e[m];
    e = e.map((v) => v.divide(lead));
    steps += 1;
  }
  const pow = 2 ** steps;
  const ratios = [];
  for (let k = 1;k <= m; k++)
    ratios.push(e[m - k].divide(e[m]).abs());
  let ln = -Infinity;
  ratios.forEach((q, i) => {
    if (!isZero3(q))
      ln = Math.max(ln, (Math.LN2 + lnQ(q) / (i + 1)) / pow);
  });
  if (ln === -Infinity)
    return ZERO4;
  let w = Math.exp(ln) * (1 + 0.000000001);
  for (let tries = 0;tries < 60; tries++) {
    const digits = 12 - Math.floor(Math.log10(w));
    const scale = digits >= 0 ? 10n ** BigInt(digits) : 1n;
    const W = digits >= 0 ? new Rational2(BigInt(Math.ceil(w * Number(scale))), scale) : new Rational2(BigInt(Math.ceil(w)));
    const ok = ratios.every((q, i) => isZero3(q) || powQ(W, pow * (i + 1)).compareTo(q.multiply(powQ(TWO, i + 1))) >= 0);
    if (ok)
      return W;
    w *= 1 + 0.0000001;
  }
  refuse("no-series", "could not prove a bound for the singular points of this equation");
}
var TAIL_FROM = 120;
function supBound(fn, s, R) {
  const { num: N, den } = fn;
  let m = den.length - 1;
  while (m > 0 && isZero3(den[m]))
    m--;
  const L = Math.max(TAIL_FROM, N.length + 1);
  fn.series ??= seriesOf(N, den, L - 1);
  let M = ZERO4;
  let sp = ONE3;
  for (let k = 1;k < L; k++) {
    sp = sp.multiply(s);
    if (isZero3(fn.series[k]))
      continue;
    const v = roundUp(fn.series[k].abs().multiply(sp), 6);
    if (v.compareTo(M) > 0)
      M = v;
  }
  if (m === 0)
    return M;
  const j0 = L - (N.length - 1);
  const ratio = s.divide(R);
  if (Q3(j0 + m, j0 + 1).multiply(ratio).compareTo(ONE3) >= 0)
    return null;
  let binom = ONE3;
  for (let i = 1;i <= m - 1; i++)
    binom = binom.multiply(Q3(j0 + i, i));
  let top = ZERO4;
  for (let k = N.length - 1;k >= 0; k--)
    top = top.multiply(s).add(N[k].abs());
  const tail = roundUp(top.multiply(binom).multiply(powQ(ratio, j0)).divide(den[0].abs()), 6);
  return tail.compareTo(M) > 0 ? tail : M;
}
function seriesTail({ a, r, delta, N, P: Pd, Q: Qd, R }, rho) {
  if (rho.compareTo(ZERO4) <= 0)
    refuse("no-series", "the radius has to be positive");
  if (R !== Infinity && rho.compareTo(R) >= 0)
    refuse("no-series", `a remainder is proven only inside the disc of radius ${Number(R.toNumber().toPrecision(6))}, short of the nearest singular point`);
  if (Q3(N + 1).add(delta).compareTo(ZERO4) <= 0)
    refuse("no-series", "take more terms: the remainder bound starts past the difference of the exponents");
  const absR = r.abs();
  const candidates = [];
  if (R === Infinity)
    for (let j = 1;j <= 6; j++)
      candidates.push(rho.multiply(powQ(TWO, j)));
  else {
    for (let j = 1;j <= 7; j++) {
      const s = roundUp(rho.add(R.subtract(rho).multiply(Q3(j, 8))), 4);
      if (s.compareTo(rho) > 0 && s.compareTo(R) < 0)
        candidates.push(s);
    }
  }
  let best = null;
  for (const s of candidates) {
    const MP = supBound(Pd, s, R);
    const MQ = supBound(Qd, s, R);
    if (!MP || !MQ)
      continue;
    const cAt = (j) => MP.multiply(absR.add(Q3(j))).add(MQ);
    const t = rho.divide(s);
    let S = ZERO4;
    let sp = ONE3;
    for (let j = 0;j <= N; j++) {
      if (!isZero3(a[j]))
        S = S.add(cAt(j).multiply(a[j].abs()).multiply(sp));
      sp = sp.multiply(s);
    }
    S = roundUp(S, 15);
    const target = ONE3.add(t).divide(TWO);
    let n = N + 1;
    let tn = roundUp(powQ(t, n), 15);
    let acc = ZERO4;
    let B = null;
    for (let step = 0;step < 400; step++) {
      const lead = Q3(n).multiply(Q3(n).add(delta));
      const eps = cAt(n).divide(lead);
      const ratio = ONE3.add(eps).multiply(t);
      if (ratio.compareTo(target) <= 0) {
        B = acc.add(S.multiply(tn).divide(lead.multiply(ONE3.subtract(ratio))));
        break;
      }
      acc = roundUp(acc.add(S.multiply(tn).divide(lead)), 15);
      S = roundUp(S.multiply(ONE3.add(eps)), 15);
      tn = roundUp(tn.multiply(t), 15);
      n += 1;
    }
    if (B && (!best || B.compareTo(best) < 0))
      best = B;
  }
  if (!best)
    refuse("no-series", `no remainder could be proven out to radius ${rho}: take a smaller radius`);
  const bound = roundUp(best);
  return { radius: rho, terms: N + 1, bound, approx: bound.toNumber(), text: `for |x| ≤ ${rho} from the centre, the terms beyond degree ${N} add up to at most ${bound.toNumber().toExponential(2)}` };
}
function nearestRoot(polys) {
  let best = Infinity;
  for (const p of polys) {
    const n = p.length - 1;
    if (n < 1)
      continue;
    const cf = p.map((c) => c.toNumber());
    let zs = Array.from({ length: n }, (_, k) => [0.4 * Math.cos(2.1 * k + 0.3) + 0.5, 0.9 * Math.sin(2.1 * k + 0.3)]);
    const ev = ([re, im]) => {
      let a = [0, 0];
      for (let k = n;k >= 0; k--)
        a = [a[0] * re - a[1] * im + cf[k], a[0] * im + a[1] * re];
      return a;
    };
    for (let it = 0;it < 200; it++) {
      zs = zs.map((z, i) => {
        let den = [cf[n], 0];
        zs.forEach((w, j) => {
          if (j === i)
            return;
          const d = [z[0] - w[0], z[1] - w[1]];
          den = [den[0] * d[0] - den[1] * d[1], den[0] * d[1] + den[1] * d[0]];
        });
        const f = ev(z);
        const m = den[0] * den[0] + den[1] * den[1] || 0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001;
        return [z[0] - (f[0] * den[0] + f[1] * den[1]) / m, z[1] - (f[1] * den[0] - f[0] * den[1]) / m];
      });
    }
    for (const z of zs)
      best = Math.min(best, Math.hypot(z[0], z[1]));
  }
  return best;
}
// ../../shelf/analytic/src/trigpoly.js
var HALF3 = new Rational2(1n, 2n);
var put = (P, k, a, b) => {
  if (k < 0) {
    k = -k;
    b = b.negate();
  }
  if (k === 0)
    b = ZERO4;
  const [a0, b0] = P.get(k) ?? [ZERO4, ZERO4];
  P.set(k, [a0.add(a), b0.add(b)]);
};
var constant = (c) => new Map([[0, [c, ZERO4]]]);
var addP2 = (A, B, sign = 1) => {
  const out = new Map([...A].map(([k, v]) => [k, [...v]]));
  for (const [k, [a, b]] of B)
    put(out, k, sign > 0 ? a : a.negate(), sign > 0 ? b : b.negate());
  return out;
};
var scaleP2 = (A, c) => new Map([...A].map(([k, [a, b]]) => [k, [a.multiply(c), b.multiply(c)]]));
function mulP2(A, B) {
  const out = new Map;
  for (const [m, [a1, b1]] of A)
    for (const [n, [a2, b2]] of B) {
      const cc = a1.multiply(a2).multiply(HALF3);
      const ss = b1.multiply(b2).multiply(HALF3);
      const sc = b1.multiply(a2).multiply(HALF3);
      const cs = a1.multiply(b2).multiply(HALF3);
      put(out, m - n, cc.add(ss), sc.subtract(cs));
      put(out, m + n, cc.subtract(ss), sc.add(cs));
    }
  return out;
}
function trigPolynomial(ast, modeOf) {
  const go = (t) => {
    const c = constantRational(t);
    if (c !== null)
      return constant(c);
    if (t.type === "call" && (t.name === "sin" || t.name === "cos")) {
      const k = modeOf(t.args[0]);
      if (k === null)
        return null;
      const P = new Map;
      put(P, k, t.name === "cos" ? ONE3 : ZERO4, t.name === "sin" ? ONE3 : ZERO4);
      return P;
    }
    if (t.type !== "op")
      return null;
    const A = go(t.args[0]);
    if (A === null)
      return null;
    if (t.op === "neg")
      return scaleP2(A, ONE3.negate());
    if (t.op === "^") {
      const e = constantRational(t.args[1]);
      if (e === null || e.denominator !== 1n || e.numerator < 0n || e.numerator > 12n)
        return null;
      let out = constant(ONE3);
      for (let i = 0n;i < e.numerator; i++)
        out = mulP2(out, A);
      return out;
    }
    if (t.op === "/") {
      const d = constantRational(t.args[1]);
      return d === null || d.numerator === 0n ? null : scaleP2(A, d.reciprocal());
    }
    const B = go(t.args[1]);
    if (B === null)
      return null;
    if (t.op === "+")
      return addP2(A, B);
    if (t.op === "-")
      return addP2(A, B, -1);
    if (t.op === "*")
      return mulP2(A, B);
    return null;
  };
  const P = go(ast);
  if (P === null)
    return null;
  return [...P].map(([k, [a, b]]) => ({ k, a, b })).filter((m) => m.a.numerator !== 0n || m.b.numerator !== 0n).sort((x, y) => x.k - y.k);
}

// ../../shelf/analytic/src/characteristics.js
var qOf3 = (x) => x instanceof Rational2 ? x : typeof x === "string" || typeof x === "number" ? toRational(x) : toQ(x);
var subst8 = (t, name, by) => t.type === "var" ? t.name === name ? by : t : t.args ? { ...t, args: t.args.map((a) => subst8(a, name, by)) } : t;
var out4 = (iv) => iv.toRationalInterval();
function leastOn(ast, name, a, b, bits) {
  const enc = (l, r) => encloseAst(ast, { [name]: l.equals(r) ? Iv.point(l) : new Iv(l, r) }, bits);
  let upper = [a, b, a.add(b).divide(TWO)].map((p) => enc(p, p).hi).reduce((m, q) => q.compareTo(m) < 0 ? q : m);
  let cells = [[a, b, enc(a, b).lo]];
  let lower = cells[0][2];
  const tol = new Rational2(1n, 1n << 30n);
  for (let round = 0;round < 48 && upper.subtract(lower).compareTo(tol) > 0 && cells.length < 4096; round++) {
    const next = [];
    for (const [l, r] of cells) {
      const m = l.add(r).divide(TWO);
      const top = enc(m, m).hi;
      if (top.compareTo(upper) < 0)
        upper = top;
      for (const [p, q] of [[l, m], [m, r]])
        next.push([p, q, enc(p, q).lo]);
    }
    cells = next.filter((c) => c[2].compareTo(upper) <= 0);
    lower = cells.map((c) => c[2]).reduce((m, q) => q.compareTo(m) < 0 ? q : m);
  }
  return new Iv(lower, upper);
}
function positiveOn(ast, name, a, b, bits, depth = 14) {
  let lo;
  try {
    lo = encloseAst(ast, { [name]: new Iv(a, b) }, bits).lo;
  } catch {
    lo = null;
  }
  if (lo !== null && lo.numerator > 0n)
    return true;
  if (depth === 0)
    return false;
  const m = a.add(b).divide(TWO);
  return positiveOn(ast, name, a, m, bits, depth - 1) && positiveOn(ast, name, m, b, bits, depth - 1);
}

class TransportSolution {
  constructor(spec) {
    Object.assign(this, spec);
  }
  at(xv, tv = 0) {
    const [X, T] = [qOf3(xv), qOf3(tv)];
    const foot = this._foot(X, T, this._bits).roundOut(this._bits);
    const f0 = foot.lo.equals(foot.hi) ? constantRational(this._initial, { [this.variables.x]: foot.lo }) : null;
    let val = f0 !== null ? Iv.point(f0) : encloseAst(this._initial, { [this.variables.x]: foot }, this._bits);
    const { k, s } = this._along;
    if (k.numerator !== 0n) {
      if (T.numerator !== 0n) {
        const E = encloseAst(toAst("exp(a_)"), { a_: Iv.point(k.multiply(T).negate()) }, this._bits);
        val = val.mul(E).add(Iv.point(ONE3).sub(E).scale(s.divide(k)));
      }
    } else if (s.numerator !== 0n)
      val = val.add(Iv.point(s.multiply(T)));
    return { value: out4(val.roundOut(this._bits)), foot: out4(foot) };
  }
  residual(xv, tv) {
    if (!this._residual)
      refuse("no-formula", "there is no closed formula to differentiate: compare .at() with a difference quotient instead");
    const { x, t } = this.variables;
    const env = { [x]: qOf3(xv), [t]: qOf3(tv) };
    const exact = constantRational(this._residual, env);
    if (exact !== null)
      return new RationalInterval2(exact, exact);
    return out4(encloseAst(this._residual, { [x]: Iv.point(env[x]), [t]: Iv.point(env[t]) }, this._bits));
  }
}
function transport({ speed, decay = 0, source = 0, initial, interval = null, digits = 12, order = 8, tol = "1e-8", x = "x", t = "t", u = "u" }) {
  if (initial === undefined || speed === undefined)
    refuse("bad-problem", "give the speed and the initial values");
  const c = simplify(toAst(typeof speed === "number" ? String(speed) : speed));
  const f = toAst(typeof initial === "number" ? String(initial) : initial);
  const k = constantRational(toAst(String(decay)));
  const s = constantRational(toAst(String(source)));
  if (k === null || s === null)
    refuse("bad-problem", "decay and source must be numbers");
  for (const name of freeVariables(f))
    if (name !== x)
      refuse("unbound", `the initial values are a formula in ${x} alone, but ${name} appears`);
  const cv = freeVariables(c);
  for (const name of cv)
    if (![x, t, u].includes(name))
      refuse("unbound", `${name} has no value: the speed is a formula in ${x}, ${t} or ${u}`);
  const bits = bitsForDigits(digits) + 32;
  const X = v(x);
  const Tt = v(t);
  const equation = `${u}_${t} + (${format(c)})*${u}_${x}${k.numerator === 0n ? "" : ` + ${k}*${u}`} = ${s}`;
  const base = { equation, variables: { x, t, u }, _initial: f, _along: { k, s }, _bits: bits };
  const formulaFrom = (footAst) => {
    let body = subst8(f, x, footAst);
    if (k.numerator !== 0n) {
      const E = call("exp", op("neg", op("*", num(k), Tt)));
      body = op("*", body, E);
      if (s.numerator !== 0n)
        body = op("+", body, op("*", num(s.divide(k)), op("-", num(ONE3), E)));
    } else if (s.numerator !== 0n)
      body = op("+", body, op("*", num(s), Tt));
    return simplify(body);
  };
  const residualOf = (U) => {
    let r = op("+", derivative(U, t), op("*", c, derivative(U, x)));
    if (k.numerator !== 0n)
      r = op("+", r, op("*", num(k), U));
    if (s.numerator !== 0n)
      r = op("-", r, num(s));
    return simplify(r);
  };
  const neverLinear = { never: true, time: null, reason: `the speed does not involve ${u}, so the characteristics are the solutions of one ordinary equation d${x}/d${t} = c and two of them never meet` };
  if (cv.has(u)) {
    if (cv.has(x) || cv.has(t))
      refuse("unsupported", `a speed that involves ${u} together with ${x} or ${t} is not handled: the characteristics are then not straight lines`);
    if (k.numerator !== 0n || s.numerator !== 0n)
      refuse("unsupported", `with a speed that involves ${u}, decay and source must be 0 here`);
    const F = simplify(subst8(c, u, f));
    const dF = simplify(derivative(F, x));
    const G1 = (T) => op("+", num(ONE3), op("*", dF, num(T)));
    const [a, b] = interval ? interval.map(qOf3) : [null, null];
    if (interval && a.compareTo(b) >= 0)
      refuse("bad-problem", "the interval must have a < b");
    const where = interval ? `starting points in [${a}, ${b}]` : "all starting points";
    let crossing;
    if (weakSign(dF, {}) >= 1 || dF.type === "num" && dF.value.numerator >= 0n) {
      crossing = { never: true, time: null, reason: `the speed F(ξ) = ${format(F)} of the characteristic from ξ never decreases (F′ = ${format(dF)} ≥ 0 everywhere), so later characteristics never catch earlier ones` };
    } else if (interval) {
      const m = leastOn(dF, x, a, b, bits);
      if (m.lo.numerator >= 0n)
        crossing = { never: true, time: null, reason: `F′ = ${format(dF)} ≥ 0 for ${where}, so those characteristics never cross` };
      else if (m.hi.numerator < 0n) {
        const time = new Iv(m.lo.reciprocal().negate(), m.hi.reciprocal().negate());
        crossing = { never: false, time: out4(time), reason: `characteristics first cross at t = −1/min F′, with F(ξ) = ${format(F)} and min F′ in [${m.lo.toNumber()}, ${m.hi.toNumber()}] over ${where}` };
      } else
        crossing = { never: null, time: null, reason: `the least value of F′ over ${where} could not be separated from 0` };
    } else {
      crossing = { never: null, time: null, reason: `whether characteristics cross depends on the least value of F′ = ${format(dF)}; pass interval: [a, b] for the breaking time over starting points in [a, b]` };
    }
    return new TransportSolution({
      ...base,
      kind: "quasilinear",
      characteristics: `${x} = ξ + (${format(F)} at ${x} = ξ)*${t}: straight lines, ${u} constant on each`,
      foot: null,
      formula: null,
      implicit: `${u} = f(ξ) with ξ + (${format(F)} at ${x} = ξ)*${t} = ${x}`,
      crossing,
      _foot(xq, tq, bb) {
        if (tq.numerator < 0n)
          refuse("bad-point", `${t} must be ≥ 0`);
        if (tq.numerator === 0n)
          return Iv.point(xq);
        if (crossing.never === false && tq.compareTo(crossing.time.low) >= 0) {
          refuse("crossed", `characteristics have crossed by ${t} = ${tq} (the breaking time is about ${crossing.time.low.toNumber()}): the equation has no single-valued solution there`);
        }
        const G = (p) => encloseAst(F, { [x]: Iv.point(p) }, bb).scale(tq).add(Iv.point(p.subtract(xq)));
        let L;
        let R;
        if (interval) {
          [L, R] = [a, b];
          if (!(G(L).hi.numerator <= 0n && G(R).lo.numerator >= 0n))
            refuse("outside", `no characteristic from a starting point in [${a}, ${b}] is shown to pass through (${xq}, ${tq})`);
        } else {
          let W = ONE3;
          for (let i = 0;; i++) {
            [L, R] = [xq.subtract(W), xq.add(W)];
            if (G(L).hi.numerator <= 0n && G(R).lo.numerator >= 0n)
              break;
            if (i > 60)
              refuse("no-bracket", `no starting point was bracketed for (${xq}, ${tq})`);
            W = W.multiply(TWO);
          }
        }
        if (crossing.never !== true && !positiveOn(G1(tq), x, L, R, bb)) {
          refuse("crossed", `1 + F′(ξ)*${t} > 0 could not be shown for ξ in [${L}, ${R}] at ${t} = ${tq}: characteristics may have crossed`);
        }
        const tol = new Rational2(1n, 1n << BigInt(bb));
        while (R.subtract(L).compareTo(tol) > 0) {
          const m = L.add(R).divide(TWO);
          const g = G(m);
          if (g.hi.numerator <= 0n)
            L = m;
          else if (g.lo.numerator >= 0n)
            R = m;
          else
            break;
        }
        return new Iv(L, R);
      }
    });
  }
  const cConst = constantRational(c);
  if (cConst !== null) {
    const footAst = simplify(op("-", X, op("*", num(cConst), Tt)));
    const U = formulaFrom(footAst);
    return new TransportSolution({
      ...base,
      kind: "constant speed",
      characteristics: `${format(footAst)} = const`,
      foot: format(footAst),
      formula: format(U),
      crossing: { never: true, time: null, reason: "the characteristics are parallel straight lines" },
      _residual: residualOf(U),
      _foot: (xq, tq) => Iv.point(xq.subtract(cConst.multiply(tq)))
    });
  }
  const a1 = constantRational(simplify(derivative(c, x)));
  const b1 = a1 !== null && a1.numerator !== 0n ? constantRational(simplify(subst8(c, x, num(ZERO4)))) : null;
  if (b1 !== null && !cv.has(t)) {
    const shift = b1.divide(a1);
    const E = call("exp", op("neg", op("*", num(a1), Tt)));
    const footAst = simplify(op("-", op("*", op("+", X, num(shift)), E), num(shift)));
    const U = formulaFrom(footAst);
    return new TransportSolution({
      ...base,
      kind: "linear speed",
      characteristics: `${format(simplify(op("*", op("+", X, num(shift)), E)))} = const`,
      foot: format(footAst),
      formula: format(U),
      crossing: neverLinear,
      _residual: residualOf(U),
      _foot(xq, tq, bb) {
        if (tq.numerator === 0n)
          return Iv.point(xq);
        const e = encloseAst(toAst("exp(a_)"), { a_: Iv.point(a1.multiply(tq).negate()) }, bb);
        return e.scale(xq.add(shift)).add(Iv.point(shift.negate()));
      }
    });
  }
  return new TransportSolution({
    ...base,
    kind: "variable speed",
    characteristics: `solutions of d${x}/d${t} = ${format(c)}`,
    foot: null,
    formula: null,
    crossing: neverLinear,
    _foot(xq, tq) {
      if (tq.numerator === 0n)
        return Iv.point(xq);
      const sol = solve2({ f: format(c), vars: [x], time: t, y0: xq, t0: tq, until: 0, order, tol, track: false }).exact();
      if (!sol.complete)
        refuse("no-enclosure", `the characteristic through (${xq}, ${tq}) could not be followed back to ${t} = 0: ${sol.reason ?? "the validated solve stopped early"}`);
      return Iv.from(sol.at(0));
    }
  });
}

// ../../shelf/analytic/src/pde.js
var qOf4 = (x) => x instanceof Rational2 ? x : typeof x === "string" || typeof x === "number" ? toRational(x) : toQ(x);
var Q4 = (n, d = 1) => new Rational2(BigInt(n), BigInt(d));
var ev = (text, env, bits) => encloseAst(typeof text === "string" ? toAst(text) : text, env, bits);
var pt = (q) => Iv.point(q);
var out5 = (iv) => iv.toRationalInterval();
function supAbs(f, a, b, variableName) {
  const r = fn(f, { variable: variableName, params: {} }).range([a, b]).exact();
  return Iv.from(r).mag;
}
var PI3 = (bits) => ev("pi", {}, bits);
var EXP = (iv, bits) => ev("exp(s_)", { s_: iv }, bits);
function geometricTail(rho, N) {
  if (rho.hi.compareTo(ONE3) >= 0)
    return null;
  return rho.hi.pow(N + 1).divide(ONE3.subtract(rho.hi));
}

class SeriesSolution {
  constructor(spec) {
    Object.assign(this, spec);
  }
  at(...point) {
    const bits = this._bits;
    const { partial, tail } = this._at(point.map(qOf4), bits);
    if (tail === null)
      return { value: null, partial: out5(partial), tail: null };
    const t = Iv.sym(tail);
    return { value: out5(partial.add(t).roundOut(bits)), partial: out5(partial.roundOut(bits)), tail: new Rational2(tail.numerator, tail.denominator) };
  }
  formula(terms = this.terms, digits = 6) {
    return this._formula(Math.min(terms, this.terms), digits);
  }
}
var dec = (iv, digits) => {
  const m = Iv.from(iv).mid.toNumber();
  return Math.abs(m) < 10 ** -digits ? 0 : Number(m.toPrecision(digits));
};
var tidyText = (s) => s.replaceAll("+ -", "- ").replace(/(^|[^\d.])1\*/g, "$1").replaceAll("/1)", ")");
function heat({ k = 1, length = 1, initial, ends = "fixed", terms = 8, digits = 10, x = "x" }) {
  const L = qOf4(length);
  const kq = qOf4(k);
  if (kq.numerator <= 0n || L.numerator <= 0n)
    refuse("bad-problem", "k and the length must be positive");
  const kind = ends === "fixed" ? "sine" : ends === "insulated" ? "cosine" : refuse("bad-problem", 'ends is "fixed" or "insulated"');
  const fs = fourier(initial, [0, L], { kind, terms, digits, variable: x }).exact();
  const coeff = kind === "sine" ? fs.b : fs.a;
  const B = supAbs(initial, ZERO4, L, x).multiply(TWO);
  const bits = bitsForDigits(digits) + 32;
  const trig = kind === "sine" ? "sin" : "cos";
  return new SeriesSolution({
    equation: `u_t = ${kq}*u_xx`,
    kind,
    terms,
    length: L,
    k: kq,
    coefficients: coeff.slice(),
    modes: coeff.map((c, n) => ({ n, coefficient: c, rate: tidyText(`${kq}*(${n}*pi/${L})^2`) })).slice(kind === "sine" ? 1 : 0),
    _bits: bits,
    _at([xv, tv], b) {
      if (tv.numerator < 0n)
        refuse("bad-point", "the heat equation runs forward in time: t ≥ 0");
      const pi = PI3(b);
      const w = pi.scale(L.reciprocal());
      let s = kind === "cosine" ? Iv.from(coeff[0]).scale(Q4(1, 2)) : pt(ZERO4);
      for (let n = 1;n <= terms; n++) {
        const wn = w.scale(Q4(n));
        const decay = EXP(wn.mul(wn).scale(kq.multiply(tv)).neg(), b);
        const shape = ev(`${trig}(s_)`, { s_: wn.scale(xv) }, b);
        s = s.add(Iv.from(coeff[n]).mul(decay).mul(shape)).roundOut(b + 16);
      }
      let tail = null;
      if (tv.numerator > 0n) {
        const c = w.mul(w).scale(kq.multiply(tv));
        const rho = EXP(c.scale(Q4(terms + 1)).neg(), b);
        const g = geometricTail(rho, terms);
        tail = g === null ? null : B.multiply(g);
      }
      return { partial: s, tail };
    },
    _formula(N, d) {
      const parts = [];
      if (kind === "cosine")
        parts.push(`${dec(coeff[0], d) / 2}`);
      for (let n = 1;n <= N; n++) {
        const c = dec(coeff[n], d);
        if (c === 0)
          continue;
        parts.push(`${c}*exp(-${kq.multiply(Q4(n * n)).divide(L.multiply(L))}*pi^2*t)*${trig}(${Q4(n).divide(L)}*pi*${x})`);
      }
      return tidyText(parts.join(" + ")) || "0";
    }
  });
}
function laplaceRectangle({ width = 1, height = 1, top, terms = 8, digits = 10, x = "x" }) {
  const a = qOf4(width);
  const b = qOf4(height);
  const finite = finiteRectangle(top, a, b, x, digits);
  if (finite)
    return finite;
  const fs = fourier(top, [0, a], { kind: "sine", terms, digits, variable: x }).exact();
  const B = supAbs(top, ZERO4, a, x).multiply(TWO);
  const bits = bitsForDigits(digits) + 32;
  return new SeriesSolution({
    equation: "u_xx + u_yy = 0",
    kind: "sine",
    terms,
    width: a,
    height: b,
    coefficients: fs.b.slice(),
    modes: fs.b.map((c, n) => ({ n, coefficient: c, shape: `sinh(${n}*pi*y/${a})/sinh(${n}*pi*${b}/${a})*sin(${n}*pi*${x}/${a})` })).slice(1),
    _bits: bits,
    _at([xv, yv], bb) {
      if (yv.numerator < 0n || yv.compareTo(b) > 0 || xv.numerator < 0n || xv.compareTo(a) > 0)
        refuse("bad-point", "the point is outside the rectangle");
      const w = PI3(bb).scale(a.reciprocal());
      let s = pt(ZERO4);
      for (let n = 1;n <= terms; n++) {
        const wn = w.scale(Q4(n));
        const ratio = ev("sinh(p_)/sinh(q_)", { p_: wn.scale(yv), q_: wn.scale(b) }, bb);
        s = s.add(Iv.from(fs.b[n]).mul(ratio).mul(ev("sin(s_)", { s_: wn.scale(xv) }, bb))).roundOut(bb + 16);
      }
      let tail = null;
      if (yv.compareTo(b) < 0) {
        const rho = EXP(w.scale(b.subtract(yv)).neg(), bb);
        const g = geometricTail(rho, terms);
        const fix = pt(ONE3).sub(EXP(w.scale(b.multiply(TWO)).neg(), bb));
        tail = g === null ? null : B.multiply(g).divide(fix.lo);
      }
      return { partial: s, tail };
    },
    _formula(N, d) {
      const parts = [];
      for (let n = 1;n <= N; n++) {
        const c = dec(fs.b[n], d);
        if (c !== 0)
          parts.push(`${c}*sinh(${Q4(n).divide(a)}*pi*y)/sinh(${Q4(n).multiply(b).divide(a)}*pi)*sin(${Q4(n).divide(a)}*pi*${x})`);
      }
      return tidyText(parts.join(" + ")) || "0";
    }
  });
}
function laplaceDisc({ radius = 1, boundary, terms = 8, digits = 10, angle = "theta" }) {
  const R0 = qOf4(radius);
  const finite = finiteDisc(boundary, R0, angle, digits);
  if (finite)
    return finite;
  const inS = substituteAngle(boundary, angle);
  const fs = fourier(inS, [0, 1], { kind: "full", terms, digits, variable: "s_" }).exact();
  const B = supAbs(inS, ZERO4, ONE3, "s_").multiply(TWO);
  const bits = bitsForDigits(digits) + 32;
  return new SeriesSolution({
    equation: "u_rr + u_r/r + u_θθ/r² = 0",
    kind: "full",
    terms,
    radius: R0,
    coefficients: { a: fs.a.slice(), b: fs.b.slice() },
    mean: out5(Iv.from(fs.a[0]).scale(Q4(1, 2))),
    _bits: bits,
    _at([rv, sv], bb) {
      if (rv.numerator < 0n || rv.compareTo(R0) > 0)
        refuse("bad-point", "the point is outside the disc");
      const rho = rv.divide(R0);
      const theta = PI3(bb).scale(TWO.multiply(sv));
      let s = Iv.from(fs.a[0]).scale(Q4(1, 2));
      let rn = ONE3;
      for (let n = 1;n <= terms; n++) {
        rn = rn.multiply(rho);
        const ang = theta.scale(Q4(n));
        const term = Iv.from(fs.a[n]).mul(ev("cos(s_)", { s_: ang }, bb)).add(Iv.from(fs.b[n]).mul(ev("sin(s_)", { s_: ang }, bb)));
        s = s.add(term.scale(rn)).roundOut(bb + 16);
      }
      const g = rho.compareTo(ONE3) < 0 ? geometricTail(pt(rho), terms) : null;
      return { partial: s, tail: g === null ? null : B.multiply(TWO).multiply(g) };
    },
    _formula(N, d) {
      const parts = [`${dec(fs.a[0], d) / 2}`];
      for (let n = 1;n <= N; n++) {
        const [an, bn] = [dec(fs.a[n], d), dec(fs.b[n], d)];
        if (an !== 0)
          parts.push(`${an}*(r/${R0})^${n}*cos(${n}*${angle})`);
        if (bn !== 0)
          parts.push(`${bn}*(r/${R0})^${n}*sin(${n}*${angle})`);
      }
      return tidyText(parts.join(" + "));
    }
  });
}
function substituteAngle(f, angle) {
  const ast = toAst(f);
  const by = op("*", op("*", num(2), { type: "var", name: "pi" }), v("s_"));
  const piTree = toAst("2*pi*s_");
  const sub = (t) => t.type === "var" && t.name === angle ? piTree : t.args ? { ...t, args: t.args.map(sub) } : t;
  return format(sub(ast));
}
function wave({ c = 1, length = null, position = "0", velocity = "0", digits = 12, x = "x" }) {
  const cq = qOf4(c);
  if (cq.numerator <= 0n)
    refuse("bad-problem", "the speed c must be positive");
  const L = length === null ? null : qOf4(length);
  const bits = bitsForDigits(digits) + 32;
  const fAst = toAst(position);
  const gAst = toAst(velocity);
  const gZero = format(gAst) === "0";
  const tol = new Rational2(1n, 10n ** BigInt(digits));
  const fold = (s) => {
    if (L === null)
      return { r: s, sign: 1 };
    const P2 = L.multiply(TWO);
    const kf = s.divide(P2);
    const floor = kf.numerator >= 0n ? kf.numerator / kf.denominator : -((-kf.numerator + kf.denominator - 1n) / kf.denominator);
    let r = s.subtract(P2.multiply(new Rational2(floor)));
    let sign = 1;
    if (r.compareTo(L) > 0) {
      r = P2.subtract(r);
      sign = -1;
    }
    return { r, sign };
  };
  const fAt = (s) => {
    const { r, sign } = fold(s);
    const val = encloseAst(fAst, { [x]: pt(r) }, bits);
    return sign < 0 ? val.neg() : val;
  };
  const GAt = (s) => {
    if (gZero)
      return pt(ZERO4);
    if (L === null) {
      if (s.numerator === 0n)
        return pt(ZERO4);
      const iv = s.numerator > 0n ? quad1(gAst, x, {}, ZERO4, s, { tol, bits }).iv : quad1(gAst, x, {}, s, ZERO4, { tol, bits }).iv.neg();
      return iv;
    }
    const { r } = fold(s);
    return r.numerator === 0n ? pt(ZERO4) : quad1(gAst, x, {}, ZERO4, r, { tol, bits }).iv;
  };
  return {
    equation: `u_tt = ${cq.multiply(cq)}*u_xx`,
    speed: cq,
    length: L,
    at(xv, tv) {
      const X = qOf4(xv);
      const T = qOf4(tv);
      if (L !== null && (X.numerator < 0n || X.compareTo(L) > 0))
        refuse("bad-point", "x is outside the interval");
      const [lo, hi] = [X.subtract(cq.multiply(T)), X.add(cq.multiply(T))];
      const travelling = fAt(lo).add(fAt(hi)).scale(Q4(1, 2));
      const fromVelocity = GAt(hi).sub(GAt(lo)).scale(cq.multiply(TWO).reciprocal());
      return out5(travelling.add(fromVelocity).roundOut(bits));
    },
    travelling: gZero ? { right: format(substituteVar(fAst, x, `${x} - ${cq}*t`)), left: format(substituteVar(fAst, x, `${x} + ${cq}*t`)) } : null,
    modes(N = 6) {
      if (L === null)
        refuse("bad-problem", "standing waves belong to the problem on an interval: pass length");
      const A = fourier(position, [0, L], { kind: "sine", terms: N, digits: Math.min(digits, 10), variable: x }).exact();
      const Bv = gZero ? null : fourier(velocity, [0, L], { kind: "sine", terms: N, digits: Math.min(digits, 10), variable: x }).exact();
      const pi = PI3(bits);
      const res = [];
      for (let n = 1;n <= N; n++) {
        const omega = pi.scale(cq.multiply(Q4(n)).divide(L));
        res.push({
          n,
          frequency: `${cq.multiply(Q4(n)).divide(L)}*pi`,
          cos: A.b[n],
          sin: Bv ? out5(Iv.from(Bv.b[n]).div(omega).roundOut(bits)) : new RationalInterval2(ZERO4, ZERO4)
        });
      }
      return res;
    }
  };
}
function substituteVar(ast, name, text) {
  const by = toAst(text);
  const go = (t) => t.type === "var" && t.name === name ? by : t.args ? { ...t, args: t.args.map(go) } : t;
  return go(ast);
}
function sturmLiouville({ p = "1", q = "0", w = "1", interval, count = 3, from = 0, to = 400, x = "x", width = "1e-6", certify = true, order = 10, tol = "1e-10" }) {
  const [a, b] = interval.map(qOf4);
  const [pA, qA, wA] = [p, q, w].map((e) => toAst(typeof e === "number" ? String(e) : e));
  const pf = compileFloat(pA);
  const qf = compileFloat(qA);
  const wf = compileFloat(wA);
  const shoot = (lam) => {
    const steps = 2000;
    const h = (b.toNumber() - a.toNumber()) / steps;
    let xv = a.toNumber();
    let y = 0;
    let z = pf({ [x]: xv });
    const f = (xx, yy, zz) => [zz / pf({ [x]: xx }), (qf({ [x]: xx }) - lam * wf({ [x]: xx })) * yy];
    for (let i = 0;i < steps; i++) {
      const k1 = f(xv, y, z);
      const k2 = f(xv + h / 2, y + h / 2 * k1[0], z + h / 2 * k1[1]);
      const k3 = f(xv + h / 2, y + h / 2 * k2[0], z + h / 2 * k2[1]);
      const k4 = f(xv + h, y + h * k3[0], z + h * k3[1]);
      y += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      z += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      xv += h;
    }
    return y;
  };
  const found = [];
  const lo0 = typeof from === "number" ? from : toQ(from).toNumber();
  const hi0 = typeof to === "number" ? to : toQ(to).toNumber();
  const scan = 800;
  let prev = shoot(lo0);
  let lamPrev = lo0;
  for (let i = 1;i <= scan && found.length < count; i++) {
    const lam = lo0 + (hi0 - lo0) * i / scan;
    const cur = shoot(lam);
    if (prev === 0 || prev * cur < 0) {
      let [l, r, fl] = [lamPrev, lam, prev];
      for (let it = 0;it < 60; it++) {
        const m = (l + r) / 2;
        const fm = shoot(m);
        if (fl * fm <= 0)
          r = m;
        else
          [l, fl] = [m, fm];
      }
      found.push((l + r) / 2);
    }
    prev = cur;
    lamPrev = lam;
  }
  const half = qOf4(width).divide(TWO);
  const pT = format(pA);
  const rhs = [`z_/(${pT})`, `((${format(qA)}) - lam_*(${format(wA)}))*y_`];
  const endSign = (lam) => {
    const p0 = encloseAst(pA, { [x]: pt(a) }, 96);
    const sol = solve2({ f: rhs, vars: ["y_", "z_"], time: x, y0: [ZERO4, p0.isPoint ? p0.lo : p0.toRationalInterval()], t0: a, until: b, params: { lam_: lam }, order, tol, track: false }).exact();
    if (!sol.complete)
      return null;
    const yb = sol.final[0];
    return yb.low.numerator > 0n ? 1 : yb.high.numerator < 0n ? -1 : null;
  };
  return found.map((est, index) => {
    const centre = toRational(est.toFixed(9));
    const lo = centre.subtract(half);
    const hi = centre.add(half);
    let proven = false;
    if (certify) {
      const s1 = endSign(lo);
      const s2 = s1 === null ? null : endSign(hi);
      proven = s1 !== null && s2 !== null && s1 !== s2;
    }
    return { index: index + 1, eigenvalue: new RationalInterval2(lo, hi), estimate: est, proven };
  });
}
function classifyPDE(coefficients, opts = {}) {
  const [xName, yName] = opts.variables ?? ["x", "y"];
  const { A = "0", B = "0", C = "0" } = Array.isArray(coefficients) ? { A: coefficients[0], B: coefficients[1], C: coefficients[2] } : coefficients;
  const [a, b, c] = [A, B, C].map((t) => toAst(typeof t === "number" ? String(t) : t));
  const disc = simplify(op("-", op("*", b, b), op("*", op("*", num(Q4(4)), a), c)));
  const typeOf = (sign) => sign > 0 ? "hyperbolic" : sign < 0 ? "elliptic" : "parabolic";
  const signOf = (iv) => iv.lo.numerator > 0n ? 1 : iv.hi.numerator < 0n ? -1 : iv.isPoint ? 0 : null;
  const text = format(disc);
  const constant = constantRational(disc);
  let regions;
  if (constant !== null) {
    const t = typeOf(constant.numerator > 0n ? 1 : constant.numerator < 0n ? -1 : 0);
    regions = { hyperbolic: t === "hyperbolic" ? "everywhere" : "nowhere", parabolic: t === "parabolic" ? "everywhere" : "nowhere", elliptic: t === "elliptic" ? "everywhere" : "nowhere" };
  } else {
    regions = { hyperbolic: `${text} > 0`, parabolic: `${text} = 0`, elliptic: `${text} < 0` };
    const free = [...freeVariables(disc)];
    if (free.length === 1) {
      const v = free[0];
      const s = constantRational(simplify(derivative(disc, v)));
      const r = constantRational(disc, { [v]: ZERO4 });
      if (s !== null && r !== null && s.numerator !== 0n) {
        const cut = r.negate().divide(s);
        const [above, below] = s.numerator > 0n ? ["hyperbolic", "elliptic"] : ["elliptic", "hyperbolic"];
        const side = { [above]: `${v} > ${cut}`, [below]: `${v} < ${cut}` };
        regions = { hyperbolic: side.hyperbolic, parabolic: `${v} = ${cut}`, elliptic: side.elliptic };
      }
    }
  }
  const evalAt = (env) => {
    const exact = constantRational(disc, env);
    if (exact !== null)
      return Iv.point(exact);
    return encloseAst(disc, Object.fromEntries(Object.entries(env).map(([k, q]) => [k, q instanceof Iv ? q : Iv.point(q)])), 120);
  };
  return {
    discriminant: text,
    type: constant === null ? null : regions.hyperbolic === "everywhere" ? "hyperbolic" : regions.elliptic === "everywhere" ? "elliptic" : "parabolic",
    regions,
    at(x, y) {
      const s = signOf(evalAt({ [xName]: qOf4(x), [yName]: qOf4(y) }));
      return s === null ? null : typeOf(s);
    },
    on([[x0, x1], [y0, y1]]) {
      const iv = encloseAst(disc, { [xName]: new Iv(qOf4(x0), qOf4(x1)), [yName]: new Iv(qOf4(y0), qOf4(y1)) }, 120);
      const s = signOf(iv);
      return s === null ? null : typeOf(s);
    }
  };
}
function modeReader(x, unitPi) {
  return (arg) => {
    const d = simplify(derivative(arg, x));
    if (freeVariables(d).size)
      return null;
    const at0 = simplify(substitute4(arg, x, num(ZERO4)));
    const zero = constantRational(at0)?.numerator === 0n || piMultiple(at0)?.numerator === 0n;
    if (!zero)
      return null;
    const k = unitPi === null ? constantRational(d) : piMultiple(d)?.divide(unitPi) ?? null;
    return k !== null && k.denominator === 1n && k.abs().numerator <= 512n ? Number(k.numerator) : null;
  };
}
var substitute4 = (t, name, by) => t.type === "var" ? t.name === name ? by : t : t.args ? { ...t, args: t.args.map((u) => substitute4(u, name, by)) } : t;
var coefText = (c, body) => c.equals(ONE3) ? body : c.equals(ONE3.negate()) ? `-${body}` : `${c}*${body}`;
var joinTerms = (parts) => parts.length ? parts.join(" + ").replaceAll("+ -", "- ") : "0";
function finiteDisc(boundary, R0, angle, digits) {
  const modes = trigPolynomial(toAst(boundary), modeReader(angle, null));
  if (!modes || modes.some((m) => m.k < 0))
    return null;
  const bits = bitsForDigits(digits) + 32;
  const K = modes.reduce((m, t) => Math.max(m, t.k), 0);
  const rText = R0.equals(ONE3) ? "r" : `(r/${R0})`;
  const parts = [];
  for (const { k, a, b } of modes) {
    if (k === 0)
      parts.push(`${a}`);
    else {
      const rk = k === 1 ? rText : `${rText}^${k}`;
      const ang = k === 1 ? angle : `${k}*${angle}`;
      if (a.numerator !== 0n)
        parts.push(coefText(a, `${rk}*cos(${ang})`));
      if (b.numerator !== 0n)
        parts.push(coefText(b, `${rk}*sin(${ang})`));
    }
  }
  const closedForm = joinTerms(parts);
  const a0 = modes.find((m) => m.k === 0)?.a ?? ZERO4;
  return new SeriesSolution({
    equation: "u_rr + u_r/r + u_θθ/r² = 0",
    kind: "full",
    exact: true,
    closedForm,
    terms: K,
    radius: R0,
    modes: modes.map(({ k, a, b }) => ({ n: k, a, b })),
    mean: new RationalInterval2(a0, a0),
    _bits: bits,
    _at([rv, sv], bb) {
      if (rv.numerator < 0n || rv.compareTo(R0) > 0)
        refuse("bad-point", "the point is outside the disc");
      const rho = rv.divide(R0);
      let s = pt(ZERO4);
      for (const { k, a, b } of modes) {
        if (k === 0) {
          s = s.add(pt(a));
          continue;
        }
        const turn = TWO.multiply(sv).multiply(Q4(k));
        const exactTrig = (shift) => {
          const tree = cosPi(turn.subtract(shift));
          const c = tree ? constantRational(tree) : null;
          return c !== null ? pt(c) : ev(shift.numerator === 0n ? "cos(s_)" : "sin(s_)", { s_: PI3(bb).scale(turn) }, bb);
        };
        const term = pt(a).mul(exactTrig(ZERO4)).add(pt(b).mul(exactTrig(Q4(1, 2))));
        s = s.add(term.scale(rho.pow(k)));
      }
      return { partial: s, tail: ZERO4 };
    },
    _formula() {
      return closedForm;
    }
  });
}
function finiteRectangle(top, a, b, x, digits) {
  const modes = trigPolynomial(toAst(top), modeReader(x, a.reciprocal()));
  if (!modes || modes.some((m) => m.k <= 0 || m.a.numerator !== 0n))
    return null;
  const bits = bitsForDigits(digits) + 32;
  const K = modes.reduce((m, t) => Math.max(m, t.k), 0);
  const w = (n) => Q4(n).divide(a).equals(ONE3) ? "pi" : `${Q4(n).divide(a)}*pi`;
  const closedForm = joinTerms(modes.map(({ k, b: c }) => coefText(c, `sinh(${w(k)}*y)/sinh(${Q4(k).multiply(b).divide(a).equals(ONE3) ? "pi" : `${Q4(k).multiply(b).divide(a)}*pi`})*sin(${w(k)}*${x})`)));
  return new SeriesSolution({
    equation: "u_xx + u_yy = 0",
    kind: "sine",
    exact: true,
    closedForm,
    terms: K,
    width: a,
    height: b,
    modes: modes.map(({ k, b: c }) => ({ n: k, coefficient: c, shape: `sinh(${k}*pi*y/${a})/sinh(${k}*pi*${b}/${a})*sin(${k}*pi*${x}/${a})` })),
    _bits: bits,
    _at([xv, yv], bb) {
      if (yv.numerator < 0n || yv.compareTo(b) > 0 || xv.numerator < 0n || xv.compareTo(a) > 0)
        refuse("bad-point", "the point is outside the rectangle");
      const wq = PI3(bb).scale(a.reciprocal());
      let s = pt(ZERO4);
      for (const { k, b: c } of modes) {
        const wn = wq.scale(Q4(k));
        const ratio = yv.equals(b) ? pt(ONE3) : ev("sinh(p_)/sinh(q_)", { p_: wn.scale(yv), q_: wn.scale(b) }, bb);
        const tree = cosPi(Q4(k).multiply(xv).divide(a).subtract(Q4(1, 2)));
        const sx = tree && constantRational(tree) !== null ? pt(constantRational(tree)) : ev("sin(s_)", { s_: wn.scale(xv) }, bb);
        s = s.add(pt(c).mul(ratio).mul(sx));
      }
      return { partial: s, tail: ZERO4 };
    },
    _formula() {
      return closedForm;
    }
  });
}
// ../../shelf/analytic/src/methods.js
var Q5 = (n, d = 1) => new Rational2(BigInt(n), BigInt(d));
var qOf5 = (x) => x instanceof Rational2 ? x : typeof x === "string" ? toRational(x) : typeof x === "number" && !Number.isInteger(x) ? exactOf(x) : toQ(x);
var out6 = (iv) => iv.toRationalInterval();
var absIv = (iv) => iv.lo.numerator >= 0n ? iv : iv.hi.numerator <= 0n ? iv.neg() : new Iv(ZERO4, iv.mag);
var midNumber = (iv) => Iv.from(iv).mid.toNumber();
var startOf = (v) => typeof v === "number" ? v : toQ(v).toNumber();
var view = new DataView(new ArrayBuffer(8));
function exactOf(x) {
  if (!Number.isFinite(x))
    refuse("not-finite", "only finite doubles have a rational value");
  if (x === 0)
    return ZERO4;
  view.setFloat64(0, x);
  const hi = view.getUint32(0);
  const lo = view.getUint32(4);
  const sign = hi >>> 31 ? -1n : 1n;
  const e = hi >>> 20 & 2047;
  let m = BigInt(hi & 1048575) << 32n | BigInt(lo);
  let exp;
  if (e === 0)
    exp = -1074;
  else {
    m |= 1n << 52n;
    exp = e - 1075;
  }
  return exp >= 0 ? new Rational2(sign * m * (1n << BigInt(exp))) : new Rational2(sign * m, 1n << BigInt(-exp));
}
function nearestDouble(q) {
  const guess = q.toNumber();
  if (!Number.isFinite(guess))
    return guess;
  let best = guess;
  let bestErr = exactOf(guess).subtract(q).abs();
  for (const cand of [nextUp(guess), nextDown(guess)]) {
    const err = exactOf(cand).subtract(q).abs();
    const c = err.compareTo(bestErr);
    if (c < 0 || c === 0 && evenMantissa(cand)) {
      best = cand;
      bestErr = err;
    }
  }
  return best;
}
var evenMantissa = (x) => {
  view.setFloat64(0, x);
  return (view.getUint32(4) & 1) === 0;
};
function nextUp(x) {
  if (x === 0)
    return Number.MIN_VALUE;
  view.setFloat64(0, x);
  let bits = view.getBigUint64(0);
  bits += x > 0 ? 1n : -1n;
  view.setBigUint64(0, bits);
  return view.getFloat64(0);
}
function nextDown(x) {
  return -nextUp(-x);
}
function floatParts(x, intended) {
  const exact = exactOf(x);
  view.setFloat64(0, x);
  const raw = view.getBigUint64(0);
  const e = Number(raw >> 52n & 0x7ffn);
  const frac = raw & (1n << 52n) - 1n;
  const up = nextUp(Math.abs(x));
  const res = {
    value: x,
    sign: x < 0 || Object.is(x, -0) ? -1 : 1,
    exponent: e === 0 ? -1022 : e - 1023,
    mantissa: new Rational2((e === 0 ? 0n : 1n << 52n) + frac, 1n << 52n),
    bits: raw.toString(2).padStart(64, "0").replace(/^(.)(.{11})(.{52})$/, "$1 $2 $3"),
    exact,
    ulp: exactOf(up).subtract(exactOf(Math.abs(x))),
    next: nextUp(x),
    previous: nextDown(x),
    subnormal: e === 0 && x !== 0
  };
  if (intended !== undefined) {
    const want = typeof intended === "string" ? toRational(intended) : toQ(intended);
    res.intended = want;
    res.error = exact.subtract(want);
    res.relativeError = want.numerator === 0n ? null : res.error.divide(want).abs();
  }
  return res;
}
function floatOp(op, a, b) {
  const [A, B] = [exactOf(a), exactOf(b)];
  let result;
  let exact;
  switch (op) {
    case "+":
      [result, exact] = [a + b, A.add(B)];
      break;
    case "-":
      [result, exact] = [a - b, A.subtract(B)];
      break;
    case "*":
      [result, exact] = [a * b, A.multiply(B)];
      break;
    case "/":
      if (b === 0)
        refuse("division-by-zero", "division by zero");
      [result, exact] = [a / b, A.divide(B)];
      break;
    default:
      refuse("bad-operation", "the operation is +, -, * or /");
  }
  const error = exactOf(result).subtract(exact);
  return { result, exact, error, relativeError: exact.numerator === 0n ? null : error.divide(exact).abs(), exactlyRepresentable: error.numerator === 0n };
}
function roundoff(expression, inputs = {}, opts = {}) {
  const ast = toAst(expression);
  const bits = opts.bits ?? 256;
  const env = {};
  const fenv = {};
  for (const [k, val] of Object.entries(inputs)) {
    const x = typeof val === "number" ? val : nearestDouble(qOf5(val));
    fenv[k] = x;
    env[k] = Iv.point(exactOf(x));
  }
  for (const name of freeVariables(ast))
    if (!(name in env) && name !== "pi" && name !== "e")
      refuse("unbound", `${name} has no value`);
  const steps = [];
  const seen = new Set;
  const walk = (node) => {
    if (node.args)
      node.args.forEach(walk);
    if (node.type === "num" || node.type === "var")
      return;
    const text = format(node);
    if (seen.has(text))
      return;
    seen.add(text);
    const fl = compileFloat(node)(fenv);
    let exact = null;
    let rel = null;
    try {
      exact = encloseAst(node, env, bits);
      if (Number.isFinite(fl)) {
        const err = absIv(Iv.point(exactOf(fl)).sub(exact));
        const size = exact.mig;
        rel = size.numerator === 0n ? null : err.hi.divide(size).toNumber();
      }
    } catch {}
    steps.push({ expression: text, float: fl, exact: exact && out6(exact.roundOut(80)), relativeError: rel });
  };
  walk(ast);
  const last = steps.at(-1) ?? { float: compileFloat(ast)(fenv), exact: out6(encloseAst(ast, env, bits)), relativeError: 0 };
  const errorIv = last.exact && Number.isFinite(last.float) ? Iv.point(exactOf(last.float)).sub(Iv.from(last.exact)) : null;
  return {
    float: last.float,
    exact: last.exact,
    error: errorIv && out6(errorIv),
    relativeError: last.relativeError,
    digitsLost: last.relativeError ? Math.max(0, Math.round((Math.log10(last.relativeError) + 15.95) * 10) / 10) : 0,
    steps
  };
}
function prepare(f, opts) {
  const variable = opts.variable ?? "x";
  const ast = toAst(f);
  return { ast, variable, F: compileFloat(ast), dAst: simplify(derivative(ast, variable)) };
}
function certifiedRoot(ast, variable, lo, hi, near, digits) {
  try {
    const zs = zeros(ast, [toRational(lo.toFixed(12)), toRational(hi.toFixed(12))], { variable, tolerance: 10 ** -Math.min(digits, 30) }).exact();
    let best = null;
    for (const z of zs) {
      if (z.kind && z.kind !== "zero" && z.kind !== "root" && z.unique === false)
        continue;
      const mid = (z.lo.toNumber() + z.hi.toNumber()) / 2;
      if (best === null || Math.abs(mid - near) < Math.abs(best.mid - near))
        best = { mid, iv: new RationalInterval2(z.lo, z.hi) };
    }
    return best && best.iv;
  } catch {
    return null;
  }
}
function rootInBracket(ast, variable, a, b, digits) {
  const lo = exactOf(a);
  const hi = exactOf(b);
  try {
    const span = hi.subtract(lo);
    const pad = span.numerator === 0n ? new Rational2(1n, 1n << 60n).multiply(lo.abs().add(new Rational2(1n))) : span;
    const zs = zeros(ast, [lo.subtract(pad), hi.add(pad)], { variable, tolerance: 10 ** -Math.min(digits, 30) }).exact();
    const mid = (a + b) / 2;
    let best = null;
    for (const z of zs) {
      if (z.kind && z.kind !== "zero" && z.kind !== "root" && z.unique === false)
        continue;
      if (z.hi.compareTo(lo) < 0 || z.lo.compareTo(hi) > 0)
        continue;
      const m = (z.lo.toNumber() + z.hi.toNumber()) / 2;
      if (best === null || Math.abs(m - mid) < Math.abs(best.m - mid))
        best = { m, iv: new RationalInterval2(z.lo, z.hi) };
    }
    return best && best.iv;
  } catch {
    return null;
  }
}
function rootNear(ast, variable, rows, opts) {
  const xs = rows.map((r) => r.x).filter(Number.isFinite);
  const last = xs.at(-1);
  const tail = xs.slice(-4);
  const spread = Math.max(...tail) - Math.min(...tail);
  const pad = Math.max(0.000001, 0.001 * Math.abs(last), 2 * spread);
  return certifiedRoot(ast, variable, last - pad, last + pad, last, opts.digits ?? 25);
}
var trueError = (x, root) => {
  if (!root || !Number.isFinite(x))
    return null;
  const e = absIv(Iv.point(exactOf(x)).sub(Iv.from(root)));
  return e.hi.toNumber();
};
function observedOrder(errors) {
  const es = errors.filter((e) => e !== null && e > 0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001);
  const out2 = [];
  for (let i = 2;i < es.length; i++) {
    const p = Math.log(es[i] / es[i - 1]) / Math.log(es[i - 1] / es[i - 2]);
    if (Number.isFinite(p))
      out2.push(p);
  }
  const usable = out2.filter((_, i) => es[i + 2] > 0.0000000000001 * Math.max(1, Math.abs(es[0])));
  return usable.length ? usable.at(-1) : out2.length ? out2.at(-1) : null;
}
function finishRoots(name, rows, root, extra = {}) {
  const errors = rows.map((r) => r.error);
  return { method: name, iterations: rows, root, estimate: rows.at(-1).x, order: observedOrder(errors), ...extra };
}
function bisection(f, [a, b], opts = {}) {
  const { ast, variable, F } = prepare(f, opts);
  let lo = startOf(a);
  let hi = startOf(b);
  let flo = F({ [variable]: lo });
  if (!(flo * F({ [variable]: hi }) < 0))
    refuse("no-bracket", "bisection needs f(a) and f(b) of opposite signs");
  const rows = [];
  const steps = opts.steps ?? 20;
  let hit = null;
  for (let n = 0;n < steps; n++) {
    const x = lo + (hi - lo) / 2;
    const fx = F({ [variable]: x });
    rows.push({ n, a: lo, b: hi, x, fx, bound: (hi - lo) / 2, error: null });
    if (fx === 0) {
      hit = x;
      break;
    }
    if (flo * fx < 0)
      hi = x;
    else
      [lo, flo] = [x, fx];
  }
  const [ra, rb] = hit === null ? [lo, hi] : [hit, hit];
  const root = rootInBracket(ast, variable, ra, rb, opts.digits ?? 25);
  for (const r of rows)
    r.error = trueError(r.x, root);
  return finishRoots("bisection", rows, root);
}
function newton(f, x0, opts = {}) {
  if (opts.exact)
    return exactNewton(f, x0, opts);
  const { ast, variable, F, dAst } = prepare(f, opts);
  const dF = compileFloat(dAst);
  const rows = [];
  let x = startOf(x0);
  const steps = opts.steps ?? 10;
  for (let n = 0;n <= steps; n++) {
    const fx = F({ [variable]: x });
    const dfx = dF({ [variable]: x });
    rows.push({ n, x, fx, dfx });
    if (fx === 0 || !Number.isFinite(fx) || dfx === 0)
      break;
    const next = x - fx / dfx;
    if (next === x || rows.length >= 2 && next === rows.at(-2).x)
      break;
    x = next;
  }
  const root = rootNear(ast, variable, rows, opts);
  for (const r of rows)
    r.error = trueError(r.x, root);
  return finishRoots("newton", rows, root, { derivative: format(dAst) });
}
function exactNewton(f, x0, opts) {
  const { ast, variable, dAst } = prepare(f, opts);
  const at = (tree, x) => constantRational(tree, { [variable]: x });
  let x = qOf5(x0);
  if (at(ast, x) === null || at(dAst, x) === null)
    refuse("not-rational", "exact Newton needs f built from + − × ÷ and integer powers, so that f(x) and f′(x) are exact fractions");
  const rows = [];
  const steps = opts.steps ?? 6;
  for (let n = 0;n <= steps; n++) {
    const fx = at(ast, x);
    const dfx = at(dAst, x);
    if (fx === null || dfx === null)
      refuse("undefined", `f or f′ is undefined at ${x}`);
    rows.push({ n, x, fx, dfx, denominatorDigits: x.denominator.toString().length });
    if (fx.numerator === 0n || dfx.numerator === 0n || n === steps)
      break;
    x = x.subtract(fx.divide(dfx));
  }
  const floats = newton(f, startOf(x0), { ...opts, exact: false, steps: rows.length - 1 }).iterations.map((r) => r.x);
  const last = rows.at(-1).x.toNumber();
  const root = rows.at(-1).fx.numerator === 0n ? new RationalInterval2(rows.at(-1).x, rows.at(-1).x) : certifiedRoot(ast, variable, last - 0.000001 - 0.001 * Math.abs(last), last + 0.000001 + 0.001 * Math.abs(last), last, opts.digits ?? 40);
  for (const r of rows)
    r.error = root ? absIv(Iv.point(r.x).sub(Iv.from(root))).hi.toNumber() : null;
  return { ...finishRoots("newton", rows, root, { derivative: format(dAst), exact: true, floats }), estimate: rows.at(-1).x };
}
function gradientDescent(f, start, opts = {}) {
  const ast = toAst(f);
  const vars = opts.variables ?? [...freeVariables(ast)].sort();
  if (start.length !== vars.length)
    refuse("bad-argument", `the start has ${start.length} coordinates for the variables ${vars.join(", ")}`);
  const method = opts.method ?? "fixed";
  if (!["fixed", "backtracking", "exact"].includes(method))
    refuse("bad-argument", "method is fixed, backtracking or exact");
  const grads = vars.map((v) => simplify(derivative(ast, v)));
  const x0 = start.map(qOf5);
  const env = (x) => Object.fromEntries(vars.map((v, i) => [v, x[i]]));
  const exactRun = constantRational(ast, env(x0)) !== null && grads.every((g) => constantRational(g, env(x0)) !== null);
  let H = null;
  if (method === "exact") {
    H = grads.map((g) => vars.map((v) => constantRational(simplify(derivative(g, v)))));
    if (!exactRun || H.flat().some((h) => h === null))
      refuse("not-quadratic", "the exact line search needs a quadratic f with rational coefficients");
  }
  const steps = opts.steps ?? 10;
  const rows = [];
  if (exactRun) {
    const F = (x) => constantRational(ast, env(x));
    const G = (x) => grads.map((g) => constantRational(g, env(x)));
    const dot = (a, b) => a.reduce((s, ai, i) => s.add(ai.multiply(b[i])), ZERO4);
    const move = (x, t, g) => x.map((xi, i) => xi.subtract(t.multiply(g[i])));
    const c = qOf5(opts.armijo ?? "1/2");
    let x = x0;
    for (let n = 0;n <= steps; n++) {
      const fx = F(x);
      const g = G(x);
      if (fx === null || g.some((gi) => gi === null))
        refuse("undefined", `f or its gradient is undefined at (${x.join(", ")})`);
      const gg = dot(g, g);
      const row = { n, x, fx, gradient: g, step: null };
      rows.push(row);
      if (n === steps || gg.numerator === 0n)
        break;
      let t;
      if (method === "fixed")
        t = qOf5(opts.step ?? "1/10");
      else if (method === "exact") {
        const Hg = H.map((r) => dot(r, g));
        const curve = dot(g, Hg);
        if (curve.numerator <= 0n)
          refuse("not-convex", "the exact line search needs gᵀHg > 0: f is not convex along the gradient");
        t = gg.divide(curve);
      } else {
        t = qOf5(opts.step ?? "1");
        for (let k = 0;; k++) {
          const fy = F(move(x, t, g));
          if (fy !== null && fy.compareTo(fx.subtract(c.multiply(t).multiply(gg))) <= 0)
            break;
          if (k > 200)
            refuse("no-step", "backtracking found no step satisfying the Armijo condition");
          t = t.divide(TWO);
        }
      }
      row.step = t;
      x = move(x, t, g);
    }
  } else {
    const F = compileFloat(ast);
    const G = grads.map(compileFloat);
    const fenv = (x) => Object.fromEntries(vars.map((v, i) => [v, x[i]]));
    const c = qOf5(opts.armijo ?? "1/2").toNumber();
    let x = x0.map((q) => q.toNumber());
    for (let n = 0;n <= steps; n++) {
      const fx = F(fenv(x));
      const g = G.map((gi) => gi(fenv(x)));
      const gg = g.reduce((s, gi) => s + gi * gi, 0);
      const row = { n, x, fx, gradient: g, step: null };
      rows.push(row);
      if (n === steps || gg === 0 || !Number.isFinite(fx))
        break;
      let t = method === "fixed" ? qOf5(opts.step ?? "1/10").toNumber() : qOf5(opts.step ?? "1").toNumber();
      if (method === "backtracking")
        for (let k = 0;k < 60 && !(F(fenv(x.map((xi, i) => xi - t * g[i]))) <= fx - c * t * gg); k++)
          t /= 2;
      row.step = t;
      x = x.map((xi, i) => xi - t * g[i]);
    }
  }
  const last = rows.at(-1);
  return { simulated: true, method, variables: vars, iterations: rows, final: last.x, value: last.fx, exact: exactRun };
}
function secant(f, x0, x1, opts = {}) {
  const { ast, variable, F } = prepare(f, opts);
  let [a, b] = [startOf(x0), startOf(x1)];
  let [fa, fb] = [F({ [variable]: a }), F({ [variable]: b })];
  const rows = [{ n: 0, x: a, fx: fa }, { n: 1, x: b, fx: fb }];
  const steps = opts.steps ?? 12;
  for (let n = 2;n <= steps; n++) {
    if (fb === fa || fb === 0)
      break;
    const c = b - fb * (b - a) / (fb - fa);
    if (!Number.isFinite(c))
      break;
    [a, fa, b] = [b, fb, c];
    fb = F({ [variable]: b });
    rows.push({ n, x: b, fx: fb });
    if (b === a)
      break;
  }
  const root = rootNear(ast, variable, rows, opts);
  for (const r of rows)
    r.error = trueError(r.x, root);
  return finishRoots("secant", rows, root);
}
function fixedPoint(g, x0, opts = {}) {
  const variable = opts.variable ?? "x";
  const gAst = toAst(g);
  const G = compileFloat(gAst);
  const rows = [];
  let x = startOf(x0);
  const steps = opts.steps ?? 25;
  for (let n = 0;n <= steps; n++) {
    rows.push({ n, x });
    const next = G({ [variable]: x });
    if (!Number.isFinite(next) || next === x)
      break;
    x = next;
  }
  const hAst = { type: "op", op: "-", args: [gAst, { type: "var", name: variable }] };
  const root = rootNear(hAst, variable, rows, opts);
  for (const r of rows)
    r.error = trueError(r.x, root);
  let multiplier = null;
  if (root) {
    try {
      multiplier = out6(encloseAst(simplify(derivative(gAst, variable)), { [variable]: Iv.from(root) }, 128).roundOut(80));
    } catch {
      multiplier = null;
    }
  }
  const errs = rows.map((r) => r.error).filter((e) => e !== null && e > 0.00000000000001);
  return { ...finishRoots("fixed point", rows, root), multiplier, ratio: errs.length >= 2 ? errs.at(-1) / errs.at(-2) : null };
}
var polyText2 = (p, x = "x") => {
  const parts = [];
  for (let k = p.length - 1;k >= 0; k--) {
    const c = p[k];
    if (c.numerator === 0n)
      continue;
    const a = c.numerator < 0n ? c.negate() : c;
    const mono = k === 0 ? `${a}` : `${a.equals(ONE3) ? "" : `${a}*`}${x}${k > 1 ? `^${k}` : ""}`;
    parts.push(`${c.numerator < 0n ? parts.length ? "- " : "-" : parts.length ? "+ " : ""}${mono}`);
  }
  return parts.join(" ") || "0";
};
function interpolate(source, opts = {}) {
  let xs;
  let ys;
  let ast = null;
  const variable = opts.variable ?? "x";
  if (Array.isArray(source)) {
    xs = source.map((p) => qOf5(p[0]));
    ys = source.map((p) => qOf5(p[1]));
  } else {
    ast = toAst(source);
    xs = (opts.nodes ?? refuse("bad-nodes", "pass { nodes } with a formula")).map(qOf5);
    ys = xs.map((x) => {
      const iv = encloseAst(ast, { [variable]: Iv.point(x) }, 160);
      return iv.isPoint ? iv.lo : roundQ(iv.mid, 120);
    });
  }
  const n = xs.length;
  if (new Set(xs.map(String)).size !== n)
    refuse("bad-nodes", "the nodes must be distinct");
  const table = [ys.slice()];
  for (let k = 1;k < n; k++) {
    const prev = table[k - 1];
    table.push(Array.from({ length: n - k }, (_, i) => prev[i + 1].subtract(prev[i]).divide(xs[i + k].subtract(xs[i]))));
  }
  const cs = table.map((row) => row[0]);
  let poly = [ZERO4];
  let basis = [ONE3];
  for (let k = 0;k < n; k++) {
    poly = add(poly, scale(basis, cs[k]));
    basis = mul(basis, [xs[k].negate(), ONE3]);
  }
  const nodal = basis;
  const factor = (x) => x.numerator === 0n ? variable : x.numerator < 0n ? `(${variable} + ${x.negate()})` : `(${variable} - ${x})`;
  const newtonText = cs.map((c, k) => [`${c}`, ...xs.slice(0, k).map(factor)].join("*")).join(" + ").replaceAll("+ -", "- ");
  const lagrangeText = ys.map((y, i) => `${y}*${xs.map((x, j) => j === i ? "" : `${factor(x)}/(${xs[i].subtract(x)})`).filter(Boolean).join("*")}`).join(" + ");
  const res = {
    nodes: xs,
    values: ys,
    degree: deg(poly) < 0 ? 0 : deg(poly),
    dividedDifferences: table,
    newton: newtonText,
    lagrange: lagrangeText,
    coefficients: poly,
    polynomial: polyText2(poly, variable),
    at(x) {
      return evaluate3(poly, qOf5(x));
    }
  };
  if (ast) {
    const errAst = toAst(`(${format(ast)}) - (${newtonText})`);
    res.error = (x) => out6(encloseAst(errAst, { [variable]: Iv.point(qOf5(x)) }, 160).roundOut(80));
    res.maxError = ([a, b], o = {}) => {
      const sup = supAbs2(errAst, variable, qOf5(a), qOf5(b), o.tolerance ?? 0.01);
      const value = { high: sup.upper };
      let textbook = null;
      try {
        let d = ast;
        for (let k = 0;k < n; k++) {
          d = simplify(derivative(d, variable));
          if (format(d).length > 3000)
            throw new RangeError("the derivative is too large to bound");
        }
        const M = Iv.from(fn(d, { variable, params: {} }).range([qOf5(a), qOf5(b)], { digits: 4 }).exact()).mag;
        const W = Iv.from(fn(polyText2(nodal, variable), { variable, params: {} }).range([qOf5(a), qOf5(b)], { digits: 6 }).exact()).mag;
        let fact = ONE3;
        for (let k = 2;k <= n; k++)
          fact = fact.multiply(Q5(k));
        textbook = M.multiply(W).divide(fact);
      } catch {
        textbook = null;
      }
      const short = (qv) => qv === null ? null : new Iv(ZERO4, qv).roundOut(40).hi;
      return { value: short(value.high), attained: sup.lower, at: sup.at, textbook: short(textbook) };
    };
  }
  return res;
}
function supAbs2(ast, variable, a, b, relTol = 0.01, bits = 64) {
  const dAst = simplify(derivative(ast, variable));
  const bound = (lo, hi) => {
    const X = new Iv(lo, hi);
    const m = X.mid;
    const gm = encloseAst(ast, { [variable]: Iv.point(m) }, bits);
    let enc;
    try {
      const slope = encloseAst(dAst, { [variable]: X }, bits);
      enc = gm.add(slope.mul(X.sub(Iv.point(m)))).roundOut(bits);
    } catch {
      enc = encloseAst(ast, { [variable]: X }, bits);
    }
    return { lo, hi, upper: enc.mag, lower: gm.mig, m };
  };
  let boxes = [];
  const n0 = 16;
  const w = b.subtract(a).divide(Q5(n0));
  for (let i = 0;i < n0; i++)
    boxes.push(bound(a.add(w.multiply(Q5(i))), a.add(w.multiply(Q5(i + 1)))));
  let best = { lower: ZERO4, at: a };
  for (let round = 0;round < 40; round++) {
    for (const bx of boxes)
      if (bx.lower.compareTo(best.lower) > 0)
        best = { lower: bx.lower, at: bx.m };
    boxes = boxes.filter((bx) => bx.upper.compareTo(best.lower) >= 0);
    const upper = boxes.reduce((u, bx) => bx.upper.compareTo(u) > 0 ? bx.upper : u, best.lower);
    if (upper.toNumber() <= best.lower.toNumber() * (1 + relTol) + 0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001 || boxes.length > 4000)
      return { lower: best.lower, upper, at: best.at };
    const next = [];
    for (const bx of boxes) {
      const mid = bx.lo.add(bx.hi).divide(TWO);
      next.push(bound(bx.lo, mid), bound(mid, bx.hi));
    }
    boxes = next;
  }
  const upper = boxes.reduce((u, bx) => bx.upper.compareTo(u) > 0 ? bx.upper : u, best.lower);
  return { lower: best.lower, upper, at: best.at };
}
var roundQ = (q, bits) => {
  const s = 1n << BigInt(bits);
  const n = (q.numerator * s * 2n + q.denominator) / (q.denominator * 2n);
  return new Rational2(n, s);
};
function equallySpaced(a, b, n) {
  const [A, B] = [qOf5(a), qOf5(b)];
  return Array.from({ length: n }, (_, i) => A.add(B.subtract(A).multiply(Q5(i, n - 1))));
}
function chebyshevNodes(a, b, n, bits = 16) {
  const [A, B] = [qOf5(a), qOf5(b)];
  const half = B.subtract(A).divide(TWO);
  const mid = A.add(B).divide(TWO);
  return Array.from({ length: n }, (_, i) => {
    const c = encloseAst(toAst(`cos(${2 * i + 1}*pi/${2 * n})`), {}, 96);
    return mid.add(half.multiply(roundQ(c.mid, bits)));
  }).reverse();
}
function spline(points) {
  const xs = points.map((p) => qOf5(p[0]));
  const ys = points.map((p) => qOf5(p[1]));
  const n = xs.length - 1;
  if (n < 2)
    refuse("bad-nodes", "a spline needs at least three points");
  const h = Array.from({ length: n }, (_, i) => xs[i + 1].subtract(xs[i]));
  if (h.some((v) => v.numerator <= 0n))
    refuse("bad-nodes", "the x values must increase");
  const size = n - 1;
  const A = Array.from({ length: size }, () => new Array(size).fill(ZERO4));
  const rhs = [];
  for (let i = 1;i < n; i++) {
    if (i > 1)
      A[i - 1][i - 2] = h[i - 1];
    A[i - 1][i - 1] = h[i - 1].add(h[i]).multiply(TWO);
    if (i < n - 1)
      A[i - 1][i] = h[i];
    rhs.push(ys[i + 1].subtract(ys[i]).divide(h[i]).subtract(ys[i].subtract(ys[i - 1]).divide(h[i - 1])).multiply(Q5(6)));
  }
  const inner = solveLinear(A, rhs);
  const M = [ZERO4, ...inner, ZERO4];
  const pieces = [];
  for (let i = 0;i < n; i++) {
    const c0 = ys[i];
    const c1 = ys[i + 1].subtract(ys[i]).divide(h[i]).subtract(h[i].multiply(M[i].multiply(TWO).add(M[i + 1])).divide(Q5(6)));
    const c2 = M[i].divide(TWO);
    const c3 = M[i + 1].subtract(M[i]).divide(h[i].multiply(Q5(6)));
    const coefficients = [c0, c1, c2, c3];
    pieces.push({ from: xs[i], to: xs[i + 1], coefficients, polynomial: polyText2(coefficients, xs[i].numerator === 0n ? "x" : `(x - ${xs[i]})`) });
  }
  return {
    pieces,
    moments: M,
    at(x) {
      const X = qOf5(x);
      const p = pieces.find((pc) => X.compareTo(pc.from) >= 0 && X.compareTo(pc.to) <= 0) ?? refuse("outside-domain", "x is outside the spline");
      return evaluate3(p.coefficients, X.subtract(p.from));
    }
  };
}
function leastSquares(points, degree = 1) {
  const xs = points.map((p) => qOf5(p[0]));
  const ys = points.map((p) => qOf5(p[1]));
  const m = degree + 1;
  if (xs.length < m)
    refuse("bad-nodes", "more points than coefficients are needed");
  const pow = xs.map((x) => {
    const row = [ONE3];
    for (let k = 1;k <= 2 * degree; k++)
      row.push(row[k - 1].multiply(x));
    return row;
  });
  const A = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => pow.reduce((s, row) => s.add(row[i + j]), ZERO4)));
  const b = Array.from({ length: m }, (_, i) => pow.reduce((s, row, k) => s.add(row[i].multiply(ys[k])), ZERO4));
  const coefficients = solveLinear(A, b) ?? refuse("singular", "the normal equations are singular: the x values do not determine the polynomial");
  const residual = xs.reduce((s, x, k) => {
    const d = evaluate3(coefficients, x).subtract(ys[k]);
    return s.add(d.multiply(d));
  }, ZERO4);
  return { coefficients, polynomial: polyText2(coefficients), residual, at: (x) => evaluate3(coefficients, qOf5(x)) };
}
function differences(f, x, opts = {}) {
  const variable = opts.variable ?? "x";
  const kind = opts.kind ?? "central";
  const ast = toAst(f);
  const F = (t) => compileFloat(ast)({ [variable]: t });
  const x0 = typeof x === "number" ? x : nearestDouble(qOf5(x));
  const X = Iv.point(exactOf(x0));
  const d1 = simplify(derivative(ast, variable));
  const d2 = simplify(derivative(d1, variable));
  const d3 = simplify(derivative(d2, variable));
  const target = kind === "second" ? d2 : d1;
  const exact = encloseAst(target, { [variable]: X }, 200);
  const lead = { forward: [d2, 0.5, 1], backward: [d2, -0.5, 1], central: [d3, 1 / 6, 2], second: [simplify(derivative(d3, variable)), 1 / 12, 2] }[kind] ?? refuse("bad-kind", "kind is forward, backward, central or second");
  const leadValue = midNumber(encloseAst(lead[0], { [variable]: X }, 128));
  const hs = opts.steps ?? Array.from({ length: 12 }, (_, i) => 10 ** -(i + 1));
  const f0 = F(x0);
  const rows = hs.map((h) => {
    let value;
    if (kind === "forward")
      value = (F(x0 + h) - f0) / h;
    else if (kind === "backward")
      value = (f0 - F(x0 - h)) / h;
    else if (kind === "central")
      value = (F(x0 + h) - F(x0 - h)) / (2 * h);
    else
      value = (F(x0 + h) - 2 * f0 + F(x0 - h)) / (h * h);
    const error = Number.isFinite(value) ? absIv(Iv.point(exactOf(value)).sub(exact)).hi.toNumber() : null;
    return { h, value, error, truncation: Math.abs(leadValue * lead[1]) * h ** lead[2] };
  });
  const best = rows.reduce((bst, r) => r.error !== null && (bst === null || r.error < bst.error) ? r : bst, null);
  return { kind, at: x0, exact: out6(exact.roundOut(80)), order: lead[2], rows, best };
}
function richardson(f, x, opts = {}) {
  const variable = opts.variable ?? "x";
  const ast = toAst(f);
  const F = compileFloat(ast);
  const x0 = typeof x === "number" ? x : nearestDouble(qOf5(x));
  const levels = opts.levels ?? 5;
  let h = opts.h ?? 0.5;
  const exact = encloseAst(simplify(derivative(ast, variable)), { [variable]: Iv.point(exactOf(x0)) }, 200);
  const table = [];
  for (let i = 0;i < levels; i++) {
    const row = [(F({ [variable]: x0 + h }) - F({ [variable]: x0 - h })) / (2 * h)];
    for (let k = 1;k <= i; k++)
      row.push(row[k - 1] + (row[k - 1] - table[i - 1][k - 1]) / (4 ** k - 1));
    table.push(row);
    h /= 2;
  }
  const errors = table.map((row) => row.map((v) => absIv(Iv.point(exactOf(v)).sub(exact)).hi.toNumber()));
  return { table, errors, exact: out6(exact.roundOut(80)) };
}
function certifiedIntegral(ast, variable, a, b, digits = 20) {
  const bits = bitsForDigits(digits) + 32;
  return quad1(ast, variable, {}, a, b, { tol: new Rational2(1n, 10n ** BigInt(digits)), bits }).iv;
}
function supDerivative(ast, variable, k, a, b) {
  try {
    let d = ast;
    for (let i = 0;i < k; i++)
      d = simplify(derivative(d, variable));
    return Iv.from(fn(d, { variable, params: {} }).range([a, b], { digits: 4 }).exact()).mag;
  } catch {
    return null;
  }
}
var RULES = {
  midpoint: { points: [Q5(1, 2)], weights: [ONE3], p: 2, k: 2, c: Q5(1, 24) },
  trapezoid: { points: [ZERO4, ONE3], weights: [Q5(1, 2), Q5(1, 2)], p: 2, k: 2, c: Q5(1, 12) },
  simpson: { points: [ZERO4, Q5(1, 2), ONE3], weights: [Q5(1, 6), Q5(4, 6), Q5(1, 6)], p: 4, k: 4, c: Q5(1, 2880) }
};
function quadratureRule(f, [a, b], opts = {}) {
  const variable = opts.variable ?? "x";
  const ast = toAst(f);
  const rule = RULES[opts.rule ?? "trapezoid"] ?? refuse("bad-rule", "rule is midpoint, trapezoid or simpson");
  const n = opts.n ?? 4;
  const [A, B] = [qOf5(a), qOf5(b)];
  const h = B.subtract(A).divide(Q5(n));
  const bits = 200;
  let s = Iv.point(ZERO4);
  for (let i = 0;i < n; i++) {
    const left = A.add(h.multiply(Q5(i)));
    rule.points.forEach((p, j) => {
      s = s.add(encloseAst(ast, { [variable]: Iv.point(left.add(h.multiply(p))) }, bits).scale(rule.weights[j].multiply(h)));
    });
    s = s.roundOut(bits);
  }
  const exact = certifiedIntegral(ast, variable, A, B, opts.digits ?? 20);
  const M = supDerivative(ast, variable, rule.k, A, B);
  let hp = ONE3;
  for (let i = 0;i < rule.p; i++)
    hp = hp.multiply(h);
  return {
    rule: opts.rule ?? "trapezoid",
    panels: n,
    h,
    value: out6(s.roundOut(100)),
    exact: out6(exact),
    error: out6(s.sub(exact).roundOut(100)),
    bound: M === null ? null : rule.c.multiply(B.subtract(A)).multiply(hp).multiply(M),
    order: rule.p
  };
}
function rangeOn2(ast, variable, a, b, ends, bits) {
  const tol = new Rational2(1n, 1n << 40n);
  const at = (x) => {
    const q = constantRational(ast, { [variable]: x });
    return q !== null ? Iv.point(q) : encloseAst(ast, { [variable]: Iv.point(x) }, bits);
  };
  const one = (sign) => {
    const lowOf = (iv) => sign > 0 ? iv.lo : iv.hi.negate();
    const highOf = (iv) => sign > 0 ? iv.hi : iv.lo.negate();
    let seenLo = ends.map(lowOf).reduce((m, q) => q.compareTo(m) < 0 ? q : m);
    let seenHi = ends.map(highOf).reduce((m, q) => q.compareTo(m) < 0 ? q : m);
    let cells = [[a, b]];
    let floor = null;
    for (let round = 0;round < 60; round++) {
      const next = [];
      floor = null;
      for (const [l, r] of cells) {
        let iv;
        try {
          iv = encloseAst(ast, { [variable]: new Iv(l, r) }, bits);
        } catch {
          iv = null;
        }
        if (iv === null) {
          if (r.subtract(l).compareTo(b.subtract(a).multiply(new Rational2(1n, 1n << 50n))) < 0)
            refuse("unbounded", `f could not be bounded near ${variable} = ${l.toNumber()}: a Darboux sum needs a bounded f`);
          const m = l.add(r).divide(TWO);
          next.push([l, m], [m, r]);
          continue;
        }
        const low = lowOf(iv);
        const mid = l.add(r).divide(TWO);
        const fm = at(mid);
        if (highOf(fm).compareTo(seenHi) < 0)
          [seenLo, seenHi] = [lowOf(fm), highOf(fm)];
        if (low.compareTo(seenHi) >= 0)
          continue;
        if (floor === null || low.compareTo(floor) < 0)
          floor = low;
        next.push([l, mid], [mid, r]);
      }
      if (!next.length || floor === null)
        return [seenLo.compareTo(seenHi) < 0 ? seenLo : seenHi, seenHi];
      if (seenHi.subtract(floor).compareTo(tol) <= 0 && next.length)
        return [floor, seenHi];
      if (next.length > 4096)
        return [floor, seenHi];
      cells = next;
    }
    return [floor, seenHi];
  };
  const [iLo, iHi] = one(1);
  const [sLo, sHi] = one(-1);
  return [new Iv(iLo, iHi), new Iv(sHi.negate(), sLo.negate())];
}
function darboux(f, partition, opts = {}) {
  const variable = opts.variable ?? "x";
  const ast = toAst(f);
  const dAst = simplify(derivative(ast, variable));
  const bits = 120;
  let points;
  if (Array.isArray(partition))
    points = partition.map(qOf5);
  else if (partition && partition.interval) {
    const [A, B] = partition.interval.map(qOf5);
    const n = partition.n ?? 4;
    points = Array.from({ length: n + 1 }, (_, i) => A.add(B.subtract(A).multiply(Q5(i, n))));
  } else
    refuse("bad-partition", "the partition is a list of points or { interval: [a, b], n }");
  if (points.length < 2)
    refuse("bad-partition", "a partition needs at least two points");
  for (let i = 1;i < points.length; i++)
    if (points[i].compareTo(points[i - 1]) <= 0)
      refuse("bad-partition", "partition points must increase");
  const value = (x) => {
    const q = constantRational(ast, { [variable]: x });
    return q !== null ? Iv.point(q) : encloseAst(ast, { [variable]: Iv.point(x) }, bits);
  };
  const minIv = (ivs) => new Iv(ivs.reduce((m, v) => v.lo.compareTo(m) < 0 ? v.lo : m, ivs[0].lo), ivs.reduce((m, v) => v.hi.compareTo(m) < 0 ? v.hi : m, ivs[0].hi));
  const maxIv = (ivs) => new Iv(ivs.reduce((m, v) => v.lo.compareTo(m) > 0 ? v.lo : m, ivs[0].lo), ivs.reduce((m, v) => v.hi.compareTo(m) > 0 ? v.hi : m, ivs[0].hi));
  let lower = Iv.point(ZERO4);
  let upper = Iv.point(ZERO4);
  const pieces = [];
  for (let i = 1;i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]];
    const h = b.subtract(a);
    const [fa, fb] = [value(a), value(b)];
    let slope = null;
    let smooth = true;
    try {
      const d = encloseAst(dAst, { [variable]: new Iv(a, b) }, bits);
      if (d.lo.numerator >= 0n)
        slope = "increasing";
      else if (d.hi.numerator <= 0n)
        slope = "decreasing";
    } catch {
      slope = null;
      smooth = false;
    }
    let inf;
    let sup;
    if (slope === "increasing")
      [inf, sup] = [fa, fb];
    else if (slope === "decreasing")
      [inf, sup] = [fb, fa];
    else if (!smooth) {
      [inf, sup] = rangeOn2(ast, variable, a, b, [fa, fb], bits);
    } else {
      const candidates = [fa, fb];
      for (const c of extrema(ast, [a, b], { variable }).exact())
        candidates.push(encloseAst(ast, { [variable]: new Iv(c.lo, c.hi) }, bits));
      [inf, sup] = [minIv(candidates), maxIv(candidates)];
    }
    lower = lower.add(inf.scale(h));
    upper = upper.add(sup.scale(h));
    const show = (iv) => iv.isPoint ? iv.lo : out6(iv);
    pieces.push({ from: a, to: b, monotone: slope, inf: show(inf), sup: show(sup) });
  }
  const exact = lower.isPoint && upper.isPoint;
  return {
    lower: exact ? lower.lo : out6(lower.roundOut(bits)),
    upper: exact ? upper.lo : out6(upper.roundOut(bits)),
    exact,
    pieces,
    integral: out6(certifiedIntegral(ast, variable, points[0], points.at(-1), opts.digits ?? 20))
  };
}
function romberg(f, [a, b], opts = {}) {
  const variable = opts.variable ?? "x";
  const ast = toAst(f);
  const F = (t) => compileFloat(ast)({ [variable]: t });
  const [A, B] = [qOf5(a), qOf5(b)];
  const [fa, fb] = [A.toNumber(), B.toNumber()];
  const levels = opts.levels ?? 5;
  const table = [];
  let h = fb - fa;
  let T = h / 2 * (F(fa) + F(fb));
  for (let i = 0;i < levels; i++) {
    if (i > 0) {
      let s = 0;
      const n = 2 ** (i - 1);
      for (let k = 0;k < n; k++)
        s += F(fa + (k + 0.5) * h);
      T = T / 2 + h / 2 * s;
      h /= 2;
    }
    const row = [T];
    for (let k = 1;k <= i; k++)
      row.push(row[k - 1] + (row[k - 1] - table[i - 1][k - 1]) / (4 ** k - 1));
    table.push(row);
  }
  const exact = certifiedIntegral(ast, variable, A, B, opts.digits ?? 20);
  const errors = table.map((row) => row.map((v) => absIv(Iv.point(exactOf(v)).sub(exact)).hi.toNumber()));
  return { table, errors, exact: out6(exact) };
}
function legendre(n) {
  let p0 = [ONE3];
  let p1 = [ZERO4, ONE3];
  if (n === 0)
    return p0;
  for (let k = 1;k < n; k++) {
    const next = scale(sub(scale(mul([ZERO4, ONE3], p1), Q5(2 * k + 1)), scale(p0, Q5(k))), Q5(1, k + 1));
    [p0, p1] = [p1, next];
  }
  return p1;
}
function gaussLegendre2(n, opts = {}) {
  if (!Number.isInteger(n) || n < 1 || n > 24)
    refuse("bad-order", "n is a whole number from 1 to 24");
  const digits = opts.digits ?? 25;
  const p = legendre(n);
  const text = polyText2(p, "x");
  const zs = zeros(text, [-1, 1], { tolerance: 10 ** -Math.min(digits, 30) }).exact();
  if (zs.length !== n)
    refuse("internal", "the Legendre roots were not all separated");
  const dp = derivative2(p);
  const nodes = zs.map((z) => new RationalInterval2(z.lo, z.hi));
  const weights = nodes.map((nd) => {
    const X = Iv.from(nd);
    let d = Iv.point(ZERO4);
    for (let k = dp.length - 1;k >= 0; k--)
      d = d.mul(X).add(Iv.point(dp[k]));
    return out6(Iv.point(TWO).div(Iv.point(ONE3).sub(X.mul(X)).mul(d.mul(d))).roundOut(100));
  });
  return { n, polynomial: text, nodes, weights };
}
function gaussRule(f, [a, b], n = 3, opts = {}) {
  const variable = opts.variable ?? "x";
  const ast = toAst(f);
  const [A, B] = [qOf5(a), qOf5(b)];
  const rule = gaussLegendre2(n, opts);
  const half = B.subtract(A).divide(TWO);
  const mid = A.add(B).divide(TWO);
  let s = Iv.point(ZERO4);
  rule.nodes.forEach((nd, i) => {
    const X = Iv.from(nd).scale(half).add(Iv.point(mid));
    s = s.add(encloseAst(ast, { [variable]: X }, 200).mul(Iv.from(rule.weights[i])));
  });
  s = s.scale(half).roundOut(120);
  const exact = certifiedIntegral(ast, variable, A, B, opts.digits ?? 20);
  return { points: n, value: out6(s), exact: out6(exact), error: out6(s.sub(exact).roundOut(100)), nodes: rule.nodes, weights: rule.weights };
}
var STEPPERS = {
  euler: { order: 1, step: (F, t, y, h) => y + h * F(t, y) },
  heun: {
    order: 2,
    step: (F, t, y, h) => {
      const k1 = F(t, y);
      return y + h / 2 * (k1 + F(t + h, y + h * k1));
    }
  },
  midpoint: { order: 2, step: (F, t, y, h) => y + h * F(t + h / 2, y + h / 2 * F(t, y)) },
  rk4: {
    order: 4,
    step: (F, t, y, h) => {
      const k1 = F(t, y);
      const k2 = F(t + h / 2, y + h / 2 * k1);
      const k3 = F(t + h / 2, y + h / 2 * k2);
      const k4 = F(t + h, y + h * k3);
      return y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
    }
  }
};
function odeMethod(f, opts) {
  const time = opts.time ?? "t";
  const name = opts.variable ?? "y";
  const ast = toAst(f);
  const Fc = compileFloat(ast);
  const F = (t, y) => Fc({ [time]: t, [name]: y });
  const method = opts.method ?? "euler";
  const t0 = qOf5(opts.t0 ?? 0);
  const until = qOf5(opts.until);
  const n = opts.steps ?? 10;
  const hq = until.subtract(t0).divide(Q5(n));
  const h = hq.toNumber();
  const y0 = qOf5(opts.y0);
  const sol = opts.reference ?? solve2({ f: format(ast), vars: [name], time, y0, t0, until, order: opts.order ?? 10, tol: opts.tol ?? "1e-12" }).exact();
  if (!sol.complete)
    refuse("no-enclosure", `the validated solution stopped early: ${sol.reason}`);
  const rows = [];
  let y = y0.toNumber();
  let prevSlope = null;
  const stepper = STEPPERS[method];
  if (!stepper && method !== "ab2")
    refuse("bad-method", "method is euler, heun, midpoint, rk4 or ab2");
  for (let i = 0;i <= n; i++) {
    const tq = t0.add(hq.multiply(Q5(i)));
    const t = tq.toNumber();
    const exact = sol.at(tq);
    const error = Number.isFinite(y) ? absIv(Iv.point(exactOf(y)).sub(Iv.from(exact))).hi.toNumber() : null;
    rows.push({ n: i, t: tq, y, exact, error });
    if (i === n || !Number.isFinite(y))
      break;
    if (method === "ab2") {
      const slope = F(t, y);
      y = prevSlope === null ? STEPPERS.heun.step(F, t, y, h) : y + h / 2 * (3 * slope - prevSlope);
      prevSlope = slope;
    } else
      y = stepper.step(F, t, y, h);
  }
  return { method, order: method === "ab2" ? 2 : stepper.order, h: hq, steps: rows, finalError: rows.at(-1).error, reference: sol };
}
function stepSizeStudy(f, opts) {
  const counts = opts.counts ?? [10, 20, 40, 80, 160];
  let reference = null;
  const rows = [];
  for (const steps of counts) {
    const r = odeMethod(f, { ...opts, steps, reference: reference ?? undefined });
    reference = r.reference;
    const prev = rows.at(-1);
    const ratio = prev && r.finalError ? prev.error / r.finalError : null;
    rows.push({ steps, h: r.h, error: r.finalError, ratio, observedOrder: ratio && prev ? Math.log(ratio) / Math.log(steps / prev.steps) : null });
  }
  return { method: opts.method ?? "euler", rows };
}
function stability(method = "euler") {
  const R = { euler: [ONE3, ONE3], heun: [ONE3, ONE3, Q5(1, 2)], midpoint: [ONE3, ONE3, Q5(1, 2)], rk4: [ONE3, ONE3, Q5(1, 2), Q5(1, 6), Q5(1, 24)] }[method] ?? refuse("bad-method", "method is euler, heun, midpoint or rk4");
  const text = polyText2(R, "z");
  let left;
  if (method === "euler" || method === "heun" || method === "midpoint")
    left = new RationalInterval2(Q5(-2), Q5(-2));
  else {
    const z = zeros(`${text} - 1`, [-4, "-1/10"], { variable: "z", tolerance: 0.00000000000000000001 }).exact();
    left = new RationalInterval2(z[0].lo, z[0].hi);
  }
  return {
    method,
    polynomial: `R(z) = ${text}`,
    interval: [left, new RationalInterval2(ZERO4, ZERO4)],
    largestStep(lambda) {
      const L = qOf5(lambda);
      if (L.numerator >= 0n)
        refuse("bad-problem", "give a negative λ");
      return out6(Iv.from(left).scale(L.reciprocal()));
    }
  };
}
// ../../shelf/analytic/src/epsilon.js
var q10 = (x) => x instanceof Rational2 ? x : typeof x === "string" || typeof x === "number" && !Number.isInteger(x) ? toRational(String(x)) : toQ(x);
var BITS = 160;
var soft2 = (f, fallback = null) => {
  try {
    return f();
  } catch (e) {
    if (e instanceof AnalyticError)
      return fallback;
    throw e;
  }
};
var tidy4 = (iv) => iv.isPoint ? iv.lo : iv.toRationalInterval();
function setup2(f, x0, variable) {
  const ast = f instanceof AnalyticFunction ? f.ast : toAst(f);
  const x = f instanceof AnalyticFunction ? f.variable : variable;
  const a = q10(x0);
  const at = (p) => {
    const exact = constantRational(ast, { [x]: p });
    return exact !== null ? Iv.point(exact) : encloseAst(ast, { [x]: Iv.point(p) }, BITS);
  };
  const fa = at(a);
  return { ast, x, a, at, fa, dAst: simplify(derivative(ast, x)) };
}
function supWithin(s, delta) {
  const { ast, x, a, at, fa, dAst } = s;
  const [l, r] = [a.subtract(delta), a.add(delta)];
  const ends = [at(l).sub(fa), at(r).sub(fa)];
  const endSup = new Iv(ends[0].mig.compareTo(ends[1].mig) > 0 ? ends[0].mig : ends[1].mig, ends[0].mag.compareTo(ends[1].mag) > 0 ? ends[0].mag : ends[1].mag);
  const oneSign = (lo, hi) => {
    const d = soft2(() => encloseAst(dAst, { [x]: new Iv(lo, hi) }, BITS));
    return d !== null && (ge(d.lo, ZERO4) || le(d.hi, ZERO4));
  };
  if (oneSign(l, a) && oneSign(a, r))
    return { sup: endSup, monotoneSides: true };
  const range = encloseAst(ast, { [x]: new Iv(l, r) }, BITS).sub(fa).mag;
  const d = soft2(() => encloseAst(dAst, { [x]: new Iv(l, r) }, BITS));
  const mean = d ? d.mag.multiply(delta) : null;
  return { sup: new Iv(endSup.lo, mean !== null && lt(mean, range) ? mean : range), monotoneSides: false };
}
function nearest(s, shift, W) {
  const g = simplify(op("-", s.ast, num(shift)));
  const list = zeros(g, [s.a.subtract(W), s.a.add(W)], { variable: s.x }).exact();
  let best = null;
  for (const z of list) {
    if (z.kind === "everywhere")
      return { distance: Iv.point(ZERO4), proven: true };
    let lo = z.at ?? z.lo;
    let hi = z.at ?? z.hi;
    const proven = z.kind === "exact" || z.kind === "sign-change" || z.unique === true;
    if (proven && !z.at && !lo.equals(hi)) {
      const sg = (p) => {
        const v = soft2(() => encloseAst(g, { [s.x]: Iv.point(p) }, BITS));
        return v === null ? 0 : gt(v.lo, ZERO4) ? 1 : lt(v.hi, ZERO4) ? -1 : v.isPoint ? 2 : 0;
      };
      const sLo = sg(lo);
      if (sLo === 1 || sLo === -1) {
        for (let i = 0;i < 70; i++) {
          const m = lo.add(hi).divide(TWO);
          const sm = sg(m);
          if (sm === 2) {
            lo = hi = m;
            break;
          }
          if (sm === 0)
            break;
          if (sm === sLo)
            lo = m;
          else
            hi = m;
        }
      }
    }
    const dLo = le(lo, s.a) && le(s.a, hi) ? ZERO4 : lt(hi, s.a) ? s.a.subtract(hi) : lo.subtract(s.a);
    const dHi = gt(s.a.subtract(lo).abs(), hi.subtract(s.a).abs()) ? s.a.subtract(lo).abs() : hi.subtract(s.a).abs();
    if (best === null || lt(dLo, best.distance.lo))
      best = { distance: new Iv(dLo, dHi), proven };
  }
  return best;
}
function deltaFor(f, x0, eps, { variable = "x", delta } = {}) {
  const e = q10(eps);
  if (e.numerator <= 0n)
    refuse("bad-argument", "ε must be positive");
  const s = setup2(f, x0, variable);
  const text = `|${format(s.ast)} − f(${s.a})|`;
  if (delta !== undefined) {
    const d = q10(delta);
    if (d.numerator <= 0n)
      refuse("bad-argument", "δ must be positive");
    const { sup, monotoneSides } = supWithin(s, d);
    const holds = lt(sup.hi, e) || monotoneSides && le(sup.hi, e) ? true : gt(sup.lo, e) ? false : null;
    return {
      delta: d,
      epsilon: e,
      holds,
      worst: tidy4(sup),
      reason: monotoneSides ? `f is monotone on each side of ${s.a}, so ${text} is largest at an end of [${s.a.subtract(d)}, ${s.a.add(d)}]: ${sup.isPoint ? sup.lo : `about ${sup.hi.toNumber()}`}` : `${text} is bounded over the interval by interval arithmetic and the mean value theorem`,
      certificate: holds === true ? deltaCertificate(s, e, d) : null
    };
  }
  let d = ONE3;
  let found = null;
  for (let i = 0;i < 300 && !found; i++) {
    const r = soft2(() => supWithin(s, d));
    if (r && lt(r.sup.hi, e))
      found = r;
    else
      d = d.divide(TWO);
  }
  if (!found)
    refuse("undecided", `no δ was found: f may not be continuous at ${s.a}`);
  let largest = null;
  let attainedAt = null;
  if (s.fa.isPoint) {
    let W = d.multiply(TWO);
    for (let i = 0;i < 40 && largest === null; i++, W = W.multiply(TWO)) {
      const near = soft2(() => [nearest(s, s.fa.lo.add(e), W), nearest(s, s.fa.lo.subtract(e), W)]);
      if (near === null)
        break;
      const cands = near.filter(Boolean);
      if (!cands.length)
        continue;
      cands.sort((u, w) => u.distance.lo.compareTo(w.distance.lo));
      const first = cands[0];
      if (first.proven && cands.every((c) => c === first || ge(c.distance.lo, first.distance.hi) || c.distance.lo.equals(first.distance.lo))) {
        largest = first.distance;
        attainedAt = first === near[0] ? "f(x) = f(x₀) + ε" : "f(x) = f(x₀) − ε";
      } else if (gt(first.distance.lo, d))
        d = first.distance.lo;
      break;
    }
  }
  let best = d;
  if (largest) {
    if (largest.isPoint)
      best = largest.lo;
    else {
      const digits = BigInt(Math.max(0, 2 - Math.floor(Math.log10(largest.lo.toNumber()))));
      const scale = 10n ** digits;
      const down = new Rational2(largest.lo.multiply(new Rational2(scale)).floor(), scale);
      best = gt(down, d) ? down : d;
    }
  }
  const check = supWithin(s, best);
  return {
    delta: best,
    epsilon: e,
    largest: largest ? tidy4(largest) : null,
    attainedAt,
    worst: tidy4(check.sup),
    reason: largest ? `${text} first reaches ε where ${attainedAt}, at distance ${largest.isPoint ? largest.lo : `about ${largest.lo.toNumber()}`} from ${s.a}; any smaller δ works` : `for |x − ${s.a}| ≤ ${best}, ${text} is at most ${check.sup.hi.toNumber().toPrecision(4)} < ε`,
    certificate: deltaCertificate(s, e, best)
  };
}
function deltaCertificate(s, e, d) {
  return Object.freeze({ kind: "δ for ε", claim: `|f(x) − f(x₀)| < ε whenever |x − x₀| < δ`, f: format(s.ast), variable: s.x, x0: s.a, epsilon: e, delta: d });
}
function verifyDeltaCertificate(cert) {
  const s = setup2(cert.f, cert.x0, cert.variable);
  const { a, x, ast, dAst, fa, at } = s;
  const [e, d] = [cert.epsilon, cert.delta];
  const checks = [];
  const floor = d.divide(new Rational2(1n << 30n));
  let cells = Array.from({ length: 32 }, (_, i) => [a.subtract(d).add(d.multiply(new Rational2(BigInt(i), 16n))), a.subtract(d).add(d.multiply(new Rational2(BigInt(i + 1), 16n)))]);
  let ok = true;
  let work = 0;
  while (cells.length && ok) {
    const [l, r] = cells.pop();
    if (++work > 20000) {
      ok = false;
      break;
    }
    const v = soft2(() => encloseAst(ast, { [x]: new Iv(l, r) }, BITS).sub(fa));
    if (v && lt(v.mag, e))
      continue;
    if (gt(r.subtract(l), floor)) {
      const m = l.add(r).divide(TWO);
      cells.push([l, m], [m, r]);
      continue;
    }
    const atLeft = l.equals(a.subtract(d));
    const atRight = r.equals(a.add(d));
    const dv = soft2(() => encloseAst(dAst, { [x]: new Iv(l, r) }, BITS));
    const strict = dv && (gt(dv.lo, ZERO4) || lt(dv.hi, ZERO4));
    const end = atLeft ? at(l).sub(fa) : atRight ? at(r).sub(fa) : null;
    const inner = atLeft ? at(r).sub(fa) : atRight ? at(l).sub(fa) : null;
    if (!(end && strict && le(end.mag, e) && lt(inner.mag, e)))
      ok = false;
  }
  checks.push({ check: `|f(x) − f(${a})| < ε on every cell of |x − ${a}| < ${d}`, ok });
  return { valid: ok, checks };
}
function verifyCertificate(cert) {
  if (!cert || typeof cert !== "object")
    refuse("bad-argument", "verifyCertificate needs the certificate of a result");
  if (cert.kind === "N for ε")
    return verifySequenceCertificate(cert);
  if (cert.kind === "δ for ε")
    return verifyDeltaCertificate(cert);
  return refuse("bad-argument", `unknown certificate kind ${cert.kind}`);
}
AnalyticFunction.prototype.deltaFor = function(x0, eps, options) {
  return deltaFor(this, x0, eps, options);
};
export { __export, __preload, __chunks, BaseSystem2, ROUNDING_MODES2, isRoundingMode2, Rational2, RationalInterval2, RationalIntervalSet2, asRationalIntervalSet2, rangeNegate2, rangeAbsoluteValue2, rangeAdd2, rangeSubtract2, rangeMultiply2, rangeReciprocal2, rangeDivide2, rangeIntegerPower2, checkRangeOperationResult2, RANGE_OPERATION_RESULT_SCHEMA2, RANGE_ARITHMETIC_CHECKER_ID2, Fraction2, FractionInterval2, Integer2, Relation2, possibleRelations2, CertifiedApproximation2, normalizeCertifiedApproximation2, certifiedRadixPrefix2, certifiedContinuedFractionPrefix2, boundedDecimalApproximation2, boundedContinuedFractionApproximation2, TypePromotion2, NUMERAL_SYSTEM_SCHEMA2, NUMERAL_LIMITS2, NumeralSystem2, parseApproximation, parseNumber2, parseRational2, parseDecimal2, parseRepeatingDecimal2, parseMixedNumber2, parseContinuedFraction2, parseInterval2, MultiRegion2, Region2, R2, rounding2, ExactList2, exact2, range2, seq2, sum2, product2, isInteger2, isRational2, isRationalInterval2, isRationalIntervalSet2, isCertifiedApproximation2, isFraction2, isFractionInterval2, isBaseSystem2, isCoreNumber2, reviveCoreValue2, exports_core, Refinement, live, TaylorModel, bernoulli, enclose, constants, num, v, op, call, toRational, FUNCTIONS, CONSTANTS, parse, freeVariables, format, erfFloat, compileFloat, simplify, derivative, encloseAst, zeros, poles, extrema, inflections, field, quad1, fn, ode, createScope, tidy, curve, surface, planarSystem, exactOf, exports_analytic };
