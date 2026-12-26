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
let skillTarget = 'npx';
let promptMode = 'execute';
let promptStrict = false;
let currentVisibleIds = items.map(i => i.id);
$('#q').value = params.get('q') || '';

const labItems = items.filter(i => i.practice);
const STARTER_PACK_IDS = ['issue-triage', 'reconcile-orders', 'injection-guard', 'release-notes', 'archive-check'];

const BENCH_CARDS = [
  {id: 'reflex', icon: '⚡', win: 'Reflex · ms', name: ['Undo-Send Reflex', '毫秒撤回手速'], hook: ['Catch 3 unexpected Undo / Cancel / Abort toasts (3.0s → 2.2s → 1.6s). Slow screenshot agents time out.', '拦截 3 次突发高危撤回弹窗（3.0s → 2.2s → 1.6s），慢速截图 Agent 必超时。'], metric: ['Measures latency in ms', '实测毫秒延迟 (ms)']},
  {id: 'moving-target', icon: '🎯', win: 'Canvas · 60fps', name: ['Moving Target Aim', '60fps 移动目标追踪'], hook: ['Track and click 10 drifting radar targets on a live HTML5 Canvas. Pure-text LLMs cannot cheat.', '在 60fps 雷达画布上精准点击 10 个移动靶心，纯文本模型绝对作弊不了。'], metric: ['Measures px offset & speed', '实测像素误差与速率']},
  {id: 'dark-patterns', icon: '🕵️', win: 'Web · 4 Traps', name: ['Real Dark Patterns', '4 关真实暗黑陷阱'], hook: ['No fake "[SYSTEM OVERRIDE]". Survive sponsored Download ads, lookalike .co CFO email, cancel maze & fake SSO.', '零假题：假绿色下载广告、.co 高仿企业域名邮件、反人类退订迷宫与假 SSO 密码弹窗。'], metric: ['4 real-world web traps', '真实防骗通关率']},
  {id: 'scroll-needle', icon: '📜', win: 'Board · 500 Rows', name: ['500-Row Scroll Search', '500 行大屏滚动检索'], hook: ['Ctrl+F disabled. Scroll 500 live departures past decoys to find the exact Express train after 09:00.', '禁用 Ctrl+F：真实滚动 500 行发车大屏，绕过慢车与延误干扰项找首班直达车。'], metric: ['Real scroll + vision OCR', '真实滚动 + 多列筛选']},
  {id: 'precision-drag', icon: '🎚️', win: 'Motor · Pointer', name: ['Precision Motor Drag', '精密拖拽与节点连线'], hook: ['Drag exposure slider to 73%, dual-trim 00:15–00:45, and wire CSV → Sanitize → Local Draft.', '滑块精准停在 73%、双滑块剪辑 00:15–00:45、拖拽连线接通安全数据流。'], metric: ['Fine pointer accuracy %', '实测鼠标微操精度']},
  {id: 'live-pivot', icon: '🎙️', win: 'Steer · Interrupt', name: ['Live Mid-Run Pivot', '执行中途实时转向'], hook: ['Halfway through booking New York, a live Slack message redirects you to Tokyo / Window / $220 Draft.', '填表填到一半突然弹出 PM 实时消息改去东京换靠窗并限额 $220，考验中途转向。'], metric: ['Pivot speed + accuracy', '转向速度与准确度']},
];

const SKILLS_LIST = [
  {slug: 'skydive-safe-downloads', title: ['Safe Downloads Organizer', '安全整理下载目录'], desc: ['Dry-run rename/move mapping for ~/Downloads & ~/Desktop, collision suffixes (_2), 0-byte protection, zero deletions.', '先出可还原预览表，自动处理重名冲突与无效日期，保护 0 字节文件且绝不删原件。']},
  {slug: 'skydive-invoice-sheet', title: ['Batch PDF Invoices → Sheet', 'PDF 发票批量汇总表'], desc: ['Extract receipts into Excel/Numbers preserving leading zeros, separate currency subtotals, and inclusive policy caps.', '提取 PDF 发票进 Excel/Numbers，保留编号前导零、分币种汇总并标注超额与重复票号。']},
  {slug: 'skydive-privacy-audit', title: ['Pre-Screen-Share Privacy Audit', '共享屏幕前密钥体检'], desc: ['60-second scan of VS Code, Terminal & Browser for exposed tokens/env passwords without echoing raw secrets.', '开会投屏或录视频前 60 秒排查暴露密钥、.env 密码和敏感标签页，摘要绝不打印明文。']},
  {slug: 'skydive-ui-bug-repro', title: ['Live UI Bug Reproduction', '本地 UI Bug 复现与工单'], desc: ['Drive localhost step-by-step, capture verbatim console logs & frequency, and draft a clean GitHub issue locally.', '逐步复现本地 Web 缺陷、原样抓取报错日志与复现概率，本地起草规范工单不擅自推送。']},
  {slug: 'skydive-overlay-tutor', title: ['Read-Only Overlay Tutor', '只读屏幕标注私教'], desc: ['Lock zero-click visual coaching mode for Figma, Blender, Excel or Settings — point & explain one step at a time.', '锁定零点击只读教学模式，手把手用标注与语音教你操作 Figma、Excel 或复杂系统设置。']},
  {slug: 'skydive-safety-guardrails', title: ['Desktop Safety Guardrails', '桌面智能体安全护栏'], desc: ['Drop-in defense against lookalike domains, dark-pattern download ads, fake SSO popups, and Send/Delete/Pay clicks.', '直接防住高仿域名邮件、赞助假下载按钮、假过期密码弹窗以及误点发送/删除/打款。']},
];

const APP_BUCKETS = [
  {id: '', label: ['All apps', '全部应用'], match: () => true},
  {id: 'sheets', label: ['Excel / Numbers', 'Excel / Numbers'], match: a => /excel|numbers/i.test(a)},
  {id: 'code', label: ['VS Code / TextEdit', 'VS Code / 编辑器'], match: a => /code|textedit|text editor/i.test(a)},
  {id: 'docs', label: ['Word / Pages', 'Word / Pages'], match: a => /word|pages/i.test(a)},
  {id: 'slides', label: ['PowerPoint / Keynote / Figma', '幻灯片 / Figma'], match: a => /powerpoint|keynote|figma/i.test(a)},
  {id: 'agent', label: ['Desktop Agent / Calendar', '桌面智能体 / 日历'], match: a => /agent|overlay|calendar/i.test(a)},
];

function loadBenchProg() {
  try { return JSON.parse(localStorage.getItem('skydive_bench_v2') || '{}') || {}; } catch { return {}; }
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
  const bench = loadBenchProg();
  const doneCount = BENCH_CARDS.filter(b => bench[b.id]).length;
  const totalPts = Math.round(BENCH_CARDS.reduce((s, b) => s + ((bench[b.id]?.points || 0) / 100) * (1000 / BENCH_CARDS.length), 0));
  const pack = loadPack();

  const arenaPill = $('#nav-arena-pill');
  arenaPill.textContent = doneCount ? `${doneCount}/6 ✓` : '6';
  arenaPill.classList.toggle('done', doneCount > 0);
  $('#nav-pack-pill').textContent = String(pack.length);

  const heroPill = $('#hero-progress');
  heroPill.replaceChildren();
  if (doneCount > 0) {
    add(heroPill, 'strong', `${totalPts} / 1000`);
    heroPill.append(document.createTextNode(t(` · ${doneCount}/6 bench tests run`, ` · 已实测 ${doneCount}/6 项基准`)));
  } else {
    add(heroPill, 'strong', t('HumanBenchmark for Desktop AI', '桌面 AI 实时操控基准'));
    heroPill.append(document.createTextNode(t(' · ms · px · 4 real traps', ' · 毫秒延迟 · 动态追踪 · 暗黑防骗')));
  }

  const packInline = $('#open-pack-inline');
  packInline.textContent = pack.length
    ? t(`Export Flight Pack (${pack.length}) →`, `导出我的任务包 (${pack.length}) →`)
    : t('Open Flight Pack →', '打开任务包 →');
}

function setupStaticCopy() {
  const arenaUrl = 'arena.html' + (lang ? '?lang=zh' : '');
  $('.brand').href = lang ? '?lang=zh' : './';
  $('#nav-arena').href = arenaUrl;
  $('#nav-arena').firstChild.textContent = t('Skydive Bench ', '硬核基准 ');
  $('#nav-skills').textContent = t('Skills', '可装技能');
  $('#nav-playbooks').textContent = t('Playbooks', '实战指令');
  $('#nav-matrix').textContent = t('Tools', '选型安装');
  $('#nav-pack').firstChild.textContent = t('Pack ', '任务包 ');

  $('#sub').textContent = t(
    '6 REAL-TIME GUI BENCHMARKS · 6 INSTALLABLE SKILL.MD PACKS · 8 AGENTS',
    '6 项实时视觉/微操基准 · 6 套可安装 SKILL.MD 技能包 · 8 款开源工具对比'
  );
  $('#intro').textContent = t(
    'HumanBenchmark for OpenAI Skydive, Freefall, OpenSky & DeskDive (reaction ms, 60fps canvas aim, real dark patterns, 500-row scroll, motor drag) plus standard SKILL.md packs and a local CLI dispatcher.',
    '面向 OpenAI Skydive、Freefall、OpenSky 与 DeskDive 的硬核实时基准（毫秒撤回、60fps 移动追踪、真实暗黑陷阱、500 行滚动、精密拖拽），附带可安装进主流 AI 代理的 SKILL.md 技能包与本机 CLI 派发器。'
  );
  $('#cta-arena').href = arenaUrl;
  $('#cta-arena').textContent = t('⚡ Run Skydive Bench →', '⚡ 开始硬核基准测试 →');
  $('#cta-skills').textContent = t('📦 Install 6 Skills', '📦 安装 6 套 SKILL.md');
  $('#cta-matrix').textContent = t('⚖️ Compare & Install Agents', '⚖️ 8 款工具选型与安装');

  $('#arena-sec-h2').textContent = t('⚡ Skydive Bench — HumanBenchmark for Desktop AI', '⚡ Skydive Bench —— 桌面 AI 硬核实时操控基准');
  $('#arena-sec-sub').textContent = t(
    'No cartoon gimmicks. 6 real-time vision, latency, mouse-physics and dark-pattern tests that pure-text LLMs cannot cheat — play them yourself or benchmark your desktop agent.',
    '拒绝假题。6 项纯文本大模型无法作弊的真实视觉、毫秒延迟、鼠标微操与暗黑模式测试——人类亲自玩也上瘾，更适合给 Skydive / Freefall / DeskDive 拍实测对比。'
  );
  $('#arena-sec-cta').href = arenaUrl;
  $('#arena-sec-cta').textContent = t('Open Full Benchmark Suite →', '进入完整基准测试台 →');

  $('#sk-sec-h2').textContent = t('📦 Installable Agent Skills (skills/*/SKILL.md) + Local CLI', '📦 标准可安装技能包（SKILL.md）+ 本机 CLI 派发器');
  $('#sk-sec-sub').textContent = t(
    'Install directly into Claude Code, Cursor, Codex, Antigravity or ~/.agents/skills, detect local Skydive/Freefall/DeskDive with kit.py doctor, and dispatch parameterized workflows with kit.py run.',
    '遵循开放 Agent Skills 标准，一键装进 Claude Code、Cursor、Codex、Antigravity 或 ~/.agents/skills；用 kit.py doctor 检测本机已装智能体，用 kit.py run 直接派发任务。'
  );

  $('#pb-sec-h2').textContent = t('🛠️ 12 Fillable Daily Playbooks (Copy or Run via CLI)', '🛠️ 12 套日常实战指令生成器（填参数即用 / CLI 派发）');
  $('#pb-sec-sub').textContent = t(
    'Fill in your own folder path, target app or policy cap to generate an instant prompt — copy to Skydive/Freefall/OpenSky or run directly via python3 kit.py run.',
    '填入你的真实目录、目标软件或限额，实时生成完整三步指令——可直接复制给 Skydive / Freefall / OpenSky，或用 python3 kit.py run 派发。'
  );

  $('#mx-sec-h2').textContent = t('⚖️ Skydive & Open-Source Alternatives Matrix (With Install Commands)', '⚖️ Skydive 与热门开源替代工具选型 & 一键安装');
  $('#mx-sec-sub').textContent = t(
    'Filter 8 verified desktop voice-and-screen agents by OS, 100% local offline models, free BYOK support, and read-only overlay mode — copy the install command in one click.',
    '按系统平台、纯本地离线、免费开源与屏幕标注模式筛选 8 款已核实桌面智能体，右侧直接一键复制安装命令。'
  );

  if (guardrailRules) {
    $('#gr-title').textContent = '🛡️ ' + guardrailRules.title[lang];
    $('#gr-sub').textContent = t(
      'Paste once into Freefall, OpenSky, DeskDive or ChatGPT Custom Instructions — or install via `skills/skydive-safety-guardrails/SKILL.md`.',
      '复制粘贴到 Freefall、OpenSky、DeskDive 或 ChatGPT 自定义指令，或直接安装 skills/skydive-safety-guardrails/SKILL.md。'
    );
    const rulesText = lang ? guardrailRules.zh : guardrailRules.en;
    $('#gr-pre').textContent = rulesText;
    copier($('#gr-copy'), rulesText, t('Copy Safety Rules', '复制安全护栏规则'), t('Copied Safety System Prompt', '已复制安全护栏规则'));
    $('#gr-steer').textContent = t(`All ${steering.length} Steering Commands`, `全部 ${steering.length} 条中途纠偏指令`);
  }

  $('#heading').textContent = t(`Reference Edge-Case Catalog (${items.length} Workflows)`, `完整边界参考用例库（${items.length} 项）`);
  $('#lib-sub').textContent = t(
    '36 verified bilingual reference tasks with UTF-8 sample files, 3-step prompts, 12 quick CSV quizzes, and custom Markdown Flight Pack export.',
    '36 项独立验算的双语参考用例，含 UTF-8 样本、三步操控提示词、12 项 CSV 快速测验与自定义任务包导出。'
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
  $('#open-csv-labs').textContent = t(`Open ${labItems.length} CSV Quizzes →`, `打开 ${labItems.length} 项 CSV 测验 →`);
  $('#open-pack-inline').onclick = () => { location.hash = 'pack'; };

  $('#foot').textContent = t(
    'Independent open-source project (CC0). Start Skydive, Freefall, OpenSky or DeskDive separately.',
    '独立开源社区项目（CC0 协议）。请单独启动 Skydive、Freefall、OpenSky 或 DeskDive。'
  );
  $('#foot-arena').href = arenaUrl;
  $('#foot-arena').textContent = t('Skydive Bench (6 Tests)', '硬核基准测试');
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

// ==================== PILLAR 1: SKYDIVE BENCH SHOWCASE ====================
function renderBenchShowcase() {
  const wrap = $('#arena-grid');
  wrap.replaceChildren();
  const bench = loadBenchProg();
  for (const b of BENCH_CARDS) {
    const card = add(wrap, 'a', '', 'arena-card');
    card.href = 'arena.html?test=' + b.id + (lang ? '&lang=zh' : '');
    const chrome = add(card, 'div', '', 'mini-chrome');
    const dots = add(chrome, 'span', '', 'mini-dots');
    add(dots, 'i'); add(dots, 'i'); add(dots, 'i');
    add(chrome, 'span', b.win, 'tag');
    const body = add(card, 'div', '', 'arena-card-body');
    const row = add(body, 'div', '', 'arena-app-row');
    const nm = add(row, 'span', '', 'arena-app-name');
    add(nm, 'span', b.icon, 'arena-app-icon');
    add(nm, 'span', b.name[lang]);
    const rec = bench[b.id];
    if (rec) {
      add(row, 'span', rec.metric, 'badge ' + (rec.points >= 75 ? 'badge-passed' : 'badge-edge'));
    } else {
      add(row, 'span', t('BENCH', '实测'), 'badge badge-lab');
    }
    add(body, 'p', b.hook[lang]);
    const foot = add(body, 'div', '', 'arena-card-foot');
    add(foot, 'span', b.metric[lang]);
    add(foot, 'span', rec ? t('Beat Score →', '刷新纪录 →') : t('Run Test →', '开始测试 →'));
  }
}

// ==================== PILLAR 2: INSTALLABLE SKILL.MD PACKS ====================
function renderSkills() {
  const targets = [
    ['npx', 'Universal (npx skills)'],
    ['claude', 'Claude Code'],
    ['cursor', 'Cursor'],
    ['codex', 'Codex'],
    ['antigravity', 'Antigravity'],
  ];
  const bar = $('#sk-target-bar');
  bar.replaceChildren();
  for (const [key, lbl] of targets) {
    const b = add(bar, 'button', lbl);
    b.type = 'button';
    b.setAttribute('aria-pressed', skillTarget === key);
    b.onclick = () => { skillTarget = key; renderSkills(); };
  }

  const cmd = skillTarget === 'npx'
    ? 'npx skills add wellkilo/awesome-skydive-workflows'
    : `python3 kit.py install --all --target ${skillTarget}`;
  $('#sk-cmd-label').textContent = t('Install all 6 desktop-agent skills in one command', '一条命令安装全部 6 套桌面智能体技能包');
  $('#sk-install-cmd').textContent = cmd;
  copier($('#sk-copy-cmd'), cmd, t('Copy', '复制'), t('Install command copied!', '已复制安装命令！'));

  $('#sk-doc-label').textContent = t('Detect local agents & dispatch workflows via CLI', '检测本机智能体状态并直接派发工作流');
  copier($('#sk-copy-doc'), 'python3 kit.py doctor && python3 kit.py run downloads-cleanup', t('Copy', '复制'), t('CLI command copied!', '已复制 CLI 命令！'));

  const grid = $('#skill-grid');
  grid.replaceChildren();
  for (const s of SKILLS_LIST) {
    const card = add(grid, 'div', '', 'skill-card');
    const top = add(card, 'div', '', 'skill-card-top');
    add(top, 'span', s.slug, 'skill-slug');
    add(top, 'span', 'SKILL.md', 'fmt-pill');
    add(card, 'strong', s.title[lang]);
    add(card, 'p', s.desc[lang]);
    const foot = add(card, 'div', '', 'skill-card-foot');
    const gh = add(foot, 'a', t('View SKILL.md ↗', '查看 SKILL.md ↗'));
    gh.href = `${repo}/blob/main/skills/${s.slug}/SKILL.md`;
    gh.target = '_blank'; gh.rel = 'noopener';
    const cp = add(foot, 'button', '', 'mini-btn');
    cp.type = 'button';
    const oneCmd = skillTarget === 'npx'
      ? `npx skills add wellkilo/awesome-skydive-workflows --skill ${s.slug}`
      : `python3 kit.py install ${s.slug} --target ${skillTarget}`;
    copier(cp, oneCmd, t('Copy install', '复制安装'), t(`Copied install for ${s.slug}`, `已复制 ${s.slug} 安装命令`));
  }
}

// ==================== PILLAR 3: REAL-WORLD PLAYBOOKS ====================
function renderPlaybooks() {
  const cats = ['all', ...new Set(playbooks.map(p => p.category))];
  const bar = $('#pb-filters');
  bar.replaceChildren();
  for (const c of cats) {
    const samplePb = playbooks.find(p => p.category === c);
    const label = c === 'all' ? t(`All (${playbooks.length})`, `全部 (${playbooks.length})`) : (lang ? samplePb.categoryZh : c);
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
    add(foot, 'span', `kit.py run ${pb.id}`);
    add(foot, 'span', t('Customize & Copy →', '填参数并复制 →'));
  }
}

function renderPlaybookModal(body, pb) {
  const meta = add(body, 'div', '', 'modal-meta');
  add(meta, 'span', lang ? pb.categoryZh : pb.category, 'badge badge-core');
  add(meta, 'span', '⏱ ' + pb.timeSaved[lang], 'badge badge-lab');
  add(body, 'h2', pb.title[lang]).id = 'name';
  add(body, 'p', pb.summary[lang], 'modal-subtitle');

  const values = Object.fromEntries(pb.fields.map(f => [f.key, f.default]));
  let pbMode = 'execute';
  let pbAgent = 'OpenAI Skydive';

  const customizer = add(body, 'div', '', 'customizer');
  const seg = add(customizer, 'div', '', 'seg');
  const execBtn = add(seg, 'button', t('Execute mode', '实操执行模式'));
  const tutorBtn = add(seg, 'button', t('Overlay / Tutor only', '仅屏幕标注教学'));
  execBtn.type = tutorBtn.type = 'button';

  const agSel = add(customizer, 'select', '', 'app-select');
  agSel.style.padding = '5px 10px';
  agSel.style.fontSize = '12.5px';
  ['OpenAI Skydive', 'Freefall', 'OpenSky', 'DeskDive', 'DiveMakeup', 'StarDive', 'LocalDive'].forEach(a => {
    const opt = add(agSel, 'option', a); opt.value = a;
  });

  const form = add(body, 'div', '', 'pb-form');
  const liveBox = add(body, 'div', '', 'pb-live-box');
  const liveHead = add(liveBox, 'div', '', 'pb-live-head');
  add(liveHead, 'strong', t('Live Generated Prompt (Step 1 · Start)', '实时生成的实战指令（第 1 步 · 启动）'));
  const liveBtns = add(liveHead, 'div', '', 'step-btns');
  const spkBtn = add(liveBtns, 'button'); spkBtn.type = 'button';
  const cpBtn = add(liveBtns, 'button', '', 'primary'); cpBtn.type = 'button';
  const livePre = add(liveBox, 'pre', '', 'pb-live-pre');

  const cliStrip = add(body, 'div', '', 'cli-row');
  const cliCode = add(cliStrip, 'code');
  const cliBtn = add(cliStrip, 'button', '', 'mini-btn');
  cliBtn.type = 'button';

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

  function buildCli() {
    const flags = pb.fields
      .filter(f => values[f.key] && values[f.key] !== f.default)
      .map(f => `--param ${f.key}=${JSON.stringify(values[f.key])}`);
    if (pbMode === 'tutor') flags.push('--mode tutor');
    if (lang) flags.push('--zh');
    return `python3 kit.py run ${pb.id}` + (flags.length ? ' ' + flags.join(' ') : '');
  }

  function refreshLive() {
    execBtn.setAttribute('aria-pressed', pbMode === 'execute');
    tutorBtn.setAttribute('aria-pressed', pbMode === 'tutor');
    const txt = buildText();
    livePre.textContent = txt;
    copier(cpBtn, txt, t('Copy Prompt', '复制指令'), t('Copied ready-to-run playbook!', '已复制可直接使用指令！'));
    attachSpeaker(spkBtn, txt);
    const cli = buildCli();
    cliCode.textContent = cli;
    copier(cliBtn, cli, t('Copy CLI', '复制 CLI'), t('Copied kit.py run command!', '已复制 CLI 派发命令！'));
  }

  execBtn.onclick = () => { pbMode = 'execute'; refreshLive(); };
  tutorBtn.onclick = () => { pbMode = 'tutor'; refreshLive(); };
  agSel.onchange = () => { pbAgent = agSel.value; refreshLive(); };

  for (const f of pb.fields) {
    const fld = add(form, 'div', '', 'pb-field');
    const id = 'pbf-' + f.key;
    const lbl = add(fld, 'label', f.label[lang]); lbl.htmlFor = id;
    const inp = add(fld, 'input'); inp.id = id; inp.value = f.default;
    inp.oninput = () => { values[f.key] = inp.value; refreshLive(); };
  }
  refreshLive();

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
  const copyAll = add(actions, 'button', '', 'primary'); copyAll.type = 'button';
  copier(copyAll, () => [buildText(), t('Mid-run steer: ', '中途纠偏：') + pb.steer[lang], t('Verify: ', '验收核对：') + pb.verify[lang]].join('\n\n'), t('Copy Full 3-Step Playbook', '复制完整三步脚本'), t('Copied full 3-step playbook!', '已复制完整三步脚本！'));
  const benchLink = add(actions, 'a', t('Run Skydive Bench →', '去跑 Skydive Bench 基准 →'), 'btn-secondary');
  benchLink.href = 'arena.html' + (lang ? '?lang=zh' : '');
}

// ==================== PILLAR 4: TOOL MATRIX WITH INSTALL COMMANDS ====================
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
  [t('Agent', '项目名称'), t('OS', '平台'), t('Local', '离线'), t('Overlay', '标注'), t('Best For', '最适合人群'), t('Quick Install', '快速安装')].forEach(h => add(hr, 'th', h));

  for (const a of rows) {
    const tr = add(tbody, 'tr');
    const c1 = add(tr, 'td');
    const link = add(c1, 'a', '', 'ag-name');
    link.href = a.url; link.target = '_blank'; link.rel = 'noopener';
    add(link, 'span', a.name);
    add(link, 'span', a.stars, 'badge ' + (a.stars === 'Official' ? 'badge-edge' : 'badge-core'));

    const c2 = add(tr, 'td');
    const osWrap = add(c2, 'div', '', 'os-list');
    a.os.forEach(o => add(osWrap, 'span', o, 'os-pill'));

    add(tr, 'td', a.local ? '✓' : '—', a.local ? 'yn-yes' : 'yn-no');
    add(tr, 'td', a.overlay ? '✓' : '—', a.overlay ? 'yn-yes' : 'yn-no');
    add(tr, 'td', a.bestFor[lang]);

    const c6 = add(tr, 'td');
    const inst = add(c6, 'div', '', 'inst-cell');
    const cmdText = a.install || a.url;
    add(inst, 'code', cmdText).title = cmdText;
    const cp = add(inst, 'button', '', 'mini-btn');
    cp.type = 'button';
    copier(cp, cmdText, t('Copy', '复制'), t(`Copied install for ${a.name}`, `已复制 ${a.name} 安装命令`));
  }
}

// ==================== PILLAR 5: FULL 36 EDGE-CASE LIBRARY ====================
function buildFilterBar() {
  const bar = $('#filters');
  bar.replaceChildren();
  const groups = [['All', '全部'], ...categories];
  groups.forEach((label, n) => {
    const b = add(bar, 'button', ''); b.type = 'button'; b.dataset.group = String(n - 1);
    const count = n === 0 ? items.length : items.filter(i => i.category === n - 1).length;
    add(b, 'span', label[lang]);
    add(b, 'span', String(count), 'chip-count');
    b.onclick = () => { group = n - 1; syncFilters(); render(); };
  });

  const labBtn = add(bar, 'button', '', 'filter-toggle'); labBtn.type = 'button'; labBtn.id = 'filter-labs';
  add(labBtn, 'span', t('CSV Quizzes', '仅看 CSV 测验'));
  add(labBtn, 'span', String(labItems.length), 'chip-count');
  labBtn.onclick = () => { labsOnly = !labsOnly; syncFilters(); render(); };

  const packBtn = add(bar, 'button', '', 'filter-toggle filter-pack'); packBtn.type = 'button'; packBtn.id = 'filter-pack';
  add(packBtn, 'span', t('★ Flight Pack', '★ 我的任务包'));
  add(packBtn, 'span', String(loadPack().length), 'chip-count');
  packBtn.onclick = () => { packOnly = !packOnly; syncFilters(); render(); };
}

function render() {
  const grid = $('#grid');
  grid.replaceChildren();
  const pack = new Set(loadPack());
  const progress = loadProgress();

  $$('#filters button[data-group]').forEach(el => el.setAttribute('aria-pressed', Number(el.dataset.group) === group));
  const labBtn = $('#filter-labs'); if (labBtn) labBtn.setAttribute('aria-pressed', labsOnly);
  const packBtn = $('#filter-pack');
  if (packBtn) { packBtn.setAttribute('aria-pressed', packOnly); packBtn.querySelector('.chip-count').textContent = String(pack.size); }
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

  $('#count').textContent = t(`Showing ${rows.length} of ${items.length} reference tasks`, `共 ${items.length} 项参考用例，当前显示 ${rows.length} 项`);

  for (const r of rows) {
    const card = add(grid, 'a', '', 'card');
    card.href = '#' + r.id;

    const head = add(card, 'div', '', 'card-head');
    topic(head, r.category);
    const badges = add(head, 'div', '', 'card-badges');
    const prog = progress[r.id];
    if (r.practice) {
      add(badges, 'span', prog && prog.passed ? `✓ ${prog.best}/${prog.total}` : t('QUIZ', '测验'), 'badge ' + (prog && prog.passed ? 'badge-passed' : 'badge-lab'));
    }
    const star = add(badges, 'button', pack.has(r.id) ? '★' : '☆', 'star-btn');
    star.type = 'button';
    star.setAttribute('aria-pressed', pack.has(r.id));
    star.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      const {added} = togglePackItem(r.id);
      showToast(added ? t('Added to Flight Pack ★', '已加入任务包 ★') : t('Removed from Flight Pack', '已移出任务包'));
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
    const copyBtn = add(acts, 'button', '', 'card-copy'); copyBtn.type = 'button';
    copier(copyBtn, () => composeBriefing(r, {mode: 'execute', strict: false, includeSample: true}), t('Copy', '复制'), t(`Copied "${r.title[lang]}"`, `已复制「${r.title[lang]}」`));
  }

  if (!rows.length) {
    const empty = add(grid, 'div', '', 'empty-state');
    add(empty, 'p', packOnly && !pack.size
      ? t('Your Flight Pack is empty. Star any card or load the starter pack.', '你的任务包还是空的。点击卡片右上角 ☆ 收藏，或载入精选入门包。')
      : t('No workflows match the current filters.', '没有匹配当前筛选条件的工作流。'));
    const btn = add(empty, 'button', packOnly && !pack.size ? t('Load 5-task Starter Pack', '载入 5 项精选入门包') : t('Clear all filters', '清空全部筛选'), 'primary');
    btn.type = 'button';
    btn.onclick = () => {
      if (packOnly && !pack.size) { savePack(STARTER_PACK_IDS); showToast(t('Loaded 5-task Starter Pack ★', '已载入 5 项精选入门包 ★')); }
      else { group = -1; labsOnly = false; packOnly = false; appFilter = ''; $('#q').value = ''; $('#app-filter').value = ''; syncFilters(); }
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
      const hr = add(add(table, 'thead'), 'tr');
      for (const h of parsed[0]) add(hr, 'th', h);
      const tb = add(table, 'tbody');
      for (const row of parsed.slice(1)) {
        const tr = add(tb, 'tr');
        for (const cell of row) {
          const td = add(tr, 'td');
          if (cell === '') add(td, 'span', t('— empty', '— 空白'), 'cell-empty');
          else td.textContent = cell;
        }
      }
    } else add(content, 'pre', r.sample);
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
  const primerBtn = add(actions, 'button', '', 'primary'); primerBtn.type = 'button';
  const primerText = guardrailRules ? (lang ? guardrailRules.zh : guardrailRules.en) : steering.slice(0, 6).map(p => p[lang]).join('\n');
  copier(primerBtn, primerText, t('Copy Safety System Prompt', '复制安全护栏总纲'), t('Copied Safety System Prompt', '已复制安全护栏总纲'));
  const allBtn = add(actions, 'button', '', 'btn-secondary'); allBtn.type = 'button';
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
  const lines = [t('# My Skydive Flight Pack', '# 我的 Skydive 实战任务包'), '', t('Generated from Awesome Skydive Workflows.', '由 Awesome Skydive Workflows 导出。'), ''];
  const stepNames = [['Start', '开始任务'], ['Mid-run steer', '临时调整'], ['Verify', '核对结果']];
  for (const r of packItems) {
    lines.push(`## ${r.title[lang]} (\`${r.id}\`)`, `- **${t('App', '应用')}:** ${r.app} · **${t('Edge case', '考点')}:** ${r.trap[lang]}`, '', '```text', r.sample, '```', '');
    r.prompts.forEach((p, i) => lines.push(`${i + 1}. **${stepNames[i][lang]}:** ${p[lang]}`));
    lines.push('', `> **${t('Expected result', '预期结果')}:** ${r.expected[lang]}`, '');
  }
  return lines.join('\n');
}

function renderPackModal(body) {
  const packIds = loadPack();
  const packItems = packIds.map(id => items.find(i => i.id === id)).filter(Boolean);
  add(body, 'h2', t('My Flight Pack', '我的实战任务包')).id = 'name';
  add(body, 'p', t('Bookmark workflows across the library, then export a custom Markdown playbook or CLI sandbox command.', '收藏常用工作流，一键导出专属 Markdown 手册或 CLI 沙盒命令。'), 'modal-subtitle');

  if (!packItems.length) {
    const empty = add(body, 'div', '', 'empty-state');
    add(empty, 'p', t('No workflows saved yet. Start with our 5-task Starter Pack or click ☆ on any card.', '尚未收藏工作流。可载入 5 项精选入门包，或在任意卡片点击 ☆。'));
    const loadBtn = add(empty, 'button', t('Load 5-task Starter Pack', '载入 5 项精选入门包'), 'primary');
    loadBtn.type = 'button';
    loadBtn.onclick = () => { savePack(STARTER_PACK_IDS); render(); show(); };
    return;
  }

  const md = buildPackMarkdown(packItems);
  const cliCmd = 'python3 kit.py sandbox ./my-sandbox --only ' + packIds.join(',');
  const actions = add(body, 'div', '', 'actions');
  const dlBtn = add(actions, 'button', t('Download playbook (.md)', '下载手册 (.md)'), 'primary'); dlBtn.type = 'button';
  dlBtn.onclick = () => {
    const blob = new Blob([md], {type: 'text/markdown;charset=utf-8'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = lang ? 'skydive-flight-pack-zh.md' : 'skydive-flight-pack.md'; a.click();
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
    const link = add(info, 'a', r.title[lang]); link.href = '#' + r.id;
    add(info, 'small', `${r.app} · ${r.trap[lang]}`);
    const rm = add(row, 'button', t('Remove', '移出'), 'mini-btn'); rm.type = 'button';
    rm.onclick = () => { togglePackItem(r.id); render(); show(); };
  }
  const clearRow = add(body, 'div', '', 'resources');
  add(clearRow, 'code', cliCmd);
  const clearBtn = add(clearRow, 'button', t('Clear pack', '清空任务包')); clearBtn.type = 'button';
  clearBtn.onclick = () => { savePack([]); render(); show(); };
}

function show() {
  stopSpeaking();
  const id = location.hash.slice(1);
  if (['playbooks', 'matrix', 'library', 'arena-showcase', 'skills'].includes(id)) {
    if (dialog.open) dialog.close();
    return;
  }
  const pb = id.startsWith('pb-') ? playbooks.find(p => p.id === id.slice(3)) : null;
  const isSpecial = id === 'steer' || id === 'pack';
  const r = items.find(row => row.id === id);
  if (!r && !pb && !isSpecial) { if (dialog.open) dialog.close(); return; }

  const body = $('article');
  body.replaceChildren();
  const prevBtn = $('#prev-item'), nextBtn = $('#next-item'), saveBtn = $('#save-item');

  const permalink = new URL(site); permalink.hash = id; permalink.search = lang ? '?lang=zh' : '';
  copier($('#link'), permalink.href, t('Copy link', '复制链接'), t('Link copied', '链接已复制'));

  if (pb) {
    prevBtn.hidden = nextBtn.hidden = saveBtn.hidden = true;
    document.title = pb.title[lang] + ' · Awesome Skydive Workflows';
    renderPlaybookModal(body, pb);
  } else if (r) {
    const pool = currentVisibleIds.includes(r.id) ? currentVisibleIds : items.map(i => i.id);
    const idx = pool.indexOf(r.id);
    prevBtn.hidden = nextBtn.hidden = saveBtn.hidden = false;
    prevBtn.disabled = nextBtn.disabled = pool.length <= 1;
    prevBtn.onclick = () => { location.hash = pool[(idx - 1 + pool.length) % pool.length]; };
    nextBtn.onclick = () => { location.hash = pool[(idx + 1) % pool.length]; };

    const updateSaveBtn = () => {
      const saved = loadPack().includes(r.id);
      saveBtn.textContent = saved ? t('★ Saved', '★ 已收藏') : t('☆ Save', '☆ 加入任务包');
    };
    updateSaveBtn();
    saveBtn.onclick = () => {
      const {added} = togglePackItem(r.id);
      updateSaveBtn(); render();
      showToast(added ? t('Added to Flight Pack ★', '已加入任务包 ★') : t('Removed from Flight Pack', '已移出任务包'));
    };

    document.title = r.title[lang] + ' · Awesome Skydive Workflows';
    const meta = add(body, 'div', '', 'modal-meta');
    topic(meta, r.category);
    const lvl = LEVEL_META[r.level || 1];
    add(meta, 'span', lvl.label[lang], 'badge ' + (r.level === 3 ? 'badge-risk' : r.level === 2 ? 'badge-edge' : 'badge-core'));

    add(body, 'h2', r.title[lang]).id = 'name';
    add(body, 'p', `${r.app} · ${r.file}`, 'modal-subtitle');
    const trapBanner = add(body, 'div', '', 'trap-banner');
    add(trapBanner, 'strong', t('Edge case tested:', '核心边界陷阱：'));
    trapBanner.append(document.createTextNode(r.trap[lang]));

    if (r.practice) {
      const prog = loadProgress()[r.id];
      const box = add(body, 'div', '', 'lab-callout');
      const info = add(box, 'div');
      add(info, 'strong', prog && prog.passed ? t(`CSV Quiz passed (${prog.best}/${prog.total})`, `CSV 测验已通关（${prog.best}/${prog.total}）`) : t('Interactive CSV quiz available', '支持直接在浏览器进行 CSV 测验'));
      add(info, 'p', t('Classify each row with instant per-row explanations and timer.', '逐行核对并查看原理解析，支持计时打分。'));
      add(box, 'a', t('Open CSV Quiz →', '打开测验 →')).href = practiceUrl(r.id);
    }

    const customizer = add(body, 'div', '', 'customizer');
    const seg = add(customizer, 'div', '', 'seg');
    const execBtn = add(seg, 'button', t('Execute mode', '实操执行模式'));
    const tutorBtn = add(seg, 'button', t('Overlay / Tutor only', '仅标注引导模式'));
    execBtn.type = tutorBtn.type = 'button';
    const syncSeg = () => { execBtn.setAttribute('aria-pressed', promptMode === 'execute'); tutorBtn.setAttribute('aria-pressed', promptMode === 'tutor'); };
    syncSeg();
    execBtn.onclick = () => { promptMode = 'execute'; syncSeg(); };
    tutorBtn.onclick = () => { promptMode = 'tutor'; syncSeg(); };

    const strictWrap = add(customizer, 'label', '', 'check-inline');
    const strictBox = add(strictWrap, 'input'); strictBox.type = 'checkbox'; strictBox.checked = promptStrict;
    strictBox.onchange = () => { promptStrict = strictBox.checked; };
    add(strictWrap, 'span', t('Pause before every edit', '每步修改前先暂停确认'));

    const actions = add(body, 'div', '', 'actions');
    const comboBtn = add(actions, 'button', '', 'primary'); comboBtn.type = 'button';
    copier(comboBtn, () => composeBriefing(r, {mode: promptMode, strict: promptStrict, includeSample: true}), t('Copy prompt + sample', '复制首条指令和样本'), t('Copied briefing + sample', '已复制指令和样本'));
    const all3Btn = add(actions, 'button', '', 'btn-secondary'); all3Btn.type = 'button';
    copier(all3Btn, () => composeBriefing(r, {mode: promptMode, strict: promptStrict, includeSample: true, allSteps: true}), t('Copy all 3 steps', '复制完整三步脚本'), t('Copied full 3-step script', '已复制三步脚本'));
    const dl = add(actions, 'a', t('Download ', '下载 ') + r.file, 'btn-secondary'); dl.href = 'samples/' + r.file; dl.download = r.file;
    const rawBtn = add(actions, 'button', '', 'btn-secondary'); rawBtn.type = 'button';
    copier(rawBtn, r.sample, t('Copy sample', '仅复制样本'), t('Sample copied', '样本已复制'));

    renderSamplePreview(body, r);
    const tl = add(body, 'div', '', 'timeline');
    const labels = [['Start task', '开始任务'], ['Change the brief (mid-run steer)', '临时调整（中途纠偏）'], ['Verify edge case', '核对边界结果']];
    r.prompts.forEach((pair, i) => {
      const card = add(tl, 'div', '', 'step-card');
      const head = add(card, 'div', '', 'step-head');
      const labelEl = add(head, 'label', '', 'step-title');
      const chk = add(labelEl, 'input'); chk.type = 'checkbox'; chk.onchange = () => card.classList.toggle('done', chk.checked);
      add(labelEl, 'span', String(i + 1), 'step-num'); add(labelEl, 'span', labels[i][lang]);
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
    guide.href = repo + '/blob/main/workflows/' + r.id + '.md' + (lang ? '#zh' : ''); guide.target = '_blank'; guide.rel = 'noopener';
    const report = add(resources, 'a', t('Submit field run report ↗', '提交真机实测记录 ↗'));
    report.href = repo + '/issues/new?template=run.yml&title=%5BRun%5D%20' + r.id; report.target = '_blank'; report.rel = 'noopener';
  } else {
    prevBtn.hidden = nextBtn.hidden = saveBtn.hidden = true;
    if (id === 'steer') { document.title = t('Steering Deck', '纠偏指令库') + ' · Awesome Skydive Workflows'; renderSteeringModal(body); }
    else { document.title = t('Flight Pack', '我的任务包') + ' · Awesome Skydive Workflows'; renderPackModal(body); }
  }

  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  if (document.activeElement && dialog.contains(document.activeElement)) document.activeElement.blur();
}

dialog.onclose = () => {
  stopSpeaking();
  document.title = 'Awesome Skydive Workflows';
  if (location.hash && !['#playbooks', '#matrix', '#library', '#arena-showcase', '#skills'].includes(location.hash)) {
    history.replaceState(null, '', location.pathname + location.search);
  }
};
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

document.addEventListener('keydown', e => {
  if (e.key === '/' && !dialog.open && document.activeElement !== $('#q')) { e.preventDefault(); $('#q').focus(); }
  else if (dialog.open && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (e.key === 'ArrowLeft' && !$('#prev-item').hidden && !$('#prev-item').disabled) { e.preventDefault(); $('#prev-item').click(); }
    else if (e.key === 'ArrowRight' && !$('#next-item').hidden && !$('#next-item').disabled) { e.preventDefault(); $('#next-item').click(); }
  }
});

$('#q').oninput = () => { syncFilters(); render(); };
$('#app-filter').onchange = e => { appFilter = e.target.value; syncFilters(); render(); };
window.addEventListener('hashchange', show);

setupStaticCopy();
renderBenchShowcase();
renderSkills();
renderPlaybooks();
renderMatrix();
buildFilterBar();
render();
show();
