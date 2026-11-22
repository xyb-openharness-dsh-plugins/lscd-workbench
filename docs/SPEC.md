# 项目规格 · 小膜宝 LimbalPal（角膜缘干细胞缺乏症 LSCD 工作台）v0.1

状态：无人值守草案（0 访谈 · 0 临床审核）；确认人/日期：待晨审追认。

## 服务主体与价值

已确诊角膜缘干细胞缺乏症（LSCD，覆盖 8 大病因枚举：化学烧伤 `chem_burn`、热烧伤 `thermal_burn`、SJS综合征 `sjs_ten`、类天疱疮 `ocular_pemphigoid`、先天性无虹膜 `aniridia`、接触镜损伤 `contact_lens`、医源性多次手术 `iatrogenic_surgery`、其他 `other`）的患者本人与家庭照护者代记（儿童期 AAK 由父母代记）：将散落的裂隙灯结膜化分级（CJ_STAGE）与新生血管钟点数（NV_SECTOR）、角膜荧光素染色积分（FLS）与上皮持续缺损面积（PED_SIZE）、双眼眼压（IOP）与最佳矫正视力（BCVA）、泪膜破裂时间（BUT）与共聚焦活体显微镜上皮表型/细胞密度（IVCM_STEM）、印迹细胞学（IC）杯状细胞病理报告、简单角膜缘上皮移植术（SLET）/ 培养移植（CLET）/ 异体干细胞移植（KLAL/AMT）围术期流水、长期局部糖皮质激素滴眼与高眼压防范、自体血清与眼表微环境日常护理清单整理为结构化、可追溯、防混淆的医学数字工作台。在门诊复查时 30 秒向医生说清左右眼钟点变化、用药递减与最近眼压。全程坚决不出现任何“致盲率预测/建议做哪种手术/替医生调药”等算法诊断或干预结论。

## 参考基准（WORKBENCH-DEV-CHECKLIST §1）

- **主视觉母题**：「治愈暖纸 Healing Paper」（主基调：温润纸色系搭配守护暖意），并支持「澄净冷青 Clinical Sage」、晨曦大字与病房低照度暗纸（Paper Twilight）。特别为畏光（Photophobia）眼病患者优化高对比滤光与柔和无频闪阅读模式。
- **结构与交互基准**：
  - 首页 Hero 与疾病概要（Disease Primer）顶栏双入口。
  - 4 组 8 项 194px 定高 3D 翻转卡（最近值、参考区间、变动方向、最近 3 次趋势迷你图、检测机构与双眼 OD/OS 分轨）。
  - 眼表结膜化 12 钟点玫瑰病灶图：直观展示角膜新生血管翳（NV_SECTOR）侵入的时钟方位与象限。
  - 一图秀（OneChart）：对齐高保真渲染规范（单调三次平滑样条 `smoothPath`、梯度节点、立体白色描边、悬浮 `.chart-tip` 提示、4 条网格刻度线），单点不连线，跨眼别（OD/OS）、跨方法、跨医院自动断开。
  - 32 号折叠卡：`surgery_events` 围术期全周期卡、IVCM/IC 显微病理卡、激素滴眼与 IOP 高眼压防线折叠卡。
  - 视口锁高与右侧原生 AI 面板 35% 布局（遵循 9 条契约）。
  - 原型保留 `SHOW_STYLE_PICKER = true` 供动态风格切换演示。

## 页面与数据

- **一级 9 页 / 二级 21 叶子**（路由清单见 `docs/07-INTERACTIVE-DESIGN.md` 与交互原型）：
  1. 速览 `dash`（`summary` / `stage`）
  2. 化验与特征指标 `labs`（`cards` / `onechart` / `table`）
  3. 眼表结膜化与形态 `ocular` (`conjunctival` / `photophobia` / `quadrants`)
  4. 活体病理与显微镜 `pathology` (`ivcm` / `cytology`)
  5. 围术期与干细胞移植 `transplant` (`slet_clet` / `amt` / `rejection`)
  6. 眼表用药与眼压安全 `meds` (`steroids` / `iop_monitor` / `serum`)
  7. 就诊准备 `visits` (`questions` / `checklist` / `hospitals`)
  8. 报告归档 `reports` (`list` / `mineru` / `docs`)
  9. 临床研究 `clinical` (`match` / `search` / `saved`)
- **数据模型**：
  `subjects`（含 `is_demo` 标记与 8 项病因枚举）+ `lab_results`（四组 8 项专属建模，含 `eye` 字段 OD/OS）+ `lscd_events`（急性刺激/上皮剥脱/血管翳进展等事件）+ `surgery_events`（干细胞移植 LSCT / CLET / SLET / AMT）+ `iop_events`（双眼眼压流水与高眼压告警）+ `med_logs`（局部激素、免疫抑制、自体血清）+ `visit_questions` + `hospitals` + `reports` + `documents` + `mind_notes` + `profile_facts` + 导入三表（`import_batches` / `import_candidates` / `import_conflicts`）+ `saved_trials` + `app_setting`；19 张业务表规范冻结，判读列 0；派生值全在读时动态计算。
- **演示数据两套**（`prototypes/v0.2/demo-data.js` 唯一源）：
  - **A 套（单眼化学烧伤急性后期 + SLET 移植评估期）**：男性 32 岁，工业强碱飞溅伤及右眼（病因：`chem_burn`）6 个月，伤后经历急诊冲洗与羊膜覆盖，目前处于平稳期。右眼（OD）全周结膜化 CJ_STAGE 4 级（NV_SECTOR 12 个钟点全受累），角膜荧光素染色积分 FLS 11 分，持续上皮缺损面积 PED_SIZE 4.5 mm²，BCVA 1.30 LogMAR（小数视力 0.05），泪膜破裂时间 BUT 3 秒，IVCM_STEM 基底细胞密度 2100 cells/mm²；左眼（OS）完全健康正常（视力 0.0 LogMAR，结膜化 0 级，干细胞储备充沛 5200 cells/mm²）。角膜病专家评估拟行自体健眼微量取材简单角膜缘上皮移植术（SLET 联合羊膜移植），患者正进行术前微环境准备与左眼供区安全性答疑。
  - **B 套（先天性无虹膜双眼 LSCD + 异体干细胞移植维持期）**：女性 12 岁，基因确诊 *PAX6* 突变所致先天性无虹膜相关角膜病变（病因：`aniridia`），自幼畏光、双眼视力渐进性下降。1 年前因双眼 III 期全周 LSCD 行亲属活体角膜缘干细胞联合羊膜移植术（`surgery_events` 记录 SLET/AMT），术后维持低浓度氟米龙滴眼液（每日 2 次）与环孢素滴眼液。目前随访重点：定期复查 IVCM_STEM 基底细胞密度（维持在 3200 cells/mm²）、印迹细胞学杯状细胞阴性，且每次就诊必测双眼眼压（IOP 右眼 17 mmHg / 左眼 18 mmHg），未发生激素性高眼压危象。

## 关键口径

- **核心化验与检查四组 8 项**：
  - `corneal_epithelium`（眼表上皮与荧光染色）：FLS（角膜荧光素染色积分，分，0~12）、PED_SIZE（上皮持续缺损面积，mm²）。
  - `conjunctival_neovascular`（结膜化与血管侵入）：CJ_STAGE（裂隙灯结膜化分级，级，0~4）、NV_SECTOR（角膜新生血管钟点数，点，0~12）。
  - `ocular_physiology`（眼部生理与功能）：BCVA（LogMAR 最佳矫正视力）、IOP（眼压，mmHg，10~21）。
  - `microenvironment_cellular`（眼表微环境与细胞）：BUT（泪膜破裂时间，秒，>10）、IVCM_STEM（共聚焦上皮表型评分/细胞密度，cells/mm²）。
- **可比组原则**：`eye (OD/OS) + method + org + unit`，左右眼绝对隔离，不同检测方法绝不合并不连线。
- **高眼压报警防线**：IOP > 21 mmHg 输出客观黄色观察提醒；IOP ≥ 30 mmHg 触发红色高眼压危象排查警示（附带复测与就诊提示纯事实文字，无处方推荐）。
- **私密三出口过滤**：看板摘要、档案导出、AI 面板上下文共用同一代码级过滤函数，私密记录绝不流出。
- **临床试验四段（35 号标准）**：
  1. 建档：仅已确认入库的真实字段参与匹配。
  2. 检索：按关键词/状态/阶段/地区筛选，无任何主观掺分（0 个 `%`）。真实快照收录于 `research/lscd/` 四件套（96 条总记录，85 条直接相关）。
  3. 匹配：`pct = 符合 ÷ 已对照`，待确认按 0 计算，已对照 <2 不出百分数，严格四档分层与诚实三态证据链。
  4. 呈现与收藏：完整字段卡片、外链三步兜底（新标签打开 / 复制链接 / 扫码）与无副作用本地收藏。
- **MinerU 六部件闭环（18 号标准）**：
  1. 密钥 `0600` 落盘 + 后 4 位掩码回显。
  2. 导入登记。
  3. 本机抽取 E2E + 云链真实实现。
  4. 候选 `in_use=0`。
  5. 勾选核对入库 + 重复进 `import_conflicts`。
  6. 状态回显与四步接入指引。

## 验收门禁
- 六道强制门禁全部通过（`check-data-dir`、`check-trial-chain`、`check-patient-create`、`check-trial-snapshot`、`check-trial-matching`、`check-placeholder-free`，含 `--self-test` 验红）。
- 原生 AI 对话面板九条契约全部合规（`check-agent-pane-contract.mjs`）。
- 探针通过：`probe-disease-primer.mjs`、`probe-page-view.mjs`。
- 打包安装与真实宿主加载验证（`verify-desktop-load.mjs`）。
