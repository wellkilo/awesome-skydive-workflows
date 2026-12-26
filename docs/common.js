'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const {items, categories, steering, steering_groups: steeringGroups = []} = catalog;
const repo = 'https://github.com/wellkilo/awesome-skydive-workflows';
const site = 'https://wellkilo.github.io/awesome-skydive-workflows/';
let lang = Number(new URLSearchParams(location.search).get('lang') === 'zh');
const t = (en, zh) => lang ? zh : en;
const practiceUrl = id => 'try.html?task=' + encodeURIComponent(id) + (lang ? '&lang=zh' : '');

const LEVEL_META = {
  1: {label: ['Core', '基础'], cls: 'lvl-core'},
  2: {label: ['Edge case', '边界陷阱'], cls: 'lvl-edge'},
  3: {label: ['High-stakes', '高风险风控'], cls: 'lvl-risk'},
};

const CAT_COLORS = [
  ['#0f7651', '#dff7ee', '#34d399', '#0d2e23'],
  ['#2d54c8', '#e6edff', '#7ea4ff', '#16254b'],
  ['#7240b8', '#f1e8ff', '#b993ff', '#271945'],
  ['#9b5506', '#fff0ce', '#fbbf24', '#38250b'],
  ['#b03259', '#ffe7ef', '#fb719c', '#3c1626'],
  ['#0e6c7e', '#dcf4fa', '#38bdf8', '#0e2d38'],
  ['#b83a1d', '#ffece6', '#fb923c', '#3b1910'],
];

const CAT_PATHS = [
  'M3 4h18v16H3z M3 10h18M3 15h18M10 10v10',
  'M5 2h10l4 4v16H5zM9 10h6M9 14h6M9 18h3',
  'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  'M4 16L16 4l4 4L8 20H4zM13 7l4 4',
  'M2 5h8l2 3h10v12H2zM2 11h20',
  'M12 3l8 3v6c0 4.8-3.4 8.2-8 9-4.6-.8-8-4.2-8-9V6l8-3zM9.5 12.2l1.8 1.8 3.6-3.8',
];

function add(parent, tag, text, cls) {
  const el = document.createElement(tag);
  if (text !== undefined && text !== null && text !== '') el.textContent = text;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
}

// Theme persistence (light / dark)
function getTheme() {
  const qp = new URLSearchParams(location.search).get('theme');
  if (qp === 'dark' || qp === 'light') return qp;
  try {
    const saved = localStorage.getItem('skydive_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#0a0b0e' : '#1d4ed8';
  const btn = $('#theme-toggle');
  if (btn) {
    const isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? t('Switch to light theme', '切换浅色主题') : t('Switch to dark theme', '切换深色主题'));
    btn.title = btn.getAttribute('aria-label');
    btn.innerHTML = isDark
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
}

function initTheme() {
  applyTheme(getTheme());
  const btn = $('#theme-toggle');
  if (btn) {
    btn.onclick = () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('skydive_theme', next); } catch {}
      applyTheme(next);
    };
  }
}

// Local progress & Flight Pack storage
function loadProgress() {
  try { return JSON.parse(localStorage.getItem('skydive_progress') || '{}') || {}; } catch { return {}; }
}

function saveProgress(id, record) {
  const all = loadProgress();
  const prev = all[id];
  const passed = Boolean(record.passed || (prev && prev.passed));
  const best = Math.max(record.score || 0, prev ? prev.best || 0 : 0);
  const bestTimeMs = record.passed
    ? (prev && prev.passed && prev.bestTimeMs ? Math.min(prev.bestTimeMs, record.timeMs) : record.timeMs)
    : (prev ? prev.bestTimeMs : null);
  all[id] = {
    best,
    total: record.total,
    passed,
    lastScore: record.score,
    bestTimeMs,
    agent: record.agent || (prev && prev.agent) || 'Human',
    updatedAt: Date.now(),
  };
  try { localStorage.setItem('skydive_progress', JSON.stringify(all)); } catch {}
  return all;
}

function loadPack() {
  try {
    const arr = JSON.parse(localStorage.getItem('skydive_pack') || '[]');
    const valid = new Set(items.map(i => i.id));
    return Array.isArray(arr) ? arr.filter(id => valid.has(id)) : [];
  } catch {
    return [];
  }
}

function savePack(list) {
  try { localStorage.setItem('skydive_pack', JSON.stringify(list)); } catch {}
}

function togglePackItem(id) {
  const list = loadPack();
  const idx = list.indexOf(id);
  let added = false;
  if (idx === -1) {
    list.push(id);
    added = true;
  } else {
    list.splice(idx, 1);
  }
  savePack(list);
  return {list, added};
}

// Lightweight toast notification
let toastTimer = null;
function showToast(message) {
  let el = $('#toast');
  if (!el) {
    el = add(document.body, 'div', '', 'toast');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// RFC-friendly CSV parser for rich sample previews
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter(r => r.some(c => c !== ''));
}

// Prompt composer supporting Execute vs Tutor/Overlay mode and strict pause-to-confirm
function composeBriefing(item, opts = {}) {
  const mode = opts.mode || 'execute';
  const strict = Boolean(opts.strict);
  const includeSample = opts.includeSample !== false;
  const allSteps = Boolean(opts.allSteps);
  let lead = mode === 'tutor'
    ? t(
        'Overlay / Tutor mode: do not click or edit files for me. Point out each control on screen and guide me step by step using the fictional sample below.',
        '只读标注引导模式：不要替我点击或修改文件。请用屏幕标注或口头说明每一步，引导我使用下面的虚构样本完成操作。'
      )
    : t(
        'Use the fictional sample below in a new local copy. Keep original files unchanged and do not upload, send or publish anything.',
        '请用下面的虚构样本在本地新建副本操作。保持原件不变，不要上传、发送或发布任何内容。'
      );
  if (strict) {
    lead += t(' Pause and ask for confirmation before every edit.', ' 每执行一步修改前先暂停并等我确认。');
  }
  const blocks = [lead];
  if (allSteps) {
    const stepLabels = [['1. Start', '1. 开始任务'], ['2. Mid-run steer', '2. 临时调整'], ['3. Verify', '3. 核对结果']];
    item.prompts.forEach((p, i) => blocks.push(stepLabels[i][lang] + ':\n' + p[lang]));
  } else {
    blocks.push(item.prompts[0][lang]);
  }
  if (includeSample) {
    blocks.push(item.file + '\n' + item.sample);
  }
  return blocks.join('\n\n');
}

// Voice read-aloud helper (Web Speech API)
let activeSpeakBtn = null;
const ICON_SPEAK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const ICON_STOP = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (activeSpeakBtn) {
    activeSpeakBtn.innerHTML = ICON_SPEAK + '<span>' + (activeSpeakBtn.dataset.idleLabel || t('Speak', '朗读')) + '</span>';
    activeSpeakBtn.classList.remove('speaking');
    activeSpeakBtn = null;
  }
}

function attachSpeaker(btn, text) {
  const idle = t('Speak', '朗读');
  btn.dataset.idleLabel = idle;
  btn.classList.add('speak-btn');
  btn.innerHTML = ICON_SPEAK + '<span>' + idle + '</span>';
  if (!('speechSynthesis' in window)) {
    btn.hidden = true;
    return;
  }
  btn.onclick = e => {
    if (e) e.stopPropagation();
    const wasThis = activeSpeakBtn === btn;
    stopSpeaking();
    if (wasThis) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang ? 'zh-CN' : 'en-US';
    utter.rate = 1.02;
    activeSpeakBtn = btn;
    btn.innerHTML = ICON_STOP + '<span>' + t('Stop', '停止') + '</span>';
    btn.classList.add('speaking');
    utter.onend = utter.onerror = () => {
      if (activeSpeakBtn === btn) stopSpeaking();
    };
    window.speechSynthesis.speak(utter);
  };
}

function formatDuration(ms) {
  const s = Math.max(0, ms) / 1000;
  const mins = Math.floor(s / 60);
  const rem = (s % 60).toFixed(1).padStart(4, '0');
  return mins ? `${mins}:${rem}` : `${rem}s`;
}

function localizeHeader() {
  document.documentElement.lang = t('en', 'zh-CN');
  if ($('#lang')) $('#lang').textContent = t('简体中文', 'English');
  if ($('.github')) $('.github').textContent = t('☆ Star on GitHub', '☆ Star 收藏');
  applyTheme(document.documentElement.dataset.theme || getTheme());
}

initTheme();
localizeHeader();

function copier(btn, value, label, toastMsg) {
  btn.textContent = label;
  btn.onclick = async e => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const payload = typeof value === 'function' ? value() : value;
    try {
      await navigator.clipboard.writeText(payload);
      btn.textContent = t('Copied ✓', '已复制 ✓');
      if (toastMsg) showToast(toastMsg);
      const handler = btn.onclick;
      setTimeout(() => { if (btn.onclick === handler) btn.textContent = label; }, 1600);
    } catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = payload;
      field.setAttribute('aria-label', t('Copy the selected text', '复制选中的文字'));
      btn.after(field);
      field.focus();
      field.select();
      field.onblur = () => field.remove();
    }
  };
}
