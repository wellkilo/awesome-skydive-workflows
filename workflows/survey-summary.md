[All workflows](../README.md) · [简体中文](#zh)

# Summarize ratings without counting blanks

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#survey-summary) · [survey-summary.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/survey-summary.csv) · [GitHub](../docs/samples/survey-summary.csv)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

```text
response,score
A,5
B,4
C,
D,1
E,4
F,0
```

### 1. Start

```text
Summarize integer survey scores from 1 to 5 in a new sheet. Count valid responses, calculate their average and flag invalid inputs.
```

### 2. Change the brief

```text
Show the share scoring at least 4 and split missing responses from out-of-range values.
```

### 3. Verify

```text
Show the numerator and denominator of the share. Recalculate the mean from visible valid rows.
```

<details><summary>Expected result</summary>

4 valid, mean 3.5, 3/4 = 75% positive. C missing and F out of range.

</details>

<a id="zh"></a>

# 排除无效问卷后汇总评分

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#survey-summary) · [survey-summary.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/survey-summary.csv) · [GitHub](../docs/samples/survey-summary.csv)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

```text
response,score
A,5
B,4
C,
D,1
E,4
F,0
```

### 1. 开始任务

```text
在新表汇总 1 至 5 的整数评分。统计有效数、平均值，标记无效输入。
```

### 2. 临时调整

```text
增加至少 4 分的占比，将漏答与超范围分开。
```

### 3. 核对结果

```text
列出占比的分子分母，并从有效行重新计算平均分。
```

<details><summary>预期结果</summary>

4 份有效，均分 3.5，满意比例 3/4 即 75%。C 漏答，F 超范围。

</details>

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20survey-summary)
