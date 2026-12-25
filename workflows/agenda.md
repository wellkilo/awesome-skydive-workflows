[All workflows](../README.md) · [简体中文](#zh)

# Fit an agenda into a fixed slot

**Word / Pages** · Office · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Compress 35 min to 30 min by trimming only the demo

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#agenda) · [agenda.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/agenda.txt) · [GitHub](../docs/samples/agenda.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Start 09:30
End 10:00
Welcome 5 min
Demo 15 min
Questions 12 min
Next steps 3 min
```

### 1. Start

```text
Draft a timed agenda from these estimates and tell me how many minutes over the slot it runs.
```

### 2. Change the brief (mid-run steer)

```text
Keep questions and next steps intact. Shorten only the demo to fit. Show revised time ranges.
```

### 3. Verify

```text
Walk through the handoffs and check for gaps, overlaps or a late finish.
```

<details><summary>Expected result</summary>

Originally 35 minutes. Revised starts 09:30, 09:35, 09:45, 09:57. Demo 10 minutes. Ends 10:00.

</details>

<a id="zh"></a>

# 把超时议程压回半小时

**Word / Pages** · 办公协作 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 35 分钟压到 30 分钟，仅压缩演示保留问答

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#agenda) · [agenda.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/agenda.txt) · [GitHub](../docs/samples/agenda.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Start 09:30
End 10:00
Welcome 5 min
Demo 15 min
Questions 12 min
Next steps 3 min
```

### 1. 开始任务

```text
按估时排出有起止时间的议程草案，告诉我超出时段几分钟。
```

### 2. 临时调整（中途纠偏）

```text
问答和后续安排时长不变，只压缩演示，标出调整后的每段起止时间。
```

### 3. 核对结果

```text
逐段核对交接时间，检查空档、重叠或延时。
```

<details><summary>预期结果</summary>

原计划 35 分钟。新起点依次为 09:30、09:35、09:45、09:57，演示 10 分钟，10:00 结束。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20agenda)
