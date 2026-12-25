[All workflows](../README.md) · [简体中文](#zh)

# Build an evidence matrix

**Word / Pages** · Research · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Unmeasured qualitative rate is N/A, never 0%

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#evidence-matrix) · [evidence-matrix.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/evidence-matrix.txt) · [GitHub](../docs/samples/evidence-matrix.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Study A (pilot): 10 people, 8 completed, no control.
Study B (trial): 100 people, 72 completed, control 68 of 100.
Study C (interviews): 6 people, no completion measure.
```

### 1. Start

```text
Create a table of study type, sample, completion rate, comparator and limitation. Calculate rates only when measured.
```

### 2. Change the brief (mid-run steer)

```text
Add the difference in percentage points for the controlled study. Do not pool the studies.
```

### 3. Verify

```text
Check every denominator and explain why an interview with no rate should not be shown as zero.
```

<details><summary>Expected result</summary>

A 80% without control. B 72% vs 68%, gap 4 percentage points. C unmeasured.

</details>

<a id="zh"></a>

# 建立研究证据矩阵

**Word / Pages** · 研究分析 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 访谈无完成率指标，不能写成 0% 或强行合并

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#evidence-matrix) · [evidence-matrix.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/evidence-matrix.txt) · [GitHub](../docs/samples/evidence-matrix.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Study A (pilot): 10 people, 8 completed, no control.
Study B (trial): 100 people, 72 completed, control 68 of 100.
Study C (interviews): 6 people, no completion measure.
```

### 1. 开始任务

```text
制作研究类型、样本、完成率、对照和局限性表格。只对有测量值的研究计算比例。
```

### 2. 临时调整（中途纠偏）

```text
为有对照的研究增加百分点差值，不把所有研究合并。
```

### 3. 核对结果

```text
核对每个分母，解释访谈没有完成率为什么不能写成零。
```

<details><summary>预期结果</summary>

A 为 80%，无对照。B 为 72% 对 68%，差 4 个百分点。C 未测量。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20evidence-matrix)
