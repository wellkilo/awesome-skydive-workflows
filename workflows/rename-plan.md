[All workflows](../README.md) · [简体中文](#zh)

# Preview bulk renames and catch collisions

**Excel / Numbers** · Files · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Case-fold collision adds _2 suffix; plan only, no disk edit

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#rename-plan) · [rename-plan.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/rename-plan.txt) · [GitHub](../docs/samples/rename-plan.txt)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
original
Report FINAL.pdf
report_final.pdf
Team Photo.JPG
notes v2.txt
```

### 1. Start

```text
Using just the filename list, draft a rename map on a new sheet. Lowercase names and replace spaces with underscores. Do not touch real files.
```

### 2. Change the brief (mid-run steer)

```text
For collisions keep the first target and append _2 before the extension of the next one. Retain the original spelling for reversal.
```

### 3. Verify

```text
Check that four distinct targets map back one-to-one and every extension is retained in lowercase.
```

<details><summary>Expected result</summary>

report_final.pdf, report_final_2.pdf, team_photo.jpg, notes_v2.txt. Plan only.

</details>

<a id="zh"></a>

# 批量改名前检查重名冲突

**Excel / Numbers** · 文件整理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 小写转换引发重名冲突，仅输出可还原映射表

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#rename-plan) · [rename-plan.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/rename-plan.txt) · [GitHub](../docs/samples/rename-plan.txt)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
original
Report FINAL.pdf
report_final.pdf
Team Photo.JPG
notes v2.txt
```

### 1. 开始任务

```text
只使用文件名列表，在新表拟定改名映射，统一小写并把空格改为下划线。不要操作真实文件。
```

### 2. 临时调整（中途纠偏）

```text
重名时保留首个目标名，后一个在扩展名前补 _2。保留原始拼写便于还原。
```

### 3. 核对结果

```text
核验四个目标名唯一且可一一反查，扩展名全部转为小写并保留。
```

<details><summary>预期结果</summary>

依次为 report_final.pdf、report_final_2.pdf、team_photo.jpg、notes_v2.txt。仅生成方案。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20rename-plan)
