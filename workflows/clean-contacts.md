[All workflows](../README.md) · [简体中文](#zh)

# Deduplicate a contact list

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#clean-contacts) · [clean-contacts.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/clean-contacts.csv) · [GitHub](../docs/samples/clean-contacts.csv)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

Import the ID column as text to retain leading zeros.

```text
id,email,updated
01,Ana@Example.org,2026-04-01
02,lee@example.org,2026-04-05
03,ana@example.org,2026-04-08
04,,2026-04-09
05,LEE@example.org,2026-04-02
```

### 1. Start

```text
In a new sheet, group emails ignoring case. Keep the newest row per address and park blank addresses for review. Preserve the original IDs as text.
```

### 2. Change the brief

```text
Keep the winning email spelling. Add a column listing discarded IDs beside each kept row.
```

### 3. Verify

```text
Show how every source ID maps to a kept, discarded or review row. Check for lost leading zeros.
```

<details><summary>Expected result</summary>

Keep 03 and 02, discard 01 and 05 respectively, review 04. All five IDs accounted for.

</details>

<a id="zh"></a>

# 按最新记录清理重复联系人

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#clean-contacts) · [clean-contacts.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/clean-contacts.csv) · [GitHub](../docs/samples/clean-contacts.csv)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

导入时将编号列设为文本，保留前导零。

```text
id,email,updated
01,Ana@Example.org,2026-04-01
02,lee@example.org,2026-04-05
03,ana@example.org,2026-04-08
04,,2026-04-09
05,LEE@example.org,2026-04-02
```

### 1. 开始任务

```text
在新工作表中按邮箱去重，忽略大小写，每组只保留日期最新的一行。空邮箱单独列出待核对，原始编号按文本保留。
```

### 2. 临时调整

```text
保留胜出行的邮箱原文，在旁边增加一列，列出对应的被淘汰编号。
```

### 3. 核对结果

```text
逐一说明每个编号属于保留、去重还是待核对，检查前导零有没有丢。
```

<details><summary>预期结果</summary>

保留 03 和 02，分别淘汰 01 和 05，04 单列。五个编号都能追溯。

</details>

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20clean-contacts)
