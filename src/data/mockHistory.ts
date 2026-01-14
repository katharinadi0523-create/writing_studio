import { mockFullContent, getOutlineByQuery, getContentByQuery } from './mockData'

export interface HistorySession {
  id: string
  title: string
  time: string
  query: string
  outline?: string[]
  content?: string
}

// 动态生成历史会话的函数
export function createHistorySession(query: string, title?: string): HistorySession {
  const outline = getOutlineByQuery(query)
  const content = getContentByQuery(query)
  
  return {
    id: Date.now().toString(),
    title: title || generateTitleFromQuery(query),
    time: '刚刚',
    query,
    outline,
    content,
  }
}

function generateTitleFromQuery(query: string): string {
  // 优先匹配更具体的query
  if (query.includes('约翰逊下台') || query.includes('社论')) {
    return '约翰逊下台：政治责任与民主制度的反思'
  } else if (query.includes('通知') && query.includes('国庆加班')) {
    return '关于国庆期间加班3倍工资补贴的通知'
  } else if (query.includes('中国AI Agent项目报告') || query.includes('2025年H1')) {
    return '2025年H1中国AI Agent项目报告'
  } else if (query.includes('油气价格') || query.includes('油气')) {
    return '10月油气价格分析'
  } else if (query.includes('AI') || query.includes('人工智能')) {
    return '2025年AI行业分析报告'
  } else if (query.includes('周报') || query.includes('工作周报')) {
    return '周报生成 - 第3周'
  } else if (query.includes('产品需求') || query.includes('需求文档')) {
    return '产品需求文档'
  }
  return query.length > 20 ? query.substring(0, 20) + '...' : query
}

export const mockHistorySessions: HistorySession[] = [
  {
    id: '1',
    title: '10月油气价格分析',
    time: '今天',
    query: '帮我写一篇10月的油气价格分析',
    outline: [
      '一、国际原油价格走势分析',
      '二、国内外需求分析',
      '三、国内外供给分析',
      '四、风险与建议',
    ],
    content: mockFullContent,
  },
  {
    id: '2',
    title: '2025年AI行业分析报告',
    time: '2小时前',
    query: '写一份2025年AI行业分析报告',
    outline: [
      '1. 市场综述：从"试点验证"迈向"规模化应用"',
      '2. 竞争格局：巨头割据与差异化竞争',
      '3. 重点中标行业与场景分析',
      '4. 2025年招投标市场三大新趋势',
    ],
    content: `这是一份基于2025年最新市场招投标数据的中国B端大模型行业调研报告。

---

# 2025年中国B端大模型行业中标项目调研报告

## 1. 市场综述：从"试点验证"迈向"规模化应用"

2025年是中国大模型B端商业化的**爆发元年**。招投标市场数据显示，大模型项目已不再局限于早期的技术咨询或小规模PoC（概念验证），而是深度嵌入生产系统。

* **市场规模：** 仅2025年第一季度，中国大模型相关项目中标金额已突破 **24.67亿元**，同比增长近9倍。
* **中标走势：** 截至2025年11月，主流云厂商大模型相关中标项目累计达 **291个**，总金额突破 **21亿元**（注：此项统计仅限纯模型平台及应用，不含大规模算力基建）。
* **核心驱动：** 央国企的"AI+"行动计划成为市场增长的主要引擎。

## 2. 竞争格局：巨头割据与差异化竞争

2025年的B端市场呈现出明显的"头雁效应"，百度、阿里、华为、火山引擎（字节）四强争霸，但在细分维度上各有千秋。

| 厂商 | 市场表现与核心优势 | 典型中标领域 |
| --- | --- | --- |
| **百度智能云** | **中标王**。2025年1-11月中标数95个，金额7.1亿元，稳居行业第一。 | 能源、金融、央国企总部 |
| **阿里云** | **收入规模第一**。在AI IaaS+PaaS+MaaS综合市场占有率约35.8%，通义系列在企业调用量领先。 | 互联网、政务云、泛行业 |
| **火山引擎** | **流量与推理王**。在大模型公有云调用量领域占比近50%，主打极致性价比。 | 营销、视频、社交、电商 |
| **华为云** | **国产化首选**。凭借昇腾算力+盘古大模型的软硬一体优势，在政企私有化部署中占据高位。 | 政务、制造、矿山 |

## 3. 重点中标行业与场景分析

2025年的中标项目显示，大模型正从"通用"转向"行业化"。

### 3.1 核心落地行业

* **政务与央国企（占比 >60%）：** 主要是部委及省市级的"政务大模型"平台建设，以及中信、招商局、国家电网等大型央企的集团级底座项目。
* **金融行业：** 侧重于智能投研、合规审计、智能客服，例如百度中标的中信金控智能财富顾问项目。
* **工业与能源：** 侧重于设备预测性维护、安全生产排查，如国家电网的"光明电力大模型"。

### 3.2 热门应用场景

1. **AI Agent（智能体）集成：** 超过40%的中标项目包含Agent调度平台，用于连接企业内嵌系统（ERP/CRM）。
2. **大模型一体机：** 针对数据敏感行业，私有化部署的"大模型一体机"项目在2025年上半年出现爆发式增长。
3. **多模态分析：** 视频理解与图像识别在安防、质检等场景的中标项目增多。

## 4. 2025年招投标市场三大新趋势

* **从"训练"转向"推理"：** 2025年上半年，生成式AI基础设施中标项目中，推理场景占比上升至 **42%**。企业更愿意为实际的API调用和业务产出买单。
* **"价格战"后的价值竞争：** 尽管Token价格大幅下降，但中标项目中"咨询+定制开发+运维"的服务费用占比显著提升，B端客户更看重行业Know-how。
* **国产化替代：** 绝大多数政府及关键信息基础设施行业的中标要求明确指出需支持国产算力（如昇腾、海光）及国产开源/闭源底座。`,
  },
  {
    id: '3',
    title: '周报生成 - 第3周',
    time: '昨天',
    query: '生成第3周的工作周报',
    content: `# 第3周工作周报

## 本周工作总结

1. 完成了项目需求分析
2. 进行了技术方案设计
3. 开始实施开发工作

## 下周计划

1. 继续推进开发进度
2. 进行代码审查
3. 准备测试环境`,
  },
  {
    id: '4',
    title: '产品需求文档',
    time: '3天前',
    query: '编写产品需求文档',
    content: `# 产品需求文档

## 产品概述

本产品旨在提供...

## 功能需求

### 核心功能
1. 功能A
2. 功能B
3. 功能C

## 技术要求

- 响应式设计
- 高性能
- 安全性`,
  },
]

