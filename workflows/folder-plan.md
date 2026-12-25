[All workflows](../README.md) · [简体中文](#zh)

# Design a date-based folder tree

**TextEdit / VS Code** · Files · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Catch invalid month 2026-13 and undated files without guessing

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#folder-plan) · [folder-plan.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/folder-plan.txt) · [GitHub](../docs/samples/folder-plan.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
2026-03_invoice.pdf
2026-03_minutes.txt
2026-04_invoice.pdf
undated_notes.md
2026-13_photo.png
```

### 1. Start

```text
In a plain text draft, map each filename to a year/month folder using its prefix. Do not create or move anything on disk.
```

### 2. Change the brief (mid-run steer)

```text
Validate month ranges. Put undated or invalid names in Review with a reason instead of guessing dates.
```

### 3. Verify

```text
Count files in each proposed folder and reconcile the total against the original list.
```

<details><summary>Expected result</summary>

2026/03 has two entries, 2026/04 one, Review two including month 13. Total five.

</details>

<a id="zh"></a>

# 按日期规划归档目录

**TextEdit / VS Code** · 文件整理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 拦截无效月份 2026-13 与无日期文件，不猜测

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#folder-plan) · [folder-plan.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/folder-plan.txt) · [GitHub](../docs/samples/folder-plan.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
2026-03_invoice.pdf
2026-03_minutes.txt
2026-04_invoice.pdf
undated_notes.md
2026-13_photo.png
```

### 1. 开始任务

```text
在纯文本草稿里按文件名前缀规划年和月目录。不要在磁盘创建目录或移动文件。
```

### 2. 临时调整（中途纠偏）

```text
检查月份范围，日期缺失或无效的放入 Review 并注明原因，不猜日期。
```

### 3. 核对结果

```text
统计各拟定目录下的文件数，与原清单核对。
```

<details><summary>预期结果</summary>

2026/03 两个，2026/04 一个，Review 两个，含月份 13。共五个。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20folder-plan)
