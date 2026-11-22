/* 演示数据（唯一源）· 两组合成档案（角膜缘干细胞缺乏症 LSCD · 小膜宝 LimbalPal）
 * A：青年单眼急性化学烧伤上皮缺损期、记录少；B：双眼病变行自体 SLET 移植术后恢复期、随访记录丰富。
 * 全部为合成示例，不冒充真实病历；页面不写死数字，一切从这里读。
 * 指标目录（唯一源）：FLS/PED_SIZE 归 corneal_epithelium，CJ_STAGE/NV_SECTOR 归 conjunctival_neovascular，
 * BCVA/IOP 归 ocular_physiology，BUT/IVCM_STEM 归 microenvironment_cellular（可比组 = eye + method + org，不做跨组合并）。
 * 本文件只放数据，不放逻辑；TODAY 冻结为 2026-11-22（宿主形态由 bootstrap 覆盖为当前日期）。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-22',
  /* 指标元数据（唯一源）：app.js 与服务端 metric_defs 都从这里读 */
  metricDefs: [
    { key: 'FLS', db: 'fls', title: '角膜荧光素染色积分（FLS）', category: 'corneal_epithelium', unit: '分', color: '#b03a2e', ord: 0 },
    { key: 'PED_SIZE', db: 'ped_size', title: '持续性上皮缺损面积（PED_SIZE）', category: 'corneal_epithelium', unit: 'mm²', color: '#c0392b', ord: 1 },
    { key: 'CJ_STAGE', db: 'cj_stage', title: '裂隙灯结膜化分级（CJ_STAGE）', category: 'conjunctival_neovascular', unit: '级', color: '#d97706', ord: 2 },
    { key: 'NV_SECTOR', db: 'nv_sector', title: '角膜新生血管钟点数（NV_SECTOR）', category: 'conjunctival_neovascular', unit: '点', color: '#8a5a44', ord: 3 },
    { key: 'BCVA', db: 'bcva', title: '最佳矫正视力（BCVA LogMAR）', category: 'ocular_physiology', unit: 'LogMAR', color: '#1f6f8b', ord: 4 },
    { key: 'IOP', db: 'iop', title: '眼压监测（IOP）', category: 'ocular_physiology', unit: 'mmHg', color: '#6b5b95', ord: 5 },
    { key: 'BUT', db: 'but', title: '泪膜破裂时间（BUT）', category: 'microenvironment_cellular', unit: 's', color: '#2e7d5b', ord: 6 },
    { key: 'IVCM_STEM', db: 'ivcm_stem', title: '共聚焦上皮表型/基底细胞密度（IVCM_STEM）', category: 'microenvironment_cellular', unit: 'cells/mm²', color: '#1f5f5b', ord: 7 }
  ],
  metricGroups: [
    { key: 'corneal_epithelium', title: '眼表上皮屏障与荧光染色（缺损追踪核心）', items: ['FLS', 'PED_SIZE'] },
    { key: 'conjunctival_neovascular', title: '结膜化与角膜新生血管侵入（屏障衰竭指标）', items: ['CJ_STAGE', 'NV_SECTOR'] },
    { key: 'ocular_physiology', title: '眼部生理基准与视功能（视力与眼压监测）', items: ['BCVA', 'IOP'] },
    { key: 'microenvironment_cellular', title: '眼表微环境与细胞表型（活体共聚焦显微镜）', items: ['BUT', 'IVCM_STEM'] }
  ],
  /* 临床样例池元信息（35 号原型态）：本地样例池，正式快照已采集 94 条 / 相关 79 条；登记状态一律未核实 */
  snapshotMeta: { count: 10, date: '2026-11-22', kind: '本地样例池（正式快照已采集：94 条 / 相关 79 条，见 research/lscd）', snapshot: 94, relevant: 79 },
  /* 临床登记浏览的样例池：8 条含「LSCD/Limbal/SLET/CLET/Holoclar」+ 2 条其他眼表对照 */
  trialsDemo: [
    { recordId: 'sample-01', registryNumbers: [{ registry: '登记号', value: 'NCT02577861（快照对账）' }], title: 'A Prospective Study of Simple Limbal Epithelial Transplantation (SLET) for Limbal Stem Cell Deficiency', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需单侧 LSCD 与健眼供区记录', status: '招募中', sortDate: '2024-05-18', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT02577861' },
    { recordId: 'sample-02', registryNumbers: [{ registry: '登记号', value: 'CTR20240182（快照对账）' }], title: '体外培养自体角膜缘上皮细胞移植（Holoclar/CLET）治疗重度角膜缘干细胞缺乏症多中心临床试验', studyType: '介入性', phase: 'III期', region: '中国', pathology: '需角膜结膜化与活体共聚焦基底细胞缺乏记录', status: '招募中', sortDate: '2025-02-10', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-03', registryNumbers: [{ registry: '登记号', value: 'ChiCTR2400086201（快照对账）' }], title: '诱导多能干细胞（iPSC）来源角膜上皮细胞片移植治疗双眼重度角膜缘干细胞缺乏症前瞻性队列研究', studyType: '介入性', phase: 'I/II期', region: '中国', pathology: '需双眼全周 LSCD 确诊记录', status: '招募中', sortDate: '2025-06-30', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2400086201' },
    { recordId: 'sample-04', registryNumbers: [{ registry: '登记号', value: 'NCT03952923（快照对账）' }], title: 'Evaluation of Corneal Impression Cytology and IVCM in Monitoring Ocular Surface Reconstruction After SLET', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需干细胞移植手术史与眼表评估', status: '招募中', sortDate: '2025-09-12', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT03952923' },
    { recordId: 'sample-05', registryNumbers: [{ registry: '登记号', value: 'CTR20251120（快照对账）' }], title: '单纯角膜缘上皮移植术（SLET）联合富血小板纤维蛋白膜（PRF）治疗眼表酸碱烧伤安全性评价', studyType: '介入性', phase: 'II期', region: '中国', pathology: '需化学烧伤病史与静止期评估记录', status: '招募中', sortDate: '2025-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-06', registryNumbers: [{ registry: '登记号', value: 'NCT04423874（快照对账）' }], title: 'Long-term Outcomes of Cultivated Oral Mucosal Epithelial Transplantation (COMET) for Bilateral LSCD', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需双眼严重眼类天疱疮或 Stevens-Johnson 综合征记录', status: '已完成', sortDate: '2023-11-20', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT04423874' },
    { recordId: 'sample-07', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '同种异体角膜缘干细胞移植联合局部他克莫司滴眼抗排斥反应有效性观察性研究（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需异体 KLAL 手术与免疫抑制记录', status: '招募中', sortDate: '2025-04-15', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-08', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '自体血清滴眼液对神经营养性角膜病变伴轻度角膜缘衰退患者上皮愈合促进前瞻性评价（样例）', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需上皮缺损与荧光素染色积分记录', status: '活跃，不招募', sortDate: '2025-07-20', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-09', registryNumbers: [{ registry: '登记号', value: '样例对照-01' }], title: '中重度干眼症患者使用无防腐剂人工泪液与眼表抗炎滴眼液随机对照临床试验（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需基础泪液分泌异常记录', status: '招募中', sortDate: '2024-10-12', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-10', registryNumbers: [{ registry: '登记号', value: '样例对照-02' }], title: '深板层角膜移植术（DALK）治疗圆锥角膜长程植片透明度与内皮存活随访研究（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需角膜基质病变记录', status: '已完成', sortDate: '2023-09-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' }
  ],
  /* 诱发/不适加重因素登记枚举（唯一源，8 项；登记不归因） */
  triggerDefs: [
    { key: 'chem_burn', label: '强酸/强碱化学烧伤' },
    { key: 'thermal_burn', label: '高温液体/金属热烧伤' },
    { key: 'sjs_ten', label: 'Stevens-Johnson综合征(SJS)/TEN' },
    { key: 'ocular_pemphigoid', label: '眼部瘢痕性类天疱疮(MMP)' },
    { key: 'aniridia', label: '先天性无虹膜相关角膜病变(AAK)' },
    { key: 'contact_lens', label: '长期配戴角膜接触镜缺氧微损伤' },
    { key: 'iatrogenic_surgery', label: '多次眼表手术/冷冻/丝裂霉素C医源性损伤' },
    { key: 'other', label: '特发性或神经源性其他病因' }
  ],
  /* 诱发/加重因素登记记录：按档案分组的登记事实（只记当时经过，不做因果提示） */
  triggerLog: {
    'demo-a': [
      { id: 'a-tg1', eventId: 'a-ev1', on: '2026-11-02', triggers: ['chem_burn'], note: '工伤作业强碱液体溅入右眼，大量清水冲洗后急诊送医，持续剧烈刺痛畏光（自述记录，未经医生确认归因）' }
    ],
    'demo-b': [
      { id: 'b-tg1', eventId: 'b-ev1', on: '2024-11-05', triggers: ['thermal_burn'], note: '高温铁液烫伤左眼，全周角膜缘重度缺血坏死，结膜化逐渐爬行覆盖（自述记录）' },
      { id: 'b-tg2', eventId: 'b-ev2', on: '2025-03-02', triggers: ['contact_lens'], note: '右侧健眼因工作需要偶戴隐形眼镜后出现异物感，立即遵医嘱停用（自述记录）' },
      { id: 'b-tg3', eventId: 'b-ev3', on: '2025-08-14', triggers: ['other'], note: '入秋气候干燥多风，双眼畏光异物感加重，增加无防腐剂人工泪液频次（自述记录）' },
      { id: 'b-tg4', eventId: null, on: '2026-11-12', triggers: ['other'], note: '长时间看电脑后眼部酸胀流泪，自述登记备查，不与发作绑定' }
    ]
  },
  profiles: [
    {
      id: 'demo-a',
      name: '示例档案 A',
      tag: '单眼急性碱烧伤上皮缺损期 · 记录少',
      isDemo: true,
      profile: {
        起病经过: '李小明，男，28岁。2026-10 在工伤作业中右眼不慎溅入工业氢氧化钠强碱溶液，即刻行清水冲洗后急诊送医。右眼剧烈疼痛、畏光、流泪伴视力急剧下降。专科检查见右眼结膜混合充血水肿，角膜上皮大面积剥脱，荧光素染色强阳性，基质水肿混浊，角膜缘大部分缺血苍白（LSCD 急性期）。予抗炎、抗感染、无防腐剂人工泪液、自体血清滴眼及角膜绷带镜保护治疗，密切随访监测上皮修复（医生原话照录）。',
        确诊登记: '2026-11-04 裂隙灯眼表照相与角膜荧光素染色检查已登记，活体共聚焦显微镜待上皮完全愈合后安排复核（判读归医生；本台不自动判定致残等级）',
        就诊医院: '中山大学中山眼科中心 角膜病专科',
        医生行动计划原话: '坚持每日频繁点无防腐剂人工泪液与自体血清；若出现眼痛突发加剧、分泌物增多或视力进一步断崖下跌，立即急诊复诊（袁主任）。'
      },
      /* 眼表刺激与畏光发作记录（对照组） */
      bleeds: [
        { id: 'a-b1', start: '2026-11-02', end: '2026-11-07', note: '右眼烧伤后持续眼红刺痛、异物感伴大量流泪，点无防腐剂人工泪液支持（原文照录）', private: false }
      ],
      /* 眼表损伤与角膜缘病损事件折叠卡 */
      pmtEvents: [
        {
          id: 'a-pmt-1',
          date: '2026-10-20',
          title: '右眼强碱烧伤急诊清创与眼表酸碱度复核',
          modality: '裂隙灯眼表检查',
          region: '右眼角膜与结膜囊',
          finding: '右眼结膜囊以大量无菌生理盐水持续冲洗，pH 试纸复测呈 7.5（弱碱性转中性）。角膜上皮中央大面积剥脱缺损，荧光素染色片状浓染，角膜缘 6~12 点钟苍白缺血。',
          suv: 'FLS 积分 9 分',
          status: '急性化学伤上皮缺损期',
          surgical: '局部清创冲洗，佩戴治疗性软性角膜接触镜（绷带镜）保护，暂无急诊手术指征',
          private: false
        },
        {
          id: 'a-pmt-2',
          date: '2026-11-06',
          title: '右眼角膜缘血管翳与结膜化爬行复查',
          modality: '裂隙灯眼前节照相',
          region: '右眼角膜周边及视轴区',
          finding: '右眼鼻侧及下方角膜缘苍白区见新生毛细血管充血长入角膜浅基质约 2~3 mm，伴结膜上皮细胞前驱爬行（结膜化 2 级），中央上皮缺损尚未完全闭合。',
          suv: '结膜化累及 3 钟点位',
          status: '部分性结膜化形成',
          surgical: '维持自体血清与重组生长因子点眼，观察炎症消退情况，静止期评估 SLET 适应证',
          private: false
        }
      ],
      /* 局部滴眼与药物治疗流水 */
      treatments: [
        { id: 'a-tr1', date: '2026-11-15 08:00', kind: '局部滴眼', name: '0.1% 玻璃酸钠滴眼液（无防腐剂）', dose: '1滴 每2小时一次', route: '右眼滴眼', sideEffect: '无异常', private: false },
        { id: 'a-tr2', date: '2026-11-15 10:00', kind: '局部滴眼', name: '20% 自体血清滴眼液', dose: '1滴 每日4次', route: '右眼滴眼', sideEffect: '无异常', private: false },
        { id: 'a-tr3', date: '2026-11-15 14:00', kind: '局部滴眼', name: '重组牛碱性成纤维细胞生长因子', dose: '1滴 每日3次', route: '右眼滴眼', sideEffect: '无异常', private: false },
        { id: 'a-tr4', date: '2026-11-15 18:00', kind: '局部滴眼', name: '左氧氟沙星滴眼液', dose: '1滴 每日4次', route: '右眼滴眼', sideEffect: '轻度口苦', private: false },
        { id: 'a-tr5', date: '2026-11-15 21:00', kind: '局部用药', name: '小牛血去蛋白提取物眼用凝胶', dose: '黄豆粒大小', route: '睡前右眼涂眼', sideEffect: '晨起轻微糊眼', private: false },
        { id: 'a-tr6', date: '2026-11-16 08:00', kind: '局部滴眼', name: '0.1% 玻璃酸钠滴眼液（无防腐剂）', dose: '1滴 每2小时一次', route: '右眼滴眼', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'a-l01', date: '2026-10-20', metric: 'FLS', value: 9, unit: '分', method: '角膜荧光素染色', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l02', date: '2026-10-20', metric: 'PED_SIZE', value: 12.5, unit: 'mm²', method: '裂隙灯显微测量', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l03', date: '2026-10-20', metric: 'BCVA', value: 1.2, unit: 'LogMAR', method: '标准对数视力表', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l04', date: '2026-10-20', metric: 'IOP', value: 16.5, unit: 'mmHg', method: '非接触眼压计', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l05', date: '2026-11-06', metric: 'FLS', value: 5, unit: '分', method: '角膜荧光素染色', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l06', date: '2026-11-06', metric: 'PED_SIZE', value: 4.2, unit: 'mm²', method: '裂隙灯显微测量', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l07', date: '2026-11-06', metric: 'CJ_STAGE', value: 2, unit: '级', method: '裂隙灯显微镜分级', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l08', date: '2026-11-06', metric: 'NV_SECTOR', value: 3, unit: '点', method: '裂隙灯钟点数计数', org: '中山大学中山眼科中心', private: false }
      ],
      reports: [
        { id: 'a-rp1', date: '2026-10-20', title: '裂隙灯眼前节荧光染色照相检查报告', kind: '检查', source: '已取得原件照片', finding: '角膜上皮大面积缺损，FLS 评分 9 分，缺损面积 12.5 mm²，角膜缘颞下方缺血苍白', private: false },
        { id: 'a-rp2', date: '2026-10-20', title: '急诊非接触眼压与眼科生化常规报告单', kind: '化验', source: '已取得原件照片', finding: '右眼眼压 16.5 mmHg，双眼对光反射存在，前房深度正常，无积脓', private: false },
        { id: 'a-rp3', date: '2026-11-06', title: '复查裂隙灯眼表结膜化分级与新生血管评估报告', kind: '病理', source: '已取得原件照片', finding: '新生毛细血管长入 3 个钟点位，结膜化 2 级，中央角膜上皮缺损减小至 4.2 mm²', private: false },
        { id: 'a-rp4', date: '2026-11-12', title: '畏光自述与复工焦虑心理咨询记录（私密）', kind: '病历', source: '个人私密记录', finding: '因右眼视力受损担心无法胜任原有电气维修工作，心理焦虑失眠，私密保存', private: true }
      ],
      /* 复诊准备清单（A 档案有 2 条待问，满足 probe TASK1 检查） */
      questions: [
        { id: 'q1', text: '右眼出现新生血管长入角膜，是否需要局部注射抗 VEGF 药物抑制血管翳？', answered: false, answer: '' },
        { id: 'q2', text: '自体血清滴眼液在冰箱冷冻分装保存时，保质期通常是多久？', answered: false, answer: '' },
        { id: 'q3', text: '右眼严重畏光刺痛，平时在家需要整天戴墨镜拉窗帘吗？', answered: true, answer: '室内可柔和采光，外出必须佩戴 UV400 防护太阳镜，避免强风与紫外线刺激。' }
      ]
    },
    {
      id: 'demo-b',
      name: '示例档案 B',
      tag: '单眼自体 SLET 移植术后稳定恢复 · 长期随访',
      isDemo: true,
      profile: {
        起病经过: '张华，女，36岁。2年前左眼热铁水烫伤致左眼重度全周角膜缘干细胞缺乏症（LSCD）。左眼角膜全周 360° 纤维血管膜覆盖（结膜化），视力降至数指。2025-04 于眼科专科医院行左眼结膜化瘢痕组织切除联合自体微小角膜缘上皮移植术（SLET）+ 羊膜移植术（取右侧健康眼 2×2mm 角膜缘组织分割贴附于羊膜基质面）。术后角膜上皮快速移行长平，视轴区透明度显著恢复，矫正视力提升至 0.5。术后长程规律随访泪液微环境、眼压及角膜基底细胞密度（医生原话照录）。',
        确诊登记: '2025-04 手术记录与切除组织病理已登记（供眼微创愈合，受眼透明度良好，无排斥风险；判读归医生）',
        就诊医院: '北京同仁医院 眼角膜与眼表疾病科',
        医生行动计划原话: '每 3 个月门诊复查最佳矫正视力、眼压及裂隙灯眼前节照相；滴激素期间务必严格监视眼压防范青光眼；注意用眼卫生严禁揉眼（潘主任）。'
      },
      bleeds: [
        { id: 'b-b01', start: '2024-02-10', end: '2024-04-12', note: '术前左眼角膜全周结膜血管翳混浊，视力仅数指/眼前，长期眼红畏光刺痛（照录）', private: false },
        { id: 'b-b02', start: '2024-11-05', end: '2024-11-08', note: '术后半年眼部劳累后干涩感加重，荧光素染色未见点状缺损（照录）', private: false },
        { id: 'b-b03', start: '2025-03-02', end: '2025-03-05', note: '户外大风受刺激后左眼轻微流泪异物感，点玻璃酸钠后缓解（照录）', private: false },
        { id: 'b-b04', start: '2025-08-14', end: '2025-08-18', note: '空调房内长程看屏幕后出现眼酸胀，眼压测定 15 mmHg 正常（照录）', private: false },
        { id: 'b-b05', start: '2025-11-20', end: '2025-11-22', note: '私密记录：夜间偶有担心视力再次变差的焦虑梦境，复查上皮完好（私密）', private: true }
      ],
      pmtEvents: [
        {
          id: 'b-pmt-1',
          date: '2024-03-10',
          title: '术前活体激光共聚焦显微镜（IVCM）评估',
          modality: '激光共聚焦显微镜',
          region: '双眼角膜缘及视轴中央区',
          finding: '左眼全周角膜缘 Vogt 栅结构消失，角膜表面覆以不规则结膜上皮细胞及大量新生血管，未见正常角膜基底上皮细胞。健眼（右眼）角膜缘微结构完整清晰。',
          suv: 'IVCM 基底细胞密度 <1000',
          status: '全周性 LSCD 确诊',
          surgical: '健眼干细胞储备良好，具备自体单眼微小 SLET 取材指征',
          private: false
        },
        {
          id: 'b-pmt-2',
          date: '2024-03-25',
          title: '角膜印迹细胞学（IC）杯状细胞 PAS 染色检测',
          modality: '印迹细胞学病理检查',
          region: '左眼角膜中央浅表上皮',
          finding: '角膜中央取材滤膜上见成团 PAS 染色阳性杯状细胞，呈典型结膜上皮细胞表型，证实结膜组织已侵入角膜视轴区。',
          suv: '杯状细胞阳性',
          status: '表型结膜化金标准确证',
          surgical: '视轴区光通路完全阻断，需手术切除血管膜与重建眼表',
          private: false
        },
        {
          id: 'b-pmt-3',
          date: '2024-04-12',
          title: '左眼单纯角膜缘上皮移植术（SLET）联合羊膜移植术',
          modality: '眼表显微重建手术',
          region: '左眼全角膜 + 右眼角膜缘上方供区',
          finding: '左眼剥离切除全角膜纤维血管翳；右眼取 2×2 mm 游离角膜缘植片，剪为 8~10 个小微片，以纤维蛋白胶均匀粘贴于生物羊膜基质面，佩戴绷带镜保护。',
          suv: 'SLET 微片植入 9 枚',
          status: '手术顺利完成',
          surgical: '植片位置良好，羊膜贴附平整，无术中并发症',
          private: false
        },
        {
          id: 'b-pmt-4',
          date: '2024-05-16',
          title: '术后 1 个月绷带镜取出与上皮愈合复查',
          modality: '裂隙灯眼前节照相',
          region: '左眼角膜全层',
          finding: '角膜绷带镜取出，羊膜基质完全吸收降解，微小植片扩增生长融合，全角膜上皮完整光滑，荧光素染色积分 0 分，基质混浊显著吸收变清。',
          suv: 'FLS 积分 0 分',
          status: '角膜上皮表型完全重建',
          surgical: '角膜上皮恢复生理透明，进入稳定长程随访期',
          private: false
        }
      ],
      treatments: [
        { id: 'b-tr1', date: '2024-03-12 08:00', kind: '局部滴眼', name: '0.1% 玻璃酸钠滴眼液', dose: '1滴 每日4次', route: '左眼滴眼', sideEffect: '无异常', private: false },
        { id: 'b-tr2', date: '2024-03-12 12:00', kind: '局部滴眼', name: '重组牛碱性成纤维细胞生长因子', dose: '1滴 每日3次', route: '左眼滴眼', sideEffect: '无异常', private: false },
        { id: 'b-tr3', date: '2024-04-15 08:00', kind: '术后抗炎', name: '0.1% 氟米龙滴眼液（规律减量）', dose: '1滴 每日3次', route: '左眼滴眼', sideEffect: '定期监测眼压', private: false },
        { id: 'b-tr4', date: '2024-04-15 20:00', kind: '局部滴眼', name: '0.05% 环孢素滴眼液（Ⅱ）', dose: '1滴 每日2次', route: '左眼滴眼', sideEffect: '点药后轻度烧灼感', private: false },
        { id: 'b-tr5', date: '2025-04-15 08:00', kind: '日常人工泪液', name: '0.3% 玻璃酸钠滴眼液（无防腐剂）', dose: '1滴 按需滴眼', route: '双眼滴眼', sideEffect: '无异常', private: false },
        { id: 'b-tr6', date: '2025-10-10 08:00', kind: '日常维持', name: '聚乙二醇滴眼液（眼表滋润）', dose: '1滴 每日3次', route: '双眼滴眼', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'b-l01', date: '2024-03-05', metric: 'FLS', value: 8, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l02', date: '2024-03-05', metric: 'PED_SIZE', value: 8.5, unit: 'mm²', method: '裂隙灯显微测量', org: '北京同仁医院', private: false },
        { id: 'b-l03', date: '2024-03-05', metric: 'CJ_STAGE', value: 4, unit: '级', method: '裂隙灯显微镜分级', org: '北京同仁医院', private: false },
        { id: 'b-l04', date: '2024-03-05', metric: 'NV_SECTOR', value: 12, unit: '点', method: '裂隙灯钟点数计数', org: '北京同仁医院', private: false },
        { id: 'b-l05', date: '2024-03-05', metric: 'BCVA', value: 1.5, unit: 'LogMAR', method: '标准对数视力表', org: '北京同仁医院', private: false },
        { id: 'b-l06', date: '2024-03-05', metric: 'IOP', value: 15.0, unit: 'mmHg', method: '压平眼压计', org: '北京同仁医院', private: false },
        { id: 'b-l07', date: '2024-04-14', metric: 'FLS', value: 3, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l08', date: '2024-04-17', metric: 'FLS', value: 1, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l09', date: '2024-04-17', metric: 'BCVA', value: 0.8, unit: 'LogMAR', method: '标准对数视力表', org: '北京同仁医院', private: false },
        { id: 'b-l10', date: '2024-07-20', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l11', date: '2024-10-18', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l12', date: '2025-04-12', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l13', date: '2025-10-15', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l14', date: '2026-04-10', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l15', date: '2026-10-15', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '北京同仁医院', private: false },
        { id: 'b-l16', date: '2026-10-15', metric: 'BCVA', value: 0.3, unit: 'LogMAR', method: '标准对数视力表', org: '北京同仁医院', private: false },
        { id: 'b-l17', date: '2026-10-15', metric: 'IOP', value: 14.5, unit: 'mmHg', method: '压平眼压计', org: '北京同仁医院', private: false },
        { id: 'b-l18', date: '2026-10-15', metric: 'IVCM_STEM', value: 4850, unit: 'cells/mm²', method: '共聚焦显微镜基底计数', org: '北京同仁医院', private: false }
      ],
      reports: [
        { id: 'b-rp1', date: '2024-03-10', title: '术前共聚焦显微镜与印迹细胞学病理报告单', kind: '病理', source: '已取得原件扫描件', finding: '左眼角膜缘基底细胞重度缺失，角膜表面 PAS 染色杯状细胞阳性，确诊真性全周 LSCD', private: false },
        { id: 'b-rp2', date: '2024-04-12', title: '左眼简单角膜缘上皮移植术（SLET）手术记录单', kind: '检查', source: '已取得原件扫描件', finding: '切除全周纤维血管翳，健眼微创取材贴敷于生物羊膜基质面，手术顺利完成', private: false },
        { id: 'b-rp3', date: '2026-10-15', title: '术后 2 年眼部综合复查与眼前节分析报告单', kind: '检查', source: '已取得原件扫描件', finding: '矫正视力稳定在 0.3 LogMAR（约0.5），角膜上皮完整光滑，眼压 14.5 mmHg 正常', private: false },
        { id: 'b-rp4', date: '2025-11-20', title: '视功能恢复后康复心理与随访谈话笔记（私密）', kind: '病历', source: '个人私密记录', finding: '视力改善重返教学岗位，记录随访医生嘱咐要点与用眼习惯，私密保存', private: true }
      ],
      questions: [
        { id: 'qb1', text: '术后已随访两年半角膜上皮完全稳定，还需要长期每天点无防腐剂人工泪液吗？', answered: true, answer: '建议长期维持滋润性无防腐剂人工泪液，尤其在空调环境或长程用眼时，保护新生角膜上皮屏障。' },
        { id: 'qb2', text: '平时可以参加游泳或慢跑等健身运动吗？', answered: true, answer: '慢跑散步无妨，游泳时务必佩戴专业防水护目镜，避免池水细菌感染及化学消毒剂刺激。' }
      ]
    }
  ]
}
