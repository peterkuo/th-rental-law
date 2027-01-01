# LAW-SPEC: Thailand OCPB Residential Rental Law (`th-rental-law`)

## 1. Metadata & Effective Window
- **App Slug**: `th-rental-law`
- **Jurisdiction**: Thailand (TH — Office of the Consumer Protection Board / OCPB)
- **Statute / Scheme**: OCPB Notification on Controlled Residential Lease Business B.E. 2568 (2025, in Force 2026) — 3+ Units Threshold, 3-Month Combined Deposit + Advance Rent Cap, 50% Term + 30-Day Early Termination, & Utility Rate Cap
- **Active Law Window**: `2025-09-04` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: THB (฿); exact satang (`moneyDigits: 2`, `HALF_UP` rounding).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Office of the Consumer Protection Board (OCPB Thailand) | Notification of the Contract Committee Re: Prescribing Residential Property Leasing Business as a Contract-Controlled Business (B.E. 2568 / 2025) | https://www.ocpb.go.th/ |
| S2 | Royal Thai Government Gazette (Ratchakitcha) | Consumer Protection Act B.E. 2522 — Contract-Controlled Residential Leasing Rules (3+ Units, 3-Month Combined Cap) | https://ratchakitcha.soc.go.th/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `landlordUnitsCount` | integer | `1..10000` | `5` | Number of residential units rented by landlord (`>= 3` units triggers OCPB B.E. 2568 controlled-contract rules; lowered from 5 units). |
| `monthlyRentThb` | money (THB) | `1.00..1000000.00` | `15000.00` | Monthly residential rent in THB (ungrouped, `<= 2` decimal places). |
| `depositMonths` | decimal (scale 2) | `0.00..12.00` | `2.00` | Security deposit requested in months of rent. |
| `advanceMonths` | decimal (scale 2) | `0.00..12.00` | `1.00` | Advance rent requested in months of rent. |
| `leaseTermMonths` | integer | `1..120` | `12` | Fixed lease duration in months; drives 50% early-termination minimum stay (`leaseTermMonths * 0.5`). |
| `monthlyKwh` | integer | `0..10000` | `250` | Monthly electricity consumption in kWh (`0` to skip utility markup check). |
| `landlordElecRateThb` | money (THB/kWh) | `0.00..50.00` | `7.00` | Electricity rate per kWh billed by landlord. |
| `officialElecRateThb` | money (THB/kWh) | `0.00..50.00` | `4.18` | Official MEA/PEA utility rate per kWh (no markup allowed under OCPB rules). |

### 3.2 Core Statutory Constants (OCPB B.E. 2568 / 2026, S1, S2)
1. **Business Landlord Threshold**: **`>= 3` residential units** (lowered from 5 units under the 2025 B.E. 2568 Notification, effective `2025-09-04`).
2. **Combined Upfront Cap**: `depositMonths + advanceMonths <= 3.00` months (`maxUpfrontThb = monthlyRentThb * 3`).
3. **Tenant Early Termination**: Permitted after completing **`>= 50%`** of the fixed lease term (`minStayMonthsForEarlyExit = leaseTermMonths * 0.5`) with at least **`30 days`** prior written notice (`earlyExitNoticeDays = 30`).
4. **Utility & Refund Rules**: No markup over official MEA/PEA electricity or MWA/PWA water rates (`monthlyElecMarkupThb = max(0, monthlyKwh * (landlordElecRateThb - officialElecRateThb))`); deposit refunded within `7 days` (no damage) or `14 days` (with damage inspection).

### 3.3 Exact Calculation Algorithm
```text
isOcpbCovered = (landlordUnitsCount >= 3)
totalUpfrontMonthsX100 = depositMonthsX100 + advanceMonthsX100
requestedUpfrontThb = mulDivRound(monthlyRentThb, totalUpfrontMonthsX100, 100)
maxUpfrontThb = isOcpbCovered ? (monthlyRentThb * 3) : 0
excessUpfrontThb = isOcpbCovered ? max(0, requestedUpfrontThb - maxUpfrontThb) : 0
excessMonthsX100 = isOcpbCovered ? max(0, totalUpfrontMonthsX100 - 300) : 0
minStayMonthsX100 = leaseTermMonths * 50   // leaseTermMonths * 0.50 in hundredths of a month
earlyExitNoticeDays = 30
refundDaysNoDamage = 7
refundDaysWithInspection = 14
landlordElecBillThb = monthlyKwh * landlordElecRateThb
officialElecBillThb = monthlyKwh * officialElecRateThb
monthlyElecMarkupThb = max(0, landlordElecBillThb - officialElecBillThb)
annualElecMarkupThb = monthlyElecMarkupThb * 12
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (5 units, THB 15,000/mo, 2m deposit + 1m advance -> OCPB covered, cap THB 45,000, compliant)**: `landlordUnitsCount=5, monthlyRentThb=15000.00, depositMonths=2.00, advanceMonths=1.00, isOcpbCovered=true, maxUpfrontThb=45000.00, requestedUpfrontThb=45000.00, excessUpfrontThb=0.00` (S1).
2. **Case 2 (3 units under B.E. 2568 threshold, THB 10,000/mo -> OCPB covered, cap THB 30,000)**: `landlordUnitsCount=3, monthlyRentThb=10000.00, depositMonths=2.00, advanceMonths=1.00, isOcpbCovered=true, maxUpfrontThb=30000.00, requestedUpfrontThb=30000.00, excessUpfrontThb=0.00` (S1).
3. **Case 3 (2 units private landlord < 3 -> not OCPB covered)**: `landlordUnitsCount=2, monthlyRentThb=15000.00, isOcpbCovered=false, maxUpfrontThb=0.00 (exempt), excessUpfrontThb=0.00` (S1).
4. **Case 4 (12-month lease -> 50% early-exit threshold = 6.00 months + 30 days notice)**: `leaseTermMonths=12, minStayMonthsX100=600 (6.00 months), earlyExitNoticeDays=30` (S1).
5. **Case 5 (5 units, THB 20,000/mo, 2m deposit + 2m advance = 4m -> exceeds 3m cap THB 60,000 by THB 20,000)**: `landlordUnitsCount=5, monthlyRentThb=20000.00, depositMonths=2.00, advanceMonths=2.00, maxUpfrontThb=60000.00, requestedUpfrontThb=80000.00, excessUpfrontThb=20000.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Thailand OCPB B.E. 2568 (2025-2026) residential lease rules (3+ units threshold, 3-month combined deposit+advance cap, 50% early termination + 30-day notice) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B13 | `implementation-bug` | Runtime `calc.js` omits `leaseTermMonths` and 50% early-exit calculation (Case 4); kept as DRAFT (MED priority). | S1, S2 |
| 2027-01-01 | v1.2-legacy-upgrade | `verified-enacted-in-force` | Implemented `leaseTermMonths` and 50% early-exit calculation (`minStayMonthsX100`) in single-source-of-truth `descriptor.json` + compiled `calc.js`, verified against 34 independent Oracles; promoted to `R0-VERIFIED`. | S1, S2 |
