import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import './OutlineCard.css'

interface OutlineCardProps {
  outline: string[]
  onConfirm: () => void
  hasExistingContent?: boolean
}

export default function OutlineCard({ outline, onConfirm, hasExistingContent }: OutlineCardProps) {
  const [showConfirm, setShowConfirm] = useState(false)

  const handleConfirmClick = () => {
    if (hasExistingContent) {
      setShowConfirm(true)
    } else {
      onConfirm()
    }
  }

  const handleDialogConfirm = () => {
    setShowConfirm(false)
    onConfirm()
  }

  return (
    <>
      <div className="outline-card">
        <div className="outline-header">
          <h3>生成大纲</h3>
          <p className="outline-subtitle">请确认大纲后开始生成正文</p>
        </div>
        <div className="outline-list">
          {outline.map((item, index) => (
            <div key={index} className="outline-item">
              <span className="outline-number">{index + 1}</span>
              <span className="outline-text">{item}</span>
            </div>
          ))}
        </div>
        <button className="outline-confirm-btn" onClick={handleConfirmClick}>
          确认并生成
        </button>
      </div>
      {showConfirm && (
        <ConfirmDialog
          message="编辑器已有内容，确认覆盖并重新生成吗？"
          onConfirm={handleDialogConfirm}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  )
}

