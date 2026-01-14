import { marked } from 'marked'

// 配置marked选项
marked.setOptions({
  breaks: true, // 支持换行
  gfm: true, // 支持GitHub风格的Markdown
})

// Markdown到HTML转换函数
export function markdownToHtml(markdown: string): string {
  if (!markdown) return ''
  
  try {
    // 使用marked库将Markdown转换为HTML
    const html = marked.parse(markdown) as string
    
    // 确保标题后有换行（通过添加空段落）
    let result = html
      .replace(/(<\/h[1-4]>)\s*(<[^h\/])/g, '$1\n<p></p>\n$2')
      .replace(/(<\/h[1-4]>)\s*$/g, '$1\n<p></p>')
    
    // 清理空段落
    result = result.replace(/<p><\/p>\n*/g, '')
    
    return result
  } catch (error) {
    console.error('Markdown conversion error:', error)
    return markdown
  }
}

