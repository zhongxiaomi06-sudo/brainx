import type { DecisionEvent, EngagementCommand, EngagementState, Notification, Outcome, SyncStatus } from "./decision-demo";
import type { ProjectSummary } from "./brainx-projects-api.ts";
// —— 与 workbench.tsx 的 DecisionJob 结构一致的映射结果（结构类型，避免循环依赖）——
export type BrainxDirection = "paid" | "growth" | "marketing";
export type BrainxGroup =
  | "RESULT_CLOSURE" | "ACTIVE_ADVANCEMENT" | "NEW_VALIDATION" | "MAINTENANCE" | "EXCLUDE";
export type BrainxEligibility = "ELIGIBLE" | "VERIFY_REQUIRED" | "BLOCKED" | "EXCLUDED";
export type BrainxDecisionAction = {
  id: string; label: string;
  kind: "verify" | "advance" | "watch" | "skip";
  detail: string;
};
export type ManualFactField =
  | "active_state" | "current_stage" | "pipeline_snapshot"
  | "remaining_hc" | "next_action" | "notes";
export type BrainxFactField = {
  value: string | number | null;
  effective_value: string | number | null;
  source: "SYNC" | "MANUAL" | "UNKNOWN";
  updated_at: string | null;
};
export type BrainxFactFields = Partial<Record<ManualFactField, BrainxFactField>>;
export type BrainxJob = {
  id: string; rank: number; company: string; role: string;
  direction: BrainxDirection; sourceMode: "COCKPIT_CONTEXT" | "MARKET_ONLY";
  group: BrainxGroup; eligibility: BrainxEligibility;
  globalScore: number | string; explorationScore: number | string;
  personalScore: number | string; finalScore: number | string;
  evidenceCoverage: number | null;
  recommendation: string; recentSignal: string;
  facts: Record<string, string>; scoreNotes: string[];
  factFields?: BrainxFactFields;
  scoreBreakdown?: BackendBreakdown[];
  risks: string[]; evidence: string[]; actions: BrainxDecisionAction[];
  brainxLegal?: EngagementCommand[]; brainxDecisionId?: string;
};
export type BrainxSnapshot = {
  consultantId: string;
  jobs: BrainxJob[];
  engagement: Record<string, EngagementState>;
  events: Record<string, DecisionEvent[]>;
  outcomes: Record<string, Outcome[]>;
  legal: Record<string, EngagementCommand[]>;
  sync: SyncStatus;
  auth: { consultant: string; authorized: boolean; needsReauth: boolean; operationsAdmin: boolean };
  notifications: Notification[];
  dismissReasons: string[];
  runId: string | null;
  snapshotId: string | null;
  policyVersion: string | null;
  profileKeywords: string[];
  openmai: Record<string, OpenmaiResult | null>;
  preferences: WorkbenchPreferences;
  projects: ProjectSummary[];
};

export type BrainxReplay = {
  decisionId: string;
  snapshotAt: string;
  policyVersion: string;
  rank: number;
  reasons: string[];
  risks: string[];
  evidence: string[];
  events: DecisionEvent[];
  outcomes: Outcome[];
};

type BackendEvidenceRef = { type?: string; ref?: string; excerpt?: string };
export type BackendBreakdown = { dim: string; label?: string; weight: number; score: number | null; weighted_score?: number | null; status?: "available" | "missing" };
type BackendJob = {
  project_id: string; company?: string; role?: string; city?: string | null;
  cities?: string[]; pipeline?: string | null; pipeline_steps?: Record<string, number> | null;
  owner_name?: string | null; hc?: number | null; active_state?: string | null;
  priority?: string | null; notes?: string | null; company_type?: string | null;
  current_stage?: string | null; pipeline_snapshot?: string | null; next_action?: string | null;
  fact_sources?: Partial<Record<ManualFactField, string>>;
  fact_updated_at?: Partial<Record<ManualFactField, string | null>>;
  source_url?: string | null; captured_at?: string | null; relation?: string | null;
};
export type BackendRecommendation = {
  decision_id: string; rank: number; action: string; score: number;
  confidence_band: string; evidence_coverage: number;
  reasons: string[]; risks: string[]; evidence_refs: BackendEvidenceRef[];
  breakdown?: BackendBreakdown[]; job: BackendJob; source_mode?: "COCKPIT_CONTEXT" | "MARKET_ONLY"; membership_status?: string | null; // 隔离透出（2026-08-30 起逐 item；唯一权威=cockpit_facts 行存在，公司名相似不升格）
};
export type BackendSync = {
  state: string; updated_at?: string | null; rows_read?: number | null;
  rows_expected?: number | null; errors?: string[]; warning?: { at: string; message: string; detail?: string } | null;
};
export type BackendWorkbench = {
  consultant_id: string; sync: BackendSync; feishu_auth?: { authorized?: boolean; needs_reauth?: boolean };
  ttc_auth?: Record<string, unknown>; current_policy_version?: string | null;
  watched_count?: number; watched_limit?: number; accepted_count?: number; cooldown_count?: number;
  need_action_count?: number; today_top3?: BackendRecommendation[];
  run_id?: string | null;
};
export type BackendRecommendations = {
  blocked: boolean; reason?: string; run_id?: string | null; snapshot_id?: string | null;
  policy_version?: string | null; generated_at?: string; items: BackendRecommendation[]; empty?: boolean;
};
export type BackendOpportunity = {
  job: BackendJob & { raw_json?: never }; fact_updates?: BrainxFactFields;
  relation: { relation: string | null; source?: string | null; valid_from?: string | null };
  engagement_state: EngagementState; legal_actions: EngagementCommand[];
  events: BackendEvent[]; outcomes: BackendOutcome[]; latest_recommendation: BackendLatestRecommendation | null;
  openmai?: OpenmaiResult | null;
  commitment_goal?: string | null; active_action?: BackendCommitmentAction | null;
  action_history?: BackendCommitmentAction[]; suggested_action?: BackendSuggestedAction | null;
  terminal_result_missing?: boolean;
};
export type BackendCommitmentAction = { action_id: string; title: string; due_at: string; status: "OPEN"|"BLOCKED"|"DONE"|"CANCELLED"; source: "RULE"|"MANUAL"; created_at: string; completed_at?: string|null; completion_note?: string|null };
export type BackendSuggestedAction = { title: string; due_at: string; source: "RULE"|"MANUAL"; rule?: string };
export type BackendEvent = { event_type: string; occurred_at?: string; actor?: string; reason?: string | null };
export type BackendOutcome = { stage: string; observed_at?: string; value?: { rating?: number; note?: string } | null };
export type BackendLatestRecommendation = {
  decision_id: string; score: number; action: string; confidence_band?: string;
  evidence_coverage?: number; reasons: string[]; risks: string[]; evidence_refs: BackendEvidenceRef[];
  breakdown?: BackendBreakdown[]; policy_version?: string; created_at?: string;
};
export type BackendReplay = {
  decision_id: string; run?: { run_id: string; snapshot_id: string; policy_version: string; created_at: string; candidate_count: number } | null;
  recommendation: BackendLatestRecommendation & { project_id: string; rank: number; score_breakdown?: BackendBreakdown[] };
  job_now?: { company?: string; role?: string; active_state?: string; note?: string } | null;
  events: BackendEvent[]; outcomes: BackendOutcome[];
};
export type BackendProfile = { consultant_id: string; display_name: string; profile_keywords: string[]; profile_note: string; operations_admin?: boolean; feishu_auth?: { authorized?: boolean; needs_reauth?: boolean } };
export type WorkbenchFolder = { id: string; name: string; jobIds: string[] };
export type WorkbenchPreferences = { tray: string[]; folders: WorkbenchFolder[]; folderMode: boolean; updatedAt?: string | null };
export type BackendDismissReasons = { items: string[] };
export type BackendSessionStatus = { configured: boolean; dev_auth: boolean };
export type BackendSseEvent = { type?: "hello" | "sync" | "recommend" | "sync_error" | "openmai_result"; message?: string; consultant_id?: string; project_id?: string; status?: string; at?: string };
export type BackendConsultants = { items: { consultant_id: string; display_name: string }[] };
export type BackendEngagementResponse = { ok: boolean; already?: boolean; event_id?: string; state: EngagementState; legal_actions: EngagementCommand[] };
export type BackendRecommendationRun = { blocked?: boolean; reason?: string; run_id?: string | null; items?: BackendRecommendation[] };
export type BackendPickTray = { snapshot_id: string | null; batch_id: string | null; cursor?: string; next_cursor: string | null; has_more: boolean; items: BackendRecommendation[] };
export type BackendFeedbackResponse = { ok: boolean; already?: boolean; feedback_id?: string; replacement?: BackendPickTray };
export type BackendOutcomeResponse = { ok: boolean; already?: boolean; outcome_id?: string | number };
export type BackendProgressResponse = { ok: boolean; already?: boolean; state?: EngagementState; active_action?: BackendCommitmentAction; incorporated_into_next_decision?: boolean; backfilled?: boolean };
export type BackendProfileUpdate = { ok: boolean; consultant_id: string; profile_keywords?: string[]; profile_note?: string };

/** 开始跟进后自动找人结果（/api/v1/opportunities/:id 响应内嵌 openmai 字段）。 */
export type OpenmaiResult = {
  status: "none" | "running" | "done" | "needs_input" | "failed";
  result_text?: string | null;
  error?: string | null;
  task_id?: string | null;
  started_at?: string | null;
  finished_at?: string | null;
  search_brief?: string | null;
};
