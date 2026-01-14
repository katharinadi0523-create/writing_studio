import { HistorySession, mockHistorySessions } from '../data/mockHistory'
import { ChevronLeft } from 'lucide-react'
import './Sidebar.css'

interface SidebarProps {
  currentPage: 'home' | 'editor'
  onNavigate: (page: 'home' | 'editor') => void
  onSelectSession?: (session: HistorySession) => void
  selectedSessionId?: string
  customSessions?: HistorySession[]
  isCollapsed?: boolean
  onToggleCollapse?: () => void
}

export default function Sidebar({
  currentPage,
  onNavigate,
  onSelectSession,
  selectedSessionId,
  customSessions = [],
  isCollapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const handleSessionClick = (session: HistorySession) => {
    if (onSelectSession) {
      onSelectSession(session)
    }
  }

  // 合并自定义会话和默认会话，自定义会话在前（最新的在前）
  const allSessions = [...customSessions, ...mockHistorySessions]

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {!isCollapsed && (
        <>
          <div className="sidebar-header">
            <button className="sidebar-collapse-btn" onClick={onToggleCollapse} title="收起侧边栏">
              <ChevronLeft size={16} />
            </button>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => onNavigate('home')}
            >
              首页
            </button>
            <button
              className={`nav-item ${currentPage === 'editor' ? 'active' : ''}`}
              onClick={() => onNavigate('editor')}
            >
              编辑
            </button>
          </nav>

          <div className="sidebar-section">
            <h3 className="section-title">历史会话</h3>
            <div className="history-list">
              {allSessions.map((session) => (
                <div
                  key={session.id}
                  className={`history-item ${selectedSessionId === session.id ? 'active' : ''}`}
                  onClick={() => handleSessionClick(session)}
                >
                  <div className="history-title">{session.title}</div>
                  <div className="history-time">{session.time}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </aside>
  )
}

