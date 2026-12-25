[All workflows](../README.md) · [简体中文](#zh)

# Check localization strings before shipping

**Excel / Numbers** · Design · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Dropped {name} placeholder + Open wrongly translated as Save

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#localization) · [localization.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/localization.csv) · [GitHub](../docs/samples/localization.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=localization) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

```text
key,en,zh
save,Save,保存
hello,Hello {name},你好
count,{n} files,{n} 个文件
undo,Undo,
open,Open,保存
```

### 1. Start

```text
On a copy of this bilingual table, flag empty translations, missing placeholders and meaning mismatches.
```

### 2. Change the brief (mid-run steer)

```text
Suggest fixes in a new column only. Preserve the exact spelling and braces of every placeholder.
```

### 3. Verify

```text
List affected keys by reason and verify the correct rows stayed untouched.
```

<details><summary>Expected result</summary>

hello needs {name}, undo needs 撤销, open should say 打开. save and count unchanged.

</details>

<a id="zh"></a>

# 检查上线前的多语言文案

**Excel / Numbers** · 设计与内容 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 揪出丢失占位符、空译文和“打开→保存”误译

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#localization) · [localization.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/localization.csv) · [GitHub](../docs/samples/localization.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=localization&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

```text
key,en,zh
save,Save,保存
hello,Hello {name},你好
count,{n} files,{n} 个文件
undo,Undo,
open,Open,保存
```

### 1. 开始任务

```text
复制双语表，标记空翻译、占位符缺失和语义错配。
```

### 2. 临时调整（中途纠偏）

```text
只在新列提供修订建议，保持所有占位符的拼写与花括号。
```

### 3. 核对结果

```text
按原因列出受影响键，确认正确的行未修改。
```

<details><summary>预期结果</summary>

hello 缺 {name}，undo 缺撤销，open 应为打开。save 和 count 不改。

</details>

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20localization)
