'use strict';

// Annual review is a maintenance checkpoint, not a statutory sunset.
const LAW_META = Object.freeze({
  region: 'TH',
  taxYear: 2026,
  effectiveFrom: '2025-09-04',
  reviewDue: '2026-12-31',
  authority: "OCPB · 2568",
  officialUrl: 'https://www.ocpb.go.th/news_view_plan.php?nid=17711'
});

// Anchor the native step grid at the entered value, including off-grid amounts.
function sliderBounds(value) {
  const step = 10;
  const min = Number((value % step).toFixed(8));
  const max = Math.min(5000, Math.max(1000, Math.ceil(value / 1000) * 1000));
  return { min, max };
}

function needsLawReview(now = new Date()) {
  // Both jurisdictions use UTC+7, including at the year boundary.
  return new Date(now.getTime() + 7 * 3600000).toISOString().slice(0, 10) > LAW_META.reviewDue;
}

(function (root) {
  const OCPB_REGIMES = {
    '2568': {
      id: '2568',
      effective: '2025-09-04',
      minUnits: 3,
      maxCombinedMonths: 3,
      maxDepositMonths: null,
      maxAdvanceMonths: null,
      refundDaysClean: 7,
      refundDaysDamage: 14,
      earlyExitNoticeDays: 30,
      invoiceNoticeDays: 3
    },
    '2562': {
      id: '2562',
      effective: '2019-10-30',
      minUnits: 5,
      maxCombinedMonths: 2,
      maxDepositMonths: 1,
      maxAdvanceMonths: 1,
      refundDaysClean: 7,
      refundDaysDamage: 14,
      earlyExitNoticeDays: 30,
      invoiceNoticeDays: 3
    }
  };

  const ERC_FT_CYCLES = {
    '2026-p1': { id: '2026-p1', ft: 0.0972, avgRef: 3.88 },
    '2026-p2': { id: '2026-p2', ft: 0.1623, avgRef: 3.86 },
    '2025': { id: '2025', ft: 0.3672, avgRef: 3.98 }
  };

  const TARIFF_TYPES = {
    '1.2': {
      id: '1.2',
      serviceFee: 24.62,
      tiers: [
        [150, 3.2484],
        [250, 4.2218],
        [Infinity, 4.4217]
      ]
    },
    '1.1': {
      id: '1.1',
      serviceFee: 8.19,
      tiers: [
        [15, 2.3488],
        [10, 2.9882],
        [10, 3.2405],
        [65, 3.6237],
        [50, 3.7171],
        [250, 4.2218],
        [Infinity, 4.4217]
      ]
    }
  };

  const VAT_RATE = 0.07;

  const CHECKLIST_ITEMS = [
    'notice30',
    'walkthroughMedia',
    'meterPhoto',
    'handoverReceipt',
    'itemizedDeduction',
    'refundDeadline'
  ];

  function clampNum(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function isOperatorCovered(landlordUnits, ocpbRegime) {
    const regime = OCPB_REGIMES[ocpbRegime] || OCPB_REGIMES['2568'];
    if (landlordUnits === '5+') return true;
    if (landlordUnits === '3-4') return regime.minUnits <= 3;
    return false;
  }

  function evaluateDeposit(input = {}) {
    const regime = OCPB_REGIMES[input.ocpbRegime] || OCPB_REGIMES['2568'];
    const landlordUnits = ['1-2', '3-4', '5+'].includes(input.landlordUnits) ? input.landlordUnits : '5+';
    const monthlyRent = clampNum(input.monthlyRent, 0, 1000000, 12000);
    const depositMonths = clampNum(input.depositMonths, 0, 12, 2);
    const advanceMonths = clampNum(input.advanceMonths, 0, 12, 1);

    const covered = isOperatorCovered(landlordUnits, regime.id);
    const totalMonths = round2(depositMonths + advanceMonths);
    const totalUpfrontThb = round2(totalMonths * monthlyRent);

    let excessMonths = 0;
    if (covered) {
      if (regime.id === '2562') {
        const overDep = Math.max(0, depositMonths - regime.maxDepositMonths);
        const overAdv = Math.max(0, advanceMonths - regime.maxAdvanceMonths);
        excessMonths = round2(Math.max(totalMonths - regime.maxCombinedMonths, overDep + overAdv));
      } else {
        excessMonths = round2(Math.max(0, totalMonths - regime.maxCombinedMonths));
      }
    }

    const excessThb = round2(excessMonths * monthlyRent);
    const maxAllowedMonths = covered ? regime.maxCombinedMonths : null;
    const maxAllowedThb = covered ? round2(regime.maxCombinedMonths * monthlyRent) : null;
    const status = !covered ? 'exempt' : (excessMonths > 0 ? 'over_cap' : 'compliant');

    return {
      regime: regime.id,
      landlordUnits,
      covered,
      monthlyRent,
      depositMonths,
      advanceMonths,
      totalMonths,
      totalUpfrontThb,
      maxAllowedMonths,
      maxAllowedThb,
      excessMonths,
      excessThb,
      status,
      refundDaysClean: regime.refundDaysClean,
      refundDaysDamage: regime.refundDaysDamage,
      earlyExitNoticeDays: regime.earlyExitNoticeDays,
      invoiceNoticeDays: regime.invoiceNoticeDays
    };
  }

  function calcOfficialElectricity(kwhInput, tariffTypeInput = '1.2', ftCycleInput = '2026-p1') {
    const kwh = clampNum(kwhInput, 0, 100000, 0);
    const tariff = TARIFF_TYPES[tariffTypeInput] || TARIFF_TYPES['1.2'];
    const cycle = ERC_FT_CYCLES[ftCycleInput] || ERC_FT_CYCLES['2026-p1'];

    let remaining = kwh;
    let baseEnergy = 0;
    for (const [span, rate] of tariff.tiers) {
      if (remaining <= 0) break;
      const units = Math.min(remaining, span);
      baseEnergy += units * rate;
      remaining -= units;
    }

    const serviceFee = tariff.serviceFee;
    const ftCharge = kwh * cycle.ft;
    const subtotal = baseEnergy + serviceFee + ftCharge;
    const vat = subtotal * VAT_RATE;
    const total = subtotal + vat;
    const effectiveRate = kwh > 0 ? total / kwh : 0;

    return {
      kwh,
      tariffType: tariff.id,
      ftCycle: cycle.id,
      ftRate: cycle.ft,
      baseEnergy: round2(baseEnergy),
      serviceFee: round2(serviceFee),
      ftCharge: round2(ftCharge),
      subtotal: round2(subtotal),
      vat: round2(vat),
      total: round2(total),
      effectiveRate: round2(effectiveRate)
    };
  }

  function evaluateElectricity(input = {}) {
    const kwh = clampNum(input.kwh, 0, 100000, 250);
    const landlordRate = clampNum(input.landlordRate, 0, 100, 7);
    const tariffType = TARIFF_TYPES[input.tariffType] ? input.tariffType : '1.2';
    const ftCycle = ERC_FT_CYCLES[input.ftCycle] ? input.ftCycle : '2026-p1';
    const landlordUnits = ['1-2', '3-4', '5+'].includes(input.landlordUnits) ? input.landlordUnits : '5+';
    const ocpbRegime = OCPB_REGIMES[input.ocpbRegime] ? input.ocpbRegime : '2568';
    const covered = isOperatorCovered(landlordUnits, ocpbRegime);

    const official = calcOfficialElectricity(kwh, tariffType, ftCycle);
    const landlordTotal = round2(kwh * landlordRate);
    const markupThb = round2(landlordTotal - official.total);
    const overchargeThb = round2(Math.max(0, markupThb));
    const annualOverchargeThb = round2(overchargeThb * 12);
    const markupPct = official.total > 0 ? round2((markupThb / official.total) * 100) : 0;
    const unitDiff = kwh > 0 ? round2(landlordRate - official.effectiveRate) : 0;

    let status = 'fair';
    if (kwh <= 0) status = 'no_usage';
    else if (markupThb > 1) status = covered ? 'illegal_markup' : 'markup_warning';

    return {
      kwh,
      landlordRate,
      covered,
      official,
      landlordTotal,
      markupThb,
      overchargeThb,
      annualOverchargeThb,
      markupPct,
      unitDiff,
      status
    };
  }

  const api = {
    LAW_META, needsLawReview, sliderBounds,
    OCPB_REGIMES,
    ERC_FT_CYCLES,
    TARIFF_TYPES,
    VAT_RATE,
    CHECKLIST_ITEMS,
    isOperatorCovered,
    evaluateDeposit,
    calcOfficialElectricity,
    evaluateElectricity
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.THRentalCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
