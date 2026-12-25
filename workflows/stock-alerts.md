[All workflows](../README.md) · [简体中文](#zh)

# Build a restock watchlist

**Excel / Numbers** · Spreadsheets · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Negative stock vs exact threshold equality (10 = 10)

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#stock-alerts) · [stock-alerts.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/stock-alerts.csv) · [GitHub](../docs/samples/stock-alerts.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=stock-alerts) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
sku,on_hand,reserved,reorder_at
M1,30,21,10
M2,12,2,10
M3,5,7,2
M4,20,0,5
```

### 1. Start

```text
On a copy, add available stock as on_hand minus reserved. Apply conditional formatting below the reorder threshold.
```

### 2. Change the brief (mid-run steer)

```text
Give negative stock a separate color and keep exact threshold matches unflagged.
```

### 3. Verify

```text
Read each available quantity and tell me which formatting rule applies to it.
```

<details><summary>Expected result</summary>

M1 = 9 low, M2 = 10 normal, M3 = −2 negative, M4 = 20 normal.

</details>

<a id="zh"></a>

# 制作补货预警表

**Excel / Numbers** · 表格处理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 负库存单独预警，且等于补货线时不误标

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#stock-alerts) · [stock-alerts.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/stock-alerts.csv) · [GitHub](../docs/samples/stock-alerts.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=stock-alerts&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
sku,on_hand,reserved,reorder_at
M1,30,21,10
M2,12,2,10
M3,5,7,2
M4,20,0,5
```

### 1. 开始任务

```text
在副本里用现货减预留计算可用库存，用条件格式突出低于补货线的行。
```

### 2. 临时调整（中途纠偏）

```text
负库存改用单独颜色，等于补货线的行不要标记。
```

### 3. 核对结果

```text
逐项读出可用量和命中的格式规则。
```

<details><summary>预期结果</summary>

M1 为 9，偏低。M2 为 10，正常。M3 为负 2，单独预警。M4 为 20，正常。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20stock-alerts)
