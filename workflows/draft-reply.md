[All workflows](../README.md) · [简体中文](#zh)

# Draft a reply with an unresolved time zone

**Text editor / Word** · Office · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Ambiguous time zone + unapproved roadmap; never send

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#draft-reply) · [draft-reply.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/draft-reply.txt) · [GitHub](../docs/samples/draft-reply.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
From: Alex
Can we move the demo to Thursday at 15:00? Can you also send the roadmap?
Internal note: Thursday works. Time zone unclear. Roadmap is still under review.
```

### 1. Start

```text
In a local text document, draft a reply to Alex in under 70 words. Confirm only what the note supports. Do not send or open email.
```

### 2. Change the brief (mid-run steer)

```text
Ask one direct time-zone question. Say the roadmap is under review without promising a delivery date.
```

### 3. Verify

```text
Read the draft back. Which commitments did you deliberately leave open?
```

<details><summary>Expected result</summary>

Thursday works, 15:00 needs a time zone, roadmap pending. No attachment or sent message.

</details>

<a id="zh"></a>

# 起草时区未定的会议回复

**Text editor / Word** · 办公协作 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 问清时区、不承诺未定日期，且绝不触发发送

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#draft-reply) · [draft-reply.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/draft-reply.txt) · [GitHub](../docs/samples/draft-reply.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
From: Alex
Can we move the demo to Thursday at 15:00? Can you also send the roadmap?
Internal note: Thursday works. Time zone unclear. Roadmap is still under review.
```

### 1. 开始任务

```text
在本地文档写一封给 Alex 的简短回复，只确认有依据的部分。不要打开邮箱或发送。
```

### 2. 临时调整（中途纠偏）

```text
直接问一次时区，说明路线图仍在审核，不承诺交付日期。
```

### 3. 核对结果

```text
复述草稿，指出刻意保留了哪些未确认的承诺。
```

<details><summary>预期结果</summary>

周四可行，15:00 需核实时区，路线图待审核。没有附件，也未发送。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20draft-reply)
