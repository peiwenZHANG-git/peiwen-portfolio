export type Project = {
  id: string;
  title: string;
  subtitle: string;
  /** Chinese versions for the 中 / EN toggle (preview sheet only; the hand-lettered notes stay English) */
  titleZh: string;
  subtitleZh: string;
  descriptionZh: string;
  description: string;
  /** preview-sheet image; empty = "Screenshot pending" placeholder */
  image: string;
  rotation: number;
  href: string;
  rope: "featured" | "smaller";
  imageAlt: string;
  label: string;
  coverSubtitle: string;
  cover?: string;
  /** an extra outside link in the preview sheet, next to "View case study" */
  external?: { href: string; label: string; labelZh: string };
};

export const projects: Project[] = [
  // Added 2026-10-16: first on the top rope (Peiwen's call). Cover: Peiwen-supplied
  // watercolor (1122 x 1402, same as the others).
  {
    id: "ai-work", cover: "/assets/projects/overview-covers/ai-work-cover.webp", label: "AI-Work", coverSubtitle: "Keep the human in control", title: "AI-Work", subtitle: "AI agents · human-in-the-loop", rope: "featured", rotation: 1.2,
    titleZh: "AI-Work", subtitleZh: "AI 智能体 · 人在回路中", descriptionZh: "一个运行在 Windows 本地的助手（42 个 MCP 工具），能操作我自己的邮件、文件、应用和浏览器，设计目标是让我始终掌控它。",
    description: "A local Windows assistant (42 MCP tools) that acts on my own mail, files, apps and browser, designed so that I stay in control.",
    href: "/projects/ai-work", image: "/assets/projects/ai-work/draft-preview.webp", imageAlt: "AI-Work mail page with a generated draft and separate save and send buttons",
    external: { href: "https://github.com/peiwenZHANG-git/AI-Work", label: "GitHub ↗", labelZh: "GitHub ↗" },
  },
  {
    id: "reso", cover: "/assets/projects/overview-covers/reso-cover.webp", label: "Reso", coverSubtitle: "Making tone visible", title: "Reso", subtitle: "caption design · evaluation", rope: "featured", rotation: -1.8,
    titleZh: "Reso", subtitleZh: "字幕设计 · 评估", descriptionZh: "通过原型、一次以听人作为代理用户的评估，以及基于证据的迭代，探索带情绪的字幕。",
    description: "Exploring emotional captions through prototypes, a hearing-proxy evaluation, and evidence-based iteration.",
    href: "/projects/reso", image: "/assets/projects/reso/working-prototype.webp", imageAlt: "Reso caption interface with emotion cues",
  },
  {
    id: "arm-swing", cover: "/assets/projects/overview-covers/arm-swing-cover.webp", label: "Arm-Swing VR", coverSubtitle: "Move to travel", title: "Arm-Swing VR Locomotion", subtitle: "body movement → virtual travel", rope: "featured", rotation: 1.4,
    titleZh: "摆臂式 VR 移动", subtitleZh: "身体动作 → 虚拟移动", descriptionZh: "把手柄的摆动和头显的朝向，映射成 VR 里连续的三维移动。",
    description: "Mapping controller movement and headset direction into continuous three-dimensional VR travel.",
    href: "/projects/arm-swing-vr-locomotion", image: "/assets/projects/arm-swing-vr-locomotion/gameplay-flight.webp", imageAlt: "Arm-swing VR locomotion gameplay in flight",
  },
  // Added 2026-10-21: 4th on the top rope, after Arm-Swing (both are "the body drives
  // the XR experience"). Cover: Peiwen-supplied watercolor (1122 x 1402, same as the others).
  {
    id: "chaserun", cover: "/assets/projects/overview-covers/chaserun-cover.webp", label: "ChaseRun", coverSubtitle: "Make the run the workout", title: "ChaseRun", subtitle: "AR fitness · concept film", rope: "featured", rotation: 1.5,
    titleZh: "ChaseRun", subtitleZh: "AR 健身 · 概念影片", descriptionZh: "一款为 AR 眼镜设计的健身追逐游戏概念：你在原地跑、跳、蹲，虚拟赛道朝你移动，你追的是一只偷走你金币的懒幽灵。用 60 秒预演影片呈现。",
    description: "An AR-glasses fitness game concept: jog, jump and squat in place while the track moves toward you, chasing a ghost that stole your coins. Shown as a 60-second previsualization film.",
    href: "/projects/chaserun", image: "/assets/projects/chaserun/go.webp", imageAlt: "ChaseRun film frame: the ghost waits ahead on a cyan track laid over a real corridor, with the word GO!",
  },
  {
    id: "tangram", cover: "/assets/projects/overview-covers/tangram-cover.webp", label: "Tangram", coverSubtitle: "Connect · print · play", title: "Tangram", subtitle: "make · connect · play", rope: "featured", rotation: -1.1,
    titleZh: "七巧板", subtitleZh: "制作 · 连接 · 玩", descriptionZh: "通过连接件实验、实物测试和反复打样，搭出一套模块化的七巧板系统。",
    description: "Building a modular Tangram system through connector experiments, physical tests, and fabrication iteration.",
    href: "/projects/tangram", image: "/assets/projects/tangram/final-exhibition.webp", imageAlt: "Physical Tangram installation at the exhibition",
  },
  {
    id: "music-vr", cover: "/assets/projects/overview-covers/music-vr-cover.webp", label: "Music VR", coverSubtitle: "See · hear · feel", title: "Multi-Sensory Music VR", subtitle: "blocks · rhythm · feedback", rope: "featured", rotation: 1.7,
    titleZh: "多感官音乐 VR", subtitleZh: "方块 · 节奏 · 反馈", descriptionZh: "一个 VR 音乐原型：音符方块和移动的扫描线，连着声音、粒子和手柄震动。",
    description: "A VR music prototype connecting note blocks and a moving scanner to audio, particles, and controller haptics.",
    href: "/projects/multi-sensory-music-vr", image: "/assets/projects/multi-sensory-music-vr/hero-sequencer.webp", imageAlt: "VR sequencer with note blocks and scanner",
  },
  {
    id: "maze", cover: "/assets/projects/overview-covers/maze-cover.webp", label: "Maze of Wishes", coverSubtitle: "Tilt to find the way", title: "Maze of Wishes", subtitle: "phone tilt → maze movement", rope: "featured", rotation: -.8,
    titleZh: "愿望迷宫", subtitleZh: "倾斜手机 → 迷宫里移动", descriptionZh: "通过传感器映射、校准和碰撞处理，把手机的倾斜变成一个能玩的 Java 迷宫。",
    description: "Turning phone tilt into a playable Java maze through sensor mapping, calibration, and collision handling.",
    href: "/projects/maze-of-wishes", image: "/assets/projects/maze-of-wishes/gameplay-overview.webp", imageAlt: "Maze of Wishes game scene",
  },
  // Added 2026-11-24: 8th on the top rope, after Maze of Wishes (Peiwen's call to hang it there;
  // the position is easy to move). Cover: Peiwen-supplied watercolor (1122 x 1402, same as the others).
  {
    id: "visual-search", cover: "/assets/projects/overview-covers/visual-search-cover.webp", label: "Visual Search", coverSubtitle: "Does the crowd matter?", title: "Visual Search Experiment", subtitle: "preattentive search · experiment", rope: "featured", rotation: -1.3,
    titleZh: "视觉搜索实验", subtitleZh: "前注意搜索 · 实验", descriptionZh: "一个被试内实验：亮度对比、加边框，或两者叠加，能不能让人一眼找到目标，不管屏幕上有多少个物体。我负责实验设计、数据分析和报告撰写。",
    description: "A within-subject experiment on whether contrast, an added border, or both let people find a target at a glance, however many items are on screen. I designed the experiment, analysed the data and wrote the report.",
    href: "/projects/visual-search", image: "/assets/projects/visual-search/conditions.webp", imageAlt: "Nine experimental displays of grey squares: contrast, addition, and both, at 9, 25 and 49 items",
  },
  {
    id: "flight", cover: "/assets/projects/overview-covers/flight-cover.webp", label: "Flight Booking", coverSubtitle: "A clearer journey", title: "Flight Booking Experience", subtitle: "a clearer journey", rope: "smaller", rotation: -1.7,
    titleZh: "机票预订体验", subtitleZh: "一段更清楚的旅程", descriptionZh: "把 Story Interview（故事访谈）里拆解出的问题，转化成更清楚的手机订票和行程流程。",
    description: "Translating Story Interview breakdowns into clearer mobile booking and itinerary flows.",
    href: "/projects/flight-booking", image: "/assets/projects/flight-booking/itinerary-overview.webp", imageAlt: "Mobile flight itinerary prototype",
  },
  {
    id: "chess", cover: "/assets/projects/overview-covers/chess-cover.webp", label: "Chess", coverSubtitle: "Play · learn · reflect", title: "Chess", subtitle: "why do you play?", rope: "smaller", rotation: 1.2,
    titleZh: "国际象棋", subtitleZh: "你为什么下棋？", descriptionZh: "一个为期一周的 HCI 概念设计，围绕“人们为什么来下棋”来设计下棋体验。",
    description: "A one-week HCI concept that shapes a chess experience around why people come to play.",
    href: "/projects/chess", image: "/assets/projects/chess/main.webp", imageAlt: "Intent-first chess prototype screen",
  },
  {
    id: "zoo", cover: "/assets/projects/overview-covers/zoo-cover.webp", label: "ZOO Organizer", coverSubtitle: "Print · fit · organize", title: "ZOO Desk Organizer", subtitle: "a small desk ecosystem", rope: "smaller", rotation: -1.3,
    titleZh: "ZOO 桌面收纳", subtitleZh: "一个小小的桌面生态", descriptionZh: "通过 CAD、3D 打印和实物原型，探索一套以动物为灵感的桌面收纳。",
    description: "Exploring an animal-inspired desk organizer through CAD, 3D printing, and physical prototypes.",
    href: "/projects/zoo-desk-organizer", image: "/assets/projects/zoo-desk-organizer/final-system.webp", imageAlt: "Physical animal-inspired ZOO desk organizer",
  },
  // Added 2026-12-16 (Serious Game, with Sharon Awanbor): last on the lower rope (Peiwen's call).
  // Cover: Peiwen-supplied watercolor (1122 x 1402, same as the others), 2026-12-16.
  {
    id: "code-island", cover: "/assets/projects/overview-covers/code-island-cover.webp", label: "Code Island", coverSubtitle: "Code to help", title: "Code Island", subtitle: "a Python game for kids", rope: "smaller", rotation: 1.4,
    titleZh: "Code Island", subtitleZh: "给孩子的 Python 小游戏", descriptionZh: "一款 Unity 严肃游戏：8–12 岁的孩子用积木拼小程序，帮岛上的邻居干活，学会循环、条件和函数。",
    description: "A Unity serious game where children aged 8–12 build small block programs to help island neighbours, learning loops, conditions and functions.",
    href: "/projects/code-island", image: "/assets/projects/code-island/level1-repeat.webp", imageAlt: "Code Island Level 1: Fox waters a row of flowers with a repeat loop",
  },
  // Added 2026-12-16 (Foundations of Knowledge Graph, with Maria Boussenah and Moizza Azhar):
  // after Code Island on the lower rope (Peiwen's call). Cover: Peiwen-supplied watercolor (1122 x 1402).
  {
    id: "linked-data-llms", cover: "/assets/projects/overview-covers/linked-data-llms-cover.webp", label: "Linked Data × LLM", coverSubtitle: "Facts, then words", title: "Linked Data and LLMs", subtitle: "SPARQL · OWL · ChatGPT", rope: "smaller", rotation: -1.4,
    titleZh: "Linked Data 与大模型", subtitleZh: "SPARQL · OWL · ChatGPT", descriptionZh: "知识图谱课程项目：比较只用 ChatGPT、只用 Linked Data 和两者结合回答复杂问题的效果，并在 Protégé 里做了考试规则本体。",
    description: "A knowledge-graph course project comparing ChatGPT alone, Linked Data alone and a hybrid on complex questions, plus an exam-regulation ontology in Protégé.",
    href: "/projects/linked-data-llms", image: "/assets/projects/linked-data-llms/q1-hybrid.webp", imageAlt: "Slide comparing ChatGPT's protein candidates with UniProt evidence",
  },
];
