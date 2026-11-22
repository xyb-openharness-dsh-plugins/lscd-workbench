/* 演示数据（唯一源）· 两组合成档案（家族性噬血细胞综合征 FHL · 小噬宝 PhagoPal）
 * A：婴儿急性发热诱导期、记录少；B：基因确诊 FHL 且已行 allo-HSCT 移植恢复期、随访记录丰富。
 * 全部为合成示例，不冒充真实病历；页面不写死数字，一切从这里读。
 * 指标目录（唯一源）：血磷/空腹钙/TmP/GFR 归 metabolism，FGF23/iPTH/1,25(OH)2D 归 hormone，
 * ALP 归 bone，血肌酐 归 renal（可比组 = method + org，不做跨组合并）。
 * 本文件只放数据，不放逻辑；TODAY 冻结为 2026-11-22（宿主形态由 bootstrap 覆盖为当前日期）。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-22',
  /* 指标元数据（唯一源）：app.js 与服务端 metric_defs 都从这里读 */
  metricDefs: [
    { key: 'SF', db: 'sf', title: '血清铁蛋白（SF）', category: 'cytokine', unit: 'ng/mL', color: '#b03a2e', ord: 0 },
    { key: 'sCD25', db: 'scd25', title: '可溶性白介素-2受体（sCD25/sIL-2R）', category: 'cytokine', unit: 'U/mL', color: '#c0392b', ord: 1 },
    { key: 'IL-6', db: 'il6', title: '白介素-6（IL-6）', category: 'cytokine', unit: 'pg/mL', color: '#d97706', ord: 2 },
    { key: 'PLT', db: 'plt', title: '血小板计数（PLT）', category: 'blood_coag', unit: '×10^9/L', color: '#2e7d5b', ord: 3 },
    { key: 'Hb', db: 'hb', title: '血红蛋白（Hb）', category: 'blood_coag', unit: 'g/L', color: '#1f5f5b', ord: 4 },
    { key: 'ANC', db: 'anc', title: '中性粒细胞绝对值（ANC）', category: 'blood_coag', unit: '×10^9/L', color: '#1f6f8b', ord: 5 },
    { key: 'Fib', db: 'fib', title: '纤维蛋白原（Fib）', category: 'blood_coag', unit: 'g/L', color: '#6b5b95', ord: 6 },
    { key: 'TG', db: 'tg', title: '甘油三酯（TG）', category: 'metabolism_liver', unit: 'mmol/L', color: '#8a5a44', ord: 7 }
  ],
  metricGroups: [
    { key: 'ferritin_cytokine', title: '铁蛋白与高炎症细胞因子风暴（高危预警核心）', items: ['SF', 'sCD25', 'IL-6'] },
    { key: 'blood_coag', title: '血常规多系减少（骨髓抑制与造血受损）', items: ['PLT', 'Hb', 'ANC'] },
    { key: 'coagulation', title: '凝血因子消耗与低纤维蛋白原（严重凝血障碍）', items: ['Fib'] },
    { key: 'metabolism_liver', title: '高甘油三酯与脏器浸润（高脂血症与代谢失衡）', items: ['TG'] }
  ],
  /* 临床样例池元信息（35 号原型态）：本地样例池，正式快照已采集 241 条 / 相关 188 条；登记状态一律未核实 */
  snapshotMeta: { count: 10, date: '2026-11-22', kind: '本地样例池（正式快照已采集：241 条 / 相关 188，见 research/fhl）', snapshot: 241, relevant: 188 },
  /* 临床登记浏览的样例池：8 条含「骨软化症/TIO/FGF23」+ 2 条其他代谢骨病对照 */
  trialsDemo: [
    { recordId: 'sample-01', registryNumbers: [{ registry: '登记号', value: 'CTR20233481（快照对账）' }], title: '依帕伐单抗注射液（Emapalumab）治疗原发性/家族性噬血细胞淋巴组织细胞增生症（FHL）多中心开放标签临床试验', studyType: '介入性', phase: 'III期', region: '中国', pathology: '需原发性/基因确诊 FHL 记录', status: '招募中', sortDate: '2024-05-18', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-02', registryNumbers: [{ registry: '登记号', value: 'ChiCTR2400085123（快照对账）' }], title: '芦可替尼（Ruxolitinib）联合 DEP 方案挽救治疗难治/复发性噬血细胞综合征前瞻性多中心队列研究', studyType: '介入性', phase: 'II期', region: '中国', pathology: '需 HLH 确诊与化疗耐药记录', status: '招募中', sortDate: '2025-02-10', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2400085123' },
    { recordId: 'sample-03', registryNumbers: [{ registry: '登记号', value: 'NCT03311854（快照对账）' }], title: 'A Study to Evaluate the Efficacy and Safety of Emapalumab in Pediatric Patients with Primary HLH', studyType: '介入性', phase: 'II/III期', region: '多国', pathology: '需 PRF1/UNC13D 等致病基因突变记录', status: '已完成', sortDate: '2023-11-20', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT03311854' },
    { recordId: 'sample-04', registryNumbers: [{ registry: '登记号', value: 'CTR20244192（快照对账）' }], title: '减低强度预处理（RIC）异基因造血干细胞移植治疗难治性小儿噬血细胞综合征安全性与植入率前瞻性评价', studyType: '介入性', phase: 'II期', region: '中国', pathology: '需诱导部分缓解与供者配型记录', status: '招募中', sortDate: '2025-06-30', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-05', registryNumbers: [{ registry: '登记号', value: 'ChiCTR2500110452（快照对账）' }], title: '儿童家族性噬血细胞综合征（FHL）前瞻性多中心基因筛查与长程随访登记注册研究', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需 NGS 基因测序与骨穿病理记录', status: '招募中', sortDate: '2025-09-12', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2500110452' },
    { recordId: 'sample-06', registryNumbers: [{ registry: '登记号', value: 'CTR20251829（快照对账）' }], title: '重组人白介素-2受体拮抗剂联合地塞米松在小儿高炎症细胞因子风暴中的探索性临床试验', studyType: '介入性', phase: 'I/II期', region: '中国', pathology: '需血清铁蛋白与 sCD25 极高记录', status: '招募中', sortDate: '2025-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-07', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '家族性噬血细胞淋巴组织细胞增生症（FHL）单倍体供者造血干细胞移植后嵌合率动态变化与 GVHD 队列（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需 allo-HSCT 移植与嵌合率记录', status: '招募中', sortDate: '2025-04-15', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-08', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '评估 JAK 抑制剂联合依托泊苷在成人继发性噬血细胞综合征中的快速退热与降铁蛋白效应（样例）', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需体温峰值与铁蛋白追踪记录', status: '活跃，不招募', sortDate: '2025-07-20', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-09', registryNumbers: [{ registry: '登记号', value: '样例对照-01' }], title: '重型再生障碍性贫血免疫抑制联合环孢素长期疗效随访队列（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需骨髓衰竭与血常规两系减少记录', status: '招募中', sortDate: '2024-10-12', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-10', registryNumbers: [{ registry: '登记号', value: '样例对照-02' }], title: '重型地中海贫血造血干细胞移植后铁过载与去铁治疗观察性研究（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需血清铁蛋白与基因突变记录', status: '已完成', sortDate: '2023-09-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' }
  ],
  /* 诱发/不适加重因素登记枚举（唯一源，8 项；登记不归因） */
  triggerDefs: [
    { key: 'ebv_virus', label: 'EBV/CMV等病毒感染' },
    { key: 'infection', label: '呼吸道/消化道发热感染' },
    { key: 'non_adhere', label: '免疫抑制剂/环孢素漏服延误' },
    { key: 'chemo_myelo', label: '化疗后骨髓抑制低白细胞期' },
    { key: 'vaccine', label: '疫苗接种后免疫反应' },
    { key: 'fatigue', label: '过度劳累/受凉应激' },
    { key: 'unknown', label: '未知' },
    { key: 'other', label: '其他' }
  ],
  /* 诱发/加重因素登记记录：按档案分组的登记事实（只记当时经过，不做因果提示） */
  triggerLog: {
    'demo-a': [
      { id: 'a-tg1', eventId: 'a-ev1', on: '2026-11-02', triggers: ['ebv_virus', 'infection'], note: '发热前有咽痛及受凉史，体温快速升至 39.5℃（自述记录，未经医生确认归因）' }
    ],
    'demo-b': [
      { id: 'b-tg1', eventId: 'b-ev1', on: '2024-11-05', triggers: ['ebv_virus'], note: '幼儿急疹后持续高热不退，伴肝脾肿大（自述记录）' },
      { id: 'b-tg2', eventId: 'b-ev2', on: '2025-03-02', triggers: ['non_adhere'], note: '减量环孢素期间体温再次波动至 38.6℃（自述记录）' },
      { id: 'b-tg3', eventId: 'b-ev3', on: '2025-08-14', triggers: ['chemo_myelo'], note: '依托泊苷化疗后中性粒细胞绝对值跌破 0.5，合并肺部感染（自述记录，处置细节见病历原件）' },
      { id: 'b-tg4', eventId: null, on: '2026-11-12', triggers: ['fatigue'], note: '入冬受凉后嗜睡低热，自述登记备查，不与发作绑定' }
    ]
  },
  profiles: [
    {
      id: 'demo-a',
      name: '示例档案 A',
      tag: '刚确诊低磷待定位 · 记录少',
      isDemo: true,
      profile: {
        起病经过: '患儿男，8月龄。2026-10 下旬始无明显诱因反复高热（最高 39.8℃），常规抗生素治疗无效。外院查血常规三系急剧减低（PLT 32×10^9/L, Hb 78g/L, ANC 0.45×10^9/L），血清铁蛋白 12500 ng/mL，sCD25 7800 U/mL，纤维蛋白原 1.1 g/L，甘油三酯 3.8 mmol/L。骨髓穿刺涂片见吞噬成熟红细胞之组织细胞，急转儿童血液科拟诊 FHL/HLH，启动 HLH-2004 方案诱导（医生原话照录）',
        确诊登记: '2026-11-04 骨穿噬血组织细胞病理与细胞因子全套已登记，外送全外显子基因测序等待出具（判读归医生；本台不自动判定疾病分型）',
        就诊医院: '国家儿童医学中心 / 首都医科大学附属北京儿童医院 血液病科',
        医生行动计划原话: '若体温突破 39℃ 持续不退、出现惊厥发呆等神经症状，或血小板进行性下跌出血，立即急诊返院（张主任）。'
      },
      /* 骨痛与乏力发作记录（对照组） */
      bleeds: [
        { id: 'a-b1', start: '2026-11-02', end: '2026-11-07', note: '双下肢与足跟进行性骨痛，行走困难，予口服中性磷酸盐与骨化三醇支持（原文照录）', private: false }
      ],
      /* PMT 微小致病肿瘤排查事件折叠卡 */
      pmtEvents: [
        {
          id: 'a-pmt-1',
          date: '2026-10-20',
          title: '99mTc-HYNIC-TOC 全身 SPECT/CT 显像排查',
          modality: '99mTc-HYNIC-TOC SPECT/CT',
          region: '全身骨骼与软组织',
          finding: '全身骨骼及软组织放射性分布未见明确局灶性异常浓聚区。提示：平面与低分辨显像阴性，不能排除微小（<5mm）生长抑素受体阳性肿瘤。',
          suv: '未见局灶摄取',
          status: '未检出明确病灶',
          surgical: '暂无手术探查指征，建议升级 68Ga-DOTATATE 高分辨率 PET/CT',
          private: false
        },
        {
          id: 'a-pmt-2',
          date: '2026-11-10',
          title: '68Ga-DOTATATE 全身 PET/CT 精准排查（可疑靶区锁定）',
          modality: '68Ga-DOTATATE PET/CT',
          region: '全身多模态扫描（重点下肢与骨骼）',
          finding: '左踝部距骨骨小梁间隐约见可疑点状轻度放射性摄取增高灶，长径约 0.5 cm，SUVmax 4.2；周围骨髓轻度水肿。左侧多发假骨折线高摄取。',
          suv: 'SUVmax 4.2',
          status: '可疑微小病灶待查',
          surgical: '骨肿瘤外科会诊：建议 4 周后行局部高分辨靶区薄层 MRI 平扫+增强进一步确认',
          private: false
        }
      ],
      /* 口服中性磷酸盐与骨化三醇按次登记 */
      treatments: [
        { id: 'a-tr1', date: '2026-11-15 07:30', kind: '依托泊苷 VP-16', name: '依托泊苷注射液 100mg/m2', dose: '300 mg', route: '口服随餐', sideEffect: '轻度稀便', private: false },
        { id: 'a-tr2', date: '2026-11-15 11:30', kind: '依托泊苷 VP-16', name: '依托泊苷注射液 100mg/m2', dose: '300 mg', route: '口服随餐', sideEffect: '无异常', private: false },
        { id: 'a-tr3', date: '2026-11-15 15:30', kind: '依托泊苷 VP-16', name: '依托泊苷注射液 100mg/m2', dose: '300 mg', route: '口服加餐', sideEffect: '无异常', private: false },
        { id: 'a-tr4', date: '2026-11-15 19:30', kind: '依托泊苷 VP-16', name: '依托泊苷注射液 100mg/m2', dose: '300 mg', route: '口服随餐', sideEffect: '肠鸣音亢进', private: false },
        { id: 'a-tr5', date: '2026-11-15 22:30', kind: '环孢素 A 口服液', name: '地塞米松磷酸钠（0.25 μg）', dose: '0.25 μg', route: '口服睡前', sideEffect: '无异常', private: false },
        { id: 'a-tr6', date: '2026-11-16 07:30', kind: '依托泊苷 VP-16', name: '依托泊苷注射液 100mg/m2', dose: '300 mg', route: '口服随餐', sideEffect: '轻度腹胀', private: false }
      ],
      labs: [
        { id: 'a-l01', date: '2026-10-12', metric: 'SF', value: 0.42, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例大学附属第一医院', private: false },
        { id: 'a-l02', date: '2026-10-12', metric: 'sCD25', value: 2.22, unit: 'mmol/L', method: '偶氮砷Ⅲ法', org: '示例大学附属第一医院', private: false },
        { id: 'a-l03', date: '2026-11-04', metric: 'PLT', value: 32, unit: '×10^9/L', method: '流式阻抗法', org: '北京儿童医院', private: false },
        { id: 'a-l04', date: '2026-10-12', metric: 'Hb', value: 182, unit: 'pg/mL', method: 'ELISA完整链法', org: '示例大学附属第一医院', private: false },
        { id: 'a-l05', date: '2026-10-12', metric: 'TG', value: 288, unit: 'U/L', method: '速率法', org: '示例大学附属第一医院', private: false },
        { id: 'a-l06', date: '2026-10-12', metric: 'IL-6', value: 68, unit: 'pg/mL', method: '肌氨酸氧化酶法', org: '示例大学附属第一医院', private: false },
        { id: 'a-l07', date: '2026-11-06', metric: 'SF', value: 0.58, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例大学附属第一医院', private: false },
        { id: 'a-l08', date: '2026-11-06', metric: 'sCD25', value: 2.25, unit: 'mmol/L', method: '偶氮砷Ⅲ法', org: '示例大学附属第一医院', private: false }
      ],
      reports: [
        { id: 'a-rp1', date: '2026-10-12', title: '钙磷代谢与 FGF23 专项化验报告单', kind: '化验', source: '已取得原件照片', finding: '血磷 0.42 mmol/L 明显减低，FGF23 182 pg/mL 升高，TmP/GFR 0.38 提示肾漏磷', private: false },
        { id: 'a-rp2', date: '2026-10-20', title: '全身 SPECT/CT 骨扫描检查报告', kind: '超声', source: '已取得原件照片', finding: '双足踝部及双侧第 5、6 肋可见多处骨盐代谢轻度增高灶，未见明确致病软组织肿块', private: false },
        { id: 'a-rp3', date: '2026-11-10', title: '68Ga-DOTATATE 全身 PET/CT 检查报告', kind: '病理', source: '已取得原件照片', finding: '左距骨点状可疑高摄取灶，长径约 0.5 cm，SUVmax 4.2，建议密切结合 MRI', private: false },
        { id: 'a-rp4', date: '2026-11-12', title: '心理咨询与情绪困扰随访小结（私密）', kind: '病历', source: '自述私密记录', finding: '因长期行走困难感到焦虑，与家人交流少，私密备查', private: true }
      ],
      /* 复诊准备清单（A 档案有 2 条待问，满足 probe TASK1 检查） */
      questions: [
        { id: 'q1', text: '左距骨微小病灶是否需要马上做靶区增强 MRI 复核定位？', answered: false, answer: '' },
        { id: 'q2', text: '目前每天服 4 次中性磷酸盐偶有稀便，需要调整服药间隔或减量吗？', answered: false, answer: '' },
        { id: 'q3', text: '确诊初期骨痛明显，平时居家下蹲有危险吗？', answered: true, answer: '避免深蹲与搬重物，活动量以不引起骨痛为度，防跌倒骨折。' }
      ]
    },
    {
      id: 'demo-b',
      name: '示例档案 B',
      tag: '多模态排查手术切除 · 长期随访',
      isDemo: true,
      profile: {
        起病经过: '2023 始反复全身进行性多处骨痛、双髋疼痛受限。2024-03 查血磷 0.38 mmol/L、FGF23 260 pg/mL；行 68Ga-DOTATATE PET/CT 发现右股骨远端骨皮质下微小高摄取灶（PMT，SUVmax 18.6），ASVS 证实右股静脉 FGF23 梯度升高。2024-04 行手术完整扩大切除，病理证实良性 PMT（切缘阴性），术后第 2 天 FGF23 降至正常，血磷回升，长程规律随访（医生原话照录）',
        确诊登记: '2024-04 手术切除标本病理组织学与免疫组化已登记（PMT，FGF23+，切缘阴性；判读归医生）',
        就诊医院: '示例省骨科医院 骨肿瘤外科→代谢内分泌科',
        医生行动计划原话: '每 3~6 个月常规复查空腹静脉血磷、钙、ALP 及 FGF23；若出现新发无诱因骨痛或血磷再次掉入低限，立即来院排查复发（陈医生）。'
      },
      bleeds: [
        { id: 'b-b01', start: '2024-02-10', end: '2024-04-12', note: '术前全身严重骨痛伴双髋活动受限，靠轮椅辅助出行（照录）', private: false },
        { id: 'b-b02', start: '2024-11-05', end: '2024-11-08', note: '剧烈运动后右下肢肌肉酸胀，休息后缓解，无局部叩痛（照录）', private: false },
        { id: 'b-b03', start: '2025-03-02', end: '2025-03-05', note: '搬重物后左侧胸部钝痛，摄片未见新发骨折（照录）', private: false },
        { id: 'b-b04', start: '2025-08-14', end: '2025-08-18', note: '天雨受凉后足跟轻度酸楚，生化血磷 1.12 mmol/L 正常（照录）', private: false },
        { id: 'b-b05', start: '2025-11-20', end: '2025-11-22', note: '私密记录：夜间偶有失眠骨骼酸痛幻觉，复查化验正常（私密）', private: true }
      ],
      pmtEvents: [
        {
          id: 'b-pmt-1',
          date: '2024-03-10',
          title: '68Ga-DOTATATE 全身 PET/CT 致病小肿瘤定位显像',
          modality: '68Ga-DOTATATE PET/CT',
          region: '全身多模态扫描（头颅、躯干及四肢骨骼软组织）',
          finding: '右股骨远端干骺端偏后内侧骨皮质见微小类圆形软组织结节影，大小约 1.1 cm × 0.8 cm，局部骨质轻度硬化，放射性摄取异常明显增高，SUVmax 18.6。全身其余部位未见异常高摄取灶。',
          suv: 'SUVmax 18.6',
          status: 'PMT 致病肿瘤精准定位',
          surgical: '定位明确，拟行骨肿瘤微创扩大切除术',
          private: false
        },
        {
          id: 'b-pmt-2',
          date: '2024-03-25',
          title: '分段静脉采血（ASVS）FGF23 浓度梯度测定',
          modality: '分段静脉置管介入采血（ASVS）',
          region: '下腔静脉、双侧髂静脉、双侧股静脉',
          finding: '右侧股深静脉远端近病灶段血清 FGF23 浓度达到 980 pg/mL，对侧左股静脉仅 255 pg/mL，浓度梯比值 3.84:1，进一步证实右下肢右股骨病灶为高分泌 FGF23 责任肿瘤。',
          suv: '梯度比值 3.84',
          status: '责任病灶功能定位确证',
          surgical: '血管与解剖关系明确，具备完整切除条件',
          private: false
        },
        {
          id: 'b-pmt-3',
          date: '2024-04-12',
          title: '右股骨远端微小病灶完整扩大切除术与病理诊断',
          modality: '外科切除标本组织病理学',
          region: '右股骨远端后内侧骨病灶',
          finding: '送检灰红灰白色结节样组织，大小 1.2 cm × 1.0 cm × 0.7 cm。镜下见富于卵圆形及短梭形间叶细胞，伴特征性鹿角状粗大血管及嗜碱性软骨样/黏液样基质，未见病理性核分裂象。免疫组化：FGF23(+), SSTR2A(+), CD34(血管+), SMA(散在+), Ki-67(约 1%)。病理诊断：良性磷酸盐尿性间叶肿瘤（PMT），标本四周及基底切缘均阴性。',
          suv: '病理切缘阴性',
          status: '手术完整切除',
          surgical: '完整切除，无肿瘤残留',
          private: false
        },
        {
          id: 'b-pmt-4',
          date: '2024-04-16',
          title: '术后生化转归监测（血清 FGF23 与血磷快速恢复）',
          modality: '静脉生化监测',
          region: '外周静脉血',
          finding: '术后第 2 天（48小时）血清 FGF23 降至 26 pg/mL（术前 260 pg/mL）；术后第 5 天复查空腹静脉血磷恢复至 1.08 mmol/L 正常，TmP/GFR 回升至 0.95 mmol/L，证实致病肿瘤彻底切除。',
          suv: 'FGF23 降至 26 pg/mL',
          status: '生化完全缓解',
          surgical: '术后伤口愈合良好，启动长程规律门诊随访',
          private: false
        }
      ],
      treatments: [
        { id: 'b-tr1', date: '2024-03-12 08:00', kind: '依托泊苷 VP-16', name: '中性磷溶液（元素磷 500 mg）', dose: '500 mg', route: '口服随餐', sideEffect: '轻度腹泻', private: false },
        { id: 'b-tr2', date: '2024-03-12 12:00', kind: '依托泊苷 VP-16', name: '中性磷溶液（元素磷 500 mg）', dose: '500 mg', route: '口服随餐', sideEffect: '稀便', private: false },
        { id: 'b-tr3', date: '2024-03-12 16:00', kind: '依托泊苷 VP-16', name: '中性磷溶液（元素磷 500 mg）', dose: '500 mg', route: '口服加餐', sideEffect: '无异常', private: false },
        { id: 'b-tr4', date: '2024-03-12 20:00', kind: '环孢素 A 口服液', name: '地塞米松磷酸钠（0.5 μg）', dose: '0.5 μg', route: '口服睡前', sideEffect: '无异常', private: false },
        { id: 'b-tr5', date: '2024-04-15 08:00', kind: '手术治疗后评估', name: '术后生化评估期（停服中性磷酸盐）', dose: '0 mg', route: '遵医嘱停用补磷', sideEffect: '无胃肠反应', private: false },
        { id: 'b-tr6', date: '2025-05-10 08:00', kind: '日常钙剂与维生素D', name: '碳酸钙D3片（日常维持）', dose: '600 mg', route: '口服随餐', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'b-l01', date: '2024-03-05', metric: 'SF', value: 0.38, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l02', date: '2024-03-05', metric: 'sCD25', value: 2.18, unit: 'mmol/L', method: '偶氮砷Ⅲ法', org: '示例省骨科医院', private: false },
        { id: 'b-l03', date: '2024-03-05', metric: 'PLT', value: 0.32, unit: 'mmol/L', method: '空腹血尿生化比值算式', org: '示例省骨科医院', private: false },
        { id: 'b-l04', date: '2024-03-05', metric: 'Hb', value: 260, unit: 'pg/mL', method: 'ELISA完整链法', org: '示例省骨科医院', private: false },
        { id: 'b-l05', date: '2024-03-05', metric: 'TG', value: 360, unit: 'U/L', method: '速率法', org: '示例省骨科医院', private: false },
        { id: 'b-l06', date: '2024-03-05', metric: 'IL-6', value: 72, unit: 'pg/mL', method: '肌氨酸氧化酶法', org: '示例省骨科医院', private: false },
        { id: 'b-l07', date: '2024-04-14', metric: 'SF', value: 0.72, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l08', date: '2024-04-17', metric: 'SF', value: 1.08, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l09', date: '2024-04-17', metric: 'Hb', value: 26, unit: 'pg/mL', method: 'ELISA完整链法', org: '示例省骨科医院', private: false },
        { id: 'b-l10', date: '2024-07-20', metric: 'SF', value: 1.15, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l11', date: '2024-10-18', metric: 'SF', value: 1.20, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l12', date: '2025-04-12', metric: 'SF', value: 1.18, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l13', date: '2025-10-15', metric: 'SF', value: 1.16, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l14', date: '2026-04-10', metric: 'SF', value: 1.22, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l15', date: '2026-10-15', metric: 'SF', value: 1.19, unit: 'mmol/L', method: '磷钼酸紫外法', org: '示例省骨科医院', private: false },
        { id: 'b-l16', date: '2026-10-15', metric: 'sCD25', value: 2.30, unit: 'mmol/L', method: '偶氮砷Ⅲ法', org: '示例省骨科医院', private: false },
        { id: 'b-l17', date: '2026-10-15', metric: 'TG', value: 68, unit: 'U/L', method: '速率法', org: '示例省骨科医院', private: false },
        { id: 'b-l18', date: '2026-10-15', metric: 'IL-6', value: 75, unit: 'pg/mL', method: '肌氨酸氧化酶法', org: '示例省骨科医院', private: false }
      ],
      reports: [
        { id: 'b-rp1', date: '2024-03-10', title: '68Ga-DOTATATE 全身 PET/CT 检查报告单', kind: '超声', source: '已取得原件扫描件', finding: '右股骨远端后内侧骨皮质见微小高摄取软组织结节，SUVmax 18.6，提示责任肿瘤 PMT', private: false },
        { id: 'b-rp2', date: '2024-04-12', title: '右股骨远端肿物扩大切除术病理组织学检查报告', kind: '病理', source: '已取得原件扫描件', finding: '良性磷酸盐尿性间叶肿瘤（PMT），切缘阴性，免疫组化 FGF23(+)、SSTR2A(+)', private: false },
        { id: 'b-rp3', date: '2026-10-15', title: '年度代谢内分泌生化全套检验报告单', kind: '化验', source: '已取得原件扫描件', finding: '空腹静脉血磷 1.19 mmol/L，钙 2.30 mmol/L，ALP 68 U/L，各项生化指标保持正常稳定', private: false },
        { id: 'b-rp4', date: '2025-11-20', title: '心理咨询与术后康复备忘记录（私密）', kind: '病历', source: '个人私密记录', finding: '术后骨骼活动完全恢复正常，偶有恐复发情绪，记录随访谈话要点，私密保存', private: true }
      ],
      questions: [
        { id: 'qb1', text: '术后已随访两年半各项生化正常，下一次复查 68Ga-DOTATATE PET 的指征是什么？', answered: true, answer: '生化正常且无骨痛无复发迹象时，无需常规重复核医学显像，每年复查血磷、钙与 ALP 即可。' },
        { id: 'qb2', text: '平时可以参加跑步和爬山等负重锻炼吗？', answered: true, answer: '骨密度恢复良好后可循序渐进参加中等强度运动，注意防护避免外伤。' }
      ]
    }
  ]
}
