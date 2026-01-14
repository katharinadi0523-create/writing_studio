# 新星·Writing Studio

一个智能 AI 写作工作台应用，基于 React + TypeScript + Vite 构建。

## 功能特性

- ✨ **双模式写作**：通用模式和智能体模式（@ 触发）
- 📝 **分步骤生成**：可选择先生成大纲再生成正文，或直接生成全文
- 💬 **对话交互**：类似 Claude/ChatGPT 的对话界面
- 📄 **富文本编辑**：基于 Tiptap 的 Markdown 编辑器
- 🎯 **流式输出**：模拟 AI 逐字生成效果
- 🎨 **AI 划词工具栏**：选中文字后可进行润色、扩写、精简、续写

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **react-resizable-panels** - 可拖拽布局
- **Tiptap** - 富文本编辑器
- **CSS Modules** - 样式管理

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
writing-studio/
├── src/
│   ├── components/          # React 组件
│   │   ├── DashboardLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Chat.tsx
│   │   ├── Editor.tsx
│   │   ├── InputBox.tsx
│   │   ├── AgentSelector.tsx
│   │   ├── OutlineCard.tsx
│   │   ├── FloatingMenu.tsx
│   │   └── MessageList.tsx
│   ├── hooks/               # 自定义 Hooks
│   │   └── useEditor.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 使用说明

### 基本流程

1. **输入指令**：在对话区的输入框中输入您的写作需求
2. **选择智能体**（可选）：输入 `@` 符号选择特定的智能体助手
3. **分步骤生成**：
   - 开启"分步骤生成"：AI 会先生成大纲，确认后生成正文
   - 关闭"分步骤生成"：AI 直接生成完整内容
4. **查看结果**：生成的内容会流式输出到右侧编辑器
5. **编辑优化**：选中编辑器中的文字，使用悬浮工具栏进行 AI 编辑

### 智能体列表

- 📊 周报生成助手
- 📈 行业研报 Agent
- 📝 产品文档助手
- ✍️ 营销文案助手

## 开发说明

当前版本使用 Mock 数据模拟 AI 生成过程。实际部署时需要：

1. 集成真实的 AI API（如 OpenAI、Claude 等）
2. 实现文件上传和解析功能
3. 实现知识库挂载功能
4. 优化流式输出的性能

## 许可证

MIT

