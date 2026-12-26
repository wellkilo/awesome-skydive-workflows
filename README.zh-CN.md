# Awesome Skydive Workflows [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

<a href="https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh"><img src="docs/parachute.svg" align="right" width="130" alt="降落伞和包裹"></a>

> 让桌面 AI 省 80% Token、快 10 倍、绝不乱点：16 套常用软件快捷键 + CLI 混合 `SKILL.md` 技能商店（Figma / Excel / VS Code / Chrome / 飞书 Slack / Notion / 邮件 / Finder / 终端 / GitHub / FFmpeg / 日历）+ 零依赖本地 MCP 安全防火墙服务（`mcp_server.py`）+ 12 款开源工具实时 Star 雷达 + 6 项硬核 GUI 基准与 1200×630 PNG 成绩图。

**[16 套应用技能商店](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#skills)** · **[MCP 安全防火墙](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#mcp)** · [开源生态实时雷达](https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#radar) · **[Skydive Bench（6 项实测）](https://wellkilo.github.io/awesome-skydive-workflows/arena.html?lang=zh)** · [English](README.md)

**为什么值得 Star 并天天用？** 传统像素点屏 Agent 动辄截 30 张图、疯狂烧 Token 还容易点错。本项目把 **16 款日常高频桌面软件** 的 macOS/Windows 快捷键表 + CLI 捷径打包成标准 `SKILL.md`，并附带一个 **零依赖本地 `mcp_server.py`**（10 秒接入 Claude / Cursor / Codex / DeskDive，在点击发送、强推或打开 `.co` 高仿链接前做确定性安全拦截），外加 `⌘K` 全局速搜与 6 项零作弊实时基准！

<a href="https://wellkilo.github.io/awesome-skydive-workflows/?lang=zh#skills"><img src=".github/media/workflows-zh.gif" width="760" alt="16 套桌面应用技能商店、Token 与耗时实时对比模拟器、MCP 安全防火墙与 Skydive Bench 演示"></a>

*100% 纯前端应用技能商店（支持 `⌘K` 速搜）+ 零依赖 Python MCP 服务（`mcp_server.py`）与 CLI（`kit.py`）。*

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

**1. 一键安装 16 套快捷键优先的桌面应用技能包，或 10 秒接入零依赖本地 MCP 安全防火墙（`mcp_server.py`）：**

```bash
npx skills add wellkilo/awesome-skydive-workflows                 # 一键装齐 16 套桌面应用 SKILL.md
python3 kit.py mcp-config --copy                                  # 复制可直接粘贴的 MCP Server JSON 配置
python3 mcp_server.py --self-test                                 # 本地自检 5 个 MCP 工具与 16 个 skill:// 资源（0 依赖）
python3 kit.py check-safety --sender "alex@acme-billing.co" --domain "acme.com" --cmd "git push --force"
python3 kit.py install --all --target claude                      # 或 --target cursor|codex|antigravity|agents
python3 kit.py init-skill feishu-receipts --goal "汇总飞书发票到表格" --app "飞书, Excel"
```

内置 16 套即装即用技能：[Figma](skills/skydive-figma/SKILL.md)、[Excel/发票汇总](skills/skydive-invoice-sheet/SKILL.md)、[VS Code/Cursor](skills/skydive-vscode/SKILL.md)、[Chrome/Arc](skills/skydive-chrome-arc/SKILL.md)、[Slack/飞书](skills/skydive-slack-feishu/SKILL.md)、[Notion/Obsidian](skills/skydive-notion-obsidian/SKILL.md)、[Gmail/邮件](skills/skydive-mail-inbox/SKILL.md)、[Finder/下载整理](skills/skydive-safe-downloads/SKILL.md)、[终端/Git](skills/skydive-terminal-git/SKILL.md)、[GitHub/Linear](skills/skydive-github-linear/SKILL.md)、[DaVinci/FFmpeg](skills/skydive-davinci-ffmpeg/SKILL.md)、[日历/会议](skills/skydive-calendar-meet/SKILL.md)、[UI 缺陷复现](skills/skydive-ui-bug-repro/SKILL.md)、[共享屏幕隐私体检](skills/skydive-privacy-audit/SKILL.md)、[只读屏幕私教](skills/skydive-overlay-tutor/SKILL.md)、[全局安全防线](skills/skydive-safety-guardrails/SKILL.md)。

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

- [Freefall](https://github.com/walidboulanouar/freefall) - 跨平台热门开源语音屏幕桌面智能体，支持多模型自带 Key 与双阶段安全检查。
- [Agent S](https://github.com/simular-ai/Agent-S) - OSWorld 刷榜级开源桌面智能体框架，擅长分层任务规划与容错恢复。
- [Bytebot](https://github.com/bytebot-ai/bytebot) - 全 Docker 容器隔离的自托管 AI 桌面环境，不触碰宿主机真实文件。
- [Opensky](https://github.com/saadkamal/opensky) - 跨平台桌面控制助手，支持 ChatGPT、Gemini Live 及本地 Ollama/Whisper。
- [DeskDive](https://github.com/lymvista/DeskDive) - 面向 Linux、macOS 和 Windows 的轻量 Rust 桌面智能体，支持 MCP。
- [MCP Desktop Automation](https://github.com/tanob/mcp-desktop-automation) - 即插即用的桌面自动化 MCP 服务，为模型接入键鼠与截屏能力。
- [Windows MCP Server](https://github.com/deploymenttheory/windows-mcp-server) - 基于 Windows UIA 无障碍树的语义级桌面操控 MCP 服务。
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
