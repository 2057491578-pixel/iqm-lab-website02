const canvas = document.getElementById("stm-canvas");
const ctx = canvas?.getContext("2d", { alpha: false });

const translations = {
  en: {},
  zh: {},
};

const staticTextTranslations = {
  zh: {
    "Low-temperature STM / STS": "低温 STM / STS",
    "Atomic-resolution topographic and spectroscopic imaging for local electronic states, superconducting gaps, defects, and boundary modes.": "面向局域电子态、超导能隙、缺陷和边界模的原子分辨形貌与谱学成像。",
    "Molecular Beam Epitaxy": "分子束外延",
    "Thin-film growth and surface preparation provide clean platforms for studying emergent phases under controlled conditions.": "薄膜生长和表面制备为在受控条件下研究新奇物态提供洁净平台。",
    "Spectroscopic Mapping": "谱学成像",
    "Large-area conductance maps and quasiparticle-interference analysis connect real-space images to momentum-space physics.": "大面积电导图和准粒子干涉分析将实空间图像与动量空间物理联系起来。",
    "Workflow": "工作流程",
    "From clean surfaces to spectroscopic images.": "从洁净表面到谱学图像。",
    "From clean surfaces to spectroscopic images": "从洁净表面到谱学图像",
    "Sample preparation emphasizes clean surfaces, stable tunneling conditions, and compatibility with low-temperature spectroscopic measurements.": "样品制备强调洁净表面、稳定隧穿条件，以及与低温谱学测量的兼容性。",
    "STM and STS measurements connect atomic topography with energy-resolved electronic structure and spatially dependent order parameters.": "STM 和 STS 测量将原子形貌与能量分辨电子结构、空间依赖序参量联系起来。",
    "Data analysis focuses on gap mapping, quasiparticle interference, defect response, boundary modes, and correlation-driven electronic textures.": "数据分析关注能隙成像、准粒子干涉、缺陷响应、边界模和关联驱动的电子纹理。",
    "Scanning Tunneling Microscopy / Spectroscopy": "扫描隧道显微镜/谱学",
    "Atomically resolved topography and differential conductance maps reveal local density of states, quasiparticle interference, gap structure, and defect response.": "原子分辨形貌和微分电导图揭示局域态密度、准粒子干涉、能隙结构和缺陷响应。",
    "Unconventional Superconductivity": "非常规超导",
    "The group studies superconducting gaps, vortex states, charge order, nematicity, and many-body effects in kagome, iron-based, iridate, and oxide systems.": "研究组关注 kagome、铁基、铱酸盐和氧化物体系中的超导能隙、涡旋态、电荷序、向列性和多体效应。",
    "Topological Quantum Materials": "拓扑量子材料",
    "Topological insulators, Weyl semimetals, and topological-superconductor candidates are explored through protected boundary modes and local spectroscopic signatures.": "研究通过受保护边界模和局域谱学特征探索拓扑绝缘体、Weyl 半金属和拓扑超导候选材料。",
    "Approach": "研究方法",
    "Growth, imaging, and interpretation are designed as one loop.": "生长、成像和解释构成一个闭环。",
    "Growth, imaging, and interpretation are designed as one loop": "生长、成像和解释构成一个闭环",
    "Prepare clean, tunable surfaces and thin films with molecular beam epitaxy or carefully treated single crystals.": "通过分子束外延或精细处理的单晶制备洁净、可调的表面和薄膜。",
    "Measure topography, spectroscopy, and spectroscopic imaging at cryogenic temperature and atomic spatial resolution.": "在低温和原子级空间分辨率下测量形貌、谱学和谱学成像。",
    "Connect local electronic structure to correlated phases, topology, superconductivity, and defect-driven phenomena.": "将局域电子结构与关联相、拓扑、超导以及缺陷驱动现象联系起来。",
    "Materials": "材料体系",
    "Representative systems.": "代表性体系。",
    "Representative systems": "代表性体系",
    "Kagome superconductors": "Kagome 超导体",
    "Charge density waves, electronic nematicity, superconducting gaps, quasiparticle interference, and confinement effects are studied with spatially resolved spectroscopy.": "利用空间分辨谱学研究电荷密度波、电子向列性、超导能隙、准粒子干涉和限域效应。",
    "Topological matter": "拓扑物态",
    "Topological insulators, Weyl semimetals, and candidate topological superconductors are explored through boundary modes, surface states, and defect responses.": "通过边界模、表面态和缺陷响应探索拓扑绝缘体、Weyl 半金属和拓扑超导候选材料。",
    "Strongly correlated systems": "强关联系统",
    "Iron-based superconductors, iridates, oxides, and layered materials provide platforms for investigating unconventional superconductivity and interaction-driven phases.": "铁基超导体、铱酸盐、氧化物和层状材料为研究非常规超导和相互作用驱动物态提供平台。",
    "Measurements": "测量内容",
    "What the group resolves locally.": "研究组局域解析的物理量。",
    "What the group resolves locally": "研究组局域解析的物理量",
    "Atomic lattice, surface termination, defects, step edges, and local structural modulation.": "原子晶格、表面终止、缺陷、台阶边缘和局域结构调制。",
    "Energy-resolved local density of states, superconducting gap maps, vortex-core spectra, and impurity-induced bound states.": "能量分辨的局域态密度、超导能隙图、涡旋芯谱以及杂质诱导束缚态。",
    "Quasiparticle interference patterns, broken-symmetry signatures, one-dimensional edge channels, and electronic texture near phase competition.": "准粒子干涉图样、对称性破缺信号、一维边缘通道以及相竞争附近的电子纹理。",
    "Archive": "归档",
    "Publication archive by year.": "按年份归档的论文。",
    "Professor, Department of Physics, USTC": "中国科学技术大学物理系教授",
    "Postdoc at UIUC, 2015-2019. PhD at IOP, CAS, 2009-2014.": "2015-2019 年在 UIUC 从事博士后研究；2009-2014 年在中科院物理所获博士学位。",
    "Professor": "教授",
    "Department of Physics, USTC, 2019-": "中国科学技术大学物理系，2019 年至今",
    "Postdoc at UIUC, 2015-2019": "UIUC 博士后，2015-2019",
    "PhD at IOP, CAS, 2009-2014": "中科院物理所博士，2009-2014",
    "Department of Physics, USTC": "中国科学技术大学物理系",
    "PhD": "博士",
    "Undergraduate student": "本科生",
    "Next station: Postdoc in Weizmann Institute of Science, Israel": "后续去向：以色列魏茨曼科学研究所博士后",
    "Next station: Industrial community": "后续去向：工业界",
    "Next station: Graduate student at UIUC": "后续去向：UIUC 研究生",
    "Next station: Graduate student at University of Illinois, Urbana-Champaign": "后续去向：伊利诺伊大学厄巴纳-香槟分校研究生",
    "Next station: Graduate student at Pennsylvania State University": "后续去向：宾夕法尼亚州立大学研究生",
    "Next station: Graduate student at Harvard University": "后续去向：哈佛大学研究生",
    "Next station: Graduate student at UT Austin": "后续去向：德克萨斯大学奥斯汀分校研究生",
    "Next station: Graduate student at University of Texas at Austin": "后续去向：德克萨斯大学奥斯汀分校研究生",
    "Next station: Graduate student at Cornell University": "后续去向：康奈尔大学研究生",
    "Complete archive": "完整归档",
    "37 publications with authors, journal information, and original links.": "37 篇论文，包含作者、期刊信息和原始链接。",
    "37 publications with authors, journal information, and original links": "37 篇论文，包含作者、期刊信息和原始链接",
  },
};

Object.assign(translations.en, {
  "brand.name": "Imaging Quantum Materials",
  "nav.home": "Home",
  "nav.research": "Research",
  "nav.publications": "Publications",
  "nav.people": "People",
  "nav.news": "News",
  "nav.openings": "Openings",
  "nav.teaching": "Teaching",
  "nav.join": "Join Us",
  "hero.kicker": "University of Science and Technology of China",
  "hero.title": "Imaging quantum materials at the atomic scale",
  "hero.copy":
    "We use high-resolution scanning tunneling microscopy and spectroscopy together with molecular beam epitaxy to visualize, understand, and manipulate collective electronic behavior in quantum materials.",
  "hero.primary": "Explore Research",
  "hero.secondary": "Join the Lab",
  "about.kicker": "About",
  "about.title": "Quantum phases become visible when measured locally",
  "about.p1":
    "The group studies emergent states in condensed matter systems where interactions, topology, and reduced dimensionality create electronic phases that are difficult to predict from averaged measurements alone.",
  "about.p2":
    "High-resolution STM/STS and MBE growth are used together to image local density of states, electronic wavefunctions, broken symmetries, and defect responses with atomic-scale spatial resolution and high energy sensitivity.",
  "research.kicker": "Research",
  "research.title": "Real-space probes of correlated and topological quantum matter",
  "research.card1.title": "STM / STS",
  "research.card1.copy":
    "Tunneling between an atomically sharp tip and a clean sample surface gives local access to wavefunctions and density of states as functions of position and energy.",
  "research.card2.title": "Unconventional Superconductivity",
  "research.card2.copy":
    "The lab images superconducting gaps, charge order, nematic behavior, vortex states, and many-body effects in kagome, iron-based, iridate, and other strongly correlated systems.",
  "research.card3.title": "Topological Materials",
  "research.card3.copy":
    "Research includes topological insulators, Weyl semimetals, and topological-superconductor candidates where protected boundary modes and interaction effects can be resolved locally.",
  "publications.kicker": "Publications",
  "publications.title": "Selected papers and publication archive.",
  "publications.summary":
    "37 papers from the lab archive, spanning kagome superconductors, topological matter, correlated oxides, iron-based superconductors, and STM/STS studies before USTC.",
  "publications.stat1": "papers",
  "publications.stat2": "latest update",
  "publications.stat3": "selected venues",
  "publications.archive": "View publication archive by year",
  "publications.before": "Before USTC",
  "pub.1.title": "Observation of robust one-dimensional edge channels in a three-dimensional quantum spin Hall insulator",
  "pub.2.title": "Emergence of quantum confinement in topological kagome superconductor CsV3Sb5",
  "pub.3.title": "Imaging momentum-space Cooper pair formation and its competition with the charge density wave gap in a kagome superconductor",
  "pub.4.title": "Unidirectional electron-phonon coupling in the nematic state of a kagome superconductor",
  "pub.5.title": "Charge-density-wave-driven electronic nematicity in a kagome superconductor",
  "people.kicker": "People",
  "people.title": "The team",
  "people.pi.role": "Principal Investigator",
  "people.pi.copy": "Professor, Department of Physics, USTC. Email: zywang2 at ustc.edu.cn.",
  "people.grad.title": "Graduate Students",
  "people.undergrad.title": "Undergraduate Students",
  "people.alumni.title": "Alumni",
  "news.kicker": "News",
  "news.title": "Recent updates from the lab",
  "news.1": "Ping Wu received the Special Prize of the President of the Chinese Academy of Sciences.",
  "news.2": "Shuikang Yu received the National Scholarship.",
  "news.3": "The group's work on one-dimensional edge channels appeared in Physical Review X.",
  "news.4": "A kagome-superconductor paper on Cooper-pair formation appeared in SCPMA.",
  "news.5": "Work on electron-phonon coupling in a kagome nematic state appeared in Nature Physics.",
  "news.6": "Congratulations to Wanru who was awarded the National Scholarship 2022!",
  "news.7": "Our paper Three-Dimensional Charge Density Wave and Surface-Dependent Vortex-Core States in a Kagome Superconductor CsV3Sb5 is published in Physical Review X. Congratulations, Zuowei!",
  "openings.kicker": "Openings & Contact",
  "openings.title": "Join a team working at the boundary of instrumentation and quantum matter",
  "openings.postdoc.title": "Postdoctoral Researchers",
  "openings.postdoc.copy":
    "Motivated postdocs are encouraged to apply. Experience with molecular beam epitaxy is especially welcome; interests in correlated-electron systems and topological superconductors are a strong fit.",
  "openings.students.title": "Students",
  "openings.students.copy":
    "Graduate students and undergraduates interested in many-body physics, topology, STM/STS, and scanning probe microscopy are welcome to get in touch.",
  "openings.contact.title": "Contact",
  "openings.contact.copy":
    "The group is part of the Laboratory for the Correlated-Electron Matters at USTC. Email: zywang2 at ustc.edu.cn.",
  "teaching.kicker": "Teaching",
  "teaching.title": "Course materials and lecture notes",
  "teaching.copy":
    "Selected teaching resources from the group are collected here for students and visitors who want a direct route to course notes.",
  "teaching.pdf1": "Chapter 1: Introduction & the First Law of Thermodynamics",
  "teaching.guide.kicker": "Study guide",
  "teaching.guide.title": "A clear route through the material",
  "teaching.guide.copy": "These notes are organized for classroom review and independent study. Start with the chapter above, then use the prompts below to structure your reading.",
  "teaching.guide.card1.title": "Read",
  "teaching.guide.card1.copy": "Review the core concepts and worked derivations at your own pace.",
  "teaching.guide.card2.title": "Connect",
  "teaching.guide.card2.copy": "Link the thermodynamic framework to physical systems discussed in class.",
  "teaching.guide.card3.title": "Discuss",
  "teaching.guide.card3.copy": "Bring questions and unresolved points to class or group discussion.",
  "join.kicker": "Join Us",
  "join.title": "Build new ways to see quantum matter",
  "join.copy": "We welcome curious researchers and students interested in experimental condensed-matter physics, scanning probe microscopy, and quantum materials.",
  "join.postdoc.title": "Postdoctoral Researchers",
  "join.postdoc.copy": "We welcome applicants with experience in STM/STS, MBE, or strongly correlated and topological materials.",
  "join.student.title": "Graduate Students",
  "join.student.copy": "Students interested in many-body physics, topology, instrumentation, and quantum materials are encouraged to get in touch.",
  "join.undergrad.title": "Undergraduate Students",
  "join.undergrad.copy": "Research projects are available for motivated students who would like an early introduction to experimental physics.",
  "join.contact.kicker": "Contact",
  "join.contact.title": "Start a conversation",
  "join.contact.copy": "Please introduce your background, research interests, and relevant experience by email.",
  "join.contact.cta": "Email the group",
  "teaching.use.kicker": "Use",
  "teaching.use.title": "For coursework and self-study.",
  "teaching.use.1": "Lecture notes are organized as downloadable resources where available.",
  "teaching.use.2": "Additional course materials can be added here without changing the homepage layout.",
  "teaching.use.3": "The page shares the same bilingual navigation and visual system as the research sections.",
  "footer.name": "Imaging Quantum Materials, USTC",
  "footer.contact.title": "Contact Us",
  "footer.lab.prefix": "We are part of",
  "footer.lab.link": "Laboratory for the Correlated-Electron Matters",
  "footer.lab.suffix": "at USTC",
  "footer.group": "Imaging Quantum Materials at the Atomic Scale © University of Science and Technology of China",
  "footer.map": "Location on Maps",
});

Object.assign(translations.zh, {
  "research.detail.kicker": "研究详述",
  "research.detail.title": "从隧穿电子到涌现量子相",
  "research.detail.stm.label": "核心方法",
  "research.detail.stm.title": "扫描隧道显微镜与谱学",
  "research.detail.stm.p1": "样品与原子级尖锐针尖之间的量子隧穿电子，携带电子波函数和局域态密度随位置与能量变化的信息。扫描隧道显微镜与谱学（STM/STS）同时具备亚原子级空间分辨和亚 meV 能量分辨，是研究量子材料的强大而独特的工具。",
  "research.detail.stm.p2": "电子波函数的特征，包括对称性破缺和对局域缺陷的响应，可以直接在态密度图中得到成像；动量空间的能量色散也可由准粒子干涉图样或朗道能级谱学提取。这些局域测量能够获得常规平均探针难以触及的信息，因此在强关联与拓扑体系研究中扮演关键角色。",
  "research.detail.sc.label": "研究主题",
  "research.detail.sc.title": "非常规超导",
  "research.detail.sc.p1": "1957 年，Bardeen-Cooper-Schrieffer（BCS）理论首次给出了超导现象的微观解释。此后，人们发现包括铜基和铁基高温超导体、重费米子体系、有机超导体在内的许多体系，其超导态行为偏离了传统 BCS 理论的描述。",
  "research.detail.sc.p2": "这些非常规超导态通常伴随额外的对称性破缺，并呈现新颖的能隙函数和物理性质。电子-电子相互作用不可忽略，孕育超导的正常态也常具有朗道费米液体理论难以解释的涌现现象。我们利用 STM/STS 研究单层钌酸锶、铁基超导体、铱酸盐与 kagome 超导体。",
  "research.detail.topo.label": "研究主题",
  "research.detail.topo.title": "拓扑材料",
  "research.detail.topo.p1": "拓扑是一种不会因连续平滑形变而改变的几何性质。拓扑材料的电子能带结构与普通绝缘体和金属属于不同的拓扑类别，其特征电子性质因而对扰动具有稳健性。",
  "research.detail.topo.p2": "在材料边界，受拓扑保护的边缘态可以呈现自旋-动量锁定、无质量色散等独特性质。将超导配对或磁相互作用引入拓扑化合物，可形成新的量子物态，并为量子反常霍尔效应和 Majorana 零模或边缘模提供实现条件。我们的研究涉及三维拓扑绝缘体 (Bi, Sb)2Te3、本征反铁磁拓扑绝缘体 MnBi2Te4、Weyl 半金属 MoTe2，以及拓扑超导候选体系 Sr2RuO4、UTe2、Fe(Se, Te) 和 CsV3Sb5。",
  "brand.name": "量子材料成像研究组",
  "nav.home": "首页",
  "nav.research": "研究方向",
  "nav.publications": "论文成果",
  "nav.people": "团队成员",
  "nav.news": "组内动态",
  "nav.openings": "招生招聘",
  "nav.teaching": "教学资料",
  "nav.join": "加入我们",
  "hero.kicker": "中国科学技术大学",
  "hero.title": "在原子尺度成像量子材料",
  "hero.copy":
    "我们结合高分辨扫描隧道显微镜/谱学与分子束外延生长，直接观测、理解并调控量子材料中的集体电子行为。",
  "hero.primary": "了解研究",
  "hero.secondary": "加入我们",
  "about.kicker": "关于我们",
  "about.title": "局域测量让量子相变得可见",
  "about.p1":
    "研究组关注凝聚态体系中的新奇量子态。在相互作用、拓扑与低维效应共同作用下，材料会形成仅靠平均测量难以揭示的电子相。",
  "about.p2":
    "我们将高分辨 STM/STS 与 MBE 生长结合，原子尺度地成像局域态密度、电子波函数、对称性破缺以及缺陷响应，并获得高能量分辨的谱学信息。",
  "research.kicker": "研究方向",
  "research.title": "关联与拓扑量子物态的实空间探测",
  "research.card1.title": "STM / STS",
  "research.card1.copy":
    "利用原子级尖锐针尖与洁净样品表面之间的隧穿过程，我们可以在位置和能量两个维度上获取波函数与局域态密度信息。",
  "research.card2.title": "非常规超导",
  "research.card2.copy":
    "研究组关注 kagome、铁基、铱氧化物等强关联系统中的超导能隙、电荷序、电子向列性、涡旋态以及多体效应。",
  "research.card3.title": "拓扑材料",
  "research.card3.copy":
    "研究内容包括拓扑绝缘体、Weyl 半金属以及拓扑超导候选材料，重点解析受保护边界态与相互作用效应的局域表现。",
  "publications.kicker": "论文成果",
  "publications.title": "代表论文与年度成果归档",
  "publications.summary":
    "旧网站论文清单共整理 37 篇成果，涵盖 kagome 超导、拓扑物态、关联氧化物、铁基超导，以及研究组成立前的 STM/STS 相关工作。",
  "publications.stat1": "篇论文",
  "publications.stat2": "最新更新",
  "publications.stat3": "代表期刊",
  "publications.archive": "按年份查看完整论文归档",
  "publications.before": "加入科大前",
  "pub.1.title": "三维量子自旋霍尔绝缘体中稳健一维边缘通道的观测",
  "pub.2.title": "拓扑 kagome 超导体 CsV3Sb5 中量子限域的涌现",
  "pub.3.title": "kagome 超导体中动量空间 Cooper 对形成及其与电荷密度波能隙的竞争",
  "pub.4.title": "kagome 超导体向列态中的单向电子-声子耦合",
  "pub.5.title": "kagome 超导体中由电荷密度波驱动的电子向列性",
  "people.kicker": "团队成员",
  "people.title": "团队成员",
  "people.pi.role": "课题组负责人",
  "people.pi.copy": "中国科学技术大学物理系教授。邮箱：zywang2 at ustc.edu.cn。",
  "people.grad.title": "研究生",
  "people.undergrad.title": "本科生",
  "people.alumni.title": "毕业成员",
  "news.kicker": "组内动态",
  "news.title": "研究组近期动态",
  "news.1": "吴平获中国科学院院长特别奖。",
  "news.2": "喻水康获国家奖学金。",
  "news.3": "研究组关于一维边缘通道的工作发表于 Physical Review X。",
  "news.4": "关于 kagome 超导体 Cooper 对形成的工作发表于 SCPMA。",
  "news.5": "关于 kagome 向列态中电子-声子耦合的工作发表于 Nature Physics。",
  "news.6": "祝贺 Wanru 获得 2022 年国家奖学金！",
  "news.7": "我们的论文《Three-Dimensional Charge Density Wave and Surface-Dependent Vortex-Core States in a Kagome Superconductor CsV3Sb5》发表于 Physical Review X。祝贺 Zuowei！",
  "openings.kicker": "招生招聘",
  "openings.title": "欢迎加入我们，在仪器与量子材料交界处开展研究",
  "openings.postdoc.title": "博士后",
  "openings.postdoc.copy":
    "欢迎有动力的博士后申请。具有分子束外延经验者优先；对强关联电子体系和拓扑超导感兴趣的申请者非常契合。",
  "openings.students.title": "学生",
  "openings.students.copy":
    "欢迎对多体物理、拓扑、STM/STS 与扫描探针显微技术感兴趣的研究生和本科生联系加入。",
  "openings.contact.title": "联系方式",
  "openings.contact.copy":
    "研究组隶属于中国科学技术大学关联电子物质实验室。邮箱：zywang2 at ustc.edu.cn。",
  "teaching.kicker": "教学资料",
  "teaching.title": "课程资料与讲义",
  "teaching.copy": "这里集中整理课题组相关教学资料，方便学生和访问者直接查看课程讲义。",
  "teaching.pdf1": "第一章：引言与热力学第一定律",
  "teaching.guide.kicker": "学习指引",
  "teaching.guide.title": "从讲义开始，建立清晰的学习路径",
  "teaching.guide.copy": "讲义可用于课堂复习与自主学习。建议先阅读上方章节，再借助下方提示梳理学习过程。",
  "teaching.guide.card1.title": "阅读",
  "teaching.guide.card1.copy": "按自己的节奏回顾核心概念与推导过程。",
  "teaching.guide.card2.title": "联系",
  "teaching.guide.card2.copy": "将热力学框架与课堂讨论的实际物理系统联系起来。",
  "teaching.guide.card3.title": "讨论",
  "teaching.guide.card3.copy": "将疑问和未解决的问题带到课堂或组内讨论中。",
  "join.kicker": "加入我们",
  "join.title": "共同探索量子材料的新视野",
  "join.copy": "欢迎对实验凝聚态物理、扫描探针显微技术和量子材料感兴趣的研究人员与学生加入。",
  "join.postdoc.title": "博士后",
  "join.postdoc.copy": "欢迎具有 STM/STS、MBE 或强关联与拓扑材料研究经验的申请者联系。",
  "join.student.title": "研究生",
  "join.student.copy": "欢迎对多体物理、拓扑、实验技术和量子材料感兴趣的同学联系加入。",
  "join.undergrad.title": "本科生",
  "join.undergrad.copy": "为希望尽早接触实验物理的积极本科生提供研究项目机会。",
  "join.contact.kicker": "联系",
  "join.contact.title": "从一次交流开始",
  "join.contact.copy": "请通过邮件简要介绍你的背景、研究兴趣和相关经历。",
  "join.contact.cta": "发送邮件",
  "teaching.use.kicker": "使用",
  "teaching.use.title": "面向课程学习与自学",
  "teaching.use.1": "已有讲义会以可下载资料的形式整理在这里。",
  "teaching.use.2": "后续课程材料可以继续加入这一页，不影响首页布局。",
  "teaching.use.3": "页面沿用与研究栏目一致的双语导航和视觉系统。",
  "footer.name": "量子材料成像研究组，中国科学技术大学",
  "footer.contact.title": "联系我们",
  "footer.lab.prefix": "我们隶属于",
  "footer.lab.link": "关联电子物质实验室",
  "footer.lab.suffix": "中国科学技术大学",
  "footer.group": "原子尺度量子材料成像 © 中国科学技术大学",
  "footer.map": "地图位置",
});

Object.assign(translations.en, {
  "home.publications.title": "Selected publications",
  "home.link.research": "Explore research in detail",
  "home.link.publications": "View all 37 publications",
  "home.link.people": "Meet the full team",
  "home.link.news": "Read all news",
  "page.home.kicker": "USTC Quantum Materials Group",
  "page.home.title": "Scanning quantum matter, one atom at a time.",
  "page.home.copy":
    "A long-form homepage with STM-inspired motion, concise navigation, and a lab aesthetic tuned for research, publications, people, news, and facilities.",
  "page.research.kicker": "Research",
  "page.research.title": "Local probes for correlated and topological matter",
  "page.research.copy":
    "STM and STS resolve electronic structure in real space, while MBE growth prepares the clean surfaces and heterostructures that make those measurements possible.",
  "page.publications.kicker": "Publications",
  "page.publications.title": "Selected papers and the archive behind them",
  "page.publications.copy":
    "A focused publication view with representative papers, a condensed archive, and direct links to the original journals and DOI records.",
  "page.people.kicker": "People",
  "page.people.title": "The team",
  "page.people.copy":
    "Compact cards keep the portraits readable while allowing two or three people per row on larger screens.",
  "page.news.kicker": "News",
  "page.news.title": "Recent updates from the lab",
  "page.news.copy":
    "A restrained timeline keeps the most important updates visible without crowding the page.",
  "page.facilities.kicker": "Facilities",
  "page.facilities.title": "The instruments and environment behind the work",
  "page.facilities.copy":
    "STM, spectroscopy, and growth infrastructure are presented with enough context for collaborators and prospective students.",
  "page.back": "Back to home",
  "page.cta.research": "View research themes",
  "page.cta.people": "Meet the team",
});

Object.assign(translations.zh, {
  "home.publications.title": "代表论文",
  "home.link.research": "查看详细研究方向",
  "home.link.publications": "查看全部 37 篇论文",
  "home.link.people": "认识完整团队",
  "home.link.news": "查看全部动态",
  "page.home.kicker": "中国科学技术大学量子材料课题组",
  "page.home.title": "以原子尺度观察量子物质",
  "page.home.copy":
    "首页保留长滚动结构与 STM 动效，同时用清晰导航进入 research、publications、people、news 和 facilities 页面。",
  "page.research.kicker": "研究方向",
  "page.research.title": "面向关联与拓扑量子物质的局域探测",
  "page.research.copy":
    "STM 和 STS 在实空间解析电子结构，MBE 生长则提供洁净表面与异质结构样品。",
  "page.publications.kicker": "论文成果",
  "page.publications.title": "精选论文与完整文献归档",
  "page.publications.copy":
    "这一页以精选论文和压缩版归档为主，并可直达原始期刊与 DOI。",
  "page.people.kicker": "团队成员",
  "page.people.title": "团队成员",
  "page.people.copy":
    "卡片缩小后更适合两列到三列排布，头像、姓名与基本信息都能保持清晰。",
  "page.news.kicker": "组内动态",
  "page.news.title": "课题组近期更新",
  "page.news.copy":
    "采用克制的时间线布局，让重要信息更容易被快速浏览。",
  "page.facilities.kicker": "实验平台",
  "page.facilities.title": "支撑课题组工作的仪器与环境",
  "page.facilities.copy":
    "把 STM、谱学与生长平台按合作和招生场景都能看懂的方式呈现出来。",
  "page.back": "返回首页",
  "page.cta.research": "查看研究方向",
  "page.cta.people": "认识团队",
});

Object.assign(translations.zh, {
  "brand.name": "量子材料成像研究组",
  "nav.home": "首页",
  "nav.research": "研究方向",
  "nav.publications": "论文成果",
  "nav.people": "团队成员",
  "nav.news": "组内动态",
  "nav.openings": "招生招聘",
  "nav.teaching": "教学资料",
  "hero.kicker": "中国科学技术大学",
  "hero.title": "在原子尺度成像量子材料",
  "hero.copy":
    "我们结合高分辨扫描隧道显微镜/谱学与分子束外延生长，直接观测、理解并调控量子材料中的集体电子行为。",
  "hero.primary": "了解研究",
  "hero.secondary": "加入我们",
  "about.kicker": "关于我们",
  "about.title": "局域测量让量子相变得可见",
  "about.p1":
    "研究组关注凝聚态体系中的新奇量子态。在相互作用、拓扑与低维效应共同作用下，材料会形成仅靠平均测量难以揭示的电子相。",
  "about.p2":
    "我们将高分辨 STM/STS 与 MBE 生长结合，原子尺度地成像局域态密度、电子波函数、对称性破缺以及缺陷响应，并获得高能量分辨的谱学信息。",
  "research.kicker": "研究方向",
  "research.title": "关联与拓扑量子物态的实空间探测",
  "research.card1.title": "STM / STS",
  "research.card1.copy":
    "利用原子级尖锐针尖与洁净样品表面之间的隧穿过程，我们可以在位置和能量两个维度上获取波函数与局域态密度信息。",
  "research.card2.title": "非常规超导",
  "research.card2.copy":
    "研究组关注 kagome、铁基、铱酸盐和氧化物等强关联系统中的超导能隙、电荷序、电子向列性、涡旋态以及多体效应。",
  "research.card3.title": "拓扑材料",
  "research.card3.copy":
    "研究内容包括拓扑绝缘体、Weyl 半金属以及拓扑超导候选材料，重点解析受保护边界态与相互作用效应的局域表现。",
  "publications.kicker": "论文成果",
  "publications.title": "代表论文与年度成果归档",
  "publications.summary":
    "旧网站论文清单共整理 37 篇成果，涵盖 kagome 超导、拓扑物态、关联氧化物、铁基超导，以及研究组成立前的 STM/STS 相关工作。",
  "publications.stat1": "篇论文",
  "publications.stat2": "最新更新",
  "publications.stat3": "代表期刊",
  "publications.archive": "按年份查看完整论文归档",
  "publications.before": "加入科大前",
  "pub.1.title": "三维量子自旋霍尔绝缘体中稳健一维边缘通道的观测",
  "pub.2.title": "拓扑 kagome 超导体 CsV3Sb5 中量子限域的涌现",
  "pub.3.title": "kagome 超导体中动量空间 Cooper 对形成及其与电荷密度波能隙的竞争",
  "pub.4.title": "kagome 超导体向列态中的单向电子-声子耦合",
  "pub.5.title": "kagome 超导体中由电荷密度波驱动的电子向列性",
  "people.kicker": "团队成员",
  "people.title": "团队成员",
  "people.pi.role": "课题组负责人",
  "people.pi.copy": "中国科学技术大学物理系教授。邮箱：zywang2 at ustc.edu.cn。",
  "people.grad.title": "研究生",
  "people.undergrad.title": "本科生",
  "people.alumni.title": "毕业成员",
  "news.kicker": "组内动态",
  "news.title": "研究组近期动态",
  "news.1": "吴平获中国科学院院长特别奖。",
  "news.2": "喻水康获国家奖学金。",
  "news.3": "研究组关于一维边缘通道的工作发表于 Physical Review X。",
  "news.4": "关于 kagome 超导体 Cooper 对形成的工作发表于 SCPMA。",
  "news.5": "关于 kagome 向列态中电子-声子耦合的工作发表于 Nature Physics。",
  "openings.kicker": "招生招聘",
  "openings.title": "欢迎加入我们，在仪器与量子材料交界处开展研究",
  "openings.postdoc.title": "博士后",
  "openings.postdoc.copy":
    "欢迎有动力的博士后申请。具有分子束外延经验者优先；对强关联电子体系和拓扑超导感兴趣的申请者非常契合。",
  "openings.students.title": "学生",
  "openings.students.copy":
    "欢迎对多体物理、拓扑、STM/STS 与扫描探针显微技术感兴趣的研究生和本科生联系加入。",
  "openings.contact.title": "联系方式",
  "openings.contact.copy":
    "研究组隶属于中国科学技术大学关联电子物质实验室。邮箱：zywang2 at ustc.edu.cn。",
  "teaching.kicker": "教学资料",
  "teaching.title": "课程资料与讲义",
  "teaching.copy": "这里集中整理课题组相关教学资料，方便学生和访问者直接查看课程讲义。",
  "teaching.pdf1": "第一章：引言与热力学第一定律",
  "teaching.use.kicker": "使用",
  "teaching.use.title": "面向课程学习与自学",
  "teaching.use.1": "已有讲义会以可下载资料的形式整理在这里。",
  "teaching.use.2": "后续课程材料可以继续加入这一页，不影响首页布局。",
  "teaching.use.3": "页面沿用与研究栏目一致的双语导航和视觉系统。",
  "footer.name": "量子材料成像研究组，中国科学技术大学",
  "footer.contact.title": "联系我们",
  "footer.lab.prefix": "我们隶属于",
  "footer.lab.link": "关联电子物质实验室",
  "footer.lab.suffix": "中国科学技术大学",
  "footer.group": "原子尺度量子材料成像 © 中国科学技术大学",
  "footer.map": "地图位置",
  "page.home.kicker": "中国科学技术大学量子材料课题组",
  "page.home.title": "以原子尺度观察量子物质",
  "page.home.copy":
    "首页保留长滚动结构与 STM 动效，同时用清晰导航进入 research、publications、people、news 和 facilities 页面。",
  "page.research.kicker": "研究方向",
  "page.research.title": "面向关联与拓扑量子物质的局域探测",
  "page.research.copy":
    "STM 和 STS 在实空间解析电子结构，MBE 生长则提供洁净表面与异质结构样品。",
  "page.publications.kicker": "论文成果",
  "page.publications.title": "精选论文与完整文献归档",
  "page.publications.copy":
    "这一页以精选论文和压缩版归档为主，并可直达原始期刊与 DOI。",
  "page.people.kicker": "团队成员",
  "page.people.title": "团队成员",
  "page.people.copy":
    "卡片缩小后更适合两列到三列排布，头像、姓名与基本信息都能保持清晰。",
  "page.news.kicker": "组内动态",
  "page.news.title": "课题组近期更新",
  "page.news.copy":
    "采用克制的时间线布局，让重要信息更容易被快速浏览。",
  "page.facilities.kicker": "实验平台",
  "page.facilities.title": "支撑课题组工作的仪器与环境",
  "page.facilities.copy":
    "把 STM、谱学与生长平台按合作和招生场景都能看懂的方式呈现出来。",
  "page.back": "返回首页",
  "page.cta.research": "查看研究方向",
  "page.cta.people": "认识团队",
});

Object.assign(translations.en, {
  "about.tags": "STM / STS · MBE · QUANTUM MATERIALS",
  "page.people.intro": "Our group brings together faculty, graduate students, undergraduates, and alumni working on experimental quantum materials.",
  "page.news.intro": "Updates on research progress, publications, honors, and activities from the group.",
  "page.publications.intro": "Atomic-scale studies of correlation, topology, and superconductivity in quantum materials.",
  "page.facilities.intro": "Low-temperature STM/STS and molecular beam epitaxy enable material growth and local electronic-structure measurements.",
  "teaching.intro": "Lecture notes and teaching materials for condensed-matter physics and related courses.",
});

Object.assign(translations.zh, {
  "about.tags": "STM / STS · MBE · 量子材料",
  "page.people.intro": "课题组由教师、研究生、本科生和毕业成员组成，共同开展量子材料的实验研究。",
  "page.news.intro": "记录课题组的研究进展、论文发表、学术荣誉与成员动态。",
  "page.publications.intro": "聚焦量子材料中关联、拓扑与超导现象的原子尺度研究成果。",
  "page.facilities.intro": "依托低温扫描隧道显微镜、扫描隧道谱学与分子束外延平台，开展材料制备和局域电子结构表征。",
  "teaching.intro": "汇集凝聚态物理及相关课程的讲义与教学资料，供课程学习和参考使用。",
});

const pointer = { x: 0, y: 0, active: false };
let width = 0;
let height = 0;
let dpr = 1;
let frame = 0;
let animationFrameId = 0;
let canvasAnimationEnabled = true;
let textureCanvas;
let textureCtx;
let textureData;
let tipImage = null;
let tipImageLight = null;
let tipImageDark = null;
let scanTextureImage = null;
let scanTextureImageLight = null;
let scanTextureImageDark = null;

function applyStaticTextTranslations(lang) {
  const zhMap = staticTextTranslations.zh;
  const targets = document.querySelectorAll(
    "h1, h2, h3, h4, p, li, strong, em, span:not([data-lang-option])",
  );

  targets.forEach((node) => {
    if (node.dataset?.i18n || node.closest(".brand-mark")) {
      return;
    }

    if (!node.dataset.originalText) {
      node.dataset.originalText = node.textContent.trim();
    }

    const original = node.dataset.originalText;
    const translated = zhMap[original];
    if (lang === "zh" && translated) {
      node.textContent = translated;
    } else if (lang === "en" && translated) {
      node.textContent = original;
    }
  });
}

function setLanguage(lang) {
  const nextLang = translations[lang] ? lang : "en";
  document.documentElement.dataset.lang = nextLang;
  document.documentElement.lang = nextLang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = translations[nextLang][key];
    if (value) {
      if (key === "hero.title" && node.classList.contains("hero-title") && nextLang === "en") {
        node.innerHTML = "<span>Imaging</span><span>Quantum</span><span>Materials at the</span><span>Atomic Scale</span>";
      } else if (key === "hero.title" && node.classList.contains("hero-title") && nextLang === "zh") {
        node.innerHTML = "<span>在原子尺度成像</span><span>量子材料</span>";
      } else {
        node.textContent = value;
      }
    }
  });
  applyStaticTextTranslations(nextLang);
  localStorage.setItem("iqm-language", nextLang);
}

function setTheme() {
  document.documentElement.dataset.bg = "light";
  rebuildTipForTheme();
  rebuildTextureForTheme();
}

function initializeThemeToggle() {
  setTheme();
}

function initializeLanguageToggle() {
  const preferred = localStorage.getItem("iqm-language") || "en";
  setLanguage(preferred);
  setActiveNavLink();
  document.querySelector(".language-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.dataset.lang || "en";
    setLanguage(current === "en" ? "zh" : "en");
    setActiveNavLink();
  });
}

function initializeMobileNavigation() {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav-links");
  if (!header || !nav) {
    return;
  }

  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-controls", "site-navigation");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "Menu";
  nav.id = "site-navigation";
  header.insertBefore(toggle, nav);

  toggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function normalizePath(pathname) {
  return pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
}

function setActiveNavLink() {
  const currentPath = normalizePath(window.location.pathname);
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const linkPath = normalizePath(new URL(link.href, window.location.href).pathname);
    if (linkPath === currentPath) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function noise(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function makeTexture() {
  const size = 420;
  textureCanvas = document.createElement("canvas");
  textureCanvas.width = size;
  textureCanvas.height = size;
  textureCtx = textureCanvas.getContext("2d");
  textureData = textureCtx.createImageData(size, size);

  const cx = size * 0.58;
  const cy = size * 0.46;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const nx = x / size;
      const ny = y / size;
      const latticeA = Math.cos((nx * 34 + ny * 7.5) * Math.PI * 2);
      const latticeB = Math.cos((nx * 17 - ny * 29) * Math.PI * 2);
      const moire = Math.cos((nx * 5.2 + ny * 3.4) * Math.PI * 2);
      const defectDistance = Math.hypot(x - cx, y - cy) / size;
      const defect = Math.exp(-defectDistance * defectDistance * 165);
      const stripe = (noise(0.08, y * 0.03) - 0.5) * 0.16;
      const granular = (noise(x * 0.045, y * 0.045) - 0.5) * 0.18;
      const signal =
        0.48 +
        latticeA * 0.16 +
        latticeB * 0.13 +
        moire * 0.18 +
        defect * 0.45 +
        stripe +
        granular;
      const v = clamp(signal, 0, 1);
      const r = 18 + v * 218;
      const g = 20 + v * 156;
      const b = 19 + v * 76;
      const i = (y * size + x) * 4;
      textureData.data[i] = r;
      textureData.data[i + 1] = g;
      textureData.data[i + 2] = b;
      textureData.data[i + 3] = 255;
    }
  }

  textureCtx.putImageData(textureData, 0, 0);
}

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function makeTextureFromImage(image, mode = "light") {
  textureCanvas = document.createElement("canvas");
  textureCanvas.width = 900;
  textureCanvas.height = 730;
  textureCtx = textureCanvas.getContext("2d");
  textureCtx.drawImage(image, 0, 0, textureCanvas.width, textureCanvas.height);

  const data = textureCtx.getImageData(0, 0, textureCanvas.width, textureCanvas.height);
  for (let y = 0; y < textureCanvas.height; y += 1) {
      const rowNoise = (noise(0.18, y * 0.08) - 0.5) * 14;
    for (let x = 0; x < textureCanvas.width; x += 1) {
      const i = (y * textureCanvas.width + x) * 4;
      const vignetteX = Math.abs(x / textureCanvas.width - 0.5);
      const vignetteY = Math.abs(y / textureCanvas.height - 0.5);
      const vignette = 1 - Math.min(0.22, (vignetteX + vignetteY) * 0.14);
      if (mode === "dark") {
        data.data[i] = clamp(data.data[i] * vignette * 1.5 + rowNoise + 28, 0, 255);
        data.data[i + 1] = clamp(data.data[i + 1] * vignette * 1.42 + rowNoise * 0.65 + 24, 0, 255);
        data.data[i + 2] = clamp(data.data[i + 2] * vignette * 1.3 + rowNoise * 0.35 + 16, 0, 255);
        continue;
      }
      const luminance =
        data.data[i] * 0.299 + data.data[i + 1] * 0.587 + data.data[i + 2] * 0.114;
      const detail = clamp((luminance - 30) / 170, 0, 1) * vignette;
      const relief = (detail - 0.5) * 76 + rowNoise * 0.18;
      data.data[i] = clamp(212 + relief, 172, 246);
      data.data[i + 1] = clamp(203 + relief * 0.86, 164, 236);
      data.data[i + 2] = clamp(187 + relief * 0.72, 150, 220);
      data.data[i + 3] = clamp(data.data[i + 3] * 0.98, 0, 255);
    }
  }
  textureCtx.putImageData(data, 0, 0);
}

function isLightTheme() {
  return true;
}

function rebuildTipForTheme() {
  tipImage = isLightTheme()
    ? tipImageLight || tipImageDark
    : tipImageDark || tipImageLight;
}

function rebuildTextureForTheme() {
  if (!scanTextureImageLight && !scanTextureImageDark) {
    return;
  }

  if (isLightTheme()) {
    if (scanTextureImageLight) {
      scanTextureImage = scanTextureImageLight;
      makeTextureFromImage(scanTextureImageLight, "light");
    } else if (scanTextureImageDark) {
      scanTextureImage = scanTextureImageDark;
      makeTextureFromImage(scanTextureImageDark, "light");
    } else {
      makeTexture();
    }
    return;
  }

  if (scanTextureImageDark) {
    scanTextureImage = scanTextureImageDark;
    makeTextureFromImage(scanTextureImageDark, "dark");
  } else if (scanTextureImageLight) {
    scanTextureImage = scanTextureImageLight;
    makeTextureFromImage(scanTextureImageLight, "dark");
  } else {
    makeTexture();
  }
}

function resize() {
  if (!canvas || !ctx) {
    return;
  }

  width = window.innerWidth;
  height = window.innerHeight;
  // Mobile uses a lighter canvas because the simplified scene needs less detail.
  dpr = Math.min(window.devicePixelRatio || 1, width <= 820 ? 1.25 : 2);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawBackground() {
  if (!ctx) {
    return;
  }

  if (isLightTheme()) {
    ctx.fillStyle = "#f4f2ec";
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = "rgba(143, 100, 43, 0.12)";
    ctx.lineWidth = 1;
    const spacing = Math.max(34, Math.min(54, width / 34));
    for (let x = -spacing; x < width + spacing; x += spacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.34, height);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#090a0a");
  gradient.addColorStop(0.45, "#111312");
  gradient.addColorStop(1, "#15110d");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = "rgba(244, 240, 232, 0.045)";
  ctx.lineWidth = 1;
  const spacing = Math.max(28, Math.min(42, width / 38));
  for (let x = -spacing; x < width + spacing; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height * 0.38, height);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSurface(time) {
  if (!ctx) {
    return 0;
  }

  const seconds = time * 0.001;
  if (width <= 820) {
    drawMobileSurface(seconds);
    return 0;
  }

  const surfaceW = Math.min(width * 0.62, 760);
  const surfaceH = surfaceW * 0.42;
  const sx = width - surfaceW - width * 0.04;
  const sy = height * 0.48;
  const surfaceDriftX = Math.sin(seconds * 0.16) * surfaceW * 0.018;
  const surfaceDriftY = Math.cos(seconds * 0.13) * surfaceH * 0.018;
  const surfacePulse = 0.94 + Math.sin(seconds * 0.22) * 0.035;

  ctx.save();
  ctx.translate(sx + pointer.x * 10, sy + pointer.y * 8);
  ctx.transform(1, -0.08, -0.18, 0.86, 0, 0);

  const scanCycle = (seconds * 0.055) % 1;
  const tipX =
    width * 0.58 +
    Math.sin(seconds * 0.23) * Math.min(48, width * 0.045) +
    pointer.x * 4;
  const tipY =
    height * 0.435 +
    Math.cos(seconds * 0.19) * Math.min(10, height * 0.014) +
    pointer.y * 4;

  ctx.save();
  ctx.globalAlpha = 0.92;
  ctx.beginPath();
  ctx.rect(0, 0, surfaceW, surfaceH);
  ctx.clip();
  ctx.fillStyle = isLightTheme() ? "#ede8dc" : "#211f1c";
  ctx.fillRect(0, 0, surfaceW, surfaceH);
  ctx.globalAlpha = isLightTheme() ? 0.94 + (surfacePulse - 0.94) * 0.36 : surfacePulse;
  ctx.drawImage(
    textureCanvas,
    0,
    0,
    textureCanvas.width,
    textureCanvas.height,
    -surfaceW * 0.018 + surfaceDriftX,
    -surfaceH * 0.018 + surfaceDriftY,
    surfaceW * 1.036,
    surfaceH * 1.036,
  );
  ctx.restore();

  ctx.globalAlpha = 0.34;
  ctx.strokeStyle = isLightTheme() ? "rgba(143, 100, 43, 0.2)" : "rgba(214, 164, 91, 0.48)";
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, surfaceW, surfaceH);
  ctx.restore();

  drawTip(tipX, tipY, time);

  const panelW = clamp(width * 0.22, 260, 350);
  const panelH = panelW * 0.68;
  drawReadoutPanel(width - panelW - 42, height - panelH - 96, panelW, panelH);
  return scanCycle;
}

function drawMobileSurface(seconds) {
  const surfaceW = Math.min(width * 1.14, 620);
  const surfaceH = surfaceW * 0.54;
  const sx = (width - surfaceW) * 0.5;
  const sy = Math.max(34, height * 0.08);
  const driftX = Math.sin(seconds * 0.09) * surfaceW * 0.012;
  const driftY = Math.cos(seconds * 0.12) * surfaceH * 0.016;

  ctx.save();
  ctx.translate(sx + driftX, sy + driftY);
  ctx.transform(1, -0.045, -0.1, 0.92, 0, 0);
  ctx.beginPath();
  ctx.rect(0, 0, surfaceW, surfaceH);
  ctx.clip();
  ctx.fillStyle = isLightTheme() ? "#ede8dc" : "#171816";
  ctx.fillRect(0, 0, surfaceW, surfaceH);
  ctx.globalAlpha = isLightTheme()
    ? 0.82 + Math.sin(seconds * 0.35) * 0.02
    : 0.75 + Math.sin(seconds * 0.35) * 0.035;
  ctx.drawImage(
    textureCanvas,
    0,
    0,
    textureCanvas.width,
    textureCanvas.height,
    -surfaceW * 0.04,
    -surfaceH * 0.04,
    surfaceW * 1.08,
    surfaceH * 1.08,
  );
  ctx.restore();
}

function drawTip(x, y, time) {
  if (tipImage) {
    drawImageTip(x, y, time);
  }
}

function drawImageTip(x, y, time) {
  const seconds = time * 0.001;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.035 + Math.sin(seconds * 0.18) * 0.008);

  const lightTip = isLightTheme() && tipImage === tipImageLight;
  const tipW = lightTip ? clamp(width * 0.335, 300, 510) : clamp(width * 0.374, 330, 572);
  const tipH = tipW * (tipImage.height / tipImage.width);
  const anchorX = lightTip ? tipW * -0.09 : tipW * 0.16;
  const anchorY = lightTip ? tipH * 0.9 : tipH * 0.84;

  ctx.globalAlpha = lightTip ? 0.52 : isLightTheme() ? 0.32 : 0.98;
  ctx.drawImage(tipImage, -anchorX, -anchorY, tipW, tipH);

  const glow = ctx.createRadialGradient(0, 10, 6, 0, 10, 120);
  if (isLightTheme()) {
    glow.addColorStop(0, "rgba(143, 100, 43, 0.16)");
    glow.addColorStop(0.36, "rgba(143, 100, 43, 0.05)");
    glow.addColorStop(1, "rgba(143, 100, 43, 0)");
  } else {
    glow.addColorStop(0, "rgba(132, 196, 191, 0.48)");
    glow.addColorStop(0.36, "rgba(132, 196, 191, 0.13)");
    glow.addColorStop(1, "rgba(132, 196, 191, 0)");
  }
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 10, 112 + Math.sin(seconds * 0.7) * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawReadoutPanel(x, y, w, h) {
  if (width < 760) {
    return;
  }

  ctx.save();
  ctx.globalAlpha = isLightTheme() ? 0.52 : 0.72;
  ctx.fillStyle = isLightTheme() ? "rgba(244, 242, 236, 0.5)" : "rgba(10, 11, 10, 0.58)";
  ctx.strokeStyle = isLightTheme() ? "rgba(143, 100, 43, 0.14)" : "rgba(244, 240, 232, 0.16)";
  ctx.lineWidth = 1;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = isLightTheme() ? "rgba(111, 91, 62, 0.58)" : "rgba(255, 255, 255, 0.94)";
  ctx.font = "11px Consolas, monospace";
  ctx.fillText("topography output", x + 16, y + 23);

  const pad = 16;
  const imgX = x + pad;
  const imgY = y + 38;
  const imgW = w - pad * 2;
  const imgH = h - 54;
  ctx.globalAlpha = isLightTheme() ? 0.58 : 0.94;
  ctx.drawImage(textureCanvas, 0, 0, textureCanvas.width, textureCanvas.height, imgX, imgY, imgW, imgH);
  ctx.globalAlpha = 0.2;
  ctx.strokeStyle = isLightTheme() ? "rgba(143, 100, 43, 0.3)" : "rgba(244, 240, 232, 0.8)";
  ctx.strokeRect(imgX, imgY, imgW, imgH);
  ctx.restore();
}

function draw(time) {
  frame = time;
  drawBackground();
  drawSurface(time);
  document.documentElement.classList.add("stm-ready");
  if (canvasAnimationEnabled) {
    animationFrameId = window.requestAnimationFrame(draw);
  }
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
  pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  pointer.active = true;
});

const GROUP_CAROUSEL_INTERVAL = 3200;
const HERO_GALLERY_REVEAL_DELAY = 3500;

function initializeGroupCarousels() {
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll(".group-carousel-track img"));
    const nextButton = carousel.querySelector(".group-carousel-next");
    const isHeroGallery = carousel.hasAttribute("data-hero-gallery");
    if (!slides.length) {
      return;
    }

    let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains("is-active")));
    let timer = null;
    let hoverPaused = false;
    let focusPaused = false;
    let pointerFocus = false;

    const setSlide = (nextIndex) => {
      activeIndex = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, index) => {
        const isActive = index === activeIndex;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const isPaused = () => hoverPaused || focusPaused || carousel.matches(":hover");

    const start = () => {
      if (reduceMotion || isPaused() || slides.length < 2 || timer) {
        return;
      }
      timer = window.setInterval(() => {
        if (!isPaused()) {
          setSlide(activeIndex + 1);
        }
      }, GROUP_CAROUSEL_INTERVAL);
    };

    const restart = () => {
      stop();
      start();
    };

    setSlide(activeIndex);
    if (isHeroGallery) {
      carousel.addEventListener("hero-gallery:revealed", start, { once: true });
    } else {
      start();
    }

    carousel.addEventListener("pointerdown", () => {
      pointerFocus = true;
      window.setTimeout(() => {
        pointerFocus = false;
      }, 0);
    });

    nextButton?.addEventListener("click", () => {
      setSlide(activeIndex + 1);
      restart();
    });

    const pauseForHover = () => {
      hoverPaused = true;
      stop();
    };

    const resumeAfterHover = () => {
      hoverPaused = false;
      start();
    };

    carousel.addEventListener("mouseenter", pauseForHover);
    carousel.addEventListener("pointerenter", pauseForHover);
    carousel.addEventListener("mouseleave", resumeAfterHover);
    carousel.addEventListener("pointerleave", resumeAfterHover);

    carousel.addEventListener("focusin", () => {
      if (!pointerFocus) {
        focusPaused = true;
        stop();
      }
    });

    carousel.addEventListener("focusout", () => {
      focusPaused = false;
      start();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });
  });
}

function initializeHeroGalleryReveal() {
  const hero = document.querySelector("body[data-page='home'] .hero");
  if (!hero || !hero.querySelector("[data-hero-gallery]")) {
    return;
  }

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  window.setTimeout(
    () => {
      hero.classList.add("hero-gallery-active");
      hero.querySelector("[data-hero-gallery]")?.dispatchEvent(new Event("hero-gallery:revealed"));
      // The canvas is only the opening transition; stop it once the photo gallery takes over.
      canvasAnimationEnabled = false;
      window.cancelAnimationFrame(animationFrameId);
    },
    reduceMotion ? 0 : HERO_GALLERY_REVEAL_DELAY,
  );
}

async function initialize() {
  initializeThemeToggle();
  initializeLanguageToggle();
  initializeMobileNavigation();
  initializeGroupCarousels();
  initializeHeroGalleryReveal();

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const canAnimateCanvas = window.innerWidth > 820 && !reduceMotion;
  if (!canvas || !ctx || !canAnimateCanvas) {
    return;
  }

  [tipImageLight, tipImageDark, scanTextureImageLight, scanTextureImageDark] = await Promise.all([
    loadImage("assets/stm-tip-cutout-light.png?v=1"),
    loadImage("assets/stm-tip-cutout.png?v=4"),
    loadImage("assets/stm-scan-texture-alt.png?v=1"),
    loadImage("assets/stm-scan-texture.png"),
  ]);

  rebuildTipForTheme();
  rebuildTextureForTheme();

  resize();
  animationFrameId = window.requestAnimationFrame(draw);
}

initialize();
