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
    lines = [f'[![Awesome Skydive Workflows](docs/banner.png)]({site})', '',
             tr('**[Explore the workflows]('+site+')** · [简体中文](README.zh-CN.md)',
                '**[搜索全部工作流]('+site+')** · [English](README.md)')+
             ' · [GitHub Discussions]('+REPO+'/discussions) · ['+tr('Contribute','参与贡献')+'](CONTRIBUTING.md)', '',
             tr('Give OpenAI Skydive a real task, change one requirement mid-run, then check the result against a small sample.',
                '给 OpenAI Skydive 一份样本，操作途中改一次要求，最后对照预期结果验收。'), '',
             tr(f'**{len(items)} workflows · {len(prompts)} bilingual prompts · {len(items)} sample files**',
                f'**{len(items)} 个工作流 · {len(prompts)} 组双语提示词 · {len(items)} 份示例文件**'),'',
             tr('These independent examples use fictional data. All are awaiting Skydive field tests. Expected results are targets for review.',
                '独立社区项目，使用虚构样本。所有工作流均待 Skydive 实测，预期结果仅供验收。'), '',
             '## '+tr('Try one now','第一次试用'), '',
             tr('1. [Download five orders]('+WEB+'samples/reconcile-orders.csv) and open a copy in Excel or Numbers.',
                '1. [下载五笔订单]('+WEB+'samples/reconcile-orders.csv)，在 Excel 或 Numbers 里打开副本。'),
             tr('2. Give Skydive the first prompt. Add the next instruction when you see the table.',
                '2. 先把第一句交给 Skydive，看到表格后再追加下一句。'),'']
    example = next(r for r in items if r['id']=='reconcile-orders')
    for pair in example['prompts'][:2]:
        lines += ['> '+pair[zh], '']
    lines += [tr('**Check your result.** ', '**验收要点**　')+example['expected'][zh], '',
              tr('[Open the complete example]('+site+'#reconcile-orders) · [10 ways to steer a run]('+site+'#steer)',
                 '[查看完整示例]('+site+'#reconcile-orders) · [10 条纠偏指令]('+site+'#steer)'), '',
              '## '+tr('Browse by task','按任务查找'), '',
              ' · '.join('['+c[zh]+'](#group-'+str(n)+')' for n,c in enumerate(categories)), '']
    for n,c in enumerate(categories):
        lines += [f'<a id="group-{n}"></a>', '', '### '+c[zh], '',
                  tr('| Workflow | Suggested apps | Sample |','| 工作流 | 建议应用 | 示例 |'), '|---|---|---|']
        for r in items:
            if r['category']==n:
                lines.append(f"| [{r['title'][zh]}](workflows/{r['id']}.md) | {r['app']} | [{r['file'][-3:].upper()}](docs/samples/{r['file']}) |")
        lines.append('')
    lines += ['## '+tr('When the plan changes','临时调整与纠偏'), '']
    lines += [f'{n}. {pair[zh]}' for n,pair in enumerate(steering,1)]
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
        ('LambdaHumanoid/Awesome-skydive-robotics',['Collection','案例库'],['Robot control experiments and demos','机器人控制实验和演示'])]:
        lines.append(f"| [{path.split('/')[-1]}](https://github.com/{path}) | {kind[zh]} | {use[zh]} |")
    lines += ['', '## '+tr('Share what happened','分享实测结果'), '',
              tr('Did the agent miss the blank cell, lose focus or recover after a correction? [File a run report]('+REPO+'/issues/new?template=run.yml) with the sample, outcome and manual steps. Remove private data. [Suggest a workflow]('+REPO+'/discussions).',
                 '它是否漏了空值、切错窗口，或者在纠正后恢复？[提交实测记录]('+REPO+'/issues/new?template=run.yml)，写清样本、结果和人工介入，去掉隐私信息。也可以[建议新工作流]('+REPO+'/discussions)。'), '',
              tr('The catalog runs on GitHub Pages. It does not connect to Skydive or operate your computer. Start your own Skydive session separately.',
                 '目录托管在 GitHub Pages 上。网页不会连接 Skydive 或操作电脑，需要单独启动 Skydive。')]
    (ROOT / tr('README.md','README.zh-CN.md')).write_text('\n'.join(lines)+'\n',encoding='utf8')
print(f'{len(items)} workflows, {len(prompts)} prompt pairs, {len(categories)} categories')
