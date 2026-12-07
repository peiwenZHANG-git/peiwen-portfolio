/**
 * Experience chapter data. Copy is confirmed final by Peiwen; it must match
 * experience-v2/experience-prototype-v2.html exactly. Bullet/description strings
 * contain trusted inline markup (<b>, <b class="num">) for emphasis, not user input.
 */

export type DriftKind = "snow" | "ginkgo" | "sakura";
export type KeepsakeId = "ticket" | "ginkgo" | "sakura";
export type IconId = "work" | "cloud" | "vr";

export type ExperienceItem = {
  icon: IconId;
  heading: string;
  role: string;
  bullets: string[];
  /** Chinese versions for the 中 / EN toggle */
  headingZh: string;
  roleZh: string;
  bulletsZh: string[];
};

export type ExperienceChapter = {
  id: string;
  place: string;
  city: string;
  year: string;
  when: string;
  keepsake: KeepsakeId;
  keepsakeName: string;
  learned: string;
  /** feet position, percentage of stage height from the bottom */
  feet: number;
  drift: DriftKind;
  title: string;
  meta: string;
  chips: string[];
  desc: string;
  items: ExperienceItem[];
  note: string;
  /** Chinese versions for the 中 / EN toggle (companion names/places kept as-is are noted below) */
  placeZh: string;
  cityZh: string;
  yearZh: string;
  whenZh: string;
  learnedZh: string;
  titleZh: string;
  metaZh: string;
  descZh: string;
  noteZh: string;
};

export const chapters: readonly ExperienceChapter[] = [
  {
    id: "saclay",
    place: "Paris-Saclay",
    city: "Paris-Saclay",
    year: "2025 – now",
    when: "2025 – now",
    keepsake: "ticket",
    keepsakeName: "a metro ticket",
    placeZh: "巴黎", cityZh: "巴黎", yearZh: "2025 – 至今", whenZh: "2025 – 至今",
    learned: "Research × global product",
    learnedZh: "研究 × 全球化产品",
    feet: 8.5,
    drift: "snow",
    title: "Université Paris-Saclay",
    meta: "MSc Human-Computer Interaction",
    titleZh: "巴黎萨克雷大学", metaZh: "人机交互硕士（MSc HCI）",
    chips: ["HCI × AI agents", "Experiment design", "Market research", "A/B testing"],
    desc: "I study how people work with AI agents and immersive interfaces, from design to evaluation, in courses like Design & Evaluation of Interactive Systems, Machine Learning, and Mixed Reality.",
    descZh: "我在课程中学习人与 AI 智能体、沉浸式界面的交互方式，从设计一直到评估，包括交互系统设计与评估、机器学习、混合现实等。",
    items: [
      {
        icon: "cloud",
        heading: "Tantan",
        role: "Product intern · Apr – Aug 2026 · users in Indonesia, Taiwan, Singapore",
        headingZh: "探探", roleZh: "产品实习生 · 2026年4月–8月 · 面向印尼、台湾、新加坡用户",
        bulletsZh: [
          "星座匹配：设计并跟踪 <b>A/B 测试</b>，对比匹配卡片上加星座标签和原版卡片，并撰写实验报告，用于优化匹配逻辑。",
          "为印尼市场的宗教相关匹配功能做问卷和用户反馈调研：用户看法不一，<b>之后功能做了修改</b>。",
          "对比 Tinder、Bumble 的资料页、付费功能和女性优先发消息机制，发现<b>不同市场的用户愿意付费的点不一样</b>，写成本地化分析报告。",
          "写直播间、语音房、礼物功能的用户故事；上线前测出活动 Banner 跳错页面，反馈工程师并复测，<b>在上线前修好</b>。用 <b>SQL</b> 做 <b>Tableau</b> 看板，每周更新曝光、点击和点击率。",
        ],
        bullets: [
          "Astrology matching: designed and tracked an <b>A/B test</b> of a star-sign tag on the match card against the original card, and wrote the experiment report used to optimize the matching logic.",
          "Surveyed users in Indonesia about a religion-related matching feature; opinions were mixed, and <b>the feature was revised afterwards</b>.",
          "Compared Tinder and Bumble on profile pages, paid features and women-first messaging, found that <b>users in different markets pay for different things</b>, and wrote localized reports.",
          "Wrote user stories for live-room, voice-room and gift features; before launch I caught an event banner opening the wrong page, reported it and retested, <b>so it was fixed before launch</b>. Built a weekly <b>SQL</b> + <b>Tableau</b> dashboard of exposure, clicks and click-through rate.",
        ],
      },
      {
        icon: "vr",
        heading: "Course projects",
        role: "Reso (team) · Arm-Swing VR (solo) · Dec 2025 – Apr 2026",
        headingZh: "课程项目", roleZh: "Reso（团队）· Arm-Swing VR（个人）· 2025年12月–2026年4月",
        bulletsZh: [
          'Reso：把语音的情绪、节奏和强度变成彩色字幕。18 人被试内实验中，情绪识别准确率从 <b class="num">50.9%</b> 提高到 <b class="num">63.0%</b>（+12 个百分点，p &lt; .05）。',
          'Arm-Swing VR：独立做了摆臂移动（非线性速度映射、扳机离合、碰撞修复），3 轮形成性测试平均目标收集率 <b class="num">94.2%</b>。',
        ],
        bullets: [
          'Reso: captions that turn speech emotion, rhythm and intensity into color. In an 18-participant within-subjects study, emotion-recognition accuracy rose from <b class="num">50.9%</b> to <b class="num">63.0%</b> (+12 pp, p &lt; .05).',
          'Arm-Swing VR: built arm-swing locomotion on my own (nonlinear speed mapping, trigger clutch, collision fixes); <b class="num">94.2%</b> average target-collection rate across 3 formative tests.',
        ],
      },
    ],
    note: "Designing for people across languages and cultures.",
    noteZh: "为跨语言、跨文化的用户做设计。",
  },
  {
    id: "cuc",
    place: "Beijing, CUC",
    city: "Beijing",
    year: "2021 – 2025",
    when: "2021 – 2025",
    keepsake: "ginkgo",
    keepsakeName: "a ginkgo leaf",
    placeZh: "北京，中国传媒大学", cityZh: "北京", yearZh: "2021 – 2025", whenZh: "2021 – 2025",
    learned: "Product delivery & data",
    learnedZh: "产品落地与数据",
    feet: 8.5,
    drift: "ginkgo",
    title: "Communication University of China",
    meta: "BEng Digital Media Technology",
    titleZh: "中国传媒大学", metaZh: "数字媒体技术工学学士（BEng）",
    chips: ["Requirements analysis", "PRD & Axure", "SQL & Tableau", "Release management"],
    desc: "Where I built my base in computing and media: data structures, databases, machine learning, C++, HCI and statistics.",
    descZh: "在这里打下了计算机与媒体方向的底子：数据结构、数据库、机器学习、C++、人机交互和统计学。",
    items: [
      {
        icon: "work",
        heading: "Beijing Huashun Xin'an Technology",
        role: "Product manager intern · Jun – Sep 2025",
        headingZh: "北京华顺信安科技", roleZh: "产品经理实习生 · 2025年6月–9月",
        bulletsZh: [
          "B2B 网络资产管理产品 FORadar 的客户 IP、域名资产太多，很难区分。我从访谈、问卷、焦点小组和现场反馈中整理需求，拆成资产状态和标签等功能，<b>让用户可以批量打标签、按标签筛选</b>。",
          "用 <b>Axure</b> 做原型，写 PRD（用户问题、流程、边界情况、验收标准，例如可多选批量加标签、同一标签不重复添加）。",
          "跟进需求评审、研发协调、测试和上线验收，把需求从方案推到上线；也参与了 FOEYE 5.0 的优化。",
        ],
        bullets: [
          "FORadar, a B2B network-asset product: customers had so many IP and domain assets they could not tell them apart. From interviews, surveys, focus groups and field feedback I specified asset status and tags, <b>so users could tag assets in batches and filter by tag</b>.",
          "Made the <b>Axure</b> prototype and wrote the PRD: user problem, flow, edge cases and acceptance criteria (tag many assets at once; never add the same tag twice).",
          "Followed it through requirement reviews, engineering coordination, testing and launch acceptance; also contributed to FOEYE 5.0.",
        ],
      },
      {
        icon: "cloud",
        heading: "Yundao Zhizao",
        role: "Product intern · Mar – Jun 2024",
        headingZh: "云道智造", roleZh: "产品实习生 · 2024年3月–6月",
        bulletsZh: [
          '参与伏图 5.0 版本策划，上线 <b>1 个新模块和 14 个新功能</b>；电子散热模块上线后销售增长 <b class="num">32.6%</b>。',
          '用 SQL 分析用户活跃和使用时长，做了团队上线后查看的 Tableau 看板：月活平均增长 <b class="num">41%</b>，平均使用时长 <b class="num">4.7 小时</b>。',
          '做一对一客户访谈，把问题整理给工程师；后续改进期间，投诉率下降 <b class="num">47.5%</b>。',
        ],
        bullets: [
          'Took part in planning Futu 5.0, which shipped <b>1 new module and 14 features</b>; the electronics thermal-management module grew sales <b class="num">32.6%</b> after launch.',
          'Analyzed activity and use time with SQL and built the Tableau dashboards the team checked after launch: monthly active users grew <b class="num">41%</b> on average, average use time <b class="num">4.7 h</b>.',
          'Ran 1:1 customer interviews and summarized the problems for engineers; the follow-up fixes coincided with a <b class="num">47.5%</b> drop in complaint rate.',
        ],
      },
    ],
    note: "Start from real user problems, then prove the impact with data.",
    noteZh: "从真实的用户问题出发，再用数据证明改进的效果。",
  },
  {
    id: "japan",
    place: "Osaka, Japan",
    city: "Osaka",
    year: "2023",
    when: "Mar – Sep 2023",
    keepsake: "sakura",
    keepsakeName: "a cherry blossom",
    placeZh: "大阪，日本", cityZh: "大阪", yearZh: "2023", whenZh: "2023年3月–9月",
    learned: "VR prototyping & accessibility",
    learnedZh: "VR 原型与无障碍设计",
    feet: 6,
    drift: "sakura",
    title: "Osaka University",
    meta: "Sakura Science Exchange Program (JST) · core member",
    titleZh: "大阪大学", metaZh: "樱花科技交流项目（JST）· 核心成员",
    chips: ["VR prototyping", "Unity (C#)", "Audio design", "Accessibility"],
    desc: "A research exchange at Osaka University, supported by the Japan Science and Technology Agency, where our team built a virtual-reality tool for children with autism.",
    descZh: "在大阪大学的一次研究交流，由日本科学技术振兴机构（JST）支持，我们团队为自闭症儿童开发了一个 VR 工具。",
    items: [
      {
        icon: "vr",
        heading: "VR assistive device for children with autism",
        role: "Research project · core member",
        headingZh: "为自闭症儿童设计的 VR 辅助设备", roleZh: "研究项目 · 核心成员",
        bulletsZh: [
          "用 <b>Unity（C#）</b>做碰撞检测，让虚拟物体的每一次触碰都有反馈，帮助孩子保持专注。",
          "通过动态范围压缩、低通滤波和混响，设计了让人平静的音频反馈。",
        ],
        bullets: [
          "Built <b>Unity (C#)</b> collision detection so every touch on a virtual object gave feedback, keeping children engaged.",
          "Designed calming audio feedback with dynamic range compression, low-pass filtering and reverb.",
        ],
      },
    ],
    note: "Designing calm, inclusive experiences for children.",
    noteZh: "为孩子设计平静、包容的体验。",
  },
] as const;

export const intro = {
  heading: "Walk with me through my experiences.",
  headingZh: "跟我走一遍，看看我都经历了什么。",
  stickers: [
    { label: "HCI research in Paris", labelZh: "在巴黎做人机交互研究", tone: "blue" as const },
    { label: "Product work in Beijing", labelZh: "在北京做产品", tone: "butter" as const },
    { label: "VR prototyping in Osaka", labelZh: "在大阪做 VR 原型", tone: "rose" as const },
  ],
  facts: ["3 product roles", "1 VR research project", "2 degrees"],
  factsZh: ["3 段产品工作", "1 个 VR 研究项目", "2 个学位"],
};

/** Every scene shares this background-position; kept as one constant, not per-chapter data. */
export const scenePosition = "center 62%";
