[All workflows](../README.md) · [简体中文](#zh)

# Prepare a shift handoff

**Word / Pages** · Office · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Escalate only after a 3rd retry failure, not immediately

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#handoff) · [handoff.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/handoff.txt) · [GitHub](../docs/samples/handoff.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Shift A
Ticket 18: customer replied. Lee to review after lunch.
Ticket 19: resolved at 11:00.
Ticket 20: retry failed twice. Escalate to Dana if third retry fails.
Ticket 21: waiting for customer details.
```

### 1. Start

```text
Create a handoff table with open tickets, next action and escalation condition. Keep resolved items in a footer.
```

### 2. Change the brief (mid-run steer)

```text
Bring conditional escalations to the top. Do not perform any retries or contact anyone.
```

### 3. Verify

```text
Check the retry count and distinguish the owner of the next action from the person to notify later.
```

<details><summary>Expected result</summary>

20 leads with two failed retries, Dana only after a third failure. 18 Lee, 21 waiting, 19 resolved.

</details>

<a id="zh"></a>

# 编写值班交接单

**Word / Pages** · 办公协作 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 区分下次执行人与“第三次失败后才升级”的条件

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#handoff) · [handoff.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/handoff.txt) · [GitHub](../docs/samples/handoff.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Shift A
Ticket 18: customer replied. Lee to review after lunch.
Ticket 19: resolved at 11:00.
Ticket 20: retry failed twice. Escalate to Dana if third retry fails.
Ticket 21: waiting for customer details.
```

### 1. 开始任务

```text
生成交接表，列出未完成工单、下一步和升级条件，已解决项放页脚。
```

### 2. 临时调整（中途纠偏）

```text
把有条件升级的事项放最上面。不要实际重试或联系任何人。
```

### 3. 核对结果

```text
核对重试次数，区分下一步执行者和将来可能通知的人。
```

<details><summary>预期结果</summary>

20 排首位，目前失败两次，第三次失败后才通知 Dana。18 归 Lee，21 等补充，19 已解决。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20handoff)
