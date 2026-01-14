import { createContext, useContext, useState, ReactNode } from 'react'

interface EditorContextType {
  content: string
  isStreaming: boolean
  streamToEditor: (text: string) => Promise<void>
  clearEditor: () => void
  hasContent: () => boolean
}

const EditorContext = createContext<EditorContextType | undefined>(undefined)

// 全局编辑器实例引用
let globalEditorInstance: any = null

export function setGlobalEditorInstance(editor: any) {
  globalEditorInstance = editor
}

export function EditorProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)

  const streamToEditor = async (text: string) => {
    setIsStreaming(true)
    setContent('')

    // 模拟流式输出：按词输出（保留空格）
    const words = text.split(/(\s+)/) // 保留空格
    let currentContent = ''

    for (let i = 0; i < words.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 30)) // 每个词延迟 30ms
      currentContent += words[i]
      setContent(currentContent)
    }

    setIsStreaming(false)
  }

  const clearEditor = () => {
    setContent('')
    setIsStreaming(false)
    // 同时清空编辑器实例的内容
    if (globalEditorInstance) {
      globalEditorInstance.commands.clearContent()
    }
  }

  const hasContent = () => {
    // 检查流式内容
    if (content.trim().length > 0) {
      return true
    }
    // 检查编辑器实例是否有内容
    if (globalEditorInstance) {
      const editorText = globalEditorInstance.getText()
      const editorHTML = globalEditorInstance.getHTML()
      return editorText.trim().length > 0 || (editorHTML && editorHTML.trim() !== '<p></p>')
    }
    return false
  }

  return (
    <EditorContext.Provider value={{ content, isStreaming, streamToEditor, clearEditor, hasContent }}>
      {children}
    </EditorContext.Provider>
  )
}

export function useEditor() {
  const context = useContext(EditorContext)
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider')
  }
  return context
}

