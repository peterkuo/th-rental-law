/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.thRentalLawCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('th-rental-law: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "th-ocpb-2568-2026",
    region: "TH",
    taxYear: 2026,
    effectiveFrom: "2025-09-04",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Office of the Consumer Protection Board (OCPB Thailand) · B.E. 2568",
    officialUrl: "https://www.ocpb.go.th/",
    currency: "THB",
    timeZone: "Asia/Bangkok"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'th-rental-law-state-v2',
    mirrorV2: 'th-rental-law-mirror-v2',
    optIn: 'th-rental-law-optin-v2',
    optInGen: 'th-rental-law-optingen-v2',
    lang: 'th-rental-law-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "landlordUnitsCount": "5",
  "monthlyRentThb": "15000.00",
  "depositMonths": "2.00",
  "advanceMonths": "1.00",
  "leaseTermMonths": "12",
  "monthlyKwh": "250",
  "landlordElecRateThb": "7.00",
  "officialElecRateThb": "4.18"
});

  const PRESETS = Object.freeze({
  "std5u": {
    "landlordUnitsCount": "5",
    "monthlyRentThb": "15000.00",
    "depositMonths": "2.00",
    "advanceMonths": "1.00",
    "leaseTermMonths": "12",
    "monthlyKwh": "250",
    "landlordElecRateThb": "4.18",
    "officialElecRateThb": "4.18"
  },
  "edge3u": {
    "landlordUnitsCount": "3",
    "monthlyRentThb": "10000.00",
    "depositMonths": "2.00",
    "advanceMonths": "1.00",
    "leaseTermMonths": "12",
    "monthlyKwh": "200",
    "landlordElecRateThb": "7.00",
    "officialElecRateThb": "4.18"
  },
  "overCap": {
    "landlordUnitsCount": "5",
    "monthlyRentThb": "20000.00",
    "depositMonths": "2.00",
    "advanceMonths": "2.00",
    "leaseTermMonths": "12",
    "monthlyKwh": "300",
    "landlordElecRateThb": "8.00",
    "officialElecRateThb": "4.18"
  },
  "exempt2u": {
    "landlordUnitsCount": "2",
    "monthlyRentThb": "15000.00",
    "depositMonths": "2.00",
    "advanceMonths": "1.00",
    "leaseTermMonths": "6",
    "monthlyKwh": "250",
    "landlordElecRateThb": "7.00",
    "officialElecRateThb": "4.18"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeThRentalLaw: evaluate,
    evaluateRuntimeWithDrafts
  });
});
