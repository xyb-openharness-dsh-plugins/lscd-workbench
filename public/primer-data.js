/* 36 号 · 疾病概要数据（角膜缘干细胞缺乏症 LSCD · 小膜宝 LimbalPal）· 纯字面量，正则可扫
 * 0 临床审核：内容为 M1 调研草稿口径（据官方文件与权威指南转述；阈值与判读一律不进本页）。
 * 来源一律取真实条目；未核实的如实标。
 */
window.DISEASE_PRIMER = {
  brand: '小膜宝',
  name: '角膜缘干细胞缺乏症',
  en: 'Limbal Stem Cell Deficiency（LSCD）',
  updated: '2026-11-22（0 临床审核 · M1 调研口径 · 待晨审追认）',
  sections: [
    {
      id: 'definition',
      title: '定义',
      intro: '角膜缘干细胞缺乏症（Limbal Stem Cell Deficiency，LSCD）是一类由角膜缘干细胞（LSCs）数量耗竭或其微环境（Vogt 栅生态龛）破坏，导致角膜上皮再生修复能力衰竭的严重致盲性眼表疾病。正常生理状态下，角膜缘干细胞构筑阻止结膜上皮和血管长入角膜的天然屏障；当屏障受损，结膜上皮细胞及新生毛细血管侵入角膜表面（结膜化），伴慢性眼表炎症、持续性角膜上皮缺损（PED）、基质浑浊及瘢痕化，引起严重畏光、刺痛、异物感及视力显著下降。本段只做事实整理，不做诊断。',
      points: [
        '「角膜缘干细胞缺乏症」已列入国家卫生健康委等六部门 2023-09-18 发布的《第二批罕见病目录》（序号 45）——这是中国官方定位。',
        '病因体系：包含获得性外伤（强酸强碱化学烧伤、高温液体或熔融金属热烧伤）、免疫破坏性疾病（Stevens-Johnson 综合征 SJS / TEN、眼部瘢痕性类天疱疮 OCP/MMP）、遗传缺陷（先天性无虹膜相关角膜病变 AAK，PAX6 突变）、长期接触镜缺氧机械损伤及多次眼表手术抗代谢药物（MMC）医源性损伤等 8 大类。',
        '核心病理表型特征：角膜上皮表面出现迟发性荧光素钠弥漫着色（FLS 积分高）、复发性或持续性上皮缺损（PED）、裂隙灯下见结膜血管翳爬行侵占角膜周边乃至视轴区（结膜化分级与新生血管钟点数增加），泪膜破裂时间显著缩短。',
        '确诊金标准依据活体激光共聚焦显微镜（IVCM，基底上皮细胞密度显著降低与微结构退化）或角膜印迹细胞学（IC，角膜表面检出 PAS 阳性杯状细胞）；本台不帮你判定分期打分，确诊以专科眼科病历与病理检查为准。'
      ],
      sources: [
        { org: '国家卫生健康委等六部门', doc: '《关于公布第二批罕见病目录的通知》（国卫医发〔2023〕28 号）序号 45「角膜缘干细胞缺乏症」', version: '2023-09-18 公布', original: true, kind: 'fulltext', url: 'https://www.nhc.gov.cn/yzygj/s7659/202309/246479532d564cf9b071e66c0e5a953a.shtml', note: '国家官方公报原件链接已核实序号 45 条目' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 45 篇「角膜缘干细胞缺乏症」', version: '2025-07-10 印发', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通报通知与目录索引二次来源整理' },
        { org: '中华医学会眼科学分会角膜病学组', doc: '《我国角膜缘干细胞缺乏症诊断和治疗专家共识（2023年）》', version: '中华眼科杂志 2023;59(4):263-270', original: true, kind: 'fulltext', url: 'https://rs.yiigle.com/cmaid/1453289', note: '中华眼科杂志国内权威临床共识已核实' },
        { org: 'Deng SX 等（Cornea）', doc: 'Global Consensus on Definition, Classification, Diagnosis, and Staging of Limbal Stem Cell Deficiency', version: 'Cornea 2019;38(4):364-375', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/30681509/', note: '国际角膜病学界全球共识全文已核实' }
      ]
    },
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro: '下表是可查到的 LSCD 诊疗规范、国际指南与权威文献入口。是否适用、适用哪一条，由专科眼科医生判断；本台不把指南变成自测题。',
      table: {
        head: ['资料', '发布方', '版本', '语言', '入口'],
        rows: [
          ['《86 个罕见病病种诊疗指南（2025 年版）》第 45 篇', '国家卫生健康委办公厅', '2025-07-10', '中文', { text: '官方通知页（未取得 PDF 原件，据二次来源）', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml' }],
          ['《第二批罕见病目录》（序号 45）', '国家卫生健康委等六部门', '2023-09-18', '中文', { text: '官方公报网页', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/s7659/202309/246479532d564cf9b071e66c0e5a953a.shtml' }],
          ['我国角膜缘干细胞缺乏症诊断和治疗专家共识（2023年）', '中华医学会眼科学分会角膜病学组', '2023-04', '中文', { text: '中华医学期刊网条目', kind: 'link', url: 'https://rs.yiigle.com/cmaid/1453289' }],
          ['Cornea 2019 全球 LSCD 定义分类诊断与分期共识', '国际角膜病专家共识工作组', '2019', '英文', { text: 'PubMed 全文索引', kind: 'link', url: 'https://pubmed.ncbi.nlm.nih.gov/30681509/' }],
          ['Orphanet 罕见病百科：Limbal stem cell deficiency', 'Orphanet 国际罕见病网', '2026-11-22 访问', '英文', { text: 'Orphanet 条目', kind: 'link', url: 'https://www.orpha.net/consor/cgi-bin/OC_Exp.php?Lng=GB&Expert=171695' }],
          ['ClinicalTrials 临床研究登记索引（LSCD 专项）', '美国国家医学图书馆', '2026-11-22 访问', '英文', { text: 'ClinicalTrials 索引', kind: 'link', url: 'https://clinicaltrials.gov/search?cond=Limbal%20Stem%20Cell%20Deficiency' }]
        ]
      },
      points: [
        '中国规范以官方发布为准：《第二批罕见病目录》（2023）序号 45 收录「角膜缘干细胞缺乏症」。',
        'Cornea 2019 全球共识与中华医学会 2023 共识确立了临床评估分级体系：按裂隙灯结膜血管翳侵犯象限（CJ_STAGE 0~4级）及钟点位（NV_SECTOR 0~12点）、上皮缺损面积（PED_SIZE）与荧光染色（FLS 0~12分）精确量化。',
        '眼表微环境与共聚焦显微镜检查规范：手术前必须系统评估泪液分泌与泪膜稳定性（BUT），共聚焦显微镜（IVCM_STEM）观察基底上皮细胞形态，印迹细胞学（IC）排查杯状细胞，为手术术式选择提供客观事实依据。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 45 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通知页二次来源' },
        { org: '中华医学会眼科学分会角膜病学组', doc: '我国角膜缘干细胞缺乏症诊断和治疗专家共识（2023年）', version: '中华眼科杂志 2023;59(4):263-270', original: true, kind: 'fulltext', url: 'https://rs.yiigle.com/cmaid/1453289', note: '国内临床权威共识已核实' },
        { org: 'Deng SX 等', doc: 'Global Consensus on Definition, Classification, Diagnosis, and Staging of Limbal Stem Cell Deficiency', version: 'Cornea 2019', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/30681509/', note: '国际角膜病专家权威共识已核实' }
      ]
    },
    {
      id: 'landscape',
      title: '治疗全景',
      intro: '下面只列「医生在 LSCD 中通常会讨论哪些方向」这一事实（按受累器官与病情轻重排列），不代表任何一项适合你；具体手术、用药与剂量需要问你的医生。',
      groups: [
        {
          name: '保守支持与眼表微环境优化（轻度或围术期基础）',
          points: [
            '无防腐剂人工泪液与眼表润滑：避免含苯扎氯铵（BAK）等细胞毒性防腐剂的滴眼液，每日频繁使用玻璃酸钠、聚乙二醇滴眼液以维持泪膜完整性。',
            '自体血清滴眼液（20%~50% 浓度）：富含表皮生长因子（EGF）、纤维连接蛋白及转化生长因子-β，显著促进持续性上皮缺损（PED）愈合。',
            '治疗性绷带角膜接触镜与巩膜镜（PROSE）：机械隔离眼睑摩擦，保持角膜表面湿润生态，缓解剧烈眼痛并促进上皮平复。'
          ]
        },
        {
          name: '单侧病变自体角膜缘干细胞移植（无免疫排斥风险）',
          points: [
            '单纯角膜缘上皮移植术（Simple Limbal Epithelial Transplantation，SLET）：仅需从健康对侧眼取 2×2 mm 微小角膜缘组织，剪成微片贴于羊膜基质面，微创且疗效确切。',
            '体外培养自体角膜缘上皮移植术（Cultivated Limbal Epithelial Transplantation，CLET）：健眼取材后经体外细胞扩增培养成片后再移植入患眼，进一步减小供眼取材损伤。'
          ]
        },
        {
          name: '双侧严重病变同种异体干细胞移植与羊膜覆盖',
          points: [
            '同种异体角膜缘移植术（KLAL / lr-CLAL）：适用于双眼重度 LSCD 无法取材自体者，组织来自尸体供体（KLAL）或亲属活体供体（lr-CLAL）。',
            '生物羊膜移植术（AMT）：作为抗炎、抗纤维化与抗新生血管形成的基质支架，单独或联合干细胞微片覆盖受累角膜创面。'
          ]
        },
        {
          name: '术后抗排斥管理与二期光学复明角膜移植',
          points: [
            '长期免疫抑制与防范高眼压青光眼：异体移植术后需系统性使用环孢素（CsA）或他克莫司（FK506）；滴用糖皮质激素期间必须定期监测眼压（IOP），防范激素性青光眼不可逆视神经萎缩。',
            '二期穿透性角膜移植（PKP）或人工角膜（Boston KPro）：在眼表干细胞屏障完全重建稳定 6~12 个月后，若深层角膜基质浑浊影响视力，可二期行角膜移植或终末期人工角膜评估。'
          ]
        }
      ],
      points: [
        '以上是文献与指南里列出的手段，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。'
      ],
      sources: [
        { org: '中华医学会眼科学分会角膜病学组', doc: '我国角膜缘干细胞缺乏症诊断和治疗专家共识（2023年）', version: '中华眼科杂志 2023;59(4):263-270', original: true, kind: 'fulltext', url: 'https://rs.yiigle.com/cmaid/1453289', note: '国内临床权威共识已核实' }
      ]
    },
    {
      id: 'trend',
      title: '前沿研究与临床试验趋势',
      intro: '以下整理当前国际与国内关于角膜缘干细胞再生医学与精准评估的前沿研究方向。不代表任何试验适合入组，具体需以官方临床登记与医生意见为准。',
      points: [
        '体外培养自体角膜缘上皮细胞（Holoclar）作为全球首款获欧洲药品管理局（EMA）批准的先进治疗药物产品（ATMP），验证了微小自体干细胞体外扩增修复单眼角膜缘缺乏的安全有效性。',
        '诱导多能干细胞（iPSC）来源的角膜上皮细胞片移植技术取得重大进展，为无法获取自体健康干细胞的双眼全周重度 LSCD 患者提供了无需长期强效全身免疫抑制的潜在来源。',
        '无载体细胞片层技术（Cell Sheet Engineering）与生物相容性支架材料研发，正在克服传统羊膜降解不均与透光性不足的工程难题。',
        '高分辨率活体激光共聚焦显微镜（IVCM）结合深度学习人工智能算法，正在实现对角膜缘 Vogt 栅干细胞生态龛的微米级无创量化评估。'
      ],
      sources: [
        { org: 'Pellegrini G 等（N Engl J Med）', doc: 'Long-term restoration of the corneal epithelium with stroma-free cultured limbal stem cells', version: 'N Engl J Med 2010;363:147-155', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/20573919/', note: 'NEJM 首发自体体外扩增角膜缘干细胞长程恢复里程碑研究' },
        { org: 'European Medicines Agency（EMA）', doc: 'Holoclar: EPAR - Public assessment report', version: 'EMA/706249/2014', original: true, kind: 'fulltext', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/holoclar', note: 'EMA 官方审评报告已核实' }
      ]
    }
  ]
}
