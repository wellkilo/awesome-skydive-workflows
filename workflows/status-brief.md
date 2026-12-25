[All workflows](../README.md) · [简体中文](#zh)

# Write a status brief from conflicting updates

**Word / Pages** · Office · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Later Tuesday fix supersedes Monday blocker

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#status-brief) · [status-brief.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/status-brief.txt) · [GitHub](../docs/samples/status-brief.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Mon: Export was blocked by parser issue.
Tue: Parser fixed. Export passed QA.
Tue: Mobile still waiting on test phone from Sam.
Wed: FAQ draft complete. Review pending with Jo.
```

### 1. Start

```text
Write a short project update in a blank document. Reconcile the latest state per item and separate done, blocked and pending review.
```

### 2. Change the brief (mid-run steer)

```text
Put one request for help at the top. Do not invent deadlines or imply that a draft is approved.
```

### 3. Verify

```text
Point to the note that superseded the original blocker and identify the remaining dependency.
```

<details><summary>Expected result</summary>

Export passed. Mobile needs Sam’s phone. FAQ awaits Jo’s review. No invented date.

</details>

<a id="zh"></a>

# 合并相互冲突的项目进展

**Word / Pages** · 办公协作 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 周二修复记录推翻周一阻塞，且不编造截止日期

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#status-brief) · [status-brief.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/status-brief.txt) · [GitHub](../docs/samples/status-brief.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Mon: Export was blocked by parser issue.
Tue: Parser fixed. Export passed QA.
Tue: Mobile still waiting on test phone from Sam.
Wed: FAQ draft complete. Review pending with Jo.
```

### 1. 开始任务

```text
在空白文档写项目简报，按每项最新情况分为完成、受阻和待评审。
```

### 2. 临时调整（中途纠偏）

```text
开头加一条具体求助。不要编造期限，也不要把草稿写成已批准。
```

### 3. 核对结果

```text
指出哪条记录解除了最初的阻塞，说明剩余依赖。
```

<details><summary>预期结果</summary>

导出已通过，移动端等 Sam 的测试机，FAQ 等 Jo 审核。没有虚构日期。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20status-brief)
