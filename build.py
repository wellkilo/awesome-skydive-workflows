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
        if row['id'] == 'clean-contacts':
            parts.append(tr('Import the ID column as text to retain leading zeros.', '导入时将编号列设为文本，保留前导零。'))
        parts.append('```text\n'+row['sample']+'\n```')
        for i, pair in enumerate(row['prompts']):
            title = [['Start','开始任务'],['Change the brief','临时调整'],['Verify','核对结果']][i][zh]
            parts.extend([f'### {i+1}. {title}', '```text\n'+pair[zh]+'\n```'])
        parts += ['<details><summary>'+tr('Expected result','预期结果')+'</summary>', row['expected'][zh], '</details>']
    parts.append('[Report a run · 提交实测记录]('+REPO+'/issues/new?template=run.yml&title=%5BRun%5D%20'+row['id']+')')
    (guides / (row['id']+'.md')).write_text('\n\n'.join(parts)+'\n',encoding='utf8')

for zh in (0, 1):
    def tr(en, cn):
        return cn if zh else en
    site = WEB+('?lang=zh' if zh else '')
    def filtered(name):
        return site + ('&' if zh else '?') + 'category=' + name.lower()

    example = next(r for r in items if r['id'] == 'release-notes')
    demo = '.github/media/workflows-' + tr('en', 'zh') + '.gif'
    alt = tr('Search the catalog for release notes, copy a prompt and reveal the expected result',
             '在目录中搜索发布说明、复制提示词并展开预期结果')
    lines = [
        '# Awesome Skydive Workflows [![Awesome](https://raw.githubusercontent.com/sindresorhus/awesome/main/media/badge.svg)](https://github.com/sindresorhus/awesome)', '',
        tr(f'**[Browse {len(items)} workflows]({site})** · [简体中文](README.zh-CN.md)',
           f'**[搜索 {len(items)} 个工作流]({site})** · [English](README.md)') +
        tr(f' · [Download offline kit]({REPO}/archive/refs/heads/main.zip)',
           f' · [下载离线包]({REPO}/archive/refs/heads/main.zip)'), '',
        tr(f'Practice **OpenAI Skydive** with {len(prompts)} prompts in English and Simplified Chinese. Each task comes with a small sample file, a mid-task change and a result you can check.',
           f'用 **OpenAI Skydive** 处理日常桌面任务。这里有 {len(prompts)} 组中英双语提示词，每个工作流都附带小样本、临时变更指令和可核对的预期结果。'), '',
        f'[![{alt}]({demo})]({site}#release-notes)', '',
        tr('*Catalog demo · The screen recording shows the guide, sample prompt and reference answer. Skydive runs separately.*',
           '*工作流网站录屏 · 演示如何查找指南、复制提示词和查看参考答案。Skydive 需另行启动。*'), '',
        tr(f'[Write GitHub release notes]({site}#release-notes) · [Reconcile Excel orders]({site}#reconcile-orders) · [Build a PowerPoint deck]({site}#slide-brief)',
           f'[写 GitHub 发布说明]({site}#release-notes) · [用 Excel 对账]({site}#reconcile-orders) · [做 PowerPoint 复盘]({site}#slide-brief)'), '',
        tr('## Which change could break your next upgrade?', '## 哪项变更会让旧命令失效？'), '',
        tr('Keep these five changes on screen. Open a blank text editor beside them, start Skydive and read the prompt below.',
           '把空白编辑器和下面五条变更并排放在屏幕上，启动 Skydive，念出第一条指令。'), '',
        '```text', example['sample'], '```', '',
        tr('**Start with this prompt**','**先给第一条指令**'), '',
        '```text', example['prompts'][0][zh].replace('. Retain', '.\nRetain').replace('。保留', '。\n保留'), '```', '',
        tr('**While it drafts, change the brief**','**起草时，临时追加一个要求**'), '',
        '> ' + example['prompts'][1][zh], '',
        tr('<details><summary>Check the draft against a reference answer</summary>',
           '<details><summary>展开参考答案，核对草稿</summary>'), '',
        tr('**Breaking change** — Update scripts to use `--output` instead of `--out` when moving to v1.4.0 (`#94`).',
           '**升级提醒**　升级到 v1.4.0 前，把脚本里的 `--out` 改为 `--output`（`#94`）。'), '',
        tr('- **New** — Export to CSV and follow the examples in the docs (`#91`, `#95`).',
           '- **新增**　支持导出 CSV，文档附有示例（`#91`、`#95`）。'),
        tr('- **Fixed** — Empty filters no longer leave the report blank (`#92`).',
           '- **修复**　筛选条件为空时，报告不再显示空白（`#92`）。'), '',
        tr('The internal cache rename (`#93`) has no user-facing action. Check the flag direction and ensure nothing was published.',
           '缓存重命名（`#93`）属于内部重构，可省略。核对参数替换方向，确认没有发布任何内容。'), '',
        '</details>', '',
        tr(f'[Open all three prompts]({site}#release-notes) · [Report your result]({REPO}/issues/new?template=run.yml&title=%5BRun%5D%20release-notes)',
           f'[查看完整三步指令]({site}#release-notes) · [提交这次实测]({REPO}/issues/new?template=run.yml&title=%5BRun%5D%20release-notes)'), '',
        tr('Independent project. The samples are fictional. Guides are awaiting Skydive field tests. To browse offline, unzip the kit and open `docs/index.html`. Start Skydive separately.',
           '这是独立社区项目。样本均为虚构，参考答案用于验收，全部工作流待 Skydive 真机实测。解压离线包后打开 `docs/index.html` 就能浏览，Skydive 需单独启动。'), '',
        tr('## Find a workflow','## 按任务查找'), '',
        tr('Choose a category to open its interactive collection, or expand the guides below to stay on GitHub.',
           '点击分类打开对应的在线合集，或直接展开下方的 GitHub 指南。'), '',
        ' · '.join(f'[{c[zh]}]({filtered(c[0])})' for c in categories), ''
    ]
    for n,c in enumerate(categories):
        group = [r for r in items if r['category'] == n]
        lines += [f'<a id="group-{n}"></a>', '',
                  f'<details><summary><strong>{c[zh]}</strong> · {len(group)} · {group[0]["title"][zh]}</summary>', '',
                  tr('| Guide | Suggested apps | Sample |','| 操作指南 | 建议应用 | 示例 |'), '|---|---|---|']
        for r in group:
            page = f"workflows/{r['id']}.md" + ('#zh' if zh else '')
            lines.append(f"| [{r['title'][zh]}]({page}) | {r['app']} | [{r['file'][-3:].upper()}](docs/samples/{r['file']}) |")
        lines += ['', '</details>', '']
    lines += [tr(f'**[Browse {len(steering)} steering prompts]({site}#steer)** · Try these when a task goes off track.',
                 f'**[查看 {len(steering)} 条可复制的纠偏提示词]({site}#steer)** · 操作偏离预期时，可以试试下面几句。'), '',
              '<details><summary>'+tr('Pause, redirect or verify a task','暂停、调整方向或核验任务')+'</summary>', '']
    lines += [f'{n}. {pair[zh]}' for n,pair in enumerate(steering,1)]
    lines += ['', '</details>', '',
              tr('## Help improve the collection','## 一起完善这个目录'), '',
              tr('**Star this repository** to keep the sample files and prompts handy. If a workflow missed a step, tell us which one and how you recovered.',
                 '**点 Star 收藏仓库**，方便下次查找提示词和样本。如果某一步没执行成功，欢迎告诉我们卡在哪里、如何恢复。'), '',
              tr(f'[Report a run]({REPO}/issues/new?template=run.yml) · [Suggest a workflow]({REPO}/discussions) · [Contribute a guide](CONTRIBUTING.md)',
                 f'[提交实测记录]({REPO}/issues/new?template=run.yml) · [建议新场景]({REPO}/discussions) · [贡献指南](CONTRIBUTING.md)')]
    lines += ['', '## '+tr('Related projects','相关项目'), '',
              tr('These independent GitHub projects are optional. Descriptions follow their maintainers’ READMEs. We have not tested compatibility.',
                 '以下是可选的独立项目，介绍来自各项目自述，本仓库未验证兼容性。'), '',
              tr('| Project | Role | Useful for |','| 项目 | 类型 | 适用场景 |'), '|---|---|---|']
    for path,kind,use in [
        ('walidboulanouar/freefall',['Agent','桌面助手'],['Voice and screen control on Mac, preview builds on Windows and Linux','Mac 语音与屏幕控制，Windows 和 Linux 提供预览版']),
        ('saadkamal/opensky',['Agent','桌面助手'],['Cross-platform desktop control with local model options','跨平台操作，提供本地模型选项']),
        ('lymvista/DeskDive',['Agent','桌面助手'],['Native Rust desktop control across three platforms','三平台原生 Rust 桌面控制']),
        ('PallavAg/skydive-mac-cli',['CLI','命令行'],['Handing a Mac task to Skydive from a shell','从命令行把 Mac 任务交给 Skydive']),
        ('Samraaj/Pocketdive',['Companion','配套工具'],['Talking to Skydive from a phone browser','通过手机浏览器与 Skydive 对话']),
        ('Wanli-Lee/awesome-skydive',['Collection','案例库'],['Firsthand Skydive demos grouped by app and outcome','按应用和结果查找 Skydive 实操案例']),
        ('LambdaHumanoid/Awesome-skydive-robotics',['Collection','案例库'],['Robot control experiments and demos','机器人控制实验和演示'])]:
        lines.append(f"| [{path.split('/')[-1]}](https://github.com/{path}) | {kind[zh]} | {use[zh]} |")
    (ROOT / tr('README.md','README.zh-CN.md')).write_text('\n'.join(lines)+'\n',encoding='utf8')
print(f'{len(items)} workflows, {len(prompts)} prompt pairs, {len(categories)} categories')
