[All workflows](../README.md) · [简体中文](#zh)

# Check a delivery manifest before sharing

**Excel / Numbers** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#archive-check) · [archive-check.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/archive-check.csv) · [GitHub](../docs/samples/archive-check.csv)

[Try the browser exercise](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check) · Classify the rows and check your answers before opening a spreadsheet.

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

```text
file,expected_bytes,actual_bytes
guide.pdf,120,120
data.csv,500,480
cover.png,300,
extra.txt,,40
blank.txt,0,0
```

### 1. Start

```text
On a separate sheet, compare expected and received byte counts. Assign one status per filename. Do not upload the archive.
```

### 2. Change the brief

```text
Distinguish missing files from unexpected files. A zero byte count is a value. Show the shortfall on partial files.
```

### 3. Verify

```text
Which files need review? Check all five rows and explain what equal sizes cannot prove.
```

<details><summary>Expected result</summary>

guide and blank match size. data short 20 bytes. cover missing. extra unexpected. Size alone cannot prove identical content.

</details>

<a id="zh"></a>

# 分享前核验交付清单

**Excel / Numbers** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#archive-check) · [archive-check.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/archive-check.csv) · [GitHub](../docs/samples/archive-check.csv)

[在浏览器里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check&lang=zh) · 先给每行分类并核对答案，再打开表格完成下方的完整练习。

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

```text
file,expected_bytes,actual_bytes
guide.pdf,120,120
data.csv,500,480
cover.png,300,
extra.txt,,40
blank.txt,0,0
```

### 1. 开始任务

```text
在独立表里核对预期和实际字节数，为每个文件分配一个状态。不要上传压缩包。
```

### 2. 临时调整

```text
区分缺失和额外文件，零字节算有效值，部分传输的列出缺口。
```

### 3. 核对结果

```text
哪些文件需要核对？检查五行，说明大小相同无法证明什么。
```

<details><summary>预期结果</summary>

guide 和 blank 大小相符，data 少 20 字节，cover 缺失，extra 多出。大小相等不能证明内容一致。

</details>

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20archive-check)
