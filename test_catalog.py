"""Check published files and independently recalculate selected sample answers."""
import csv
import json
import re
import unittest
import struct
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent
catalog = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))


def sample(name):
    with (ROOT / 'docs/samples' / (name + '.csv')).open(encoding='utf8') as f:
        return list(csv.DictReader(f))


class CatalogTests(unittest.TestCase):
    def test_local_links(self):
        for page in ROOT.rglob('*.md'):
            for link in re.findall(r'\]\(([^)]+)\)', page.read_text(encoding='utf8')):
                if not link.startswith(('https://', '#')):
                    self.assertTrue((page.parent / link.split('#')[0]).exists(), link)

    def test_guides(self):
        ids = {item['id'] for item in catalog['items']}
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
