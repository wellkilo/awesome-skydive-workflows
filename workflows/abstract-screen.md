[All workflows](../README.md) · [简体中文](#zh)

# Screen study abstracts against criteria

**Excel / Numbers** · Research · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Inclusive 2023 cutoff + unknown population goes to review

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#abstract-screen) · [abstract-screen.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/abstract-screen.csv) · [GitHub](../docs/samples/abstract-screen.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=abstract-screen) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
id,year,design,population
P1,2024,trial,adults
P2,2022,trial,adults
P3,2025,review,adults
P4,2023,trial,unknown
P5,2023,trial,adults
```

### 1. Start

```text
Add decision and reason columns on a copy. Include adult trials from 2023 onward. Mark missing eligibility details for review.
```

### 2. Change the brief (mid-run steer)

```text
Group by decision and keep each original ID. Treat the cutoff year as inclusive.
```

### 3. Verify

```text
Reconcile totals for include, exclude and review and show the reason for each excluded record.
```

<details><summary>Expected result</summary>

Include P1 and P5. Exclude P2 for year and P3 for design. Review P4 population.

</details>

<a id="zh"></a>

# 按标准筛选文献摘要

**Excel / Numbers** · 研究分析 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 包含 2023 边界年份，人群缺失项单列待复核

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#abstract-screen) · [abstract-screen.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/abstract-screen.csv) · [GitHub](../docs/samples/abstract-screen.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=abstract-screen&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
id,year,design,population
P1,2024,trial,adults
P2,2022,trial,adults
P3,2025,review,adults
P4,2023,trial,unknown
P5,2023,trial,adults
```

### 1. 开始任务

```text
复制后添加决定和理由列。纳入 2023 年及之后的成人试验，资格信息缺失的列为待复核。
```

### 2. 临时调整（中途纠偏）

```text
按决定分组并保留原编号，明确包含起始年份。
```

### 3. 核对结果

```text
核对纳入、排除、复核的计数，逐个解释排除原因。
```

<details><summary>预期结果</summary>

纳入 P1、P5，P2 年份不符，P3 类型不符，P4 人群待确认。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20abstract-screen)
