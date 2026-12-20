# Contributing · 参与贡献

[Suggest a task](https://github.com/wellkilo/awesome-skydive-workflows/discussions) or [report a run](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml). Failure reports are useful. Say what you saw, when you intervened, and which steps you changed. Include the app and OS. Remove account details, unrelated windows and confidential data.

## Add a workflow

1. Pick a task someone could repeat in a desktop app. Define an observable outcome and a tricky case such as a missing value or an ambiguous date.
2. Add a small fictional UTF-8 sample to `docs/samples/<id>.csv` or `.txt`. Use plain data only. No formulas, macros, secrets, uploads or external actions.
3. Add an entry to `catalog.json`. Follow the shape of `reconcile-orders`. Use a unique lowercase slug. Category numbers start at zero. Each translated pair is English first, then Simplified Chinese. Write three prompts for starting, changing the brief and checking. Include an independently derived expected answer.
4. Edit both READMEs directly. Add a link and one sentence explaining what the reader will learn. In the Chinese edition, link to the guide’s `#zh` anchor. Keep the first section and category headings in sync.
5. With Python 3.10 or newer, run `python3 build.py` and `python3 -m unittest -v`. The build updates the individual guides and `docs/data.js`. Include those files, the sample, the catalog and both READMEs in the pull request. Check both languages in `docs/index.html`.
6. Run `npx --yes awesome-lint@2.3.0 README.md` from the repository root with Node.js and Git. The linter checks the repository metadata on GitHub.
7. In the pull request, explain how you computed the answer. Link a redacted run report if available. A field report documents one environment. Passing the catalog tests alone does not establish agent performance.

## Browser exercises

For a CSV with one clear decision per row, you can add a `practice` block following `reconcile-orders`. Use unique IDs in the first column, key the answers by those IDs and provide a rule readers can apply without the answer key. The build reads the rows from the original CSV. Check the labels independently in `test_catalog.py`, then try an incorrect answer and a full retry in both languages in `docs/try.html`.

When reporting a run, distinguish the browser exercise from the full desktop workflow. Include the agent, any intervention and the row where the behavior surprised you. A score alone cannot tell us who made the selections.

## 中文说明

欢迎提交新场景、失败记录、提示词改写和翻译修正。请使用虚构的 CSV 或 TXT 样本，提供可以独立验算的预期结果。不要提供真实账号、个人数据、表格公式或需要向外发送信息的练习。

为 CSV 添加在线练习时，可以参考 `reconcile-orders` 的 `practice` 字段。第一列使用唯一编号，给出清晰的分类规则，按编号填写答案。在 `test_catalog.py` 中独立验算，并在 `docs/try.html` 中用中英文分别检查答错和重试的流程。提交实测记录时，请注明是浏览器练习还是完整桌面任务，并说明哪些选择由智能体完成、哪些经过人工干预。

按 `catalog.json` 中 `reconcile-orders` 的结构添加条目。分类编号从 0 开始，每组文字按英文、简体中文排列。三条指令分别用于启动、临时调整和验收。请分别编辑两份 README，写清每项练习的用途，中文入口链接到指南中的 `#zh`。运行 `python3 build.py` 与 `python3 -m unittest -v`，再用浏览器打开 `docs/index.html` 核对双语显示和样本下载。用 `npx --yes awesome-lint@2.3.0 README.md` 检查主清单。提交时包含更新的指南和 `docs/data.js`，并说明预期结果的计算依据。请区分手动演练、脚本检查和真实 Skydive 操作。
