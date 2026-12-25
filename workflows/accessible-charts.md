[All workflows](../README.md) · [简体中文](#zh)

# Write accessible chart descriptions

**PowerPoint / Keynote** · Design · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Convey all counts + peak without color or guessed cause

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#accessible-charts) · [accessible-charts.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/accessible-charts.txt) · [GitHub](../docs/samples/accessible-charts.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Support requests
Monday 12
Tuesday 30
Wednesday 18
Note: no root cause measured
```

### 1. Start

```text
Create a new slide with an editable column chart for daily support requests. Label each bar directly.
```

### 2. Change the brief (mid-run steer)

```text
Add alt text with the highest day and all three counts. Use a visible caption if the app has no alt text field.
```

### 3. Verify

```text
Read the description without looking at colors. Check that it does not invent a reason for the peak.
```

<details><summary>Expected result</summary>

Monday 12, Tuesday peak 30, Wednesday 18. No explanation of cause. Report caption fallback if used.

</details>

<a id="zh"></a>

# 为图表添加无障碍说明

**PowerPoint / Keynote** · 设计与内容 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 不依赖颜色传达峰值与全部数值，不臆测原因

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#accessible-charts) · [accessible-charts.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/accessible-charts.txt) · [GitHub](../docs/samples/accessible-charts.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Support requests
Monday 12
Tuesday 30
Wednesday 18
Note: no root cause measured
```

### 1. 开始任务

```text
新建幻灯片，用可编辑柱状图展示每日支持请求量，直接标记每根柱子。
```

### 2. 临时调整（中途纠偏）

```text
在替代文本写明最高日和三天数值。若软件没有替代文本入口，改用可见图注。
```

### 3. 核对结果

```text
不依赖颜色复述图表，核对没有虚构峰值原因。
```

<details><summary>预期结果</summary>

周一 12，周二最高 30，周三 18。没有原因推断。若改用图注需说明。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20accessible-charts)
