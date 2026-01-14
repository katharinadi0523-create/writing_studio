import { useState, useRef } from 'react'
import { BookOpen } from 'lucide-react'
import AgentSelector from './AgentSelector'
import './InputBox.css'

interface InputBoxProps {
  onSend: (query: string, selectedAgent?: string) => void
  isStepByStep: boolean
  onStepByStepChange: (value: boolean) => void
  onKnowledgeBaseClick?: () => void
  placeholder?: string
}

export default function InputBox({ onSend, isStepByStep, onStepByStepChange, onKnowledgeBaseClick, placeholder }: InputBoxProps) {
  const [input, setInput] = useState('')
  const [showAgentSelector, setShowAgentSelector] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState<string | undefined>()
  const [cursorPosition, setCursorPosition] = useState(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const agents = [
    { id: 'oil-gas-analysis', name: '油气价格分析', icon: '📊' },
    { id: 'work-summary', name: '工作总结', icon: '📝' },
    { id: 'weekly-report', name: '周报生成助手', icon: '📊' },
    { id: 'industry-report', name: '行业研报 Agent', icon: '📈' },
    { id: 'product-doc', name: '产品文档助手', icon: '📋' },
    { id: 'marketing', name: '营销文案助手', icon: '✍️' },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    const cursorPos = e.target.selectionStart
    setInput(value)
    setCursorPosition(cursorPos)

    // 检查是否输入了 @
    if (value[cursorPos - 1] === '@') {
      setShowAgentSelector(true)
    } else {
      setShowAgentSelector(false)
    }
  }

  const handleAgentSelect = (agentId: string) => {
    const agent = agents.find((a) => a.id === agentId)
    if (agent && textareaRef.current) {
      // 替换 @ 为选中的智能体标签
      const beforeAt = input.substring(0, cursorPosition - 1)
      const afterAt = input.substring(cursorPosition)
      const newInput = `${beforeAt}@${agent.name} ${afterAt}`
      setInput(newInput)
      setSelectedAgent(agentId)
      setShowAgentSelector(false)

      // 重新聚焦并设置光标位置
      setTimeout(() => {
        if (textareaRef.current) {
          const newCursorPos = beforeAt.length + agent.name.length + 2
          textareaRef.current.focus()
          textareaRef.current.setSelectionRange(newCursorPos, newCursorPos)
        }
      }, 0)
    }
  }

  const handleSend = () => {
    if (input.trim()) {
      onSend(input.trim(), selectedAgent)
      setInput('')
      setSelectedAgent(undefined)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="input-box-container">
      <div className="input-box-wrapper">
        <div className="input-toolbar">
          <button className="toolbar-btn" title="知识库" onClick={onKnowledgeBaseClick} type="button">
            <BookOpen size={16} strokeWidth={2} />
          </button>
          <div className="toolbar-divider" />
          <label className="step-toggle">
            <input
              type="checkbox"
              checked={isStepByStep}
              onChange={(e) => onStepByStepChange(e.target.checked)}
            />
            <span className="toggle-label">分步骤生成</span>
          </label>
        </div>
        <div className="input-area">
          {selectedAgent && (
            <div className="agent-tag">
              {agents.find((a) => a.id === selectedAgent)?.icon}{' '}
              {agents.find((a) => a.id === selectedAgent)?.name}
            </div>
          )}
          <textarea
            ref={textareaRef}
            className="input-textarea"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || "输入指令，使用 @ 选择智能体..."}
            rows={1}
          />
          <button className="send-btn" onClick={handleSend} disabled={!input.trim()}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 8l12-6L8 14l-2-6-4-2z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
      {showAgentSelector && (
        <AgentSelector agents={agents} onSelect={handleAgentSelect} onClose={() => setShowAgentSelector(false)} />
      )}
    </div>
  )
}

