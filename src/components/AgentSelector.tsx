import { useEffect, useRef } from 'react'
import './AgentSelector.css'

interface Agent {
  id: string
  name: string
  icon: string
}

interface AgentSelectorProps {
  agents: Agent[]
  onSelect: (agentId: string) => void
  onClose: () => void
}

export default function AgentSelector({ agents, onSelect, onClose }: AgentSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <div className="agent-selector" ref={containerRef}>
      <div className="agent-selector-header">
        <span className="selector-title">选择智能体</span>
      </div>
      <div className="agent-list">
        {agents.map((agent) => (
          <button
            key={agent.id}
            className="agent-item"
            onClick={() => onSelect(agent.id)}
          >
            <span className="agent-icon">{agent.icon}</span>
            <span className="agent-name">{agent.name}</span>
          </button>
        ))}
        <button
          className="agent-item create-agent-item"
          onClick={() => {
            window.open('/workflow', '_blank')
            onClose()
          }}
        >
          <span className="agent-icon">+</span>
          <span className="agent-name">新建智能体</span>
        </button>
      </div>
    </div>
  )
}

