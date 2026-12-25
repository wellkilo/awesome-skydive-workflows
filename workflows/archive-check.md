[All workflows](../README.md) · [简体中文](#zh)

# Check a delivery manifest before sharing

**Excel / Numbers** · Files · Edge case · Works with Skydive, Freefall, OpenSky & DeskDive

> **Edge case tested:** Valid 0-byte file differs from missing; catch partial transfer

[Open interactive guide](https://wellkilo.github.io/awesome-skydive-workflows/#archive-check) · [archive-check.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/archive-check.csv) · [GitHub](../docs/samples/archive-check.csv)

[Try the browser benchmark](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check) · Classify each row with instant per-row explanations and an optional agent timer before opening a desktop app.

Open the sample in a suitable app (or scaffold an isolated sandbox with `python3 kit.py sandbox`). Work on a copy, keep the original unchanged, and never send or publish anything. Give one instruction at a time.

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

### 2. Change the brief (mid-run steer)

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

**Excel / Numbers** · 文件整理 · 边界陷阱 · 适用于 Skydive、Freefall、OpenSky 与 DeskDive

> **测试的边界陷阱:** 区分合法 0 字节文件、漏传与少 20 字节的残缺文件

[在线打开交互指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#archive-check) · [archive-check.csv](https://wellkilo.github.io/awesome-skydive-workflows/samples/archive-check.csv) · [GitHub](../docs/samples/archive-check.csv)

[在浏览器沙盒里试做](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check&lang=zh) · 先在浏览器逐行分类、查看每行解析并计时，再打开桌面应用完成下方完整工作流。

用合适的应用打开样本（或运行 `python3 kit.py sandbox` 一键生成隔离沙盒）。在副本中操作，保留原件，不发送或发布任何内容，逐条给出指令。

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

### 2. 临时调整（中途纠偏）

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

[Report a field run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20archive-check)
