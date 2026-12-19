[All workflows](../README.md) · [简体中文](#zh)

# Build a restock watchlist

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#stock-alerts) · [stock-alerts.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/stock-alerts.csv) · [GitHub](../docs/samples/stock-alerts.csv)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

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

### 2. Change the brief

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

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#stock-alerts) · [stock-alerts.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/stock-alerts.csv) · [GitHub](../docs/samples/stock-alerts.csv)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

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

### 2. 临时调整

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

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20stock-alerts)
