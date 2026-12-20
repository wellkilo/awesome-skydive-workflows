# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh"><img src="docs/parachute.svg" align="right" width="130" alt="降落伞和包裹"></a>

> OpenAI Skydive 支持通过语音或文字操作桌面应用，执行过程中可以随时调整指令。

**[试着给 5 张 GitHub 工单分类](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh)** · [浏览 30 个工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh) · [English](README.md) · [下载离线包](https://github.com/wellkilo/awesome-skydive-workflows/archive/refs/heads/main.zip)

三张工单都提到了 CSV 导出，哪两张可能说的是同一个问题？可以自己试试，也可以复制指令交给 Skydive。题目使用虚构数据，浏览器会逐行核对答案。

<a href="https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh"><img src=".github/media/workflows-zh.gif" width="700" alt="浏览器逐行核对工单，指出 Windows 编码问题被误归为 Mac 导出问题"></a>

*动图用脚本演示练习页的纠错过程。桌面工作流仍待 Skydive 真机实测。*

## 目录

- [快速上手](#快速上手)
- [表格处理](#表格处理)
- [办公协作](#办公协作)
- [开发协作](#开发协作)
- [研究分析](#研究分析)
- [设计与内容](#设计与内容)
- [文件整理](#文件整理)
- [相关项目](#相关项目)

## 快速上手

还有两道练习可以直接在浏览器里做，无需下载文件。试试[核对五笔订单](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders&lang=zh)，找出金额互相抵消的两笔差异。或是[核验交付清单](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check&lang=zh)，看看能不能区分空文件和缺失文件。

想试桌面操作，可以启动 Skydive 和空白编辑器。在[发布说明指南](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#release-notes)中点击**复制首条指令和样本**，粘贴给 Skydive。写到一半时，请它把影响升级的改动放在最前面。检查迁移方向是否为从 `--out` 改为 `--output`，并确认草稿只保存在本地。

这里有 100 组中英双语提示词。每个工作流都有启动、临时调整、核对结果三条指令。另有 10 条[纠偏提示词](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#steer)，可在窗口切错或操作偏离任务时使用。

## 表格处理

[在网站中浏览表格练习](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=spreadsheets)

- [清理重复联系人](workflows/clean-contacts.md#zh) - 按邮箱保留最新记录，核对编号前导零。
- [订单对账](workflows/reconcile-orders.md#zh) - 从总额相符的订单中找出金额相互抵消的两笔差异。
- [每周销量](workflows/weekly-sales.md#zh) - 按渠道绘制堆积柱状图，根据周总量计算环比。
- [补货预警](workflows/stock-alerts.md#zh) - 用不同颜色区分负库存与低于补货线的商品。
- [问卷评分](workflows/survey-summary.md#zh) - 核对漏答和无效分数对满意率分母的影响。

## 办公协作

[在网站中浏览办公练习](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=office)

- [会议行动项](workflows/meeting-actions.md#zh) - 提取已经确认的任务，标出缺失的负责人和期限。
- [压缩议程](workflows/agenda.md#zh) - 把 35 分钟的议程压缩到半小时，保留完整问答时间。
- [项目简报](workflows/status-brief.md#zh) - 从多天的记录中找出最新进度和仍待解决的问题。
- [会议回复](workflows/draft-reply.md#zh) - 在回复草稿中问清时区，并注明仍待确认的交付时间。
- [值班交接](workflows/handoff.md#zh) - 梳理工单的下一步操作和重试失败后的升级条件。

## 开发协作

[在网站中浏览开发练习](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=development)

- [发布说明](workflows/release-notes.md#zh) - 将合并记录整理成带工单编号的升级指引和修复摘要。
- [工单分级](workflows/issue-triage.md#zh) - 优先排查可能丢失数据的问题，标出疑似重复工单。
- [缺陷复现](workflows/bug-repro.md#zh) - 把筛选器异常反馈写成可复现步骤，列出预期和实际行为。
- [CI 排查](workflows/ci-triage.md#zh) - 从警告和跳过的任务中定位第一个失败断言。
- [API 迁移](workflows/api-diff.md#zh) - 比较两版接口中的字段类型、必填项与兼容性变化。

## 研究分析

[在网站中浏览研究练习](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=research)

- [证据矩阵](workflows/evidence-matrix.md#zh) - 对比不同研究中的完成率并标出未测量的指标。
- [摘要筛选](workflows/abstract-screen.md#zh) - 应用纳入标准，把人群信息缺失的研究留待复核。
- [访谈主题](workflows/quote-map.md#zh) - 按主题追溯原话并统计去重人数。
- [草稿核查](workflows/claim-audit.md#zh) - 重算百分比，找出缺乏基线支持的改善结论。
- [文献去重](workflows/reading-list.md#zh) - 按 DOI 合并记录，将仅标题相同的文献单列。

## 设计与内容

[在网站中浏览设计练习](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=design)

- [试点复盘](workflows/slide-brief.md#zh) - 用三页可编辑幻灯片呈现问题、测量结果和下一步。
- [移动端文案](workflows/mobile-copy.md#zh) - 精简按钮文字，向离线用户说明如何重试。
- [字幕校时](workflows/caption-cues.md#zh) - 修复 SRT 时间重叠，保留原有停顿。
- [图表无障碍](workflows/accessible-charts.md#zh) - 添加直接标签和包含峰值与各日数值的文字说明。
- [多语言校对](workflows/localization.md#zh) - 找出缺失占位符、空翻译与按钮含义错配。

## 文件整理

[在网站中浏览文件练习](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=files)

- [批量改名预览](workflows/rename-plan.md#zh) - 在映射表中处理重名冲突，保留原名以便反查。
- [疑似副本核对](workflows/duplicate-review.md#zh) - 结合路径、大小和内容编号筛选需要进一步检查的文件。
- [文件选版](workflows/version-review.md#zh) - 按数字版本号选出最新批准版，另列更新的草稿。
- [归档规划](workflows/folder-plan.md#zh) - 根据文件名前缀安排年月目录，标出无效日期。
- [交付清单](workflows/archive-check.md#zh) - 区分漏传、传输不完整及合法的零字节文件。

## 相关项目

- [Freefall](https://github.com/walidboulanouar/freefall) - 支持多种模型的语音和屏幕操作助手。
- [Opensky](https://github.com/saadkamal/opensky) - 提供本地模型选项的跨平台桌面助手。
- [DeskDive](https://github.com/lymvista/DeskDive) - 面向 Linux、macOS 和 Windows 的 Rust 桌面助手。
- [Skydive Mac CLI](https://github.com/PallavAg/skydive-mac-cli) - 从命令行向 Skydive 交付 Mac 操作任务。
- [Pocketdive](https://github.com/Samraaj/Pocketdive) - 用手机浏览器与 Mac 上的 Skydive 交互。
- [Awesome Skydive](https://github.com/Wanli-Lee/awesome-skydive) - 按应用和结果整理的第一手案例。
- [Awesome Skydive Robotics](https://github.com/LambdaHumanoid/Awesome-skydive-robotics) - 使用桌面界面控制机器人的实验与演示。

## 参与贡献

欢迎[提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml)、[建议新场景](https://github.com/wellkilo/awesome-skydive-workflows/discussions)或阅读[贡献指南](CONTRIBUTING.md)。请注明使用的应用、实际结果和人工介入步骤，分享前移除个人信息。

## 附注

解压离线包并打开 `docs/index.html` 即可浏览。练习提示词和参考答案由 AI 辅助起草。相关项目简介依据各维护者的文档整理。
