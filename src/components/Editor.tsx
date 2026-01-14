import { useEditor as useTiptapEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import FloatingMenu from './FloatingMenu'
import EditorToolbar from './EditorToolbar'
import { useEditor, setGlobalEditorInstance } from '../hooks/useEditor'
import { useEffect, useRef, useState } from 'react'
import { markdownToHtml } from '../utils/markdownToHtml'
import './Editor.css'

interface EditorProps {
  initialContent?: string
  title?: string
}

export default function Editor({ initialContent, title = '未命名文档' }: EditorProps) {
  const { content, isStreaming } = useEditor()
  const isUpdatingRef = useRef(false)
  const [hasInitialized, setHasInitialized] = useState(false)
  const [docTitle, setDocTitle] = useState(title)
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const titleInputRef = useRef<HTMLInputElement>(null)

  const editor = useTiptapEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
      }),
      Placeholder.configure({
        placeholder: 'AI 生成的内容将显示在这里...',
      }),
    ],
    content: initialContent || '',
    editorProps: {
      attributes: {
        class: 'editor-content',
      },
    },
  })

  // 注册编辑器实例到全局
  useEffect(() => {
    if (editor) {
      setGlobalEditorInstance(editor)
    }
  }, [editor])

  // 当title prop变化时更新docTitle
  useEffect(() => {
    setDocTitle(title)
  }, [title])

  // 当开始编辑标题时，聚焦输入框
  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus()
      titleInputRef.current.select()
    }
  }, [isEditingTitle])

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDocTitle(e.target.value)
  }

  const handleTitleBlur = () => {
    setIsEditingTitle(false)
    if (!docTitle.trim()) {
      setDocTitle('未命名文档')
    }
  }

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      setIsEditingTitle(false)
      if (!docTitle.trim()) {
        setDocTitle('未命名文档')
      }
    } else if (e.key === 'Escape') {
      setDocTitle(title)
      setIsEditingTitle(false)
    }
  }

  const handleExport = () => {
    if (!editor) return
    
    const html = editor.getHTML()
    
    // 创建Markdown格式的导出内容
    const markdown = convertHtmlToMarkdown(html)
    
    // 创建Blob并下载
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${docTitle || '未命名文档'}.md`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const convertHtmlToMarkdown = (html: string): string => {
    // 简单的HTML到Markdown转换
    let markdown = html
      .replace(/<h1>(.*?)<\/h1>/g, '# $1\n\n')
      .replace(/<h2>(.*?)<\/h2>/g, '## $1\n\n')
      .replace(/<h3>(.*?)<\/h3>/g, '### $1\n\n')
      .replace(/<h4>(.*?)<\/h4>/g, '#### $1\n\n')
      .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
      .replace(/<em>(.*?)<\/em>/g, '*$1*')
      .replace(/<u>(.*?)<\/u>/g, '<u>$1</u>')
      .replace(/<li>(.*?)<\/li>/g, '- $1\n')
      .replace(/<p>(.*?)<\/p>/g, '$1\n\n')
      .replace(/<br\s*\/?>/g, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
    
    // 清理多余的空行
    markdown = markdown.replace(/\n{3,}/g, '\n\n')
    
    return markdown.trim()
  }


  // 初始化时加载历史内容，或当initialContent变化时更新
  useEffect(() => {
    if (editor && initialContent) {
      // 将Markdown转换为HTML，然后设置到编辑器
      const html = markdownToHtml(initialContent)
      editor.commands.setContent(html, false)
      setHasInitialized(true)
    } else if (editor && !initialContent) {
      // 如果没有初始内容，重置状态
      editor.commands.clearContent()
      setHasInitialized(false)
    }
  }, [editor, initialContent])

  useEffect(() => {
    if (!editor || content === undefined) return
    if (isUpdatingRef.current) return
    if (initialContent && !hasInitialized) return // 等待初始化完成

    // 获取当前编辑器内容（纯文本，用于比较长度）
    const currentText = editor.getText()
    
    // 如果新内容长度大于当前内容，说明是流式追加
    if (content.length > currentText.length) {
      isUpdatingRef.current = true
      const newText = content.slice(currentText.length)
      // 移动到文档末尾并插入新内容
      const { state } = editor
      const { tr } = state
      const endPos = tr.doc.content.size
      tr.insertText(newText, endPos)
      editor.view.dispatch(tr)
      isUpdatingRef.current = false
      
      // 流式输出完成后，重新解析整个内容以应用Markdown格式
      // 使用setTimeout延迟执行，避免频繁更新
      if (!isStreaming) {
        setTimeout(() => {
          if (editor && content) {
            const html = markdownToHtml(content)
            editor.commands.setContent(html, false)
          }
        }, 100)
      }
    } else if (content.length === 0 && currentText.length > 0 && !initialContent) {
      // 如果内容被清空，清空编辑器（但保留初始内容）
      editor.commands.clearContent()
    } else if (content !== currentText && content.length <= currentText.length && content.length > 0 && !initialContent) {
      // 如果内容完全不同或更短，则完全替换
      // 将Markdown转换为HTML后设置
      const html = markdownToHtml(content)
      editor.commands.setContent(html, false)
    }
  }, [editor, content, isStreaming, initialContent, hasInitialized])

  return (
    <div className="editor-container">
      <div className="editor-header">
        <div className="editor-title-wrapper">
          {isEditingTitle ? (
            <input
              ref={titleInputRef}
              type="text"
              className="editor-title-input"
              value={docTitle}
              onChange={handleTitleChange}
              onBlur={handleTitleBlur}
              onKeyDown={handleTitleKeyDown}
            />
          ) : (
            <h2
              className="editor-title"
              onClick={() => setIsEditingTitle(true)}
              title="点击编辑标题"
            >
              {docTitle}
            </h2>
          )}
        </div>
        <div className="editor-header-right">
          {isStreaming && (
            <div className="streaming-indicator">
              <span className="streaming-dot" />
              <span>正在生成...</span>
            </div>
          )}
          <button className="export-btn" onClick={handleExport} title="导出文档">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 2v8m0 0l-3-3m3 3l3-3M2 12h12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            导出
          </button>
        </div>
      </div>
      {editor && <EditorToolbar editor={editor} />}
      <div className="editor-wrapper">
        {editor && <FloatingMenu editor={editor} />}
        <div className="editor-content-wrapper">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  )
}

