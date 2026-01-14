import { useState } from 'react'
import InputBox from './InputBox'
import KnowledgeBaseModal from './KnowledgeBaseModal'
import './HomePage.css'

interface Agent {
  id: string
  name: string
  description: string
  icon: string
}

export default function HomePage({ onStartWriting }: { onStartWriting: (query: string, directMode?: boolean) => void }) {
  const [showKnowledgeBaseModal, setShowKnowledgeBaseModal] = useState(false)
  const [isStepByStep, setIsStepByStep] = useState(true)
  const [selectedTab, setSelectedTab] = useState<'favorites' | 'organization'>('favorites')

  const agents: Agent[] = [
    {
      id: 'oil-gas-analysis',
      name: '油气价格分析',
      description: '分析每日油气价格及供需因素',
      icon: '📊',
    },
    {
      id: 'procurement-tender',
      name: '货物采购招标书',
      description: '根据货物信息、技术需求等撰写采购招标书',
      icon: '📋',
    },
    {
      id: 'work-summary',
      name: '工作总结',
      description: '输出结构化的工作总结',
      icon: '📝',
    },
    {
      id: 'gas-price-analysis',
      name: '天然气价格分析',
      description: '分析每日油气价格及供需因素',
      icon: '📈',
    },
  ]

  const quickStartPrompts = [
    {
      query: '中国AI Agent项目报告,2025年H1,主体分析部分从行业、项目细类、中标人等方面展开。',
      content: `# 2025年H1中国AI Agent项目报告

## 一、行业分析

### 1.1 行业整体概况

2025年上半年，中国AI Agent项目市场呈现爆发式增长。根据公开招投标数据统计，AI Agent相关项目中标金额较去年同期增长超过300%，显示出强劲的市场需求。

### 1.2 主要应用领域

- **金融行业**：智能投研、风险控制、客户服务等场景应用广泛
- **政务领域**：政务服务、政策咨询、智能问答等应用逐步落地
- **企业服务**：客户服务、内部知识管理、业务流程自动化等需求旺盛

## 二、项目细类分析

### 2.1 按技术类型分类

1. **对话式Agent**：占比约45%，主要用于客服、咨询等场景
2. **任务执行Agent**：占比约30%，用于自动化业务流程
3. **数据分析Agent**：占比约25%，用于数据挖掘和智能分析

### 2.2 按部署方式分类

- **云端部署**：占比约60%，适合中小企业快速接入
- **私有化部署**：占比约35%，主要面向大型企业和政府机构
- **混合部署**：占比约5%，满足特定安全要求

## 三、中标人分析

### 3.1 主要中标厂商

| 厂商 | 中标项目数 | 中标金额（亿元） | 主要优势 |
| --- | --- | --- | --- |
| 百度智能云 | 28 | 2.1 | 大模型技术领先，生态完善 |
| 阿里云 | 22 | 1.8 | 云基础设施优势，服务能力强 |
| 腾讯云 | 18 | 1.5 | 社交场景经验丰富 |
| 华为云 | 15 | 1.2 | 政企市场优势明显 |

### 3.2 中标项目特点

- **项目规模**：平均项目金额约500万元，大型项目可达5000万元以上
- **交付周期**：平均交付周期3-6个月，复杂项目需要6-12个月
- **技术要求**：普遍要求支持多模态、知识库集成、API对接等功能

## 四、市场趋势与展望

### 4.1 发展趋势

1. **技术融合**：大模型与Agent技术深度融合，能力持续提升
2. **行业定制**：针对特定行业的定制化Agent需求增长
3. **生态建设**：厂商积极构建Agent开发平台和生态

### 4.2 未来展望

预计2025年下半年，AI Agent市场将继续保持高速增长，特别是在政务、金融、医疗等垂直领域的应用将进一步深化。同时，随着技术成熟度的提升，项目交付周期有望缩短，成本也将逐步下降。`,
    },
    {
      query: '通知:国庆加班3倍工资补贴的通知,发文主体是人力部,发文日期为2020年9月26日。',
      content: `# 关于国庆期间加班3倍工资补贴的通知

**发文单位：** 人力资源部  
**发文日期：** 2020年9月26日  
**文件编号：** HR-2020-026

---

各部门、各子公司：

根据《劳动法》相关规定，为保障员工合法权益，现就2020年国庆期间加班工资补贴事宜通知如下：

## 一、适用范围

本通知适用于公司全体在岗员工，包括正式员工、合同制员工及劳务派遣人员。

## 二、补贴标准

1. **法定节假日（10月1日-10月3日）**：按日工资的300%支付加班工资
2. **调休日（10月4日-10月8日）**：按日工资的200%支付加班工资或安排补休

## 三、申请流程

1. 各部门需在9月30日前提交加班人员名单及加班时间安排
2. 人力资源部审核后，于10月15日前完成工资核算
3. 加班工资随10月份工资一并发放

## 四、注意事项

1. 各部门应合理安排工作，避免不必要的加班
2. 确需加班的，应提前报批，未经批准不得安排加班
3. 员工有权拒绝未经批准的加班安排

## 五、联系方式

如有疑问，请联系人力资源部：
- 联系人：张经理
- 电话：010-12345678
- 邮箱：hr@company.com

特此通知。

**人力资源部**  
**2020年9月26日**`,
    },
    {
      query: '基于英国首相约翰逊下台事件,写一个1000字的社论',
      content: `# 约翰逊下台：政治责任与民主制度的反思

2022年7月，英国首相鲍里斯·约翰逊宣布辞职，结束了其近三年的首相生涯。这一事件不仅标志着英国政治的一次重要转折，更引发了关于政治责任、领导力以及民主制度运行机制的深刻思考。

## 政治责任的缺失

约翰逊的下台，直接导火索是"派对门"事件。在新冠疫情期间，当普通民众严格遵守防疫规定、无法与家人团聚时，唐宁街10号却多次举办聚会，严重违反了政府自己制定的防疫政策。这一事件暴露出的不仅是个人行为的不当，更是政治责任的严重缺失。

作为国家领导人，约翰逊本应成为遵守规则的典范，却带头违反规则。这种行为不仅损害了政府的公信力，更动摇了民众对政治制度的信任。政治责任不是空洞的口号，而是需要体现在每一个具体行动中的道德准则。

## 民主制度的自我纠错

然而，约翰逊的下台也展现了民主制度的自我纠错能力。当领导人的行为严重背离公众期望时，制度机制开始发挥作用：党内压力、媒体监督、公众舆论共同推动了他的辞职。这说明了民主制度并非完美，但具有自我修复的能力。

英国的政治传统中，首相的权威并非绝对。当失去党内和公众支持时，即使是最强势的领导人也不得不面对现实。这种制衡机制虽然可能导致政治不稳定，但也防止了权力的滥用。

## 领导力的本质

约翰逊的执政风格以"打破常规"著称，这在某种程度上帮助他赢得了2019年大选。然而，领导力不仅仅是打破常规，更需要建立秩序、承担责任、赢得信任。当"打破常规"变成"无视规则"时，领导力就走向了反面。

真正的领导力应该建立在诚信、责任和尊重规则的基础上。约翰逊的失败提醒我们，无论多么有魅力的领导人，如果缺乏基本的道德底线和政治责任，最终都会失去支持。

## 对未来的启示

约翰逊的下台为英国政治带来了新的不确定性，但也为重新审视政治文化和领导标准提供了机会。未来的领导人需要从这一事件中吸取教训：政治权力不是特权，而是责任；领导地位不是终点，而是起点。

对于民主制度而言，这一事件再次证明了透明度和问责制的重要性。只有建立完善的监督机制，确保权力受到有效制约，才能维护民主制度的健康运行。

约翰逊的下台是一个时代的结束，也是新篇章的开始。它提醒我们，在民主制度中，没有人可以凌驾于规则之上，政治责任是每一个从政者必须承担的基本义务。`,
    },
  ]

  const handleSend = (query: string) => {
    // 跳转到编辑页面，传递query（普通模式）
    onStartWriting(query, false)
  }

  const handleQuickStart = (prompt: { query: string; content: string }) => {
    // 快速开始使用直接生成模式，传递内容
    onStartWriting(prompt.query, true, prompt.content)
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <div className="studio-title">
          <div className="studio-icon">⭐</div>
          <h1>新星・Writing Studio</h1>
        </div>
      </div>

      <div className="home-content">
        <div className="input-section">
          <InputBox
            onSend={handleSend}
            isStepByStep={isStepByStep}
            onStepByStepChange={setIsStepByStep}
            onKnowledgeBaseClick={() => setShowKnowledgeBaseModal(true)}
            placeholder='输入您的写作需求,例如:"帮我写一篇2025年H1中国AI项目招投标情况的调研报告" 试试输入@,使用AppForge已发布的智能体生成全文'
          />
        </div>

        <div className="agents-section">
          <div className="agents-tabs">
            <button
              className={`tab ${selectedTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setSelectedTab('favorites')}
            >
              收藏
            </button>
            <button
              className={`tab ${selectedTab === 'organization' ? 'active' : ''}`}
              onClick={() => setSelectedTab('organization')}
            >
              组织发布
            </button>
          </div>

          <div className="agents-hint">
            没找到想要的?试试
            <span 
              className="agents-hint-link"
              onClick={() => window.open('/workflow', '_blank')}
            >
              定制专属写作逻辑→新建智能体
            </span>
          </div>

          <div className="agents-grid">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="agent-card"
                onClick={() => onStartWriting(`使用${agent.name}生成内容`)}
              >
                <div className="agent-icon">{agent.icon}</div>
                <div className="agent-info">
                  <h3 className="agent-name">{agent.name}</h3>
                  <p className="agent-description">{agent.description}</p>
                </div>
              </div>
            ))}
            <div
              className="agent-card create-agent-card"
              onClick={() => window.open('/workflow', '_blank')}
            >
              <div className="agent-icon">+</div>
              <div className="agent-info">
                <h3 className="agent-name">新建智能体</h3>
                <p className="agent-description">基于模板编排智能体, 定制专属写作逻辑</p>
              </div>
            </div>
          </div>
        </div>

        <div className="quick-start-section">
          <h3 className="quick-start-title">快速开始</h3>
          <div className="quick-start-prompts">
            {quickStartPrompts.map((prompt, index) => (
              <button
                key={index}
                className="quick-start-prompt"
                onClick={() => handleQuickStart(prompt)}
              >
                {prompt.query}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showKnowledgeBaseModal && (
        <KnowledgeBaseModal onClose={() => setShowKnowledgeBaseModal(false)} />
      )}
    </div>
  )
}

