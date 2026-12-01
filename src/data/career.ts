import type { CareerExperience } from '@/types/career'

export const careerExperiences: CareerExperience[] = [
  {
    id: 'sample-current',
    type: 'project',
    startDate: '2026-06',
    title: '个人开发者',
    location: "中国·广东·广州",
    description: '',
    achievements: [],
    technologies: [
      'Python', 'FastAPI', 'PostgreSQL', 'Doris', 'LangGraph', 'Vue3', 'TypeScript'
    ],
    projects: [
      {
        id: 'data-pilot',
        name: '数据分析Agent',
        description: '面向广告优化师及运营的报表分析助手',
        contributions: [
          '独立设计开发数据分析 Agent：基于LangGraph 编排实现“意图识别→澄清反问→指标定位→SQL 组装执行→流式推送”的完整分析链路',
          '设计数仓元数据层：将数据表结构、字段关系、维度信息及原子/复合指标体系录入PostgreSQL，作为Agent 的语义上下文，支撑多维度下钻分析与复合指标查询',
          '安全设计：数据权限由服务端Tool 强制注入、不受用户Prompt 控制；SQL 执行层限制只读查询，降低Prompt 注入导致越权访问及危险数据库操作的风险',
          '通过Prompt 工程引导Agent 对模糊问题主动反问澄清（如确认目标游戏与分析维度），避免臆测查询，提升回答可信度',
          '基于Vue3+TypeScript 实现问数界面，后端SSE 流式推送分析过程'
        ],
        technologies: [
          'FastAPI', 'PostgreSQL', 'Doris', 'LangGraph', 'Vue3', 'TypeScript', 'Tailwind CSS'
        ],
        url: 'https://github.com/hbx286/data-pilot',
      },
    ],
  },
  {
    id: 'work-experience-B',
    type: 'work',
    startDate: '2025-07',
    endDate: '2026-05',
    title: 'B公司',
    subtitle: 'Python 开发工程师',
    location: "中国·广东·广州",
    // description: '',
    achievements: [
      '负责游戏大数据平台后端开发，覆盖游戏数据接入、权限设计与多维报表查询等核心服务，支撑投放、运营、客服及媒介的数据需求',
      '参与数仓分层建模（ODS→DWD→DWS→ADS）与 ETL 流程建设',
      '参与业务需求评审，基于数据规模与查询模式评估技术可行性，制定技术方案并推动落地',
      '完成部分前端功能开发（Vue 3 + TypeScript），实现全栈交付',
    ],
    technologies: [
      'FastAPI', 'Tortoise ORM', 'PostgreSQL', 'Doris', 'Docker',
      'Vue3', 'TypeScript', 'Tailwind CSS', 'APScheduler',
    ],
    projects: [
      {
        id: 'game-data-platform',
        name: '游戏大数据平台',
        description: '支撑投放、运营等4类角色的游戏发行数据分析平台',
        contributions: [
          '负责平台核心后端开发：设计并实现多维报表、自定义指标、行为日志分析等模块的接口，支撑8类业务报表及 6 类关键用户行为日志查询',
          '设计多维度数据权限体系：通过 APScheduler 定时同步飞书组织架构，结合游戏项目维度实现“组织+游戏”双轴权限控制，保障数据隔离',
          '基于 Doris 构建 ODS→DWD→DWS→ADS 分层数仓模型，并完成多维报表开发',
          '完成配套前端功能开发 (Vue 3 + TypeScript + Tailwind CSS)'
        ],
        technologies: [
          'FastAPI', 'Tortoise ORM', 'PostgreSQL', 'Doris', 'Docker', 'Vue3', 'TypeScript', 'Tailwind CSS', 'APScheduler'
        ],
      },
    ],
  },
  {
    id: 'work-experience-A',
    type: 'work',
    startDate: '2023-06',
    endDate: '2025-06',
    title: 'A公司',
    subtitle: '后端开发工程师',
    location: "中国·广东·广州",
    // description: '回顾这一阶段接触的问题，以及形成的工程经验。',
    achievements: [
      '参与游戏推广系统、游戏运营平台的数据库结构设计与后端接口开发',
      '参与数据处理链路建设，业务覆盖广告投放、媒体数据采集、用户归因、运营报表及风控处置等场景',
      '负责巨量引擎、腾讯广告等多家媒体MarketingAPI 接入，并基于FastAPI、Celery、Redis、ClickHouse等技术完成异步任务、数据采集及查询服务开发',
      '参与线上接口性能优化、服务部署与问题排查，持续改善接口响应效率与系统稳定性',
      '定期进行代码审查，与团队分享最佳实践，持续提升代码质量与可维护性',
    ],
    technologies: [
      'Python', 'FastAPI', 'Asyncio', 'SQLAlchemy', 'MySQL', 'Redis', 'ClickHouse', 'Celery', 'RabbitMQ', 'Schedule', 'httpx', 'Kubernetes'
    ],
    projects: [
      {
        id: 'game-promotion-platform',
        name: '游戏推广平台',
        description: '面向广告优化师的多媒体一站式投放管理平台',
        contributions: [
          '负责平台后端核心开发：集成巨量引擎、腾讯广告等 13 家媒体 Marketing API，实现广告投放的跨平台统一管理，替代优化师逐平台重复操作',
          '针对媒体 API 异步延迟返回的特性（如广告分包），基于 Celery + RabbitMQ 构建异步任务链路，通过任务重试与状态轮询处理媒体侧异步结果',
          '参与曝光/点击数据的采集与入库方案（FastAPI + Redis + Celery），支撑多渠道数据的统一存储，为归因匹配打下数据基础',
          '基于定时增量任务与 Redis 缓存完成点击/注册数据匹配，实现用户近实时归因',
          '基于 Schedule + httpx 实现转化数据回传至媒体端，助力广告模型优化，转化事件媒体回传成功率稳定在95%以上'
        ],
        technologies: [
          'FastAPI', 'Asyncio', 'SQLAlchemy', 'MySQL', 'Redis', 'Celery', 'RabbitMQ', 'Schedule', 'httpx', 'Kubernetes'
        ],
      },
      {
        id: 'game-operation-platform',
        name: '游戏运营平台',
        description: '面向运营团队的用户行为监控与风控处置平台',
        contributions: [
          '基于ClickHouse 构建运营报表的指标计算与多维查询',
          '对接研发侧用户接口，落地封禁、限制等风控处置能力，打通恶意行为“识别→处置”闭环',
          '通过定时任务扫描聊天记录、登录、设备等多源数据，按规则识别恶意行为（如恶意发言、引流等），并推送告警至运营群，辅助运营快速响应'
        ],
        technologies: [
          'FastAPI', 'MySQL', 'SQLAlchemy', 'ClickHouse', 'Kubernetes'
        ],
      },
      {
        id: 'game-sdk-server',
        name: '游戏 SDK 服务端',
        description: '游戏 SDK 服务端，提供游戏 SDK 的接入、数据上报、数据分析等功能',
        contributions: [
          '负责游戏 SDK 服务端的开发：提供游戏 SDK 的接入、数据上报、数据分析等功能',
          '负责游戏 SDK 服务端的维护：确保游戏 SDK 服务端的稳定运行'
        ],
        technologies: [
          'FastAPI', 'SQLAlchemy', 'MySQL', 'Redis', 'Celery', 'RabbitMQ', 'Kubernetes'
        ],
      },
    ],
  },
  {
    id: 'education',
    type: 'education',
    startDate: '2019-09',
    endDate: '2023-06',
    title: '某大学',
    subtitle: '本科·电子信息工程',
    location: "中国·广东·广州",
    description: '',
    technologies: [
      'Python', 'Flask', 'MySQL', 'OpenCV-Python', 'Nginx'
    ],
    projects: [
      {
        id: 'education-project',
        name: '基于云计算与深度学习的三文鱼新鲜度识别',
        description: '基于云平台开发小程序对采集的三文鱼肉进行新鲜度检测，用户可使用小程序通过本地上传三文鱼肉图片或拍摄三文鱼肉图片从而得知三文鱼是否新鲜以及预测出存放时间，可供用户购买时参考决策。',
        contributions: [
          '服务部署', '数据预处理', '神经网络搭建与模型训练', '小程序上线'
        ],
        technologies: [
          'Python', 'Flask', 'MySQL', 'OpenCV-Python', 'PyTorch', 'WXML', 'WXSS', 'JavaScript', 'uWSGI', 'Nginx'
        ],
      }
    ]
  },
]
