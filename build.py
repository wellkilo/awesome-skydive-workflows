"""Build the bilingual GitHub guides and static site data with Python 3.10+."""
import csv
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
WEB = 'https://wellkilo.github.io/awesome-skydive-workflows/'
REPO = 'https://github.com/wellkilo/awesome-skydive-workflows'
data = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))
items, categories, steering = data['items'], data['categories'], data['steering']
samples = ROOT / 'docs/samples'
guides = ROOT / 'workflows'
guides.mkdir(exist_ok=True)
seen = set()


def check_pair(pair):
    assert len(pair) == 2 and all(isinstance(s, str) and s.strip() for s in pair), pair


for row in items:
    slug = row['id']
    assert re.fullmatch('[a-z0-9-]+', slug) and slug not in seen, slug
    seen.add(slug)
    assert row['file'] in (slug+'.txt', slug+'.csv')
    assert row['app'] and 0 <= row['category'] < len(categories)
    sample = samples / row['file']
    row['sample'] = sample.read_text(encoding='utf8').strip()
    assert row['sample'] and '```' not in row['sample']
    if sample.suffix == '.csv':
        records = list(csv.reader(row['sample'].splitlines(), strict=True))
        assert len(records) > 1 and len(records[0]) > 1
        assert all(len(r) == len(records[0]) for r in records), slug
        assert all(not c.lstrip().startswith(('=', '+', '-', '@')) for r in records for c in r), slug
        if 'practice' in row:
            practice = row['practice']
            for pair in (practice['name'], practice['question'], practice['rule'],
                         *practice['columns'], *practice['choices'].values()):
                check_pair(pair)
            assert len(practice['columns']) == len(records[0]), slug
            keys = [record[0] for record in records[1:]]
            assert len(set(keys)) == len(keys) and set(keys) == practice['answers'].keys(), slug
            assert set(practice['answers'].values()) <= practice['choices'].keys(), slug
            practice['rows'] = records[1:]
    else:
        assert 'practice' not in row, slug
    assert len(row['prompts']) == 3
    for pair in [row['title'], row['expected'], *row['prompts']]:
        check_pair(pair)

for pair in categories + steering:
    check_pair(pair)
assert {p.name for p in samples.iterdir()} == {r['file'] for r in items}
assert all(any(r['category'] == n for r in items) for n in range(len(categories)))
prompts = [p for r in items for p in r['prompts']] + steering
for lang in (0, 1):
    assert len({p[lang] for p in prompts}) == len(prompts)
(ROOT / 'docs/data.js').write_text('const catalog = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf8')

for row in items:
    parts = []
    for zh in (0, 1):
        def tr(en, cn):
            return cn if zh else en
        url = WEB + ('?lang=zh' if zh else '') + '#' + row['id']
        dl = WEB+'samples/'+row['file']
        if zh:
            parts += ['<a id="zh"></a>']
        else:
            parts += ['[All workflows](../README.md) · [简体中文](#zh)']
        parts += ['# ' + row['title'][zh],
                  f"**{row['app']}** · " + tr('Awaiting a Skydive run','待 Skydive 实测'),
                  f"[{tr('Open guide','在线查看')}]({url}) · [{row['file']}]({dl}) · [GitHub](../docs/samples/{row['file']})",
                  tr('Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.',
                     '用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。')]
        if 'practice' in row:
            practice_url = WEB + 'try.html?task=' + row['id'] + ('&lang=zh' if zh else '')
            parts.insert(-1, f"[{tr('Try the browser exercise', '在浏览器里试做')}]({practice_url}) · " +
                         tr('Classify the rows and check your answers before opening a spreadsheet.',
                            '先给每行分类并核对答案，再打开表格完成下方的完整练习。'))
        if row['id'] == 'clean-contacts':
            parts.append(tr('Import the ID column as text to retain leading zeros.', '导入时将编号列设为文本，保留前导零。'))
        parts.append('```text\n'+row['sample']+'\n```')
        for i, pair in enumerate(row['prompts']):
            title = [['Start','开始任务'],['Change the brief','临时调整'],['Verify','核对结果']][i][zh]
            parts.extend([f'### {i+1}. {title}', '```text\n'+pair[zh]+'\n```'])
        parts += ['<details><summary>'+tr('Expected result','预期结果')+'</summary>', row['expected'][zh], '</details>']
    parts.append('[Report a run · 提交实测记录]('+REPO+'/issues/new?template=run.yml&title=%5BRun%5D%20'+row['id']+')')
    (guides / (row['id']+'.md')).write_text('\n\n'.join(parts)+'\n',encoding='utf8')
print(f'{len(items)} workflows, {len(prompts)} prompt pairs, {len(categories)} categories')
