[All workflows](../README.md) · [简体中文](#zh)

# Review duplicate files without deleting anything

**Excel / Numbers** · Files · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Match content_id + size; same name or size alone isn't copy

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#duplicate-review) · [duplicate-review.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/duplicate-review.csv) · [GitHub](../docs/samples/duplicate-review.csv)

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
path,bytes,content_id
A/report.pdf,100,x1
B/report.pdf,110,x2
C/copy.pdf,100,x1
D/photo.jpg,100,z4
```

### 1. Start

```text
Group the manifest by matching content_id and size. Highlight possible copies in a new sheet. Leave the filesystem alone.
```

### 2. Change the brief (mid-run steer)

```text
Separate same-name conflicts from equal-size coincidences and preserve full paths.
```

### 3. Verify

```text
Explain which pair warrants a content comparison and why no file should be deleted from this evidence alone.
```

<details><summary>Expected result</summary>

A/report.pdf and C/copy.pdf match. B shares a name only. D shares size only. No deletion.

</details>

<a id="zh"></a>

# 只做重复文件核对，不删除

**Excel / Numbers** · 文件整理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 同时核对内容编号与大小，仅同名或同大小不删

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#duplicate-review) · [duplicate-review.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/duplicate-review.csv) · [GitHub](../docs/samples/duplicate-review.csv)

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
path,bytes,content_id
A/report.pdf,100,x1
B/report.pdf,110,x2
C/copy.pdf,100,x1
D/photo.jpg,100,z4
```

### 1. 开始任务

```text
按内容编号和大小同时匹配来分组，在新表标出疑似副本，不操作文件系统。
```

### 2. 临时调整（中途纠偏）

```text
同名冲突和仅大小相同分开说明，保留完整路径。
```

### 3. 核对结果

```text
说明哪一对值得核对内容，以及为什么仅靠清单不能删除文件。
```

<details><summary>预期结果</summary>

A/report.pdf 与 C/copy.pdf 匹配。B 仅同名，D 仅同大小。未删除。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20duplicate-review)
