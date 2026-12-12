export const profile = {
  name: { zh: '张诗卓', en: 'Shizhuo Zhang' },
  email: 'clairez.zhang@connect.polyu.hk',
  github: 'https://github.com/Claire0712',
  location: { zh: '中国香港', en: 'Hong Kong' },
  role: { zh: '本科生', en: 'Undergraduate student' },
  affiliation: { zh: '香港理工大学', en: 'The Hong Kong Polytechnic University' },
  bio: {
    zh: '我在香港理工大学就读城市信息学与智慧城市专业，辅修应用数学。',
    en: 'I’m an undergraduate at The Hong Kong Polytechnic University, majoring in Urban Informatics and Smart Cities and minoring in Applied Mathematics.'
  },
  interests: {
    zh: '我希望从事城市计算研究，运用地理空间人工智能（GeoAI）分析遥感影像、街景照片等多模态空间数据，探究城市问题。我也关注城市韧性，尤其是城市如何应对极端高温。',
    en: 'I’d like to pursue research in urban computing, using GeoAI to study urban challenges with multimodal spatial data such as satellite imagery and street-level photos. I’m also interested in urban resilience, especially how cities adapt to extreme heat.'
  },
  keywords: [
    { zh: '城市计算', en: 'Urban Computing' },
    { zh: '地理空间人工智能', en: 'GeoAI' },
    { zh: '遥感', en: 'Remote Sensing' },
    { zh: '城市韧性', en: 'Urban Resilience' }
  ]
};

export const recentWork = [
  {
    kind: 'project',
    title: { zh: '多模态视角下的城市空间', en: 'A multimodal view of urban space' },
    status: { zh: '本科毕业设计', en: 'Final-year project' },
    supervisor: { name: { zh: '李肖', en: 'Dr Xiao Li' }, url: 'https://www.geo-gift-lab.com/people' },
    detail: {
      zh: '我关注街景图像、卫星影像和兴趣点（POI）数据在城市研究中的应用。同时，我也在研究城市空间嵌入（urban embeddings）。',
      en: 'I’m interested in how street-level imagery, satellite imagery, and point-of-interest (POI) data can help us understand cities. I also study urban embeddings.'
    }
  },
  {
    kind: 'submission',
    title: { zh: 'ACL 滚动评审（ARR）', en: 'ACL Rolling Review (ARR)' },
    status: { zh: '已投稿', en: 'Submitted' },
    period: { zh: '2026 年 10 月', en: 'Oct 2026' }
  }
];

export const research = [
  {
    period: { en: 'Apr – Sep 2026', zh: '2026 年 4 月至 9 月' },
    title: { zh: '学生研究助理', en: 'Student Research Assistant' },
    organization: { zh: '北京大学城市规划与设计学院智慧城市实验室', en: 'Smart Cities Lab, School of Urban Planning and Design, Peking University' },
    supervisor: { name: { zh: '张浩然', en: 'Haoran Zhang' }, url: 'https://scholar.google.com/citations?user=gTKerhsAAAAJ' },
    summary: {
      zh: '结合气候数据与电网结构，分析不同地区的极端高温暴露及其对电网韧性的影响。',
      en: 'Combined climate data and power grid maps to study how extreme heat affects grid resilience across regions.'
    },
    manuscript: {
      status: { zh: '在投', en: 'Manuscript submitted' }
    },
    logo: './assets/media/pku-logo.svg'
  },
  {
    period: { en: 'Nov 2025 – Feb 2026', zh: '2025 年 11 月至 2026 年 2 月' },
    title: { zh: '学生研究助理', en: 'Student Research Assistant' },
    organization: { zh: '香港理工大学纺织与服装学院', en: 'School of Fashion and Textiles, The Hong Kong Polytechnic University' },
    supervisor: { name: { zh: '丁玉娟', en: 'Yujuan Ding' }, url: 'https://joanding.github.io/' },
    cardBullets: [
      { zh: '搭建纺织与服装领域的检索增强生成（RAG）问答原型，评估检索与回答质量。', en: 'Built and evaluated a retrieval-augmented question answering system for fashion and textiles.' },
      { zh: '使用 BERT 识别专业实体，整理实体关系并扩充领域知识图谱。', en: 'Implemented BERT-based named entity recognition and annotated relationships for a domain knowledge graph.' }
    ],
    logo: './assets/media/polyu-sft-logo.png'
  }
];

export const projects = [
  {
    period: { en: 'Jul 2026', zh: '2026 年 7 月' },
    title: { zh: '茶园采摘与文旅智能体', en: 'A web agent for tea harvesting and tourism' },
    organization: { zh: '武汉大学遥感信息工程学院', en: 'School of Remote Sensing and Information Engineering, Wuhan University' },
    summary: {
      zh: '为羊楼洞茶农和游客开发双语网页智能体。它结合无人机观测与植被指数，帮助茶农安排采摘地块和路线，也可以为游客规划行程。',
      en: 'I built a bilingual web agent for tea growers and visitors in Yangloudong. It uses drone observations and vegetation indices to help growers prioritize plots and plan harvest routes. Visitors can use it to plan itineraries.'
    },
    website: 'https://claire0712.github.io/Service-Learning/',
    code: 'https://github.com/Claire0712/Service-Learning',
    logo: './assets/media/whu-rsgis-logo.png'
  }
];

const groupProject = { zh: '小组项目', en: 'Group project' };

export const academicWorks = [
  {
    id: 'lsgi3212',
    course: 'LSGI3212',
    type: groupProject,
    title: { zh: 'Bus o’Clock 香港巴士出发时间助手', en: 'Bus o’Clock: Location-Based Bus Departure Advice' },
    abstract: {
      zh: '我们开发了一款面向香港通勤者的安卓应用，根据巴士预计到站时间、步行到站所需时间和预留时间，建议用户何时出发。我负责接入九巴和龙运巴士的数据，实现并测试出发时间计算逻辑，以及检查到站信息是否过期。',
      en: 'Our Android app helps Hong Kong commuters decide when to leave for the bus stop. It combines live arrival estimates with walking time and a personal buffer. I integrated KMB and LWB data and implemented and tested the departure calculations and checks for outdated estimates.'
    },
    previews: ['./assets/coursework/bus-architecture.png', './assets/coursework/bus-ui-comparison.png'],
    pdf: './assets/coursework/lsgi3212-bus-o-clock.pdf',
    website: 'https://claire0712.github.io/bus-o-clock/',
    code: 'https://github.com/Claire0712/bus-o-clock'
  },
  {
    id: 'lsgi3213',
    course: 'LSGI3213',
    type: { zh: '小组项目 · 组长', en: 'Group project · Team lead' },
    title: { zh: 'MATSim 仿真中的道路通行能力、出发时间与交通拥堵', en: 'Capacity, departure scheduling and congestion in MATSim' },
    abstract: {
      zh: '我们在 MATSim 的模拟路网上比较了 2,000 名通勤者在不同情景下的出行表现。基准情景下，早晨平均行程时间为 22.05 分钟。单独提升道路通行能力后，平均行程时间降至 18.60 分钟，错峰出发则降至 15.00 分钟。不过，错峰后约 41% 的模拟通勤者全天出行计划得分有所下降。',
      en: 'We simulated 2,000 commuters on a synthetic network in MATSim. Average morning travel time fell from 22.05 minutes to 18.60 minutes when road capacity increased and to 15.00 minutes when departures were staggered instead. Under staggered departures, about 41% of commuters received lower scores for their daily plans.'
    },
    previews: ['./assets/coursework/network.png', './assets/coursework/links.png'],
    pdf: './assets/coursework/lsgi3213-matsim.pdf',
    code: 'https://github.com/Claire0712/LSGI3213-group-project'
  },
  {
    id: 'lsgi3245',
    course: 'LSGI3245',
    type: groupProject,
    title: { zh: '香港康体设施数据库设计与空间分析', en: 'Geospatial database design and analysis of recreational facilities in Hong Kong' },
    abstract: {
      zh: '我们用 PostgreSQL 和 PostGIS 建立了香港康体设施数据库，将八类设施的 781 条记录与行政区边界和人口数据结合，比较不同地点周边的设施类型以及各区的人均设施供给。东区、葵青区和元朗区的泳池记录数并列最多，按每十万人计算则是湾仔区最高。我负责分析各区的设施多样性，以及羽毛球场与篮球场之间的空间邻近性。',
      en: 'Our team built a PostgreSQL/PostGIS database linking 781 records across eight types of recreational facilities to district boundaries and population data. Eastern, Kwai Tsing and Yuen Long tied for the most swimming pool records, while Wan Chai had the most per 100,000 residents. I analyzed facility diversity across districts and the proximity of badminton courts to basketball courts.'
    },
    previews: ['./assets/coursework/facilities-schema.png', './assets/coursework/facilities-map.png'],
    pdf: './assets/coursework/lsgi3245-group-1.pdf',
    code: 'https://github.com/Claire0712/LSGI3245',
    codeIndex: 'https://github.com/Claire0712/LSGI3245/blob/main/Group_Project/MEMBER_DELIVERABLES.md'
  },
  {
    id: 'lsgi2802',
    course: 'LSGI2802',
    type: { zh: '个人作业 1', en: 'Assignment 1' },
    title: { zh: '香港用电量热敏感性的部门差异', en: 'Sectoral differences in the heat sensitivity of electricity consumption in Hong Kong' },
    abstract: { zh: '结合香港天文台每日气温与政府统计处月度用电数据，分析 2010—2025 年香港不同部门的高温与用电关联。研究使用 192 个月的观测，在控制月份和年份固定效应后比较部门差异，并以 28 个气象站的温度相关网络呈现空间背景。以 24°C 为基准的冷却度日每增加 10 个度日，总用电量和住宅用电量分别关联增加 1.84% 和 3.50%。住宅部门的关联更强；研究结论为统计关联，反馈、适应与用户互动机制仍需进一步检验。', en: 'Using Hong Kong Observatory daily temperatures and Census and Statistics Department monthly electricity data for 2010–2025, this assignment examines sectoral differences in the heat–electricity relationship. Regressions for 192 months control for calendar-month and year effects, while a correlation network of 28 weather stations describes spatial temperature patterns. Ten additional cooling degree-days above 24°C are associated with 1.84% higher total consumption and 3.50% higher residential consumption, with a stronger residential association. Results describe statistical associations; feedback, adaptation, and interactions among users remain mechanisms for further investigation.' },
    preview: './assets/media/lsgi2802-figure1.png',
    previews: ['./assets/media/lsgi2802-figure1.png', './assets/media/lsgi2802-figure2.png'],
    pdf: './LSGI2802_Assignment1/assign1.pdf',
    code: 'https://github.com/Claire0712/LSGI2802_Assignment1'
  },
  {
    id: 'lsgi2802-assignment-2',
    course: 'LSGI2802',
    type: { zh: '个人作业 2', en: 'Assignment 2' },
    title: { zh: '超越 15 分钟门槛，衡量香港基层医疗服务的步行可达性', en: 'Beyond the 15-minute threshold: measuring walking access to primary care in Hong Kong' },
    abstract: {
      zh: '我利用香港三维步行网络，估算从 284 个代表性地点前往 74 处公营基层医疗服务点的步行时间。其中 172 个地点在 15 分钟内无法步行到达任何诊所。结合最近诊所的步行时间和按步行时间衰减的可达性指标，可以进一步区分这些地点的就医便利程度。',
      en: 'I used Hong Kong’s 3D pedestrian network to estimate walking access from 284 locations to 74 public primary care sites. At 172 locations, no clinic was within a 15-minute walk. Comparing travel time to the nearest clinic with a measure that gives closer clinics more weight revealed differences hidden by that cutoff.'
    },
    previews: ['./assets/coursework/access-map.png', './assets/coursework/access-comparison.png'],
    pdf: './assets/coursework/lsgi2802-primary-care.pdf',
    code: 'https://github.com/Claire0712/LSGI2802_Assignment2'
  },
  {
    id: 'lsgi2802-parking',
    course: 'LSGI2802',
    type: groupProject,
    title: { zh: '香港停车位空缺的时间特征、停车场差异与法定用途分区', en: 'Parking Vacancy in Hong Kong: Temporal Patterns, Facility Differences, and Statutory Zoning' },
    abstract: {
      zh: '我们分析了中环、旺角和沙田 13 个停车场的 17,472 条车位记录，比较工作日和周末报告满位的频率。即使在同类法定用途分区内，各停车场的周末变化也不一致。我负责数据采集、清洗与质量核查，并整合小组报告。',
      en: 'We compared how often 13 car parks in Central, Mong Kok and Sha Tin reported no vacancies on weekdays and weekends. Across 17,472 observations, weekend patterns varied even within the same statutory zoning category. I collected, cleaned and checked the data and assembled the group report.'
    },
    previews: ['./assets/coursework/parking-map.png', './assets/coursework/parking-days.png'],
    pdf: './assets/coursework/lsgi2802-parking.pdf'
  },
  {
    id: 'pku-summer-school',
    type: { zh: '北京大学暑期学校', en: 'Peking University Summer School' },
    supervisor: { name: { zh: '秦雪征', en: 'Prof. Xuezheng Qin' }, url: 'https://econ.pku.edu.cn/szdw/zzjs/ybjs/sjjxx/327504.htm' },
    title: { zh: '高温与卫生系统能力：中国门诊服务利用的可复现生态学研究', en: 'When Heat Meets Health-System Capacity: A Reproducible Ecological Study of Outpatient Utilization Across China' },
    abstract: { zh: '使用 2014、2016 与 2018 年中国 31 个省级单元的公开数据，考察暖季 Humidex 与人均门诊量之间的关联是否因滞后医疗服务能力而异。研究整合人口加权 ERA5、WorldPop 与官方卫生统计，结果未发现能力修饰效应的精确证据；结论限定为省级生态关联，而非个体短期效应或资源配置的因果效应。', en: 'Using publicly auditable data for 31 Chinese provincial units in 2014, 2016, and 2018, this reproducible ecological study tests whether the warm-season Humidex–outpatient association differs by lagged health-care capacity. It combines population-weighted ERA5, WorldPop, and official health statistics; the results provide no precise evidence of capacity effect modification and are limited to province-year ecological associations.' },
    preview: './assets/media/pku-figure.png',
    pdf: './PKUcourse/main_副本.pdf',
    code: 'https://github.com/Claire0712/pku-program'
  },
  {
    id: 'lsgi2801-smart-cities',
    course: 'LSGI2801',
    title: { zh: '香港与新加坡智慧城市路径比较：交通、能源与经济', en: 'A Comparative Analysis of Smart City Trajectories: Mobility, Energy, and Economy in Hong Kong and Singapore' },
    abstract: { zh: '本研究从智慧交通、智慧能源与智慧经济三个维度比较香港与新加坡的智慧城市路径。结合时空可视化与普通最小二乘回归，研究讨论动态定价、交通拥堵、经济发展与电动车基础设施之间的关系，并提出兼顾政府主导公平、开放数据标准和市场驱动本地创新的混合治理框架。', en: 'This comparative study examines smart-city trajectories in Hong Kong and Singapore through smart mobility, energy, and economy. Combining spatiotemporal visualisation and OLS regression, it considers dynamic pricing, congestion, economic development, and EV infrastructure, and proposes a hybrid governance framework that combines public equity, open-data standards, and local market innovation.' },
    preview: './assets/media/hk-ev-distribution.png',
    previews: ['./assets/media/hk-ev-distribution.png', './assets/media/sg-ev-distribution.png'],
    pdf: './LSGI2801.pdf'
  },
  {
    id: 'lsgi2801-simulation',
    course: 'LSGI2801',
    title: { zh: '埃博拉传播的时空动力学：局部干预的基于智能体评估', en: 'Spatiotemporal Dynamics of Ebola Transmission: An Agent-Based Evaluation of Localized Interventions' },
    abstract: { zh: '本研究在 NetLogo 中构建空间显式的 SEIHCR 智能体模型，模拟埃博拉传播并评估医院隔离、安全埋葬、疫苗接种及其组合等局部非药物干预。计算实验显示，安全埋葬可有效切断遗体接触传播途径；与适度扩充医疗能力和疫苗接种结合时，可协同降低传播强度和死亡风险。', en: 'This study develops a spatially explicit SEIHCR agent-based model in NetLogo to simulate Ebola transmission and assess localized non-pharmaceutical interventions: hospital isolation, safe burial, vaccination, and their combinations. Experiments show that safe burial effectively removes post-mortem transmission and, combined with moderate health-care expansion and vaccination, can synergistically reduce transmission and mortality.' },
    preview: './assets/media/ebola-interventions.png',
    pdf: './LSGI2801_Assignment.pdf'
  }
];

export const education = [
  {
    period: { en: 'Sep 2024 – Jun 2028 (expected)', zh: '2024 年 9 月至 2028 年 6 月（预计）' },
    school: { zh: '香港理工大学', en: 'The Hong Kong Polytechnic University' },
    title: { zh: '城市信息学与智慧城市理学学士', en: 'BSc in Urban Informatics and Smart Cities' },
    organization: { zh: '建筑及环境学院', en: 'Faculty of Construction and Environment' },
    summary: { zh: '辅修应用数学', en: 'Minor in Applied Mathematics' },
    logo: './assets/media/polyu-logo.svg'
  }
];

export const awards = [
  {
    period: '2024',
    title: { zh: '美国数学邀请赛（AIME）10 分（满分 15 分）', en: 'American Invitational Mathematics Examination (AIME) – 10/15' },
    organization: { zh: '美国数学协会', en: 'Mathematical Association of America' },
    summary: { zh: 'AIME 成绩为 10 分（满分 15 分）。', en: 'Scored 10 out of 15.' }
  },
  {
    period: '2023',
    title: { zh: '美国数学竞赛 AMC 12 全球前 5%', en: 'American Mathematics Competition 12 (AMC 12) – Global Top 5%' },
    organization: { zh: '美国数学协会', en: 'Mathematical Association of America' },
    summary: { zh: '在 AMC 12 中位列全球前 5%。', en: 'Ranked in the global top 5%.' }
  },
  {
    period: '2023',
    title: { zh: '第 22 届中国女子数学奥林匹克 – 三等奖', en: '22nd Chinese Girls’ Mathematical Olympiad – Third Prize' },
    organization: { zh: '中国数学会', en: 'Chinese Mathematical Society' },
    summary: { zh: '获第 22 届中国女子数学奥林匹克三等奖。', en: 'Received Third Prize at the 22nd Chinese Girls’ Mathematical Olympiad.' }
  },
  {
    period: '2023',
    title: { zh: '中国数学奥林匹克贵州赛区 – 二等奖', en: 'Chinese Mathematical Olympiad, Guizhou Division – Second Prize' },
    organization: { zh: '中国数学会', en: 'Chinese Mathematical Society' },
    summary: { zh: '获贵州赛区二等奖。', en: 'Received the Guizhou Division Second Prize.' }
  }
];
