import { useState, useEffect, useRef } from 'react'
import InputBox from './InputBox'
import OutlineCard from './OutlineCard'
import MessageList from './MessageList'
import KnowledgeBaseModal from './KnowledgeBaseModal'
import { useEditor } from '../hooks/useEditor'
import { getOutlineByQuery, getContentByQuery } from '../data/mockData'
import { HistorySession } from '../data/mockHistory'
import './Chat.css'

interface ChatProps {
  initialQuery?: string
  selectedSession?: HistorySession | null
  isDirectMode?: boolean
}

interface KnowledgeBase {
  id: string
  name: string
  itemCount: number
  size: string
  lastModified: string
}

export default function Chat({ initialQuery, selectedSession, isDirectMode = false }: ChatProps) {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])
  const [outline, setOutline] = useState<string[] | null>(null)
  const [currentQuery, setCurrentQuery] = useState<string>('')
  const [isStepByStep, setIsStepByStep] = useState(!isDirectMode) // 直接模式时关闭分步骤
  const [showKnowledgeBaseModal, setShowKnowledgeBaseModal] = useState(false)
  const [mountedKnowledgeBases, setMountedKnowledgeBases] = useState<KnowledgeBase[]>([])
  const { streamToEditor, clearEditor, hasContent } = useEditor()
  const processedInitialQueryRef = useRef<string | null>(null)
  const processedSessionIdRef = useRef<string | null>(null)

  // 如果有选中的历史会话，加载历史数据
  useEffect(() => {
    // 如果已经处理过这个会话，不再重复处理
    if (selectedSession) {
      if (processedSessionIdRef.current === selectedSession.id) {
        return
      }
      processedSessionIdRef.current = selectedSession.id
      processedInitialQueryRef.current = null // 清除initialQuery标记
      
      // 加载历史消息
      const historyMessages: Array<{ role: 'user' | 'assistant'; content: string }> = [
        { role: 'user', content: selectedSession.query },
      ]
      setCurrentQuery(selectedSession.query)
      
      if (selectedSession.outline) {
        historyMessages.push({
          role: 'assistant',
          content: `根据您的需求，我基于文件内容与检索到的信息，拟写了如下大纲，是否确认使用如下大纲生成？或者请告诉我您的修改建议，我会基于此重新生成。\n\n${selectedSession.outline.map((item, idx) => `${idx + 1}. ${item}`).join('\n')}`,
        })
        setOutline(selectedSession.outline)
      } else {
        setOutline(null)
      }
      setMessages(historyMessages)
    } else if (initialQuery && processedInitialQueryRef.current !== initialQuery) {
      // 新查询，根据模式决定生成方式（只处理一次）
      processedInitialQueryRef.current = initialQuery
      processedSessionIdRef.current = null // 清除session标记
      setCurrentQuery(initialQuery)
      setMessages([])
      setOutline(null)
      
      if (isDirectMode) {
        // 直接生成模式：跳过大纲，直接生成全文
        const userMessage = { role: 'user' as const, content: initialQuery }
        setMessages([userMessage])
        simulateDirectGeneration(initialQuery)
      } else {
        // 分步骤模式：生成大纲
        simulateOutlineGeneration(initialQuery, undefined, true)
      }
    } else if (!initialQuery && !selectedSession) {
      // 清空状态
      processedInitialQueryRef.current = null
      processedSessionIdRef.current = null
      setMessages([])
      setOutline(null)
      setCurrentQuery('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSession?.id, initialQuery])

  const handleClear = () => {
    setMessages([])
    setOutline(null)
    setCurrentQuery('')
    clearEditor()
    // 清除处理标记，允许重新处理
    processedInitialQueryRef.current = null
    processedSessionIdRef.current = null
  }

  const handleSend = async (query: string, selectedAgent?: string) => {
    // 处理智能体选择：如果query中包含@智能体名称，提取实际query
    let actualQuery = query
    if (selectedAgent) {
      const agent = agents.find((a) => a.id === selectedAgent)
      if (agent && query.includes(`@${agent.name}`)) {
        // 移除@智能体名称，保留后面的实际query
        actualQuery = query.replace(`@${agent.name}`, '').trim()
        // 如果没有实际query，根据智能体生成默认query
        if (!actualQuery) {
          if (selectedAgent === 'oil-gas-analysis') {
            actualQuery = '帮我写一篇10月的油气价格分析'
          } else if (selectedAgent === 'work-summary') {
            actualQuery = '生成第3周的工作周报'
          } else if (selectedAgent === 'weekly-report') {
            actualQuery = '生成第3周的工作周报'
          } else if (selectedAgent === 'industry-report') {
            actualQuery = '写一份2025年AI行业分析报告'
          } else if (selectedAgent === 'product-doc') {
            actualQuery = '编写产品需求文档'
          } else if (selectedAgent === 'marketing') {
            actualQuery = '写一份营销方案'
          }
        }
      }
    }
    
    // 添加用户消息（显示原始query，包含智能体标签）
    const userMessage = { role: 'user' as const, content: query }
    setMessages((prev) => [...prev, userMessage])
    setCurrentQuery(actualQuery)
    // 清除之前的处理标记，允许新消息处理
    processedInitialQueryRef.current = null
    processedSessionIdRef.current = null
    // 清除大纲，因为这是新消息
    setOutline(null)

    if (isStepByStep) {
      // 逻辑 A: 生成大纲（延迟生成，模拟AI思考）
      await simulateOutlineGeneration(actualQuery, selectedAgent)
    } else {
      // 逻辑 B: 直接生成全文
      await simulateDirectGeneration(actualQuery, selectedAgent)
    }
  }

  // 智能体列表（用于处理智能体选择）
  const agents = [
    { id: 'oil-gas-analysis', name: '油气价格分析', icon: '📊' },
    { id: 'work-summary', name: '工作总结', icon: '📝' },
    { id: 'weekly-report', name: '周报生成助手', icon: '📊' },
    { id: 'industry-report', name: '行业研报 Agent', icon: '📈' },
    { id: 'product-doc', name: '产品文档助手', icon: '📋' },
    { id: 'marketing', name: '营销文案助手', icon: '✍️' },
  ]

  const simulateOutlineGeneration = async (query: string, _selectedAgent?: string) => {
    // 模拟 AI 思考时间（延迟1-2秒）
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const generatedOutline = getOutlineByQuery(query)
    setOutline(generatedOutline)

    // 添加 AI 回复消息（显示大纲）
    const assistantMessage = {
      role: 'assistant' as const,
      content: `根据您的需求，我基于文件内容与检索到的信息，拟写了如下大纲，是否确认使用如下大纲生成？或者请告诉我您的修改建议，我会基于此重新生成。\n\n${generatedOutline.map((item, idx) => `${idx + 1}. ${item}`).join('\n')}`,
    }
    setMessages((prev) => [...prev, assistantMessage])
  }

  const simulateDirectGeneration = async (query: string, _selectedAgent?: string) => {
    // 添加 AI 思考消息
    const thinkingMessage = {
      role: 'assistant' as const,
      content: '正在生成内容...',
    }
    setMessages((prev) => [...prev, thinkingMessage])

    // 根据query生成对应的内容
    const content = getContentByQuery(query)
    
    // 确保内容不为空
    if (content && content.trim().length > 0) {
      await streamToEditor(content)
      // 生成完成后，移除"正在生成内容..."消息，替换为完成消息
      setMessages((prev) => {
        const filtered = prev.filter(msg => msg.content !== '正在生成内容...')
        return [...filtered, {
          role: 'assistant' as const,
          content: '内容已生成完成，请查看右侧编辑器。',
        }]
      })
    } else {
      // 如果没有匹配的内容，显示错误消息
      setMessages((prev) => {
        const filtered = prev.filter(msg => msg.content !== '正在生成内容...')
        return [...filtered, {
          role: 'assistant' as const,
          content: '抱歉，未能生成内容。请尝试更具体的描述。',
        }]
      })
    }
  }

  const handleConfirmOutline = async () => {
    // 添加用户确认消息
    const confirmMessage = { role: 'user' as const, content: '确认大纲并生成' }
    setMessages((prev) => [...prev, confirmMessage])
    
    // 添加AI确认回复
    const aiConfirmMessage = { role: 'assistant' as const, content: '确认生成' }
    setMessages((prev) => [...prev, aiConfirmMessage])
    
    // 如果编辑器有内容，先清空
    if (hasContent()) {
      clearEditor()
    }
    
    setOutline(null)
    // 使用当前query生成对应的全文内容
    const content = getContentByQuery(currentQuery)
    await streamToEditor(content)
  }

  // 获取当前会话标题
  const getChatTitle = () => {
    if (selectedSession) {
      return selectedSession.title
    }
    if (currentQuery) {
      // 根据query生成标题
      if (currentQuery.includes('油气价格') || currentQuery.includes('油气')) {
        return '10月油气价格分析'
      } else if (currentQuery.includes('AI') || currentQuery.includes('人工智能')) {
        return '2025年AI行业分析报告'
      } else if (currentQuery.includes('周报') || currentQuery.includes('工作周报')) {
        return '周报生成 - 第3周'
      } else if (currentQuery.includes('产品需求') || currentQuery.includes('需求文档')) {
        return '产品需求文档'
      }
      return currentQuery.length > 20 ? currentQuery.substring(0, 20) + '...' : currentQuery
    }
    return '新会话'
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>{getChatTitle()}</h2>
        <div className="chat-header-actions">
          <button className="chat-header-btn" onClick={handleClear}>清空</button>
          <button className="chat-header-btn">记忆</button>
          <button className="chat-header-btn">参数</button>
          <button className="chat-header-btn">×</button>
        </div>
      </div>
      <div className="chat-messages">
        {mountedKnowledgeBases.length > 0 && (
          <div className="knowledge-base-banner">
            <div className="kb-banner-icon">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4 4h8v8H4V4zm1 1v6h6V5H5zM6 7h4M6 9h4M6 11h3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="kb-banner-content">
              <span className="kb-banner-title">已挂载知识库：</span>
              <div className="kb-banner-tags">
                {mountedKnowledgeBases.map((kb) => (
                  <span key={kb.id} className="kb-banner-tag">
                    {kb.name}
                  </span>
                ))}
              </div>
            </div>
            <button 
              className="kb-banner-remove" 
              onClick={() => setMountedKnowledgeBases([])}
              title="移除所有知识库"
            >
              ×
            </button>
          </div>
        )}
        <MessageList messages={messages} />
        {outline && (
          <OutlineCard
            outline={outline}
            onConfirm={handleConfirmOutline}
            hasExistingContent={hasContent()}
          />
        )}
      </div>
      <div className="chat-input-area">
        <InputBox
          onSend={handleSend}
          isStepByStep={isStepByStep}
          onStepByStepChange={setIsStepByStep}
          onKnowledgeBaseClick={() => setShowKnowledgeBaseModal(true)}
          placeholder="您好,有什么可以帮您?"
        />
        <div className="chat-disclaimer">内容由AI生成,仅供参考</div>
      </div>
      {showKnowledgeBaseModal && (
        <KnowledgeBaseModal 
          onClose={() => setShowKnowledgeBaseModal(false)}
          onConfirm={(selectedBases) => {
            setMountedKnowledgeBases(selectedBases)
            // 添加系统消息提示知识库已挂载
            if (selectedBases.length > 0) {
              const kbNames = selectedBases.map(kb => kb.name).join('、')
              const systemMessage = {
                role: 'assistant' as const,
                content: `已成功挂载知识库：${kbNames}。AI 将基于这些知识库的内容为您生成内容。`,
              }
              setMessages((prev) => [...prev, systemMessage])
            }
          }}
        />
      )}
    </div>
  )
}

