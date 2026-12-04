// Complete SiliconLab Curriculum Data (All 13 modules mandatory across all 3 age tiers: 9-12 / 12-15 / 16+)

export const AGE_TIERS = [
  {
    id: '9-12',
    label: '9–12岁',
    role: '少年创客层 · Maker',
    summary: '直觉图解 + 模块化拼装 + 即时画面反馈（约 20% 代码可见）',
  },
  {
    id: '12-15',
    label: '12–15岁',
    role: '独立构建层 · Builder',
    summary: '标准工作流 + 结构化配置与代码对照 + 故障排查（约 50% 代码可见）',
  },
  {
    id: '16+',
    label: '16岁以上',
    role: '先锋架构层 · Architect',
    summary: '底层机制权衡 + 真实工程白盒 + 安全评测与竞赛级交付（80%+ 工程透明）',
  },
];

export const PHASES = [
  {
    id: 'phase-1',
    code: 'PHASE 01',
    title: '筑基与 AI 协作',
    theme: 'cobalt',
    pinColor: '#1D4ED8',
    sticker: 'sun',
    moduleIds: ['01', '02', '03', '04', '07'],
  },
  {
    id: 'phase-2',
    code: 'PHASE 02',
    title: '3D 与全模态创造',
    theme: 'pink',
    pinColor: '#FF6B2C',
    sticker: 'cube',
    moduleIds: ['05', '06'],
  },
  {
    id: 'phase-3',
    code: 'PHASE 03',
    title: '部署、UI/UX 与全栈',
    theme: 'lime',
    pinColor: '#FF5420',
    sticker: 'underline',
    moduleIds: ['08', '09', '10'],
  },
  {
    id: 'phase-4',
    code: 'PHASE 04',
    title: '空间智能与真实交付',
    theme: 'polaroid-yellow',
    pinColor: null,
    sticker: 'shipped',
    moduleIds: ['11', '12', '13'],
  },
];

export const MODULES = [
  {
    id: '01',
    shortName: '计算机基础',
    title: '01 计算机基础',
    phaseId: 'phase-1',
    previewIcon: '💻',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '互动可视化图解 + 文件夹沙箱操作',
        focus: [
          '看懂浏览器打开一个网址时，前端与服务器之间发生了什么',
          '整理干净自己的第一个项目文件夹，认识 HTML / 图片 / JSON 文件各管什么',
          '直观理解 AI 为什么会“猜词产生幻觉”，建立 API Key 绝不外传的安全习惯',
        ],
        deliverable: '标准项目工作区 + 《AI 能力边界实验卡》',
      },
      '12-15': {
        form: '终端实操演练 + 数据格式与环境变量配置',
        focus: [
          '熟练使用命令行与包管理器（npm / uv）启动本地项目',
          '读懂并修改 JSON 与 Markdown 结构化数据，理解前后端请求参数',
          '配置 .env 环境变量隔离密钥，理解 Token 计费与上下文窗口长度限制',
        ],
        deliverable: '终端开发环境配置 + 本地安全密钥模板库',
      },
      '16+': {
        form: '网络链路剖析 + 模型架构能力与成本权衡',
        focus: [
          '利用浏览器 Network 面板分析 HTTP 状态码、请求头与流式响应（SSE）',
          '剖析注意力机制、概率采样（Temperature）与幻觉产生的统计本质',
          '制定推理模型、快模型与多模态模型在不同业务场景下的延迟与成本选型表',
        ],
        deliverable: '模型选型基准测试报告 + 标准工程脚手架',
      },
    },
    children: [
      {
        title: '概念游乐场',
        items: [
          '硬件与操作系统原理（CPU/GPU/内存/文件系统）',
          '互联网与浏览器通信（HTTP/域名/前后端请求）',
          '常见数据格式基础（JSON/Markdown/CSV）',
        ],
      },
      {
        title: '开发环境与终端基础',
        items: [
          '项目目录规范与文件路径管理',
          '命令行基础与包管理器（npm/uv/pip）',
          '环境变量、API Key 安全与隐私意识',
        ],
      },
      {
        title: 'AI 底层原理启蒙',
        items: [
          'Token、上下文窗口与注意力直观理解',
          '大模型概率预测与“幻觉”产生机制',
          '推理模型、快模型与多模态模型能力边界',
        ],
      },
    ],
  },
  {
    id: '02',
    shortName: '高效输入与协作',
    title: '02 高效输入与数字协作',
    phaseId: 'phase-1',
    previewIcon: '⌨️',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '键盘符号闯关 + 语音口述需求 + 截图圈选反馈',
        focus: [
          '掌握中英文切换与高频编程符号位置，摆脱“一指禅”找键',
          '用语音转文字（Voice-to-Prompt）条理清晰地口述作品想法',
          '页面出问题时，学会截图标出位置并说清“原本想要什么、现在变成了什么”',
        ],
        deliverable: '语音转结构化需求卡片 + 3 次精准截图修 Bug 记录',
      },
      '12-15': {
        form: 'IDE 效率快捷键 + Markdown 文档 + 录屏复现工作流',
        focus: [
          '形成多窗口分屏、全局文件搜索与编辑器高频快捷键肌肉记忆',
          '用标准 Markdown 撰写清晰的项目说明、待办清单与更新日志',
          '结合录屏与复现步骤（Step 1-2-3）向 AI 高效反馈复杂交互问题',
        ],
        deliverable: '个人 Markdown 项目手账模板 + 标准 Bug 复现单',
      },
      '16+': {
        form: '终端/编辑器极速流 + 技术设计文档（RFC）+ 日志协同排错',
        focus: [
          '构建无鼠标化的终端 + IDE 多面板高效开发工作流',
          '编写工程级技术方案文档（背景、非目标、接口约定、边界情况）',
          '提取堆栈报错（Stack Trace）与最小复现用例驱动 AI 精准定位根因',
        ],
        deliverable: '项目轻量技术规格书（Tech Spec）与排错手册',
      },
    },
    children: [
      {
        title: '盲打与键盘效率流',
        items: [
          '中英文与编程符号盲打（适配起步阶段）',
          '操作系统与 IDE 高频快捷键工作流',
          '多窗口分屏与快速文件检索习惯',
        ],
      },
      {
        title: 'AI 时代多通道表达',
        items: [
          '语音转文字（Voice-to-Prompt）高效口述需求',
          'Markdown 结构化笔记与技术文档写作',
          '截图批注、录屏复现与高效向 AI 报 Bug',
        ],
      },
    ],
  },
  {
    id: '03',
    shortName: 'Agent 与 AI 编程',
    title: '03 认识 Agent 与 AI 编程生态',
    phaseId: 'phase-1',
    previewIcon: '🤖',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '可视化闭环对比 + 模块化工具开关 + 规则卡片勾选',
        focus: [
          '直观区分“只给建议的聊天 AI”与“能自己读写文件、打开网页检查的 Coding Agent”',
          '在可视化工作台为 Agent 开启浏览器、设计图与仓库工具（理解 MCP 通用接口）',
          '制定清晰的项目安全与美学规则卡，让 Agent 每次开工自动遵守',
        ],
        deliverable: '首个由 Agent 闭环生成并自检通过的互动小网页',
      },
      '12-15': {
        form: 'CLI/IDE 实战演练 + 代码 Diff 审查 + 手写 AGENTS.md',
        focus: [
          '跑通 Coding Agent「先列计划 → 分步改文件 → 本地运行 → 验收回滚」标准流程',
          '连接 Figma / GitHub / Browser MCP 完成跨工具自动协同任务',
          '学会看懂代码改动对比（Diff），独立编写项目的 AGENTS.md 规范文件',
        ],
        deliverable: '接入 2+ 个外部 MCP 工具的项目工作区 + AGENTS.md',
      },
      '16+': {
        form: '自定义 MCP 开发 + Skill 封装 + 多智能体任务编排',
        focus: [
          '理解 Tool Use / Function Calling 底层 JSON 协议与权限沙箱机制',
          '用 Python 或 TypeScript 动手封装并调试一个自定义轻量 MCP 工具服务',
          '将高频复杂工程流程抽象为可复用 Agent Skill，设计主从 Subagent 分工',
        ],
        deliverable: '可运行的自定义 MCP Server + 专属工程 Skill 包',
      },
    },
    children: [
      {
        title: '主流模型与 Coding Agent 全景',
        items: [
          '前沿模型选型（GPT/Claude/Gemini/开源模型）',
          '现代编程 Agent（Codex/Claude Code/Cursor/Antigravity）',
          '从对话问答到“规划-写码-运行-验证”自主闭环',
        ],
      },
      {
        title: 'CLI 与终端型 Agent 工作流',
        items: [
          '命令行驱动 AI 编程的核心优势与常用指令',
          '项目规范文件（AGENTS.md/CLAUDE.md）编写',
          '沙箱权限、Diff 代码审查与安全回滚',
        ],
      },
      {
        title: 'MCP 协议与外部工具连接',
        items: [
          'MCP（Model Context Protocol）架构与核心价值',
          '连接外部工具实战（Figma/GitHub/浏览器/Blender）',
          '封装并调试自己的第一个轻量 MCP 工具',
        ],
      },
      {
        title: 'Skills、Tools 与多智能体扩展',
        items: [
          'Tool Use/Function Calling 与插件演进（替代旧版 Plugin）',
          '自定义 Agent Skills（可复用指令与工作流封装）',
          'Subagent 任务分工与 Multi-Agent 协作启蒙',
        ],
      },
    ],
  },
  {
    id: '04',
    shortName: '提示词与上下文工程',
    title: '04 提示词与上下文工程',
    phaseId: 'phase-1',
    previewIcon: '🧠',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '四要素指令拼图 + 资料去噪实验台 + 固定输出模板卡',
        focus: [
          '用「角色 + 场景 + 目标 + 边界」四要素把模糊想法变成清晰指令',
          '学会给 AI 挑对参考资料与好例子，剔除会让 AI 跑偏的干扰信息',
          '掌握“一次只改一处”的优化习惯，并学会核查 AI 回答里的事实错误',
        ],
        deliverable: '《像素闯关游戏》结构化任务卡 + v1→v3 迭代对照记录',
      },
      '12-15': {
        form: '规格驱动（PRD 先行）+ 结构化分隔上下文 + JSON 格式契约',
        focus: [
          '践行规格驱动开发（Spec-Driven）：先让 AI 协助产出清晰方案，人工确认后再写代码',
          '使用清晰标签隔离【系统指令】【背景资料】【Few-shot 示例】，防止上下文污染',
          '约定严格的 JSON / Markdown 输出结构，通过单变量对照实验定位最佳提示词版本',
        ],
        deliverable: '项目 PRD 规格文档 + 结构化 JSON 提示词模板库',
      },
      '16+': {
        form: '系统级 Context Engineering + JSON Schema + 轻量 Eval 评测集',
        focus: [
          '在有限 Token 预算下设计高信噪比动态上下文组装策略，防范提示词注入（Injection）',
          '定义严格 JSON Schema 强制输出引用依据与置信度，划定不确定时的拒答边界',
          '搭建包含 10+ 条边界测试题的轻量 Eval 评测集，量化对比每次 Prompt 改动的通过率',
        ],
        deliverable: '带 Schema 约束的工程级 System Prompt + A/B 自动化评测集',
      },
    },
    children: [
      {
        title: 'AI 使用与判断',
        items: [
          '判断任务边界：哪些交给 AI、哪些必须人主导',
          '识别 AI 幻觉、盲从与“看似合理但错误”的回答',
          'AI 伦理、学术诚信、版权与未成年人安全规范',
        ],
      },
      {
        title: '提示词架构与规格驱动',
        items: [
          '角色、背景、约束、Few-shot 与 JSON 结构化输出',
          '规格驱动开发（Spec-Driven）：先写 PRD/Plan 再编码',
          '面向产品形态的提示词设计（网页/游戏/Agent/硬件）',
        ],
      },
      {
        title: '查资料与核验答案',
        items: [
          'Deep Research 深度检索与多信源交叉比对',
          '一手技术文档阅读（官方文档/GitHub/论文摘要）',
          '区分“事实依据”与“模型推测”，建立核验清单',
        ],
      },
      {
        title: '上下文工程与评测迭代',
        items: [
          '上下文工程（Context Engineering）：喂对信息、防污染',
          '提示词版本管理与单变量对照实验（A/B 测试）',
          '轻量 Eval 评测集搭建：用标准用例量化输出质量',
        ],
      },
      {
        title: '把想法变成项目',
        items: [
          '从真实生活痛点出发的问题定义与需求收敛',
          'MVP 最小可行范围拆解与里程碑排期',
          '人机协作节奏：先问后做与关键人工确认点',
        ],
      },
    ],
  },
  {
    id: '05',
    shortName: 'AI 3D 与制造工程',
    title: '05 3D 建模、AI 3D 与制造工程',
    phaseId: 'phase-2',
    previewIcon: '🧊',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: 'AI 图生 3D + 基础布尔组合 + Bambu 一键预设实体打印',
        focus: [
          '建立三维坐标系与长宽高真实毫米（mm）尺度感，用 AI 快速生成立体造型初稿',
          '在 Blender 中进行简单底座拼接与刻字，检查模型是否悬空漏底',
          '使用 Bambu Studio 标准预设完成切片，亲手打印、拆支撑并涂装实体作品',
        ],
        deliverable: '专属 3D 打印桌面立体徽章/角色摆件实物',
      },
      '12-15': {
        form: 'AI 网格修复 + Blender MCP 建模 + 切片结构公差实战',
        focus: [
          '对比 AI 生成模型与精确尺寸建模的优劣，掌握网格减面与可打印性修复',
          '借助 Blender + 自然语言 MCP 制作多部件结构，调节层高、填充率与支撑策略',
          '导出轻量化 GLB 模型嵌入个人网页，实现鼠标拖拽 360° 交互展示',
        ],
        deliverable: '可活动关节/卡扣 3D 打印件 + Web 3D 在线展台',
      },
      '16+': {
        form: 'Python 参数化 CAD + 3DGS 扫描重建 + 多件工程装配',
        focus: [
          '使用 Python 脚本（CadQuery / Blender Python）编写参数化精密结构件（预留螺丝孔与装配公差）',
          '体验 3D 高斯泼溅（3DGS）实景扫描重建，为 PLA / PETG / TPU 不同受力场景选型耗材',
          '利用 Three.js 构建可交互的线上数字孪生产品拆解视图',
        ],
        deliverable: '参数化工程外壳/机械结构件 + Three.js 交互式产品页',
      },
    },
    children: [
      {
        title: '认识 3D 建模与空间思维',
        items: [
          '三维坐标系、网格拓扑、材质与基础光影',
          '工程 CAD（精确尺寸）与艺术雕刻建模的区别',
          '常见 3D 格式流转（STL/OBJ/GLB/3MF）',
        ],
      },
      {
        title: 'AI 3D 生成与前沿工作流',
        items: [
          '文生 3D / 图生 3D 工具链（Tripo/Meshy/Hunyuan3D）',
          'AI 生成模型的网格修复、减面与可打印性检查',
          '3D 高斯泼溅（3DGS）与现实物体扫描重建体验',
        ],
      },
      {
        title: 'Blender 与代码参数化建模',
        items: [
          'Blender 核心建模、基础材质与场景渲染',
          'Python 脚本与参数化建模（Blender Python/CadQuery）',
          'AI + Blender MCP：用自然语言驱动三维建模',
        ],
      },
      {
        title: '3D 打印、耗材与 Bambu Studio',
        items: [
          'FDM/光固化原理与耗材选型（PLA/PETG/TPU）',
          'Bambu Studio 切片实战（层高/支撑/填充/公差）',
          '结构设计原则：卡扣、壁厚、防翘边与多件组装',
        ],
      },
      {
        title: '3D 建模最优解与成品落地',
        items: [
          '混合管线决策：AI 生成 vs CAD vs Blender 选型',
          '实体成品后处理、装配、上色与功能验收',
          'Web 3D 交互展示（Three.js/Spline）嵌入作品集',
        ],
      },
    ],
  },
  {
    id: '06',
    shortName: '多模态与 AI 视频',
    title: '06 多模态创作与实时交互',
    phaseId: 'phase-2',
    previewIcon: '🎬',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '统一画风角色卡 + 游戏音效配音 + 30 秒作品演示短片',
        focus: [
          '掌握“主体 + 画风 + 配色”公式，为自己的小游戏生成风格统一的图标与角色贴图',
          '生成匹配的背景音乐、按键音效与趣味角色语音包',
          '把实机操作录屏与 AI 片头结合，剪出一段 30 秒清晰流畅的作品介绍视频',
        ],
        deliverable: '全套原创游戏/工具视听素材包 + 30 秒展示短片',
      },
      '12-15': {
        form: '参考图一致性控制 + 分镜脚本 + 60 秒高光产品 Demo 片',
        focus: [
          '运用参考垫图与局部重绘保持多张 UI 插画/游戏精灵图角色严格一致',
          '编写「痛点引入 → 核心功能实录 → 技术亮点」分镜脚本，用首尾帧控制生成过渡镜头',
          '接入 TTS 语音接口让网页作品具备动态语音播报与互动反馈',
        ],
        deliverable: '60 秒标准产品发布宣传片 + 多模态语音互动网页',
      },
      '16+': {
        form: 'Realtime 实时音视频 API + 品牌视觉资产管线 + 路演级成片',
        focus: [
          '调用低延迟 Realtime 多模态接口，开发支持实时语音打断或摄像头画面理解的交互应用',
          '建立标准化 SVG / 透明通道精灵图资产自动化裁切与压缩管线',
          '制作可用于 Product Hunt 发布、黑客松路演或海外申校提交的高水准双语 Demo 视频',
        ],
        deliverable: 'Realtime 实时多模态交互应用 + 竞赛/申校级路演宣传片',
      },
    },
    children: [
      {
        title: 'AIGC 视觉生图与资产设计',
        items: [
          '主体、构图、光影与不同风格设计（插画/像素/3D/UI）',
          '一致性控制（角色一致/参考图垫图/局部重绘）',
          '游戏精灵图、App 图标与界面插画标准化产出',
        ],
      },
      {
        title: 'AI 音频、音乐与语音交互',
        items: [
          'AI 原创配乐与产品/游戏交互音效生成',
          'TTS 语音合成与多角色配音（故事/游戏 NPC）',
          '实时语音与视觉多模态交互（Realtime API/摄像头）',
        ],
      },
      {
        title: 'AI 视频与作品集动态叙事',
        items: [
          '分镜脚本、首尾帧控制与 AI 视频生成工作流',
          '60 秒高光产品 Demo 宣传片制作（录屏+配音+特效）',
          '交互动效与产品故事短片视觉呈现',
        ],
      },
    ],
  },
  {
    id: '07',
    shortName: 'Git / GitHub 协作',
    title: '07 Git / GitHub 与开源协作',
    phaseId: 'phase-1',
    previewIcon: '🐙',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '“项目时光机”可视化存档 + 安全自检 + 个人主页装扮',
        focus: [
          '把 Git 版本提交理解为“给作品打存档点”，每次完成新功能写一句清楚的存档说明',
          '体验改坏页面后一键回到上一个正常版本，上传前必查是否误带私人密钥',
          '点亮自己的 GitHub 个人主页，置顶展示做好的作品仓库与截图',
        ],
        deliverable: '带清晰提交记录与图文说明的个人 GitHub 主页',
      },
      '12-15': {
        form: 'Branch 分支开发 + 标准 README 撰写 + PR 代码审查体验',
        focus: [
          '养成“新功能先开分支（Branch），测通再合并主干”的工程安全习惯',
          '配置完善的 .gitignore，撰写包含项目徽章、动图演示与运行步骤的高质量 README',
          '和同学或老师模拟一次 Issue 提单与 Pull Request 互相评审（Code Review）',
        ],
        deliverable: '符合开源标准的项目仓库（含多分支历史与标准 README）',
      },
      '16+': {
        form: '冲突消解 + GitHub Actions 基础 + 真实开源社区贡献',
        focus: [
          '从容定位并手动解决多人/多 Agent 并行修改引发的 Merge Conflict（合并冲突）',
          '选择合适的开源协议（MIT / Apache-2.0），编写规范的 Release 版本发布日志',
          '检索真实开源项目，完成从阅读贡献指南到提交首个文档修正或功能 PR 的突破',
        ],
        deliverable: '规范的版本发布仓库（Releases）+ 真实开源贡献记录',
      },
    },
    children: [
      {
        title: '立项与仓库初始化',
        items: [
          '项目立项文档、开源协议（MIT）与目录规范',
          '创建 GitHub 仓库与 .gitignore 配置',
          '敏感信息防泄漏规范（.env/绝不上传 API Key）',
        ],
      },
      {
        title: '版本控制与协作流',
        items: [
          'Commit 规范、版本快照、Diff 对比与安全恢复',
          'Branch 分支开发、Merge 合并与冲突处理',
          'Issue 任务跟踪与 Pull Request 代码评审体验',
        ],
      },
      {
        title: '开源社区与开发者名片',
        items: [
          '打造个人 GitHub Profile 主页与精选置顶仓库',
          '高质量 README 撰写（徽章/GIF 演示/架构图/运行说明）',
          '参与轻量开源贡献（提 Issue/修文档/首个 PR）',
        ],
      },
    ],
  },
  {
    id: '08',
    shortName: '网站部署与作品集门户',
    title: '08 网站部署与个人作品集门户',
    phaseId: 'phase-3',
    previewIcon: '🌐',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '一键云端上线 + 手机扫码真机检查 + 个人作品卡片站',
        focus: [
          '把 GitHub 仓库连上 Vercel / Cloudflare Pages，每次保存代码自动更新公开网址',
          '用手机和平板扫码打开自己的上线网址，检查图片加载与按钮点击是否顺畅',
          '上线个人第一版作品集门户主页，把做过的网页和 3D 模型集中展示',
        ],
        deliverable: '拥有真实公开 HTTPS 网址的个人作品集小站',
      },
      '12-15': {
        form: '自定义域名解析 + 预览链接（Preview URL）+ 多平台展示矩阵',
        focus: [
          '搞懂域名与 DNS 解析原理，为个人作品集绑定专属个性化域名',
          '配置云端环境变量，利用分支 Preview URL 先发给同学内测、确认无误再上正式版',
          '打通个人官网、GitHub 与 MakerWorld / Sketchfab 3D 模型主页的互链矩阵',
        ],
        deliverable: '独立域名作品集门户 + 3D/代码跨平台展示矩阵',
      },
      '16+': {
        form: '静态/全栈渲染架构 + 性能与 SEO 调优 + 线上监控分析',
        focus: [
          '深入对比静态托管（SSG）与服务端/边缘函数渲染架构的适用边界',
          '通过 Lighthouse 诊断首屏加载性能、无障碍评分与 OpenGraph 社交分享卡片元数据',
          '接入隐私友好的访问统计（Analytics）与线上运行日志，用真实访问数据指导迭代',
        ],
        deliverable: '满分性能评级的个人技术品牌门户与数据分析看板',
      },
    },
    children: [
      {
        title: '认识网站与域名系统',
        items: [
          '静态网站 vs 动态全栈应用架构对比',
          '域名注册、DNS 解析与 HTTPS 安全证书原理',
          '移动端适配、基础 SEO 与网页加载性能初检',
        ],
      },
      {
        title: '现代云端发布与项目 URL',
        items: [
          'Git 自动部署（Vercel/Cloudflare Pages/GitHub Pages）',
          '环境变量配置、预览链接（Preview URL）与自定义域名',
          '线上日志查看、故障排查与零停机迭代更新',
        ],
      },
      {
        title: '个人作品集门户与 3D 展示矩阵',
        items: [
          '搭建个人 AI 作品集官网（项目卡片+在线试玩入口）',
          '3D 模型作品平台发布（MakerWorld/Printables/Sketchfab）',
          '访问数据分析（Analytics）与持续作品集更新',
        ],
      },
    ],
  },
  {
    id: '09',
    shortName: 'AI-Native UI/UX',
    title: '09 产品思维与 AI-Native UI/UX',
    phaseId: 'phase-3',
    previewIcon: '🎨',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '三步用户旅程草图 + 审美色卡对比 + 同伴试玩观察',
        focus: [
          '动手前先画“用户打开页面第一眼看哪 → 点哪 → 得到什么反馈”三格草图',
          '学会主色/背景色/强调色三色搭配与留白对齐，一眼识别并换掉廉价杂乱的默认样式',
          '把作品递给同学或家人安静观察他们怎么点，记录 3 个卡壳的地方并改顺手',
        ],
        deliverable: '手绘/数字交互草图 + 经过真人试玩打磨的高颜值界面',
      },
      '12-15': {
        form: 'Figma 组件系统 + 完整状态设计 + Figma MCP 还原代码',
        focus: [
          '补齐真实产品必不可少的边界状态：加载中动画、空数据引导页与友好的报错提示',
          '在 Figma 中建立统一的色彩、圆角与按钮组件规范，再通过 Figma MCP 精准转成前端代码',
          '确保桌面宽屏与手机竖屏两套布局都清爽好用，打磨恰到好处的微交互反馈',
        ],
        deliverable: 'Figma 风格规范看板 + 多端自适应高还原度前端界面',
      },
      '16+': {
        form: 'AI-Native 交互范式设计 + Design Tokens + 定量可用性测试',
        focus: [
          '针对 AI 不确定性与延迟特点，设计流式输出、引用溯源高亮、画布共创与高危操作人工确认机制',
          '构建基于 CSS 变量 / Tailwind 的完整 Design Token 体系，符合对比度无障碍（WCAG）标准',
          '设计标准化用户测试任务单（完成率、耗时、困惑点），形成严谨的 UX 迭代前后对比档案',
        ],
        deliverable: 'AI-Native 交互设计系统 + 完整可用性测试研究报告',
      },
    },
    children: [
      {
        title: '产品洞察与用户交互',
        items: [
          '用户画像、痛点访谈与核心用户旅程图',
          '信息架构、线框原型与状态设计（加载/空态/报错）',
          'AI-Native 交互范式（流式输出/对话+画布协同/人工确认）',
        ],
      },
      {
        title: '现代设计系统与 Figma 协同',
        items: [
          '视觉层级、色彩对比度、排版与无障碍设计基础',
          '用 Figma 搭建组件与风格系统（告别廉价“AI 模板味”）',
          'Design-to-Code：借助 Figma MCP 精准还原界面',
        ],
      },
      {
        title: '现代前端与可用性测试',
        items: [
          '现代前端实战（HTML/CSS/TS + React/Next.js + Tailwind）',
          '多端响应式布局（PC/平板/手机）与微动效打磨',
          '真实用户可用性测试（同学/家长试玩）与体验迭代',
        ],
      },
    ],
  },
  {
    id: '10',
    shortName: 'AI 时代全栈工程化',
    title: '10 AI 时代全栈工程化',
    phaseId: 'phase-3',
    previewIcon: '⚡',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '“云端表格”直觉存储 + 安全后端转发体验 + 跨设备同步',
        focus: [
          '理解为什么关掉网页数据就没了，用可视化云数据库（Supabase 表格）存下排行榜或作品集卡片',
          '搞懂“为什么不能把 AI 密钥直接写在网页里”，在 Agent 协助下用云端小函数安全调用 AI',
          '实现电脑上提交内容、手机打开网址立刻同步看到的真实全栈初体验',
        ],
        deliverable: '支持跨设备云端存档与安全 AI 调用的互动应用',
      },
      '12-15': {
        form: '多表数据库设计 + 用户登录（Auth）+ 流式 AI 接口与跨端打包',
        focus: [
          '设计清晰的用户表与业务数据表结构，接入邮箱/第三方真实注册登录（Auth）',
          '使用轻量后端（TypeScript API / FastAPI）对接大模型流式输出，加上基础调用次数限制防刷',
          '借助浏览器控制台（DevTools）定位接口报错，并将 Web 应用打包为可安装的 PWA 或桌面程序',
        ],
        deliverable: '带独立账号体系、云端持久化与流式 AI 的全栈产品',
      },
      '16+': {
        form: 'PostgreSQL RLS 权限防线 + 向量检索 RAG + Serverless 架构观测',
        focus: [
          '编写严谨的数据库行级安全策略（RLS），从底层杜绝越权读写他人数据的安全漏洞',
          '搭建基于向量检索（pgvector）的私有知识库 RAG 管线与多轮会话记忆持久化机制',
          '实现 API 速率限制（Rate Limiting）、预算熔断保护、自动化测试与 Tauri/Electron 跨平台分发',
        ],
        deliverable: '生产级安全防护的 RAG / Agent 全栈系统（支持 Web + 桌面端）',
      },
    },
    children: [
      {
        title: '云端基础设施与 Serverless',
        items: [
          'Serverless 与边缘函数（Cloudflare Workers/Vercel）',
          '容器基础与轻量云服务器（Docker）概念认知',
          '接口限流、配额保护与 API 费用防爆机制',
        ],
      },
      {
        title: '现代数据库与状态存储',
        items: [
          '关系型数据库与 BaaS 实战（Supabase/PostgreSQL/SQLite）',
          '用户登录鉴权（Auth）与行级权限安全（RLS）',
          '向量存储与本地持久化（支撑 AI 记忆与知识库）',
        ],
      },
      {
        title: '现代轻量后端与 AI 集成',
        items: [
          'Python(FastAPI) / TypeScript API 开发（替代笨重 Java 后端）',
          'LLM API 调用、流式响应（Streaming）与结构化输出',
          'RAG 检索增强生成、Agent 记忆与工作流编排',
        ],
      },
      {
        title: '软件质量、调试与跨端演进',
        items: [
          '浏览器 DevTools 排错、自动化测试与 AI 辅助 Debug',
          'Web 走向跨端软件（PWA/Tauri/Electron/Capacitor）',
          '线上错误追踪、性能观测与稳定性验收',
        ],
      },
    ],
  },
  {
    id: '11',
    shortName: '空间计算与具身智能',
    title: '11 空间计算、XR 与具身智能',
    phaseId: 'phase-4',
    previewIcon: '🥽',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '手机/平板浏览器 WebAR 摆放 + 预制硬件模块趣味联动',
        focus: [
          '把自己在第 05 课做的 3D 模型做成零安装 WebAR 页面，用平板摄像头直接“摆在真实书桌上”',
          '体验空间设备（Quest / Vision Pro）的直觉手势与注视交互逻辑',
          '将预制开发板（ESP32）塞进自制 3D 打印外壳，实现按下物理按键触发 AI 语音播报',
        ],
        deliverable: 'WebAR 桌面增强现实展示页 或 按键语音小硬件',
      },
      '12-15': {
        form: '可交互 WebXR 3D 展厅 + 传感器驱动 AI 物理反馈',
        focus: [
          '搭建可在浏览器与头显中漫游点击的 WebXR 3D 个人作品空间展厅，注意景深与视觉舒适度',
          '连接温湿度/光线/距离等物理传感器与小屏幕，让现实环境变化实时触发 AI 判断与表情反馈',
          '完成硬件供电、走线整理与 3D 外壳装配的完整桌面原型打磨',
        ],
        deliverable: 'WebXR 空间作品展厅 或 多传感器桌面 AI 交互终端',
      },
      '16+': {
        form: '空间计算人因工程 + 端侧小模型感知 + 软硬感知执行闭环',
        focus: [
          '遵循 VisionOS / WebXR 空间界面设计准则，构建结合空间音频与手势射线交互的三维生产力/科普应用',
          '在树莓派 / ESP32-S3 上结合摄像头或麦克风与端侧轻量模型，实现低延迟本地唤醒与云端协同推理',
          '打通“物理环境感知 → AI 规划决策 → 舵机/灯光/屏幕物理执行”的完整具身智能科创原型',
        ],
        deliverable: '可用于科创竞赛答辩的具身智能软硬闭环原型系统',
      },
    },
    children: [
      {
        title: '空间计算与 VisionOS / WebXR',
        items: [
          'Apple Vision Pro/Quest 眼动与手势空间交互体验',
          '零门槛 WebXR 空间网页制作（浏览器即享 3D/AR）',
          '空间界面设计原则：景深、舒适度与空间音频',
        ],
      },
      {
        title: 'AI 硬件与具身智能原型',
        items: [
          '开源硬件与传感器联动（ESP32/树莓派 + 3D 打印外壳）',
          '端侧小模型与视觉/语音感知（桌面 AI 陪伴终端原型）',
          '软硬结合闭环：物理传感器触发 AI 决策与执行',
        ],
      },
    ],
  },
  {
    id: '12',
    shortName: '阶梯式作品集 1.0→3.0',
    title: '12 阶梯式核心作品集实战（1.0→3.0）',
    phaseId: 'phase-4',
    previewIcon: '🏆',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '趣味主题三连跳（单页可玩 → 云端记忆 → 软硬/多模态综合站）',
        focus: [
          '1.0 做出一个规则清晰、画面精致的原创学习工具或小游戏并公开上线',
          '2.0 为作品加上云端排行榜/存档与 AI 智能互动能力，邀请身边朋友真机试玩',
          '3.0 融合 3D 打印实物或演示短片，整理“我遇到了什么问题、我是怎么改进的”图文故事与 60 秒自信演讲',
        ],
        deliverable: '3 个阶梯演进的原创作品 + 图文成长档案 + 60 秒展示演讲',
      },
      '12-15': {
        form: '真实痛点驱动（MVP 验证 → 全栈 AI 系统 → 跨界完整产品）',
        focus: [
          '从校园学习或日常生活的真实痛点立项，严格走通 1.0 原型验证到 2.0 数据库+AI 全栈闭环',
          '3.0 打造有辨识度的跨界代表作，沉淀真实的同学/社团外部用户使用记录与改进迭代对比',
          '撰写专业的项目 Case Study（背景→架构图→核心难点→AI 协作边界与个人原创贡献声明）',
        ],
        deliverable: '完整个人作品集网站（含 3 个梯级项目 + 深度 Case Study）',
      },
      '16+': {
        form: '竞赛与名校申请导向（架构深度 + 可验证外部影响力 + 双语路演）',
        focus: [
          '构建具备明确技术创新点或社会价值的 3.0 旗舰项目（高星开源工具 / 独立上架软件 / 软硬结合发明）',
          '建立可核验的工程证据链：Git 提交演进、评测数据对比、真实用户活跃指标与严谨的学术/AI 诚信声明',
          '打磨对标青创赛、国际黑客松及海外顶尖院校 Maker Portfolio 标准的工程白皮书与 90 秒中英 Pitch',
        ],
        deliverable: '竞赛/名校申校级 Maker Portfolio 全套材料包与答辩路演',
      },
    },
    children: [
      {
        title: '作品集 1.0：交互工具 / 创意网页 MVP',
        items: [
          '选题：学习效率工具、趣味互动小游戏或个人主题站',
          '交付：完整 UI、公开 URL、清晰说明与迭代记录',
          '验收：独立跑通“想法→提示词→调试→上线”闭环',
        ],
      },
      {
        title: '作品集 2.0：AI Agent / 多模态全栈应用',
        items: [
          '选题：专属知识库 Agent、多模态创作台或全栈数据应用',
          '交付：真实数据库 + AI API/RAG/MCP + 用户鉴权',
          '验收：具备系统架构思维、安全意识与真实用户反馈',
        ],
      },
      {
        title: '作品集 3.0：跨界旗舰代表作',
        items: [
          '选题：上架 App/Steam 游戏、AI+3D 硬件或高星开源项目',
          '交付：外部真实用户、完整文档与可验证影响力指标',
          '验收：达到科创竞赛（青创赛/黑客松）或名校申请水准',
        ],
      },
      {
        title: '作品集叙事、答辩与申请包装',
        items: [
          'Case Study 撰写：痛点→架构→技术难点→踩坑与迭代对比',
          '透明的“AI 协作声明”与个人原创贡献举证',
          '90 秒 Pitch 演讲、Demo 视频与竞赛/升学投递策略',
        ],
      },
    ],
  },
  {
    id: '13',
    shortName: '多端上架与真实交付',
    title: '13 多端上架、分发与真实交付',
    phaseId: 'phase-4',
    previewIcon: '🚀',
    hasDemo: true,
    tiers: {
      '9-12': {
        form: '零成本公开平台发布（itch.io / PWA / MakerWorld）+ 首批真实用户反馈',
        focus: [
          '将网页工具配置为可添加到手机/平板桌面的应用图标（PWA），或把小游戏免费发布到 itch.io 独立游戏站',
          '设计吸引人的作品封面图与三句话亮点介绍，把 3D 模型同步分享到 MakerWorld',
          '收集至少 5 位真实试玩者的反馈留言，据此发布人生第一个 `v1.1` 改进版本',
        ],
        deliverable: '公开平台正式发布页 + 首批真实用户反馈与 v1.1 更新日志',
      },
      '12-15': {
        form: '浏览器插件 / TestFlight 内测上架 + 社区冷启动与版本迭代',
        focus: [
          '掌握 Chrome 浏览器扩展打包规范、小程序或 iOS TestFlight 真机内测分发流程',
          '准备规范的商店预览截图与隐私说明，在 GitHub / B站 / 小红书完成首次作品冷启动分享',
          '跟踪上线后的真实 Bug 报告与高频需求，完成从问题定位到热修复上线的闭环',
        ],
        deliverable: '扩展商店/内测渠道可安装产品 + 社区发布帖与迭代复盘',
      },
      '16+': {
        form: 'App Store / Steamworks 正式商业级提审 + Product Hunt 全球发布与数据复盘',
        focus: [
          '走通 Xcode / App Store Connect 或 Steamworks 正式提审全流程（审核准则、隐私合规、构建签名；官方注册费由家长自决）',
          '策划 Product Hunt / 开源社区全球首发资产（Tagline、互动 Demo、Maker Comment），获取外部自然增长用户',
          '基于线上留存与埋点数据撰写完整的产品全生命周期复盘报告，沉淀下一代产品构想',
        ],
        deliverable: '主流应用/游戏商店上架或全球社区发布产品 + 真实运营数据复盘报告',
      },
    },
    children: [
      {
        title: 'iOS / macOS 与 App Store 上架',
        items: [
          'Xcode / SwiftUI 打包基础与 TestFlight 真机内测',
          'App Store Connect 审核规范与隐私政策（开发者费用家长自付）',
          '商店截图、宣传文案与版本更新管理',
        ],
      },
      {
        title: 'Steam 与独立游戏发行',
        items: [
          '游戏跨平台构建（WebGL/Godot/Unity/Electron）',
          'Steamworks 后台配置、商店视觉资产与愿望单预热',
          'Steam Direct 上架费（家长自付）与 itch.io 免费先行试水',
        ],
      },
      {
        title: '多元轻量分发渠道',
        items: [
          'Chrome 浏览器扩展商店与微信/平台小程序上架',
          'Product Hunt/小红书/B站/GitHub 社区冷启动推广',
          '开源交付规范（精编 README/Release 包/贡献指南）',
        ],
      },
      {
        title: '上线后运营与复盘',
        items: [
          '真实用户反馈收集与基础埋点数据洞察',
          '线上 Bug 响应、热修复与 v1.1/v2.0 持续迭代',
          '项目终版复盘报告与下一代作品构思',
        ],
      },
    ],
  },
];

export const HOMEPAGE_WHY = [
  {
    badge: '01 · 告别过时语法死记',
    title: '不学淘汰套路，直接驾驭硅谷一线 AI 工具链',
    desc: '摒弃脱离时代的机械背代码与拼积木；从 Coding Agent、MCP 协议、上下文工程到 Bambu AI 3D 制造与现代全栈，所学即前沿工程师每日在用的真实生产力。',
    accent: '#2B59FF',
    icon: '⚡',
  },
  {
    badge: '02 · 13 门必修同课异构',
    title: '同一套完整工程闭环，按三大年龄院系精准分层',
    desc: '无论是 9 岁还是 17 岁，都完整经历从计算机基础、提示词、3D 多模态到全栈部署与上架的 13 个模块；不同院系在表达形式、代码透明度和架构深度上逐级跃迁。',
    accent: '#FF7AD9',
    icon: '🧭',
  },
  {
    badge: '03 · 真上线、真用户、真作品集',
    title: '每阶段交付带公开网址或 3D 实物的可验证代表作',
    desc: '不做锁在培训机构软件里的“玩具作业”。每个孩子最终拥有独立域名的作品集门户、开源仓库、3D 打印实物乃至上架商店/科创竞赛的旗舰成果。',
    accent: '#B8F527',
    icon: '🚀',
  },
];

export const HOMEPAGE_FAQ = [
  {
    q: '零编程基础的孩子可以直接从所在年龄院系开始吗？',
    a: '完全可以。三个年龄院系都从《01 计算机基础》与《02 高效输入与数字协作》起步，只是 9–12 岁采用直觉图解与模块化拼装，12–15 岁与 16+ 则以更高的逻辑密度快速筑基并直接切入真实项目实战。',
  },
  {
    q: '为什么三个年龄段都要上满全部 13 个模块，而不是低龄只学前几课？',
    a: '因为“做出一个真正能上线给别人用的作品”需要完整闭环（想法规格 → 视觉/3D 素材 → 交互页面 → 云端数据 → 发布上线）。9–12 岁同样能借助现代工具跑通轻量云端存档与公开上线，从小建立完整的创造者全局观。',
  },
  {
    q: '用 AI 辅助做出来的作品，在科创竞赛或名校申请中会被认可吗？',
    a: '这正是课程第 04 课与第 12 课的核心训练点：我们要求所有作品集配备严谨的《规格设计文档》《对照评测集》与透明的《AI 协作与个人原创决策声明》，清晰举证痛点定义、架构权衡与测试迭代均由学生本人主导，这恰恰是当下顶尖赛事与名校最看重的现代工程素养。',
  },
  {
    q: '每门课的“七步互动工坊”是怎么上课的？',
    a: '每门课统一遵循「01 问题现场 → 02 核心结构拆解 → 03 动手实验台 → 04 规格与配置沙箱 → 05 单变量对照迭代 → 06 实战判断力 → 07 作品集资产产出」七步闭环，拒绝枯燥听讲，每一步都在动手验证并沉淀可带走的项目资产。',
  },
];

export const SHOWCASE_PROJECTS = [
  // 9-12 少年创客院 (1.0 -> 2.0 -> 3.0)
  {
    tier: '1.0',
    ageTier: '9-12',
    age: '10岁 · 四年级（少年创客院）',
    author: 'Leo 同学',
    title: '单词地下城 · 像素闯关网页游戏',
    summary: '用四要素提示词规格定义关卡难度与生命值机制，结合统一像素风精灵图与按键音效，发布至 itch.io 获全班同学挑战。',
    tags: ['04 提示词工程', '06 多模态资产', '13 itch.io 发布'],
    tapeColor: '#B8F527',
    tilt: '-1.4deg',
    emoji: '⚔️',
    metrics: 'v1.0 → v1.2 迭代 3 版 · 32 位同学实测通关',
  },
  {
    tier: '2.0',
    ageTier: '9-12',
    age: '11岁 · 五年级（少年创客院）',
    author: 'Chloe 同学',
    title: '云端阅读打卡星系与徽章墙',
    summary: '接入轻量云数据库保存班级同学每日阅读笔记，由 AI 生成专属星球插画卡片，支持手机和平板扫码同步查看。',
    tags: ['08 网站部署', '09 界面配色排版', '10 云端表格存储'],
    tapeColor: '#93C5FD',
    tilt: '1.1deg',
    emoji: '🪐',
    metrics: '跨设备实时同步 · 累计点亮 180+ 张星球卡',
  },
  {
    tier: '3.0',
    ageTier: '9-12',
    age: '12岁 · 六年级（少年创客院）',
    author: 'Lucas 同学',
    title: 'DinoDesk · 3D 打印恐龙语音报时小站',
    summary: '用 AI 图生 3D 与 Bambu 打印机制作三角龙桌面底座，嵌入按键语音开发板，同步上线 WebAR 增强现实展示主页。',
    tags: ['05 Bambu 3D 打印', '11 WebAR + 小硬件', '12 作品集 3.0'],
    tapeColor: '#FFE047',
    tilt: '-0.9deg',
    emoji: '🦖',
    metrics: 'MakerWorld 60+ 次下载打印 · 校园科技节金奖',
  },

  // 12-15 独立构建院 (1.0 -> 2.0 -> 3.0)
  {
    tier: '1.0',
    ageTier: '12-15',
    age: '13岁 · 初一（独立构建院）',
    author: 'Noah 同学',
    title: 'FocusFlow · 白噪音与番茄钟桌面 PWA',
    summary: '通过 CLI Agent 规范化开发并配置自定义域名，支持离线安装到电脑与手机桌面，自带专注时长周报统计。',
    tags: ['03 Coding Agent', '07 Git 分支管理', '08 独立域名上线'],
    tapeColor: '#FF7AD9',
    tilt: '1.3deg',
    emoji: '⏱️',
    metrics: 'Lighthouse 性能 99 分 · 日均稳定使用 45 分钟',
  },
  {
    tier: '2.0',
    ageTier: '12-15',
    age: '14岁 · 初二（独立构建院）',
    author: 'Mia 同学',
    title: 'ClubPulse · 校园社团招新与智能排班站',
    summary: '先写 PRD 规格再驱动 Agent 开发，采用 JSON 格式契约解析学生报名意向，结合 Supabase 数据库与 Figma MCP 高还原界面。',
    tags: ['04 规格驱动开发', '09 Figma MCP', '10 Supabase 全栈'],
    tapeColor: '#B8F527',
    tilt: '-1.2deg',
    emoji: '📋',
    metrics: '服务校内 6 个社团 · 收集 210+ 份真实报名',
  },
  {
    tier: '3.0',
    ageTier: '12-15',
    age: '15岁 · 初三（独立构建院）',
    author: 'Sophia 同学',
    title: 'ChemLab XR · 初中化学分子空间展厅与插件',
    summary: '使用 Blender MCP 构建三维分子球棍模型，开发 WebXR 可交互空间实验展厅，并同步打包上架浏览器速查扩展。',
    tags: ['05 Blender MCP', '11 WebXR 空间展厅', '13 浏览器扩展上架'],
    tapeColor: '#FFE047',
    tilt: '1.0deg',
    emoji: '🧪',
    metrics: '年级化学课辅助演示采用 · 完整 Case Study 归档',
  },

  // 16+ 先锋架构院 (1.0 -> 2.0 -> 3.0)
  {
    tier: '1.0',
    ageTier: '16+',
    age: '16岁 · 高一（先锋架构院）',
    author: 'Ryan 同学',
    title: 'DiffLens · 面向学生开发者的 PR 自检 CLI 工具',
    summary: '用 TypeScript 封装自定义轻量 MCP Server，在提交代码前自动扫描密钥泄漏风险与边界遗漏，开源至 GitHub。',
    tags: ['03 自定义 MCP', '07 开源 Release', '13 社区冷启动'],
    tapeColor: '#93C5FD',
    tilt: '-1.1deg',
    emoji: '🛡️',
    metrics: 'npm 公开包发布 · 获外部开发者 85+ Stars',
  },
  {
    tier: '2.0',
    ageTier: '16+',
    age: '16岁 · 高一（先锋架构院）',
    author: 'Ethan 同学',
    title: 'CiteGuard · 科创文献核验与智能卡片系统',
    summary: '基于严格 JSON Schema 与 20 条 Eval 评测集消除模型编造引用，接入 pgvector 向量检索与 PostgreSQL 行级安全策略。',
    tags: ['04 Context & Eval', '10 PostgreSQL RAG', '12 工程白皮书'],
    tapeColor: '#FFE047',
    tilt: '1.2deg',
    emoji: '🔬',
    metrics: '引用准确率由 62% 提升至 96% · 省级青创赛一等奖',
  },
  {
    tier: '3.0',
    ageTier: '16+',
    age: '17岁 · 高二（先锋架构院）',
    author: 'Olivia 同学',
    title: 'PosturePod · 参数化外壳端侧视觉坐姿伴侣 + iOS App',
    summary: 'Python 参数化建模打印磁吸桌面云台，ESP32-S3 端侧检测久坐姿态，配套 SwiftUI 统计端通过 TestFlight 与 App Store 审核。',
    tags: ['05 参数化 CAD', '11 具身软硬闭环', '13 App Store 交付'],
    tapeColor: '#FF7AD9',
    tilt: '-1.3deg',
    emoji: '📱',
    metrics: 'Product Hunt 当日精选 · 海外名校 Maker Portfolio 录用作品',
  },
];
