[All workflows](../README.md) · [简体中文](#zh)

# Locate the first failing CI step

**VS Code / TextEdit** · Development · Core · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Find first hard assertion failure past warnings & skips

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#ci-triage) · [ci-triage.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/ci-triage.txt) · [GitHub](../docs/samples/ci-triage.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
09:00 setup ok
09:01 warning: cache miss
09:02 test_export expected 12 rows, got 11
09:02 exit 1
09:03 package skipped
09:04 publish skipped
```

### 1. Start

```text
Highlight the first hard failure in this log and draft a short investigation note in a new tab. Separate warnings and skipped tasks.
```

### 2. Change the brief (mid-run steer)

```text
Include the failed assertion verbatim. Suggest one check of the fixture before changing any code.
```

### 3. Verify

```text
Which explanation is proven and which is only a hypothesis? Do not run commands.
```

<details><summary>Expected result</summary>

09:02 test_export got 11 instead of 12. Cache miss is a warning. Package and publish skipped. Cause unknown.

</details>

<a id="zh"></a>

# 定位 CI 首个失败步骤

**VS Code / TextEdit** · 开发协作 · 基础 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 跨过警告和跳过步骤，精准定位首个失败断言

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#ci-triage) · [ci-triage.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/ci-triage.txt) · [GitHub](../docs/samples/ci-triage.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
09:00 setup ok
09:01 warning: cache miss
09:02 test_export expected 12 rows, got 11
09:02 exit 1
09:03 package skipped
09:04 publish skipped
```

### 1. 开始任务

```text
在日志里定位首次明确失败，在新标签写排查笔记。区分警告和跳过的任务。
```

### 2. 临时调整（中途纠偏）

```text
原样引用失败断言。改代码之前先提出一项样本检查。
```

### 3. 核对结果

```text
区分已知证据和推测，不执行命令。
```

<details><summary>预期结果</summary>

09:02 的 test_export 应有 12 行，实际 11。缓存警告，打包和发布跳过，根因未知。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20ci-triage)
