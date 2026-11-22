/* 36 号 · 疾病概要数据（家族性噬血细胞淋巴组织细胞增生症 FHL · 小噬宝 PhagoPal）· 纯字面量，正则可扫
 * 0 临床审核：内容为 M1 调研草稿口径（据官方文件与权威指南转述；阈值与判读一律不进本页）。
 * 来源一律取真实条目；未核实的如实标。
 */
window.DISEASE_PRIMER = {
  brand: '小噬宝',
  name: '家族性噬血细胞淋巴组织细胞增生症',
  en: 'Familial Hemophagocytic Lymphohistiocytosis（FHL）',
  updated: '2026-11-22（0 临床审核 · M1 调研口径 · 待晨审追认）',
  sections: [
    {
      id: 'definition',
      title: '定义',
      intro: '家族性噬血细胞淋巴组织细胞增生症（Familial Hemophagocytic Lymphohistiocytosis，FHL）是一组常染色体隐性遗传的原发性免疫缺陷病。因穿孔素或细胞毒颗粒外排转运相关蛋白基因突变，导致自然杀伤（NK）细胞及细胞毒性 T 淋巴细胞（CTL）杀伤活性丧失，无法有效清除抗原，进而引发单核巨噬细胞和淋巴细胞失控性过度活化与增殖，释放大量促炎细胞因子（如 IFN-γ、IL-6、sCD25 等），造成危及生命的严重细胞因子风暴、全血细胞减少、凝血障碍及多脏器损害。本段只做事实整理，不做诊断。',
      points: [
        '「家族性噬血细胞淋巴组织细胞增生症」已列入国家卫生健康委等五部门 2018-05-11 公布的《第一批罕见病目录》（序号 26）——这是中国官方定位。',
        '发病机制核心为细胞毒杀伤功能受损：由于 PRF1（FHL-2）、UNC13D（FHL-3）、STX11（FHL-4）、STXBP2（FHL-5）等致病基因双等位基因突变，穿孔素依赖的靶细胞裂解通路阻断，免疫终止信号无法下达，形成恶性高炎症瀑布级联。',
        '典型临床与实验室表现：持续高热（多 >38.5℃）、肝脾肿大、全血细胞多系减少（血小板、血红蛋白、中性粒细胞降低）、高甘油三酯血症和/或低纤维蛋白原血症、血清铁蛋白急剧升高（常 >1000~10000 ng/mL）、可溶性白介素-2受体（sCD25）显著上升、NK 细胞活性减低或缺乏、骨髓/脾脏/淋巴结涂片活检可见噬血组织细胞。',
        '确诊需依据遗传学证据（检测到已知致病基因突变）或满足国际组织细胞协会 HLH-2004 临床诊断标准（8 项指标符合至少 5 项）；本台不帮你判定分型或自测打分，确诊以专科病历与基因报告为准。'
      ],
      sources: [
        { org: '国家卫生健康委等五部门', doc: '《关于公布第一批罕见病目录的通知》（国卫医发〔2018〕10 号）序号 26「家族性噬血细胞淋巴组织细胞增生症」', version: '2018-05-11 公布', original: true, kind: 'fulltext', url: 'https://www.nhc.gov.cn/yzygj/s7659/201805/6198944747734a6a84d2b274fffa1090.shtml', note: '官方公报原件链接已核实序号 26 条目' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 26 篇「噬血细胞综合征/家族性噬血细胞淋巴组织细胞增生症」', version: '2025-07-10 印发', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通报通知与目录索引二次来源整理' },
        { org: 'Henter JI 等（Histiocyte Society）', doc: 'HLH-2004: Diagnostic and therapeutic guidelines for hemophagocytic lymphohistiocytosis', version: 'Pediatr Blood Cancer 2007;48(2):124-131', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/16937360/', note: '国际组织细胞协会 HLH-2004 标准全文' },
        { org: 'Sieni E 等（Front Immunol）', doc: 'Familial hemophagocytic lymphohistiocytosis: when rare diseases shed light on normal biology', version: 'Front Immunol 2014;5:167', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3985002/', note: 'PMC 收录 FHL 分子遗传学综述全文' }
      ]
    },
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro: '下表是可查到的 FHL 诊疗规范、国际指南与权威文献入口。是否适用、适用哪一条，由专科血液科医生判断；本台不把指南变成自测题。',
      table: {
        head: ['资料', '发布方', '版本', '语言', '入口'],
        rows: [
          ['《86 个罕见病病种诊疗指南（2025 年版）》第 26 篇', '国家卫生健康委办公厅', '2025-07-10', '中文', { text: '官方通知页（未取得 PDF 原件，据二次来源）', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml' }],
          ['《第一批罕见病目录》（序号 26）', '国家卫生健康委等五部门', '2018-05-11', '中文', { text: '官方公报网页', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/s7659/201805/6198944747734a6a84d2b274fffa1090.shtml' }],
          ['噬血细胞综合征诊治中国专家共识（2022 年版）', '中华医学会血液学分会', '2022-05', '中文', { text: '中华血液学杂志条目', kind: 'link', url: 'https://rs.yiigle.com/cmaid/1413840' }],
          ['HLH-2004 国际诊断与治疗指南', '国际组织细胞协会（Histiocyte Society）', '2007', '英文', { text: 'PubMed 全文索引', kind: 'link', url: 'https://pubmed.ncbi.nlm.nih.gov/16937360/' }],
          ['NORD 罕见病百科：Hemophagocytic Lymphohistiocytosis', '美国国家罕见病组织（NORD）', '2026-11-22 访问', '英文', { text: 'NORD 官网', kind: 'link', url: 'https://rarediseases.org/rare-diseases/hemophagocytic-lymphohistiocytosis/' }],
          ['ClinicalTrials 临床研究登记索引（HLH / FHL 专项）', '美国国家医学图书馆', '2026-11-22 访问', '英文', { text: 'ClinicalTrials 索引', kind: 'link', url: 'https://clinicaltrials.gov/search?cond=Hemophagocytic%20Lymphohistiocytosis' }]
        ]
      },
      points: [
        '中国规范以官方发布为准：《第一批罕见病目录》（2018）序号 26 收录「家族性噬血细胞淋巴组织细胞增生症」。',
        'HLH-2004 诊断体系包括 8 项核心标准：发热（>38.5℃ 持续 >7 天）、脾肿大、血细胞减低（至少累及两系）、高甘油三酯和/或低纤维蛋白原血症、骨髓/脾/淋巴结组织中见噬血现象且无恶性肿瘤证据、NK 细胞活性减低或缺乏、血清铁蛋白升高（≥500 μg/L）、sCD25（sIL-2R）升高。符合 5 项或有基因缺陷可确诊。',
        '骨髓穿刺活检注意事项：发病初期涂片噬血细胞可能不典型或分布不均，阴性结果不能完全排除 FHL，需多次或多部位骨穿并结合临床综合评估。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 26 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通知页二次来源' },
        { org: '中华医学会血液学分会', doc: '噬血细胞综合征诊治中国专家共识（2022 年版）', version: '中华血液学杂志 2022;43(5):353-359', original: true, kind: 'fulltext', url: 'https://rs.yiigle.com/cmaid/1413840', note: '国内临床权威共识已核实' },
        { org: 'Henter JI 等', doc: 'HLH-2004 guidelines', version: 'Pediatr Blood Cancer 2007', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/16937360/', note: '组织细胞学会权威标准已核实' }
      ]
    },
    {
      id: 'landscape',
      title: '治疗全景',
      intro: '下面只列「医生在 FHL 中通常会讨论哪些方向」这一事实（按受累器官与病情轻重排列），不代表任何一项适合你；具体手术、用药与剂量需要问你的医生。',
      groups: [
        {
          name: '初始诱导治疗（HLH-2004 方案 · 控制高炎症风暴）',
          points: [
            '一线诱导核心目标是迅速阻断高炎症风暴，防止进行性多脏器功能衰竭。',
            '标准方案包含依托泊苷（VP-16）与地塞米松联合治疗（常规持续 8 周），依托泊苷选择性清除过度活化的 T 细胞和巨噬细胞，地塞米松抗炎并透过血脑屏障控制中枢炎症。',
            '初始诱导第 9 周起序贯加用环孢素 A（CsA）作为免疫抑制维持，需规律监测全血谷浓度（C0）防范肾毒性与高血压。'
          ]
        },
        {
          name: '难治/复发患者的挽救与靶向干预',
          points: [
            '对初始诱导无应答或疾病进展的患者，专科团队会评估挽救方案。',
            'JAK1/2 抑制剂芦可替尼（Ruxolitinib）：通过阻断多种促炎细胞因子（如 IFN-γ、IL-6）下游 JAK-STAT 信号通路，在临床实践中用于快速减轻全身炎症反应。',
            '抗人干扰素-γ 单克隆抗体依帕伐单抗（Emapalumab）：直接靶向中和中枢促炎因子 IFN-γ，国际上已获批用于原发性/难治性 HLH。',
            '联合化疗方案（如含脂质体多柔比星的 DEP 方案）：在部分成人或难治儿童患者中开展应用。'
          ]
        },
        {
          name: '异基因造血干细胞移植（allo-HSCT · 终极根治手段）',
          points: [
            '家族性 FHL 存在内在不可逆免疫遗传缺陷，化疗诱导仅能取得暂时缓解，异基因造血干细胞移植（allo-HSCT）是唯一获得长期生存的根治手段。',
            '移植时机：力争在诱导治疗使高炎症反应完全或部分缓解后尽早实施移植，活动期移植排斥与死亡风险显著增加。',
            '供者选择包括同胞全相合、非血缘无关供者或单倍体亲属供者；术后需密切监测造血重建、供者嵌合率（Chimerism）及移植物抗宿主病（GVHD）。'
          ]
        }
      ],
      points: [
        '诱导化疗期间需严格防范骨髓抑制期重症感染与出血并发症（预防性抗细菌、真菌与卡氏肺孢子菌）。',
        '全病程需长程动态追踪血清铁蛋白、细胞因子水平及血常规指标变化。'
      ],
      sources: [
        { org: '中华医学会血液学分会', doc: '噬血细胞综合征诊治中国专家共识（2022 年版）', version: '2022', original: true, kind: 'fulltext', url: 'https://rs.yiigle.com/cmaid/1413840', note: '中国临床共识已核实' },
        { org: 'Locatelli F 等', doc: 'Emapalumab in Children with Primary Hemophagocytic Lymphohistiocytosis', version: 'N Engl J Med 2020;382:1811-1822', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/32374962/', note: 'NEJM 原创试验报道已核实' }
      ]
    },
    {
      id: 'trend',
      title: '发展趋势',
      intro: '本段汇总近年来国际医学文献与临床试验登记中报道的学术探索动态，均为客观研究事实记录，不作任何疗效推断或保证。',
      points: [
        '二代测序技术（NGS）在新生儿和重症患儿中的快速基因诊断应用，使得 FHL-2 至 FHL-5 等致病基因突变检出时间由过去的数周缩短至 2~3 个工作日，为早期确诊与供者筛选提供了时间窗口。',
        '针对细胞因子风暴核心介质的靶向抗体及小分子信号通路抑制剂（包括抗 IFN-γ 单克隆抗体、JAK 抑制剂及抗 IL-6 受体拮抗剂）在多项多中心临床研究中积累了探索性观察数据。',
        '减低强度预处理（RIC）方案在伴有重度脏器功能受损儿童 allo-HSCT 移植中的临床试验探索，旨在降低移植相关早期毒性与非复发死亡率。',
        '基于基因编辑与慢病毒载体的离体自体造血干细胞基因治疗，在穿孔素缺陷（PRF1）等动物模型及早期临床探索性试验中开展了初步可行性验证。'
      ],
      sources: [
        { org: 'Sieni E 等', doc: 'Familial hemophagocytic lymphohistiocytosis: when rare diseases shed light on normal biology', version: 'Front Immunol 2014;5:167', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3985002/', note: 'PMC 综述已核实' },
        { org: 'Locatelli F 等', doc: 'Emapalumab in Primary HLH', version: 'N Engl J Med 2020', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/32374962/', note: 'NEJM 全文条目已核实' }
      ]
    }
  ]
}
