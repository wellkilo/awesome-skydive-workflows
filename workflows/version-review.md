[All workflows](../README.md) · [简体中文](#zh)

# Select the latest approved file per project

**Excel / Numbers** · Files · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Numeric v10 > v9 beats text sort; don't pick newer v11 draft

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#version-review) · [version-review.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/version-review.csv) · [GitHub](../docs/samples/version-review.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=version-review) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
file,state
guide_v9.pdf,approved
guide_v10.pdf,approved
guide_v11.pdf,draft
logo_v2.svg,draft
brief_v1.txt,approved
```

### 1. Start

```text
From the manifest, prepare a proposed distribution list in a new tab. For each project choose the highest approved numeric version. Do not send.
```

### 2. Change the brief (mid-run steer)

```text
List projects with no approved version separately. Flag later drafts without selecting them.
```

### 3. Verify

```text
Compare versions numerically and explain why the largest filename may be wrong.
```

<details><summary>Expected result</summary>

Select guide_v10.pdf and brief_v1.txt. Flag guide_v11.pdf as draft. Logo has no approved version.

</details>

<a id="zh"></a>

# 按项目挑出最新批准版

**Excel / Numbers** · 文件整理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 数字版 v10 大于 v9，且不选用更新的 v11 草稿

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#version-review) · [version-review.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/version-review.csv) · [GitHub](../docs/samples/version-review.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=version-review&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
file,state
guide_v9.pdf,approved
guide_v10.pdf,approved
guide_v11.pdf,draft
logo_v2.svg,draft
brief_v1.txt,approved
```

### 1. 开始任务

```text
根据清单在新页准备分发草案，每个项目选数字版本号最大的已批准文件。不要发送。
```

### 2. 临时调整（中途纠偏）

```text
无批准版的项目单列。标出较新的草稿，但不要选用。
```

### 3. 核对结果

```text
按数字比较版本，说明为何按文件名字典序可能出错。
```

<details><summary>预期结果</summary>

选 guide_v10.pdf 与 brief_v1.txt，guide_v11.pdf 为草稿，logo 无批准版。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20version-review)
