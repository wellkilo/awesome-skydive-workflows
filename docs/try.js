'use strict';
const exercises = items.filter(item => item.practice);
const task = new URLSearchParams(location.search).get('task');
const current = exercises.find(item => item.id === task) || exercises[0];
const {rows, choices, answers, reasons, columns, name, question, rule} = current.practice;
const choiceEntries = Object.entries(choices);
const selected = new Map();
let checked = false;
let activeRowIdx = 0;

const RUNNERS = ['Human', 'OpenAI Skydive', 'Freefall', 'OpenSky', 'DeskDive', 'Other Agent'];
let runner = 'Human';
try {
  const savedRunner = sessionStorage.getItem('skydive_runner');
  if (savedRunner && RUNNERS.includes(savedRunner)) runner = savedRunner;
} catch {}

// Precision timer for benchmarking humans or AI agents
let timerStartedAt = null;
let elapsedMs = 0;
let timerInterval = null;

function updateTimerUI() {
  const ms = timerStartedAt ? elapsedMs + (performance.now() - timerStartedAt) : elapsedMs;
  $('#timer-display').textContent = formatDuration(ms);
  const btn = $('#timer-btn');
  btn.disabled = checked;
  btn.textContent = checked
    ? t('Done', '已停表')
    : timerStartedAt
      ? t('Pause', '暂停')
      : (elapsedMs > 0 ? t('Resume', '继续') : t('▶ Start timer', '▶ 开始计时'));
}

function startTimer() {
  if (timerStartedAt || checked) return;
  timerStartedAt = performance.now();
  clearInterval(timerInterval);
  timerInterval = setInterval(updateTimerUI, 100);
  updateTimerUI();
}

function stopTimer() {
  if (timerStartedAt) {
    elapsedMs += performance.now() - timerStartedAt;
    timerStartedAt = null;
  }
  clearInterval(timerInterval);
  timerInterval = null;
  updateTimerUI();
}

function resetTimer() {
  stopTimer();
  elapsedMs = 0;
  updateTimerUI();
}

function shareUrl() {
  return site + practiceUrl(current.id);
}

function instructions() {
  const target = runner === 'Human' ? t('OpenAI Skydive or desktop agent', 'Skydive 或桌面智能体') : runner;
  return [
    t(`Work only in this visible browser benchmark (${target}).`, `只在当前可见的浏览器评测表中操作（${target}）。`),
    question[lang],
    rule[lang],
    t('Choose one label per row from the following options:', '每行选择以下标签之一：') + ' ' +
      Object.values(choices).map(pair => pair[lang]).join(t(', ', '、')) + '.',
    t('Stop before clicking Check answers. Do not open other pages or send anything.',
      '选完后停下留给我点击核对。不要打开其他页面，也不要发送任何内容。')
  ].join(t(' ', ''));
}

function pickNextExercise() {
  const prog = loadProgress();
  const curIdx = exercises.indexOf(current);
  for (let step = 1; step <= exercises.length; step++) {
    const candidate = exercises[(curIdx + step) % exercises.length];
    if (!prog[candidate.id] || !prog[candidate.id].passed) return candidate;
  }
  return exercises[(curIdx + 1) % exercises.length];
}

function updateArenaMeter() {
  const prog = loadProgress();
  const passed = exercises.filter(it => prog[it.id] && prog[it.id].passed).length;
  $('#arena-count').textContent = t(`${passed} / ${exercises.length} passed`, `已通关 ${passed} / ${exercises.length}`);
  $('#arena-fill').style.width = `${Math.round((passed / exercises.length) * 100)}%`;
}

function updateProgress() {
  $('#progress').textContent = selected.size + ' / ' + rows.length + t(' rows labeled', ' 行已选');
  $('#reset').disabled = !selected.size && elapsedMs === 0 && !timerStartedAt;
  $('#check').disabled = selected.size !== rows.length || checked;
}

function drawTable() {
  $('thead').replaceChildren();
  $('tbody').replaceChildren();
  const head = add($('thead'), 'tr');
  for (const pair of columns) add(head, 'th', pair[lang]).scope = 'col';
  add(head, 'th', t('Choose one per row', '每行选一项')).scope = 'col';

  rows.forEach((row, rIdx) => {
    const key = row[0];
    const tr = add($('tbody'), 'tr');
    if (!checked && rIdx === activeRowIdx) tr.classList.add('active-row');
    tr.onclick = () => {
      if (checked) return;
      activeRowIdx = rIdx;
      $$('tbody tr').forEach((el, i) => el.classList.toggle('active-row', i === activeRowIdx));
    };

    const label = row.map((value, i) => columns[i][lang] + ' ' + (value || t('missing', '缺失'))).join(' · ');
    row.forEach((value, i) => {
      const cell = add(tr, i ? 'td' : 'th');
      if (!i) cell.scope = 'row';
      cell.dataset.label = columns[i][lang];
      if (!value) {
        add(cell, 'span', t('— missing', '— 空白'), 'cell-empty');
        cell.setAttribute('aria-label', t('Missing', '缺失'));
      } else {
        cell.textContent = value;
      }
    });

    const cell = add(tr, 'td', '', 'decision');
    const group = add(cell, 'div', '', 'choices');
    group.dataset.cols = String(choiceEntries.length);
    group.setAttribute('role', 'radiogroup');
    group.setAttribute('aria-label', label);

    choiceEntries.forEach(([value, pair], cIdx) => {
      const option = add(group, 'label');
      const radio = add(option, 'input');
      radio.type = 'radio';
      radio.name = key;
      radio.value = value;
      radio.checked = selected.get(key) === value;
      radio.disabled = checked;
      radio.onchange = () => {
        startTimer();
        selected.set(key, value);
        activeRowIdx = Math.min(rows.length - 1, rIdx + 1);
        $$('tbody tr').forEach((el, i) => el.classList.toggle('active-row', i === activeRowIdx));
        updateProgress();
      };
      const pill = add(option, 'span');
      add(pill, 'em', String(cIdx + 1), 'choice-key');
      pill.append(document.createTextNode(pair[lang]));
    });

    if (checked) {
      const correct = selected.get(key) === answers[key];
      tr.className = correct ? 'right' : 'wrong';
      const fb = add(cell, 'div', '', 'row-feedback');
      add(fb, 'strong', correct
        ? t('✓ Correct', '✓ 正确')
        : t('✗ Expected: ', '✗ 应选：') + choices[answers[key]][lang]);
      if (reasons && reasons[key]) {
        add(fb, 'span', reasons[key][lang]);
      }
    }
  });
  updateProgress();
}

function showResult() {
  const count = rows.filter(([key]) => selected.get(key) === answers[key]).length;
  const pct = Math.round((count / rows.length) * 100);
  const squares = rows.map(([key]) => selected.get(key) === answers[key] ? '🟩' : '🟥').join('');
  const durationStr = formatDuration(elapsedMs);
  const passed = count === rows.length;

  saveProgress(current.id, {score: count, total: rows.length, passed, timeMs: elapsedMs, agent: runner});
  updateArenaMeter();
  renderTaskPills();

  $('#result-squares').textContent = squares;
  $('#score').textContent = `${count} / ${rows.length} (${pct}%) · ` + (passed
    ? t('Clean landing!', '完美着陆！')
    : t('Caught by an edge case', '触发了边界陷阱'));

  const stats = $('#result-stats');
  stats.replaceChildren();
  add(stats, 'span', runner, 'badge badge-core');
  add(stats, 'span', '⏱ ' + durationStr, 'badge badge-edge');
  if (passed) add(stats, 'span', t('PASSED', '已通关'), 'badge badge-passed');

  $('#why').textContent = current.expected[lang];
  const nextEx = pickNextExercise();
  $('#next').textContent = t('Next · ', '下一题 · ') + nextEx.practice.name[lang] + ' →';
  $('#next').href = practiceUrl(nextEx.id);
  $('#star').textContent = t('☆ Star on GitHub', '☆ 在 GitHub 收藏');

  const missed = rows
    .filter(([key]) => selected.get(key) !== answers[key])
    .map(([key]) => `${key} (picked ${selected.get(key)}, expected ${answers[key]})`);

  const scorecard = [
    `**Awesome Skydive Workflows · ${t('Browser Benchmark', '浏览器评测')}**`,
    `- **${t('Task', '题目')}:** ${name[lang]} (\`${current.id}\`)`,
    `- **${t('Runner', '测试对象')}:** ${runner} · **${t('Score', '得分')}:** ${count}/${rows.length} (${pct}%) ${squares} · **${t('Time', '用时')}:** ${durationStr}`,
    missed.length ? `- **${t('Missed', '错题')}:** ${missed.join(', ')}` : `- **${t('Missed', '错题')}:** ${t('None', '无')}`,
    shareUrl(),
  ].join('\n');
  copier($('#copy-score'), scorecard, t('Copy Markdown scorecard', '复制 Markdown 成绩单'), t('Benchmark scorecard copied', '已复制 Markdown 成绩单'));

  const issueUrl = new URL(repo + '/issues/new');
  issueUrl.searchParams.set('template', 'run.yml');
  issueUrl.searchParams.set('title', `[Run] ${current.id} (${runner} · ${count}/${rows.length})`);
  issueUrl.searchParams.set('workflow', current.id);
  issueUrl.searchParams.set('environment', `${runner} · Browser Benchmark Arena`);
  issueUrl.searchParams.set('result', passed ? 'Completed without intervention / 无需介入' : 'Partial result / 部分完成');
  issueUrl.searchParams.set('evidence', `${squares} ${count}/${rows.length} in ${durationStr}. ${missed.length ? 'Missed: ' + missed.join(', ') : 'All rows matched expected edge cases.'}`);
  $('#submit-run').href = issueUrl.href;
  $('#submit-run').textContent = t('Submit run to GitHub ↗', '提交成绩到 GitHub ↗');

  $('#result').hidden = false;
}

function renderTaskPills() {
  const prog = loadProgress();
  $('#tasks').replaceChildren();
  $('#tasks').setAttribute('aria-label', t('Exercises', '在线评测题目'));
  exercises.forEach((item, i) => {
    const link = add($('#tasks'), 'a');
    link.href = practiceUrl(item.id);
    const isPassed = prog[item.id] && prog[item.id].passed;
    if (isPassed) link.classList.add('passed');
    if (item === current) link.setAttribute('aria-current', 'page');
    add(link, 'span', isPassed ? '✓' : String(i + 1));
    add(link, 'b', item.practice.name[lang]);
  });
}

function renderRunners() {
  $('#runner-label').textContent = t('Benchmarking:', '当前测试对象:');
  const wrap = $('#runner-pills');
  wrap.replaceChildren();
  for (const nameOpt of RUNNERS) {
    const b = add(wrap, 'button', nameOpt === 'Human' ? t('Human', '人类亲测') : nameOpt === 'Other Agent' ? t('Other Agent', '其他智能体') : nameOpt);
    b.type = 'button';
    b.setAttribute('aria-pressed', runner === nameOpt);
    b.onclick = () => {
      runner = nameOpt;
      try { sessionStorage.setItem('skydive_runner', runner); } catch {}
      renderRunners();
      refreshPromptActions();
    };
  }
}

function refreshPromptActions() {
  const promptText = instructions();
  copier(
    $('#copy'),
    promptText,
    runner === 'Human' ? t('Copy agent prompt', '复制给智能体的指令') : t(`Copy prompt for ${runner}`, `复制给 ${runner} 的指令`),
    t('Benchmark prompt copied', '已复制评测操作指令')
  );
  attachSpeaker($('#speak'), promptText);
  $('#prompt-preview').textContent = promptText;
}

function renderExercise() {
  stopSpeaking();
  const home = 'index.html' + t('', '?lang=zh');
  document.title = name[lang] + ' · Awesome Skydive Workflows';
  $('.brand').href = $('#back').href = $('#nav-home').href = home;
  if ($('#nav-arena')) {
    $('#nav-arena').href = 'arena.html' + t('', '?lang=zh');
    $('#nav-arena').textContent = t('Skydive Bench', '硬核基准测试');
  }
  $('#nav-home').href = home + '#studio';
  $('#nav-home').textContent = t('Prompt Studio', '指令与技能工坊');
  $('#nav-steer').href = home + '#steer';
  $('#nav-steer').textContent = t('Steering', '纠偏指令');
  $('#back').textContent = t('← All workflows', '← 全部工作流');
  copier($('#share'), shareUrl(), t('Copy link', '复制链接'), t('Exercise link copied', '练习链接已复制'));

  updateArenaMeter();
  renderTaskPills();

  const badges = $('#task-badges');
  badges.replaceChildren();
  const catRow = add(badges, 'div', '', 'top');
  const [tone, tint, dtone, dtint] = CAT_COLORS[current.category % CAT_COLORS.length];
  catRow.style.setProperty('--tone', tone);
  catRow.style.setProperty('--tint', tint);
  catRow.style.setProperty('--dtone', dtone);
  catRow.style.setProperty('--dtint', dtint);
  const ic = add(catRow, 'b');
  ic.innerHTML = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="' + CAT_PATHS[current.category % CAT_PATHS.length] + '"/></svg>';
  add(catRow, 'span', categories[current.category][lang], 'tag');
  const lvl = LEVEL_META[current.level || 1];
  add(badges, 'span', lvl.label[lang], 'badge ' + (current.level === 3 ? 'badge-risk' : current.level === 2 ? 'badge-edge' : 'badge-core'));

  $('h1').textContent = question[lang];
  $('#rule').textContent = rule[lang];
  $('#how').textContent = t('Try it yourself or benchmark a desktop agent', '亲自挑战，或给桌面智能体计时实测');
  $('#note').textContent = t(
    'Pick a label per row (keys 1–4). To test Skydive, Freefall or OpenSky, copy the prompt and hit Start timer.',
    '每行选一项（支持数字键 1–4 快速选择）。测试 Skydive、Freefall 或 OpenSky 时，复制指令并点击开始计时。'
  );
  renderRunners();
  refreshPromptActions();

  const previewBtn = $('#toggle-prompt');
  previewBtn.textContent = $('#prompt-preview').hidden ? t('Preview prompt', '查看指令原文') : t('Hide prompt', '收起指令');
  previewBtn.onclick = () => {
    $('#prompt-preview').hidden = !$('#prompt-preview').hidden;
    previewBtn.textContent = $('#prompt-preview').hidden ? t('Preview prompt', '查看指令原文') : t('Hide prompt', '收起指令');
  };

  $('#kbd-hint').textContent = t('Keys 1–4 pick · ↑/↓ row · Enter check', '快捷键：1–4 选择 · ↑/↓ 切行 · Enter 核对');
  $('#reset').textContent = t('Start over', '重新开始');
  $('#check').textContent = checked ? t('Checked ✓', '已核对 ✓') : t('Check answers', '核对答案');
  $('#guide').href = home + '#' + current.id;
  $('#guide').textContent = t('Open full 3-step desktop guide →', '打开完整三步桌面指南 →');
  $('#privacy').textContent = t(
    'Fictional data. Scores and progress are saved only in your browser localStorage.',
    '样本为虚构数据。所有选项与通关记录仅保存在本地浏览器，不上传服务器。'
  );

  updateTimerUI();
  drawTable();
  if (checked) showResult();
}

$('#timer-btn').onclick = () => {
  if (checked) return;
  timerStartedAt ? stopTimer() : startTimer();
};

$('#lang').onclick = () => {
  lang = 1 - lang;
  history.replaceState(null, '', practiceUrl(current.id));
  localizeHeader();
  renderExercise();
};

$('#reset').onclick = () => {
  selected.clear();
  checked = false;
  activeRowIdx = 0;
  resetTimer();
  $('#result').hidden = true;
  renderExercise();
  const firstInput = $('tbody input');
  if (firstInput) firstInput.focus();
};

$('#check').onclick = () => {
  if (selected.size !== rows.length || checked) return;
  stopTimer();
  checked = true;
  renderExercise();
  $('#result').focus();
};

document.addEventListener('keydown', e => {
  if (checked || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.type === 'search')) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeRowIdx = Math.min(rows.length - 1, activeRowIdx + 1);
    $$('tbody tr').forEach((el, i) => el.classList.toggle('active-row', i === activeRowIdx));
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeRowIdx = Math.max(0, activeRowIdx - 1);
    $$('tbody tr').forEach((el, i) => el.classList.toggle('active-row', i === activeRowIdx));
  } else if (/^[1-4]$/.test(e.key)) {
    const idx = Number(e.key) - 1;
    if (idx < choiceEntries.length) {
      const rowKey = rows[activeRowIdx][0];
      const val = choiceEntries[idx][0];
      startTimer();
      selected.set(rowKey, val);
      const radio = document.querySelector(`input[name="${CSS.escape(rowKey)}"][value="${CSS.escape(val)}"]`);
      if (radio) radio.checked = true;
      activeRowIdx = Math.min(rows.length - 1, activeRowIdx + 1);
      $$('tbody tr').forEach((el, i) => el.classList.toggle('active-row', i === activeRowIdx));
      updateProgress();
    }
  } else if (e.key === 'Enter' && selected.size === rows.length) {
    e.preventDefault();
    $('#check').click();
  }
});

renderExercise();
