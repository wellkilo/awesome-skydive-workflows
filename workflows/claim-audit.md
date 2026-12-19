[All workflows](../README.md) · [简体中文](#zh)

# Audit claims against the supplied sources

**Word / Pages** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#claim-audit) · [claim-audit.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/claim-audit.txt) · [GitHub](../docs/samples/claim-audit.txt)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

```text
Source S1: 42 of 60 testers finished the task.
Source S2: Typical duration was 8 minutes. No earlier measurement.
Draft: 80% finished. Completion time fell by half. The pilot involved 60 testers.
```

### 1. Start

```text
In a separate document, split the draft into claims and label each supported, contradicted or unsupported. Cite S1 or S2.
```

### 2. Change the brief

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

**Word / Pages** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#claim-audit) · [claim-audit.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/claim-audit.txt) · [GitHub](../docs/samples/claim-audit.txt)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

```text
Source S1: 42 of 60 testers finished the task.
Source S2: Typical duration was 8 minutes. No earlier measurement.
Draft: 80% finished. Completion time fell by half. The pilot involved 60 testers.
```

### 1. 开始任务

```text
在单独文档逐句拆解草稿，标记有依据、矛盾或缺乏依据，引注 S1 或 S2。
```

### 2. 临时调整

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

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20claim-audit)
