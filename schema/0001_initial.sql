/* 角膜缘干细胞缺乏症（LSCD）工作台 · 初始数据模型（0001）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是记录，无 is_conclusion 列，读模型保证恒为"不是医生结论"）；
 *   2. 显式 null ≠ 0：未知日期、缺失值一律 NULL，不用空串冒充；
 *   3. 更正只新增版本，不覆盖（各事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（文档 / 候选 / 记录 / 指标分表存放）。
 *
 * 角膜缘干细胞缺乏症数据层红线：
 *   A. 无判读列：全库不设 diagnosis / risk_level / severity_score / stage / 线序 / 疗效 类列；
 *      "上皮缺损持续天数"、"术后第 N 天"、"移植后第 N 周"等派生值读时计算（读模型 / 前端），不落库。
 *   B. 眼表损伤与干细胞移植是第一实体：lscd_events 一行=一次急性损伤、结膜化进展或上皮剥脱事件；
 *      transplant_events 一行=一次角膜缘干细胞移植（SLET/CLET/KLAL/CLAU）或羊膜移植（AMT）阶段里程碑。
 *   C. 化验与检查可比组 = eye + method + org：lab_results 不做跨眼/跨组合并，分类不进趋势（category 只作分组展示键）。
 *
 * 迁移只增不改：本文件冻结后（sha256 见 freeze-contract.md），
 * 要加结构只能新增 0002_*.sql，改这里会被 check 拦下。
 *
 * 约定：
 *   - ORDER BY rowid 为稳定读序（家族契约）；
 *   - in_use 标记候选/记录是否被采用；
 *   - 分节标题进 section_titles 表；
 *   - is_private 缺省 0；读模型默认不过滤，三出口（看板摘要/导出/AI 上下文）必须显式过滤 is_private=1。
 */

/* ---------- 档案级（2） ---------- */

CREATE TABLE subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT,
  meta          TEXT,            -- 侧栏第二行（标签 · 随访阶段）
  headline      TEXT,            -- 看板顶部一句事实摘要
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡顺序
  created_on    TEXT,
  is_demo       INTEGER DEFAULT 0
);

/* 分节标题：key 与读模型 section 键一一对应；某档案没有这一节就不写行 */
CREATE TABLE section_titles (
  profile_key TEXT,
  key         TEXT,
  title       TEXT,
  ord         INTEGER,
  PRIMARY KEY (profile_key, key)
);

/* ---------- 指标（3） ---------- */

/* 指标目录：分类只作分组展示键，不进趋势（corneal_epithelium / conjunctival_neovascular / ocular_physiology / microenvironment_cellular） */
CREATE TABLE metric_defs (
  key         TEXT PRIMARY KEY,
  title       TEXT,
  category    TEXT,              -- 展示分组键
  unit        TEXT,
  color       TEXT,
  ord         INTEGER
);

/* 化验结果：可比组 = eye + method + org；不做跨组合并 */
CREATE TABLE lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- 未知则 NULL
  value         REAL,
  value_text    TEXT,            -- 文本型结果（如描述），与 value 二选一
  unit          TEXT,
  method        TEXT,            -- 裂隙灯检查 / 荧光素染色 / 压平眼压计 / 共聚焦显微镜 / 印迹细胞学 …
  org           TEXT,            -- 机构或「自录」
  report_id     TEXT,            -- 同一报告的多次修订同 ID（最近报告表口径）
  is_private    INTEGER DEFAULT 0,
  note          TEXT,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 指标分组标题（指标页与一图秀共用同一目录，组名/顺序/项数一致） */
CREATE TABLE metric_group_titles (
  profile_key TEXT,
  category    TEXT,
  title       TEXT,
  ord         INTEGER,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 通用（7） ---------- */

/* 报告登记（原件状态四态：原件已登记/官方入口/未取得原件/仅题录） */
CREATE TABLE reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  report_key    TEXT,            -- 同一报告历次修订同 key
  title         TEXT NOT NULL,
  kind          TEXT,            -- 裂隙灯照相 / 荧光素染色 / 共聚焦显微镜 / 印迹细胞学 / 眼压流水 / 其他
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 关键描述【照录】，不做判读
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

/* 就医信息：多家医院逐条卡 */
CREATE TABLE hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,            -- 电话或「出处引用」
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

/* 复诊问题清单 */
CREATE TABLE visit_questions (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  question      TEXT NOT NULL,
  added_on      TEXT,
  answered_on   TEXT,            -- NULL=待问
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 心理与家庭：感受 / 家人支持事项（author=本人/家属；只记录不评估，无评分列） */
CREATE TABLE mind_notes (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  kind          TEXT NOT NULL,   -- feel / family
  noted_on      TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 看法（患者/家属视角记录，恒不为结论） */
CREATE TABLE viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  scope         TEXT,            -- 关联的 section 键
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 文档（资料库登记） */
CREATE TABLE documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER DEFAULT 0,
  created_on    TEXT
);

/* 日常用药（无防腐剂人工泪液、自体血清、环孢素滴眼液、抗炎抗感染用药；剂量频次写进 schedule_text/note 原文） */
CREATE TABLE meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 病种专属（4） ---------- */

/* 眼表损伤与角膜缘病损事件记录（第一实体）：客观事实记录，不作严重度评分 */
CREATE TABLE lscd_events (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL,
  start_date          TEXT NOT NULL,
  end_date            TEXT,            -- NULL = 发作持续中或随访中
  eye                 TEXT,            -- OD 右眼 / OS 左眼 / OU 双眼
  trigger_type        TEXT,            -- chem_burn / thermal_burn / sjs_ten / ocular_pemphigoid / aniridia / contact_lens / iatrogenic_surgery / other
  epithelial_defect   INTEGER,         -- 1=持续性上皮缺损，0=未见
  conjunctival_extent TEXT,            -- 累及范围（象限/钟点位文字描述照录）
  neovascular_text    TEXT,            -- 新生血管描述照录
  note                TEXT,            -- 经过记录【照录】，界面不生成
  is_private          INTEGER DEFAULT 0,
  ver                 INTEGER DEFAULT 1,
  superseded_by       INTEGER,
  created_on          TEXT
);

/* 眼部用药与局部治疗流水：kind = 局部点眼 / 结膜下注射 / 巩膜镜佩戴 / 免疫抑制 / 自体血清 */
CREATE TABLE treatment_events (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  event_date    TEXT NOT NULL,
  kind          TEXT NOT NULL,
  drug_name     TEXT NOT NULL,
  dose_text     TEXT,            -- 给药剂量与频次原文照录
  note          TEXT,
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  lscd_event_id INTEGER REFERENCES lscd_events(id)
);

/* 角膜缘干细胞移植与羊膜手术阶段管理：流程里程碑备忘，不做治疗建议 */
CREATE TABLE transplant_events (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL,
  milestone_name        TEXT NOT NULL,   -- 术前评估 / SLET取材植入 / 术后绷带镜撤除 / 上皮完全覆盖随访 / 排斥监测
  milestone_date        TEXT NOT NULL,
  procedure_name        TEXT,            -- SLET / CLET / KLAL / CLAU / AMT
  eye                   TEXT,            -- 受眼（OD / OS）
  donor_eye             TEXT,            -- 供眼（自体健眼 / 亲属供眼 / 供体角膜缘组织）
  amniotic_membrane     TEXT,            -- 羊膜覆盖方式（单层嵌体 / 多层嵌入 / 覆盖式）
  epithelial_days       INTEGER,         -- 上皮长平天数（记录值）
  note                  TEXT,
  is_private            INTEGER DEFAULT 0,
  ver                   INTEGER DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 确诊事实表（key-value，原文照录；不含分期/线序/危险度） */
CREATE TABLE profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  fact_key      TEXT NOT NULL,   -- 起病诱因 / 裂隙灯检查 / 共聚焦显微镜 / 印迹细胞学 / 就诊医院 / 医生行动计划原话 …
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

/* ---------- 导入（3） ---------- */

CREATE TABLE import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,   -- lab_results / reports / lscd_events …
  payload       TEXT NOT NULL,   -- JSON
  in_use        INTEGER DEFAULT 0,  -- 核对采用才置 1；未采用候选不进事实层
  is_private    INTEGER DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

/* 读序索引（ORDER BY rowid 契约的补充索引，不改变语义） */
CREATE INDEX idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX idx_lscd_profile ON lscd_events(profile_key, start_date);
CREATE INDEX idx_treat_profile ON treatment_events(profile_key, event_date);
CREATE INDEX idx_transplant_profile ON transplant_events(profile_key, milestone_date);
