[All workflows](../README.md) · [简体中文](#zh)

# Compare two API contracts

**VS Code / TextEdit** · Awaiting a Skydive run

[Open guide](https://wellkilo.github.io/awesome-skydive-workflows/#api-diff) · [api-diff.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/api-diff.txt) · [GitHub](../docs/samples/api-diff.txt)

Open the sample in a suitable app. Work on a copy. Keep the original unchanged and do not send or publish anything. Give one instruction at a time.

```text
BEFORE
GET /items -> id:int, title:string, price:number
POST /items requires title
AFTER
GET /items -> id:string, name:string, price:number, currency:string
POST /items requires name and currency
```

### 1. Start

```text
Draft an API migration table comparing GET response fields and POST requirements. Use only the supplied contracts.
```

### 2. Change the brief

```text
Separate additions from breaking changes. Treat a possible rename as unconfirmed and add a client test.
```

### 3. Verify

```text
Verify the type of id, the unchanged field and the required fields for a new POST.
```

<details><summary>Expected result</summary>

id becomes string, price unchanged, title removed, name and currency added. POST requires both. Rename intent unknown.

</details>

<a id="zh"></a>

# 对比两版 API 契约

**VS Code / TextEdit** · 待 Skydive 实测

[在线查看](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#api-diff) · [api-diff.txt](https://wellkilo.github.io/awesome-skydive-workflows/samples/api-diff.txt) · [GitHub](../docs/samples/api-diff.txt)

用合适的应用打开样本，在副本中操作，保留原件，不发送或发布。逐条给出指令。

```text
BEFORE
GET /items -> id:int, title:string, price:number
POST /items requires title
AFTER
GET /items -> id:string, name:string, price:number, currency:string
POST /items requires name and currency
```

### 1. 开始任务

```text
仅根据两份契约制作迁移表，分别比较 GET 响应字段和 POST 必填项。
```

### 2. 临时调整

```text
区分新增与破坏性变更。疑似重命名标注待确认，补一个客户端测试。
```

### 3. 核对结果

```text
核对 id 的类型、未变字段以及新版 POST 必填项。
```

<details><summary>预期结果</summary>

id 改字符串，price 不变，移除 title，增加 name 和 currency。POST 两项都必填，重命名意图未知。

</details>

[Report a run · 提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml&title=%5BRun%5D%20api-diff)
