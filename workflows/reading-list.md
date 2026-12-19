[All workflows](../README.md) · [简体中文](#zh)

# Deduplicate a reading list by DOI

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#reading-list) · [reading-list.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reading-list.csv) · [GitHub](../docs/samples/reading-list.csv)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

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

### 2. Change the brief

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

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#reading-list) · [reading-list.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/reading-list.csv) · [GitHub](../docs/samples/reading-list.csv)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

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

### 2. 临时调整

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

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20reading-list)
