'use strict';
const dialog = $('dialog');
const params = new URLSearchParams(location.search);
const categoryKeys = categories.map(([name]) => name.toLowerCase());
let group = categoryKeys.indexOf(params.get('category'));
$('#q').value = params.get('q') || '';

function syncFilters() {
  const url = new URL(location.href);
  const q = $('#q').value.trim();
  if(q) url.searchParams.set('q', q);
  else url.searchParams.delete('q');
  if(group !== -1) url.searchParams.set('category', categoryKeys[group]);
  else url.searchParams.delete('category');
  history.replaceState(null,'',url);
}
const number = items.length * 3 + steering.length;
const colors = [
  ['#107550','#def6ed'],['#3457c1','#e8eeff'],['#7946b2','#f2e9ff'],
  ['#9b5506','#fff0cd'],['#a63757','#ffe7ef'],['#106879','#dcf3fa']
];
const paths = [
  'M3 4h18v16H3z M3 10h18M3 15h18M10 10v10',
  'M5 2h10l4 4v16H5zM9 10h6M9 14h6M9 18h3',
  'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  'M4 16L16 4l4 4L8 20H4zM13 7l4 4',
  'M2 5h8l2 3h10v12H2zM2 11h20'
];
function topic(parent, n) {
  const row = add(parent,'div','','top');
  row.style.setProperty('--tone',colors[n][0]);
  row.style.setProperty('--tint',colors[n][1]);
  const icon = add(row,'b');
  icon.innerHTML = '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[n]+'"/></svg>';
  add(row,'span',categories[n][lang],'tag');
}
$('#sub').textContent = t(items.length+' workflows · '+number+' prompts · EN / 中文',
  items.length+' 个工作流 · '+number+' 组提示词 · 中英双语');
$('#practice').href = practiceUrl('reconcile-orders');
if (lang) {
  $('#intro').textContent = '自己试做，或让 OpenAI Skydive 在浏览器里操作。核对结果后，还可以跟着指南在桌面应用里练习。';
  $('#practice').textContent = '在线试做 →';
  $('#start').textContent = '示例指南';
  $('#tips').textContent = '纠偏提示词';
}
$('#heading').textContent = t('Workflow library','工作流目录');
$('.brand').href = lang ? '?lang=zh' : './';
$('#guide-lang').textContent = $('#lang').textContent;
$('#guide-lang').onclick = $('#lang').onclick = () => {
  const url = new URL(location.href);
  url.searchParams.set('lang',lang ? 'en' : 'zh');
  location.href = url;
};
$('#q').placeholder = t('Search tasks or apps','搜索任务或应用');
$('#q').setAttribute('aria-label',$('#q').placeholder);
$('#state').textContent = t('All guides await Skydive field tests','全部工作流待 Skydive 实测');
$('#suggest').textContent = t('Suggest a workflow ↗','建议新工作流 ↗');
$('#foot').textContent = t('Independent community project. Start Skydive separately. Samples are fictional.',
  '独立社区项目。请单独启动 Skydive。示例数据均为虚构。');
$('#close').textContent = t('Close ×','关闭 ×');
$('#close').onclick = () => dialog.close();
dialog.onclose = () => { document.title = 'Awesome Skydive Workflows'; if(location.hash) history.replaceState(null,'',location.pathname+location.search); };
document.addEventListener('keydown',e=>{
  if (e.key==='/' && !dialog.open && document.activeElement!==$('#q')) {
    e.preventDefault();
    $('#q').focus();
  }
});
const groups = [['All','全部'],...categories];
groups.forEach((label,n)=>{
  const b = add($('#filters'),'button',label[lang]);
  b.onclick = () => {group=n-1; syncFilters(); render()};
});
function render() {
  const grid = $('#grid');
  grid.replaceChildren();
  [...$('#filters').children].forEach((el,i)=>el.setAttribute('aria-pressed',i===group+1));
  const query = $('#q').value.toLowerCase().trim().split(/\s+/);
  const rows = items.filter(r=>{
    const text = [r.title,r.id,r.file,r.app,categories[r.category],r.prompts].flat(2).join(' ').toLowerCase();
    return (group===-1 || r.category===group) && query.every(word=>text.includes(word));
  });
  $('#count').textContent = t(rows.length+' of '+items.length+' workflows','共 '+items.length+' 项，当前 '+rows.length+' 项');
  for (const r of rows) {
    const card = add(grid,'a','','card');
    card.href = '#'+r.id;
    topic(card,r.category);
    add(card,'h3',r.title[lang]);
    add(card,'p',r.prompts[0][lang]);
    const bottom = add(card,'div',r.app,'bottom');
    add(bottom,'span',r.practice ? t('Browser exercise','可在线试做') : r.file.slice(-3).toUpperCase()+' ↗');
  }
  if (!rows.length) add(grid,'button',t('No matches. Clear filters','无匹配结果，清空筛选')).onclick=()=>{
    group=-1; $('#q').value=''; syncFilters(); render();
  };
}
$('#q').oninput = () => {syncFilters(); render()};
function show() {
  const id = location.hash.slice(1);
  const r = items.find(row=>row.id===id);
  if (!r && id!=='steer') { if(dialog.open) dialog.close(); return; }
  const body=$('article');
  body.replaceChildren();
  const permalink = new URL(site);
  permalink.hash = id;
  permalink.search = lang ? '?lang=zh' : '';
  copier($('#link'),permalink.href,t('Copy link','复制链接'));
  document.title = (r ? r.title[lang] : $('#tips').textContent)+' · Awesome Skydive Workflows';
  if(r) topic(body,r.category);
  add(body,'h2',r ? r.title[lang] : $('#tips').textContent).id='name';
  if(r){
    add(body,'p',r.app+' · '+t('Awaiting a Skydive run','待 Skydive 实测'));
    if (r.practice) add(body,'a',t('Try this in your browser →','在浏览器里试做 →'),'inline-practice').href=practiceUrl(r.id);
    const actions=add(body,'div','','actions');
    const download=add(actions,'a',t('Download ','下载 ')+r.file,'primary');
    download.href='samples/'+r.file;
    download.download=r.file;
    copier(add(actions,'button'),r.sample,t('Copy sample','复制样本'));
    const start = t('Use the fictional sample below in a new local draft. Keep original files unchanged. Do not upload, send or publish anything.',
                    '请用下面的虚构样本在本地新建草稿。保持原件不变，不要上传、发送或发布。');
    copier(add(actions,'button'),[start,r.prompts[0][lang],r.file+'\n'+r.sample].join('\n\n'),
      t('Copy first prompt + sample','复制首条指令和样本'));
    const sample=add(body,'details');
    add(sample,'summary',t('Preview sample','预览样本'));
    add(sample,'pre',r.sample);
    add(body,'p',t('Paste the first prompt with its sample or open a copy of the file and use the steps below. Give one instruction at a time. Do not send or publish anything.',
      '可以一起粘贴首条指令和样本，也可以打开样本副本，依次使用下方指令。不要发送或发布内容。'));
    if(r.id==='clean-contacts') add(body,'p',t('Import IDs as text to keep leading zeros.','将编号列按文本导入，保留前导零。'));
  }
  const labels=[['Start','开始任务'],['Change the brief','临时调整'],['Verify','核对结果']];
  (r ? r.prompts : steering).forEach((pair,i)=>{
    const line=add(body,'div',(i+1)+'. '+(r ? labels[i][lang] : t('Steer','纠偏')),'step');
    const btn=add(line,'button');
    copier(btn,pair[lang],t('Copy','复制'));
    add(body,'p',pair[lang]);
  });
  if(r){
    const result=add(body,'details');
    add(result,'summary',t('Show expected result','展开预期结果'));
    add(result,'p',r.expected[lang]);
    const resources=add(body,'div','','resources');
    const guide=add(resources,'a',t('Read on GitHub ↗','在 GitHub 阅读 ↗'));
    guide.href=repo+'/blob/main/workflows/'+r.id+'.md'+(lang?'#zh':'');
    guide.target='_blank';
    guide.rel='noopener';
    add(resources,'a',t('Report a run ↗','提交实测记录 ↗')).href=repo+'/issues/new?template=run.yml&title=%5BRun%5D%20'+r.id;
  }
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
window.addEventListener('hashchange',show);
render();
show();
