[All workflows](../README.md) · [简体中文](#zh)

# Write release notes from merged changes

**VS Code / TextEdit** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#release-notes) · [release-notes.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/release-notes.txt) · [GitHub](../docs/samples/release-notes.txt)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

```text
v1.4.0 draft
#91 feat: CSV export
#92 fix: blank report on empty filters
#93 refactor: rename internal cache
#94 breaking: remove legacy --out, use --output
#95 docs: add export examples
```

### 1. Start

```text
Turn this change list into user-facing Markdown release notes. Retain issue numbers and write in a new buffer without publishing.
```

### 2. Change the brief

```text
Lead with the migration step. Group docs with the feature and omit internal-only refactors.
```

### 3. Verify

```text
Compare each bullet against the source. Check the direction of the flag rename and explain omissions.
```

<details><summary>Expected result</summary>

#94 moves --out to --output. #91 and #95 cover export. #92 fixes blank reports. #93 omitted.

</details>

<a id="zh"></a>

# 根据合并记录写发布说明

**VS Code / TextEdit** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#release-notes) · [release-notes.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/release-notes.txt) · [GitHub](../docs/samples/release-notes.txt)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

```text
v1.4.0 draft
#91 feat: CSV export
#92 fix: blank report on empty filters
#93 refactor: rename internal cache
#94 breaking: remove legacy --out, use --output
#95 docs: add export examples
```

### 1. 开始任务

```text
把变更清单写成面向用户的 Markdown 发布说明，保留编号，新建草稿，不发布。
```

### 2. 临时调整

```text
置顶迁移步骤，把文档与对应功能归在一起，省略内部重构。
```

### 3. 核对结果

```text
逐条回看来源，核对参数迁移方向，说明省略项。
```

<details><summary>预期结果</summary>

#94 从 --out 改用 --output。#91 和 #95 归入导出，#92 修复空白报告，略去 #93。

</details>

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20release-notes)
