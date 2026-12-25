[All workflows](../README.md) · [简体中文](#zh)

# Chart weekly orders by channel

**Excel / Numbers** · Spreadsheets · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Stacked channel counts + WoW growth with W01 blank

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#weekly-sales) · [weekly-sales.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/weekly-sales.csv) · [GitHub](../docs/samples/weekly-sales.csv)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
week,channel,orders
W01,Web,40
W01,Store,60
W02,Web,60
W02,Store,40
W03,Web,90
W03,Store,60
```

### 1. Start

```text
Build a pivot table by week and channel, then insert a stacked column chart of orders on a new tab.
```

### 2. Change the brief (mid-run steer)

```text
Keep absolute counts. Add a separate week-over-week total growth column outside the chart and leave week one blank.
```

### 3. Verify

```text
Read the three bar totals and verify the last growth rate from the source rows.
```

<details><summary>Expected result</summary>

Totals 100, 100, 150. Growth blank, 0%, 50%. W03 splits 90 Web and 60 Store.

</details>

<a id="zh"></a>

# 按渠道制作每周订单图

**Excel / Numbers** · 表格处理 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 按渠道堆积计数与周环比（首周留空）

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#weekly-sales) · [weekly-sales.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/weekly-sales.csv) · [GitHub](../docs/samples/weekly-sales.csv)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
week,channel,orders
W01,Web,40
W01,Store,60
W02,Web,60
W02,Store,40
W03,Web,90
W03,Store,60
```

### 1. 开始任务

```text
在新页按周和渠道生成数据透视表，插入按渠道堆积的订单柱状图。
```

### 2. 临时调整（中途纠偏）

```text
图里保留绝对数量。在图外加总订单环比增幅列，首周留空。
```

### 3. 核对结果

```text
读出三根柱子的总数，用原始行验算最后一周的环比。
```

<details><summary>预期结果</summary>

总计 100、100、150。增幅为空、0%、50%。第三周线上 90，门店 60。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20weekly-sales)
