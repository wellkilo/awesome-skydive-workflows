[All workflows](../README.md) · [简体中文](#zh)

# Screen study abstracts against criteria

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#abstract-screen) · [abstract-screen.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/abstract-screen.csv) · [GitHub](../docs/samples/abstract-screen.csv)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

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

### 2. Change the brief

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

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#abstract-screen) · [abstract-screen.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/abstract-screen.csv) · [GitHub](../docs/samples/abstract-screen.csv)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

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

### 2. 临时调整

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

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20abstract-screen)
