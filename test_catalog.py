"""Check published files and independently recalculate selected sample answers."""
import csv
import json
import re
import unittest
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
