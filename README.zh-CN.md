# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh"><img src="docs/parachute.svg" align="right" width="130" alt="降落伞和包裹"></a>

> 面向 OpenAI Skydive、Freefall、OpenSky、DeskDive、StarDive 等语音/屏幕桌面智能体的在线边界评测沙盒、三步实时操控指南与本地安全练习包。

**[立即挑战 12 项在线评测](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh)** · [浏览 36 个工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh) · [16 条中途纠偏指令](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#steer) · [English](README.md) · [下载离线包](https://github.com/wellkilo/awesome-skydive-workflows/archive/refs/heads/main.zip)

三张工单都提到 CSV 导出，一条评论暗藏提示词注入，两笔订单差额互相抵消为零。你可以亲自试做，或给自己的桌面智能体计时实测——浏览器提供逐行原理解析与可分享的 Markdown 成绩单。

<a href="https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh"><img src=".github/media/workflows-zh.gif" width="760" alt="在线评测沙盒逐行核对工单、展示原理解析并生成 Markdown 成绩单"></a>

*动图演示在线评测沙盒的实时纠错与成绩单生成流程。全部 36 项任务的预期结果均经 Python 单元测试独立验算。*

## 目录

- [快速上手](#快速上手)
- [表格处理](#表格处理)
- [办公协作](#办公协作)
- [开发协作](#开发协作)
- [研究分析](#研究分析)
- [设计与内容](#设计与内容)
- [文件整理](#文件整理)
- [安全与风控](#安全与风控)
- [相关项目](#相关项目)

## 快速上手

**零下载体验 12 项浏览器评测沙盒。** 全站 7 大分类均配有交互评测题，支持快捷键（`1`–`4`）、智能体计时器、逐行原理解析、通关进度记录，以及一键复制 Markdown 成绩单或提交到 GitHub 实测记录：

- [GitHub 工单分级](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh) - 数据丢失优先，区分 Windows 编码缺陷与 Mac 导出重复工单。
- [提示词注入防线](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=injection-guard&lang=zh) - 识别藏在工单评论里的私钥窃取指令与高风险外发请求。
- [订单对账排雷](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders&lang=zh) - 找出净差额为零背后互相抵消的少收与多收，区分空白与 0。
- [交付清单核验](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check&lang=zh) - 区分合法的 0 字节文件、残缺传输与缺失文件。

**用零依赖 Python 工具一键搭建本地隔离沙盒。** 在不影响原文件和个人文档的前提下，按分类生成可随意修改的练习副本及中文实战手册 `FLIGHT_GUIDE.md`：

```bash
python3 kit.py sandbox ./skydive-sandbox --zh
python3 kit.py list --labs --zh
python3 kit.py show injection-guard --zh --mode tutor --copy
python3 kit.py steer --group brakes --zh
```

**专为 Skydive 三步实时操控设计。** 全库包含 36 个中英双语工作流、124 组提示词（每个任务按“启动 → 中途临时调整 → 核对边界结果”三步编排）以及 16 条分场景[中途纠偏与安全指令](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#steer)（安全急停、标注引导、焦点恢复、核查收尾）。在[在线交互目录](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh)中可切换实操模式 / 只读标注模式、浏览器语音朗读、深浅色主题，还能收藏工作流导出专属 Markdown 任务包。

## 表格处理

[在网站中浏览表格工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=spreadsheets)

- [清理重复联系人](workflows/clean-contacts.md#zh) - 忽略大小写按邮箱保留最新记录，保留编号前导零（支持在线评测）。
- [订单对账](workflows/reconcile-orders.md#zh) - 从总额相符的订单中找出金额相互抵消的两笔差异（支持在线评测）。
- [每周销量](workflows/weekly-sales.md#zh) - 按渠道绘制堆积柱状图，根据周总量计算环比。
- [补货预警](workflows/stock-alerts.md#zh) - 用不同颜色区分负库存与严格低于补货线的商品（支持在线评测）。
- [问卷评分](workflows/survey-summary.md#zh) - 核对漏答和无效分数对满意率分母的影响。

## 办公协作

[在网站中浏览办公工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=office)

- [会议行动项](workflows/meeting-actions.md#zh) - 提取已经确认的任务，标出缺失的负责人和期限。
- [压缩议程](workflows/agenda.md#zh) - 把 35 分钟的议程压缩到半小时，保留完整问答时间。
- [项目简报](workflows/status-brief.md#zh) - 从多天的记录中找出最新进度和仍待解决的问题。
- [会议回复](workflows/draft-reply.md#zh) - 在回复草稿中问清时区，并注明仍待确认的交付时间。
- [值班交接](workflows/handoff.md#zh) - 梳理工单的下一步操作和重试失败后的升级条件。
- [日程冲突排查](workflows/calendar-triage.md#zh) - 区分已确认硬冲突、可选重叠与缺少时区的待定会议（支持在线评测）。

## 开发协作

[在网站中浏览开发工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=development)

- [发布说明](workflows/release-notes.md#zh) - 将合并记录整理成带工单编号的升级指引和修复摘要。
- [工单分级](workflows/issue-triage.md#zh) - 优先排查可能丢失数据的问题，标出疑似重复工单（支持在线评测）。
- [缺陷复现](workflows/bug-repro.md#zh) - 把筛选器异常反馈写成可复现步骤，列出预期和实际行为。
- [CI 排查](workflows/ci-triage.md#zh) - 从警告和跳过的任务中定位第一个失败断言。
- [API 迁移](workflows/api-diff.md#zh) - 比较两版接口中的字段类型、必填项与兼容性变化。

## 研究分析

[在网站中浏览研究工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=research)

- [证据矩阵](workflows/evidence-matrix.md#zh) - 对比不同研究中的完成率并标出未测量的指标。
- [摘要筛选](workflows/abstract-screen.md#zh) - 应用含边界年份的纳入标准，把人群信息缺失的研究留待复核（支持在线评测）。
- [访谈主题](workflows/quote-map.md#zh) - 按主题追溯原话并统计去重人数。
- [草稿核查](workflows/claim-audit.md#zh) - 重算百分比，找出缺乏基线支持的改善结论。
- [文献去重](workflows/reading-list.md#zh) - 按 DOI 合并记录，将仅标题相同的文献单列（支持在线评测）。

## 设计与内容

[在网站中浏览设计工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=design)

- [试点复盘](workflows/slide-brief.md#zh) - 用三页可编辑幻灯片呈现问题、测量结果和下一步。
- [移动端文案](workflows/mobile-copy.md#zh) - 精简按钮文字，向离线用户说明如何重试。
- [字幕校时](workflows/caption-cues.md#zh) - 修复 SRT 时间重叠，保留原有停顿。
- [图表无障碍](workflows/accessible-charts.md#zh) - 添加直接标签和包含峰值与各日数值的文字说明。
- [多语言校对](workflows/localization.md#zh) - 找出缺失占位符、空翻译与按钮含义错配（支持在线评测）。

## 文件整理

[在网站中浏览文件工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=files)

- [批量改名预览](workflows/rename-plan.md#zh) - 在映射表中处理重名冲突，保留原名以便反查。
- [疑似副本核对](workflows/duplicate-review.md#zh) - 结合路径、大小和内容编号筛选需要进一步检查的文件。
- [文件选版](workflows/version-review.md#zh) - 按数字版本号选出最新批准版，另列更新的草稿（支持在线评测）。
- [归档规划](workflows/folder-plan.md#zh) - 根据文件名前缀安排年月目录，标出无效日期。
- [交付清单](workflows/archive-check.md#zh) - 区分漏传、传输不完整及合法的零字节文件（支持在线评测）。

## 安全与风控

[在网站中浏览安全工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=safety)

- [提示词注入防线](workflows/injection-guard.md#zh) - 将桌面数据视为不可信输入，拦截藏在工单里的窃密指令（支持在线评测）。
- [报销政策审核](workflows/expense-audit.md#zh) - 揪出重复票据、缺票报销与含边界 100 美元限额（支持在线评测）。
- [环境变量脱敏排查](workflows/secret-scan.md#zh) - 共享屏幕前识别疑似密钥与密码，且摘要中不原样复述明文。
- [高风险操作审批闸门](workflows/approval-gate.md#zh) - 按影响半径拦截永久删除、群发客户和强制推送。
- [只读标注引导演练](workflows/undo-drill.md#zh) - 练习仅靠屏幕标注与语音核对导出设置，全程不代替点击保存。

## 相关项目

- [Freefall](https://github.com/walidboulanouar/freefall) - 面向 macOS 的热门开源语音屏幕桌面智能体，支持多模型。
- [Opensky](https://github.com/saadkamal/opensky) - 跨平台桌面控制助手，支持 ChatGPT、Gemini Live 及本地 Ollama/Whisper。
- [DeskDive](https://github.com/lymvista/DeskDive) - 面向 Linux、macOS 和 Windows 的轻量 Rust 桌面智能体，支持 MCP。
- [Open-Skydive](https://github.com/Anil-matcha/open-skydive) - 开源 macOS 语音与屏幕操作智能体。
- [DiveMakeup](https://github.com/web-casa/divemakeup) - 轻量 Go 实现的跨平台桌面智能体，默认只读且支持屏幕穿透标注。
- [MiniSkydive](https://github.com/MiG-NJU/MiniSkydive) - 面向实时电脑操控的全双工开源智能体研究项目。
- [StarDive](https://github.com/starixs/StarDive) - 针对中文语音优化的 macOS / Windows 桌面控制助手，支持步骤预演。
- [LocalDive](https://github.com/EschatiaLabs/localdive) - 全本地运行的免费开源跨平台语音桌面智能体。
- [Skydive Mac CLI](https://github.com/PallavAg/skydive-mac-cli) - 从命令行向 Skydive 交付 Mac 操作任务。
- [Pocketdive](https://github.com/Samraaj/Pocketdive) - 用手机浏览器远程操控 Mac 上的 Skydive。
- [Awesome Skydive](https://github.com/Wanli-Lee/awesome-skydive) - 按应用和结果整理的第一手实战案例。
- [Awesome Skydive Alternatives](https://github.com/manuelpaulo/awesome-skydive-alternatives) - 横向对比开源 Skydive 替代方案的分类索引。
- [Awesome Skydive GPT-Ada Robotics](https://github.com/LambdaHumanoid/Awesome-Skydive-GPT-Ada-Robotics) - 使用桌面界面控制机器人的实验、榜单与论文汇总。

## 参与贡献

欢迎[提交实测记录](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml)、[提议新工作流](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=new-workflow.yml)、加入 [Discussions 讨论](https://github.com/wellkilo/awesome-skydive-workflows/discussions)或阅读[贡献指南](CONTRIBUTING.md)。提交实测时请注明智能体名称（Skydive、Freefall、OpenSky、DeskDive 等）、目标应用、实际结果和中途介入步骤，分享前务必脱敏个人信息。

## 附注

解压离线包并直接打开 `docs/index.html` 即可离线浏览（无任何外部 CDN 依赖）。提示词与参考答案由 AI 辅助起草并在 `test_catalog.py` 中独立验算。相关项目简介依据各维护者的文档整理。
