// Case studies (featured) get their own page at /projects/:slug.
// Engineering projects are shown as cards with links.

export const CASE_STUDIES = [
  {
    slug: "bmo-clv",
    cover: { metric: "4.5M+", accent: "from-orange-500/30 via-amber-400/10" },
    stack: ["Python", "Lasso", "Random Forest", "XGBoost", "Clustering", "Expanding-window validation"],
    en: {
      title: "Customer lifetime value & persona segmentation",
      org: "BMO Bank of Montreal — Marketing",
      period: "Jan 2026 – Jun 2026",
      role: "Data scientist on an MMA practicum team",
      summary:
        "A 12-month forward revenue forecast for 4.5M+ U.S. customers, plus personas and an ROI simulator to decide where marketing dollars go.",
      metricLabel: "customers modeled",
      context: [
        "BMO's marketing team wanted to move toward value-based marketing: spending more on the customers who will generate the most value, not just the ones who look active today.",
        "That needs two things — a reliable forecast of each customer's future revenue, and a way to group customers into personas the marketing team can actually act on.",
      ],
      approach: [
        "Constructed a 36-month analytical dataset for 4.5M+ U.S. customers and engineered behavioural features from it.",
        "Built a 12-month forward revenue forecasting framework, comparing Lasso, Random Forest and XGBoost.",
        "Segmented customers by tenure and used expanding-window validation, so the models were tested the way they would be used — predicting forward in time.",
        "Applied clustering to identify high-return customer personas.",
        "Designed a pre-campaign ROI simulation framework so campaigns can be compared before any money is spent.",
      ],
      outcome: [
        "More stable predictions across customer lifecycle stages than a single global model.",
        "A set of high-return personas that connects model output to marketing language.",
        "A simulation framework that turns forecasts into campaign prioritisation decisions.",
      ],
    },
    zh: {
      title: "客户终身价值（CLV）与用户画像分群",
      org: "BMO 蒙特利尔银行 — 市场部",
      period: "2026.01 – 2026.06",
      role: "MMA 实践项目团队中的数据科学家",
      summary: "为 450 万+ 美国客户预测未来 12 个月收入，并通过用户画像和 ROI 模拟器决定营销预算投向哪里。",
      metricLabel: "建模客户数",
      context: [
        "BMO 市场团队希望转向“基于价值的营销”：把预算更多投给未来能创造最大价值的客户，而不只是眼下看起来活跃的客户。",
        "这需要两样东西：可靠的单客户未来收入预测，以及市场团队能直接落地使用的客户画像分群。",
      ],
      approach: [
        "为 450 万+ 美国客户构建 36 个月的分析数据集，并从中构造行为特征。",
        "搭建未来 12 个月收入预测框架，对比 Lasso、随机森林和 XGBoost。",
        "按客户年限分群，并采用扩展窗口验证，让模型的检验方式与实际使用方式一致——向未来预测。",
        "用聚类方法识别高回报客户画像。",
        "设计营销活动前的 ROI 模拟框架，在投入预算之前就能比较不同活动方案。",
      ],
      outcome: [
        "相比单一全局模型，各生命周期阶段的预测更加稳定。",
        "得到一组高回报客户画像，把模型结果转化为市场团队听得懂的语言。",
        "模拟框架把预测结果转化为营销活动的优先级决策。",
      ],
    },
  },
  {
    slug: "llm-support-agent",
    cover: { metric: "24/7", accent: "from-sky-500/25 via-indigo-400/10" },
    stack: ["Dify", "RAG", "Prompt engineering", "GPT", "DeepSeek", "Claude", "Sentiment classification"],
    en: {
      title: "LLM customer support agent",
      org: "Nanjing Yuanquan Software Technology",
      period: "Feb 2025 – Jun 2025",
      role: "LLM engineer in a team of three",
      summary:
        "A round-the-clock AI support agent that answers from the company knowledge base and adapts its tone to the customer's mood.",
      metricLabel: "automated support",
      context: [
        "The company wanted customer inquiries answered around the clock without growing the support team.",
        "A generic chatbot wasn't enough: answers had to come from the company's own knowledge base, and the tone had to fit customers who are often frustrated.",
      ],
      approach: [
        "Designed prompt flows and tuned configurations in Dify, working across GPT, DeepSeek and Claude.",
        "Integrated a retrieval-augmented generation (RAG) pipeline over the company knowledge base for context-aware answers.",
        "Added sentiment classification so the agent adjusts its response tone dynamically.",
        "Evaluated prototypes on accuracy, latency and response quality.",
      ],
      outcome: [
        "Identified deployment-ready model and prompt configurations backed by a consistent evaluation.",
        "An agent that automates routine inquiries with answers grounded in company information.",
      ],
    },
    zh: {
      title: "大模型智能客服",
      org: "南京元泉软件科技有限公司",
      period: "2025.02 – 2025.06",
      role: "三人团队中的大模型工程师",
      summary: "一个 7×24 小时在线的 AI 客服：基于公司知识库作答，并根据客户情绪调整语气。",
      metricLabel: "自动化客服",
      context: [
        "公司希望在不扩充客服团队的情况下，全天候响应客户咨询。",
        "普通聊天机器人不够用：回答必须基于公司自己的知识库，语气也要照顾到常常带着情绪的客户。",
      ],
      approach: [
        "在 Dify 中设计提示词流程、调优配置，覆盖 GPT、DeepSeek 和 Claude 多个模型。",
        "接入基于公司知识库的 RAG 检索增强生成流程，实现结合上下文的回答。",
        "加入情感分类，让智能体动态调整回复语气。",
        "从准确率、延迟和回复质量三个维度评估各个原型。",
      ],
      outcome: [
        "基于统一的评估标准，筛选出可上线的模型与提示词配置。",
        "智能体能自动处理常见咨询，回答有公司资料作为依据。",
      ],
    },
  },
];

export const ENGINEERING_PROJECTS = [
  {
    id: "tripedia",
    image: "/images/project-tripedia.webp",
    tags: ["React", "Spring Boot", "MySQL", "AWS EC2"],
    repo: "https://github.com/807782352/Codes_Projects/tree/main/Tripedia-main",
    en: {
      title: "Tripedia",
      summary:
        "A community travel site built by a team of six in a four-month agile cycle: React front end, Spring Boot back end, hosted on AWS EC2.",
    },
    zh: {
      title: "Tripedia 旅行社区",
      summary: "六人团队在四个月敏捷周期内完成的旅行社区网站：React 前端 + Spring Boot 后端，部署在 AWS EC2。",
    },
  },
  {
    id: "epiceats",
    image: "/images/project-epiceats.webp",
    tags: ["React", "Material UI", "Spring Boot", "PostgreSQL", "Docker"],
    repo: "https://github.com/807782352/epic-eats",
    en: {
      title: "EpicEats",
      summary:
        "A responsive restaurant website with a content management system, built end-to-end on my own.",
    },
    zh: {
      title: "EpicEats 餐厅网站",
      summary: "独立开发的响应式餐厅网站及内容管理后台，从前端到后端全栈完成。",
    },
  },
  {
    id: "covid-tracker",
    image: "/images/project-covid-tracker.webp",
    tags: ["React", "Leaflet", "Material UI"],
    repo: "https://github.com/807782352/mec-covid-tracker-restored",
    demo: "https://mec-covid-tracker-restored.vercel.app/",
    en: {
      title: "MEC COVID Tracker",
      summary:
        "Real-time global COVID dashboard with maps and tables. A restoration of our second-prize project at the MEC competition.",
    },
    zh: {
      title: "MEC 全球疫情追踪",
      summary: "实时展示全球疫情数据的地图与表格看板，复刻自我们在 MEC 竞赛中获得二等奖的项目。",
    },
  },
  {
    id: "hmsd",
    image: "/images/project-hmsd.webp",
    tags: ["Python", "Arduino C++", "MySQL", "Tkinter"],
    repo: "https://github.com/807782352/Codes_Projects/tree/main/capstone_HMSD",
    video: "https://www.youtube.com/watch?v=iIK4KwtpoCI",
    en: {
      title: "Hand Motion Supporting Device",
      summary:
        "Capstone: a sensor-equipped rehabilitation glove with adjustable speed and force, controlled from a Python interface over serial.",
    },
    zh: {
      title: "手部康复辅助手套",
      summary: "毕业设计：带传感器的康复训练手套，可调节速度与力度，通过 Python 界面经串口控制 Arduino。",
    },
  },
];
