import { useState, useEffect, useRef } from 'react'
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { ChevronRight } from 'lucide-react'
import Header from './Header'
import Sidebar from './Sidebar'
import HomePage from './HomePage'
import Chat from './Chat'
import Editor from './Editor'
import { HistorySession, createHistorySession } from '../data/mockHistory'
import './DashboardLayout.css'

export default function DashboardLayout() {
  const [currentPage, setCurrentPage] = useState<'home' | 'editor'>('home')
  const [currentQuery, setCurrentQuery] = useState<string>('')
  const [selectedSession, setSelectedSession] = useState<HistorySession | null>(null)
  const [isDirectMode, setIsDirectMode] = useState(false) // 标记是否为直接生成模式
  const [directContent, setDirectContent] = useState<string | undefined>(undefined) // 直接生成模式的内容
  const [historySessions, setHistorySessions] = useState<HistorySession[]>([]) // 动态生成的历史会话
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const sidebarPanelRef = useRef<any>(null)

  const handleStartWriting = (query: string, directMode: boolean = false, content?: string) => {
    setCurrentQuery(query)
    setIsDirectMode(directMode)
    setDirectContent(content)
    
    // 如果是快速开始（直接模式），创建历史会话并添加到列表
    if (directMode) {
      const newSession = createHistorySession(query)
      setSelectedSession(newSession)
      // 添加到历史会话列表（避免重复）
      setHistorySessions((prev) => {
        // 检查是否已存在相同query的会话
        const exists = prev.some(s => s.query === query)
        if (!exists) {
          return [newSession, ...prev]
        }
        return prev
      })
    } else {
      setSelectedSession(null)
    }
    
    setCurrentPage('editor')
    // 开始对话后自动收起侧边栏
    setIsSidebarCollapsed(true)
  }

  const handleSelectSession = (session: HistorySession) => {
    setSelectedSession(session)
    setCurrentQuery(session.query)
    setCurrentPage('editor')
    // 选择会话后自动收起侧边栏
    setIsSidebarCollapsed(true)
  }

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed)
  }

  // 当收起状态改变时，调整Panel大小
  useEffect(() => {
    if (sidebarPanelRef.current) {
      if (isSidebarCollapsed) {
        sidebarPanelRef.current.collapse()
      } else {
        sidebarPanelRef.current.resize(20)
      }
    }
  }, [isSidebarCollapsed])

  if (currentPage === 'home') {
    return (
      <div className="dashboard-layout">
        <Header />
        <div className="dashboard-content">
          <PanelGroup direction="horizontal">
            <Panel 
              ref={sidebarPanelRef}
              defaultSize={20} 
              minSize={isSidebarCollapsed ? 0 : 15} 
              maxSize={30}
              collapsible
            >
              <Sidebar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                onSelectSession={handleSelectSession}
                customSessions={historySessions}
                isCollapsed={isSidebarCollapsed}
                onToggleCollapse={toggleSidebar}
              />
            </Panel>
            {!isSidebarCollapsed && <PanelResizeHandle className="resize-handle" />}
            <Panel defaultSize={80}>
              <HomePage onStartWriting={handleStartWriting} />
            </Panel>
          </PanelGroup>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-layout">
      <Header />
      <div className="dashboard-content">
        <PanelGroup direction="horizontal">
          <Panel 
            ref={sidebarPanelRef}
            defaultSize={isSidebarCollapsed ? 0 : 20} 
            minSize={isSidebarCollapsed ? 0 : 15} 
            maxSize={30}
            collapsible
          >
            <Sidebar
              currentPage={currentPage}
              onNavigate={setCurrentPage}
              onSelectSession={handleSelectSession}
              selectedSessionId={selectedSession?.id}
              customSessions={historySessions}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={toggleSidebar}
            />
          </Panel>
          {!isSidebarCollapsed && <PanelResizeHandle className="resize-handle" />}
          <Panel defaultSize={40} minSize={30}>
            <Chat initialQuery={currentQuery} selectedSession={selectedSession} isDirectMode={isDirectMode} />
          </Panel>
          <PanelResizeHandle className="resize-handle" />
          <Panel defaultSize={40} minSize={30}>
            <Editor
              initialContent={selectedSession?.content || directContent}
              title={selectedSession?.title || '未命名文档'}
            />
          </Panel>
        </PanelGroup>
        {isSidebarCollapsed && (
          <button className="sidebar-toggle-btn" onClick={toggleSidebar} title="展开侧边栏">
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

