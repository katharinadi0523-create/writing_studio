import { useState } from 'react'
import './KnowledgeBaseModal.css'

interface KnowledgeBase {
  id: string
  name: string
  itemCount: number
  size: string
  lastModified: string
}

interface KnowledgeBaseModalProps {
  onClose: () => void
  onConfirm?: (selectedBases: KnowledgeBase[]) => void
}

export default function KnowledgeBaseModal({ onClose, onConfirm }: KnowledgeBaseModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBases, setSelectedBases] = useState<Set<string>>(new Set())

  const knowledgeBases: KnowledgeBase[] = [
    {
      id: '1',
      name: '我的知识库-5',
      itemCount: 1,
      size: '25.795 KB',
      lastModified: '2025-11-11 17:36:00',
    },
    {
      id: '2',
      name: '我的知识库-1e',
      itemCount: 3,
      size: '41.308 KB',
      lastModified: '2025-11-04 09:27:34',
    },
    {
      id: '3',
      name: '我的知识库-1',
      itemCount: 2,
      size: '1.381 KB',
      lastModified: '2025-11-03 14:54:14',
    },
    {
      id: '4',
      name: '我的知识库-2',
      itemCount: 0,
      size: '0 KB',
      lastModified: '2025-11-03 14:32:04',
    },
    {
      id: '5',
      name: '我的知识库-3',
      itemCount: 5,
      size: '30.892 KB',
      lastModified: '2025-11-03 14:30:12',
    },
  ]

  const handleAdd = (id: string) => {
    const newSelected = new Set(selectedBases)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedBases(newSelected)
  }

  const filteredBases = knowledgeBases.filter((kb) =>
    kb.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="knowledge-base-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>选择知识库</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-toolbar">
          <div className="search-box">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zm0-8a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM11.5 11l-2-2"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="搜索知识库名称"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="refresh-btn" title="刷新">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 8a6 6 0 0 1 6-6v2M14 8a6 6 0 0 1-6 6v-2M2 8l4-4M14 8l-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button className="create-btn">
            创建知识库 +
          </button>
        </div>

        <div className="modal-content">
          <div className="knowledge-base-list">
            {filteredBases.map((kb) => (
              <div key={kb.id} className="knowledge-base-item">
                <div className="kb-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4 4h12v12H4V4zm1 1v10h10V5H5zM6 7h8M6 9h8M6 11h5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="kb-info">
                  <div className="kb-name">{kb.name}</div>
                  <div className="kb-meta">
                    {kb.itemCount}个 · {kb.size} · {kb.lastModified}
                  </div>
                </div>
                <div className="kb-actions">
                  <button className="view-btn">查看</button>
                  <button
                    className={`add-btn ${selectedBases.has(kb.id) ? 'added' : ''}`}
                    onClick={() => handleAdd(kb.id)}
                  >
                    {selectedBases.has(kb.id) ? '已添加' : '添加'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <div className="pagination-info">共{filteredBases.length}条</div>
          <div className="pagination-controls">
            <button className="page-btn">‹</button>
            <span className="page-number">1</span>
            <button className="page-btn">›</button>
            <select className="page-size">
              <option>10条/页</option>
              <option>20条/页</option>
              <option>50条/页</option>
            </select>
            <span className="goto-text">前往</span>
            <input type="number" className="goto-input" defaultValue={1} />
            <span className="goto-text">页</span>
          </div>
          <div className="modal-footer-actions">
            <button className="modal-cancel-btn" onClick={onClose}>取消</button>
            <button 
              className="modal-confirm-btn" 
              onClick={() => {
                const selected = knowledgeBases.filter(kb => selectedBases.has(kb.id))
                if (onConfirm) {
                  onConfirm(selected)
                }
                onClose()
              }}
            >
              确认 ({selectedBases.size})
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

