# LAW-SPEC: Thailand OCPB Residential Rental Law (`th-rental-law`)

## 1. Metadata & Effective Window
- **App Slug**: `th-rental-law`
- **Jurisdiction**: Thailand (TH — Office of the Consumer Protection Board / OCPB)
- **Statute / Scheme**: OCPB Notification on Controlled Residential Lease Business B.E. 2568 (2025, in Force 2026) — 3+ Units Threshold, 3-Month Combined Deposit + Advance Rent Cap, 50% Term + 30-Day Early Termination, & Utility Rate Cap
- **Active Law Window**: `2025-09-04` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: THB (฿); exact monthly multiples.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Office of the Consumer Protection Board (OCPB Thailand) | Notification of the Contract Committee Re: Prescribing Residential Property Leasing Business as a Contract-Controlled Business (B.E. 2568 / 2025) | https://www.ocpb.go.th/ |
| S2 | Royal Thai Government Gazette (Ratchakitcha) | Consumer Protection Act B.E. 2522 — Contract-Controlled Residential Leasing Rules (3+ Units, 3-Month Combined Cap) | https://ratchakitcha.soc.go.th/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `landlordUnitsCount` | integer | `>= 1` | `5` | Number of residential units rented by landlord (`>= 3` units triggers OCPB B.E. 2568 controlled-contract rules; lowered from 5 units). |
| `monthlyRentThb` | number | `> 0` | `15000` | Monthly residential rent in THB. |
| `depositMonths` | number | `>= 0` | `2` | Security deposit requested in months of rent. |
| `advanceMonths` | number | `>= 0` | `1` | Advance rent requested in months of rent. |
| `leaseTermMonths` | integer | `>= 1` | `12` | Fixed lease duration in months. |

### 3.2 Core Statutory Constants (OCPB B.E. 2568 / 2026, S1, S2)
1. **Business Landlord Threshold**: **`>= 3` residential units** (lowered from 5 units under the 2025 B.E. 2568 Notification).
2. **Combined Upfront Cap**: `depositMonths + advanceMonths <= 3` months (`maxCombinedUpfrontThb = monthlyRentThb * 3`).
3. **Tenant Early Termination**: Permitted after completing **`>= 50%`** of the lease term with at least **`30 days`** written notice.
4. **Utility & Refund Rules**: No markup over government electricity/water rates; deposit refunded within `7 days` (no damage) or `14 days` (with inspection).

### 3.3 Exact Calculation Algorithm
```text
isOcpbCovered = (landlordUnitsCount >= 3)
maxUpfrontThb = isOcpbCovered ? round2(monthlyRentThb * 3) : null
requestedUpfrontThb = round2(monthlyRentThb * (depositMonths + advanceMonths))
excessUpfrontThb = isOcpbCovered ? max(0, requestedUpfrontThb - maxUpfrontThb) : 0
minStayMonthsForEarlyExit = leaseTermMonths * 0.5
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (5 units, THB 15,000/mo, 2m deposit + 1m advance -> OCPB covered, cap THB 45,000, compliant)**: `landlordUnitsCount=5, monthlyRentThb=15000, depositMonths=2, advanceMonths=1, isOcpbCovered=true, maxUpfrontThb=45000, excessUpfrontThb=0` (S1).
2. **Case 2 (3 units under B.E. 2568 threshold, THB 10,000/mo -> OCPB covered, cap THB 30,000)**: `landlordUnitsCount=3, monthlyRentThb=10000, depositMonths=2, advanceMonths=1, isOcpbCovered=true, maxUpfrontThb=30000, excessUpfrontThb=0` (S1).
3. **Case 3 (2 units private landlord < 3 -> not OCPB covered)**: `landlordUnitsCount=2, monthlyRentThb=15000, isOcpbCovered=false` (S1).
4. **Case 4 (12-month lease -> 50% early-exit threshold = 6 months + 30 days notice)**: `leaseTermMonths=12, minStayMonthsForEarlyExit=6, noticeDays=30` (S1).
5. **Case 5 (5 units, THB 20,000/mo, 2m deposit + 2m advance = 4m -> exceeds 3m cap THB 60,000 by THB 20,000)**: `landlordUnitsCount=5, monthlyRentThb=20000, depositMonths=2, advanceMonths=2, maxUpfrontThb=60000, excessUpfrontThb=20000` (S2).

## 5. Uncertainties & Open Questions
- **Runtime MISMATCH (MED)**: `calc.js` (L27-39, L106-152) matches OCPB B.E. 2568 3+ units threshold and 3-month combined deposit+advance cap (Cases 1, 2, 3, 5), but `leaseTermMonths` input and `minStayMonthsForEarlyExit = leaseTermMonths * 0.5` (Case 4) are absent from runtime logic and only appear as static checklist text.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Thailand OCPB B.E. 2568 (2025-2026) residential lease rules (3+ units threshold, 3-month combined deposit+advance cap, 50% early termination + 30-day notice) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B13 | `implementation-bug` | Runtime `calc.js` omits `leaseTermMonths` and 50% early-exit calculation (Case 4); kept as DRAFT (MED priority). | S1, S2 |
