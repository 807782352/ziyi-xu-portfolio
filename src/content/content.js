// All site copy lives here, in English (en) and Chinese (zh).
// Projects / case studies are in ./projects.js.

const EXPERIENCE_LOGOS = {
  zte: "/icons/milestones/zte.svg",
  bmo: "/icons/milestones/bmo.svg",
  yuanquan: "/icons/milestones/nanjing-yuanquan.jpg",
  outlier: "/icons/milestones/outlier.jpg",
  google: "/icons/milestones/google.png",
  robomaster: "/icons/milestones/robomaster.png",
  uoft: "/icons/milestones/uoft.svg",
  waterloo: "/icons/milestones/waterloo.webp",
  mcmaster: "/icons/milestones/mcmaster.webp",
};

export const EMAIL = "kyrie807782352@gmail.com";

export const SOCIAL = {
  github: "https://github.com/807782352",
  linkedin: "https://www.linkedin.com/in/ziyi-xu/",
};

const en = {
  meta: {
    title: "Ziyi Xu — Software, Data & AI",
    description:
      "Software engineer with a data science background: backend systems, software testing, predictive modeling and LLM applications.",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchTo: "中文",
    switchLabel: "切换到中文",
  },
  hero: {
    eyebrow: "Software · Data · AI",
    titleLead: "Software, data",
    titleAccent: "& AI.",
    subtitle:
      "I'm Ziyi Xu, a software engineer with a data science toolkit. I currently work as a software test engineer for wired routers at ZTE in Nanjing, and I hold a Master of Management Analytics from the Rotman School of Management, University of Toronto. My work spans backend systems, software quality, predictive modeling and LLM applications.",
    ctaPrimary: "View case studies",
    ctaSecondary: "Get in touch",
    stats: [
      { value: "4.5M+", label: "customers in the CLV model I built with BMO" },
      { value: "3", label: "LLMs benchmarked for a production support agent" },
      { value: "91/100", label: "GPA, MEng Electrical & Computer Eng., Waterloo" },
      { value: "Google", label: "software engineering internship" },
    ],
    photoAlt: "Portrait of Ziyi Xu",
  },
  about: {
    label: "About",
    title: "From building systems to modeling the data inside them.",
    paragraphs: [
      "My path into analytics started in engineering. I studied Mechatronics Engineering at McMaster University, then earned a Master's in Electrical and Computer Engineering at the University of Waterloo — a strong foundation in mathematics, algorithms and system design.",
      "I then worked as a software developer, building backend systems in Java and JavaScript. While building a CRM system for my aunt's restaurant, I realised how much every business decision depends on data, and I became more curious about the patterns inside the data than the system around it.",
      "That led me to the MMA program at the University of Toronto, where I built customer lifetime value and persona segmentation models with BMO's marketing team, and to an LLM engineering role where I helped build a customer support agent.",
      "Outside of work I play badminton, chess and basketball, and follow esports. I enjoy games of strategy — and that mindset shapes how I approach problems.",
    ],
    photoAlt: "Ziyi Xu",
  },
  experience: {
    label: "Experience",
    title: "Where I've worked",
    educationTitle: "Education",
    items: [
      {
        logo: EXPERIENCE_LOGOS.zte,
        org: "ZTE Corporation",
        role: "Software Test Engineer — Wired Routers",
        period: "Dec 2026 – Present",
        location: "Nanjing, China",
        bullets: ["Software testing for ZTE's wired router products."],
      },
      {
        logo: EXPERIENCE_LOGOS.bmo,
        org: "BMO Bank of Montreal",
        role: "Data Science Practicum — Marketing",
        period: "Jan 2026 – Jun 2026",
        location: "Toronto, Canada",
        bullets: [
          "Built a 12-month forward revenue forecasting framework for 4.5M+ U.S. customers from a 36-month analytical dataset with engineered behavioural features.",
          "Compared Lasso, Random Forest and XGBoost with tenure-based segmentation and expanding-window validation to stabilise predictions across lifecycle stages.",
          "Used clustering to identify high-return customer personas and designed a pre-campaign ROI simulation to guide marketing prioritisation.",
        ],
        caseStudy: "bmo-clv",
      },
      {
        logo: EXPERIENCE_LOGOS.yuanquan,
        org: "Nanjing Yuanquan Software Technology",
        role: "LLM Engineer (part-time)",
        period: "Feb 2025 – Jun 2025",
        location: "Nanjing, China",
        bullets: [
          "Built a 24/7 AI customer support chatbot in a team of three, designing prompt flows and tuning configurations in Dify across GPT, DeepSeek and Claude.",
          "Integrated a RAG pipeline over the company knowledge base for context-aware answers, plus sentiment classification to adapt response tone.",
          "Evaluated prototypes on accuracy, latency and response quality to select deployment-ready configurations.",
        ],
        caseStudy: "llm-support-agent",
      },
      {
        logo: EXPERIENCE_LOGOS.outlier,
        org: "Outlier",
        role: "AI Response Evaluator (part-time)",
        period: "Apr 2024 – Feb 2025",
        location: "Remote",
        bullets: [
          "Ranked and evaluated responses from AI models for quality and relevance, and fact-checked generated text for accuracy.",
        ],
      },
      {
        logo: EXPERIENCE_LOGOS.google,
        org: "Google",
        role: "Software Engineering Intern",
        period: "Jun 2022 – Jul 2022",
        location: "Remote",
        bullets: [
          "Optimised a Java rewards-system backend by adding a Redis caching layer to speed up user retrieval, handling cache penetration and cache breakdown risks.",
        ],
      },
      {
        logo: EXPERIENCE_LOGOS.robomaster,
        org: "McMaster RoboMaster Team",
        role: "Computer Vision Developer",
        period: "Sep 2020 – Aug 2021",
        location: "Hamilton, Canada",
        bullets: [
          "Engineered OpenCV algorithms in Python for colour detection, LED-bar isolation and number recognition on armour plates.",
          "Represented McMaster University at the RoboMaster 2021 robotics competition.",
        ],
      },
    ],
    education: [
      {
        logo: EXPERIENCE_LOGOS.uoft,
        org: "University of Toronto — Rotman School of Management",
        role: "Master of Management Analytics (MMA)",
        period: "",
        note: "Practicum with BMO Marketing.",
      },
      {
        logo: EXPERIENCE_LOGOS.waterloo,
        org: "University of Waterloo",
        role: "MEng, Electrical and Computer Engineering",
        period: "Sep 2021 – Oct 2022",
        note: "GPA 91/100. Focus on software and machine learning.",
      },
      {
        logo: EXPERIENCE_LOGOS.mcmaster,
        org: "McMaster University",
        role: "BEng, Mechatronics Engineering",
        period: "Sep 2017 – Jun 2021",
        note: "GPA 10.42/12. McMaster Honour Award (Level III), Dean's Honour List.",
      },
    ],
  },
  projects: {
    label: "Projects",
    title: "Selected work",
    subtitle:
      "Two case studies in data science and AI, followed by software engineering projects.",
    caseStudies: "Case studies",
    engineering: "Engineering projects",
    readCaseStudy: "Read case study",
    code: "Code",
    demo: "Live demo",
    video: "Video",
  },
  caseStudy: {
    back: "Back to projects",
    role: "My role",
    period: "Timeline",
    org: "Organisation",
    context: "The problem",
    approach: "What I did",
    outcome: "Outcome",
    stack: "Tools & methods",
    next: "Next case study",
    notFound: "That case study doesn't exist.",
  },
  skills: {
    label: "Skills",
    title: "Toolkit",
    groups: [
      {
        name: "Machine learning",
        items: ["Python", "scikit-learn", "XGBoost", "Random Forest", "Lasso", "Clustering", "PyTorch", "TensorFlow"],
      },
      {
        name: "Data & analytics",
        items: ["SQL", "MySQL", "Pandas", "NumPy", "Matplotlib", "Power BI", "Excel"],
      },
      {
        name: "LLM & AI applications",
        items: ["RAG", "Prompt engineering", "Dify", "GPT", "DeepSeek", "Claude", "Sentiment classification"],
      },
      {
        name: "Software engineering",
        items: ["Java", "Spring Boot", "JavaScript", "TypeScript", "React", "Redis", "Docker", "AWS", "Git", "C++"],
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Let's work together.",
    subtitle:
      "Software, testing, data or AI — I'm always happy to connect. Email is the fastest way to reach me, or leave a message here.",
    location: "Nanjing, China",
    form: {
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone (optional)",
      message: "Your message",
      send: "Send message",
      sending: "Sending…",
      sent: "Sent",
      retry: "Try again",
      success: "Thanks — your message is on its way. I'll get back to you soon.",
      error: "Something went wrong. Please try again, or email me directly.",
    },
  },
  footer: {
    rights: "Ziyi Xu. All rights reserved.",
    backToTop: "Back to top",
  },
};

const zh = {
  meta: {
    title: "Ziyi Xu — 软件、数据与 AI",
    description:
      "具备数据科学背景的软件工程师：后端开发、软件测试、预测建模与大模型应用。",
  },
  nav: {
    about: "关于",
    experience: "经历",
    projects: "项目",
    skills: "技能",
    contact: "联系",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    switchTo: "EN",
    switchLabel: "Switch to English",
  },
  hero: {
    eyebrow: "软件 · 数据 · AI",
    titleLead: "软件、数据",
    titleAccent: "与 AI。",
    subtitle:
      "我是 Ziyi Xu，一名具备数据科学能力的软件工程师。目前在南京中兴通讯担任有线路由软件测试工程师，毕业于多伦多大学罗特曼管理学院管理分析硕士（MMA）项目。我的经历覆盖后端开发、软件质量、预测建模和大模型应用。",
    ctaPrimary: "查看案例",
    ctaSecondary: "联系我",
    stats: [
      { value: "4.5M+", label: "与 BMO 合作搭建的 CLV 模型覆盖客户数" },
      { value: "3", label: "为客服智能体评测的大模型数量" },
      { value: "91/100", label: "滑铁卢大学电子与计算机工程硕士 GPA" },
      { value: "Google", label: "软件工程实习" },
    ],
    photoAlt: "Ziyi Xu 的照片",
  },
  about: {
    label: "关于我",
    title: "从搭建系统，到读懂系统里的数据。",
    paragraphs: [
      "我的分析之路始于工程。本科在麦克马斯特大学读机电一体化工程，之后在滑铁卢大学获得电子与计算机工程硕士学位，打下了扎实的数学、算法和系统设计基础。",
      "毕业后我做过软件开发，用 Java 和 JavaScript 搭建后端系统。在为亲戚的餐厅开发 CRM 系统时，我意识到每一个商业决策都离不开数据——比起系统本身，我开始对数据里隐藏的规律更感兴趣。",
      "于是我进入多伦多大学 MMA 项目，与 BMO 市场团队合作搭建客户终身价值（CLV）和用户画像分群模型；也曾担任大模型工程师，参与开发智能客服系统。",
      "工作之外，我喜欢羽毛球、国际象棋、篮球，也关注电竞。我享受策略类的游戏，这种思维方式也影响着我解决问题的方式。",
    ],
    photoAlt: "Ziyi Xu",
  },
  experience: {
    label: "经历",
    title: "工作经历",
    educationTitle: "教育背景",
    items: [
      {
        logo: EXPERIENCE_LOGOS.zte,
        org: "中兴通讯",
        role: "软件测试工程师（有线路由）",
        period: "2026.12 – 至今",
        location: "中国 南京",
        bullets: ["负责中兴通讯有线路由器产品的软件测试。"],
      },
      {
        logo: EXPERIENCE_LOGOS.bmo,
        org: "BMO 蒙特利尔银行",
        role: "数据科学实践项目 — 市场部",
        period: "2026.01 – 2026.06",
        location: "加拿大 多伦多",
        bullets: [
          "基于 36 个月的分析数据集和行为特征工程，为 450 万+ 美国客户搭建未来 12 个月收入预测框架。",
          "对比 Lasso、随机森林和 XGBoost，结合按客户年限分群与扩展窗口验证，提升了不同生命周期阶段的预测稳定性。",
          "用聚类识别高回报客户画像，并设计营销活动前的 ROI 模拟框架，辅助营销优先级决策。",
        ],
        caseStudy: "bmo-clv",
      },
      {
        logo: EXPERIENCE_LOGOS.yuanquan,
        org: "南京元泉软件科技有限公司",
        role: "大模型工程师（兼职）",
        period: "2025.02 – 2025.06",
        location: "中国 南京",
        bullets: [
          "三人团队开发 7×24 小时 AI 智能客服；在 Dify 中设计提示词流程并调优配置，覆盖 GPT、DeepSeek 和 Claude。",
          "接入基于公司知识库的 RAG 检索增强流程，实现结合上下文的回答，并加入情感分类以动态调整回复语气。",
          "从准确率、延迟和回复质量三个维度评估原型，筛选出可上线的配置方案。",
        ],
        caseStudy: "llm-support-agent",
      },
      {
        logo: EXPERIENCE_LOGOS.outlier,
        org: "Outlier",
        role: "AI 回复评估员（兼职）",
        period: "2024.04 – 2025.02",
        location: "远程",
        bullets: ["评估并排序 AI 模型生成的回复质量与相关性，核查生成内容的事实准确性。"],
      },
      {
        logo: EXPERIENCE_LOGOS.google,
        org: "Google",
        role: "软件工程实习生",
        period: "2022.06 – 2022.07",
        location: "远程",
        bullets: [
          "为基于 Java 的奖励系统后端引入 Redis 缓存层以提升用户查询速度，并处理缓存穿透与缓存击穿等风险。",
        ],
      },
      {
        logo: EXPERIENCE_LOGOS.robomaster,
        org: "麦克马斯特大学 RoboMaster 战队",
        role: "计算机视觉开发",
        period: "2020.09 – 2021.08",
        location: "加拿大 汉密尔顿",
        bullets: [
          "用 Python 和 OpenCV 开发装甲板的颜色识别、灯条提取与数字识别算法。",
          "代表麦克马斯特大学参加 RoboMaster 2021 机器人大赛。",
        ],
      },
    ],
    education: [
      {
        logo: EXPERIENCE_LOGOS.uoft,
        org: "多伦多大学 罗特曼管理学院",
        role: "管理分析硕士（MMA）",
        period: "",
        note: "与 BMO 市场部合作完成实践项目。",
      },
      {
        logo: EXPERIENCE_LOGOS.waterloo,
        org: "滑铁卢大学",
        role: "电子与计算机工程 工程硕士（MEng）",
        period: "2021.09 – 2022.10",
        note: "GPA 91/100，方向为软件与机器学习。",
      },
      {
        logo: EXPERIENCE_LOGOS.mcmaster,
        org: "麦克马斯特大学",
        role: "机电一体化工程 工学学士（BEng）",
        period: "2017.09 – 2021.06",
        note: "GPA 10.42/12，获 McMaster Honour Award（Level III）及院长荣誉榜。",
      },
    ],
  },
  projects: {
    label: "项目",
    title: "精选作品",
    subtitle: "两个数据科学与 AI 方向的案例，以及软件工程项目。",
    caseStudies: "案例研究",
    engineering: "工程项目",
    readCaseStudy: "阅读案例",
    code: "代码",
    demo: "在线演示",
    video: "视频",
  },
  caseStudy: {
    back: "返回项目",
    role: "我的角色",
    period: "时间",
    org: "机构",
    context: "问题背景",
    approach: "我做了什么",
    outcome: "成果",
    stack: "工具与方法",
    next: "下一个案例",
    notFound: "找不到这个案例。",
  },
  skills: {
    label: "技能",
    title: "技能栈",
    groups: [
      {
        name: "机器学习",
        items: ["Python", "scikit-learn", "XGBoost", "随机森林", "Lasso", "聚类", "PyTorch", "TensorFlow"],
      },
      {
        name: "数据分析",
        items: ["SQL", "MySQL", "Pandas", "NumPy", "Matplotlib", "Power BI", "Excel"],
      },
      {
        name: "大模型与 AI 应用",
        items: ["RAG", "提示词工程", "Dify", "GPT", "DeepSeek", "Claude", "情感分类"],
      },
      {
        name: "软件工程",
        items: ["Java", "Spring Boot", "JavaScript", "TypeScript", "React", "Redis", "Docker", "AWS", "Git", "C++"],
      },
    ],
  },
  contact: {
    label: "联系",
    title: "期待与你合作。",
    subtitle: "软件开发、测试、数据还是 AI，都欢迎交流。邮件是最快的联系方式，也可以直接在这里留言。",
    location: "中国 南京",
    form: {
      firstName: "名",
      lastName: "姓",
      email: "邮箱",
      phone: "电话（选填）",
      message: "留言内容",
      send: "发送留言",
      sending: "发送中…",
      sent: "已发送",
      retry: "重试",
      success: "谢谢！留言已发送，我会尽快回复你。",
      error: "发送失败，请稍后重试，或直接给我发邮件。",
    },
  },
  footer: {
    rights: "Ziyi Xu 版权所有。",
    backToTop: "回到顶部",
  },
};

export const CONTENT = { en, zh };
