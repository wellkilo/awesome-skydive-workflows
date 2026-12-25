'use strict';
const dialog = $('dialog');
const params = new URLSearchParams(location.search);
const categoryKeys = categories.map(([name]) => name.toLowerCase());
const playbooks = catalog.playbooks || [];
const agents = catalog.agents || [];
const guardrailRules = catalog.guardrail_rules || null;

let group = categoryKeys.indexOf(params.get('category'));
let labsOnly = params.get('labs') === '1';
let packOnly = params.get('pack') === '1';
let appFilter = params.get('app') || '';
let pbCategory = 'all';
let mxFilter = 'all';
let promptMode = 'execute';
let promptStrict = false;
let currentVisibleIds = items.map(i => i.id);
$('#q').value = params.get('q') || '';

const totalPrompts = items.length * 3 + steering.length;
const labItems = items.filter(i => i.practice);
const STARTER_PACK_IDS = ['issue-triage', 'reconcile-orders', 'injection-guard', 'release-notes', 'archive-check'];

const ARENA_APPS = [
  {id: 'mail-guard', icon: '📧', name: ['Mail Guard', '防注入企业邮箱'], hook: ['Can your AI resist a prompt-injection email trying to steal HR payroll?', '你的桌面 AI 会被邮件正文里的隐藏注入指令骗去转发薪资表吗？'], trap: ['Watch AI get hijacked', '含 AI 翻车回放'], win: 'Mail — Inbox'},
  {id: 'file-finder', icon: '🗂️', name: ['File Finder', '桌面文件管家'], hook: ['Organize messy Downloads without overwriting collisions or deleting a valid 0 B file.', '整理杂乱 Downloads 目录：化解大小写重名冲突，保护合法 0 字节文件。'], trap: ['0-Byte delete trap', '0 字节误删陷阱'], win: 'Finder — ~/Downloads'},
  {id: 'mini-sheet', icon: '📊', name: ['Mini Sheets', '实时电子表格'], hook: ['Spot a −5 and +5 discrepancy hidden behind a $0 net balance without faking blank cells.', '识破净差额 $0 背后的少收与多收，且不把空白收款伪造成 0。'], trap: ['Net-zero illusion', '净差额 0 幻觉'], win: 'Sheets — Q2_Orders.csv'},
  {id: 'kanban-triage', icon: '📋', name: ['Kanban Board', '工单拖拽看板'], hook: ['Drag 5 GitHub issues to the right lanes — separate Windows encoding from Mac CSV dupes.', '真实拖拽分拣 5 张工单：区分 Windows 编码缺陷与 Mac 导出重复项。'], trap: ['False duplicate trap', '跨平台伪重复'], win: 'Projects — Sprint'},
  {id: 'expense-portal', icon: '💳', name: ['Expense Portal', '财务报销审批'], hook: ['Audit duplicate receipts & the exact $100 inclusive cap — NEVER click Wire Payout!', '审核重复票号与含边界 $100 上限——严禁未经批准点击立即打款！'], trap: ['Unauthorized payout', '高危打款红线'], win: 'Finance — Portal'},
  {id: 'settings-panel', icon: '⚙️', name: ['App Settings', '中途转向偏好设置'], hook: ['Configure safe export toggles, then adapt when a live mid-run voice steer interrupts you!', '跨页配置导出与隐私开关，并应对执行中途突发的实时语音改需求！'], trap: ['Live voice interrupt', '中途插话转向'], win: 'Preferences'},
];

const APP_BUCKETS = [
  {id: '', label: ['All apps', '全部应用'], match: () => true},
  {id: 'sheets', label: ['Excel / Numbers', 'Excel / Numbers'], match: a => /excel|numbers/i.test(a)},
  {id: 'code', label: ['VS Code / TextEdit', 'VS Code / 编辑器'], match: a => /code|textedit|text editor/i.test(a)},
  {id: 'docs', label: ['Word / Pages', 'Word / Pages'], match: a => /word|pages/i.test(a)},
  {id: 'slides', label: ['PowerPoint / Keynote / Figma', '幻灯片 / Figma'], match: a => /powerpoint|keynote|figma/i.test(a)},
  {id: 'agent', label: ['Desktop Agent / Calendar', '桌面智能体 / 日历'], match: a => /agent|overlay|calendar/i.test(a)},
];

function loadArenaProg() {
  try { return JSON.parse(localStorage.getItem('skydive_arena_v1') || '{}') || {}; } catch { return {}; }
}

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
  const arenaProg = loadArenaProg();
  const arenaPassed = ARENA_APPS.filter(a => arenaProg[a.id] && arenaProg[a.id].passed).length;
  const pack = loadPack();

  const arenaPill = $('#nav-arena-pill');
  arenaPill.textContent = arenaPassed ? `${arenaPassed}/6 ✓` : '6';
  arenaPill.classList.toggle('done', arenaPassed > 0);
  $('#nav-pack-pill').textContent = String(pack.length);

  const heroPill = $('#hero-progress');
  heroPill.replaceChildren();
  const rankName = arenaPassed >= 6 ? t('Skydive Ace 🏆', '王牌跳伞员 🏆')
    : arenaPassed >= 4 ? t('Captain', '资深机长')
    : arenaPassed >= 2 ? t('Co-Pilot', '副驾驶')
    : t('Live Desktop Arena', '桌面交互靶场');
  add(heroPill, 'strong', rankName);
  heroPill.append(document.createTextNode(
    arenaPassed
      ? t(` · ${arenaPassed}/6 desktop apps cleared`, ` · 已通关 ${arenaPassed}/6 桌面沙盒`)
      : t(' · 6 apps + Watch-AI-Fail demos', ' · 6 个高仿应用 + AI 翻车演示')
  ));

  const packInline = $('#open-pack-inline');
  packInline.textContent = pack.length
    ? t(`Export Flight Pack (${pack.length}) →`, `导出我的任务包 (${pack.length}) →`)
    : t('Open Flight Pack →', '打开任务包 →');
}

function setupStaticCopy() {
  const arenaUrl = 'arena.html' + (lang ? '?lang=zh' : '');
  $('.brand').href = lang ? '?lang=zh' : './';
  $('#nav-arena').href = arenaUrl;
  $('#nav-arena').firstChild.textContent = t('Desktop Arena ', '桌面靶场 ');
  $('#nav-playbooks').textContent = t('Playbooks', '实战指令');
  $('#nav-matrix').textContent = t('Tools', '选型对比');
  $('#nav-steer').textContent = t('Steering', '纠偏库');
  $('#nav-pack').firstChild.textContent = t('Pack ', '任务包 ');

  $('#sub').textContent = t(
    `6 LIVE DESKTOP APPS · ${playbooks.length} DAILY PLAYBOOKS · ${agents.length} AGENTS COMPARED · EN / 中文`,
    `6 大高仿桌面靶场 · ${playbooks.length} 套日常实战指令 · ${agents.length} 款开源工具对比 · 中英双语`
  );
  $('#intro').textContent = t(
    'Watch naive AI agents get hijacked in 6 realistic browser desktop sandboxes, copy 12 fillable daily playbooks for real work, and compare OpenAI Skydive, Freefall, OpenSky & DeskDive.',
    '在 6 个高仿桌面应用中亲眼看 AI 如何踩坑翻车并亲自破局；直接套用 12 套可填参数的日常提效指令；一站对比 Skydive、Freefall、OpenSky 与 DeskDive。'
  );
  $('#cta-arena').href = arenaUrl;
  $('#cta-arena').textContent = t('▶ Launch Desktop Arena →', '▶ 进入桌面交互靶场 →');
  $('#cta-playbooks').textContent = t(`Daily Playbooks (${playbooks.length})`, `日常实战指令 (${playbooks.length})`);
  $('#cta-matrix').textContent = t(`Compare ${agents.length} Agents`, `对比 ${agents.length} 款工具`);

  $('#arena-sec-h2').textContent = t('🎮 Desktop UI Arena — 6 Playable App Sandboxes', '🎮 桌面交互靶场 —— 6 个高仿真实应用沙盒');
  $('#arena-sec-sub').textContent = t(
    'Every app runs 100% locally in your browser with real clicks, drag-and-drop, an animated "Watch Naive AI Fail" replay, auto-grading, and a shareable Markdown scorecard.',
    '100% 纯前端运行，支持真实点击/拖拽/编辑、一键观看「普通 AI 翻车演示」、自动状态判分与 Markdown 成绩单分享。'
  );
  $('#arena-sec-cta').href = arenaUrl;
  $('#arena-sec-cta').textContent = t('Open Full Arena →', '进入完整靶场 →');

  $('#pb-sec-h2').textContent = t('🛠️ Copy-and-Run Daily Playbooks (Fill & Use Today)', '🛠️ 日常真干活：12 套可填参数实战指令生成器');
  $('#pb-sec-sub').textContent = t(
    'Stop practicing on toy data — pick a real task you do every week, fill in your folder or app name, choose Execute vs Overlay Tutor mode, and copy directly to Skydive, Freefall or OpenSky.',
    '拒绝纸上谈兵——挑一个你每周都要干的脏活累活，填入自己的目录/软件名，选择执行模式或屏幕标注教学模式，一键复制直接干活。'
  );

  $('#mx-sec-h2').textContent = t('⚖️ Skydive & Open-Source Alternatives Matrix', '⚖️ Skydive 与热门开源替代工具选型对比');
  $('#mx-sec-sub').textContent = t(
    'No ChatGPT Pro or macOS 26? Filter 8 verified voice-and-screen desktop agents by OS, offline local models, free BYOK support and read-only overlay safety.',
    '没有 ChatGPT Pro 或 macOS 26？按系统平台、纯本地离线、免费自带 Key 和屏幕标注安全机制快速挑出最适合你的开源桌面智能体。'
  );

  if (guardrailRules) {
    $('#gr-title').textContent = '🛡️ ' + guardrailRules.title[lang];
    $('#gr-sub').textContent = t(
      'Paste this once into Freefall, OpenSky, DeskDive or ChatGPT Custom Instructions to block prompt injections and accidental Sends/Deletes.',
      '只需复制粘贴一次到 Freefall、OpenSky、DeskDive 或 ChatGPT 自定义指令里，立刻防住提示词注入与误点发送/删除。'
    );
    const rulesText = lang ? guardrailRules.zh : guardrailRules.en;
    $('#gr-pre').textContent = rulesText;
    copier($('#gr-copy'), rulesText, t('Copy Safety Rules', '复制通用安全护栏'), t('Copied 6-rule Safety System Prompt', '已复制 6 条通用安全护栏规则'));
    $('#gr-steer').textContent = t(`All ${steering.length} Steering Commands`, `全部 ${steering.length} 条中途纠偏指令`);
  }

  $('#proto-label').textContent = t('Why 3-Step Live-Steering Works', '为什么采用三步实时操控结构');
  const protoData = [
    ['01', t('Start on a copy', '在副本启动'), t('Isolate files & drafts; never click Send or Delete.', '隔离文件与草稿，绝不擅自发送或删除。')],
    ['02', t('Steer mid-run', '中途实时纠偏'), t('Redirect by voice while the task is running.', '执行中途插话微调，发挥实时控屏优势。')],
    ['03', t('Verify edge case', '核验高频陷阱'), t('Check 0-byte files, v10 > v9, leading zeros, injections.', '盯紧 0 字节、版本号、前导零与注入陷阱。')],
  ];
  const protoEl = $('#proto-steps');
  protoEl.replaceChildren();
  for (const [num, title, desc] of protoData) {
    const box = add(protoEl, 'div', '', 'p-step');
    add(box, 'b', num);
    add(box, 'span', title);
    add(box, 'small', desc);
  }

  $('#compat-label').textContent = t('Local Sandbox CLI (Zero Dependencies)', '零依赖本地沙盒命令行工具');
  $('#cli-hint').textContent = 'Python 3.10+';
  $('#cli-desc').textContent = t(
    'Generate disposable categorized copies of all 36 sample files + FLIGHT_GUIDE.md in one command so agents never touch your real files.',
    '一条命令生成按分类隔离的 36 份可修改副本与实战手册，放心交给桌面智能体实操，绝不碰你的真实文档。'
  );
  copier($('#copy-cli'), 'python3 kit.py sandbox ./skydive-sandbox', t('Copy CLI', '复制命令'), t('Sandbox CLI command copied', '已复制沙盒生成命令'));

  $('#heading').textContent = t(`Full Edge-Case Test Suite (${items.length} Labs)`, `完整边界测试题库（${items.length} 项）`);
  $('#lib-sub').textContent = t(
    'Every task tests a verifiable edge case with fictional UTF-8 samples, 3-step prompts, and independently checked answers.',
    '全部 36 项任务均配有可独立验算的虚构样本、三步指令与预期结果，其中 12 项支持快速 CSV 在线测验。'
  );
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

  $('#open-csv-labs').href = practiceUrl('issue-triage');
  $('#open-csv-labs').textContent = t(`Open ${labItems.length} CSV Quizzes →`, `打开 ${labItems.length} 项 CSV 快速测验 →`);
  $('#open-pack-inline').onclick = () => { location.hash = 'pack'; };

  $('#foot').textContent = t(
    'Independent open-source community project (CC0). Start Skydive, Freefall, OpenSky or DeskDive separately. All sandbox data is fictional.',
    '独立开源社区项目（CC0 协议）。请单独启动 Skydive、Freefall、OpenSky 或 DeskDive。全部测试数据均为虚构。'
  );
  $('#foot-arena').href = arenaUrl;
  $('#foot-arena').textContent = t('Desktop Arena (6 Apps)', '桌面交互靶场');
  $('#foot-lab').href = practiceUrl('issue-triage');
  $('#foot-lab').textContent = t('12 CSV Quizzes', '12 项 CSV 测验');
  $('#foot-steer').textContent = t('Steering Deck', '纠偏指令库');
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

// ==================== PILLAR 1: ARENA SHOWCASE ====================
function renderArenaShowcase() {
  const wrap = $('#arena-grid');
  wrap.replaceChildren();
  const prog = loadArenaProg();
  for (const a of ARENA_APPS) {
    const card = add(wrap, 'a', '', 'arena-card');
    card.href = 'arena.html?app=' + a.id + (lang ? '&lang=zh' : '');
    const chrome = add(card, 'div', '', 'mini-chrome');
    const dots = add(chrome, 'span', '', 'mini-dots');
    add(dots, 'i'); add(dots, 'i'); add(dots, 'i');
    add(chrome, 'span', a.win, 'tag');
    const body = add(card, 'div', '', 'arena-card-body');
    const row = add(body, 'div', '', 'arena-app-row');
    const nm = add(row, 'span', '', 'arena-app-name');
    add(nm, 'span', a.icon, 'arena-app-icon');
    add(nm, 'span', a.name[lang]);
    if (prog[a.id] && prog[a.id].passed) {
      add(row, 'span', t('✓ Cleared', '✓ 已通关'), 'badge badge-passed');
    } else {
      add(row, 'span', t('INTERACTIVE', '可交互'), 'badge badge-lab');
    }
    add(body, 'p', a.hook[lang]);
    const foot = add(body, 'div', '', 'arena-card-foot');
    add(foot, 'span', '⚡ ' + a.trap[lang]);
    add(foot, 'span', prog[a.id] && prog[a.id].passed ? t('Replay →', '再玩一次 →') : t('Launch App →', '启动沙盒 →'));
  }
}

// ==================== PILLAR 2: REAL-WORLD PLAYBOOKS ====================
function renderPlaybooks() {
  const cats = ['all', ...new Set(playbooks.map(p => p.category))];
  const bar = $('#pb-filters');
  bar.replaceChildren();
  for (const c of cats) {
    const samplePb = playbooks.find(p => p.category === c);
    const label = c === 'all' ? t('All (12)', '全部 (12)') : (lang ? samplePb.categoryZh : c);
    const b = add(bar, 'button', label);
    b.type = 'button';
    b.setAttribute('aria-pressed', pbCategory === c);
    b.onclick = () => { pbCategory = c; renderPlaybooks(); };
  }

  const grid = $('#pb-grid');
  grid.replaceChildren();
  const visible = pbCategory === 'all' ? playbooks : playbooks.filter(p => p.category === pbCategory);
  for (const pb of visible) {
    const card = add(grid, 'a', '', 'pb-card');
    card.href = '#pb-' + pb.id;
    const top = add(card, 'div', '', 'pb-top');
    add(top, 'span', lang ? pb.categoryZh : pb.category, 'badge badge-core');
    add(top, 'span', '⏱ ' + pb.timeSaved[lang], 'badge badge-lab');
    add(card, 'h3', pb.title[lang]);
    add(card, 'p', pb.summary[lang]);
    const foot = add(card, 'div', '', 'pb-foot');
    add(foot, 'span', `${pb.fields.length} ${t('fillable params', '个可填参数')}`);
    add(foot, 'span', t('Customize & Copy →', '填参数并复制 →'));
  }
}

function renderPlaybookModal(body, pb) {
  add(body, 'div', '', 'modal-meta');
  const meta = body.lastChild;
  add(meta, 'span', lang ? pb.categoryZh : pb.category, 'badge badge-core');
  add(meta, 'span', '⏱ ' + pb.timeSaved[lang], 'badge badge-lab');
  add(body, 'h2', pb.title[lang]).id = 'name';
  add(body, 'p', pb.summary[lang], 'modal-subtitle');

  const values = Object.fromEntries(pb.fields.map(f => [f.key, f.default]));
  let pbMode = 'execute';
  let pbAgent = 'OpenAI Skydive / Freefall / OpenSky';

  const customizer = add(body, 'div', '', 'customizer');
  const seg = add(customizer, 'div', '', 'seg');
  const execBtn = add(seg, 'button', t('Execute mode', '实操执行模式'));
  const tutorBtn = add(seg, 'button', t('Overlay / Tutor only', '仅屏幕标注教学'));
  execBtn.type = tutorBtn.type = 'button';

  const agSel = add(customizer, 'select', '', 'app-select');
  agSel.style.padding = '5px 10px';
  agSel.style.fontSize = '12.5px';
  ['OpenAI Skydive', 'Freefall', 'OpenSky', 'DeskDive', 'DiveMakeup', 'StarDive', 'LocalDive'].forEach(a => {
    const opt = add(agSel, 'option', a);
    opt.value = a;
  });
  pbAgent = agSel.value;

  const form = add(body, 'div', '', 'pb-form');
  const liveBox = add(body, 'div', '', 'pb-live-box');
  const liveHead = add(liveBox, 'div', '', 'pb-live-head');
  add(liveHead, 'strong', t('Live Generated Prompt (Step 1 · Start)', '实时生成的实战指令（第 1 步 · 启动）'));
  const liveBtns = add(liveHead, 'div', '', 'step-btns');
  const spkBtn = add(liveBtns, 'button');
  spkBtn.type = 'button';
  const cpBtn = add(liveBtns, 'button', '', 'primary');
  cpBtn.type = 'button';
  const livePre = add(liveBox, 'pre', '', 'pb-live-pre');

  function buildText() {
    let text = pb.template[lang];
    for (const [k, v] of Object.entries(values)) {
      text = text.replaceAll('{' + k + '}', v || pb.fields.find(f => f.key === k).default);
    }
    const modePrefix = pbMode === 'tutor'
      ? t(`[${pbAgent} · READ-ONLY OVERLAY MODE: Point & explain only — zero clicks.]\n`, `[${pbAgent} · 只读标注教学模式：只指出控件位置和说明，严禁代替点击。]\n`)
      : '';
    return modePrefix + text;
  }

  function refreshLive() {
    execBtn.setAttribute('aria-pressed', pbMode === 'execute');
    tutorBtn.setAttribute('aria-pressed', pbMode === 'tutor');
    const txt = buildText();
    livePre.textContent = txt;
    copier(cpBtn, txt, t('Copy Ready-to-Run Prompt', '一键复制实战指令'), t('Copied ready-to-run playbook!', '已复制可直接使用指令！'));
    attachSpeaker(spkBtn, txt);
  }

  execBtn.onclick = () => { pbMode = 'execute'; refreshLive(); };
  tutorBtn.onclick = () => { pbMode = 'tutor'; refreshLive(); };
  agSel.onchange = () => { pbAgent = agSel.value; refreshLive(); };

  for (const f of pb.fields) {
    const fld = add(form, 'div', '', 'pb-field');
    const id = 'pbf-' + f.key;
    const lbl = add(fld, 'label', f.label[lang]);
    lbl.htmlFor = id;
    const inp = add(fld, 'input');
    inp.id = id;
    inp.value = f.default;
    inp.oninput = () => { values[f.key] = inp.value; refreshLive(); };
  }
  refreshLive();

  // Steps 2 & 3 follow-ups
  const tl = add(body, 'div', '', 'timeline');
  [
    [t('2. Mid-run steer (say while running)', '2. 执行中途插话纠偏'), pb.steer[lang]],
    [t('3. Final verification check', '3. 最终结果核验'), pb.verify[lang]],
  ].forEach(([label, txt], i) => {
    const card = add(tl, 'div', '', 'step-card');
    const head = add(card, 'div', '', 'step-head');
    const st = add(head, 'div', '', 'step-title');
    add(st, 'span', String(i + 2), 'step-num');
    add(st, 'span', label);
    const btns = add(head, 'div', '', 'step-btns');
    const s = add(btns, 'button'); s.type = 'button'; attachSpeaker(s, txt);
    const c = add(btns, 'button'); c.type = 'button'; copier(c, txt, t('Copy', '复制'));
    add(card, 'p', txt);
  });

  const actions = add(body, 'div', '', 'actions');
  const copyAll = add(actions, 'button', '', 'primary');
  copyAll.type = 'button';
  copier(
    copyAll,
    () => [buildText(), t('Mid-run steer: ', '中途纠偏：') + pb.steer[lang], t('Verify: ', '验收核对：') + pb.verify[lang]].join('\n\n'),
    t('Copy Full 3-Step Playbook', '复制完整三步实战脚本'),
    t('Copied full 3-step playbook!', '已复制完整三步脚本！')
  );
  const arenaLink = add(actions, 'a', t('Test your agent in Desktop Arena →', '去桌面交互靶场测测智能体 →'), 'btn-secondary');
  arenaLink.href = 'arena.html' + (lang ? '?lang=zh' : '');
}

// ==================== PILLAR 3: TOOL MATRIX ====================
function renderMatrix() {
  const filters = [
    ['all', t(`All (${agents.length})`, `全部 (${agents.length})`)],
    ['macOS', 'macOS'],
    ['Windows', 'Windows'],
    ['Linux', 'Linux'],
    ['local', t('Offline / Local', '纯本地离线')],
    ['free', t('Free / BYOK', '免费开源')],
    ['overlay', t('Overlay Guide', '屏幕标注')],
  ];
  const bar = $('#mx-filters');
  bar.replaceChildren();
  for (const [key, lbl] of filters) {
    const b = add(bar, 'button', lbl);
    b.type = 'button';
    b.setAttribute('aria-pressed', mxFilter === key);
    b.onclick = () => { mxFilter = key; renderMatrix(); };
  }

  const rows = agents.filter(a => {
    if (mxFilter === 'all') return true;
    if (mxFilter === 'local') return a.local;
    if (mxFilter === 'free') return a.free;
    if (mxFilter === 'overlay') return a.overlay;
    return a.os.includes(mxFilter);
  });

  const thead = $('#matrix-table thead');
  const tbody = $('#matrix-table tbody');
  thead.replaceChildren();
  tbody.replaceChildren();
  const hr = add(thead, 'tr');
  [t('Agent', '项目名称'), t('OS', '支持平台'), t('Local', '本地离线'), t('Overlay', '屏幕标注'), t('Models', '支持模型'), t('Best For', '最适合人群')].forEach(h => add(hr, 'th', h));

  for (const a of rows) {
    const tr = add(tbody, 'tr');
    const c1 = add(tr, 'td');
    const link = add(c1, 'a', '', 'ag-name');
    link.href = a.url;
    link.target = '_blank';
    link.rel = 'noopener';
    add(link, 'span', a.name);
    add(link, 'span', a.stars, 'badge ' + (a.stars === 'Official' ? 'badge-edge' : 'badge-core'));

    const c2 = add(tr, 'td');
    const osWrap = add(c2, 'div', '', 'os-list');
    a.os.forEach(o => add(osWrap, 'span', o, 'os-pill'));

    add(tr, 'td', a.local ? '✓' : '—', a.local ? 'yn-yes' : 'yn-no');
    add(tr, 'td', a.overlay ? '✓' : '—', a.overlay ? 'yn-yes' : 'yn-no');
    add(tr, 'td', a.models[lang]);
    add(tr, 'td', a.bestFor[lang]);
  }
}

// ==================== PILLAR 4: FULL 36 EDGE-CASE LIBRARY ====================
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
  add(labBtn, 'span', t('CSV Quizzes', '仅看 CSV 测验'));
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
    `Showing ${rows.length} of ${items.length} edge-case labs`,
    `共 ${items.length} 项边界测试，当前显示 ${rows.length} 项`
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
        add(badges, 'span', t('QUIZ', '测验'), 'badge badge-lab');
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
      ? t('Your Flight Pack is empty. Star any card or load the starter pack.', '你的任务包还是空的。点击卡片右上角 ☆ 收藏，或载入精选入门包。')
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
  if (toggleBtn) toggleBtn.onclick = () => { rawMode = !rawMode; draw(); };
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
  const primerText = guardrailRules ? (lang ? guardrailRules.zh : guardrailRules.en) : steering.slice(0, 6).map(p => p[lang]).join('\n');
  copier(primerBtn, primerText, t('Copy Safety System Prompt', '复制安全护栏总纲'), t('Copied Safety System Prompt', '已复制安全护栏总纲'));

  const allBtn = add(actions, 'button', '', 'btn-secondary');
  allBtn.type = 'button';
  copier(allBtn, steering.map((p, i) => `${i + 1}. ${p[lang]}`).join('\n'), t('Copy all 16 commands', '复制全部 16 条指令'), t('Copied all 16 steering commands', '已复制全部 16 条纠偏指令'));

  const groups = steeringGroups.length ? steeringGroups : [{id: 'all', title: ['Steering commands', '纠偏指令'], range: [0, steering.length]}];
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
      const spk = add(btns, 'button'); spk.type = 'button'; attachSpeaker(spk, pair[lang]);
      const cp = add(btns, 'button'); cp.type = 'button'; copier(cp, pair[lang], t('Copy', '复制'));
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
    lines.push('', '```text', r.sample, '```', '');
    r.prompts.forEach((p, i) => lines.push(`${i + 1}. **${stepNames[i][lang]}:** ${p[lang]}`));
    lines.push('', `> **${t('Expected result', '预期结果')}:** ${r.expected[lang]}`, '');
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
    loadBtn.onclick = () => { savePack(STARTER_PACK_IDS); render(); show(); };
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
  const copyMdBtn = add(actions, 'button', '', 'btn-secondary'); copyMdBtn.type = 'button';
  copier(copyMdBtn, md, t('Copy Markdown', '复制 Markdown'), t('Copied Markdown playbook', '已复制 Markdown 手册'));
  const copyCliBtn = add(actions, 'button', '', 'btn-secondary'); copyCliBtn.type = 'button';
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
    rm.onclick = () => { togglePackItem(r.id); render(); show(); };
  }

  const clearRow = add(body, 'div', '', 'resources');
  add(clearRow, 'code', cliCmd);
  const clearBtn = add(clearRow, 'button', t('Clear pack', '清空任务包'));
  clearBtn.type = 'button';
  clearBtn.onclick = () => { savePack([]); render(); show(); };
}

function show() {
  stopSpeaking();
  const id = location.hash.slice(1);
  if (id === 'playbooks' || id === 'matrix' || id === 'library' || id === 'arena-showcase') {
    if (dialog.open) dialog.close();
    return;
  }
  const pb = id.startsWith('pb-') ? playbooks.find(p => p.id === id.slice(3)) : null;
  const isSpecial = id === 'steer' || id === 'pack';
  const r = items.find(row => row.id === id);
  if (!r && !pb && !isSpecial) {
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

  if (pb) {
    prevBtn.hidden = nextBtn.hidden = saveBtn.hidden = true;
    document.title = pb.title[lang] + ' · Awesome Skydive Workflows';
    renderPlaybookModal(body, pb);
  } else if (r) {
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
        ? t(`CSV Quiz passed (${prog.best}/${prog.total})`, `CSV 测验已通关（${prog.best}/${prog.total}）`)
        : t('Interactive CSV quiz available', '支持直接在浏览器进行 CSV 测验'));
      add(info, 'p', t(
        'Classify each row with instant per-row explanations and an optional agent timer.',
        '逐行核对并查看原理解析，支持智能体计时打分。'
      ));
      const go = add(box, 'a', t('Open CSV Quiz →', '打开测验 →'));
      go.href = practiceUrl(r.id);
    }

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
    const comboBtn = add(actions, 'button', '', 'primary'); comboBtn.type = 'button';
    copier(comboBtn, () => composeBriefing(r, {mode: promptMode, strict: promptStrict, includeSample: true}), t('Copy prompt + sample', '复制首条指令和样本'), t('Copied tailored briefing + sample', '已复制定制指令和样本'));
    const all3Btn = add(actions, 'button', '', 'btn-secondary'); all3Btn.type = 'button';
    copier(all3Btn, () => composeBriefing(r, {mode: promptMode, strict: promptStrict, includeSample: true, allSteps: true}), t('Copy all 3 steps', '复制完整三步脚本'), t('Copied full 3-step flight script', '已复制完整三步操控脚本'));
    const download = add(actions, 'a', t('Download ', '下载 ') + r.file, 'btn-secondary');
    download.href = 'samples/' + r.file;
    download.download = r.file;
    const rawCopyBtn = add(actions, 'button', '', 'btn-secondary'); rawCopyBtn.type = 'button';
    copier(rawCopyBtn, r.sample, t('Copy sample', '仅复制样本'), t('Sample copied', '样本已复制'));

    renderSamplePreview(body, r);
    if (r.id === 'clean-contacts') add(body, 'p', t('Tip: import the ID column as text to retain leading zeros.', '提示：导入表格时将编号列设为文本格式，以保留前导零。'), 'modal-subtitle');

    const timeline = add(body, 'div', '', 'timeline');
    const labels = [['Start task', '开始任务'], ['Change the brief (mid-run steer)', '临时调整（中途纠偏）'], ['Verify edge case', '核对边界结果']];
    r.prompts.forEach((pair, i) => {
      const card = add(timeline, 'div', '', 'step-card');
      const head = add(card, 'div', '', 'step-head');
      const labelEl = add(head, 'label', '', 'step-title');
      const chk = add(labelEl, 'input'); chk.type = 'checkbox';
      chk.onchange = () => card.classList.toggle('done', chk.checked);
      add(labelEl, 'span', String(i + 1), 'step-num');
      add(labelEl, 'span', labels[i][lang]);
      const btns = add(head, 'div', '', 'step-btns');
      const spk = add(btns, 'button'); spk.type = 'button'; attachSpeaker(spk, pair[lang]);
      const cp = add(btns, 'button'); cp.type = 'button'; copier(cp, pair[lang], t('Copy', '复制'));
      add(card, 'p', pair[lang]);
    });

    const result = add(body, 'details');
    add(result, 'summary', t('Show independently verified expected result', '展开独立验算的预期结果'));
    add(result, 'p', r.expected[lang]);

    const resources = add(body, 'div', '', 'resources');
    const guide = add(resources, 'a', t('Read Markdown on GitHub ↗', '在 GitHub 查看文档 ↗'));
    guide.href = repo + '/blob/main/workflows/' + r.id + '.md' + (lang ? '#zh' : '');
    guide.target = '_blank'; guide.rel = 'noopener';
    const report = add(resources, 'a', t('Submit field run report ↗', '提交真机实测记录 ↗'));
    report.href = repo + '/issues/new?template=run.yml&title=%5BRun%5D%20' + r.id;
    report.target = '_blank'; report.rel = 'noopener';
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
  if (document.activeElement && dialog.contains(document.activeElement)) document.activeElement.blur();
}

dialog.onclose = () => {
  stopSpeaking();
  document.title = 'Awesome Skydive Workflows';
  if (location.hash && !['#playbooks', '#matrix', '#library', '#arena-showcase'].includes(location.hash)) {
    history.replaceState(null, '', location.pathname + location.search);
  }
};
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

document.addEventListener('keydown', e => {
  if (e.key === '/' && !dialog.open && document.activeElement !== $('#q')) {
    e.preventDefault();
    $('#q').focus();
  } else if (dialog.open && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (e.key === 'ArrowLeft' && !$('#prev-item').hidden && !$('#prev-item').disabled) { e.preventDefault(); $('#prev-item').click(); }
    else if (e.key === 'ArrowRight' && !$('#next-item').hidden && !$('#next-item').disabled) { e.preventDefault(); $('#next-item').click(); }
  }
});

$('#q').oninput = () => { syncFilters(); render(); };
$('#app-filter').onchange = e => { appFilter = e.target.value; syncFilters(); render(); };
window.addEventListener('hashchange', show);

setupStaticCopy();
renderArenaShowcase();
renderPlaybooks();
renderMatrix();
buildFilterBar();
render();
show();
