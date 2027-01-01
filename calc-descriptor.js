'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "th-rental-law",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "TH",
    "jurisdiction": "Thailand (Office of the Consumer Protection Board / OCPB)",
    "taxYear": 2026,
    "effectiveFrom": "2025-09-04",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Office of the Consumer Protection Board (OCPB Thailand) · B.E. 2568",
    "officialUrl": "https://www.ocpb.go.th/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Bangkok",
    "sources": [
      "Office of the Consumer Protection Board (OCPB Thailand) — Notification of the Contract Committee Re: Prescribing Residential Property Leasing Business as a Contract-Controlled Business B.E. 2568 (effective 2025-09-04): applies to operators leasing 3 or more residential units.",
      "OCPB B.E. 2568 Controlled-Contract Rules: Combined security deposit + advance rent capped at 3 months of rent; tenant early termination allowed after completing 50% of fixed lease term with 30 days written notice.",
      "OCPB B.E. 2568 Utility & Deposit Refund Rules: Landlords may not charge electricity or water above official MEA/PEA or MWA/PWA rates; security deposit must be refunded within 7 days (no damage) or 14 days (with damage inspection)."
    ],
    "exclusions": [
      "Does not apply to private landlords leasing only 1–2 residential units (exempt from OCPB B.E. 2568 contract control; governed by Civil and Commercial Code).",
      "Does not compute progressive MEA/PEA tiered tariff slabs automatically; enter the official average rate per kWh from your MEA/PEA bill for exact markup comparison."
    ],
    "assumptions": [
      "All THB amounts are computed in exact integer satang (1 THB = 100 satang) with HALF_UP rounding to 2 decimal places.",
      "Months values (depositMonths, advanceMonths, minStayMonthsX100) use exact hundredths of a month (scale 2) so half-month and 50% early-exit terms have zero floating-point drift."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "th-ocpb-2568-2026",
      "from": "2025-09-04",
      "toExclusive": "2027-01-01",
      "paramsRef": "th2026"
    }
  ],
  "format": {
    "currency": "THB",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "landlordUnitsCount",
      "type": "integer",
      "min": "1",
      "max": "10000",
      "default": "5",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyRentThb",
      "type": "money",
      "min": "100",
      "max": "100000000",
      "default": "15000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "depositMonths",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "1200",
      "default": "2.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "advanceMonths",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "1200",
      "default": "1.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "leaseTermMonths",
      "type": "integer",
      "min": "1",
      "max": "120",
      "default": "12",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyKwh",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "250",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "landlordElecRateThb",
      "type": "money",
      "min": "0",
      "max": "5000",
      "default": "7.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "officialElecRateThb",
      "type": "money",
      "min": "0",
      "max": "5000",
      "default": "4.18",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "th2026": {
      "zero": "0",
      "three": "3",
      "seven": "7",
      "twelve": "12",
      "fourteen": "14",
      "thirty": "30",
      "fifty": "50",
      "hundred": "100",
      "threeHundred": "300"
    }
  },
  "nodes": [
    {
      "id": "guardUnits",
      "op": "round.clamp",
      "args": [
        "$in.landlordUnitsCount"
      ],
      "hardMin": "1",
      "hardMax": "10000",
      "errorField": "landlordUnitsCount"
    },
    {
      "id": "guardRent",
      "op": "round.clamp",
      "args": [
        "$in.monthlyRentThb"
      ],
      "hardMin": "100",
      "hardMax": "100000000",
      "errorField": "monthlyRentThb"
    },
    {
      "id": "guardDeposit",
      "op": "round.clamp",
      "args": [
        "$in.depositMonths"
      ],
      "hardMin": "0",
      "hardMax": "1200",
      "errorField": "depositMonths"
    },
    {
      "id": "guardAdvance",
      "op": "round.clamp",
      "args": [
        "$in.advanceMonths"
      ],
      "hardMin": "0",
      "hardMax": "1200",
      "errorField": "advanceMonths"
    },
    {
      "id": "guardLeaseTerm",
      "op": "round.clamp",
      "args": [
        "$in.leaseTermMonths"
      ],
      "hardMin": "1",
      "hardMax": "120",
      "errorField": "leaseTermMonths"
    },
    {
      "id": "guardKwh",
      "op": "round.clamp",
      "args": [
        "$in.monthlyKwh"
      ],
      "hardMin": "0",
      "hardMax": "10000",
      "errorField": "monthlyKwh"
    },
    {
      "id": "guardLandlordRate",
      "op": "round.clamp",
      "args": [
        "$in.landlordElecRateThb"
      ],
      "hardMin": "0",
      "hardMax": "5000",
      "errorField": "landlordElecRateThb"
    },
    {
      "id": "guardOfficialRate",
      "op": "round.clamp",
      "args": [
        "$in.officialElecRateThb"
      ],
      "hardMin": "0",
      "hardMax": "5000",
      "errorField": "officialElecRateThb"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "threeHundredVal",
      "op": "math.add",
      "args": [
        "$p.threeHundred",
        "$p.zero"
      ]
    },
    {
      "id": "isOcpbCovered",
      "op": "logic.gte",
      "args": [
        "$in.landlordUnitsCount",
        "$p.three"
      ],
      "requires": [
        "$n.guardUnits"
      ]
    },
    {
      "id": "totalUpfrontMonthsX100",
      "op": "math.add",
      "args": [
        "$in.depositMonths",
        "$in.advanceMonths"
      ],
      "requires": [
        "$n.guardDeposit",
        "$n.guardAdvance"
      ]
    },
    {
      "id": "depositThb",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyRentThb",
        "$in.depositMonths",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardDeposit"
      ]
    },
    {
      "id": "advanceRentThb",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyRentThb",
        "$in.advanceMonths",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardAdvance"
      ]
    },
    {
      "id": "requestedUpfrontThb",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyRentThb",
        "$n.totalUpfrontMonthsX100",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "maxUpfrontRaw",
      "op": "math.mul",
      "args": [
        "$in.monthlyRentThb",
        "$p.three"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "maxUpfrontThb",
      "op": "logic.if",
      "args": [
        "$n.isOcpbCovered",
        "$n.maxUpfrontRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "capMonthsX100",
      "op": "logic.if",
      "args": [
        "$n.isOcpbCovered",
        "$n.threeHundredVal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "excessUpfrontDiff",
      "op": "math.sub",
      "args": [
        "$n.requestedUpfrontThb",
        "$n.maxUpfrontRaw"
      ]
    },
    {
      "id": "excessUpfrontRaw",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.excessUpfrontDiff"
      ]
    },
    {
      "id": "excessUpfrontThb",
      "op": "logic.if",
      "args": [
        "$n.isOcpbCovered",
        "$n.excessUpfrontRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "excessMonthsDiff",
      "op": "math.sub",
      "args": [
        "$n.totalUpfrontMonthsX100",
        "$n.threeHundredVal"
      ]
    },
    {
      "id": "excessMonthsRaw",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.excessMonthsDiff"
      ]
    },
    {
      "id": "excessMonthsX100",
      "op": "logic.if",
      "args": [
        "$n.isOcpbCovered",
        "$n.excessMonthsRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "hasExcessUpfront",
      "op": "logic.gt",
      "args": [
        "$n.excessUpfrontThb",
        "$n.zeroVal"
      ]
    },
    {
      "id": "isUpfrontCompliant",
      "op": "logic.not",
      "args": [
        "$n.hasExcessUpfront"
      ]
    },
    {
      "id": "minStayMonthsX100",
      "op": "math.mul",
      "args": [
        "$in.leaseTermMonths",
        "$p.fifty"
      ],
      "requires": [
        "$n.guardLeaseTerm"
      ]
    },
    {
      "id": "earlyExitNoticeDays",
      "op": "math.add",
      "args": [
        "$p.thirty",
        "$p.zero"
      ],
      "requires": [
        "$n.guardLeaseTerm"
      ]
    },
    {
      "id": "refundDaysNoDamage",
      "op": "math.add",
      "args": [
        "$p.seven",
        "$p.zero"
      ],
      "requires": [
        "$n.guardUnits"
      ]
    },
    {
      "id": "refundDaysWithInspection",
      "op": "math.add",
      "args": [
        "$p.fourteen",
        "$p.zero"
      ],
      "requires": [
        "$n.guardUnits"
      ]
    },
    {
      "id": "landlordElecBillThb",
      "op": "math.mul",
      "args": [
        "$in.monthlyKwh",
        "$in.landlordElecRateThb"
      ],
      "requires": [
        "$n.guardKwh",
        "$n.guardLandlordRate"
      ]
    },
    {
      "id": "officialElecBillThb",
      "op": "math.mul",
      "args": [
        "$in.monthlyKwh",
        "$in.officialElecRateThb"
      ],
      "requires": [
        "$n.guardKwh",
        "$n.guardOfficialRate"
      ]
    },
    {
      "id": "elecDiffRaw",
      "op": "math.sub",
      "args": [
        "$n.landlordElecBillThb",
        "$n.officialElecBillThb"
      ]
    },
    {
      "id": "monthlyElecMarkupThb",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.elecDiffRaw"
      ]
    },
    {
      "id": "annualElecMarkupThb",
      "op": "math.mul",
      "args": [
        "$n.monthlyElecMarkupThb",
        "$p.twelve"
      ]
    },
    {
      "id": "hasUtilityMarkup",
      "op": "logic.gt",
      "args": [
        "$n.monthlyElecMarkupThb",
        "$n.zeroVal"
      ]
    },
    {
      "id": "isIllegalUtilityMarkup",
      "op": "logic.and",
      "args": [
        "$n.isOcpbCovered",
        "$n.hasUtilityMarkup"
      ]
    },
    {
      "id": "noUtilityMarkup",
      "op": "logic.not",
      "args": [
        "$n.hasUtilityMarkup"
      ]
    },
    {
      "id": "isFullyCompliant",
      "op": "logic.and",
      "args": [
        "$n.isOcpbCovered",
        "$n.isUpfrontCompliant",
        "$n.noUtilityMarkup"
      ]
    }
  ],
  "outputs": [
    {
      "id": "isOcpbCovered",
      "ref": "$n.isOcpbCovered",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "totalUpfrontMonthsX100",
      "ref": "$n.totalUpfrontMonthsX100",
      "type": "integer",
      "primary": false
    },
    {
      "id": "capMonthsX100",
      "ref": "$n.capMonthsX100",
      "type": "integer",
      "primary": false
    },
    {
      "id": "excessMonthsX100",
      "ref": "$n.excessMonthsX100",
      "type": "integer",
      "primary": false
    },
    {
      "id": "depositThb",
      "ref": "$n.depositThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "advanceRentThb",
      "ref": "$n.advanceRentThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "requestedUpfrontThb",
      "ref": "$n.requestedUpfrontThb",
      "type": "money",
      "primary": true
    },
    {
      "id": "maxUpfrontThb",
      "ref": "$n.maxUpfrontThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "excessUpfrontThb",
      "ref": "$n.excessUpfrontThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "isUpfrontCompliant",
      "ref": "$n.isUpfrontCompliant",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "minStayMonthsX100",
      "ref": "$n.minStayMonthsX100",
      "type": "integer",
      "primary": false
    },
    {
      "id": "earlyExitNoticeDays",
      "ref": "$n.earlyExitNoticeDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "refundDaysNoDamage",
      "ref": "$n.refundDaysNoDamage",
      "type": "integer",
      "primary": false
    },
    {
      "id": "refundDaysWithInspection",
      "ref": "$n.refundDaysWithInspection",
      "type": "integer",
      "primary": false
    },
    {
      "id": "landlordElecBillThb",
      "ref": "$n.landlordElecBillThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "officialElecBillThb",
      "ref": "$n.officialElecBillThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyElecMarkupThb",
      "ref": "$n.monthlyElecMarkupThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualElecMarkupThb",
      "ref": "$n.annualElecMarkupThb",
      "type": "money",
      "primary": false
    },
    {
      "id": "hasUtilityMarkup",
      "ref": "$n.hasUtilityMarkup",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isIllegalUtilityMarkup",
      "ref": "$n.isIllegalUtilityMarkup",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isFullyCompliant",
      "ref": "$n.isFullyCompliant",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
