# 小噬宝 PhagoPal · 家族性噬血细胞淋巴组织细胞增生症（FHL）患者与照护者工作台

家族性噬血细胞淋巴组织细胞增生症（FHL）患者与照护者的本机优先工作台：铁蛋白与细胞因子风暴动态预警（SF/sCD25/IL-6）、血常规多系减少与凝血功能监测（Hb/PLT/ANC/Fib）、高热体温峰值与骨髓穿刺噬血现象记录、化疗诱导/免疫抑制与异基因造血干细胞移植（allo-HSCT）全流程复诊清单

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 疾病概要

家族性噬血细胞淋巴组织细胞增生症（Familial Hemophagocytic Lymphohistiocytosis，FHL）是一组常染色体隐性遗传的原发性免疫缺陷病。已列入国家卫生健康委等五部门《第一批罕见病目录》（国卫医发〔2018〕10 号，序号 26）；《86 个罕见病病种诊疗指南（2025 年版）》第 26 篇收录（未取得官方 PDF 原件，据国家卫健委官方通知页目录二次来源核实）。

工作台顶栏「?」与首页状态卡可打开**整页疾病概要**，四段固定：定义 → 医学资料规范和指南情况 → 目前治疗全景概要 → 发展趋势；每段带来源行（docs/SOURCES-LEDGER.md S 编号），未取得原件如实标注。概要只做解释层信息，不生成任何判断；"选哪个方案"固定出口是「这一句需要问你的医生」。

### 定义
家族性噬血细胞淋巴组织细胞增生症（Familial Hemophagocytic Lymphohistiocytosis，FHL）是一组常染色体隐性遗传的原发性免疫缺陷病。因穿孔素或细胞毒颗粒外排转运相关蛋白基因突变，导致自然杀伤（NK）细胞及细胞毒性 T 淋巴细胞（CTL）杀伤活性丧失，无法有效清除抗原，进而引发单核巨噬细胞和淋巴细胞失控性过度活化与增殖，释放大量促炎细胞因子，造成危及生命的严重细胞因子风暴、全血细胞减少、凝血障碍及多脏器损害。

### 医学资料规范和指南情况
中国规范以官方发布为准：《第一批罕见病目录》（2018）序号 26 收录「家族性噬血细胞淋巴组织细胞增生症」及《86 个罕见病病种诊疗指南（2025 年版）》第 26 篇；国内临床指南为中华医学会血液学分会《噬血细胞综合征诊治中国专家共识（2022 年版）》；国际权威指南为国际组织细胞协会 HLH-2004 国际诊断与治疗指南。

### 目前治疗全景概要
按临床场景与机制排列：初始诱导治疗（HLH-2004 方案依托泊苷 VP-16 + 地塞米松控制高炎症瀑布）；维持治疗与挽救治疗（环孢素 A / DEP 挽救方案 / 芦可替尼 / 依帕伐单抗 Emapalumab）；根治手段异基因造血干细胞移植（allo-HSCT 供者配型与嵌合率随访）；不代表任何一项适合你，具体治疗需要问你的医生。

### 发展趋势
抗 IFN-γ 全人源单抗（依帕伐单抗）为原发性/难治性 FHL 提供高靶向抗炎选择；JAK 抑制剂（芦可替尼）在细胞因子风暴快速控制中的应用逐渐扩展；减低强度预处理（RIC）与单倍体移植技术提高 allo-HSCT 移植成功率并降低早期移植相关死亡率；二代测序使致病基因早期精准检出率大幅提升。真实试验快照 241 条（直接相关 188 条，2026-11-22 采集）。

## 关键功能（真实渲染截图，1280×860）

![速览：状态卡与快捷入口](docs/screenshots/v0.1-01-dashboard-A.png)
速览把「稳定随访 / 距上次排查 / 近 90 天就诊与排查次数」放在最上面——这些数字由你记录的事件算出，不是医生判断。

![AI 对话（演示态）](docs/screenshots/v0.1-02-agent-pane.png)
开发版/独立打开时 AI 面板明说未接通；装机态由 DSH 宿主提供原生对话，草稿只填不发。

![一图秀（B 档案）](docs/screenshots/v0.1-03-onechart-B.png)
铁蛋白与细胞因子风暴（SF / sCD25 / IL-6）、血常规与多系抑制（PLT / Hb / ANC）、代谢与凝血功能（Fib / TG）多组分开画；不同医院/方法不合并不连线，只标末点数值。

![骨穿活检与时间线（B 档案）](docs/screenshots/v0.1-04-timeline-B.png)
骨穿活检组织病理、基因突变与高热峰值事件分层展示；私密记录不进看板聚合。

![指标卡 3D 翻面](docs/screenshots/v0.1-05-metric-flipped.png)
卡片正面是最近值/可比差值/次数/来源，背面固定高度翻转出趋势折线；方法变化自动拆组断线。

![服药记录折叠卡（收起）](docs/screenshots/v0.1-06-fold-collapsed.png)
诱导期与维持期用药按次流水，折叠展示。

![服药记录折叠卡（展开）](docs/screenshots/v0.1-07-fold-expanded.png)
展开查看依托泊苷、地塞米松、环孢素详细给药记录与谷浓度。

![疾病概要（整页四段）](docs/screenshots/v0.1-08-disease-primer.png)
整页呈现定义、医学资料规范和指南情况、目前治疗全景概要、发展趋势四段，带来源出处与「问你的医生」固定出口。

![整页视图（化验记录）](docs/screenshots/v0.1-09-page-view.png)
化验记录整页视图支持指标多选、时间范围过滤与表格对照。

![临床试验检索与分层匹配](docs/screenshots/v0.1-10-clinical-search.png)
基于 241 条临床试验快照，支持按关键词检索与字段对照分层匹配，标注「未核实」与「不是入组资格」。

## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。
