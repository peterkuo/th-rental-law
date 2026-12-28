'use strict';

const el = id => document.getElementById(id);
const langKey = 'th-rental-law.language';
const stateKey = 'th-rental-law.state';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');
let toastTimer = 0;
let undoHandler = null;

const calc = globalThis.THRentalCalc;

const DEFAULT_STATE = {
  landlordUnits: '5+',
  ocpbRegime: '2568',
  monthlyRent: 12000,
  depositMonths: 2,
  advanceMonths: 1,
  kwh: 250,
  landlordRate: 7,
  tariffType: '1.2',
  ftCycle: '2026-p1',
  checked: {}
};

function sanitizeState(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const checked = {};
  if (s.checked && typeof s.checked === 'object') {
    for (const id of calc.CHECKLIST_ITEMS) {
      if (s.checked[id] === true) checked[id] = true;
    }
  }
  return {
    landlordUnits: ['1-2', '3-4', '5+'].includes(s.landlordUnits) ? s.landlordUnits : DEFAULT_STATE.landlordUnits,
    ocpbRegime: calc.OCPB_REGIMES[s.ocpbRegime] ? s.ocpbRegime : DEFAULT_STATE.ocpbRegime,
    monthlyRent: Number.isFinite(Number(s.monthlyRent)) ? Math.min(500000, Math.max(1000, Number(s.monthlyRent))) : DEFAULT_STATE.monthlyRent,
    depositMonths: Number.isFinite(Number(s.depositMonths)) ? Math.min(12, Math.max(0, Number(s.depositMonths))) : DEFAULT_STATE.depositMonths,
    advanceMonths: Number.isFinite(Number(s.advanceMonths)) ? Math.min(12, Math.max(0, Number(s.advanceMonths))) : DEFAULT_STATE.advanceMonths,
    kwh: Number.isFinite(Number(s.kwh)) ? Math.min(5000, Math.max(0, Number(s.kwh))) : DEFAULT_STATE.kwh,
    landlordRate: Number.isFinite(Number(s.landlordRate)) ? Math.min(30, Math.max(1, Number(s.landlordRate))) : DEFAULT_STATE.landlordRate,
    tariffType: calc.TARIFF_TYPES[s.tariffType] ? s.tariffType : DEFAULT_STATE.tariffType,
    ftCycle: calc.ERC_FT_CYCLES[s.ftCycle] ? s.ftCycle : DEFAULT_STATE.ftCycle,
    checked
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return sanitizeState(DEFAULT_STATE);
    return sanitizeState(JSON.parse(raw));
  } catch {
    return sanitizeState(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify(state));
  } catch {}
}

let state = loadState();
let lastSummary = '';

function showToast(message, durationMs = 1800, onUndo = null) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  undoHandler = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) undoBtn.hidden = !undoHandler;
  toast.classList.toggle('has-action', Boolean(undoHandler));
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    undoHandler = null;
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!undoHandler) return;
    const fn = undoHandler;
    undoHandler = null;
    clearTimeout(toastTimer);
    toast.classList.remove('show', 'has-action');
    undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
    fn();
  };
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function fmt(n, digits = 0) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function fill(tpl, vars) {
  return String(tpl).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ''));
}

function buildChecklistDOM() {
  const host = el('checklist');
  if (!host) return;
  const labels = {
    notice30: 'chkNotice30',
    walkthroughMedia: 'chkWalkthroughMedia',
    meterPhoto: 'chkMeterPhoto',
    handoverReceipt: 'chkHandoverReceipt',
    itemizedDeduction: 'chkItemizedDeduction',
    refundDeadline: 'chkRefundDeadline'
  };
  host.replaceChildren();
  for (const id of calc.CHECKLIST_ITEMS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chk-btn';
    btn.dataset.checkId = id;
    btn.setAttribute('aria-pressed', state.checked[id] ? 'true' : 'false');

    const box = document.createElement('span');
    box.className = 'chk-box';
    box.setAttribute('aria-hidden', 'true');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '3.2 8.4 6.6 11.6 12.8 4.4');
    svg.append(poly);
    box.append(svg);

    const text = document.createElement('span');
    text.dataset.text = labels[id];
    btn.append(box, text);

    btn.onclick = () => {
      state.checked[id] = !state.checked[id];
      saveState();
      render();
    };
    host.append(btn);
  }
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const dep = calc.evaluateDeposit(state);
  const elec = calc.evaluateElectricity(state);
  const regime = calc.OCPB_REGIMES[state.ocpbRegime];

  // Pressed buttons
  for (const btn of document.querySelectorAll('[data-units]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.units === state.landlordUnits));
  }
  for (const btn of document.querySelectorAll('[data-ocpb-regime]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.ocpbRegime === state.ocpbRegime));
  }
  for (const btn of document.querySelectorAll('[data-tariff]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.tariff === state.tariffType));
  }
  for (const btn of document.querySelectorAll('[data-ft]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.ft === state.ftCycle));
  }

  // Sync numeric controls without fighting focused typing
  if (document.activeElement !== el('rent')) el('rent').value = String(state.monthlyRent);
  if (document.activeElement !== el('depositMo')) el('depositMo').value = String(state.depositMonths);
  if (document.activeElement !== el('advanceMo')) el('advanceMo').value = String(state.advanceMonths);
  if (document.activeElement !== el('kwh')) el('kwh').value = String(state.kwh);
  const slider = el('kwhRange');
  const bounds = sliderBounds(state.kwh);
  slider.min = String(bounds.min);
  slider.max = String(Math.max(Number(slider.max), bounds.max));
  slider.value = String(state.kwh);
  if (document.activeElement !== el('landlordRate')) el('landlordRate').value = String(state.landlordRate);

  // Hero status
  const capOver = dep.status === 'over_cap';
  const hasIllegalMarkup = elec.status === 'illegal_markup';
  const hasWarnMarkup = elec.status === 'markup_warning';

  let overallStatus = 'ok';
  let statusLabel = t.statusCompliant;
  if (!dep.covered && !hasWarnMarkup) {
    overallStatus = 'warn';
    statusLabel = t.statusExempt;
  } else if (capOver && hasIllegalMarkup) {
    overallStatus = 'danger';
    statusLabel = t.statusIssue;
  } else if (capOver) {
    overallStatus = 'danger';
    statusLabel = t.statusOverCap;
  } else if (hasIllegalMarkup || hasWarnMarkup) {
    overallStatus = hasIllegalMarkup ? 'danger' : 'warn';
    statusLabel = t.statusMarkup;
  }

  const pill = el('statusPill');
  pill.dataset.status = overallStatus;
  pill.textContent = statusLabel;

  el('heroCapValue').textContent = `${fmt(dep.totalMonths, dep.totalMonths % 1 ? 2 : 0)} ${currentLang() === 'th' ? 'เดือน' : 'mo'} · ฿${fmt(dep.totalUpfrontThb)}`;
  if (!dep.covered) {
    el('heroCapSub').textContent = fill(t.heroCapExempt, { minUnits: regime.minUnits });
  } else if (capOver) {
    el('heroCapSub').textContent = fill(t.heroCapOver, {
      excess: fmt(dep.excessMonths, dep.excessMonths % 1 ? 2 : 0),
      excessThb: fmt(dep.excessThb)
    });
  } else {
    el('heroCapSub').textContent = fill(t.heroCapOk, { max: dep.maxAllowedMonths });
  }

  if (elec.overchargeThb > 0) {
    el('heroElecValue').textContent = fill(t.heroElecOver, {
      diff: fmt(elec.overchargeThb),
      annual: fmt(elec.annualOverchargeThb)
    });
  } else {
    el('heroElecValue').textContent = t.heroElecNone;
  }
  el('heroElecSub').textContent = fill(t.heroElecSub, {
    rate: fmt(elec.official.effectiveRate, 2),
    billed: fmt(state.landlordRate, 2)
  });

  el('refundBanner').hidden = !dep.covered;
  const thai = currentLang() === 'th';
  const notice = thai ? 'ตรวจเงื่อนไขการบอกเลิกในสัญญา' : 'Check the notice period in your lease';
  const refund = thai ? 'ตรวจวันคืนเงินประกันตามสัญญา' : 'Check your agreed deposit return date';
  document.querySelector('[data-text="chkNotice30"]').textContent = dep.covered ? t.chkNotice30 : notice;
  document.querySelector('[data-text="chkRefundDeadline"]').textContent = dep.covered ? t.chkRefundDeadline : refund;
  el('refundBanner').textContent = fill(t.refundNote, {
    clean: dep.refundDaysClean,
    damage: dep.refundDaysDamage
  });

  // Deposit section pill
  const depPill = el('depositPill');
  if (!dep.covered) {
    depPill.dataset.status = 'warn';
    depPill.textContent = fill(t.depositRulePillExempt, { total: fmt(dep.totalMonths, dep.totalMonths % 1 ? 2 : 0) });
  } else if (capOver) {
    depPill.dataset.status = 'danger';
    depPill.textContent = fill(t.depositRulePillOver, {
      total: fmt(dep.totalMonths, dep.totalMonths % 1 ? 2 : 0),
      max: dep.maxAllowedMonths,
      excess: fmt(dep.excessMonths, dep.excessMonths % 1 ? 2 : 0)
    });
  } else {
    depPill.dataset.status = 'ok';
    depPill.textContent = fill(t.depositRulePillOk, {
      total: fmt(dep.totalMonths, dep.totalMonths % 1 ? 2 : 0),
      max: dep.maxAllowedMonths
    });
  }

  // Electricity bars & breakdown
  const maxBill = Math.max(1, elec.official.total, elec.landlordTotal);
  el('barOfficialAmt').textContent = `฿${fmt(elec.official.total, 2)}`;
  el('barLandlordAmt').textContent = `฿${fmt(elec.landlordTotal, 2)}`;
  el('barOfficialFill').style.width = `${Math.round((elec.official.total / maxBill) * 100)}%`;
  const llFill = el('barLandlordFill');
  llFill.style.width = `${Math.round((elec.landlordTotal / maxBill) * 100)}%`;
  llFill.classList.toggle('fair', elec.overchargeThb <= 0);

  el('bdOfficial').textContent = `฿${fmt(elec.official.total, 2)}`;
  el('bdLandlord').textContent = `฿${fmt(elec.landlordTotal, 2)}`;
  el('bdEffective').textContent = `฿${fmt(elec.official.effectiveRate, 2)}`;
  const mkNode = el('bdMarkup');
  mkNode.textContent = elec.markupThb > 0 ? `+฿${fmt(elec.markupThb, 2)}` : `฿${fmt(elec.markupThb, 2)}`;
  mkNode.classList.toggle('danger-text', elec.overchargeThb > 0);

  const verdict = el('elecVerdict');
  if (elec.status === 'no_usage') {
    verdict.dataset.status = 'ok';
    verdict.textContent = t.elecVerdictZero;
  } else if (elec.status === 'illegal_markup') {
    verdict.dataset.status = 'danger';
    verdict.textContent = fill(t.elecVerdictIllegal, { pct: fmt(elec.markupPct, 1) });
  } else if (elec.status === 'markup_warning') {
    verdict.dataset.status = 'warn';
    verdict.textContent = fill(t.elecVerdictWarn, { pct: fmt(elec.markupPct, 1) });
  } else {
    verdict.dataset.status = 'ok';
    verdict.textContent = t.elecVerdictFair;
  }

  // Checklist progress
  let done = 0;
  for (const btn of document.querySelectorAll('.chk-btn')) {
    const isChecked = Boolean(state.checked[btn.dataset.checkId]);
    if (isChecked) done++;
    btn.setAttribute('aria-pressed', String(isChecked));
  }
  el('chkProgress').textContent = `${done} / ${calc.CHECKLIST_ITEMS.length}`;

  lastSummary = [
    `${t.appTitle} (${t.regionBadge})`,
    `${t.heroCapLabel}: ${fmt(dep.totalMonths, dep.totalMonths % 1 ? 2 : 0)} ${currentLang() === 'th' ? 'เดือน' : 'mo'} (฿${fmt(dep.totalUpfrontThb)}) — ${depPill.textContent}`,
    `${t.heroElecLabel}: ${fmt(state.kwh)} kWh · ${t.bdOfficial} ฿${fmt(elec.official.total, 2)} (฿${fmt(elec.official.effectiveRate, 2)}/u) vs ${t.bdLandlord} ฿${fmt(elec.landlordTotal, 2)} (฿${fmt(state.landlordRate, 2)}/u) → ${elec.overchargeThb > 0 ? `+฿${fmt(elec.overchargeThb, 2)}/mo (+฿${fmt(elec.annualOverchargeThb)}/yr)` : '฿0'}`,
    `${t.sectionChecklist}: ${done}/${calc.CHECKLIST_ITEMS.length}`
  ].join('\n');
}

function updateLawNotice() {
  const banner = el('lawWarning');
  banner.hidden = !needsLawReview();
  banner.textContent = currentLang() === 'en'
    ? 'Review due. Check the latest official guidance before using these estimates.'
    : 'ถึงเวลาทบทวนข้อมูล โปรดตรวจสอบประกาศล่าสุดของทางการก่อนใช้ผลคำนวณ';
  for (const node of document.querySelectorAll('.law-source')) {
    node.textContent = LAW_META.taxYear + ' · ' + LAW_META.authority;
    node.title = LAW_META.officialUrl;
  }
}
document.addEventListener('visibilitychange', updateLawNotice);
window.addEventListener('pageshow', updateLawNotice);

function translate() {
  updateLawNotice();
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (key in t) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'th-rental-law', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langKey, choice);
    else localStorage.removeItem(langKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

// Event bindings
for (const btn of document.querySelectorAll('[data-units]')) {
  btn.onclick = () => {
    state.landlordUnits = btn.dataset.units;
    saveState();
    render();
  };
}
for (const btn of document.querySelectorAll('[data-ocpb-regime]')) {
  btn.onclick = () => {
    state.ocpbRegime = btn.dataset.ocpbRegime;
    saveState();
    render();
  };
}
for (const btn of document.querySelectorAll('[data-tariff]')) {
  btn.onclick = () => {
    state.tariffType = btn.dataset.tariff;
    saveState();
    render();
  };
}
for (const btn of document.querySelectorAll('[data-ft]')) {
  btn.onclick = () => {
    state.ftCycle = btn.dataset.ft;
    saveState();
    render();
  };
}

function wireStepper(inputId, downId, upId, key, delta, min, max) {
  const input = el(inputId);
  const apply = val => {
    const num = Number(val);
    if (!Number.isFinite(num)) return;
    state[key] = Math.round(Math.min(max, Math.max(min, num)) * 100) / 100;
    saveState();
    render();
  };
  el(downId).onclick = () => apply(state[key] - delta);
  el(upId).onclick = () => apply(state[key] + delta);
  input.oninput = () => apply(input.value);
  input.onchange = () => {
    apply(input.value || state[key]);
    input.value = String(state[key]);
  };
}

wireStepper('rent', 'rentDown', 'rentUp', 'monthlyRent', 1000, 1000, 500000);
wireStepper('depositMo', 'depDown', 'depUp', 'depositMonths', 0.5, 0, 12);
wireStepper('advanceMo', 'advDown', 'advUp', 'advanceMonths', 0.5, 0, 12);
wireStepper('kwh', 'kwhDown', 'kwhUp', 'kwh', 50, 0, 5000);
wireStepper('landlordRate', 'rateDown', 'rateUp', 'landlordRate', 0.5, 1, 30);

el('kwhRange').oninput = e => {
  state.kwh = Number(e.target.value);
  saveState();
  render();
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(lastSummary);
      showToast(t.summaryCopied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = lastSummary;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.summaryCopied : t.shareFailed);
  } catch {
    showToast(t.shareFailed);
  }
};

el('resetBtn').onclick = () => {
  const prev = sanitizeState(state);
  state = sanitizeState(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, 4000, () => {
    state = prev;
    saveState();
    render();
  });
};

buildChecklistDOM();
translate();
