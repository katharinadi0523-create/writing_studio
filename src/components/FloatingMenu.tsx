import { useEditor as useTiptapEditor } from '@tiptap/react'
import { useState, useEffect } from 'react'
import './FloatingMenu.css'

interface FloatingMenuProps {
  editor: ReturnType<typeof useTiptapEditor>
}

export default function FloatingMenu({ editor }: FloatingMenuProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [selectedText, setSelectedText] = useState('')

  useEffect(() => {
    const handleSelectionChange = () => {
      const { from, to } = editor.state.selection
      const selected = editor.state.doc.textBetween(from, to)

      if (selected.length > 0) {
        setSelectedText(selected)
        // 获取选中文本的位置（相对于编辑器视图）
        const startPos = editor.view.coordsAtPos(from)
        const endPos = editor.view.coordsAtPos(to)
        
        // 获取编辑器容器的位置
        const editorElement = editor.view.dom.closest('.editor-content-wrapper')
        if (editorElement) {
          const rect = editorElement.getBoundingClientRect()
          setPosition({
            x: (startPos.left + endPos.left) / 2 - rect.left,
            y: startPos.top - rect.top - 10,
          })
        } else {
          setPosition({
            x: (startPos.left + endPos.left) / 2,
            y: startPos.top - 10,
          })
        }
        setShowMenu(true)
      } else {
        setShowMenu(false)
      }
    }

    editor.on('selectionUpdate', handleSelectionChange)
    editor.on('update', handleSelectionChange)
    return () => {
      editor.off('selectionUpdate', handleSelectionChange)
      editor.off('update', handleSelectionChange)
    }
  }, [editor])

  const handleAIEdit = async (action: 'polish' | 'expand' | 'simplify' | 'continue') => {
    if (!selectedText) return

    // 模拟 AI 编辑
    const actions = {
      polish: '润色',
      expand: '扩写',
      simplify: '精简',
      continue: '续写',
    }

    // 这里可以调用实际的 AI API
    // 现在只是模拟效果
    const mockResult = `[${actions[action]}后的内容] ${selectedText}`

    const { from, to } = editor.state.selection
    editor.chain().focus().deleteRange({ from, to }).insertContent(mockResult).run()

    setShowMenu(false)
  }

  if (!showMenu) return null

  return (
    <div
      className="floating-menu"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translateX(-50%) translateY(-100%)',
      }}
    >
      <button className="menu-btn" onClick={() => handleAIEdit('polish')}>
        润色
      </button>
      <button className="menu-btn" onClick={() => handleAIEdit('expand')}>
        扩写
      </button>
      <button className="menu-btn" onClick={() => handleAIEdit('simplify')}>
        精简
      </button>
      <button className="menu-btn" onClick={() => handleAIEdit('continue')}>
        续写
      </button>
    </div>
  )
}

