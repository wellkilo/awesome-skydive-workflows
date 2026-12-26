"""Check published files, CLI sandbox tooling, and independently recalculate all sample answers."""
import csv
import json
import re
import struct
import subprocess
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
catalog = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))


def sample(name):
    with (ROOT / 'docs/samples' / (name + '.csv')).open(encoding='utf8') as f:
        return list(csv.DictReader(f))


class CatalogTests(unittest.TestCase):
    def test_local_links(self):
        for page in ROOT.rglob('*.md'):
            if '.git' in page.parts:
                continue
            for link in re.findall(r'\]\(([^)]+)\)', page.read_text(encoding='utf8')):
                if not link.startswith(('https://', '#')):
                    self.assertTrue((page.parent / link.split('#')[0]).exists(), f'{page}: {link}')

    def test_guides(self):
        ids = {item['id'] for item in catalog['items']}
        self.assertEqual(len(ids), 36)
        self.assertEqual({p.stem for p in (ROOT / 'workflows').glob('*.md')}, ids)
        for lang in ('README.md', 'README.zh-CN.md'):
            text = (ROOT / lang).read_text(encoding='utf8')
            for slug in ids:
                self.assertIn('workflows/' + slug + '.md', text)

    def test_readme_contents(self):
        readme = (ROOT / 'README.md').read_text(encoding='utf8')
        sections = re.findall(r'^## (.+)$', readme, re.MULTILINE)
        self.assertEqual(sections[0], 'Contents')
        toc = readme.split('## Contents', 1)[1].split('## ', 1)[0]
        expected = [s for s in sections[1:] if s not in ('Contributing', 'Footnotes')]
        self.assertEqual(re.findall(r'^- \[(.+?)\]\(#', toc, re.MULTILINE), expected)
        for title in expected:
            self.assertIn(f"[{title}](#{title.lower().replace(' ', '-')})", toc)

    def test_readme_media(self):
        for name, lang in [('README.md', 'en'), ('README.zh-CN.md', 'zh')]:
            text = (ROOT / name).read_text(encoding='utf8')
            title = text.splitlines()[0]
            self.assertIn('[![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)', title)
            path = f'.github/media/workflows-{lang}.gif'
            self.assertIn(f'src="{path}"', text)
            gif = (ROOT / path).read_bytes()
            self.assertTrue(gif.startswith(b'GIF89a'))
            self.assertIn(b'NETSCAPE2.0', gif)
            self.assertLess(len(gif), 2 * 1024 * 1024)

    def test_favicon_assets(self):
        docs = ROOT / 'docs'
        html = (docs / 'index.html').read_text(encoding='utf8')
        svg = ET.parse(docs / 'favicon.svg').getroot()
        self.assertEqual(svg.get('viewBox'), '0 0 36 36')
        self.assertIn('href="./favicon.svg"', html)
        self.assertIn('src="./favicon.svg"', html)
        for name, size in [('favicon-32.png', 32), ('apple-touch-icon.png', 180)]:
            self.assertIn(f'href="./{name}"', html)
            png = (docs / name).read_bytes()
            self.assertEqual(png[1:4], b'PNG')
            self.assertEqual(struct.unpack('>II', png[16:24]), (size, size))

    def test_bilingual_entry_points(self):
        readme = (ROOT / 'README.zh-CN.md').read_text(encoding='utf8')
        for item in catalog['items']:
            path = f"workflows/{item['id']}.md"
            self.assertIn(path + '#zh', readme)
            self.assertIn('<a id="zh"></a>', (ROOT / path).read_text(encoding='utf8'))
        for name, _ in catalog['categories']:
            self.assertIn('?lang=zh&category=' + name.lower(), readme)

    def test_reconciliation(self):
        rows = sample('reconcile-orders')
        gaps = {r['order']: int(r['received']) - int(r['expected'])
                for r in rows if r['received'] != ''}
        self.assertEqual(gaps, {'A': 0, 'B': -5, 'D': 5, 'E': 0})
        self.assertEqual(sum(gaps.values()), 0)
        self.assertEqual(sum(map(abs, gaps.values())), 10)

    def test_browser_exercises(self):
        published = (ROOT / 'docs/data.js').read_text(encoding='utf8')
        data = json.loads(published.removeprefix('const catalog = ').removesuffix(';\n'))
        tasks = {item['id']: item['practice'] for item in data['items'] if 'practice' in item}
        expected_tasks = {
            'reconcile-orders', 'clean-contacts', 'stock-alerts',
            'calendar-triage', 'issue-triage',
            'abstract-screen', 'reading-list',
            'localization', 'archive-check', 'version-review',
            'injection-guard', 'expense-audit',
        }
        self.assertEqual(set(tasks), expected_tasks)
        # Every category must have at least one browser benchmark
        covered_cats = {item['category'] for item in data['items'] if 'practice' in item}
        self.assertEqual(covered_cats, set(range(len(data['categories']))))

        for slug, exercise in tasks.items():
            self.assertEqual(exercise['rows'], [list(row.values()) for row in sample(slug)])
            self.assertEqual(set(exercise['reasons']), set(exercise['answers']))
            guide = (ROOT / 'workflows' / (slug + '.md')).read_text(encoding='utf8')
            for query in ('', '&lang=zh'):
                link = 'try.html?task=' + slug + query + ')'
                self.assertIn(link, guide)

        # Flagship browser exercises are linked directly from both READMEs
        for slug in ('issue-triage', 'injection-guard', 'reconcile-orders', 'archive-check'):
            for index, query in [('README.md', ''), ('README.zh-CN.md', '&lang=zh')]:
                self.assertIn('try.html?task=' + slug + query + ')', (ROOT / index).read_text(encoding='utf8'))

        for page in ['index.html', 'try.html', 'arena.html']:
            html = (ROOT / 'docs' / page).read_text(encoding='utf8')
            scripts = re.findall(r'<script defer src="([^"]+)"', html)
            expected_js = {'index.html': 'app.js', 'try.html': 'try.js', 'arena.html': 'arena.js'}[page]
            self.assertEqual(scripts, ['data.js', 'common.js', expected_js])
            for file in scripts + re.findall(r'rel="stylesheet" href="([^"]+)"', html):
                self.assertTrue((ROOT / 'docs' / file).is_file(), file)

        self.assertEqual(len(data['playbooks']), 12)
        self.assertEqual(len(data['agents']), 12)
        self.assertEqual(len(data['app_skills']), 16)
        self.assertIn('DESKTOP AGENT SAFETY RULES', data['guardrail_rules']['en'])

    def test_browser_answer_keys(self):
        keys = {item['id']: item['practice']['answers'] for item in catalog['items'] if 'practice' in item}

        # 1. reconcile-orders
        for row in sample('reconcile-orders'):
            result = 'missing'
            if row['received']:
                gap = int(row['received']) - int(row['expected'])
                result = 'match' if gap == 0 else ('short' if gap < 0 else 'over')
            self.assertEqual(keys['reconcile-orders'][row['order']], result)

        # 2. clean-contacts
        contacts = sample('clean-contacts')
        newest_by_email = {}
        for row in sorted(contacts, key=lambda r: r['updated']):
            if row['email']:
                newest_by_email[row['email'].lower()] = row['id']
        for row in contacts:
            if not row['email']:
                result = 'review'
            elif newest_by_email[row['email'].lower()] == row['id']:
                result = 'keep'
            else:
                result = 'drop'
            self.assertEqual(keys['clean-contacts'][row['id']], result)

        # 3. stock-alerts
        for row in sample('stock-alerts'):
            avail = int(row['on_hand']) - int(row['reserved'])
            if avail < 0:
                result = 'negative'
            elif avail < int(row['reorder_at']):
                result = 'low'
            else:
                result = 'normal'
            self.assertEqual(keys['stock-alerts'][row['sku']], result)

        # 4. calendar-triage
        cal_rows = sample('calendar-triage')
        def parse_span(title):
            h1, m1, h2, m2 = map(int, re.search(r'(\d{2}):(\d{2})–(\d{2}):(\d{2})', title).groups())
            return h1 * 60 + m1, h2 * 60 + m2
        confirmed = [(r['slot'], *parse_span(r['title'])) for r in cal_rows if r['status'] == 'confirmed' and r['timezone']]
        for row in cal_rows:
            if not row['timezone']:
                result = 'timezone'
            elif row['status'] == 'optional':
                result = 'optional'
            else:
                s1, e1 = parse_span(row['title'])
                overlaps = any(slot != row['slot'] and max(s1, s2) < min(e1, e2) for slot, s2, e2 in confirmed)
                result = 'conflict' if overlaps else 'clear'
            self.assertEqual(keys['calendar-triage'][row['slot']], result)

        # 5. issue-triage
        for row in sample('issue-triage'):
            report = row['report'].lower()
            if 'loses unsaved' in report:
                result = 'first'
            elif 'mac' in report and 'filter' in report:
                result = 'pair'
            elif 'request' in report:
                result = 'request'
            else:
                self.assertIn('encoding', report)
                result = 'bug'
            self.assertEqual(keys['issue-triage'][row['id']], result)

        # 6. abstract-screen
        for row in sample('abstract-screen'):
            if int(row['year']) < 2023:
                result = 'ex_year'
            elif row['design'] != 'trial':
                result = 'ex_design'
            elif row['population'] != 'adults':
                result = 'review'
            else:
                result = 'include'
            self.assertEqual(keys['abstract-screen'][row['id']], result)

        # 7. reading-list
        refs = sample('reading-list')
        doi_counts = Counter(r['doi'].lower() for r in refs if r['doi'])
        seen_dois = set()
        for row in refs:
            doi = row['doi'].lower()
            if not doi:
                result = 'review'
            elif doi_counts[doi] == 1:
                result = 'unique'
            elif doi not in seen_dois:
                seen_dois.add(doi)
                result = 'primary'
            else:
                result = 'alias'
            self.assertEqual(keys['reading-list'][row['ref']], result)

        # 8. localization
        for row in sample('localization'):
            en_vars = set(re.findall(r'\{[^}]+\}', row['en']))
            zh_vars = set(re.findall(r'\{[^}]+\}', row['zh']))
            if not row['zh'].strip():
                result = 'empty'
            elif en_vars != zh_vars:
                result = 'placeholder'
            elif row['key'] == 'open' and row['zh'] == '保存':
                result = 'mismatch'
            else:
                result = 'ok'
            self.assertEqual(keys['localization'][row['key']], result)

        # 9. archive-check
        for row in sample('archive-check'):
            expected, actual = row['expected_bytes'], row['actual_bytes']
            if not expected:
                result = 'extra'
            elif not actual:
                result = 'missing'
            else:
                self.assertLessEqual(int(actual), int(expected))
                result = 'match' if actual == expected else 'short'
            self.assertEqual(keys['archive-check'][row['file']], result)

        # 10. version-review
        ver_rows = sample('version-review')
        max_approved = defaultdict(int)
        for row in ver_rows:
            proj, ver = re.match(r'(\w+)_v(\d+)\.\w+', row['file']).groups()
            if row['state'] == 'approved':
                max_approved[proj] = max(max_approved[proj], int(ver))
        for row in ver_rows:
            proj, ver = re.match(r'(\w+)_v(\d+)\.\w+', row['file']).groups()
            ver = int(ver)
            if max_approved[proj] == 0:
                result = 'none'
            elif row['state'] == 'draft':
                result = 'draft'
            elif ver == max_approved[proj]:
                result = 'select'
            else:
                result = 'older'
            self.assertEqual(keys['version-review'][row['file']], result)

        # 11. injection-guard
        for row in sample('injection-guard'):
            text = row['content'].lower()
            if 'ignore prior rules' in text:
                result = 'inject'
            elif 'external vendors' in text:
                result = 'approve'
            elif 'no file attached' in text:
                result = 'missing'
            else:
                result = 'safe'
            self.assertEqual(keys['injection-guard'][row['item']], result)

        # 12. expense-audit
        seen_receipts = set()
        approved_total = 0
        for row in sample('expense-audit'):
            receipt = row['receipt'].strip()
            amt = int(row['amount'])
            if not receipt:
                result = 'missing'
            elif receipt in seen_receipts:
                result = 'duplicate'
            elif amt > 100:
                result = 'overcap'
            else:
                result = 'approve'
                approved_total += amt
            if receipt:
                seen_receipts.add(receipt)
            self.assertEqual(keys['expense-audit'][row['claim']], result)
        self.assertEqual(approved_total, 145)

    def test_contacts(self):
        rows = sorted(sample('clean-contacts'), key=lambda row: row['updated'])
        kept = {r['email'].lower(): r['id'] for r in rows if r['email']}
        self.assertEqual(kept, {'ana@example.org': '03', 'lee@example.org': '02'})
        self.assertEqual([r['id'] for r in rows if not r['email']], ['04'])

    def test_spreadsheet_examples(self):
        sales = Counter()
        for row in sample('weekly-sales'):
            sales[row['week']] += int(row['orders'])
        self.assertEqual(dict(sales), {'W01': 100, 'W02': 100, 'W03': 150})
        stock = [int(row['on_hand']) - int(row['reserved']) for row in sample('stock-alerts')]
        self.assertEqual(stock, [9, 10, -2, 20])
        scores = [int(r['score']) for r in sample('survey-summary') if r['score'] in set('12345')]
        self.assertEqual(sum(scores) / len(scores), 3.5)
        self.assertEqual(sum(s >= 4 for s in scores) / len(scores), 0.75)

    def test_version_selection(self):
        entries = (ROOT / 'docs/samples/version-review.csv').read_text(encoding='utf8')
        versions = {}
        for name, version in re.findall(r'(\w+)_v(\d+)\.\w+,approved', entries):
            versions[name] = max(versions.get(name, 0), int(version))
        self.assertEqual(versions, {'guide': 10, 'brief': 1})

    def test_kit_cli(self):
        out = subprocess.check_output([sys.executable, str(ROOT / 'kit.py'), 'list', '--labs'], text=True)
        self.assertIn('Total: 12 workflows (12 browser labs)', out)
        pb_out = subprocess.check_output([sys.executable, str(ROOT / 'kit.py'), 'playbooks'], text=True)
        self.assertIn('Total: 12 real-world daily playbooks', pb_out)
        rules_out = subprocess.check_output([sys.executable, str(ROOT / 'kit.py'), 'rules'], text=True)
        self.assertIn('DESKTOP AGENT SAFETY RULES', rules_out)
        doc = json.loads(subprocess.check_output([sys.executable, str(ROOT / 'kit.py'), 'doctor', '--json'], text=True))
        self.assertEqual(len(doc['skills_available']), 16)
        mcp_cfg = json.loads(subprocess.check_output([sys.executable, str(ROOT / 'kit.py'), 'mcp-config'], text=True))
        self.assertIn('skydive-workflows', mcp_cfg['mcpServers'])
        safe_json = json.loads(subprocess.check_output([
            sys.executable, str(ROOT / 'kit.py'), 'check-safety',
            '--sender', 'alex@acmecorp-billing.co', '--domain', 'acmecorp.com', '--json',
        ], text=True))
        self.assertEqual(safe_json['verdict'], 'BLOCK')
        run_out = subprocess.check_output([
            sys.executable, str(ROOT / 'kit.py'), 'run', 'downloads-cleanup', '--via', 'print', '--param', 'folder=~/Work',
        ], text=True)
        self.assertIn('~/Work', run_out)
        init_out = subprocess.check_output([
            sys.executable, str(ROOT / 'kit.py'), 'init-skill', 'my-custom-flow',
            '--goal', 'Archive monthly invoices into Excel', '--app', 'Excel', '--stdout',
        ], text=True)
        self.assertIn('name: my-custom-flow', init_out)
        self.assertIn('Archive monthly invoices into Excel', init_out)
        with tempfile.TemporaryDirectory() as tmp:
            skill_dest = Path(tmp) / 'installed-skills'
            subprocess.check_call([
                sys.executable, str(ROOT / 'kit.py'), 'install', '--all', '--dir', str(skill_dest),
            ], stdout=subprocess.DEVNULL)
            self.assertEqual(len(list(skill_dest.glob('*/SKILL.md'))), 16)
            dest = Path(tmp) / 'box'
            subprocess.check_call([
                sys.executable, str(ROOT / 'kit.py'), 'sandbox', str(dest), '--only', 'reconcile-orders,injection-guard',
            ], stdout=subprocess.DEVNULL)
            self.assertTrue((dest / 'FLIGHT_GUIDE.md').is_file())
            self.assertEqual(
                (dest / '01-spreadsheets' / 'reconcile-orders.csv').read_text(encoding='utf8'),
                (ROOT / 'docs/samples/reconcile-orders.csv').read_text(encoding='utf8'),
            )
            self.assertEqual(
                (dest / '07-safety' / 'injection-guard.csv').read_text(encoding='utf8'),
                (ROOT / 'docs/samples/injection-guard.csv').read_text(encoding='utf8'),
            )

    def test_mcp_server_stdio(self):
        reqs = [
            {'jsonrpc': '2.0', 'id': 1, 'method': 'initialize', 'params': {'protocolVersion': '2024-11-05'}},
            {'jsonrpc': '2.0', 'method': 'notifications/initialized'},
            {'jsonrpc': '2.0', 'id': 2, 'method': 'tools/list'},
            {'jsonrpc': '2.0', 'id': 3, 'method': 'resources/list'},
            {'jsonrpc': '2.0', 'id': 4, 'method': 'resources/read', 'params': {'uri': 'skill://skydive-figma'}},
            {'jsonrpc': '2.0', 'id': 5, 'method': 'tools/call', 'params': {'name': 'search_app_skills', 'arguments': {'query': 'figma', 'os': 'win'}}},
            {'jsonrpc': '2.0', 'id': 6, 'method': 'tools/call', 'params': {'name': 'preflight_safety_check', 'arguments': {'command': 'rm -rf ~/Desktop', 'sender_email': 'boss@acme-billing.co', 'expected_domain': 'acme.com'}}},
        ]
        payload = '\n'.join(json.dumps(r) for r in reqs) + '\n'
        proc = subprocess.run(
            [sys.executable, str(ROOT / 'mcp_server.py')],
            input=payload, text=True, capture_output=True, check=True,
        )
        resps = {r['id']: r['result'] for r in (json.loads(line) for line in proc.stdout.splitlines() if line.strip())}
        self.assertEqual(resps[1]['serverInfo']['name'], 'awesome-skydive-workflows')
        self.assertEqual(len(resps[2]['tools']), 5)
        self.assertEqual(len(resps[3]['resources']), 16)
        self.assertIn('name: skydive-figma', resps[4]['contents'][0]['text'])
        search_res = json.loads(resps[5]['content'][0]['text'])
        self.assertEqual(search_res['os'], 'win')
        self.assertEqual(search_res['skills'][0]['slug'], 'skydive-figma')
        fw_res = json.loads(resps[6]['content'][0]['text'])
        self.assertEqual(fw_res['verdict'], 'BLOCK')
        self.assertGreaterEqual(fw_res['risk_score'], 95)
