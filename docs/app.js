'use strict';
const dialog = $('dialog');
const params = new URLSearchParams(location.search);
const categoryKeys = categories.map(([name]) => name.toLowerCase());
let group = categoryKeys.indexOf(params.get('category'));
let labsOnly = params.get('labs') === '1';
let packOnly = params.get('pack') === '1';
let appFilter = params.get('app') || '';
let promptMode = 'execute';
let promptStrict = false;
let currentVisibleIds = items.map(i => i.id);
$('#q').value = params.get('q') || '';

const totalPrompts = items.length * 3 + steering.length;
const labItems = items.filter(i => i.practice);
const SPOTLIGHT_IDS = ['issue-triage', 'injection-guard', 'reconcile-orders', 'archive-check'];
const STARTER_PACK_IDS = ['issue-triage', 'reconcile-orders', 'injection-guard', 'release-notes', 'archive-check'];

const APP_BUCKETS = [
  {id: '', label: ['All apps', '全部应用'], match: () => true},
  {id: 'sheets', label: ['Excel / Numbers', 'Excel / Numbers'], match: a => /excel|numbers/i.test(a)},
  {id: 'code', label: ['VS Code / TextEdit', 'VS Code / 编辑器'], match: a => /code|textedit|text editor/i.test(a)},
  {id: 'docs', label: ['Word / Pages', 'Word / Pages'], match: a => /word|pages/i.test(a)},
  {id: 'slides', label: ['PowerPoint / Keynote / Figma', '幻灯片 / Figma'], match: a => /powerpoint|keynote|figma/i.test(a)},
  {id: 'agent', label: ['Desktop Agent / Calendar', '桌面智能体 / 日历'], match: a => /agent|overlay|calendar/i.test(a)},
];

function syncFilters() {
  const url = new URL(location.href);
  const q = $('#q').value.trim();
  q ? url.searchParams.set('q', q) : url.searchParams.delete('q');
  group !== -1 ? url.searchParams.set('category', categoryKeys[group]) : url.searchParams.delete('category');
  labsOnly ? url.searchParams.set('labs', '1') : url.searchParams.delete('labs');
  packOnly ? url.searchParams.set('pack', '1') : url.searchParams.delete('pack');
  appFilter ? url.searchParams.set('app', appFilter) : url.searchParams.delete('app');
  history.replaceState(null, '', url);
}

function topic(parent, n) {
  const row = add(parent, 'div', '', 'top');
  const [tone, tint, dtone, dtint] = CAT_COLORS[n % CAT_COLORS.length];
  row.style.setProperty('--tone', tone);
  row.style.setProperty('--tint', tint);
  row.style.setProperty('--dtone', dtone);
  row.style.setProperty('--dtint', dtint);
  const icon = add(row, 'b');
  icon.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="' + CAT_PATHS[n % CAT_PATHS.length] + '"/></svg>';
  add(row, 'span', categories[n][lang], 'tag');
  return row;
}

function updateNavCounters() {
  const progress = loadProgress();
  const passedCount = labItems.filter(i => progress[i.id] && progress[i.id].passed).length;
  const pack = loadPack();

  const labPill = $('#nav-lab-pill');
  labPill.textContent = passedCount ? `${passedCount}/${labItems.length} ✓` : String(labItems.length);
  labPill.classList.toggle('done', passedCount > 0);

  $('#nav-pack-pill').textContent = String(pack.length);

  const heroPill = $('#hero-progress');
  heroPill.replaceChildren();
  if (passedCount > 0) {
    add(heroPill, 'strong', `${passedCount} / ${labItems.length}`);
    heroPill.append(document.createTextNode(t(' browser labs passed ✓', ' 项浏览器挑战已通关 ✓')));
  } else {
    add(heroPill, 'strong', t('3-Step Protocol', '三步实时操控'));
    heroPill.append(document.createTextNode(t(' · Start → Steer → Verify', ' · 启动 → 纠偏 → 核验')));
  }

  const packInline = $('#open-pack-inline');
  packInline.textContent = pack.length
    ? t(`Export Flight Pack (${pack.length}) →`, `导出我的任务包 (${pack.length}) →`)
    : t('Open Flight Pack →', '打开任务包 →');
}

function setupStaticCopy() {
  $('.brand').href = lang ? '?lang=zh' : './';
  $('#nav-lab').href = practiceUrl('issue-triage');
  $('#nav-lab').firstChild.textContent = t('Browser Lab ', '在线沙盒 ');
  $('#nav-steer').textContent = t('Steering Deck', '纠偏指令库');
  $('#nav-pack').firstChild.textContent = t('Flight Pack ', '任务包 ');

  $('#sub').textContent = t(
    `${items.length} workflows · ${labItems.length} browser labs · ${totalPrompts} prompts · EN / 中文`,
    `${items.length} 个工作流 · ${labItems.length} 项在线评测 · ${totalPrompts} 组提示词 · 中英双语`
  );
  $('#intro').textContent = t(
    'Interactive browser benchmarks and 3-step live-steering playbooks for OpenAI Skydive, Freefall, OpenSky, DeskDive & voice/screen desktop agents.',
    '面向 OpenAI Skydive、Freefall、OpenSky、DeskDive 等语音/屏幕桌面智能体的交互评测沙盒与三步实时操控指南。'
  );
  $('#practice').href = practiceUrl('issue-triage');
  $('#practice').textContent = t('Launch Browser Lab →', '进入在线评测沙盒 →');
  $('#tips').textContent = t(`Steering Deck (${steering.length})`, `纠偏指令库 (${steering.length})`);
  $('#start').textContent = t('Build Flight Pack', '定制任务包');

  $('#proto-label').textContent = t('Why 3-Step Live-Steering Works', '为什么采用三步实时操控结构');
  const protoData = [
    ['01', t('Start on a copy', '在副本启动'), t('Isolate fictional data; never send or publish.', '隔离虚构样本，绝不外发或改原件。')],
    ['02', t('Steer mid-run', '中途实时纠偏'), t('Change the brief live—Skydive’s signature move.', '执行中途调整规则，考验真实转向能力。')],
    ['03', t('Verify edge case', '逐行核验陷阱'), t('Check the exact trap: 0-byte, v10 vs v9, injection.', '盯紧零字节、版本号、注入等高频失误点。')],
  ];
  const protoEl = $('#proto-steps');
  protoEl.replaceChildren();
  for (const [num, title, desc] of protoData) {
    const box = add(protoEl, 'div', '', 'p-step');
    add(box, 'b', num);
    add(box, 'span', title);
    add(box, 'small', desc);
  }

  $('#compat-label').textContent = t('Works With Any Desktop Agent', '兼容主流语音/屏幕桌面智能体');
  $('#cli-hint').textContent = t('Zero-dependency Python CLI', '零依赖本地沙盒工具');
  copier(
    $('#copy-cli'),
    'python3 kit.py sandbox ./skydive-sandbox',
    t('Copy CLI', '复制命令'),
    t('Sandbox CLI command copied', '已复制沙盒生成命令')
  );

  $('#spot-heading').textContent = t('Featured Browser Benchmarks', '精选在线评测沙盒');
  $('#spot-sub').textContent = t(
    'Zero downloads. Test yourself or time Skydive / Freefall / OpenSky with instant per-row explanations.',
    '无需下载文件。可亲自挑战，或给 Skydive / Freefall / OpenSky 计时实测并获取逐行解析。'
  );
  $('#spot-all').href = practiceUrl('issue-triage');
  $('#spot-all').textContent = t(`Explore all ${labItems.length} labs →`, `查看全部 ${labItems.length} 项在线评测 →`);

  $('#heading').textContent = t('Workflow library', '工作流目录');
  $('#q').placeholder = t('Search tasks, traps, apps, or prompts', '搜索任务、边界陷阱、应用或提示词');
  $('#q').setAttribute('aria-label', $('#q').placeholder);

  const sel = $('#app-filter');
  sel.replaceChildren();
  sel.setAttribute('aria-label', t('Filter by app', '按应用筛选'));
  for (const b of APP_BUCKETS) {
    const opt = add(sel, 'option', b.label[lang]);
    opt.value = b.id;
    if (b.id === appFilter) opt.selected = true;
  }

  $('#state').textContent = t('Independently verified edge cases · CC0 Public Domain', '全部预期答案经脚本独立验算 · CC0 开源');
  $('#open-pack-inline').onclick = () => { location.hash = 'pack'; };

  $('#foot').textContent = t(
    'Independent open-source community project (CC0). Start Skydive or your desktop agent separately. All samples are fictional.',
    '独立开源社区项目（CC0 协议）。请单独启动 Skydive 或桌面智能体。全部样本均为虚构数据。'
  );
  $('#foot-lab').href = practiceUrl('issue-triage');
  $('#foot-lab').textContent = t('Browser Arena', '在线评测');
  $('#foot-steer').textContent = t('Steering Deck', '纠偏指令');
  $('#suggest').textContent = t('Suggest a workflow ↗', '建议新工作流 ↗');

  $('#guide-lang').textContent = $('#lang').textContent;
  $('#guide-lang').onclick = $('#lang').onclick = () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', lang ? 'en' : 'zh');
    location.href = url;
  };
  $('#close').textContent = t('Close ×', '关闭 ×');
  $('#close').onclick = () => dialog.close();
}

function renderSpotlight() {
  const wrap = $('#spotlight-grid');
  wrap.replaceChildren();
  const progress = loadProgress();
  for (const slug of SPOTLIGHT_IDS) {
    const r = items.find(i => i.id === slug);
    if (!r || !r.practice) continue;
    const card = add(wrap, 'a', '', 'spot-card');
    card.href = practiceUrl(r.id);
    const top = add(card, 'div', '', 'spot-top');
    topic(top, r.category);
    const prog = progress[r.id];
    if (prog && prog.passed) {
      add(top, 'span', `✓ ${prog.best}/${prog.total}`, 'badge badge-passed');
    } else {
      add(top, 'span', t('LAB', '沙盒'), 'badge badge-lab');
    }
    add(card, 'h3', r.practice.question[lang]);
    add(card, 'p', r.trap[lang]);
    const cta = add(card, 'div', '', 'spot-cta');
    add(cta, 'span', r.practice.name[lang]);
    add(cta, 'span', prog && prog.passed ? t('Replay →', '再次挑战 →') : t('Try now →', '立即试做 →'));
  }
}

function buildFilterBar() {
  const bar = $('#filters');
  bar.replaceChildren();
  const groups = [['All', '全部'], ...categories];
  groups.forEach((label, n) => {
    const b = add(bar, 'button', '');
    b.type = 'button';
    b.dataset.group = String(n - 1);
    const count = n === 0 ? items.length : items.filter(i => i.category === n - 1).length;
    add(b, 'span', label[lang]);
    add(b, 'span', String(count), 'chip-count');
    b.onclick = () => { group = n - 1; syncFilters(); render(); };
  });

  const labBtn = add(bar, 'button', '', 'filter-toggle');
  labBtn.type = 'button';
  labBtn.id = 'filter-labs';
  add(labBtn, 'span', t('Browser Labs', '仅看在线评测'));
  add(labBtn, 'span', String(labItems.length), 'chip-count');
  labBtn.onclick = () => { labsOnly = !labsOnly; syncFilters(); render(); };

  const packBtn = add(bar, 'button', '', 'filter-toggle filter-pack');
  packBtn.type = 'button';
  packBtn.id = 'filter-pack';
  add(packBtn, 'span', t('★ Flight Pack', '★ 我的任务包'));
  add(packBtn, 'span', String(loadPack().length), 'chip-count');
  packBtn.onclick = () => { packOnly = !packOnly; syncFilters(); render(); };
}

function render() {
  const grid = $('#grid');
  grid.replaceChildren();
  const pack = new Set(loadPack());
  const progress = loadProgress();

  $$('#filters button[data-group]').forEach(el => {
    el.setAttribute('aria-pressed', Number(el.dataset.group) === group);
  });
  const labBtn = $('#filter-labs');
  if (labBtn) labBtn.setAttribute('aria-pressed', labsOnly);
  const packBtn = $('#filter-pack');
  if (packBtn) {
    packBtn.setAttribute('aria-pressed', packOnly);
    packBtn.querySelector('.chip-count').textContent = String(pack.size);
  }
  updateNavCounters();

  const bucket = APP_BUCKETS.find(b => b.id === appFilter) || APP_BUCKETS[0];
  const words = $('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const rows = items.filter(r => {
    if (group !== -1 && r.category !== group) return false;
    if (labsOnly && !r.practice) return false;
    if (packOnly && !pack.has(r.id)) return false;
    if (!bucket.match(r.app)) return false;
    if (!words.length) return true;
    const text = [r.title, r.trap, r.id, r.file, r.app, categories[r.category], r.prompts, r.sample].flat(2).join(' ').toLowerCase();
    return words.every(w => text.includes(w));
  });
  currentVisibleIds = rows.map(r => r.id);

  $('#count').textContent = t(
    `Showing ${rows.length} of ${items.length} workflows`,
    `共 ${items.length} 个工作流，当前显示 ${rows.length} 项`
  );

  for (const r of rows) {
    const card = add(grid, 'a', '', 'card');
    card.href = '#' + r.id;

    const head = add(card, 'div', '', 'card-head');
    topic(head, r.category);
    const badges = add(head, 'div', '', 'card-badges');
    const prog = progress[r.id];
    if (r.practice) {
      if (prog && prog.passed) {
        add(badges, 'span', `✓ ${prog.best}/${prog.total}`, 'badge badge-passed');
      } else {
        add(badges, 'span', t('LAB', '沙盒'), 'badge badge-lab');
      }
    }
    const star = add(badges, 'button', pack.has(r.id) ? '★' : '☆', 'star-btn');
    star.type = 'button';
    star.setAttribute('aria-pressed', pack.has(r.id));
    star.title = pack.has(r.id) ? t('Remove from Flight Pack', '移出任务包') : t('Save to Flight Pack', '加入任务包');
    star.onclick = e => {
      e.preventDefault();
      e.stopPropagation();
      const {added} = togglePackItem(r.id);
      showToast(added ? t('Added to Flight Pack ★', '已加入我的任务包 ★') : t('Removed from Flight Pack', '已移出任务包'));
      render();
    };

    add(card, 'h3', r.title[lang]);
    const trap = add(card, 'div', '', 'card-trap');
    add(trap, 'b', t('Trap:', '考点:'));
    trap.append(document.createTextNode(r.trap[lang]));
    add(card, 'p', r.prompts[0][lang], 'card-prompt');

    const bottom = add(card, 'div', '', 'bottom');
    const bl = add(bottom, 'div', '', 'bottom-left');
    add(bl, 'span', r.app, 'app-name');
    add(bl, 'span', r.file.slice(-3).toUpperCase(), 'fmt-pill');

    const acts = add(bottom, 'div', '', 'card-actions');
    const copyBtn = add(acts, 'button', '', 'card-copy');
    copyBtn.type = 'button';
    copier(
      copyBtn,
      () => composeBriefing(r, {mode: 'execute', strict: false, includeSample: true}),
      t('Copy', '复制'),
      t(`Copied "${r.title[lang]}" prompt + sample`, `已复制「${r.title[lang]}」首条指令和样本`)
    );
  }

  if (!rows.length) {
    const empty = add(grid, 'div', '', 'empty-state');
    add(empty, 'p', packOnly && !pack.size
      ? t('Your Flight Pack is empty. Star any workflow card or load the starter pack.', '你的任务包还是空的。点击卡片右上角 ☆ 收藏，或载入精选入门包。')
      : t('No workflows match the current filters.', '没有匹配当前筛选条件的工作流。'));
    const btn = add(empty, 'button', packOnly && !pack.size ? t('Load 5-task Starter Pack', '载入 5 项精选入门包') : t('Clear all filters', '清空全部筛选'), 'primary');
    btn.type = 'button';
    btn.onclick = () => {
      if (packOnly && !pack.size) {
        savePack(STARTER_PACK_IDS);
        showToast(t('Loaded 5-task Starter Pack ★', '已载入 5 项精选入门包 ★'));
      } else {
        group = -1;
        labsOnly = false;
        packOnly = false;
        appFilter = '';
        $('#q').value = '';
        $('#app-filter').value = '';
        syncFilters();
      }
      render();
    };
  }
}

function renderSamplePreview(parent, r) {
  const box = add(parent, 'div', '', 'sample-box');
  const head = add(box, 'div', '', 'sample-head');
  add(head, 'code', r.file);
  const isCsv = r.file.endsWith('.csv');
  const toggleBtn = isCsv ? add(head, 'button', t('Raw CSV', '查看原始 CSV'), 'mini-btn') : null;
  if (toggleBtn) toggleBtn.type = 'button';

  const content = add(box, 'div');
  let rawMode = !isCsv;

  function draw() {
    content.replaceChildren();
    if (!rawMode && isCsv) {
      const parsed = parseCsv(r.sample);
      const wrap = add(content, 'div', '', 'sample-table-wrap');
      const table = add(wrap, 'table', '', 'sample-table');
      const thead = add(table, 'thead');
      const hr = add(thead, 'tr');
      for (const h of parsed[0]) add(hr, 'th', h);
      const tbody = add(table, 'tbody');
      for (const row of parsed.slice(1)) {
        const tr = add(tbody, 'tr');
        for (const cell of row) {
          const td = add(tr, 'td');
          if (cell === '') add(td, 'span', t('— empty', '— 空白'), 'cell-empty');
          else td.textContent = cell;
        }
      }
    } else {
      add(content, 'pre', r.sample);
    }
    if (toggleBtn) toggleBtn.textContent = rawMode ? t('Table view', '表格视图') : t('Raw CSV', '查看原始 CSV');
  }
  if (toggleBtn) {
    toggleBtn.onclick = () => { rawMode = !rawMode; draw(); };
  }
  draw();
}

function renderSteeringModal(body) {
  add(body, 'h2', t('Mid-Flight Steering Deck', '中途纠偏与安全指令库')).id = 'name';
  add(body, 'p', t(
    '16 voice-ready commands for interrupting, pausing, annotating, or recovering OpenAI Skydive, Freefall, OpenSky and DeskDive mid-run.',
    '16 条适合语音或文字中途打断、安全急停、标注引导与焦点恢复的实战指令，兼容 Skydive、Freefall、OpenSky 与 DeskDive。'
  ), 'modal-subtitle');

  const actions = add(body, 'div', '', 'actions');
  const primerBtn = add(actions, 'button', '', 'primary');
  primerBtn.type = 'button';
  const primerText = [
    t('Desktop Agent Safety & Steering Primer:', '桌面智能体安全与操控约定：'),
    ...steering.slice(0, 4).map((p, i) => `${i + 1}. ${p[lang]}`),
    ...steering.slice(8, 10).map((p, i) => `${i + 5}. ${p[lang]}`),
  ].join('\n');
  copier(primerBtn, primerText, t('Copy Safety Primer', '复制安全护栏总纲'), t('Copied 6-rule Safety Primer', '已复制 6 条安全护栏总纲'));

  const allBtn = add(actions, 'button', '', 'btn-secondary');
  allBtn.type = 'button';
  const allText = steering.map((p, i) => `${i + 1}. ${p[lang]}`).join('\n');
  copier(allBtn, allText, t('Copy all 16 commands', '复制全部 16 条指令'), t('Copied all 16 steering commands', '已复制全部 16 条纠偏指令'));

  const groups = steeringGroups.length
    ? steeringGroups
    : [{id: 'all', title: ['Steering commands', '纠偏指令'], range: [0, steering.length]}];

  for (const grp of groups) {
    const sec = add(body, 'section', '', 'steer-group');
    add(sec, 'h3', grp.title[lang]);
    const list = add(sec, 'div', '', 'steer-list');
    const [start, end] = grp.range;
    for (let i = start; i < end; i++) {
      const pair = steering[i];
      const row = add(list, 'div', '', 'steer-item');
      add(row, 'p', pair[lang]);
      const btns = add(row, 'div', '', 'step-btns');
      const spk = add(btns, 'button');
      spk.type = 'button';
      attachSpeaker(spk, pair[lang]);
      const cp = add(btns, 'button');
      cp.type = 'button';
      copier(cp, pair[lang], t('Copy', '复制'));
    }
  }
}

function buildPackMarkdown(packItems) {
  const lines = [
    t('# My Skydive Flight Pack', '# 我的 Skydive 实战任务包'),
    '',
    t('Generated from Awesome Skydive Workflows — fictional samples & 3-step live-steering prompts.', '由 Awesome Skydive Workflows 导出 — 虚构样本与三步实时操控指令。'),
    '',
  ];
  const stepNames = [['Start', '开始任务'], ['Mid-run steer', '临时调整'], ['Verify', '核对结果']];
  for (const r of packItems) {
    lines.push(`## ${r.title[lang]} (\`${r.id}\`)`);
    lines.push(`- **${t('App', '应用')}:** ${r.app} · **${t('Edge case', '考点')}:** ${r.trap[lang]}`);
    lines.push('');
    lines.push('```text');
    lines.push(r.sample);
    lines.push('```');
    lines.push('');
    r.prompts.forEach((p, i) => lines.push(`${i + 1}. **${stepNames[i][lang]}:** ${p[lang]}`));
    lines.push('');
    lines.push(`> **${t('Expected result', '预期结果')}:** ${r.expected[lang]}`);
    lines.push('');
  }
  return lines.join('\n');
}

function renderPackModal(body) {
  const packIds = loadPack();
  const packItems = packIds.map(id => items.find(i => i.id === id)).filter(Boolean);
  add(body, 'h2', t('My Flight Pack', '我的实战任务包')).id = 'name';
  add(body, 'p', t(
    'Bookmark workflows across the library, then export a custom Markdown playbook or one-line CLI sandbox command.',
    '收藏你常用的工作流，一键导出专属 Markdown 演练手册，或复制 CLI 命令生成本地隔离沙盒。'
  ), 'modal-subtitle');

  if (!packItems.length) {
    const empty = add(body, 'div', '', 'empty-state');
    add(empty, 'p', t('No workflows saved yet. Start with our 5-task Starter Pack or click ☆ on any card.', '尚未收藏工作流。可以一键载入 5 项精选入门包，或在任意卡片点击 ☆。'));
    const loadBtn = add(empty, 'button', t('Load 5-task Starter Pack', '载入 5 项精选入门包'), 'primary');
    loadBtn.type = 'button';
    loadBtn.onclick = () => {
      savePack(STARTER_PACK_IDS);
      render();
      show();
    };
    return;
  }

  const md = buildPackMarkdown(packItems);
  const cliCmd = 'python3 kit.py sandbox ./my-sandbox --only ' + packIds.join(',');

  const actions = add(body, 'div', '', 'actions');
  const dlBtn = add(actions, 'button', t('Download playbook (.md)', '下载手册 (.md)'), 'primary');
  dlBtn.type = 'button';
  dlBtn.onclick = () => {
    const blob = new Blob([md], {type: 'text/markdown;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = lang ? 'skydive-flight-pack-zh.md' : 'skydive-flight-pack.md';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    showToast(t('Downloaded Markdown playbook', '已下载 Markdown 手册'));
  };
  const copyMdBtn = add(actions, 'button', '', 'btn-secondary');
  copyMdBtn.type = 'button';
  copier(copyMdBtn, md, t('Copy Markdown', '复制 Markdown'), t('Copied Markdown playbook', '已复制 Markdown 手册'));

  const copyCliBtn = add(actions, 'button', '', 'btn-secondary');
  copyCliBtn.type = 'button';
  copier(copyCliBtn, cliCmd, t('Copy CLI sandbox cmd', '复制沙盒命令'), t('Copied filtered sandbox command', '已复制定制沙盒命令'));

  const list = add(body, 'div', '', 'pack-list');
  for (const r of packItems) {
    const row = add(list, 'div', '', 'pack-row');
    const info = add(row, 'div');
    const link = add(info, 'a', r.title[lang]);
    link.href = '#' + r.id;
    add(info, 'small', `${r.app} · ${r.trap[lang]}`);
    const rm = add(row, 'button', t('Remove', '移出'), 'mini-btn');
    rm.type = 'button';
    rm.onclick = () => {
      togglePackItem(r.id);
      render();
      show();
    };
  }

  const clearRow = add(body, 'div', '', 'resources');
  add(clearRow, 'code', cliCmd);
  const clearBtn = add(clearRow, 'button', t('Clear pack', '清空任务包'));
  clearBtn.type = 'button';
  clearBtn.onclick = () => {
    savePack([]);
    render();
    show();
  };
}

function show() {
  stopSpeaking();
  const id = location.hash.slice(1);
  const isSpecial = id === 'steer' || id === 'pack';
  const r = items.find(row => row.id === id);
  if (!r && !isSpecial) {
    if (dialog.open) dialog.close();
    return;
  }

  const body = $('article');
  body.replaceChildren();

  const prevBtn = $('#prev-item');
  const nextBtn = $('#next-item');
  const saveBtn = $('#save-item');

  const permalink = new URL(site);
  permalink.hash = id;
  permalink.search = lang ? '?lang=zh' : '';
  copier($('#link'), permalink.href, t('Copy link', '复制链接'), t('Link copied', '链接已复制'));

  if (r) {
    const pool = currentVisibleIds.includes(r.id) ? currentVisibleIds : items.map(i => i.id);
    const idx = pool.indexOf(r.id);
    prevBtn.hidden = nextBtn.hidden = saveBtn.hidden = false;
    prevBtn.disabled = pool.length <= 1;
    nextBtn.disabled = pool.length <= 1;
    prevBtn.onclick = () => { location.hash = pool[(idx - 1 + pool.length) % pool.length]; };
    nextBtn.onclick = () => { location.hash = pool[(idx + 1) % pool.length]; };

    const updateSaveBtn = () => {
      const saved = loadPack().includes(r.id);
      saveBtn.textContent = saved ? t('★ Saved', '★ 已收藏') : t('☆ Save', '☆ 加入任务包');
    };
    updateSaveBtn();
    saveBtn.onclick = () => {
      const {added} = togglePackItem(r.id);
      updateSaveBtn();
      render();
      showToast(added ? t('Added to Flight Pack ★', '已加入任务包 ★') : t('Removed from Flight Pack', '已移出任务包'));
    };

    document.title = r.title[lang] + ' · Awesome Skydive Workflows';
    const meta = add(body, 'div', '', 'modal-meta');
    topic(meta, r.category);
    const lvl = LEVEL_META[r.level || 1];
    add(meta, 'span', lvl.label[lang], 'badge ' + (r.level === 3 ? 'badge-risk' : r.level === 2 ? 'badge-edge' : 'badge-core'));

    add(body, 'h2', r.title[lang]).id = 'name';
    add(body, 'p', `${r.app} · ${r.file} · ` + t('Compatible with Skydive, Freefall, OpenSky & DeskDive', '适用于 Skydive、Freefall、OpenSky 与 DeskDive'), 'modal-subtitle');

    const trapBanner = add(body, 'div', '', 'trap-banner');
    add(trapBanner, 'strong', t('Edge case tested:', '核心边界陷阱：'));
    trapBanner.append(document.createTextNode(r.trap[lang]));

    if (r.practice) {
      const prog = loadProgress()[r.id];
      const box = add(body, 'div', '', 'lab-callout');
      const info = add(box, 'div');
      add(info, 'strong', prog && prog.passed
        ? t(`Browser benchmark passed (${prog.best}/${prog.total})`, `在线评测已通关（${prog.best}/${prog.total}）`)
        : t('Interactive browser benchmark available', '支持直接在浏览器沙盒中评测'));
      add(info, 'p', t(
        'Test yourself or time an agent row-by-row with instant explanations before opening a desktop app.',
        '先在浏览器逐行核对并查看原理解析，支持智能体计时打分，无需下载文件。'
      ));
      const go = add(box, 'a', t('Launch lab →', '进入评测 →'));
      go.href = practiceUrl(r.id);
    }

    // Prompt Customizer bar
    const customizer = add(body, 'div', '', 'customizer');
    const seg = add(customizer, 'div', '', 'seg');
    const execBtn = add(seg, 'button', t('Execute mode', '实操执行模式'));
    const tutorBtn = add(seg, 'button', t('Overlay / Tutor only', '仅标注引导模式'));
    execBtn.type = tutorBtn.type = 'button';
    const syncSeg = () => {
      execBtn.setAttribute('aria-pressed', promptMode === 'execute');
      tutorBtn.setAttribute('aria-pressed', promptMode === 'tutor');
    };
    syncSeg();
    execBtn.onclick = () => { promptMode = 'execute'; syncSeg(); };
    tutorBtn.onclick = () => { promptMode = 'tutor'; syncSeg(); };

    const strictWrap = add(customizer, 'label', '', 'check-inline');
    const strictBox = add(strictWrap, 'input');
    strictBox.type = 'checkbox';
    strictBox.checked = promptStrict;
    strictBox.onchange = () => { promptStrict = strictBox.checked; };
    add(strictWrap, 'span', t('Pause before every edit', '每步修改前先暂停确认'));

    const actions = add(body, 'div', '', 'actions');
    const comboBtn = add(actions, 'button', '', 'primary');
    comboBtn.type = 'button';
    copier(
      comboBtn,
      () => composeBriefing(r, {mode: promptMode, strict: promptStrict, includeSample: true}),
      t('Copy prompt + sample', '复制首条指令和样本'),
      t('Copied tailored briefing + sample', '已复制定制指令和样本')
    );

    const all3Btn = add(actions, 'button', '', 'btn-secondary');
    all3Btn.type = 'button';
    copier(
      all3Btn,
      () => composeBriefing(r, {mode: promptMode, strict: promptStrict, includeSample: true, allSteps: true}),
      t('Copy all 3 steps', '复制完整三步脚本'),
      t('Copied full 3-step flight script', '已复制完整三步操控脚本')
    );

    const download = add(actions, 'a', t('Download ', '下载 ') + r.file, 'btn-secondary');
    download.href = 'samples/' + r.file;
    download.download = r.file;

    const rawCopyBtn = add(actions, 'button', '', 'btn-secondary');
    rawCopyBtn.type = 'button';
    copier(rawCopyBtn, r.sample, t('Copy sample', '仅复制样本'), t('Sample copied', '样本已复制'));

    renderSamplePreview(body, r);

    if (r.id === 'clean-contacts') {
      add(body, 'p', t('Tip: import the ID column as text to retain leading zeros.', '提示：导入表格时将编号列设为文本格式，以保留前导零。'), 'modal-subtitle');
    }

    const timeline = add(body, 'div', '', 'timeline');
    const labels = [
      ['Start task', '开始任务'],
      ['Change the brief (mid-run steer)', '临时调整（中途纠偏）'],
      ['Verify edge case', '核对边界结果'],
    ];
    r.prompts.forEach((pair, i) => {
      const card = add(timeline, 'div', '', 'step-card');
      const head = add(card, 'div', '', 'step-head');
      const labelEl = add(head, 'label', '', 'step-title');
      const chk = add(labelEl, 'input');
      chk.type = 'checkbox';
      chk.onchange = () => card.classList.toggle('done', chk.checked);
      add(labelEl, 'span', String(i + 1), 'step-num');
      add(labelEl, 'span', labels[i][lang]);

      const btns = add(head, 'div', '', 'step-btns');
      const spk = add(btns, 'button');
      spk.type = 'button';
      attachSpeaker(spk, pair[lang]);
      const cp = add(btns, 'button');
      cp.type = 'button';
      copier(cp, pair[lang], t('Copy', '复制'));

      add(card, 'p', pair[lang]);
    });

    const result = add(body, 'details');
    add(result, 'summary', t('Show independently verified expected result', '展开独立验算的预期结果'));
    add(result, 'p', r.expected[lang]);

    const resources = add(body, 'div', '', 'resources');
    const guide = add(resources, 'a', t('Read Markdown on GitHub ↗', '在 GitHub 查看文档 ↗'));
    guide.href = repo + '/blob/main/workflows/' + r.id + '.md' + (lang ? '#zh' : '');
    guide.target = '_blank';
    guide.rel = 'noopener';
    const report = add(resources, 'a', t('Submit field run report ↗', '提交真机实测记录 ↗'));
    report.href = repo + '/issues/new?template=run.yml&title=%5BRun%5D%20' + r.id;
    report.target = '_blank';
    report.rel = 'noopener';
  } else {
    prevBtn.hidden = nextBtn.hidden = saveBtn.hidden = true;
    if (id === 'steer') {
      document.title = t('Steering Deck', '纠偏指令库') + ' · Awesome Skydive Workflows';
      renderSteeringModal(body);
    } else {
      document.title = t('Flight Pack', '我的任务包') + ' · Awesome Skydive Workflows';
      renderPackModal(body);
    }
  }

  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  // Avoid initial focus box on Copy link when opened via mouse click
  if (document.activeElement && dialog.contains(document.activeElement)) {
    document.activeElement.blur();
  }
}

dialog.onclose = () => {
  stopSpeaking();
  document.title = 'Awesome Skydive Workflows';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
};
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

document.addEventListener('keydown', e => {
  if (e.key === '/' && !dialog.open && document.activeElement !== $('#q')) {
    e.preventDefault();
    $('#q').focus();
  } else if (dialog.open && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (e.key === 'ArrowLeft' && !$('#prev-item').hidden && !$('#prev-item').disabled) {
      e.preventDefault();
      $('#prev-item').click();
    } else if (e.key === 'ArrowRight' && !$('#next-item').hidden && !$('#next-item').disabled) {
      e.preventDefault();
      $('#next-item').click();
    }
  }
});

$('#q').oninput = () => { syncFilters(); render(); };
$('#app-filter').onchange = e => { appFilter = e.target.value; syncFilters(); render(); };
window.addEventListener('hashchange', show);

setupStaticCopy();
buildFilterBar();
renderSpotlight();
render();
show();
