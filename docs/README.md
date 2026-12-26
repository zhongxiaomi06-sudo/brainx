# BrainX 文档书
[生产依赖与镜像验收](../specs/044-dependency-audit/spec.md)
[群找人 CONTACT / REJECT 交付与验收](2026-10-15-sourcing-contact-reject-delivery.md)：本人 TTC 简历私发、30 天快照、顾问级长期排除与原群撤销回执的实现边界和验收状态。
找人产品要求本轮施工：[评估与逐条验收清单](2026-10-13-sourcing-delivery-plan.md)。
结果卡本轮状态：[寻访结果卡上下文复核](frontend-reviews/2026-10-13-sourcing-result-context.md)。
本轮发布记录：[云端寻访合并与连接状态复核](frontend-reviews/2026-10-13-cloud-sourcing-merge.md)。

> 上级入口：[多 Agent 协作准则](../AGENTS.md)

这里是仓库文档的统一入口。任何 Agent 读完根目录 `AGENTS.md` 后，都必须先到这里判断本次任务需要阅读哪些文档，不得在不了解相关约束时直接修改代码。

## 所有任务的固定阅读顺序

1. [多 Agent 协作准则](../AGENTS.md)
2. 本文档总目录
3. [上传前完整验证](standards/PRE_PUSH_VERIFICATION.md)
4. 下表中与当前任务匹配的专项文档

## 任务阅读路由

| 任务类型 | 必读文档 |
|---|---|
| 仓库重构、来源解耦、Algorithm A 或本轮跨域施工 | [2026-09-22 仓库重构与 Algorithm A 施工总手册](2026-09-22-refactor-agentic-ranking-manual.md)、[阶段 00 冻结基线](2026-09-22-refactor-phase-00-baseline.md)、[Agent 最终决策契约](2026-09-22-algorithm-a-contract.md)、[数据契约与迁移手册](2026-09-22-ranking-data-migration.md) |
| 产品范围、功能规划或验收标准 | [当前产品 PRD](prd-2026-09-02-brainx-workflow.md)；历史范围见 [BrainX v2.0 产品需求文档](prd-2026-08-24-brainx-v2.md) |
| OpenClaw、飞书机器人、AI 猎头工作流、人才权限或简历解析 | [BrainX × OpenClaw AI 猎头工作流产品需求文档](prd-2026-09-02-openclaw-ai-recruiting-workflow.md)、[安全操作手册](SECURITY.md) |
| BrainTex 飞书欢迎页、功能菜单、按钮卡片或新用户指引 | [BrainTex 飞书功能首页与新用户指引](2026-09-03-braintex-feishu-home.md)、[BrainTex 群聊工作流技术 PRD](prd-2026-09-01-braintex-group-workflow.md) |
| OpenClaw 多顾问安装、上线、运维、故障或回滚 | [BrainTex 服务器部署与飞书接入 Agent 完整施工手册](2026-09-03-braintex-server-deployment-agent-manual.md)、[OpenClaw 多顾问生产运行手册](2026-09-03-openclaw-production-runbook.md)、[部署编排](DEPLOYMENT.md) |
| 新同事开通 BrainTex、飞书首次使用或将开通任务交给部署 Agent | [BrainTex 同事开通与首次使用实用手册](2026-09-10-braintex-coworker-onboarding-runbook.md)、[BrainTex 飞书功能首页与新用户指引](2026-09-03-braintex-feishu-home.md) |
| **给顾问加私聊/群关键词确定性 hook（私聊接单、拉 Offer 群、群固定文案），或给新顾问开通此类动作** | **[Per-user Hook 配置](2026-09-22-user-hooks-config.md)**（user-hooks.json 触发条件+动作模板，写配置不写代码）、[OpenClaw 多顾问生产运行手册](2026-09-03-openclaw-production-runbook.md) |
| 顾问个人模型、自带 API Key、按飞书用户隔离 Agent 或模型切换 | [顾问个人模型配置规格](../specs/004-personal-model-config/spec.md)、[OpenClaw 多顾问生产运行手册](2026-09-03-openclaw-production-runbook.md)、[安全操作手册](SECURITY.md) |
| 服务器由同事或 Agent 维护、需要从空环境到异机可用的完整步骤与验收证据 | [BrainTex 服务器部署与飞书接入 Agent 完整施工手册](2026-09-03-braintex-server-deployment-agent-manual.md)、[BrainX × OpenClaw ECS 部署交接单](2026-09-03-openclaw-ecs-handoff.md) |
| 候选人事实版本、人才 RDS 迁移、shortlist 数据契约或授权查询 | [候选人事实与 shortlist 数据契约](2026-09-03-candidate-data-contracts.md)、[BrainX × OpenClaw AI 猎头工作流产品需求文档](prd-2026-09-02-openclaw-ai-recruiting-workflow.md) |
| **候选短名单查任何职位都返回 NO_AUTHORIZED_SHORTLIST、要给活跃职位补预计算匹配** | **[人才匹配跑批模块](2026-09-15-talent-match-run.md)**（独立可插拔，dry-run 默认 + --write 幂等落 RDS 预计算链路与授权账本） |
| **群里机器人发的候选人名单排版不规范、要统一成标准卡片** | **[群内候选人呈现标准化](2026-09-15-group-candidate-cards.md)**（handler 确定性发卡 + 模型只回引导语 + 幂等防刷屏） |
| 历史 Codex 插件、旧版飞书副驾驶方案 | [历史：BrainX 飞书 AI 猎头副驾驶产品需求文档](prd-2026-09-01-feishu-ai-consultant-copilot.md)、[历史：BrainX Codex Agent 职责与权限规范](codex-agent-responsibilities-and-permissions.md) |
| 最终产品形态、跨前后端施工顺序或总体验收 | [当前产品 PRD](prd-2026-09-02-brainx-workflow.md)、[本轮重构施工总手册](2026-09-22-refactor-agentic-ranking-manual.md)；历史交付细项见[旧交付蓝图](brainx-final-delivery-blueprint.md) |
| BrainX×reloop 工作流总线、身份、Case 或跨系统桥接 | [Workflow Hub 与猎头全链路架构](workflow-hub-architecture.md) |
| 全景架构、技术施工安排、分步代码逻辑或组件选型 | [本轮重构施工总手册](2026-09-22-refactor-agentic-ranking-manual.md)、[Workflow Hub 与猎头全链路架构](workflow-hub-architecture.md)；旧选型背景见[全景架构蓝图](architecture-2026-09-01-full-blueprint.md) |
| 开源组件复用、自建边界或权限最小集 | [复用与自建边界及权限需求 PRD](prd-2026-09-01-reuse-selfbuild-boundary.md)、[全景架构与技术施工蓝图](architecture-2026-09-01-full-blueprint.md) |
| spec-kit、规格驱动开发或 constitution 修订 | [规范驱动研发流程](standards/SPEC_DRIVEN_WORKFLOW.md)、[多 Agent 协作准则](../AGENTS.md) |
| 参考代码镜像、开源仓库学习或外部设计对照 | [参考代码本地镜像清单](standards/REFERENCE_REPOS.md)、[全景架构与技术施工蓝图](architecture-2026-09-01-full-blueprint.md) |
| 飞书群聊工作流、BrainTex 机器人、事件/卡片回调或信息鉴权分工 | [BrainTex 群聊工作流技术 PRD](prd-2026-09-01-braintex-group-workflow.md)、[Workflow Hub 与猎头全链路架构](workflow-hub-architecture.md) |
| **拉群后卡片没弹出来、OpenClaw 群准入失败、要补发职位卡或排查"群建了但机器人不响应"** | **[拉群即见卡规格](../specs/013-launch-card-first/spec.md)**（卡片先发 + 准入降级 best-effort + 补偿重放 + 节流重启 gateway + launch-redeliver 补发）、[OpenClaw 多顾问生产运行手册](2026-09-03-openclaw-production-runbook.md) |
| **群内接单被拒、卡片没有找人按钮、要在项目群里直接接单或按条件找人** | **[项目群卡片动作规格](../specs/014-launch-card-actions/spec.md)**（群内接单放开、卡片按承接状态分岔、OpenMai/Reloop/SuperMai 三按钮 + 同群条件消息、存量群 scope 补齐 job_action）、[拉群即见卡规格](../specs/013-launch-card-first/spec.md) |
| **OpenMai / SuperMai 如何融入日常工作流、接单后为何不能自动找人、双链路下一步怎么验收** | **[OpenMai × SuperMai 日常寻访闭环](../specs/036-dual-sourcing-daily-workflow/spec.md)**、[桌面端统一登录与找人连接器规格](../specs/035-desktop-auth-connectors/spec.md)、[OpenClaw 招聘闭环](2026-09-03-openclaw-recruiting-loop.md) |
| **机器人被拉进已有群后没反应、想让它自动发「绑定职位」卡、或在旧群里绑定职位开始找人** | **[机器人进群接管规格](../specs/015-group-intake/spec.md)**（轮询发现新群发绑定卡 + groupIntakeBinding 特例授权 + 绑定后发找人卡与拉群指引/防滥用提醒）、[群成员权限放开与绑定自愈](2026-09-15-group-member-access-and-bind-selfheal.md)（旧群绑定不再依赖轮询登记，@机器人 即绑） |
| **共享职位群里非协作者点找人/候选工具被拒、想在项目群里放开给所有成员** | **[群成员找人权限放开与旧群绑定自愈](2026-09-15-group-member-access-and-bind-selfheal.md)**（绑定群即信任边界，群成员都能点找人/自助接单；私聊与非绑定群仍 fail-closed） |
| **顾问点了「绑定我的职位」却绑不上（群绑定停在 CARD_SENT、project_id 一直为空）** | 先查 `agent_tool_calls.error_code`：`BRAINX_BASE_URL_REQUIRED` = `brainx-agent-gateway` 缺生产基址 —— 本服务以 `brainx` 用户运行读不到 `root:600` 的 `/opt/brainx/.env`，须单独挂 `/etc/brainx/base-url.env`（见 [提交日志 2026-09-11](AGENT_COMMIT_LOG.md)、[机器人进群接管规格](../specs/015-group-intake/spec.md)） |
| **顾问在飞书里接单后没拉到群、私聊里让机器人建群它却去绑定群、或私聊绑定报错反复重试** | **[agent 侧建群入口与私聊 bind 早失败规格](../specs/017-agent-project-launch/spec.md)**（新增 `brainx_launch_project_chat` 建群工具 + 私聊 bind 直接 GROUP_REQUIRED + 业务错误码文案补全） |
| OpenClaw 壳子、Skill 编写、飞书渠道接入或外部 Agent 边界 | [OpenClaw 壳子 + 自写 Skill 架构](2026-09-02-openclaw-shell-architecture.md)、[复用与自建边界及权限需求 PRD](prd-2026-09-01-reuse-selfbuild-boundary.md) |
| DataClaw 交流会索取清单、接口谈判或外部 Agent 边界 | [OpenClaw 壳子 + 自写 Skill 架构](2026-09-02-openclaw-shell-architecture.md)、[DataClaw 集成交流会历史底稿](2026-09-02-dataclaw-integration-brief.md) |
| **BrainX 下游交付、MCP server 工具契约、接口打包或部署** | **[BrainX 下游交付文档](2026-09-02-brainx-mcp-deliverable.md)**（用户职责边界内）、[OpenClaw 壳子架构 §6 接口挂载](2026-09-02-openclaw-shell-architecture.md) |
| **后端侧有哪些模块、各自什么状态、下一步做什么（不负责 OpenClaw 接口）** | **[后端侧模块结构与下一步安排](2026-09-02-backend-module-structure.md)**（六层结构 + 已建成/待补对照 + 9/3 排期）、[下游交付文档](2026-09-02-brainx-mcp-deliverable.md) |
| **群消息怎么提炼成 job_facts、信息抽取开源组件选型或抽取层排期** | **[群消息 → job_facts 提炼层研发路径](2026-09-02-job-facts-extraction-roadmap.md)**（开源调研综合 + 挂账本消费者的架构 + E0-E4 时间线）、[后端侧模块结构 §3 待补第 5 项](2026-09-02-backend-module-structure.md) |
| **顾问群聊中的业务判断（客户偏好/硬性要求/否决原因）怎么抽取、确认或进权威表** | **[顾问判断抽取回路](2026-09-22-judgment-extraction.md)**（第二抽取域 + 四层模式复刻 + judgment_facts 契约）、[规格 016](../specs/016-judgment-extract-loop/spec.md) |
| **客户健康度报告怎么落库、生命周期分档推送（休眠静默/冷启动破冰）怎么走** | **[第一批客户健康数据与算法驱动推送](2026-09-25-first-batch-push.md)**（client_metrics 表 + 快照导入 + 策略层 + 推送脚本）、[规格 022](../specs/022-client-feedback-signals/spec.md) |
| **顾问私聊直接发 JD 建岗草稿、JD 提交幂等或 p2p 草稿可见性** | **[私聊 JD 直接提交建岗草稿规格](../specs/005-private-jd-job-draft/spec.md)**（brainx_submit_job_jd 工具 + sha256 幂等 + LLM/规则双层提炼 + 仅提交人可见）、[群消息 → job_facts 提炼层研发路径](2026-09-02-job-facts-extraction-roadmap.md) |
| **给 OpenClaw 侧打包对接信息、MCP 接入配置、consultant_id 映射规则或 Skill 交付** | **[BrainX → OpenClaw 接口包](2026-09-02-openclaw-interface-pack.md)**（三接缝一屏 + 15 工具快照 + 交付包清单）、[下游交付文档](2026-09-02-brainx-mcp-deliverable.md) |
| **群消息读取归谁（OpenClaw 还是后端）** | **[后端侧模块结构 §1 边界裁定](2026-09-02-backend-module-structure.md)**（**关键纠正：通道层 `src/gateway/ws-client.js` 已在后端仓库建成，不依赖 OpenClaw**）、[飞书权限清单 §6.1](2026-09-02-feishu-permission-scopes.md) |
| **现在还缺什么、下一步做什么** | **[缺口与下一步总表](2026-09-02-gap-and-next-actions.md)**（五档缺口 + 优先级裁定 + 顺序建议）。**当前全局卡点：飞书 4 个凭证未配**（`.env` 里 `LARK_*` 零命中），卡住 E1 验证与 9/3 demo |
| **后端架构全貌、现状核实结论或"什么算做完"** | **[BrainX 后端架构 PRD（代码核实版）](prd-2026-09-02-backend-architecture.md)**（六层现状逐项核实 + 差距盘点含 3 个清单外新发现 + 工期关键路径 + 7 条验收标准）、[后端侧模块结构](2026-09-02-backend-module-structure.md) |
| **飞书后台要勾选哪些权限/scope、事件订阅、敏感权限审批** | **[飞书权限清单（9/2 研发对齐会定论版）](2026-09-02-feishu-permission-scopes.md)**、`src/oauth.js` 用户身份 scope 实证注释 |
| **这个架构承担哪些业务工作、每段业务走哪个工具** | **[业务工作全景](2026-09-02-business-work-breakdown.md)**（全链路六段 + MVP 每日循环 + 权限对照）、**[AI leader 工作流 + 日历助手](2026-09-02-ai-leader-workflow.md)**（一面前后两种形态）、[Workflow Hub 与猎头全链路架构](workflow-hub-architecture.md) |
| 展示会技术栈、工作流节点技术与 Q&A | [招聘工作流技术栈与代码证据](audits/2026-09-17-workflow-tech-stack.md)、[技术展开区复核](frontend-reviews/2026-09-17-workflow-tech-stack.md) |
| **一面之前怎么串联 AI leader 工作流 / 一面之后的待办提醒** | **[AI leader 工作流 + 日历助手](2026-09-02-ai-leader-workflow.md)**、`src/scheduler.js` `src/engagement.js` `src/push.js` |
| **某个工具能不能外露给 OpenClaw / 生成 Skill** | **[工具外露白名单（全量）](2026-09-02-tool-exposure-whitelist.md)**、[OpenClaw 壳子架构 §5.2](2026-09-02-openclaw-shell-architecture.md) |
| 任何代码、测试或配置改动 | [上传前完整验证](standards/PRE_PUSH_VERIFICATION.md)、[质量门禁操作手册](standards/QUALITY_GATE_OPERATIONS.md) |
| 前端组件、视觉状态或交互样例 | [内部 Storybook 组件库](storybook-component-library.md)、[上传前完整验证](standards/PRE_PUSH_VERIFICATION.md) |
| 前端审核、Storybook 确认、正式接入或发布状态 | [前端审核台账](frontend-reviews/README.md)、[内部 Storybook 组件库](storybook-component-library.md) |
| 前端信息架构、页面流程或交互重构 | [前端交互架构](frontend-interaction-architecture.md)、[推荐队列与职位决策产品架构](recommendation-queue-product-architecture.md)、[BrainX v2.0 产品需求文档](prd-2026-08-24-brainx-v2.md) |
| 精选盘、推荐队列、推荐卡片或加入项目闭环 | [推荐队列与职位决策产品架构](recommendation-queue-product-architecture.md)、[前端审核台账](frontend-reviews/README.md) |
| **改飞书群机器人卡片的文案、按钮或排版** | **[飞书群卡片文字排版规范](standards/CARD_TYPOGRAPHY.md)**（五级层级 + 7 条硬规则 + 卡片内不用 emoji）、[卡片渲染回归门禁](2026-09-12-feishu-card-render-gate.md)、[前端审核台账](frontend-reviews/README.md) |
| 推荐算法、评分口径或学习排序规划 | [Algorithm A 决策契约](2026-09-22-algorithm-a-contract.md)、[本轮施工总手册](2026-09-22-refactor-agentic-ranking-manual.md)；现有规则实现参考[历史评分基线](BrainX岗位推荐算法与评分标准.md)，队列交互参考[产品架构](recommendation-queue-product-architecture.md) |
| 排序历史特征变化、LTR 未来泄漏或影子评估不可回放 | [排序特征冻结快照规格](../specs/020-ranking-feature-snapshots/spec.md)、[阶段 00 冻结基线](2026-09-22-refactor-phase-00-baseline.md) |
| 排序标签时间切分、未来结果泄漏、样本成熟度或迟到结果 | [排序标签观察窗口规格](../specs/021-ranking-label-windows/spec.md)、[Algorithm A 决策契约](2026-09-22-algorithm-a-contract.md) |
| 排序负反馈、忽略撤销、原因更正或按截点回放 | [排序负反馈事件回放规格](../specs/022-ranking-feedback-replay/spec.md)、[忽略状态后端收口复审](frontend-reviews/2026-08-31-ignore-state-backend.md) |
| 人才库自动内存回退、运行期建表、RDS 失败关闭或持久层选择 | [人才库持久层失败关闭规格](../specs/023-talent-persistence-fail-closed/spec.md)、[候选人事实与 shortlist 数据契约](2026-09-03-candidate-data-contracts.md)、[安全操作手册](SECURITY.md) |
| 数据增长、保留责任、TTL、清理 dry-run 或推荐快照引用 | [数据增长与保留责任只读盘点规格](../specs/024-retention-inventory/spec.md)、[推荐数据契约与迁移手册](2026-09-22-ranking-data-migration.md) |
| 旧 retention apply、推荐隐式裁剪或清理 dry-run 安全 | [清理路径隔离与显式策略 dry-run 规格](../specs/025-retention-dry-run-safety/spec.md)、[数据增长与保留责任只读盘点](2026-09-22-retention-inventory.md) |
| `server.js` 超限、登录/OAuth 或人才库 HTTP 路由拆分 | [Server 登录与人才路由边界拆分规格](../specs/026-server-route-boundaries/spec.md)、[本轮重构施工总手册](2026-09-22-refactor-agentic-ranking-manual.md) |
| 推荐入口分叉、API/CLI/worker/scheduler 复用或推荐 repository/use case 边界 | [推荐用例、仓储与入口边界收口规格](../specs/027-recommendation-use-case-boundary/spec.md)、[本轮重构施工总手册](2026-09-22-refactor-agentic-ranking-manual.md) |
| TTC/CSV 来源解耦、职位事实版本、字段证据、提炼缓存或投影对账 | [来源适配与版本化职位事实规格](../specs/028-versioned-job-facts/spec.md)、[推荐重构数据契约](2026-09-22-ranking-data-migration.md) |
| 顾问主动画像、短期信号、真实曝光、Case 结果或归因 | [画像、曝光与结果账本规格](../specs/029-profile-exposure-outcomes/spec.md)、[推荐重构数据契约](2026-09-22-ranking-data-migration.md) |
| Agent 多轮用量、预算、Context Registry 或排名窄工具 | [Agent 上下文与完整用量规格](../specs/030-agent-context-usage/spec.md)、[Algorithm A 契约](2026-09-22-algorithm-a-contract.md) |
| Algorithm A、Agent 最终排序、严格校验、弃权或 generation/CAS 发布 | [Algorithm A 最小端到端规格](../specs/031-agentic-ranking-v1/spec.md)、[Algorithm A 决策契约](2026-09-22-algorithm-a-contract.md) |
| Algorithm A 离线对照、影子评估、召回覆盖、稳定性、成本或晋升门槛 | [Algorithm A 离线与影子评估规格](../specs/032-agentic-shadow-evaluation/spec.md)、[Algorithm A 决策契约](2026-09-22-algorithm-a-contract.md) |
| Algorithm A 工作台/飞书展示、原序分页、异步状态、主动偏好、排除项或容量设置 | [Algorithm A 忠实展示与主动设置规格](../specs/033-agentic-presentation/spec.md)、[前端审核台账](frontend-reviews/README.md)、[飞书卡片排版规范](standards/CARD_TYPOGRAPHY.md) |
| 运营看板、事件投影、checkpoint、真实漏斗、排序分歧、Agent 成本或样本成熟度 | [事件投影运营、业务、效果与成本看板规格](../specs/034-operations-dashboard/spec.md)、[推荐数据迁移手册](2026-09-22-ranking-data-migration.md)、[前端审核台账](frontend-reviews/README.md) |
| 桌面客户端下载、统一登录、官方浏览器授权、OpenMai/SuperMai/Reloop 找人连接器或设备会话 | [BrainX 桌面端统一登录与找人连接器规格](../specs/035-desktop-auth-connectors/spec.md)、[SuperMai 桌面 Relay 运行手册](2026-09-24-supermai-desktop-relay-runbook.md)、[首次入口与统一连接中心接入记录](frontend-reviews/2026-09-24-onboarding-connection-center.md)、[安全操作手册](SECURITY.md) |
| 前端重构排期、施工范围或阶段验收 | [前端真实数据重构施工清单](frontend-refactor-construction-checklist.md)、[前端交互架构](frontend-interaction-architecture.md) |
| TTC 职位字段、筛选能力或字段变化 | [TTC 职位字段库](ttc-field-catalog.md)、[BrainX v2.0 产品需求文档](prd-2026-08-24-brainx-v2.md) |
| Commit、协作记录 | [Agent Commit 记录](AGENT_COMMIT_LOG.md) |
| **Hub 架构重整（业务事件进账本、dispatcher、反馈环、session 隔离下沉、接口面收敛）** | **[Hub 事件骨干重整规格](../specs/019-hub-event-backbone/spec.md)**（五用户故事 + 四重难点数据来源契约；**US1-US3 已建成**：五类业务事件契约见 [contracts/event-types.md](../specs/019-hub-event-backbone/contracts/event-types.md)、dispatcher=`src/hub/dispatcher.js`+`bin/brainx-dispatcher.mjs`、反馈指标=`src/feedback/rollup.js`+`bin/brainx-feedback-rollup.mjs`）、[Workflow Hub 与猎头全链路架构](workflow-hub-architecture.md) |
| **生产库备份、高热表 retention/归档、磁盘增长失控** | **[数据结构与磁盘用途规范](2026-09-23-data-structure-and-disk-layout.md)**（数据域总表 + 磁盘铁律 + 草稿落库纪律）、[数据治理运维手册：备份与保留归档](2026-09-23-data-governance-ops.md)（恢复演练命令 + dry-run 审查流程 + 窗口 env 清单 + journalctl 告警面 + 服务器规格基线采集）、[数据治理规格](../specs/021-data-governance/spec.md)（自动备份 + 保留归档纪律 + 引用保护）、[Hub 事件骨干重整规格](../specs/019-hub-event-backbone/spec.md) |
| **数据读取链路（怎么进来/怎么消费）、生产数据错位/字段错位/时间错位/主键冲突诊断** | **[数据读取链路与错位诊断规范](2026-09-24-data-reading-pipeline.md)**（入料 W1-W7 + 消费 R1-R7 总表 + 错位四类根源目录 A/B/C/D + 读取纪律六条红线）、[数据结构与磁盘用途规范](2026-09-23-data-structure-and-disk-layout.md)（存储归属） |
| **数据渠道不够要扩渠道、TTC 顾问面板数据（pipeline/任务/名单/推荐报告）、jobwater 市场数据、LinkedIn/技能包怎么接** | **[数据渠道全景与接入路线规范](2026-09-24-data-channels-roadmap.md)**（四层渠道全景：飞书 F1-F4 / TTC JWT T1-T12 / 独立服务 J1 / GUI G1-G2，逐条带已接/未接状态与最佳读取方式 + 技能包 8 技能映射 + 接入优先级 P0=Pipeline 补 current_stage + 安全红线）、[数据读取链路与错位诊断规范](2026-09-24-data-reading-pipeline.md) |
| **数据地基体检、生产库结构扫射检查、迁移记账对账、双层状态不一致、孤儿引用** | **[数据地基体检报告（09-28）](2026-09-28-data-foundation-audit.md)**（🔴S1 生产/仓库 migration 文件集分叉 + S2 新表无记账 + S4 双层状态不一致 1,277 项目；🟡S3 时间未归一/S5 断链 596/S6 孤儿草稿 71/S7-S8 草稿结构回潮；✅6 项扫射通过 + 修复排期）、[数据读取链路与错位诊断规范](2026-09-24-data-reading-pipeline.md)（根源分类对照） |
| **SuperMai 找人链路怎么走、supermai 合成键、双入口差异、续搜排除名单、找人凭证状态** | **[SuperMai 链路完全解析（09-28）](2026-09-28-supermai-pipeline-analysis.md)**（四层全景：入口/凭证/引擎/落库交付；specs/007 契约逐条验证 ✅；生产实证 sm_ 47 条 89.4% 成功率、09-10 起零失败；🟡3 处两入口不对齐（D1 凭证降级/D2 needs_input/D3 判据合成）；🔴york 凭证 10-13 到期、otto 失效；续搜覆盖前轮 result_text 的主键语义） |
| **找人链路的交互形态、渠道分工、群卡片逐步动作设定、Sourcing.app 对接路线** | **[找人链路产品形态设定（10-09）](2026-10-09-sourcing-product-form.md)**（元决策：群卡片=即时交付面/工作台=沉淀回溯面；四通道分工；逐步动作→效果表；Sourcing 路线 B 只消费成果；judgment-extract 主导群诉求提炼；隐私纪律） |
| **推荐全是 OBSERVE 没有可执行档、要用 agent 从群消息补 current_stage/active_state、或修卡片 served 埋点** | **[字段补全 Agent 与 served 埋点规格](../specs/023-fact-agent/spec.md)**（job_agent_facts 新表 + GLM 抽取 + 消歧三分叉 + 合成层插档 + 置信打折，agent 产字段不产决定）、[数据基线与验证方法论](../specs/023-fact-agent/data-baseline.md)（全部实测数字与影子对照口径）、[数据渠道全景与接入路线规范](2026-09-24-data-channels-roadmap.md)（T7 Pipeline = current_stage 第一供给线） |
| **field-clean / 草稿字段清洗产出的质量审计、evidence 锚定率、file 消息假阳性** | **[field-clean 两批清洗数据审计](2026-09-24-field-clean-batch-audit.md)**（batch1/batch2 全量确定性校验 + LLM 双标注一致率 + 三个缺陷处置） |
| 密钥、登录、权限、数据隔离 | [安全操作手册](SECURITY.md) |
| 构建、发布、服务器、容器 | [部署编排](DEPLOYMENT.md)、[云端恢复清单](cloud-recovery-checklist.md)、[安全操作手册](SECURITY.md) |
| 验证历史行为或已有能力 | [开发验证报告](VERIFICATION.md) |
| 飞书多维表格或数据隔离 | [标准字段与云端隔离](2026-08-10-bitable-standard-fields-and-cloud-isolation.md) |
| CRM 批量导出设计 | [CRM 批量导出提案](crm-batch-export-proposal.md) |
| 带宽监控与告警 | [带宽告警说明](guard-bandwidth-alert.md) |
| 网站问题回溯 | [网站完整任务错误点审计](2026-08-17-网站完整任务错误点审计.md) |
| **推荐池数据准确度、身份归属命中率、重复职位或 UNKNOWN 占比** | **[池子数据准确度诊断](audits/2026-09-28-pool-data-accuracy-diagnosis.md)**（2026-09-28 生产实测：状态分布/字段完备率/owner 映射 2.2% 结构性解读/596 组撞名/Felix 个案） |
| **全池还是按身份裁剪、试点是否结束、顾问扩圈优先级** | **[试点结束与全池策略拍板](2026-09-28-pilot-graduation.md)**（全池=水面下情报资产 + 推送常态化证据 + 364 人扩圈花名册快照路径） |
| 代码质量整改、门禁或前端测试 | [质量门禁与前端链路测试审计](audits/2026-08-26-quality-gate-frontend-test-audit.md)、[DeepSeek 审查规则提炼](audits/2026-08-24-deepseek-review-rule-extraction.md)、[上传前完整验证](standards/PRE_PUSH_VERIFICATION.md) |

如果任务同时命中多个类型，必须阅读所有对应文档。找不到对应文档时，先检查代码和已有资料；若该主题会形成长期规则或决策，应先建立文档并把它加入本目录。

## 文档书目录

### 工作规范

- [BrainX Constitution](../.specify/memory/constitution.md)：核心技术与安全约束；1.0.1 明确 Agent 只读账号、确定性 worker 最小 DML 账号和临时 DDL 账号三者分离。
- [上传前完整验证](standards/PRE_PUSH_VERIFICATION.md)：所有 Agent 的统一验收清单。
- [质量门禁操作手册](standards/QUALITY_GATE_OPERATIONS.md)：统一命令、机器配置、存量基线、报告和 CI 维护方法。
- [规范驱动研发流程](standards/SPEC_DRIVEN_WORKFLOW.md)：spec-kit（specify CLI）的接入、单功能规格流程、与 AGENTS.md/constitution 的分工。
- [参考代码本地镜像清单](standards/REFERENCE_REPOS.md)：5 个经核实的参考仓库本地快照位置（仓库外 brainx-refs/）、学习用途与禁止复制规则。
- [Agent Commit 记录](AGENT_COMMIT_LOG.md)：每次提交的中文摘要与验证结果。

### 安全与运维

- [安全操作手册](SECURITY.md)：密钥、RDS、授权与数据隔离操作。
- [部署编排](DEPLOYMENT.md)：生产 systemd、本地开发、隔离 Docker 测试和 CI。
- [BrainTex 服务器部署与飞书接入 Agent 完整施工手册](2026-09-03-braintex-server-deployment-agent-manual.md)：交给部署 Agent 或服务器同事的权威端到端手册，覆盖飞书后台、OpenClaw 插件、三类环境文件、RDS 权限、身份绑定、启动、九步真实验收、故障与回滚。
- [BrainTex 同事开通与首次使用实用手册](2026-09-10-braintex-coworker-onboarding-runbook.md)：可直接发给 Codex/部署 Agent 的单人开通任务文案，覆盖脱敏就绪计划、人工审批边界、身份与 TTC 授权、飞书首次使用及真机验收。
- [Per-user Hook 配置](2026-09-22-user-hooks-config.md)：OpenClaw 插件 per-user hook（私聊接单、私聊拉 Offer 群、群固定文案）的配置化机制——trigger（会话/发送人/关键词）+ action 模板，开通新顾问只改 `user-hooks.json` 不写代码；含安全边界与验证方法。
- [OpenClaw 多顾问生产运行手册](2026-09-03-openclaw-production-runbook.md)：服务端安装、权限绑定、灰度验收、日常运维与可恢复回滚。
- [顾问个人模型配置规格](../specs/004-personal-model-config/spec.md)：定义飞书私聊一人一 Agent、个人模型凭据隔离、自助配置、同意留痕、共享群模型边界和多人验收标准；StepFun 仅是可选个人供应商，不是全员默认模型。
- [私聊 JD 直接提交建岗草稿规格](../specs/005-private-jd-job-draft/spec.md)：顾问私聊整段 JD → 带证据待确认草稿（brainx_submit_job_jd，sha256 幂等，LLM 提炼规则保底，origin='p2p_jd' 仅提交人可见，确认复用 confirmDraft 衔接接单/找人链路）。
- [BrainX × OpenClaw ECS 部署交接单](2026-09-03-openclaw-ecs-handoff.md)：给服务器维护同事的无密钥执行清单，覆盖前置检查、安装、迁移、身份绑定、启动、验收与脱敏证据回传。
- [云端恢复清单](cloud-recovery-checklist.md)：现网唯一入口、标准恢复步骤与历史事件。
- [带宽告警说明](guard-bandwidth-alert.md)：带宽监控与告警规则。
- [数据治理运维手册：备份与高热表保留/归档](2026-09-23-data-governance-ops.md)：specs/021 的操作口径——每日 VACUUM INTO 快照（自检 + 滚动保留 + 锁互斥）、恢复演练确切命令、retention dry-run 审查流程、保留窗口 env 清单、journalctl 告警面与服务器规格基线采集清单。
- [数据结构与磁盘用途规范](2026-09-23-data-structure-and-disk-layout.md)：数据域总表（载体/结构权威/生命周期）+ 磁盘用途铁律（系统盘只放代码、数据盘放全部数据、一个活库、备份必须出盘出机）+ 草稿落库纪律与历史遗留归置记录。
- [数据读取链路与错位诊断规范](2026-09-24-data-reading-pipeline.md)：数据入料通道（W1-W7）与消费链路（R1-R7）唯一权威总表 + 生产错位事故四类根源目录（A 位置映射 / B 时间语义 / C 字段语义 / D 键身份，逐条带根源代码与防复发规则）+ 读取纪律六条红线。
- [数据渠道全景与接入路线规范](2026-09-24-data-channels-roadmap.md)：全部可用数据渠道盘点（飞书 F1-F4 / TTC JWT 面板 T1-T12 / 独立服务 J1 / GUI 浏览器 G1-G2，逐条带已接/未接与最佳读取方式）+ ttc-recruitment-skills 技能包 8 技能接入映射 + 接入优先级（P0=Pipeline 流程同步补 current_stage，档位塌缩的数据解法）+ 安全红线（JWT 到期 / key 不进 Git / 本人 token 拉本人面板）。
- [数据地基体检报告（09-28）](2026-09-28-data-foundation-audit.md)：生产库三轮只读扫射的结构体检——🔴生产/仓库 migration 文件集分叉（双 0019+两文件未收编，重建地雷）、T7/T8 三表无记账、双层状态不一致 1,277 项目（job_facts 被 sync 冲回 UNKNOWN、真值在 overrides）；🟡ttc_project_rows 时间未归一、push_log 审计断链 596 条、孤儿草稿 71 条、弱后缀 company 在 LLM 层回潮；✅时间格式/通道分层/键守卫等 6 项干净 + 修复排期。
- [字段补全 Agent 与 served 埋点规格（specs/023）](../specs/023-fact-agent/spec.md)：档位塌缩的 agent 侧解法——job_agent_facts 契约 + GLM 抽取管线（kill-switch 默认关）+ 消歧三分叉 + effectiveJob 四层优先级 + 置信打折（AGENT 上限 PARTIAL）+ served 埋点闭环 + 验收 AC-1~8 与施工依赖序 ①→⑥。附属 [数据基线与验证方法论](../specs/023-fact-agent/data-baseline.md)：2026-09-24 生产库只读实测（OBSERVE 90.1% / 双闸门 / 字段填充率 / 语料边界 / 六冷启动约束 / 推送侧基线）+ 跑动验证四层（抽样核对 / 幂等对账 / 影子对照 / 持续观测）+ 已知局限五条。
- [云端数据安排](2026-09-23-cloud-data-arrangement.md)：阿里云账号全量资源盘点（ECS/RDS 七库五账号/OSS/RAM/密钥面）+ 每域一属主的目标安排 + 错乱点清单（hayden 超管、单实例七库、AK 散落）+ 治理顺序与调度纪律。
- [第一批冷启动基线](2026-09-23-cold-start-baseline.md)：以 2026-09-23 回流清单为基准的第一批全链路激活记账口径——八环节基线/目标/动作映射（17:55 实测）、冷启动 DoD 六条、GLM 语义清洗纪律与进度钩子。
- [冷启动规则 v2 与客户画像](2026-09-24-cold-start-rules-v2-profiles.md)：GLM 全量判定对账反推的规则 v2 清单（岗位词表 top40 + 通知类误报抑制 + 规则/LLM 分工边界）+ 客户画像（client_profiles 表 141 家/85 家活跃）及其匹配消费口径。
- [顾问画像对应与第一版评估](2026-09-24-consultant-profile-matching-v1.md)：consultant_profiles 表（9 位顾问岗位族画像）× 85 家活跃客户的第一版对应——覆盖 61%（修正口径 93%）、结构性瓶颈（管理岗/市场增长承接厚度仅 1 人）、routed push 灰测范围与画像置信度声明。
- [冷启动数据评判 v1](2026-09-24-cold-start-verdict-v1.md)：第一版数据评判交付——全量快照（回填后 18,694 条/196 会话）、画像 v3 渠道归因（84 ACCEPTED 仅 58% 真人）、13 家新公司第二批增量验证、14 个验收节点（✅6/⬜8）与数据可信度声明。
- [field-clean 两批清洗数据审计](2026-09-24-field-clean-batch-audit.md)：pending 1,792 + backfill 922 字段清洗产出的实测审计——确定性全量（零解析错/零枚举违规/锚定率 93%/98%）+ LLM 双标注（batch1 全字段 83%~100%）+ 三个真实缺陷（file 消息假阳性 / 日报类 stage_hint 口径模糊 / evidence 7% 改写）与处置建议 + batch2 true 行复验未闭环（待 key）。
- [0.9 冲刺交付清单](2026-09-12-sprint-delivery-checklist.md)：2026-09-12 排期的可交付施工条目、阻塞决策与完成度判定口径。
- [D5 全链路灰测结论与演示脚本](2026-09-12-d5-e2e-greytest-and-demo-script.md)：接单→建群→找人→三按钮→RDS 入库的生产灰测证据、发现的问题与评审日演示纪律。
- [0.9 冲刺核查处置方案（修正 + Reloop 变更）](2026-09-12-sprint-0.9-remediation-plan.md)：对核查报告的逐条复核修正、R1–R9 处置清单（含文件行号与验收）、Reloop 专项边界、原子 commit 切分与三项待拍板决策。
- [飞书群卡片渲染回归门禁](2026-09-12-feishu-card-render-gate.md)：门禁原理、阻断判据、平台分档与存量缺陷登记口径；含首轮抓到的两处按钮截断缺陷及其修复、以及基线时间戳漂移的修复。新增任何卡片必须在此登记。
- [飞书群卡片文字排版规范](standards/CARD_TYPOGRAPHY.md)：卡片文字的五级层级（标题/元信息/指标/标签/说明）与 7 条硬规则（块行数、连续标签行、动作块按钮数、孤行动作、冒号全角、标题位置），外加「卡片内不用 emoji」的替换口径；写卡片文案前先读这一篇。

### 设计与数据

- [仓库重构与 Algorithm A 施工总手册（2026-09-22）](2026-09-22-refactor-agentic-ranking-manual.md)：本轮重构的唯一施工总入口；审计复核、八领域边界、00–12 任务卡、依赖、验收与回滚。施工已启动，阶段 01 首个评估正确性单元已实现。
- [仓库重构阶段 00：冻结基线与首个施工单元](2026-09-22-refactor-phase-00-baseline.md)：记录开工 commit、协作状态、迁移编号、真实入口、兼容表、NDCG 口径和改造前完整门禁；数据恢复点与责任角色仍待补齐。
- [Algorithm A：Agentic Adaptive Ranking 决策契约](2026-09-22-algorithm-a-contract.md)：Agent 获取授权证据并决定最终推荐顺序；规则校验、补查、弃权、缓存、失败语义与评估，不采用后置固定加权排序。
- [推荐重构：数据契约与迁移手册](2026-09-22-ranking-data-migration.md)：Canonical Job、字段证据、画像/事件/结果/用量、旧表复用、单写迁移、对账、恢复与生命周期。
- [排序特征冻结快照规格](../specs/020-ranking-feature-snapshots/spec.md)：冻结新推荐的 LTR 输入；旧记录缺快照时明确排除，不读取当前职位事实伪造历史。
- [排序标签观察窗口规格](../specs/021-ranking-label-windows/spec.md)：为离线标签增加显式观察窗口、数据截点、发生/收到双时间、成熟度和推荐项关联。
- [排序负反馈事件回放规格](../specs/022-ranking-feedback-replay/spec.md)：追加记录忽略、撤销和原因更正，按双时间及明确推荐关联回放负反馈标签。
- [人才库持久层失败关闭规格](../specs/023-talent-persistence-fail-closed/spec.md)：显式选择 MySQL 或易失内存后端；生产缺配置、断连或 schema 未就绪时不再伪装写入成功。
- [数据增长与保留责任只读盘点规格](../specs/024-retention-inventory/spec.md)：只读、脱敏地统计增长、引用和责任阻断；未批准 TTL 与恢复点前不产生可执行删除集合。
- [数据增长、引用与保留责任只读盘点](2026-09-22-retention-inventory.md)：本地聚合规模、跨表引用、责任矩阵、安全 dry-run、执行阻断和下一单元准入条件。
- [清理路径隔离与显式策略 dry-run 规格](../specs/025-retention-dry-run-safety/spec.md)：停止推荐事务隐式删除，禁用旧 apply，并以只读聚合验证引用保护；不提供执行器。
- [Server 登录与人才路由边界拆分规格](../specs/026-server-route-boundaries/spec.md)：把 OAuth/session 与人才库 HTTP 路由移出超限入口，保持鉴权及响应契约不变并撤销行数例外。
- [BrainX 桌面端统一登录与找人连接器规格](../specs/035-desktop-auth-connectors/spec.md)：以 BrainX 单一身份、系统浏览器官方授权、设备安全存储和统一 provider/task 契约收口 OpenMai、SuperMai、Reloop 三条找人链路。
- [Sourcing 快照结构化与群内检索规格](../specs/036-sourcing-recall/spec.md)：每轮搜索结果拆行落 `sourcing_candidates`（append-only）；新增 `brainx_sourcing_recall` 在历史结果里免费筛选/排序/计数；CONTACT 三态语义（已入库待撞库 / 未入库无数据）；结果卡生涯徽标与付费搜索前库内提示；`bin/sync-agent-tools.mjs` 一键同步插件声明与白名单。
- [SuperMai 桌面 Relay 运行手册](2026-09-24-supermai-desktop-relay-runbook.md)：内部同事的线上配对、桌面任务领取、Sourcing 执行、飞书回传、撤销和生产验收手册。
- [推荐用例、仓储与入口边界收口规格](../specs/027-recommendation-use-case-boundary/spec.md)：以唯一 use case 和 SQLite repository 统一 API、CLI、scheduler、worker，集中校验既有推荐配置并保留兼容 facade。
- [来源适配与版本化职位事实规格](../specs/028-versioned-job-facts/spec.md)：统一 TTC 与本地 CSV/fixture 来源信封，追加事实版本和字段证据，复用草稿确认链并建立提炼缓存、冲突留痕及投影对账/补偿。
- [画像、曝光与结果账本规格](../specs/029-profile-exposure-outcomes/spec.md)：版本化主动画像，分离短期信号与实时负载，幂等记录真实曝光和 Case 结果/更正/归因。
- [Agent 上下文与完整用量规格](../specs/030-agent-context-usage/spec.md)：逐模型尝试记录成功、失败、重试、取消与缓存，建立授权 Context Registry 和 A 专用只读窄工具。
- [Algorithm A 最小端到端规格](../specs/031-agentic-ranking-v1/spec.md)：默认关闭的独立 A 路径，覆盖硬过滤、多路召回、Agent 原序输出、严格校验和 generation/CAS 原子发布。
- [Algorithm A 离线与影子评估规格](../specs/032-agentic-shadow-evaluation/spec.md)：冻结门槛后同池比较旧基线与 A，拆分召回/选择遗漏并保存稳定性、成本、延迟、分组和样本不确定性证据；影子不投递也不伪造转化。
- [Algorithm A 忠实展示与主动设置规格](../specs/033-agentic-presentation/spec.md)：默认关闭地接入 LIVE A 原序、冻结分页、异步/旧结果状态、Web/飞书统一投影和主动偏好/排除/容量设置；不把旧六维分或候选数伪装成 A 结论。
- [找人链路产品形态设定（2026-10-09）](2026-10-09-sourcing-product-form.md)：找人链路的唯一权威形态设定——群卡片=即时交付面/工作台=沉淀回溯面、四通道分工、逐步「动作→效果」交互表、Sourcing.app 路线 B（只消费成果）、隐私纪律与验收口径。
- [BrainTex 飞书功能首页与新用户指引](2026-09-03-braintex-feishu-home.md)：定义 `/brainx` 确定性卡片、六个顾问任务入口、权限边界、首次出现时机和真实验收流程。
- [候选人事实与 shortlist 数据契约](2026-09-03-candidate-data-contracts.md)：`candidate_fact_v1`、`candidate_match_bundle_v1`、reloop 真实数据转换、人才/职位双授权、固定飞书文案、MCP PoC 暴露条件及当前未完成项的唯一施工说明。
- [候选人保留与项目共享上下文复核](frontend-reviews/2026-09-09-candidate-focus-context.md)：飞书候选行“保留”、项目级重点名单、后续群问答读取与安全边界。
- [重点关注并发送人才卡复核](frontend-reviews/2026-09-10-candidate-focus-share-card.md)：9 月 10 日历史交互与共享上下文边界。
- [候选总览三入口与人才链接直发复核](frontend-reviews/2026-09-15-candidate-link-actions.md)：姓名直达 TTC、初筛通过与加入 reloop，并由飞书展开人才链接。
- [候选结果卡继续找人提示复核](frontend-reviews/2026-09-15-candidate-continue-search-hint.md)：继续找人按钮下方用弱化提示说明条件消息格式、默认搜索和历史候选排除。
- [每日推荐卡一键接单并建群复核](frontend-reviews/2026-09-10-daily-card-quick-launch.md)：推荐卡签名确认、自动加入项目、接单、幂等建群和不自动找人的边界。
- [候选人 Offer 决策群复核](frontend-reviews/2026-09-09-candidate-decision-group.md)：重点候选人独立建群、原项目群摘要迁移、群准入与幂等边界。
- [候选卡片与对话建群复核](frontend-reviews/2026-09-09-candidate-card-conversation-group.md)：逐行发送人才卡、移除建群按钮、自然语言建群与自动重点名单边界。
- [候选人 Offer 决策报告](2026-09-10-candidate-offer-report.md)：决策群首卡、单一可编辑飞书报告、实时正文读取问答、安全与真实验收边界。
- [Offer 决策群首卡与报告复核](frontend-reviews/2026-09-10-candidate-offer-report.md)：历史三个首卡动作、上下文迁移和发布/真机状态。
- [Offer 决策群单报告与编辑稿问答复核](frontend-reviews/2026-09-16-candidate-offer-single-report.md)：单文档幂等、人工编辑稿只读问答和本轮真机状态。
- [Offer 谈判演示：三人种子数据与排练手册](2026-09-16-offer-demo-seed-and-rehearsal.md)：曹国鸿/杨东旭/从容地演示数据灌入工具、排练纪律与 ECS 拉群执行方案。
- [BrainX × OpenClaw AI 猎头工作流产品需求文档](prd-2026-09-02-openclaw-ai-recruiting-workflow.md)：当前阶段权威开发基线；基于代码审计和官方能力，定义 OpenClaw 主 Agent、飞书最小权限、BrainX 窄网关、人才授权、简历事实、匹配、施工阶段和发布门禁。
- [历史：BrainX 飞书 AI 猎头副驾驶产品需求文档](prd-2026-09-01-feishu-ai-consultant-copilot.md)：主 Agent 调整前的 Codex 方案和用户研究，仅作历史参考。
- [历史：BrainX Codex Agent 职责与权限规范](codex-agent-responsibilities-and-permissions.md)：旧 Codex 方案的权限、审批和沙箱研究；不得据此向 OpenClaw 开放工具。
- [OpenClaw 壳子 + 自写 Skill 架构](2026-09-02-openclaw-shell-architecture.md)：以 OpenClaw 为壳子、自写 Skill 包住官方数据接口的新架构（取代原 DataClaw 集成方案）。含开源工具与飞书渠道接入步骤、7 个现有 SKILL.md 的合规实测、接口挂载的 MCP 与 scripts 两条路径、留痕双轨决策、交流会"抄作业"索取清单。
- [DataClaw 集成交流会历史底稿](2026-09-02-dataclaw-integration-brief.md)：9/2 交流会的原始索取清单与风险列表。**架构结论已被上一条取代**，不得据此施工。
- [飞书权限清单（9/2 研发对齐会定论版）](2026-09-02-feishu-permission-scopes.md)：依据 9/2「研发对一下」妙记，把会议定的 MVP 能力映射成飞书后台要勾选的精确 scope 与事件。含应用身份 7 项（可批量导入 JSON）、用户身份 9 项、**「拉机器人进群 ≠ 能读群消息」的认知纠正**、三条待审批敏感权限与人才库并行方案。**9/2 晚新增 §6.1「群主邀请机器人入群」低敏感路径**——York 作为团队长拉机器人入群即可群维度读消息，把高敏感权限降级为兜底方案。
- [业务工作全景](2026-09-02-business-work-breakdown.md)：这个架构到底承担哪些业务工作。猎头全链路六段（职位录入→接单→推荐→面试→offer→入职）逐段标注现状/承担者/工具/权限，**指出 offer 谈判段是数据盲区**；**9/2 晚新增 §1.5「York 团队实证」**（团队结构、现行 8 个 DataClaw 定时任务、7 个在跑 Offer 项目 + Wendy 名下 11 个群压力面）；MVP 每日七步循环（推 10 岗→确认→后台找人→结果推送→接受或回流→下一轮→群内报备）；支撑类工作（群信息提炼、目标检查、数据验算）；权限档位 × 业务工作对照（**MVP 主循环 + 80% offer 群只依赖低敏感权限**，York 群主邀请路径覆盖）。
- [AI leader 工作流 + 日历助手](2026-09-02-ai-leader-workflow.md)：**一面是产品形态的分界线**——一面之前是 AI leader 主动串联推进，一面之后是日历助手只做「你什么活没干」的提醒。含前半段逐环节现状审计（**发现约面/一面在 `src/` 与 migrations 中零命中，从未被建模**）、串联触发链（含 **9/2 晚 York 群主邀请路径把 ① 段高敏感卡点降级**）、后半段现有家底清单（`scheduler.js` 早晚两次调度 + `commitmentSummary` 的 `need_action_count` 待办判断 + `push.js` 卡片 **均已建成且在跑**）、还缺的三件事（**待办提醒卡**、`next_action` 是硬编码占位符、弹窗时机）。落地顺序建议：**先做后半段 2 天出效果，再做接单自动找人 1 天，最后才碰约面/一面建模**。
- [工具外露白名单（全量）](2026-09-02-tool-exposure-whitelist.md)：挂在 OpenClaw 前哪些工具能外露的唯一权威。含**两套工具集纠正**（registry 15 个与 MCP server 15 个交集仅 8 个，此前被混为一谈）、**MCP 独有 7 个写操作补审**（`brainx_sync_now` 默认 `source='fixture'`+`dry_run=false` 会把决策库刷成测试数据，比 `brainx_talent` 的隐私泄漏更致命）、合并后的最终白名单表、防止再漏守门的测试与 checklist。
- [Workflow Hub 与猎头全链路架构](workflow-hub-architecture.md)：BrainX、reloop、TTC、飞书与 OpenMai 的身份纠错、Case 状态机、持久事件、Saga、隐私和施工顺序。
- [BrainTex 群聊工作流技术 PRD](prd-2026-09-01-braintex-group-workflow.md)：群聊驱动的最终信息架构、五信任域、事件与卡片回调、内外部安全视图、P0-P3 权限模型、鉴权模块实现归属与上线门禁。
- [全景架构与技术施工蓝图](architecture-2026-09-01-full-blueprint.md)：全本机规范收拢后的完整业务架构、四进程技术拓扑、9 张新表、分步代码逻辑（Step 0-7）与开源组件选型结论，附 §9.2 逐仓核实修订。
- [复用与自建边界及权限需求 PRD](prd-2026-09-01-reuse-selfbuild-boundary.md)：每步"直接可用/借鉴/必须自建"三色清单、七件自建件、飞书权限最小集与明确不采用清单。
- [AI Native 猎头工作流架构图](design/architecture-workflow.html)：面向业务与 York 的三泳道主循环、人工边界、缺口和数据沉淀视图，附 2026-09-01 施工现状对照。
- [AI Native 猎头技术架构图](design/architecture-tech.html)：面向研发的五层架构与 BrainX、reloop 三套桥接施工视图，附 2026-09-01 施工现状对照与桥 1 门禁现状。
- [BrainTex 生产架构与工作流](design/braintex-production-workflow.html)：面向业务、产品和部署同事的简洁交互式全景，展示任意设备飞书入口、OpenClaw 编排、BrainX 可信数据链、顾问四类工作流、六道权限门和真实上线状态。
- [OpenClaw 壳子分层架构图](design/openclaw-shell-architecture.svg)：[OpenClaw 壳子 + 自写 Skill 架构](2026-09-02-openclaw-shell-architecture.md) §3 的可视化版本——飞书渠道 → OpenClaw Gateway → Skill 层 / MCP 层 → BrainX 领域权威层，标注 7 个已合规 Skill 与 3 个 MCP server。同目录提供 PNG 版 `openclaw-shell-architecture.png`（1360×1332，白底），可直接用于交流会与演示材料。
- [BrainX 下游交付文档（用户职责边界内）](2026-09-02-brainx-mcp-deliverable.md)：把 BrainX 决策库/人才库/reloop/官方接口以 MCP server 形式交付给 OpenClaw 侧。**责任边界**：用户只管工具集、接口契约、数据源读写、打包部署、环境凭据；OpenClaw 侧负责 Skill 编写、飞书渠道、open_id↔consultant_id 映射、Gateway 配置。含 15 个已暴露工具清单、JSON-RPC 2.0 协议、数据源现状、P0/P2 推进计划与红线。
- [缺口与下一步总表](2026-09-02-gap-and-next-actions.md)：**回答"现在该做什么"的唯一入口**。9/2 晚逐项核实仓库现状后产出（非汇报复述）。§1 结论：做了「重要但不紧急且跑不起来」的 E1 提炼层，没做「紧急且能立刻出效果」的安全硬前置与日历助手三件套。§2 **全局卡点：飞书 4 个凭证未配**（`.env` 里 `LARK_*` 零命中 → 网关起不来 → E1 无输入 → 9/3 demo 跑不了 → gold set 攒不到 → E2 动不了）。§3 五档缺口（A 卡住全局 / B 安全硬前置 / C 日历助手三件套 / D 提炼层下半段 / E 其余）。**B 档核实**：`brainx_sync_now` 仍在暴露且默认 `source='fixture'`+`dry_run=false`、**全文件无黑名单机制**；`brainx_record_outcome` MCP 层无守门。**D 档核实**：`src/job-extract/index.js` 只 `INSERT INTO job_facts_drafts`，**不写 `job_facts`，E1 对 MVP 主循环尚无实际贡献**。§4 优先级错配说明。§5 还需写什么。§6 顺序建议：A1 → B → C → **D2（E3 确认闭环，先让草稿能进 job_facts）** → D1（E2 LLM）→ E。
- [后端侧模块结构与下一步安排](2026-09-02-backend-module-structure.md)：用户 9/2 晚明确边界「openclaw 的接口我不负责，我只负责后端其他点」后的**后端侧权威结构**。§1 **边界裁定**：群消息读取拆三段——①飞书后台配置（你手动）②**通道层 `src/gateway/ws-client.js` 已在后端仓库建成（118 行完整实现，非骨架，不依赖 OpenClaw）**③OpenClaw 插件只负责前台对话。**关键纠正：能读群消息的那条通道本来就在后端，OpenClaw 挂了不影响收消息**。§2 六层结构（L0 飞书网关 / L1 事件账本 / L2 领域数据 / L3 业务领域 / L4 调度推送 / L5 MCP 交付）。§3 已建成 vs 待补对照（**待补第 5 项「群消息提炼成业务字段」尚无代码，是 MVP ① 段缺的那一块**）。§4 今晚三件事 + 9/3 优先级。§5 与 OpenClaw 只有三个接缝。
- [群消息 → job_facts 提炼层研发路径](2026-09-02-job-facts-extraction-roadmap.md)：后端模块结构 §3 待补第 5 项的展开。**§2 开源调研综合**（google/langextract 原文锚定、instructor-js zod 约束重试、ai-delegator 先分类后抽取、open_recruiter 抽取确认分离、hiring-agent 双后端可切换、PaddleNLP UIE 中文兜底、dedupe/splink 实体对齐——共 5 大方向 12 个项目）。**§3 选型判断：借思想不引依赖，零新增运行时依赖**。§4 关键架构：**提炼层是 L1 事件账本的一个消费者**（`consumeOnce('job-extract')`，幂等与 DLQ 免费复用），规则层先行 + LLM 层（`AI_JOB_EXTRACT_ENABLED` 默认关）双层管线。§5 抽取 schema：每字段带 `evidence` 原文引用与置信度，staging 转正须确认。§6 时间线 E0-E4 共 2.5 天，对齐 9/3 demo 与 9/14 deadline。
- [BrainX → OpenClaw 接口包（模块化交付信息）](2026-09-02-openclaw-interface-pack.md)：用户指令「后端的结构我打包给对方模块化的信息」的**单一打包文档**。§1 三接缝一屏图 + 三条红线；§2 stdio MCP 接入配置模板 + 15 工具快照（含黑名单 `brainx_sync_now`/`brainx_talent`）+ 调用纪律；§3 consultant_id 身份映射规则（**后端不碰 open_id，映射权威在对方**；群消息通道与身份映射互不相干）；§4 Skill 素材交付与合规基线；§6 交付包清单。
- [OpenClaw 招聘闭环（2026-09-03）](2026-09-03-openclaw-recruiting-loop.md)：记录用户从“只读首版”升级为可执行闭环后的权威范围：卡片化回复、自然语言推送设置、职位负责人、确认后接单/找人/进展、候选 Case 推进、联系方式独立授权，以及尚未接通的外发和建群。
- [AI Native 猎头全链路轨迹图](design/ai-native-headhunter-workflow.html)：环节级轨迹、人工/自动分工与证据来源的蒸馏工作稿，阶段三回填进行中。
- [BrainTex 招聘工作流](design/braintex-ai-recruiting-os.html)：四阶段、16 个节点的连续箭头轨迹图；点击加号展开英文技术栈、中文机制与 Q&A 边界，默认仍保持简洁。[本轮审核](frontend-reviews/2026-09-17-workflow-tech-stack.md)。
- [招聘工作流技术栈与代码证据](audits/2026-09-17-workflow-tech-stack.md)：16 个节点的实际实现来源、现场追问口径与未实现/未验收边界，不把架构规划当作生产事实。
- [双项目 14 天作战计划](design/week-plan-brainx-reloop.html)：BrainX × reloop 至 9/14 决赛的双泳道排期、底线条件与不做清单。
- [BrainX 最终交付蓝图与施工总清单](brainx-final-delivery-blueprint.md)：保留 8 月交付基线、黄金路径和历史验收；本轮跨域重构顺序以 9 月 22 日施工总手册为准。
- [前端审核台账](frontend-reviews/README.md)：前端审核、正式接入、发布与真实数据验证状态的唯一权威入口。
- [前端交互架构](frontend-interaction-architecture.md)：BrainX 页面分层、状态诚实性和核心用户动作链。
- [推荐队列与职位决策产品架构](recommendation-queue-product-architecture.md)：完整200条推荐队列、20条分页、决策分层、卡片字段、动作闭环与全部职位进入详情规则。
- [BrainX 岗位推荐算法与评分标准（历史基线）](BrainX岗位推荐算法与评分标准.md)：`baseline-1.1` 六维确定性评分与旧学习排序方案；新 Algorithm A 以专门契约为准，尚未替换现有代码。
- [完整推荐队列排序复核](frontend-reviews/2026-08-30-recommendation-sort.md)：推荐优先级、最近活动、事实可信度三种服务端排序及游标稳定性证据。
- [精选盘评分与队列视图整改](frontend-reviews/2026-08-30-pick-board-score-views.md)：评分参考恢复、五种完整队列视图、数据来源筛选删除及命名收口证据。
- [精选盘卡片删除判断摘要区复审](frontend-reviews/2026-08-30-pick-card-remove-assessment.md)：列表卡片删除理由、风险、事实可信度与更新时间区，并保留详情数据边界。
- [全部职位详情真实评分栏目审核](frontend-reviews/2026-08-31-job-detail-real-score.md)：旧版评分形式复用、真实六维冻结评分映射和缺失值边界。
- [职位详情栏目切换尺寸复审](frontend-reviews/2026-08-31-job-detail-stable-size.md)：固定紧凑弹窗、内部滚动与底部动作尺寸回归。
- [职位详情放大与固定操作区复审](frontend-reviews/2026-08-31-job-detail-expanded-shell.md)：桌面卡片放大、五栏目固定框架和已加入项目忽略入口证据。
- [精选盘排序、详情动作与项目忽略复审](frontend-reviews/2026-08-31-sort-detail-project-ignore.md)：排序请求恢复、详情动作精简和待开始项目忽略闭环。
- [忽略状态后端收口复审](frontend-reviews/2026-08-31-ignore-state-backend.md)：取消关注/暂不考虑状态，统一持久忽略事实、历史迁移和跨列表排除证据。
- [主导航顺序调整复审](frontend-reviews/2026-08-30-main-navigation-order.md)：记录“我的项目”紧跟“精选盘”的正式外壳、审核稿与回归证据。
- [前端真实数据重构施工清单](frontend-refactor-construction-checklist.md)：TTC 主表、推荐策略、方向画像、导航设置与质量门禁的分阶段实施及审核边界。
- [内部 Storybook 组件库](storybook-component-library.md)：生产组件的隔离展示、交互测试与维护规则。
- [BrainX v2.0 产品需求文档](prd-2026-08-24-brainx-v2.md)：产品定位、功能范围、已知问题、路线图与验收指标。
- [TTC 职位字段库](ttc-field-catalog.md)：TTC 字段语义、默认职位表列、筛选能力与覆盖率规则。
- [标准字段与云端隔离](2026-08-10-bitable-standard-fields-and-cloud-isolation.md)
- [CRM 批量导出提案](crm-batch-export-proposal.md)

### 验证与审计

- [开发验证报告](VERIFICATION.md)
- [统一职位详情正式接入审核记录（2026-08-28）](frontend-reviews/2026-08-28-job-detail-unification.md)
- [现代职位工作区正式接入审核记录（2026-08-28）](frontend-reviews/2026-08-28-jobs-workspace-integration.md)
- [推荐队列与职位卡片 V2 产品架构审核记录（2026-08-28）](frontend-reviews/2026-08-28-recommendation-queue-v2.md)
- [推荐队列 V2 紧凑布局复审记录（2026-08-28）](frontend-reviews/2026-08-28-recommendation-queue-v2-density.md)
- [推荐队列 V2 卡片位置复审记录（2026-08-28）](frontend-reviews/2026-08-28-recommendation-queue-v2-placement.md)
- [推荐队列 V2 视觉重做复审记录（2026-08-28）](frontend-reviews/2026-08-28-recommendation-queue-v2-visual-reset.md)
- [删除今日决策概览区审核记录（2026-08-28）](frontend-reviews/2026-08-28-remove-today-overview.md)
- [删除批量接单审核记录（2026-08-28）](frontend-reviews/2026-08-28-remove-batch-accept.md)
- [加入我的项目闭环正式接入记录（2026-08-29）](frontend-reviews/2026-08-29-add-to-projects-closure.md)
- [飞书寻访启动入口正式接入记录（2026-09-07）](frontend-reviews/2026-09-07-feishu-project-launch.md)
- [本地工作台账号切换验收记录（2026-09-08）](frontend-reviews/2026-09-08-local-account-switch.md)
- [TTC 候选人表格与人才链接复审（2026-09-09）](frontend-reviews/2026-09-09-ttc-candidate-table-link.md)
- [项目群等待选择找人方式复核（2026-09-09）](frontend-reviews/2026-09-09-project-search-method-waiting.md)
- [项目群双找人入口与可选条件复核（2026-09-09）](frontend-reviews/2026-09-09-project-search-method-buttons.md)
- [项目群下一轮找人与 TTC 排除名单复核（2026-09-09）](frontend-reviews/2026-09-09-project-search-next-round-exclusions.md)
- [加入项目动作反馈与真实数据复核（2026-08-30）](frontend-reviews/2026-08-30-project-action-feedback.md)
- [跟进操作区与暂不考虑确认层复核（2026-08-30）](frontend-reviews/2026-08-30-engagement-action-layout.md)
- [完整推荐队列搜索修复复核（2026-08-30）](frontend-reviews/2026-08-30-recommendation-search.md)
- [现代职位工作区搜索与筛选修复复核（2026-08-30）](frontend-reviews/2026-08-30-jobs-search-filter.md)
- [决策轨迹时间顺序复核（2026-08-30）](frontend-reviews/2026-08-30-decision-trail-order.md)
- [高频自动推荐与决策轨迹膨胀审计（2026-08-30）](audits/2026-08-30-recommendation-event-growth.md)
- [网站完整任务错误点审计](2026-08-17-网站完整任务错误点审计.md)
- [状态报告（2026-08-19）](status-report-2026-08-19.md)
- [DeepSeek 审查规则提炼（2026-08-24）](audits/2026-08-24-deepseek-review-rule-extraction.md)
- [质量门禁与前端链路测试审计（2026-08-26）](audits/2026-08-26-quality-gate-frontend-test-audit.md)

## 新文档规则

以下内容不能只存在于聊天、commit message 或 Agent 记忆中，必须形成或更新 Markdown 文档：

- 工作流程和协作规则；
- 架构、接口、数据模型和重要技术决策；
- 安全、权限、密钥、部署和运维方法；
- 非代码配置的用途、风险和修改方法；
- 会影响未来协作者判断的重要调查、审计或故障结论。

每篇新文档必须：

1. 在开头链接本总目录或更具体的上级目录；
2. 说明适用场景、规则或结论、验证方法；
3. 在文末链接相关文档；
4. 登记到本目录的任务路由和文档书目录；
5. 避免复制其他文档的完整规则，改用链接指向唯一权威来源。

## 相关入口

- [仓库说明](../README.md)
- [快速开始](../QUICKSTART.md)
- [多 Agent 协作准则](../AGENTS.md)
