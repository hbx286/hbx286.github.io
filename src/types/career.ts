/** 职业时间线条目的类型，用于选择对应的占位图标。 */
export type CareerEntryType =
  | 'work'
  | 'education'
  | 'project'
  | 'milestone'

export interface CareerProject {
  /** 项目在所属经历内的唯一标识，用于折叠面板的 DOM ID。 */
  id: string
  /** 项目名称。 */
  name: string
  /** 项目背景与目标简介。 */
  description?: string
  /** 个人在项目中的具体贡献。 */
  contributions?: string[]
  /** 项目使用的技术，展示为轻量标签。 */
  technologies?: string[]
  /** 项目外部链接。 */
  url?: string
}

export interface CareerExperience {
  /** 经历的全局唯一标识，同时用于列表 key 和项目面板 ID。 */
  id: string
  /** 经历类型。 */
  type: CareerEntryType
  /** 开始年月，格式为 YYYY-MM。 */
  startDate: string
  /** 结束年月，格式为 YYYY-MM；缺省表示至今。 */
  endDate?: string
  /** 经历标题，例如公司、学校或里程碑名称。 */
  title: string
  /** 职位名称或补充说明。 */
  subtitle?: string
  /** 工作职责或该阶段经历的简要介绍。 */
  description?: string
  /** Logo 图片地址；缺省或加载失败时显示类型图标。 */
  logo?: string
  /** 经历所在地。 */
  location?: string
  /** 公司、学校等对应的外部链接。 */
  url?: string
  /** 个人工作成果。 */
  achievements?: string[]
  /** 该阶段使用的技术，展示为轻量标签。 */
  technologies?: string[]
  /** 隶属于该段经历的代表项目。 */
  projects?: CareerProject[]
  /** 是否显示自动计算的持续时长；缺省时显示。 */
  showDuration?: boolean
}
