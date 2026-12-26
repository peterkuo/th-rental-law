# TH Rental Law & Utility

An offline-first Thailand (`TH`) residential rental compliance and electricity markup checker for iPhone, iPad, Android, and desktop browsers.

## Features

- **OCPB Deposit & Advance Rent Check**: Verifies upfront deposit + advance rent caps under Thailand's OCPB Notification **B.E. 2568** (effective Sep 4, 2025: ≥3 residential units, max 3 months combined) and **B.E. 2562** (2019–2025 baseline: ≥5 units, 1-month deposit + 1-month advance), plus 7/14-day deposit refund deadlines.
- **MEA / PEA Electricity Markup Detector**: Computes official progressive residential tariffs (Type 1.2 & Type 1.1), monthly service fee, ERC **Ft** fuel adjustment (2025–2026 cycles), and 7% VAT, then compares them against the landlord's per-unit charge to expose monthly and annual overcharges.
- **Move-Out & Deposit Protection Checklist**: Local-only 6-step move-out verification checklist with one-tap summary copy.

> **Disclaimer**: Applicable to Thailand (`TH`) only. For local estimation and reference only; not formal legal, tax, or financial advice. For disputes, contact Thailand's OCPB Hotline **1166**.

## Languages & Privacy

- UI supports **Thai (`th`)** and **English (`en`)**, automatically falling back to English when the browser's primary language is neither Thai nor English.
- Runs 100% locally in your browser. Inputs and checklist state stay in `localStorage` on your device.
- On the official site (`https://peterkuo.github.io/th-rental-law/`), [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under `/th-rental-law/` without URL parameters, user inputs, or cookies.

## Updates and offline use

Browser tabs check for updates when opened online. Installed home-screen apps keep an isolated copy and update only via **? → Check for updates and install**. Use **Ctrl+S**, **⌘S**, or **? → Download offline HTML** to save a fixed standalone single-file copy (`offline.html`).

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

Written under the pen name TaiOne.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md) · [All Web Apps](https://peterkuo.github.io/webApps/)
