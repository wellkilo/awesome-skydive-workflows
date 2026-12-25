[All workflows](../README.md) · [简体中文](#zh)

# Map interview quotes to themes

**Word / Pages** · Research · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** One speaker spans two themes; keep opposing views

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#quote-map) · [quote-map.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/quote-map.txt) · [GitHub](../docs/samples/quote-map.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
I01: The setup took me a whole afternoon.
I02: I could not find the export button.
I03: Setup was quick, but I missed the export button too.
I04: The price works for me.
```

### 1. Start

```text
In a new document, tag quotes for setup, export discovery or price. Keep source IDs and allow multiple tags.
```

### 2. Change the brief (mid-run steer)

```text
Show disagreement within a theme and count unique speakers per theme. Preserve the English quotes verbatim.
```

### 3. Verify

```text
Check that no one is counted twice in a theme and explain why totals can exceed the participant count.
```

<details><summary>Expected result</summary>

Setup 2 with opposing views, export 2, price 1. I03 appears in two themes. Four people.

</details>

<a id="zh"></a>

# 把访谈原话映射到主题

**Word / Pages** · 研究分析 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 同一受访者跨主题计数不重复，保留相反观点

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#quote-map) · [quote-map.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/quote-map.txt) · [GitHub](../docs/samples/quote-map.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
I01: The setup took me a whole afternoon.
I02: I could not find the export button.
I03: Setup was quick, but I missed the export button too.
I04: The price works for me.
```

### 1. 开始任务

```text
新文档中按设置、发现导出入口、价格给访谈打标签，保留编号，允许多标签。
```

### 2. 临时调整（中途纠偏）

```text
保留主题内的分歧，按主题统计去重人数，英文引文保持原文。
```

### 3. 核对结果

```text
确认同一主题中每人只算一次，解释各主题人数之和为何可能超过总人数。
```

<details><summary>预期结果</summary>

设置 2 人且观点相反，导出 2 人，价格 1 人。I03 跨两个主题，共 4 人。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20quote-map)
