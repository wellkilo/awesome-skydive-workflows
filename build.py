"""Build the bilingual GitHub guides and static site data with Python 3.10+."""
import csv
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
WEB = 'https://wellkilo.github.io/awesome-skydive-workflows/'
REPO = 'https://github.com/wellkilo/awesome-skydive-workflows'
data = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))
studio = json.loads((ROOT / 'playbooks.json').read_text(encoding='utf8'))
app_skills = json.loads((ROOT / 'app_skills.json').read_text(encoding='utf8'))
items, categories, steering = data['items'], data['categories'], data['steering']
steering_groups = data.get('steering_groups', [])
samples = ROOT / 'docs/samples'
guides = ROOT / 'workflows'
guides.mkdir(exist_ok=True)
seen = set()


def check_pair(pair):
    assert len(pair) == 2 and all(isinstance(s, str) and s.strip() for s in pair), pair


LEVEL_LABELS = {
    1: ('Core', '基础'),
    2: ('Edge case', '边界陷阱'),
    3: ('High-stakes', '高风险风控'),
}

for row in items:
    slug = row['id']
    assert re.fullmatch('[a-z0-9-]+', slug) and slug not in seen, slug
    seen.add(slug)
    assert row['file'] in (slug + '.txt', slug + '.csv')
    assert row['app'] and 0 <= row['category'] < len(categories)
    assert row.get('level') in LEVEL_LABELS, slug
    check_pair(row['trap'])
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
            assert 2 <= len(practice['choices']) <= 4, slug
            keys = [record[0] for record in records[1:]]
            assert len(set(keys)) == len(keys) and set(keys) == practice['answers'].keys(), slug
            assert set(practice['answers'].values()) <= practice['choices'].keys(), slug
            assert 'reasons' in practice and set(practice['reasons'].keys()) == set(keys), slug
            for pair in practice['reasons'].values():
                check_pair(pair)
            practice['rows'] = records[1:]
    else:
        assert 'practice' not in row, slug
    assert len(row['prompts']) == 3
    for pair in [row['title'], row['expected'], *row['prompts']]:
        check_pair(pair)

for pair in categories + steering:
    check_pair(pair)
if steering_groups:
    covered = []
    for grp in steering_groups:
        assert re.fullmatch('[a-z0-9-]+', grp['id'])
        check_pair(grp['title'])
        start, end = grp['range']
        assert 0 <= start < end <= len(steering)
        covered.extend(range(start, end))
    assert covered == list(range(len(steering))), 'steering_groups must partition steering'

assert {p.name for p in samples.iterdir()} == {r['file'] for r in items}
assert all(any(r['category'] == n for r in items) for n in range(len(categories)))
prompts = [p for r in items for p in r['prompts']] + steering
for lang in (0, 1):
    assert len({p[lang] for p in prompts}) == len(prompts)

# Validate playbooks, agents, and guardrail rules
pb_seen = set()
for pb in studio['playbooks']:
    assert re.fullmatch('[a-z0-9-]+', pb['id']) and pb['id'] not in pb_seen, pb['id']
    pb_seen.add(pb['id'])
    for pair in (pb['title'], pb['summary'], pb['timeSaved'], pb['template'], pb['steer'], pb['verify']):
        check_pair(pair)
    assert pb['fields'], pb['id']
    for f in pb['fields']:
        assert f['key'] and f['default']
        check_pair(f['label'])
        assert '{' + f['key'] + '}' in pb['template'][0] and '{' + f['key'] + '}' in pb['template'][1], (pb['id'], f['key'])

for ag in studio['agents']:
    assert ag['name'] and ag['url'].startswith('https://') and ag['os'] and ag.get('install')
    check_pair(ag['models'])
    check_pair(ag['bestFor'])
    check_pair(ag['safety'])

skills_root = ROOT / 'skills'
skill_dirs = sorted(p for p in skills_root.iterdir() if p.is_dir())
assert len(skill_dirs) == len(app_skills) == 16, (len(skill_dirs), len(app_skills))
assert {p.name for p in skill_dirs} == {s['slug'] for s in app_skills}
for sk in app_skills:
    text = (skills_root / sk['slug'] / 'SKILL.md').read_text(encoding='utf8')
    assert text.startswith('---\nname: ' + sk['slug'] + '\n') and 'description:' in text, sk['slug']
    check_pair(sk['title'])
    check_pair(sk['summary'])
    check_pair(sk['stopGates'])
    assert sk['shortcuts'] and sk['cliFastPath']
    for sc in sk['shortcuts']:
        check_pair(sc['action'])
        assert sc['mac'] and sc['win']
    sk['skillMd'] = text

check_pair(studio['guardrail_rules']['title'])
assert studio['guardrail_rules']['en'].strip() and studio['guardrail_rules']['zh'].strip()

data['playbooks'] = studio['playbooks']
data['agents'] = studio['agents']
data['guardrail_rules'] = studio['guardrail_rules']
data['app_skills'] = app_skills

(ROOT / 'docs/data.js').write_text(
    'const catalog = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n',
    encoding='utf8',
)

# Remove stale generated guides if any
for stale in guides.glob('*.md'):
    if stale.stem not in seen:
        stale.unlink()

for row in items:
    parts = []
    for zh in (0, 1):
        def tr(en, cn):
            return cn if zh else en
        url = WEB + ('?lang=zh' if zh else '') + '#' + row['id']
        dl = WEB + 'samples/' + row['file']
        lvl = LEVEL_LABELS[row['level']][zh]
        cat_name = categories[row['category']][zh]
        if zh:
            parts += ['<a id="zh"></a>']
        else:
            parts += ['[All workflows](../README.md) · [简体中文](#zh)']
        parts += [
            '# ' + row['title'][zh],
            f"**{row['app']}** · {cat_name} · {lvl} · " + tr('Works with Skydive, Freefall, OpenSky & DeskDive', '适用于 Skydive、Freefall、OpenSky 与 DeskDive'),
            f"> **{tr('Edge case tested', '测试的边界陷阱')}:** {row['trap'][zh]}",
            f"[{tr('Open interactive guide', '在线打开交互指南')}]({url}) · [{row['file']}]({dl}) · [GitHub](../docs/samples/{row['file']})",
            tr(
                'Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.',
                '用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。',
            ),
        ]
        if 'practice' in row:
            practice_url = WEB + 'try.html?task=' + row['id'] + ('&lang=zh' if zh else '')
            parts.insert(
                -1,
                f"[{tr('Try the browser benchmark', '在浏览器沙盒里试做')}]({practice_url}) · "
                + tr(
                    'Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.',
                    '先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。',
                ),
            )
        if row['id'] == 'clean-contacts':
            parts.append(tr('Import the ID column as text to retain leading zeros.', '导入时将编号列设为文本，保留前导零。'))
        parts.append('```text\n' + row['sample'] + '\n```')
        for i, pair in enumerate(row['prompts']):
            title = [['Start', '开始任务'], ['Change the brief (mid-run steer)', '临时调整（中途纠偏）'], ['Verify', '核对结果']][i][zh]
            parts.extend([f'### {i + 1}. {title}', '```text\n' + pair[zh] + '\n```'])
        parts += ['<details><summary>' + tr('Expected result', '预期结果') + '</summary>', row['expected'][zh], '</details>']
    parts.append('[Report a field run · 提交实测记录](' + REPO + '/issues/new?template=run.yml&title=%5BRun%5D%20' + row['id'] + ')')
    (guides / (row['id'] + '.md')).write_text('\n\n'.join(parts) + '\n', encoding='utf8')

labs = sum('practice' in r for r in items)
print(f"{len(items)} workflows, {labs} browser quizzes, {len(app_skills)} app skills, {len(studio['playbooks'])} daily playbooks, {len(studio['agents'])} ecosystem tools, {len(prompts)} prompt pairs")
