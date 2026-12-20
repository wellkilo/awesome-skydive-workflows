'use strict';
const $ = s => document.querySelector(s);
const {items, categories, steering} = catalog;
const repo = 'https://github.com/wellkilo/awesome-skydive-workflows';
const site = 'https://wellkilo.github.io/awesome-skydive-workflows/';
let lang = Number(new URLSearchParams(location.search).get('lang') === 'zh');
const t = (en,zh) => lang ? zh : en;
const practiceUrl = id => 'try.html?task=' + encodeURIComponent(id) + (lang ? '&lang=zh' : '');
function add(parent, tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
}
function localizeHeader() {
  document.documentElement.lang = t('en','zh-CN');
  $('#lang').textContent = t('简体中文','English');
  $('.github').textContent = t('☆ Star on GitHub','☆ 在 GitHub 收藏');
}
localizeHeader();
function copier(btn, value, label) {
  btn.textContent = label;
  btn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent=t('Copied ✓','已复制 ✓');
      const handler = btn.onclick;
      setTimeout(()=>{ if(btn.onclick === handler) btn.textContent=label; },1600);
    } catch {
      // A single-line prompt would strip the line breaks from CSV samples.
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = value;
      field.setAttribute('aria-label',t('Copy the selected text','复制选中的文字'));
      btn.after(field);
      field.focus();
      field.select();
      field.onblur = () => field.remove();
    }
  };
}
