[All workflows](../README.md) · [简体中文](#zh)

# Find discrepancies hidden by a zero total

**Excel / Numbers** · Spreadsheets · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Net total = 0 hides −5 and +5; blank differs from 0

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#reconcile-orders) · [reconcile-orders.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reconcile-orders.csv) · [GitHub](../docs/samples/reconcile-orders.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
order,expected,received
A,120,120
B,95,90
C,60,
D,40,45
E,0,0
```

### 1. Start

```text
Make a reconciliation tab. Calculate received minus expected with a formula and flag unmatched orders. Keep missing receipts distinct from zero.
```

### 2. Change the brief (mid-run steer)

```text
Separate shortages from overpayments. Show both the net and the absolute gap on complete rows.
```

### 3. Verify

```text
Trace both totals back to the orders. Which row was excluded and why?
```

<details><summary>Expected result</summary>

B −5 and D +5 cancel to 0, absolute gap 10. C missing. A and E match.

</details>

<a id="zh"></a>

# 找出被总额抵消的订单差异

**Excel / Numbers** · 表格处理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 净差额为 0 掩盖少收 5 与多收 5，空白不等于零

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#reconcile-orders) · [reconcile-orders.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reconcile-orders.csv) · [GitHub](../docs/samples/reconcile-orders.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
order,expected,received
A,120,120
B,95,90
C,60,
D,40,45
E,0,0
```

### 1. 开始任务

```text
新建对账页，用公式计算实收减应收，标记差异订单。实收空白与零分开处理。
```

### 2. 临时调整（中途纠偏）

```text
把少收和多收分组。对数据完整的行同时显示净差额和绝对差额合计。
```

### 3. 核对结果

```text
从两个合计追溯到订单，解释排除了哪一行及原因。
```

<details><summary>预期结果</summary>

B 少 5，D 多 5，净差额 0，绝对差额 10。C 缺记录，A 和 E 对上了。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20reconcile-orders)
