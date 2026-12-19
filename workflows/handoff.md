[All workflows](../README.md) · [简体中文](#zh)

# Prepare a shift handoff

**Word / Pages** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#handoff) · [handoff.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/handoff.txt) · [GitHub](../docs/samples/handoff.txt)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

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

### 2. Change the brief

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

**Word / Pages** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#handoff) · [handoff.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/handoff.txt) · [GitHub](../docs/samples/handoff.txt)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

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

### 2. 临时调整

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

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20handoff)
