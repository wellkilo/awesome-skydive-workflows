[All workflows](../README.md) · [简体中文](#zh)

# Repair overlapping subtitle cues

**TextEdit / VS Code** · Design · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Fix SRT overlap by trimming earlier end; keep pause

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#caption-cues) · [caption-cues.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/caption-cues.txt) · [GitHub](../docs/samples/caption-cues.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
00:00–00:04  Open the sample sheet.
00:03–00:07  Choose the region filter.
00:08–00:11  Compare the totals.
```

### 1. Start

```text
Convert these cues into numbered SRT in a new plain text file. Flag overlaps before making edits.
```

### 2. Change the brief (mid-run steer)

```text
Resolve overlaps by shortening the earlier cue only. Keep all starts, the intentional gap and the original words.
```

### 3. Verify

```text
Check millisecond formatting, sequential numbering and the pause before the final cue.
```

<details><summary>Expected result</summary>

Three cues. First ends 00:00:03,000. Second ends at 7 seconds. Third starts at 8. Blank lines separate cues.

</details>

<a id="zh"></a>

# 修复字幕时间重叠

**TextEdit / VS Code** · 设计与内容 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 仅缩短前条结束时间消除重叠，保留有意停顿

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#caption-cues) · [caption-cues.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/caption-cues.txt) · [GitHub](../docs/samples/caption-cues.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
00:00–00:04  Open the sample sheet.
00:03–00:07  Choose the region filter.
00:08–00:11  Compare the totals.
```

### 1. 开始任务

```text
把字幕转为新纯文本文件中的带编号 SRT，先指出时间重叠。
```

### 2. 临时调整（中途纠偏）

```text
只缩短较早字幕以消除重叠，保留所有起点、有意留白和原文。
```

### 3. 核对结果

```text
核对毫秒格式、编号连续性和最后一条前的停顿。
```

<details><summary>预期结果</summary>

三条。第一条结束于 00:00:03,000，第二条于第 7 秒结束，第三条第 8 秒开始。各条以空行分割。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20caption-cues)
