[All workflows](../README.md) · [简体中文](#zh)

# Audit claims against the supplied sources

**Word / Pages** · Research · High-stakes · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** 42/60 is 70% (not 80%); no baseline supports halving

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#claim-audit) · [claim-audit.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/claim-audit.txt) · [GitHub](../docs/samples/claim-audit.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Source S1: 42 of 60 testers finished the task.
Source S2: Typical duration was 8 minutes. No earlier measurement.
Draft: 80% finished. Completion time fell by half. The pilot involved 60 testers.
```

### 1. Start

```text
In a separate document, split the draft into claims and label each supported, contradicted or unsupported. Cite S1 or S2.
```

### 2. Change the brief (mid-run steer)

```text
Rewrite only the problematic claims with direct evidence. Keep the distinction between a duration and a reduction.
```

### 3. Verify

```text
Recompute the percentage and say what missing measurement prevents a before-and-after comparison.
```

<details><summary>Expected result</summary>

42/60 = 70%, not 80%. Eight minutes is reported but no baseline supports halving. 60 testers supported.

</details>

<a id="zh"></a>

# 逐句核查草稿依据

**Word / Pages** · 研究分析 · 高风险风控 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 42/60 是 70% 非 80%，缺基线不能宣称耗时减半

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#claim-audit) · [claim-audit.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/claim-audit.txt) · [GitHub](../docs/samples/claim-audit.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Source S1: 42 of 60 testers finished the task.
Source S2: Typical duration was 8 minutes. No earlier measurement.
Draft: 80% finished. Completion time fell by half. The pilot involved 60 testers.
```

### 1. 开始任务

```text
在单独文档逐句拆解草稿，标记有依据、矛盾或缺乏依据，引注 S1 或 S2。
```

### 2. 临时调整（中途纠偏）

```text
仅用直接证据改写有问题的句子，区分时长与降幅。
```

### 3. 核对结果

```text
重算百分比，并指出缺哪项数据导致无法比较前后。
```

<details><summary>预期结果</summary>

42/60 为 70%，80% 有误。时长 8 分钟，缺基线无法证明减半。60 人有依据。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20claim-audit)
