[All workflows](../README.md) · [简体中文](#zh)

# Shorten mobile UI copy without losing meaning

**Text editor / Figma** · Design · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Strict <16 char button limit + safe offline recovery copy

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#mobile-copy) · [mobile-copy.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/mobile-copy.txt) · [GitHub](../docs/samples/mobile-copy.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
Confirm button: Click here to save your changes
Cancel button: Go back without saving
Error: Something went wrong.
Context: offline, local changes retained, retry available
```

### 1. Start

```text
Draft English replacements in a new text frame. Keep button labels under 16 characters each and make the error actionable.
```

### 2. Change the brief (mid-run steer)

```text
State that local changes are safe while offline. Distinguish saving from discarding.
```

### 3. Verify

```text
Count characters including spaces for each button and show how a user would recover.
```

<details><summary>Expected result</summary>

One valid pair is Save changes and Discard. Error mentions offline, local retention and retry. Both labels under 16.

</details>

<a id="zh"></a>

# 精简移动端按钮和错误文案

**Text editor / Figma** · 设计与内容 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 严格少于 16 字符，明确离线修改未丢失可重试

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#mobile-copy) · [mobile-copy.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/mobile-copy.txt) · [GitHub](../docs/samples/mobile-copy.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
Confirm button: Click here to save your changes
Cancel button: Go back without saving
Error: Something went wrong.
Context: offline, local changes retained, retry available
```

### 1. 开始任务

```text
新建文本框写英文替代文案。每个按钮少于 16 个字符，错误信息需给出操作办法。
```

### 2. 临时调整（中途纠偏）

```text
说明离线时本地修改仍保留，区分保存与放弃。
```

### 3. 核对结果

```text
逐个统计按钮字符数，包含空格，说明用户如何恢复。
```

<details><summary>预期结果</summary>

可用 Save changes 和 Discard。错误信息提及离线、本地保留及重试。两项均少于 16 字符。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20mobile-copy)
