# Vercel 部署指南

本项目已配置好，可以直接通过 GitHub 部署到 Vercel。

## 部署步骤

### 1. 准备 GitHub 仓库

确保项目已推送到 GitHub：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. 在 Vercel 中部署

1. 访问 [Vercel](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择你的 GitHub 仓库
5. Vercel 会自动检测到这是一个 Vite 项目，配置如下：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. 点击 "Deploy"

### 3. 自动部署

- 每次推送到 `main` 分支时，Vercel 会自动重新部署
- 可以通过 Vercel Dashboard 查看部署状态和日志

## 项目配置说明

### vercel.json

项目已包含 `vercel.json` 配置文件，包含以下设置：

- **构建命令**: `npm run build`
- **输出目录**: `dist`
- **路由重写**: 所有路由都重定向到 `index.html`（支持 React Router）

### 环境变量

当前项目**不需要**环境变量，所有数据都是 mock 数据。

如果将来需要添加环境变量：

1. 在 Vercel Dashboard 中进入项目设置
2. 找到 "Environment Variables" 部分
3. 添加所需的变量（如 `VITE_API_URL`）
4. 重新部署

### 路由配置

项目使用 React Router，包含以下路由：

- `/` - 主页面（DashboardLayout）
- `/workflow` - 工作流编辑器（WorkflowStudio）

所有路由都会正确重定向到 `index.html`，确保 SPA 路由正常工作。

## 构建输出

构建后的文件位于 `dist/` 目录：

```
dist/
├── index.html
├── assets/
│   ├── index-*.css
│   └── index-*.js
```

## 注意事项

1. **Node.js 版本**: Vercel 会自动使用合适的 Node.js 版本（通常是最新的 LTS 版本）

2. **依赖安装**: 确保 `package.json` 中的依赖都已正确列出

3. **构建优化**: 当前构建输出有警告（chunk 大小超过 500KB），可以考虑：
   - 使用动态导入 (`import()`) 进行代码分割
   - 配置 `build.rollupOptions.output.manualChunks`

4. **CORS**: 如果将来需要调用外部 API，可能需要配置 CORS 策略

## 故障排除

### 部署失败

1. 检查构建日志中的错误信息
2. 确保所有依赖都在 `package.json` 中
3. 检查 Node.js 版本兼容性

### 路由 404 错误

如果直接访问 `/workflow` 等路由出现 404，检查 `vercel.json` 中的 `rewrites` 配置是否正确。

### 资源加载失败

确保所有静态资源路径使用相对路径，而不是绝对路径。

## 本地测试构建

在部署前，可以在本地测试构建：

```bash
npm run build
npm run preview
```

这会启动一个本地服务器预览构建结果。
