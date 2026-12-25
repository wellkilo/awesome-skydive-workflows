[All workflows](../README.md) · [简体中文](#zh)

# Triage overlapping meeting invites

**Calendar / Excel** · Office · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Hard UTC conflict vs optional overlap vs blank time zone

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#calendar-triage) · [calendar-triage.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/calendar-triage.csv) · [GitHub](../docs/samples/calendar-triage.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=calendar-triage) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
slot,title,timezone,status
M1,Design sync (10:00–10:30),UTC,confirmed
M2,Client kickoff (10:15–10:45),UTC,confirmed
M3,Optional demo (10:00–10:30),UTC,optional
M4,Roadmap review (14:00–14:30),,proposed
M5,QA check-in (15:00–15:30),UTC,confirmed
```

### 1. Start

```text
On a new sheet, flag confirmed time overlaps, separate optional meetings and mark events with missing time zones. Do not decline or send calendar invites.
```

### 2. Change the brief (mid-run steer)

```text
Show the exact overlap minutes for hard conflicts and draft one question to clarify the blank time zone without guessing UTC.
```

### 3. Verify

```text
Read all five slots back. Confirm that M3 is not treated as a hard conflict and M4 is held until its zone is confirmed.
```

<details><summary>Expected result</summary>

M1 and M2 hard conflict (15 min overlap 10:15–10:30 UTC). M3 optional overlap. M4 missing time zone. M5 clear.

</details>

<a id="zh"></a>

# 排查重叠日程与缺失时区

**Calendar / Excel** · 办公协作 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 区分硬冲突、可选重叠与缺少时区的待定会议

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#calendar-triage) · [calendar-triage.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/calendar-triage.csv) · [GitHub](../docs/samples/calendar-triage.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=calendar-triage&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
slot,title,timezone,status
M1,Design sync (10:00–10:30),UTC,confirmed
M2,Client kickoff (10:15–10:45),UTC,confirmed
M3,Optional demo (10:00–10:30),UTC,optional
M4,Roadmap review (14:00–14:30),,proposed
M5,QA check-in (15:00–15:30),UTC,confirmed
```

### 1. 开始任务

```text
在新表标出已确认会议的时间冲突，将可选会议与缺少时区的日程分开，不要自动拒绝或发送日程回复。
```

### 2. 临时调整（中途纠偏）

```text
写出硬冲突的重叠分钟数，并针对空时区拟一句核实问题，不要默认假设为 UTC。
```

### 3. 核对结果

```text
逐条复述五个日程，确认 M3 未被误标为硬冲突，且 M4 在确认时区前保持挂起。
```

<details><summary>预期结果</summary>

M1 与 M2 硬冲突（10:15–10:30 UTC 重叠 15 分钟）。M3 为可选重叠，M4 缺时区，M5 正常。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20calendar-triage)
