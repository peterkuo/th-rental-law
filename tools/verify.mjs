import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v002');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="th"[^>]*\bdata-region="TH"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msUpfrontVal"/);
  assert.match(html, /id="msExcessVal"/);
  assert.match(html, /id="msEarlyExitVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual th + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const thKeys = Object.keys(messages.th).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, thKeys);
  assert.deepStrictEqual(zhKeys, thKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.th[field], `Missing th.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.th[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T2-MEDIUM statutory regression guards: leaseTermMonths 50% early-exit (Case 4), 3-unit threshold (Case 2/3), and 3-month cap (Case 5)', () => {
  const case4 = calc.computeThRentalLaw({ ...BASE_DEFAULTS, leaseTermMonths: '12' }, { evaluationDate: '2026-06-01' });
  assert.equal(case4.ok, true);
  assert.equal(case4.minStayMonthsX100, 600, '12-month lease 50% early-exit threshold must be 6.00 months (600)');
  assert.equal(case4.earlyExitNoticeDays, 30, 'Early-exit written notice must be 30 days');

  const case4Odd = calc.computeThRentalLaw({ ...BASE_DEFAULTS, leaseTermMonths: '9' }, { evaluationDate: '2026-06-01' });
  assert.equal(case4Odd.ok, true);
  assert.equal(case4Odd.minStayMonthsX100, 450, '9-month lease 50% early-exit threshold must be 4.50 months (450)');

  const case2 = calc.computeThRentalLaw({ ...BASE_DEFAULTS, landlordUnitsCount: '3', monthlyRentThb: '10000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(case2.ok, true);
  assert.equal(case2.isOcpbCovered, true);
  assert.equal(case2.maxUpfrontThb, 3000000);

  const case3 = calc.computeThRentalLaw({ ...BASE_DEFAULTS, landlordUnitsCount: '2' }, { evaluationDate: '2026-06-01' });
  assert.equal(case3.ok, true);
  assert.equal(case3.isOcpbCovered, false);
  assert.equal(case3.excessUpfrontThb, 0);

  const case5 = calc.computeThRentalLaw(
    { ...BASE_DEFAULTS, landlordUnitsCount: '5', monthlyRentThb: '20000.00', depositMonths: '2.00', advanceMonths: '2.00' },
    { evaluationDate: '2026-06-01' }
  );
  assert.equal(case5.ok, true);
  assert.equal(case5.maxUpfrontThb, 6000000);
  assert.equal(case5.requestedUpfrontThb, 8000000);
  assert.equal(case5.excessUpfrontThb, 2000000);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeThRentalLaw AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeThRentalLaw(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal THB, and out-of-range fields', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, landlordUnitsCount: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, landlordUnitsCount: '3.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentThb: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentThb: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentThb: '1000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentThb: '15,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentThb: '15000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, depositMonths: '-0.50' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, depositMonths: '12.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, advanceMonths: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, leaseTermMonths: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, leaseTermMonths: '121' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyKwh: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, landlordElecRateThb: '50.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, officialElecRateThb: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-09-03'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeThRentalLaw(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('th-rental-law', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/th-rental-law/');
  assert.equal(shell.getCleanShareUrl('th-rental-law', { protocol: 'https:', origin: 'https://example.test', pathname: '/th-rental-law/' }), 'https://example.test/th-rental-law/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, leaseTermMonths: '0' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeThRentalLaw(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
