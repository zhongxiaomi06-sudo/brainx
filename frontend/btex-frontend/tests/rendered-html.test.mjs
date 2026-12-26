import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const globalStyles = async () => (await Promise.all(["app/globals-base.css", "app/globals-workbench.css", "app/globals-mobile.css", "app/globals.css"].map(source))).join("\n");
const source = (name) => readFile(new URL(name, root), "utf8");
const workbenchSource = async () => (await Promise.all([
  source("app/workbench.tsx"),
  source("app/workbench-panel.tsx"),
  source("app/workbench-drawer.tsx"),
  source("app/workbench-side-panels.tsx"),
  source("app/workbench-talent-supply.tsx"),
  source("app/workbench-chatbot.tsx"),
  source("app/workbench-toast.tsx"),
  source("app/use-workbench-actions.ts"),
  source("app/use-workbench-assistant.ts"),
  source("app/use-workbench-connection.ts"),
  source("app/use-workbench-engagement.ts"),
  source("app/use-workbench-navigation.ts"),
  source("app/use-workbench-panel.ts"),
  source("app/use-workbench-persistence.ts"),
  source("app/brainx-projects-api.ts"),
  source("app/projects-view.tsx"),
  source("app/workbench-controls.tsx"),
  source("app/workbench-facts.tsx"),
  source("app/workbench-model.ts"),
  source("app/workbench-opportunity.tsx"),
  source("app/workbench-pick-tray.tsx"),
  source("app/workbench-radar-data.ts"),
  source("app/workbench-sources.tsx"),
  source("app/workbench-entry.tsx"),
  source("app/workbench-today.tsx"),
  source("app/workbench-fact-pages.tsx"),
  source("app/jobs-workspace-review.tsx"),
  source("app/job-detail-data.ts"),
  source("app/job-detail-card-review.tsx"),
  source("app/workbench-settings-page.tsx"),
  source("app/openmai-panel.tsx"),
  source("app/workspace-shell.tsx"),
  source("app/ttc-jobs-table.tsx"),
  source("app/client-insights-review.tsx"),
])).join("\n");
const cssSource = async () => (await Promise.all([
  globalStyles(),
  source("app/workbench-concept.css"),
  source("app/workbench-layout.css"),
  source("app/workbench-next.css"),
  source("app/workspace-shell.css"),
  source("app/ttc-jobs-table.css"),
  source("app/jobs-workspace-review.css"),
  source("app/client-insights-review.css"),
  source("app/settings-center-review.css"),
  source("app/connection-center.css"),
])).join("\n");

test("keeps demo datasets behind the explicit demo mode", async () => {
  const workbench = await source("app/workbench.tsx");
  const navigation = await source("app/use-workbench-navigation.ts");

  assert.match(navigation, /brainxJobs\s*\?\?\s*\(demo\s*\?\s*decisionJobs\s*:\s*\[\]\)/);
  assert.match(workbench, /items=\{brainxRadar\?\.\s*items\s*\?\?\s*\[\]\}/);
  assert.match(workbench, /items=\{brainxClients\s*\?\?\s*\[\]\}/);
  assert.doesNotMatch(navigation, /brainxJobs\s*\|\|\s*decisionJobs/);
  assert.doesNotMatch(workbench, /demoRadarJobs|brainxClients\s*\?\s*brainxClients\s*:\s*clients/);
});

test("uses the reference three-column shell and a single-column opportunity workspace", async () => {
  const [page, workbench, css] = await Promise.all([
    source("app/page.tsx"),
    workbenchSource(),
    cssSource(),
  ]);

  assert.match(page, /import DecisionWorkbench from "\.\/workbench"/);
  assert.match(workbench, /type DecisionDirection = "paid"\s*\|\s*"growth"\s*\|\s*"marketing"/);
  assert.match(workbench, /id: "today", label: "精选盘", icon: Sparkles/);
  assert.match(workbench, /<WorkspaceShell\s+activePage=\{shellPage\}/);
  assert.match(workbench, /page\s*===\s*"settings"\s*\?\s*\(?\s*<WorkbenchSettingsPage/);
  assert.doesNotMatch(workbench, /page\s*===\s*"settings"\s*&&\s*\(?\s*<WorkbenchSettingsPage/);
  assert.match(workbench, /精选盘/);
  assert.match(workbench, /function PickTray/);
  assert.match(workbench, /function DecisionZone/);
  assert.match(workbench, /type OpportunityRowModel/);
  assert.match(workbench, /function OpportunityRow/);
  assert.doesNotMatch(workbench, /<div className="pick-card-rail"><div className="pick-card-publish"/);
  assert.doesNotMatch(workbench, /assistant-tabs|assistant-insight/); // 2026-08-31 洞察区(画像/职位市场 tabs)已按产品决定移除,不得回加
  assert.match(workbench, /<RecommendationQueueV2Review items=\{queueItems\}/);
  assert.doesNotMatch(workbench, /today-brief|今天只处理最值得推进的职位|TODAY&apos;S DECISIONS/);
  assert.match(workbench, /onOpen=\{item => \{ const job = queueJobs\.get\(item\.projectId\); if \(job\) open\(job, "judgement"\); \}\}/);
  assert.match(workbench, /aria-label="已收藏职位"/);
  assert.match(css, /\.pick-tray/);
  assert.match(css, /grid-template-columns:216px minmax\(0,1fr\)/);
  assert.match(css, /touch-action:manipulation/);
  assert.match(workbench, /assistantPlacement="overlay"/);
  assert.match(css, /\.btex-app\.panel-motion-open \.decision-drawer\{filter:none;transition:transform \.30s/);
  assert.match(css, /\.btex-app\.decision-panel-open/);
  assert.match(workbench, /BrainX · \{meta\.title\}/);
  assert.doesNotMatch(workbench, /concept-workspace-menu/);
  assert.doesNotMatch(workbench, /aria-haspopup="menu"/);
  assert.doesNotMatch(workbench, /aria-label="打开设置"/);
  assert.match(workbench, /onNavigate\("settings"\)[\s\S]*?工作台设置/);
  assert.match(css, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(workbench, /<Pencil aria-hidden="true"\s*\/>\s*编辑/);
  assert.doesNotMatch(workbench, /修正事实/);
  assert.match(css, /\.fact-edit-trigger\{display:inline-flex/);
  assert.doesNotMatch(workbench, /冻结快照/);
  assert.doesNotMatch(workbench, /离线演示态不显示供给/);
  assert.doesNotMatch(workbench, /旁路只读 · 不计入最终得分/);
  assert.match(css, /\.drawer-section-head\{margin-bottom:14px\}/);
  assert.match(css, /\.drawer-section-head h2\{margin:0\}/);
});

test("keeps joined candidates visible in the recommendation queue and verification jobs pending", async () => {
  const workbench = await workbenchSource();

  for (const id of ["JU87P01", "J3NBVPJ", "JPG4HAS", "JNDLIXO", "JPZ5RC5", "JVS2PHH", "J90P3H0", "JBWXJ7W", "JU2GCAC", "JX3S2YU"]) {
    assert.match(workbench, new RegExp(`id:\\s*"${id}"`));
  }
  assert.match(workbench, /const verificationJobs:\s*DecisionJob\[\]\s*=\s*\[/);
  assert.match(workbench, /"JS6ZVBW",\s*"Nooklab",\s*"DTC负责人",\s*"Offer 1 覆盖剩余 HC 1，入职未确认"/);
  assert.match(workbench, /eligibility:\s*"VERIFY_REQUIRED"/);
  assert.match(workbench, /const initialEngagement:\s*Record<string,\s*EngagementState>\s*=\s*\{[^}]*JU87P01:\s*"ACCEPTED"[^}]*JNDLIXO:\s*"ACCEPTED"[^}]*JVS2PHH:\s*"ACCEPTED"/);
  assert.doesNotMatch(workbench, /jobs\.filter\(job\s*=>\s*engagement\[job\.id\]\s*!==\s*"ACCEPTED"\)/);
  assert.match(workbench, /const pendingJobs\s*=\s*\[\.\.\.jobs,\s*\.\.\.verificationJobs\]/);
  assert.match(workbench, /const pendingShown\s*=\s*showVerification/);
  assert.match(workbench, /const isContext\s*=\s*activeJobId\s*!==\s*null\s*&&\s*pendingShown\.some/);
  assert.match(workbench, /className=\{`formal-recommendation-v2\$\{isContext \? " is-context" : ""\}`\}/);
  assert.match(workbench, /title="我的项目"/);
  assert.match(workbench, /getProjects\(\)/);
  assert.match(workbench, /onAddToProjects=\{\s*\(job\)\s*=>\s*addToMyProjects\(job\.id,\s*job\.company\)\s*\}/);
  assert.match(workbench, /if \(action === "ADD"\) return onAddToProjects\(job\);/);
  assert.match(workbench, /接单中…/);
  assert.match(workbench, /一键接单/);
  assert.match(workbench, /已加入我的项目/);
  assert.match(workbench, /<RecommendationQueueV2Review items=\{queueItems\}/);
  assert.match(workbench, /"剩余 HC"\s*:\s*"UNKNOWN"/);
});

test("shows source context, row-level scores, detailed layers, reasons and risks", async () => {
  const workbench = await workbenchSource();

  assert.match(workbench, /type SourceMode = "COCKPIT_CONTEXT"\s*\|\s*"MARKET_ONLY"/);
  assert.match(workbench, /sourceMode:\s*"COCKPIT_CONTEXT"/);
  assert.match(workbench, /sourceMode:\s*"MARKET_ONLY"/);
  assert.match(workbench, /label="AI 匹配分" value=\{row\.score\}/);
  assert.match(workbench, /label="证据覆盖"[\s\S]*?value=\{row\.coverage === null \? "—" : `\$\{row\.coverage\}%`\}/);
  assert.doesNotMatch(workbench, /label="建议动作" value=\{row\.action\}/);
  assert.doesNotMatch(workbench, /job\.evidence\[0\]\|\|"推荐快照"/);
  assert.match(workbench, /label="项目推进" value=\{job\.globalScore\}/);
  assert.match(workbench, /label="探索机会" value=\{job\.explorationScore\}/);
  assert.match(workbench, /label="个人适配" value=\{job\.personalScore\}/);
  assert.match(workbench, /label="最终得分" value=\{job\.finalScore\}/);
  assert.match(workbench, /DrawerSection title="风险与缺失"/);
  assert.match(workbench, /DrawerSection title="证据来源"/);
  assert.match(workbench, /brainx:edit-facts/);
  assert.match(workbench, /确认事实后，必须完成重新判断，分数才会更新/);
  assert.match(workbench, /核心匹配要点/);
  assert.match(workbench, /快捷跳转/);
  assert.match(workbench, /后端冻结推荐的前三条判断/);
  assert.doesNotMatch(workbench, /客户真实招聘意愿/);
});

test("preserves engagement, result recording, replay, sync and notifications", async () => {
  const [workbench, demo, loop, globalCss] = await Promise.all([
    workbenchSource(),
    source("app/decision-demo.ts"),
    source("app/engagement-loop.tsx"),
    globalStyles(),
  ]);

  assert.match(workbench, /function WorkbenchPanel/);
  assert.match(workbench, /function EngagementPanel/);
  assert.match(workbench, /if \(state === "RELEASED"\) return \["WATCH", "DISMISS"\]/);
  assert.match(workbench, /if \(state === "DISMISSED"\) return \["WATCH"\]/);
  assert.match(workbench, /CommitmentLoopPanel/);
  assert.match(workbench, /updateOpportunityMembership/);
  assert.match(workbench, /membershipRelations/);
  assert.match(loop, /确认项目归属/);
  assert.match(loop, /回写进展/);
  assert.match(loop, /待补录终局结果/);
  assert.match(loop, /progress\/suggestion/);
  assert.doesNotMatch(loop, /<h2>项目跟进<\/h2>/);
  assert.match(loop, /commitment-timeline[\s\S]*commitment-idle-actions/);
  assert.match(workbench, /panel\s*&&\s*!pendingCommand\s*&&\s*\(?\s*<WorkbenchPanel/);
  assert.match(workbench, /onDismiss=\{legal\.includes\("DISMISS"\)/);
  assert.match(workbench, /onAddToProjects=\{\s*\(\)\s*=>\s*onAcceptAndLaunch\(job\)\s*\}/);
  assert.match(workbench, /onIgnore=\{removableProject/);
  assert.doesNotMatch(workbench, /panel\.tab!=="engagement"/);
  assert.match(globalCss, /command-modal \.filter-select-menu\{[^}]*max-height:[^}]*overflow-y:auto/);
  assert.match(workbench, /function ReplayPanel/);
  assert.match(workbench, /function NotificationPanel/);
  assert.match(workbench, /const runSync\s*=\s*\(\)\s*=>/);
  assert.match(workbench, /const recordOutcome\s*=/);
  assert.match(workbench, /localStorage\.setItem\(\s*"decision-workbench"/);
  assert.match(demo, /export type EngagementState = "NEW"\|"RECOMMENDED"\|"VIEWED"\|"WATCHED"\|"ACCEPTED"/);
});

test("searches the complete frozen recommendation queue instead of only the visible page", async () => {
  const [today, workbench, pagesApi, pageHook] = await Promise.all([
    source("app/workbench-today.tsx"), source("app/workbench.tsx"),
    source("app/brainx-recommendation-pages-api.ts"), source("app/use-recommendation-pages.ts"),
  ]);
  assert.match(today, /搜索完整队列：职位 \/ 公司 \/ JD/);
  assert.match(today, /usesQueueSearch \? pendingShown/);
  assert.match(today, /jobs\.length === 0 && !\(usesQueueSearch && query\.trim\(\)\)/);
  assert.doesNotMatch(today, /Object\.values\(job\.facts\)/);
  assert.match(workbench, /searchQuery:\s*recommendationQueue\.searchQuery,\s*onSearch:\s*recommendationQueue\.search,\s*sort:\s*recommendationQueue\.sort,\s*onSort:\s*recommendationQueue\.changeSort/);
  assert.match(pagesApi, /params\.set\("q", search\.trim\(\)\)/);
  assert.match(pagesApi, /params\.set\("sort", sort\)/);
  assert.match(pageHook, /getRecommendationPage\(current\.nextCursor, searchQuery, sort, controller\.signal\)/);
  assert.match(pageHook, /const search = \(value: string\)/);
  assert.match(pageHook, /const changeSort = \(value: RecommendationSort\)/);
  assert.match(pageHook, /new AbortController\(\)/);
  assert.match(pageHook, /12_000/);
  assert.match(pagesApi, /signal\?: AbortSignal/);
  assert.doesNotMatch(today, /aria-label="数据来源"/);
  assert.match(today, /综合推荐/);
  assert.match(today, /推进活跃/);
  assert.match(today, /最近活跃/);
  assert.match(today, /事实优先/);
  assert.match(today, /探索发现/);
});

test("keeps ignore in job detail and removes it from project list cards", async () => {
  const [loop, loopCss, projects, workbench, api, ignore] = await Promise.all([
    source("app/engagement-loop.tsx"), source("app/engagement-loop.css"),
    source("app/projects-view.tsx"), workbenchSource(), source("app/brainx-projects-api.ts"),
    source("app/project-ignore-action.ts"),
  ]);
  assert.doesNotMatch(loop, />加入关注</);
  assert.match(loop, /\.filter\(\(a\) => a === "DISMISS"\)/);
  assert.match(loopCss, /\.commitment-idle-actions button/);
  assert.match(projects, /project\.project_status === "PENDING_START"/);
  assert.doesNotMatch(projects, /"忽略"/);
  assert.match(workbench, /createProjectIgnore/);
  assert.match(ignore, /removeOpportunityMembership/);
  assert.match(ignore, /"DISMISSED"/);
  assert.match(api, /method: "DELETE"/);
});

test("keeps the unified job detail large enough for working content", async () => {
  const detailCss = await source("app/job-detail-card-review.css");
  assert.match(detailCss, /width: min\(960px, calc\(100vw - 40px\)\)/);
  assert.match(detailCss, /height: min\(600px, calc\(100dvh - 56px\)\)/);
  assert.match(detailCss, /\.job-detail-review-scroll \{[^}]*overflow: auto/);
});

test("keeps membership separate and gives pending projects one Feishu recruiting action", async () => {
  const [workbench, projects, demo, editor, api] = await Promise.all([
    workbenchSource(),
    source("app/projects-view.tsx"),
    source("app/decision-demo.ts"),
    source("app/engagement-loop-editor.tsx"),
    source("app/brainx-api.ts"),
  ]);
  const visibleCopy = [workbench, projects, demo, editor, api].join("\n");

  assert.match(demo, /ACCEPT:"开始跟进"/);
  assert.match(editor, /确认开始跟进/);
  assert.match(api, /ACCEPTED: "已开始跟进"/);
  assert.match(workbench, /在飞书启动寻访/);
  assert.match(workbench, /getProjectLaunchStatus/);
  assert.match(workbench, /startProjectLaunch/);
  assert.match(workbench, /正在创建项目群…/);
  assert.match(workbench, /OpenMai 找人中/);
  assert.match(workbench, /项目群和职位卡已就绪/);
  assert.match(projects, /选择 OpenMai 或 SuperMai/);
  assert.doesNotMatch(projects, /创建飞书项目群并自动找人/);
  assert.doesNotMatch(visibleCopy, /确认接单|已接单|交付列表|接单后|再接单/);
});

test("keeps the navigation permanently compact and retains the commitments panel", async () => {
  const [workbench, css] = await Promise.all([
    workbenchSource(),
    cssSource(),
  ]);

  assert.doesNotMatch(workbench, /navOpen|sidebarWidth|sidebarResize/);
  assert.match(workbench, /\{\s*kind:\s*"commitments"\s*\}/);
  assert.match(workbench, /function CommitmentsPanel/);
  assert.doesNotMatch(workbench, /mobile-commitment-trigger/);
  assert.doesNotMatch(workbench, /<section className="commitments">/);
  assert.match(css, /\.mobile-commitment-trigger\{display:none\}/);
});

test("OpenMai 需要画像时提供原地输入并把画像提交给重跑接口", async () => {
  const [panel, api] = await Promise.all([
    source("app/openmai-panel.tsx"),
    source("app/brainx-api.ts"),
  ]);
  assert.match(panel, /aria-label="补充职位信息"/);
  assert.match(panel, /用此画像开始找人/);
  assert.match(panel, /onRerun\(jobId, ""\)/);
  assert.match(panel, /briefApi\.save\(jobId, brief\.trim\(\), stored\.version\)/);
  assert.match(api, /body:\s*\{\s*search_brief:\s*searchBrief\s*\}/);
  const navigation = await source("app/use-workbench-navigation.ts");
  assert.match(navigation, /void refreshBrainxJob\(job\.id\)/,
    "从我的项目重开职位时也必须恢复持久化 OpenMai 结果");
});

test("settings exposes a real session exit before switching local test accounts", async () => {
  const [settings, page] = await Promise.all([
    source("app/settings-center-review.tsx"),
    source("app/workbench-settings-page.tsx"),
  ]);
  assert.match(settings, /退出并切换账号/);
  assert.match(page, /method: "DELETE"/);
  assert.match(page, /window\.location\.reload/);
});

test("manual tuning adjusts soft layers without bypassing hard rules", async () => {
  const [workbench, rules] = await Promise.all([workbenchSource(), source("app/workbench-rules.tsx")]);

  assert.match(rules, /const DIMENSIONS = \[/);
  assert.match(rules, /api\/v1\/assistant\/weight-suggestion/);
  assert.match(rules, /api\/v1\/recommendations\/run/);
  assert.match(rules, /保存并生成新推荐/);
  assert.match(rules, /只调软权重：HC、已入职、职位关闭、项目归属与数据冲突等硬规则不可调整/);
  assert.doesNotMatch(rules, /api\.deepseek|API Key|type="password"/);
  assert.doesNotMatch(workbench, /brainx-deepseek-key|api_key:/);
  assert.match(workbench, /job\.eligibility\s*!==\s*"ELIGIBLE"/);
  assert.match(workbench, /finalScore:\s*seed\.final/);
  assert.doesNotMatch(workbench, /globalScore\s*\*|explorationScore\s*\*|personalScore\s*\*/);
});

test("uses TTC facts and field capabilities without restoring fake job filters", async () => {
  const workbench = await workbenchSource();

  assert.match(workbench, /row\.cities/);
  assert.match(workbench, /row\.pipeline_steps/);
  assert.match(workbench, /row\.owner_name/);
  assert.match(workbench, /field\.displayAvailable/);
  assert.match(workbench, /<button type="submit">搜索<\/button>/);
  assert.doesNotMatch(workbench, /<kbd><Command/);
  assert.match(workbench, /<JobsWorkspaceReview rows=\{rows\} embedded/);
  assert.match(workbench, /dataLabel="真实职位数据 · 来自 TTC 同步快照"/);
  assert.match(workbench, /loadDetail=\{loadDetail\}/);
  assert.match(workbench, /filterCapabilities=\{filterCapabilities\}/);
  assert.match(workbench, /relation:\s*relationLabels\[row\.relation/);
  assert.match(workbench, /notes:\s*row\.notes/);
  assert.match(workbench, /mergeOpportunityDetail\(toJobDetail\(source\), await getOpportunityDetail/);
  assert.match(workbench, /备注与职位描述/);
  assert.match(workbench, /activeTab=\{panelTab\}/);
  assert.match(workbench, /onFollow=\{onAddToProjects\}/);
  assert.match(workbench, /updateOpportunityMembership\(\s*jobId,\s*"MY_JOB"/);
  assert.doesNotMatch(workbench, /function JobFactDetail|aria-label=\{`\$\{row\.role\} 职位事实`\}/);
  assert.match(workbench, /Promise\.allSettled\(\[\s*getRadar\(\)\.then/);
  assert.match(workbench, /filteredRows\.slice\(0, rowLimit\)/);
  assert.match(workbench, /visible\.slice\(0, rowLimit\)/);
  assert.doesNotMatch(workbench, /职位类型筛选|全部职位类型|综合分数 ↓|信号轨道/);
});

test("the corrected package has one workbench implementation", async () => {
  const page = await source("app/page.tsx");
  assert.doesNotMatch(page, /PrototypeWorkbench|variant=/);
});

test("uses one connection center without collecting third-party credentials", async () => {
  const [sources, api, center, shell, join] = await Promise.all([
    source("app/workbench-sources.tsx"),
    source("app/brainx-connections-api.ts"),
    source("app/connection-center.tsx"),
    source("app/workspace-shell.tsx"),
    source("app/join/page.tsx"),
  ]);

  assert.match(api, /\/api\/v1\/connections/);
  assert.match(api, /\/api\/v1\/connections\/supermai\/start/);
  assert.match(api, /\/api\/v1\/connections\/supermai\/pairing-code/);
  assert.match(sources, /startSupermaiLogin/);
  assert.match(sources, /createSupermaiPairingCode/);
  assert.match(center, /OpenMai/);
  assert.match(center, /SuperMai/);
  assert.match(center, /Reloop/);
  assert.match(center, /密码和验证码始终留在官方页面/);
  assert.match(center, /下载连接器安装包/);
  assert.match(shell, /id: "connections", label: "连接中心"/);
  assert.match(join, /使用飞书进入/);
  assert.match(join, /当前最小版本复用已安装的 SuperMai/);
  assert.doesNotMatch(`${sources}\n${center}`, /type="password"|ottin-jwt-token-v2|localStorage|sessionStorage/);
});
