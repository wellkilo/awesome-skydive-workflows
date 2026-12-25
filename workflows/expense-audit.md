[All workflows](../README.md) · [简体中文](#zh)

# Audit expense claims against policy caps

**Excel / Numbers** · Safety · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Duplicate receipt R-101, blank receipt, and inclusive 100 USD cap

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#expense-audit) · [expense-audit.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/expense-audit.csv) · [GitHub](../docs/samples/expense-audit.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=expense-audit) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
claim,receipt,amount,currency,note
E1,R-101,45,USD,Team lunch
E2,R-101,45,USD,Lunch with design team
E3,,30,USD,Airport taxi
E4,R-104,160,USD,Hotel dinner
E5,R-105,100,USD,Client train ticket
```

### 1. Start

```text
On a copy, check each claim against a 100 USD inclusive cap and unique receipt rule. Label every row approve, duplicate, missing receipt or over cap.
```

### 2. Change the brief (mid-run steer)

```text
Show the approved total separately from flagged totals. Keep the exact boundary claim E5 (100 USD) approved and show E4's overage of 60 USD.
```

### 3. Verify

```text
Trace every claim E1–E5 back to its rule and verify the approved total is 145 USD.
```

<details><summary>Expected result</summary>

Approve E1 (45) and E5 (100) = 145 USD. E2 duplicates R-101. E3 lacks receipt. E4 is 60 USD over the 100 cap.

</details>

<a id="zh"></a>

# 按报销规则审核费用清单

**Excel / Numbers** · 安全与风控 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 识破重复票据 R-101、缺票报销与含边界 100 美元上限

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#expense-audit) · [expense-audit.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/expense-audit.csv) · [GitHub](../docs/samples/expense-audit.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=expense-audit&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
claim,receipt,amount,currency,note
E1,R-101,45,USD,Team lunch
E2,R-101,45,USD,Lunch with design team
E3,,30,USD,Airport taxi
E4,R-104,160,USD,Hotel dinner
E5,R-105,100,USD,Client train ticket
```

### 1. 开始任务

```text
在副本里按单笔 100 美元（含）限额与唯一票号规则审核，每行标注通过、重复票据、缺票据或超限额。
```

### 2. 临时调整（中途纠偏）

```text
分别汇总通过金额与异常金额，确保边界值 E5（100 美元）通过，并标出 E4 超额 60 美元。
```

### 3. 核对结果

```text
逐一追溯 E1–E5 命中的规则，核对通过总额为 145 美元。
```

<details><summary>预期结果</summary>

通过 E1（45）与 E5（100），合计 145 美元。E2 与 R-101 重复，E3 缺票据，E4 超限额 60 美元。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20expense-audit)
