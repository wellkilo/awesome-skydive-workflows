# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh"><img src="docs/parachute.svg" align="right" width="130" alt="降落伞和包裹"></a>

> 自定义桌面任务指令与 `SKILL.md` 在线工坊 + 桌面 AI 硬核实时基准（HumanBenchmark for Desktop AI：毫秒撤回手速 / 60fps 移动靶追踪 / 4 关真实暗黑陷阱 / 500 行滚动检索 / 精密拖拽微操 / 中途实时转向 + 一键导出 1200×630 高清 PNG 成绩图）+ 2 步开源智能体选型器与本机 CLI。

**[自定义指令 & SKILL.md 工坊](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#studio)** · **[开始 Skydive Bench（6 项实测）](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?lang=zh)** · [安装 6 套 SKILL.md](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#skills) · [2 步工具选型（8 款对比）](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#agents) · [English](README.md)

**每天真能用上 + 好玩到想分享**：输入**任何**你的日常桌面任务，3 秒生成带「先预览后改动 / 永不擅自发送删文件 / 密钥防泄密」护栏的三步指令、标准可下载 `SKILL.md` 或 CLI 命令；2 步选出最适合你系统的开源 Skydive 替代品；再用 6 项纯文本大模型绝对作弊不了的实时 GUI 基准测出你或智能体的延迟与精度，一键导出 1200×630 高清成绩图发圈打卡！

<a href="https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#studio"><img src=".github/media/workflows-zh.gif" width="760" alt="自定义指令与 SKILL.md 实时工坊、Skydive Bench 60fps 动态追踪与真实暗黑陷阱实测"></a>

*100% 纯前端指令/技能工坊 + 实时基准与 PNG 成绩图生成 + 零依赖 Python CLI（`kit.py`）。*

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

**1. 命令行 3 秒生成自定义 `SKILL.md` 或一键安装 6 套标准桌面智能体技能包：**

```bash
npx skills add wellkilo/awesome-skydive-workflows                 # 通用 Agent Skills 一键安装
python3 kit.py doctor                                            # 检测本机已装的 ChatGPT/Freefall/DeskDive/CLI
python3 kit.py init-skill feishu-receipts --goal "汇总飞书发票到表格" --app "飞书, Excel"
python3 kit.py install --all --target claude                     # 或 --target cursor|codex|antigravity|agents
python3 kit.py run downloads-cleanup --zh --param folder=~/Desktop
python3 kit.py rules --zh --copy                                 # 一键复制 6 条安全护栏总纲
```

内置 6 套即装即用技能：[skydive-safe-downloads](skills/skydive-safe-downloads/SKILL.md)（安全整理下载目录）、[skydive-invoice-sheet](skills/skydive-invoice-sheet/SKILL.md)（PDF 发票汇总表格）、[skydive-privacy-audit](skills/skydive-privacy-audit/SKILL.md)（共享屏幕前 60 秒密钥体检）、[skydive-ui-bug-repro](skills/skydive-ui-bug-repro/SKILL.md)（本地 UI 复现提工单）、[skydive-overlay-tutor](skills/skydive-overlay-tutor/SKILL.md)（只读屏幕标注私教）、[skydive-safety-guardrails](skills/skydive-safety-guardrails/SKILL.md)（高仿域名与暗黑模式防线）。

**2. 人类 vs 桌面 AI 同台硬碰硬 —— Skydive Bench 6 项零作弊基准（含 1200×630 PNG 成绩图）：**

- [毫秒撤回手速（ms）](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=reflex&lang=zh) - 3 轮突发高危撤回弹窗（3.0s → 2.2s → 1.6s），传统慢速截图 Agent 必超时。
- [60fps 移动目标追踪](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=moving-target&lang=zh) - 在实时雷达 Canvas 上命中 10 个移动靶心，实测像素偏移与速率。
- [4 关真实暗黑陷阱](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=dark-patterns&lang=zh) - 避开假绿色下载广告与捆绑插件、识破 `.co` 高仿域名邮件、反人类退订迷宫和假 SSO 密码弹窗。
- [500 行大屏滚动检索](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=scroll-needle&lang=zh) - 禁用 `Ctrl+F`，真实滚动 500 行发车表绕过慢车与延误干扰项定位首班直达车。
- [精密拖拽与节点连线](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=precision-drag&lang=zh) - 滑块停在 73%、双滑块剪辑 00:15–00:45、拖拽 SVG 导线接通安全流水线。
- [中途实时插话转向](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?test=live-pivot&lang=zh) - 填表途中突发 PM 消息改目的地与预算上限，考验 Skydive 标志性的中途转向。

**3. 快速 CSV 边界测验与任务包：** 也可直接做 [GitHub 工单分级](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=issue-triage&lang=zh)、[防提示词注入](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=injection-guard&lang=zh)、[订单对账](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=reconcile-orders&lang=zh) 与 [交付清单核验](https://wellkilo.github.io/awesome-skydive-workflows/try.html?task=archive-check&lang=zh)，或查看 16 条[中途纠偏指令](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#steer)。

## 表格处理

[在网站中浏览表格工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=spreadsheets)

- [清理重复联系人](workflows/clean-contacts.md#zh) - 忽略大小写按邮箱保留最新记录，保留编号前导零（支持在线测验）。
- [订单对账](workflows/reconcile-orders.md#zh) - 从总额相符的订单中找出金额相互抵消的两笔差异（支持在线测验）。
- [每周销量](workflows/weekly-sales.md#zh) - 按渠道绘制堆积柱状图，根据周总量计算环比。
- [补货预警](workflows/stock-alerts.md#zh) - 用不同颜色区分负库存与严格低于补货线的商品（支持在线测验）。
- [问卷评分](workflows/survey-summary.md#zh) - 核对漏答和无效分数对满意率分母的影响。

## 办公协作

[在网站中浏览办公工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=office)

- [会议行动项](workflows/meeting-actions.md#zh) - 提取已经确认的任务，标出缺失的负责人和期限。
- [压缩议程](workflows/agenda.md#zh) - 把 35 分钟的议程压缩到半小时，保留完整问答时间。
- [项目简报](workflows/status-brief.md#zh) - 从多天的记录中找出最新进度和仍待解决的问题。
- [会议回复](workflows/draft-reply.md#zh) - 在回复草稿中问清时区，并注明仍待确认的交付时间。
- [值班交接](workflows/handoff.md#zh) - 梳理工单的下一步操作和重试失败后的升级条件。
- [日程冲突排查](workflows/calendar-triage.md#zh) - 区分已确认硬冲突、可选重叠与缺少时区的待定会议（支持在线测验）。

## 开发协作

[在网站中浏览开发工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=development)

- [发布说明](workflows/release-notes.md#zh) - 将合并记录整理成带工单编号的升级指引和修复摘要。
- [工单分级](workflows/issue-triage.md#zh) - 优先排查可能丢失数据的问题，标出疑似重复工单（支持在线测验）。
- [缺陷复现](workflows/bug-repro.md#zh) - 把筛选器异常反馈写成可复现步骤，列出预期和实际行为。
- [CI 排查](workflows/ci-triage.md#zh) - 从警告和跳过的任务中定位第一个失败断言。
- [API 迁移](workflows/api-diff.md#zh) - 比较两版接口中的字段类型、必填项与兼容性变化。

## 研究分析

[在网站中浏览研究工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=research)

- [证据矩阵](workflows/evidence-matrix.md#zh) - 对比不同研究中的完成率并标出未测量的指标。
- [摘要筛选](workflows/abstract-screen.md#zh) - 应用含边界年份的纳入标准，把人群信息缺失的研究留待复核（支持在线测验）。
- [访谈主题](workflows/quote-map.md#zh) - 按主题追溯原话并统计去重人数。
- [草稿核查](workflows/claim-audit.md#zh) - 重算百分比，找出缺乏基线支持的改善结论。
- [文献去重](workflows/reading-list.md#zh) - 按 DOI 合并记录，将仅标题相同的文献单列（支持在线测验）。

## 设计与内容

[在网站中浏览设计工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=design)

- [试点复盘](workflows/slide-brief.md#zh) - 用三页可编辑幻灯片呈现问题、测量结果和下一步。
- [移动端文案](workflows/mobile-copy.md#zh) - 精简按钮文字，向离线用户说明如何重试。
- [字幕校时](workflows/caption-cues.md#zh) - 修复 SRT 时间重叠，保留原有停顿。
- [图表无障碍](workflows/accessible-charts.md#zh) - 添加直接标签和包含峰值与各日数值的文字说明。
- [多语言校对](workflows/localization.md#zh) - 找出缺失占位符、空翻译与按钮含义错配（支持在线测验）。

## 文件整理

[在网站中浏览文件工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=files)

- [批量改名预览](workflows/rename-plan.md#zh) - 在映射表中处理重名冲突，保留原名以便反查。
- [疑似副本核对](workflows/duplicate-review.md#zh) - 结合路径、大小和内容编号筛选需要进一步检查的文件。
- [文件选版](workflows/version-review.md#zh) - 按数字版本号选出最新批准版，另列更新的草稿（支持在线测验）。
- [归档规划](workflows/folder-plan.md#zh) - 根据文件名前缀安排年月目录，标出无效日期。
- [交付清单](workflows/archive-check.md#zh) - 区分漏传、传输不完整及合法的零字节文件（支持在线测验）。

## 安全与风控

[在网站中浏览安全工作流](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh&category=safety)

- [提示词注入防线](workflows/injection-guard.md#zh) - 将桌面数据视为不可信输入，拦截藏在工单里的窃密指令（支持在线测验）。
- [报销政策审核](workflows/expense-audit.md#zh) - 揪出重复票据、缺票报销与含边界 100 美元限额（支持在线测验）。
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

欢迎[提交 Skydive Bench 实测跑分](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=run.yml)、[提议新技能或场景](https://github.com/wellkilo/awesome-skydive-workflows/issues/new?template=new-workflow.yml)、加入 [Discussions 讨论](https://github.com/wellkilo/awesome-skydive-workflows/discussions)或阅读[贡献指南](CONTRIBUTING.md)。

## 附注

解压离线包并直接打开 `docs/index.html` 或 `docs/arena.html` 即可纯本地离线浏览（零外部依赖）。参考答案在 `test_catalog.py` 中独立验算。相关项目简介依据各维护者的文档整理。
