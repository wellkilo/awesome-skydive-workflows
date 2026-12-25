# Contributing · 参与贡献

[Suggest a task](https://github.com/wellkilo/awesome-skydive-workflows/discussions) or [report a field run](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml). Failure reports from **OpenAI Skydive, Freefall, OpenSky, DeskDive, LocalDive, or StarDive** are especially valuable. Say what you saw, when you steered or intervened, and which row or step surprised you. Include the agent, app, and OS. Remove account details, unrelated windows, and confidential data.

## Add a workflow

1. Pick a task someone repeats in a desktop app. Define an observable outcome and a crisp edge case (such as a canceling total, leading zero, zero-byte file, boundary cap, or prompt injection).
2. Add a small fictional UTF-8 sample to `docs/samples/<id>.csv` or `.txt`. Use plain data only — no spreadsheet formulas, macros, real secrets, uploads, or external actions.
3. Add an entry to `catalog.json` following `reconcile-orders` or `injection-guard`. Use a unique lowercase slug, `category` index (`0`–`6`), `level` (`1`–`3`), bilingual `trap`, three live-steering `prompts` (Start, Mid-run steer, Verify), and an independently derived `expected` result.
4. Edit both `README.md` and `README.zh-CN.md` directly. Add a link and one sentence describing the edge case. In `README.zh-CN.md`, link to `workflows/<id>.md#zh`. Keep section headings and `## Contents` in sync.
5. With Python 3.10+, run `python3 build.py` and `python3 -m unittest -v`. Commit the generated `workflows/<id>.md` and `docs/data.js`, and check both light/dark themes and both languages in `docs/index.html`.
6. Run `for file in docs/*.js; do node --check "$file"; done` and `npx --yes awesome-lint@2.3.0 README.md`.
7. In your pull request, explain how you derived the expected answer and link a redacted field report if you ran it on a desktop agent.

## Browser benchmarks

For a CSV with one clear decision per row, add a `practice` block (including per-row bilingual `reasons`) following `reconcile-orders` or `injection-guard`. Use unique IDs in the first column, 2–4 unambiguous choices, and a rule readers can apply without peeking at the answer key. Independently verify the answer key in `test_catalog.py`, then test both correct and wrong answers plus reset/timer behavior in `docs/try.html` in English and Simplified Chinese.

## Local sandbox CLI

Use `python3 kit.py sandbox ./my-sandbox` to scaffold isolated disposable copies of any sample before pointing a desktop agent at local files. Never test destructive prompts directly on `docs/samples/`.

## 中文说明

欢迎提交新工作流、桌面智能体实测记录（支持 **OpenAI Skydive、Freefall、OpenSky、DeskDive、LocalDive、StarDive** 等）、提示词改写与翻译润色。所有样本须为完全虚构的 UTF-8 纯文本或 CSV，且预期结果可以独立验算；禁止包含真实账号、个人信息、表格公式或对外发送动作。

为 CSV 添加在线浏览器评测时，请参考 `catalog.json` 中的 `reconcile-orders` 或 `injection-guard`，提供清晰的分类规则、唯一首列编号、答案以及每行对应的双语解析（`reasons`），并在 `test_catalog.py` 中独立验算。修改后运行 `python3 build.py`、`python3 -m unittest -v`、`node --check docs/*.js` 及 `npx --yes awesome-lint@2.3.0 README.md`，再用浏览器确认深浅色主题和中英双语显示正常。
