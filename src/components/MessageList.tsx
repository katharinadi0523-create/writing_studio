import './MessageList.css'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface MessageListProps {
  messages: Message[]
}

export default function MessageList({ messages }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="empty-state">
        <p>开始对话，让 AI 帮您创作内容</p>
      </div>
    )
  }

  return (
    <>
      {messages.map((message, index) => (
        <div key={index} className={`message ${message.role}`}>
          <div className="message-content">{message.content}</div>
        </div>
      ))}
    </>
  )
}

