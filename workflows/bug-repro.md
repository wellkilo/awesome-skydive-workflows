[All workflows](../README.md) · [简体中文](#zh)

# Turn a rough bug note into a reproduction guide

**VS Code / TextEdit** · Development · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Bug happens after clearing filter, not applying it

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#bug-repro) · [bug-repro.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/bug-repro.txt) · [GitHub](../docs/samples/bug-repro.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Build 42 / macOS / Chrome
Opened Reports > set Region to West > applied > cleared Region.
Expected all regions again. Still seeing West until refresh.
Happened 2/3 times. No console log captured.
```

### 1. Start

```text
Draft a GitHub issue in a new local Markdown file with environment, numbered steps, expected and observed behavior. Do not post.
```

### 2. Change the brief (mid-run steer)

```text
Add frequency, temporary workaround and one request for missing evidence. Keep unknown browser versions explicit.
```

### 3. Verify

```text
Read the steps in order and check that the symptom appears after clearing the filter, not applying it.
```

<details><summary>Expected result</summary>

Build 42, Chrome on macOS. West persists after clearing, 2/3 trials, refresh helps. No fabricated log.

</details>

<a id="zh"></a>

# 把零散反馈写成复现步骤

**VS Code / TextEdit** · 开发协作 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 异常发生在清空筛选之后，并明确缺失日志

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#bug-repro) · [bug-repro.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/bug-repro.txt) · [GitHub](../docs/samples/bug-repro.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Build 42 / macOS / Chrome
Opened Reports > set Region to West > applied > cleared Region.
Expected all regions again. Still seeing West until refresh.
Happened 2/3 times. No console log captured.
```

### 1. 开始任务

```text
在新本地 Markdown 文档起草 GitHub 工单，分环境、复现步骤、预期与实际，不发布。
```

### 2. 临时调整（中途纠偏）

```text
补充频率、临时办法和一项待补证据，标明浏览器版本未知。
```

### 3. 核对结果

```text
顺序复述步骤，确认症状发生在清空筛选之后。
```

<details><summary>预期结果</summary>

构建 42，macOS 上的 Chrome。清除后仍显示西区，三次中两次出现，刷新恢复。未编造日志。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20bug-repro)
