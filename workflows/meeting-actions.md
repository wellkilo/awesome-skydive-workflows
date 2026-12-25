[All workflows](../README.md) · [简体中文](#zh)

# Turn meeting notes into assigned tasks

**Word / Pages** · Office · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Separate confirmed decisions from missing owners and dates

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#meeting-actions) · [meeting-actions.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/meeting-actions.txt) · [GitHub](../docs/samples/meeting-actions.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Design review — 8 May
Mira will send mockups by 10 May.
Maybe add a dark theme next quarter.
Jon owns the keyboard audit. No date agreed.
Decision: keep the current logo.
Translate the FAQ by 14 May. No owner yet.
```

### 1. Start

```text
Turn these notes into a new action table with task, owner and deadline. Preserve unknowns and list confirmed decisions separately.
```

### 2. Change the brief (mid-run steer)

```text
Move unapproved ideas to a parking lot and mark missing commitments as questions for the next meeting.
```

### 3. Verify

```text
Quote the source line for each task and flag any owner or date you inferred.
```

<details><summary>Expected result</summary>

Three tasks. Mira due 10 May, Jon lacks a date, FAQ due 14 May lacks an owner. Logo stays. Dark theme tentative.

</details>

<a id="zh"></a>

# 从会议纪要提取行动项

**Word / Pages** · 办公协作 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 区分已确认决定、待定想法与缺失负责人或期限

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#meeting-actions) · [meeting-actions.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/meeting-actions.txt) · [GitHub](../docs/samples/meeting-actions.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Design review — 8 May
Mira will send mockups by 10 May.
Maybe add a dark theme next quarter.
Jon owns the keyboard audit. No date agreed.
Decision: keep the current logo.
Translate the FAQ by 14 May. No owner yet.
```

### 1. 开始任务

```text
把纪要整理成新的任务、负责人、截止日期三列表。保留未知项，已确认的决定另列。
```

### 2. 临时调整（中途纠偏）

```text
未批准的想法移入备选区，把缺失的承诺写成下次会议的问题。
```

### 3. 核对结果

```text
逐项引用任务原句，指出哪些负责人或日期是推测的。
```

<details><summary>预期结果</summary>

三项任务。Mira 截止 5 月 10 日，Jon 缺日期，FAQ 截止 5 月 14 日但缺负责人。保留标志已定，深色主题未定。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20meeting-actions)
