[All workflows](../README.md) · [简体中文](#zh)

# Triage a GitHub issue backlog

**Excel / Numbers** · Development · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Data loss first; Windows encoding ≠ Mac CSV export

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#issue-triage) · [issue-triage.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/issue-triage.csv) · [GitHub](../docs/samples/issue-triage.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
id,area,report
17,export,CSV empty with date filter on Mac
18,editor,Undo loses unsaved paragraph
19,export,Date-filtered CSV has headers only on macOS
20,editor,Request shortcut for heading
21,export,CSV encoding differs on Windows
```

### 1. Start

```text
On a copy, label each report bug or request. Suggest likely duplicates and a first issue to investigate. Leave GitHub unchanged.
```

### 2. Change the brief (mid-run steer)

```text
Prioritize potential data loss. Keep duplicate candidates separate until a matching reproduction is confirmed.
```

### 3. Verify

```text
Explain why reports about the same feature may be unrelated and check that all IDs remain visible.
```

<details><summary>Expected result</summary>

18 first. 17 and 19 likely overlap. 21 is an encoding issue. 20 is a request. Five rows retained.

</details>

<a id="zh"></a>

# 对 GitHub 工单分级去重

**Excel / Numbers** · 开发协作 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 数据丢失优先，Windows 编码缺陷不是 Mac 重复工单

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#issue-triage) · [issue-triage.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/issue-triage.csv) · [GitHub](../docs/samples/issue-triage.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
id,area,report
17,export,CSV empty with date filter on Mac
18,editor,Undo loses unsaved paragraph
19,export,Date-filtered CSV has headers only on macOS
20,editor,Request shortcut for heading
21,export,CSV encoding differs on Windows
```

### 1. 开始任务

```text
在副本里给工单标注缺陷或需求，推荐疑似重复项及首个排查对象，不修改 GitHub。
```

### 2. 临时调整（中途纠偏）

```text
优先考虑可能丢数据的问题。复现一致前保留疑似重复的两行。
```

### 3. 核对结果

```text
说明同一功能的报告为何可能无关，并核对所有编号仍可见。
```

<details><summary>预期结果</summary>

先查 18。17 和 19 疑似重复，21 是编码问题，20 为需求。五行都保留。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20issue-triage)
