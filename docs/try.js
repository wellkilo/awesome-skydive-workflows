'use strict';
const exercises = items.filter(item => item.practice);
const task = new URLSearchParams(location.search).get('task');
const current = exercises.find(item => item.id === task) || exercises[0];
const next = exercises[(exercises.indexOf(current) + 1) % exercises.length];
const {rows, choices, answers, columns, name, question, rule} = current.practice;
const selected = new Map();
let checked = false;

// Share the hosted exercise even from an unzipped copy. Never include local paths or selections.
function shareUrl() {
  return site + practiceUrl(current.id);
}

function instructions() {
  return [
    t('Work only in the visible browser exercise.', '只操作当前浏览器中的练习。'),
    question[lang], rule[lang],
    t('Choose one label per row from the following options.', '每行选择下列标签之一。'),
    Object.values(choices).map(pair => pair[lang]).join(t(', ', '、')),
    t('Stop before checking the answers. Do not open other pages or send anything.',
      '选完后停下，留给我核对。不要打开其他页面，也不要发送任何内容。')
  ].join(t(' ', ''));
}

function updateProgress() {
  $('#progress').textContent = selected.size + ' / ' + rows.length + t(' labeled', ' 行已选');
  $('#reset').disabled = !selected.size;
  $('#check').disabled = selected.size !== rows.length || checked;
}

function drawTable() {
  $('thead').replaceChildren();
  $('tbody').replaceChildren();
  const head = add($('thead'),'tr');
  for (const pair of columns) add(head,'th',pair[lang]).scope = 'col';
  add(head,'th',t('Choose one per row','每行选一项')).scope = 'col';

  for (const row of rows) {
    const key = row[0];
    const tr = add($('tbody'),'tr');
    const label = row.map((value, i) => columns[i][lang] + ' ' + (value || t('missing','缺失'))).join(' · ');
    row.forEach((value, i) => {
      const cell = add(tr,i ? 'td' : 'th',value || '—');
      if (!i) cell.scope = 'row';
      cell.dataset.label = columns[i][lang];
      if (!value) cell.setAttribute('aria-label',t('Missing','缺失'));
    });

    const cell = add(tr,'td','','decision');
    const group = add(cell,'div','','choices');
    group.setAttribute('role','radiogroup');
    group.setAttribute('aria-label',label);
    for (const [value, pair] of Object.entries(choices)) {
      const option = add(group,'label');
      const radio = add(option,'input');
      radio.type = 'radio';
      radio.name = key;
      radio.value = value;
      radio.checked = selected.get(key) === value;
      radio.disabled = checked;
      radio.onchange = () => {
        selected.set(key,value);
        updateProgress();
      };
      add(option,'span',pair[lang]);
    }
    if (checked) {
      const correct = selected.get(key) === answers[key];
      tr.className = correct ? 'right' : 'wrong';
      add(cell,'strong',correct ? t('✓ Correct','✓ 正确') :
        t('Review → ','应选 → ') + choices[answers[key]][lang]);
    }
  }
  updateProgress();
}

function showResult() {
  const count = rows.filter(([key]) => selected.get(key) === answers[key]).length;
  const score = count + ' / ' + rows.length + t(' correct',' 行正确');
  $('#score').textContent = score;
  $('#why').textContent = current.expected[lang];
  $('#next').textContent = t('Next exercise · ','下一题 · ') + next.practice.name[lang] + ' →';
  $('#next').href = practiceUrl(next.id);
  $('#star').textContent = t('☆ Save the collection on GitHub','☆ 在 GitHub 收藏全部工作流');
  const summary = ['Awesome Skydive Workflows · ' + t('Browser exercise','浏览器练习'),
    name[lang] + ' · ' + score, shareUrl(), repo].join('\n');
  copier($('#copy-score'),summary,t('Copy result','复制结果'));
  $('#result').hidden = false;
}

function renderExercise() {
  const home = 'index.html' + t('','?lang=zh');
  document.title = name[lang] + ' · Awesome Skydive Workflows';
  $('.brand').href = $('#back').href = home;
  $('#back').textContent = t('← All workflows','← 全部工作流');
  copier($('#share'),shareUrl(),t('Copy exercise link','复制练习链接'));
  $('#tasks').replaceChildren();
  $('#tasks').setAttribute('aria-label',t('Exercises','练习'));
  exercises.forEach((item, i) => {
    const link = add($('#tasks'),'a');
    link.href = practiceUrl(item.id);
    if (item === current) link.setAttribute('aria-current','page');
    add(link,'span',String(i+1));
    add(link,'b',item.practice.name[lang]);
  });
  $('h1').textContent = question[lang];
  $('#rule').textContent = rule[lang];
  $('#how').textContent = t('Try it yourself or ask Skydive','自己试做，或让 Skydive 操作');
  $('#note').textContent = t('Pick a label in each row. To use Skydive, start it separately and paste the prompt.',
    '每行选一个标签。使用 Skydive 时，请单独启动它并粘贴指令。');
  copier($('#copy'),instructions(),t('Copy prompt','复制操作指令'));
  $('#reset').textContent = t('Start over','重新开始');
  $('#check').textContent = checked ? t('Checked','已核对') : t('Check answers','核对答案');
  $('#guide').href = home + '#' + current.id;
  $('#guide').textContent = t('Open the full desktop guide →','打开完整桌面练习 →');
  $('#privacy').textContent = t('Fictional data. This page checks your selections locally. The score only covers this exercise.',
    '样本为虚构数据。本页在浏览器内核对选项，得分仅对应本次练习。');
  drawTable();
  if (checked) showResult();
}

$('#lang').onclick = () => {
  lang = 1 - lang;
  history.replaceState(null,'',practiceUrl(current.id));
  localizeHeader();
  renderExercise();
};
$('#reset').onclick = () => {
  selected.clear();
  checked = false;
  $('#result').hidden = true;
  renderExercise();
  $('tbody input').focus();
};
$('#check').onclick = () => {
  if (selected.size !== rows.length || checked) return;
  checked = true;
  renderExercise();
  $('#result').focus();
};
renderExercise();
