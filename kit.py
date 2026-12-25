#!/usr/bin/env python3
"""Zero-dependency CLI to scaffold a safe local Skydive sandbox and inspect prompts (Python 3.10+)."""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CATALOG_PATH = ROOT / 'catalog.json'
PLAYBOOKS_PATH = ROOT / 'playbooks.json'
SAMPLES_DIR = ROOT / 'docs' / 'samples'


def load_catalog() -> dict:
    return json.loads(CATALOG_PATH.read_text(encoding='utf8'))


def load_studio() -> dict:
    return json.loads(PLAYBOOKS_PATH.read_text(encoding='utf8'))


def filter_items(data: dict, category: str | None = None, labs_only: bool = False, only: str | None = None) -> list[dict]:
    categories = [c[0].lower() for c in data['categories']]
    items = list(data['items'])
    if category:
        key = category.strip().lower()
        if key not in categories:
            raise SystemExit(f"Unknown category '{category}'. Choose from: {', '.join(categories)}")
        idx = categories.index(key)
        items = [it for it in items if it['category'] == idx]
    if labs_only:
        items = [it for it in items if 'practice' in it]
    if only:
        wanted = [s.strip() for s in only.split(',') if s.strip()]
        by_id = {it['id']: it for it in data['items']}
        missing = [s for s in wanted if s not in by_id]
        if missing:
            raise SystemExit(f"Unknown workflow ID(s): {', '.join(missing)}")
        allowed = set(wanted)
        items = [it for it in items if it['id'] in allowed]
    return items


def build_briefing(item: dict, zh: int, mode: str = 'execute', strict: bool = False) -> str:
    sample_text = (SAMPLES_DIR / item['file']).read_text(encoding='utf8').strip()
    if mode == 'tutor':
        preamble = (
            '只读引导模式：不要替我点击或修改文件。只用屏幕标注或口头说明每一步，由我亲自操作。'
            if zh else
            'Overlay / Tutor mode: do not click or edit files for me. Point out each control and guide me step by step.'
        )
    else:
        preamble = (
            '请用下面的虚构样本在本地新建副本操作。保持原件不变，不要上传、发送或发布任何内容。'
            if zh else
            'Use the fictional sample below in a new local copy. Keep original files unchanged and do not upload, send or publish anything.'
        )
    if strict:
        preamble += (
            ' 每执行一步修改前先暂停并等我确认。'
            if zh else
            ' Pause and ask for confirmation before every edit.'
        )
    return '\n\n'.join([preamble, item['prompts'][0][zh], f"{item['file']}\n{sample_text}"])


def copy_to_clipboard(text: str) -> bool:
    for cmd in (['pbcopy'], ['wl-copy'], ['xclip', '-selection', 'clipboard'], ['clip']):
        if shutil.which(cmd[0]):
            subprocess.run(cmd, input=text.encode('utf8'), check=True)
            return True
    return False


def cmd_list(args: argparse.Namespace) -> int:
    data = load_catalog()
    zh = 1 if args.zh else 0
    items = filter_items(data, category=args.category, labs_only=args.labs, only=args.only)
    if not items:
        print('No matching workflows.')
        return 0
    id_w = max(len(it['id']) for it in items)
    cat_w = max(len(data['categories'][it['category']][zh]) for it in items)
    for it in items:
        cat = data['categories'][it['category']][zh]
        badge = '[LAB]' if 'practice' in it else '     '
        print(f"{it['id']:<{id_w}}  {badge}  {cat:<{cat_w}}  {it['title'][zh]}")
    print(f"\nTotal: {len(items)} workflows ({sum('practice' in i for i in items)} browser labs)")
    return 0


def cmd_show(args: argparse.Namespace) -> int:
    data = load_catalog()
    zh = 1 if args.zh else 0
    item = next((it for it in data['items'] if it['id'] == args.id), None)
    if not item:
        raise SystemExit(f"Unknown workflow '{args.id}'. Run `python3 kit.py list` to see all IDs.")
    cat = data['categories'][item['category']][zh]
    sample_text = (SAMPLES_DIR / item['file']).read_text(encoding='utf8').strip()
    steps = [['Start', '开始任务'], ['Mid-run steer', '临时调整'], ['Verify', '核对结果']]
    print(f"# {item['title'][zh]} ({item['id']})")
    print(f"Category: {cat} | App: {item['app']} | File: {item['file']}")
    print(f"Edge case: {item['trap'][zh]}\n")
    print('--- Sample ---')
    print(sample_text)
    print('\n--- Prompts ---')
    for i, pair in enumerate(item['prompts']):
        print(f"{i + 1}. [{steps[i][zh]}] {pair[zh]}")
    if args.answer:
        print('\n--- Expected result ---')
        print(item['expected'][zh])
    if args.copy:
        briefing = build_briefing(item, zh, mode=args.mode, strict=args.strict)
        if copy_to_clipboard(briefing):
            print('\nCopied starter briefing + sample to clipboard.')
        else:
            print('\nClipboard tool not found; printing briefing instead:\n')
            print(briefing)
    return 0


def cmd_steer(args: argparse.Namespace) -> int:
    data = load_catalog()
    zh = 1 if args.zh else 0
    groups = data.get('steering_groups') or [{'id': 'all', 'title': ['Steering', '纠偏指令'], 'range': [0, len(data['steering'])]}]
    for grp in groups:
        if args.group and grp['id'] != args.group:
            continue
        start, end = grp['range']
        print(f"## {grp['title'][zh]} ({grp['id']})")
        for idx in range(start, end):
            print(f"  {idx + 1:2d}. {data['steering'][idx][zh]}")
        print()
    return 0


def cmd_sandbox(args: argparse.Namespace) -> int:
    data = load_catalog()
    zh = 1 if args.zh else 0
    items = filter_items(data, category=args.category, labs_only=args.labs, only=args.only)
    if not items:
        raise SystemExit('No workflows matched the given filters.')
    dest = Path(args.dest).resolve()
    if dest == ROOT or ROOT in dest.parents and dest == SAMPLES_DIR:
        raise SystemExit('Refusing to overwrite repository samples directory. Pick a separate sandbox folder.')
    if dest.exists() and any(dest.iterdir()) and not args.force:
        raise SystemExit(f"Target '{dest}' is not empty. Pass --force to refresh sandbox files.")
    dest.mkdir(parents=True, exist_ok=True)

    guide_lines = [
        '# Skydive Local Practice Sandbox' if not zh else '# Skydive 本地安全练习沙盒',
        '',
        (
            'Every file in this folder is a disposable fictional copy. Safe to test with OpenAI Skydive, Freefall, OpenSky, DeskDive or LocalDive.'
            if not zh else
            '本目录中的所有文件均为可随意修改的虚构副本，适合配合 OpenAI Skydive、Freefall、OpenSky、DeskDive 或 LocalDive 实操练习。'
        ),
        '',
    ]

    by_cat: dict[int, list[dict]] = {}
    for it in items:
        by_cat.setdefault(it['category'], []).append(it)

    copied = 0
    for cat_idx in sorted(by_cat):
        slug = data['categories'][cat_idx][0].lower()
        cat_label = data['categories'][cat_idx][zh]
        folder = dest / f"{cat_idx + 1:02d}-{slug}"
        folder.mkdir(parents=True, exist_ok=True)
        guide_lines.append(f"## {cat_label} (`{folder.name}/`)")
        guide_lines.append('')
        for it in by_cat[cat_idx]:
            shutil.copy2(SAMPLES_DIR / it['file'], folder / it['file'])
            copied += 1
            guide_lines.append(f"### {it['title'][zh]} (`{folder.name}/{it['file']}`)")
            guide_lines.append(f"- **App:** {it['app']} · **Trap:** {it['trap'][zh]}")
            for i, p in enumerate(it['prompts'], 1):
                guide_lines.append(f"  {i}. {p[zh]}")
            guide_lines.append('')

    guide_path = dest / 'FLIGHT_GUIDE.md'
    guide_path.write_text('\n'.join(guide_lines), encoding='utf8')
    print(f"Scaffolded {copied} sample files across {len(by_cat)} categories in {dest}")
    print(f"Cheat sheet written to {guide_path}")
    return 0


def cmd_playbooks(args: argparse.Namespace) -> int:
    studio = load_studio()
    zh = 1 if args.zh else 0
    pbs = studio['playbooks']
    if args.id:
        pb = next((p for p in pbs if p['id'] == args.id), None)
        if not pb:
            raise SystemExit(f"Unknown playbook '{args.id}'. Run `python3 kit.py playbooks` to list all.")
        text = pb['template'][zh]
        for f in pb['fields']:
            text = text.replace('{' + f['key'] + '}', f['default'])
        print(f"# {pb['title'][zh]} ({pb['id']})")
        print(f"Saves: {pb['timeSaved'][zh]}\n")
        print('1. [Start]\n' + text + '\n')
        print('2. [Mid-run steer]\n' + pb['steer'][zh] + '\n')
        print('3. [Verify]\n' + pb['verify'][zh])
        if args.copy:
            if copy_to_clipboard(text):
                print('\nCopied ready-to-run playbook prompt to clipboard.')
        return 0
    id_w = max(len(p['id']) for p in pbs)
    for p in pbs:
        cat = p['categoryZh'] if zh else p['category']
        print(f"{p['id']:<{id_w}}  [{cat}]  {p['title'][zh]}")
    print(f"\nTotal: {len(pbs)} real-world daily playbooks (run `python3 kit.py playbooks <id> --copy`)")
    return 0


def cmd_rules(args: argparse.Namespace) -> int:
    studio = load_studio()
    text = studio['guardrail_rules']['zh' if args.zh else 'en']
    print(text)
    if args.copy and copy_to_clipboard(text):
        print('\nCopied Safety System Prompt to clipboard.')
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog='kit.py',
        description='Scaffold a safe disposable sandbox and browse Awesome Skydive Workflows from your terminal.',
    )
    sub = parser.add_subparsers(dest='command', required=True)

    p_list = sub.add_parser('list', help='List workflows with IDs and categories')
    p_list.add_argument('--category', help='Filter by category slug (e.g. spreadsheets, safety)')
    p_list.add_argument('--labs', action='store_true', help='Only show workflows with interactive browser labs')
    p_list.add_argument('--only', help='Comma-separated workflow IDs')
    p_list.add_argument('--zh', action='store_true', help='Show Simplified Chinese titles')
    p_list.set_defaults(func=cmd_list)

    p_show = sub.add_parser('show', help='Inspect a workflow sample and 3-step live-steering prompts')
    p_show.add_argument('id', help='Workflow ID (e.g. reconcile-orders)')
    p_show.add_argument('--zh', action='store_true', help='Show Simplified Chinese version')
    p_show.add_argument('--answer', action='store_true', help='Also print expected answer')
    p_show.add_argument('--copy', action='store_true', help='Copy starter briefing + sample to clipboard')
    p_show.add_argument('--mode', choices=['execute', 'tutor'], default='execute', help='Prompt mode when copying')
    p_show.add_argument('--strict', action='store_true', help='Add pause-and-confirm guardrail when copying')
    p_show.set_defaults(func=cmd_show)

    p_steer = sub.add_parser('steer', help='Print categorized mid-flight steering commands')
    p_steer.add_argument('--group', choices=['brakes', 'tutor', 'recovery', 'audit'], help='Filter by tactical group')
    p_steer.add_argument('--zh', action='store_true', help='Show Simplified Chinese version')
    p_steer.set_defaults(func=cmd_steer)

    p_box = sub.add_parser('sandbox', help='Create an isolated local sandbox with disposable sample copies')
    p_box.add_argument('dest', nargs='?', default='skydive-sandbox', help='Output directory (default: ./skydive-sandbox)')
    p_box.add_argument('--category', help='Only include one category')
    p_box.add_argument('--labs', action='store_true', help='Only include the 12 browser-benchmark samples')
    p_box.add_argument('--only', help='Comma-separated workflow IDs to include')
    p_box.add_argument('--zh', action='store_true', help='Write FLIGHT_GUIDE.md in Simplified Chinese')
    p_box.add_argument('--force', action='store_true', help='Refresh an existing non-empty directory')
    p_box.set_defaults(func=cmd_sandbox)

    p_pb = sub.add_parser('playbooks', help='List or copy the 12 real-world daily playbooks')
    p_pb.add_argument('id', nargs='?', help='Optional playbook ID to display or copy')
    p_pb.add_argument('--zh', action='store_true', help='Show Simplified Chinese version')
    p_pb.add_argument('--copy', action='store_true', help='Copy the ready-to-run prompt to clipboard')
    p_pb.set_defaults(func=cmd_playbooks)

    p_rules = sub.add_parser('rules', help='Print or copy the drop-in Desktop Agent Safety System Prompt')
    p_rules.add_argument('--zh', action='store_true', help='Show Simplified Chinese version')
    p_rules.add_argument('--copy', action='store_true', help='Copy to clipboard')
    p_rules.set_defaults(func=cmd_rules)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == '__main__':
    sys.exit(main())
