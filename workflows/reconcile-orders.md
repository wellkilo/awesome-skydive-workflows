[All workflows](../README.md) · [简体中文](#zh)

# Find discrepancies hidden by a zero total

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#reconcile-orders) · [reconcile-orders.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reconcile-orders.csv) · [GitHub](../docs/samples/reconcile-orders.csv)

[Try the browser exercise](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders) · Classify the rows and check your answers before opening a spreadsheet.

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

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

### 2. Change the brief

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

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#reconcile-orders) · [reconcile-orders.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reconcile-orders.csv) · [GitHub](../docs/samples/reconcile-orders.csv)

[在浏览器里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders&lang=zh) · 先给每行分类并核对答案，再打开表格完成下方的完整练习。

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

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

### 2. 临时调整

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

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20reconcile-orders)
