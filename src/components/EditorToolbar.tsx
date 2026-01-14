import { useEditor as useTiptapEditor } from '@tiptap/react'
import { Undo2, Redo2, Bold, Italic, Underline, Strikethrough, Code, Link, List, ListOrdered, Quote, Code2, AlignLeft, AlignCenter, AlignRight, AlignJustify, Image, Table, Minus, X, Maximize } from 'lucide-react'
import './EditorToolbar.css'

interface EditorToolbarProps {
  editor: ReturnType<typeof useTiptapEditor> | null
}

export default function EditorToolbar({ editor }: EditorToolbarProps) {
  if (!editor) return null

  return (
    <div className="editor-toolbar">
      <div className="toolbar-group">
        <button
          className={`toolbar-btn ${editor.isActive('undo') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().undo().run()}
          title="撤销"
          type="button"
        >
          <Undo2 size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('redo') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().redo().run()}
          title="重做"
          type="button"
        >
          <Redo2 size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <select className="toolbar-select" title="字号">
          <option>默认字号</option>
          <option>12px</option>
          <option>14px</option>
          <option>16px</option>
          <option>18px</option>
          <option>20px</option>
        </select>
        <select className="toolbar-select" title="字体">
          <option>默认字体</option>
          <option>宋体</option>
          <option>黑体</option>
          <option>微软雅黑</option>
        </select>
        <select className="toolbar-select" title="行高">
          <option>默认行高</option>
          <option>1.0</option>
          <option>1.5</option>
          <option>2.0</option>
        </select>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <select className="toolbar-select" title="正文">
          <option>正文</option>
          <option>标题1</option>
          <option>标题2</option>
          <option>标题3</option>
        </select>
        <button
          className={`toolbar-btn ${editor.isActive('bold') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="加粗"
          type="button"
        >
          <Bold size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('italic') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          title="斜体"
          type="button"
        >
          <Italic size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('underline') ? 'active' : ''}`}
          onClick={() => {
            if (editor.isActive('underline')) {
              editor.chain().focus().unsetMark('underline').run()
            } else {
              editor.chain().focus().setMark('underline').run()
            }
          }}
          title="下划线"
          type="button"
        >
          <Underline size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('strike') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          title="删除线"
          type="button"
        >
          <Strikethrough size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('code') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleCode().run()}
          title="代码"
          type="button"
        >
          <Code size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('link') ? 'active' : ''}`}
          onClick={() => {
            const url = window.prompt('请输入链接地址:')
            if (url) {
              editor.chain().focus().extendMarkRange('link').setMark('link', { href: url }).run()
            } else if (editor.isActive('link')) {
              editor.chain().focus().unsetMark('link').run()
            }
          }}
          title="链接"
          type="button"
        >
          <Link size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="文字颜色">
          <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>A</span>
        </button>
        <button className="toolbar-btn" title="高亮">
          <span style={{ background: 'yellow', padding: '2px 4px', fontWeight: 'bold' }}>A</span>
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <button
          className={`toolbar-btn ${editor.isActive('bulletList') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          title="无序列表"
          type="button"
        >
          <List size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('orderedList') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          title="有序列表"
          type="button"
        >
          <ListOrdered size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('blockquote') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          title="引用"
          type="button"
        >
          <Quote size={16} strokeWidth={2} />
        </button>
        <button
          className={`toolbar-btn ${editor.isActive('codeBlock') ? 'active' : ''}`}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          title="代码块"
          type="button"
        >
          <Code2 size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="左对齐" type="button">
          <AlignLeft size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="居中" type="button">
          <AlignCenter size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="右对齐" type="button">
          <AlignRight size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="两端对齐" type="button">
          <AlignJustify size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <button className="toolbar-btn" title="图片" type="button">
          <Image size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="表格" type="button">
          <Table size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="分割线" type="button">
          <Minus size={16} strokeWidth={2} />
        </button>
        <button className="toolbar-btn" title="清除格式" type="button">
          <X size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="toolbar-group toolbar-group-right">
        <button className="toolbar-btn" title="全屏" type="button">
          <Maximize size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}

