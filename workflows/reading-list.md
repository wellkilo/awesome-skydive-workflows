[All workflows](../README.md) · [简体中文](#zh)

# Deduplicate a reading list by DOI

**Excel / Numbers** · Research · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Merge case-insensitive DOIs; never auto-merge title-only

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#reading-list) · [reading-list.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reading-list.csv) · [GitHub](../docs/samples/reading-list.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reading-list) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
ref,title,year,doi
R1,Visual Tasks,2025,10.0000/alpha
R2,Visual tasks,2025,10.0000/ALPHA
R3,Visual Tasks,2024,
R4,Input Timing,2023,10.0000/beta
```

### 1. Start

```text
Group matching nonempty DOIs without case sensitivity on a new sheet. Keep the first reference and list aliases.
```

### 2. Change the brief (mid-run steer)

```text
Do not merge title-only matches. Move ambiguous references into a review section without looking them up.
```

### 3. Verify

```text
Read back the surviving IDs, aliases and review set. Verify that all source references are represented.
```

<details><summary>Expected result</summary>

R1 retains R2 as alias, R4 unique, R3 needs review. These are fictional records.

</details>

<a id="zh"></a>

# 按 DOI 整理阅读清单

**Excel / Numbers** · 研究分析 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 忽略大小写按 DOI 合并，仅标题相同必须复核

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#reading-list) · [reading-list.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reading-list.csv) · [GitHub](../docs/samples/reading-list.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reading-list&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
ref,title,year,doi
R1,Visual Tasks,2025,10.0000/alpha
R2,Visual tasks,2025,10.0000/ALPHA
R3,Visual Tasks,2024,
R4,Input Timing,2023,10.0000/beta
```

### 1. 开始任务

```text
在新表按非空 DOI 分组，忽略大小写。保留首条编号并列出别名。
```

### 2. 临时调整（中途纠偏）

```text
仅标题相同不要合并。把歧义记录移入待核对区，不联网查找。
```

### 3. 核对结果

```text
回读保留编号、别名和待核对集，确认所有原始记录有去向。
```

<details><summary>预期结果</summary>

R1 附 R2 别名，R4 独立，R3 待核对。样本均为虚构。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20reading-list)
