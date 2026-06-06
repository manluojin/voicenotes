# VoiceNotes

一个支持语音输入的本地 Markdown 笔记应用，使用 React 18 + TypeScript + Vite 构建。

---

## 功能特性

### 核心功能
- 笔记的增删改查（CRUD）
- Markdown 实时编辑与预览
- 本地存储到 IndexedDB
- 暗色主题切换

### 亮点功能
- 语音转文字输入（Web Speech API）
- 笔记搜索（标题+内容）
- 自动保存（防抖 1 秒）
- 笔记置顶功能
- 数据导出/导入（JSON格式）
- PWA 支持（可安装为桌面应用）
- 快捷键支持

---

## 技术栈

### 核心框架
- React 18.3.1
- TypeScript 5.5.3
- Vite 5.4.8

### UI 和样式
- Tailwind CSS 3.4.14
- shadcn/ui 组件库
- Lucide React 图标库

### 状态管理
- Zustand 5.0.2

### 数据存储
- Dexie 4.0.11（IndexedDB 封装）
- IndexedDB（浏览器本地数据库）

### 功能增强
- React Router v6（路由管理）
- react-markdown（Markdown 渲染）
- remark-gfm（GitHub Flavored Markdown 支持）

### 开发工具
- ESLint（代码质量检查）
- Prettier（代码格式化）
- Vitest（单元测试框架）
- React Testing Library（组件测试）
- Storybook（组件文档）

---

## 快速开始

### 环境要求
- Node.js >= 18.0.0
- npm >= 9.0.0 或 pnpm >= 8.0.0
- 现代浏览器：Chrome 90+, Edge 90+, Firefox 90+, Safari 14+

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 运行测试

```bash
npm run test
```

### 运行测试覆盖率

```bash
npm run test:coverage
```

### 启动 Storybook

```bash
npm run storybook
```

---

## 项目结构

```
voicenotes/
├── .vscode/              # VS Code 配置
├── public/               # 静态资源
├── src/
│   ├── components/       # 组件
│   │   ├── notes/        # 笔记相关组件
│   │   │   ├── NoteCard.tsx       # 笔记卡片
│   │   │   └── NoteEditor.tsx     # 笔记编辑器
│   │   ├── voice/        # 语音相关组件
│   │   │   └── VoiceButton.tsx    # 语音输入按钮
│   │   └── ui/           # UI基础组件
│   │       └── button.tsx        # 按钮组件
│   ├── db/               # 数据库层
│   │   ├── database.ts            # Dexie数据库配置
│   │   └── noteRepository.ts      # 数据操作封装
│   ├── hooks/            # 自定义Hooks
│   │   ├── useDebounce.ts         # 防抖Hook
│   │   ├── useKeyboardShortcuts.ts # 快捷键Hook
│   │   └── useSpeechRecognition.ts # 语音识别Hook
│   ├── pages/            # 页面组件
│   │   ├── NoteListPage.tsx       # 笔记列表页
│   │   ├── NoteEditorPage.tsx     # 笔记编辑页
│   │   └── SettingsPage.tsx       # 设置页
│   ├── stores/           # 状态管理
│   │   ├── noteStore.ts           # 笔记状态
│   │   └── uiStore.ts             # UI状态
│   ├── styles/           # 样式文件
│   │   ├── globals.css            # 全局样式
│   │   └── markdown.css           # Markdown样式
│   ├── test/             # 测试配置
│   │   └── setup.ts               # 测试设置
│   ├── types/            # TypeScript类型
│   │   └── note.types.ts          # 笔记类型定义
│   ├── utils/            # 工具函数
│   │   ├── dateFormatter.ts       # 日期格式化
│   │   ├── exportService.ts       # 导出服务
│   │   └── importService.ts       # 导入服务
│   ├── lib/              # 工具库
│   │   └── utils.ts               # 通用工具函数
│   ├── App.tsx           # 应用组件
│   └── main.tsx          # 应用入口
├── .eslintrc.cjs         # ESLint配置
├── .prettierrc           # Prettier配置
├── index.html            # HTML模板
├── package.json          # 项目配置
├── postcss.config.js     # PostCSS配置
├── tailwind.config.js    # Tailwind配置
├── tsconfig.json         # TypeScript配置
├── vercel.json           # Vercel部署配置
├── vite.config.ts        # Vite配置
└── vitest.config.ts      # Vitest配置
```

---

## 核心功能详解

### 1. 语音转文字

使用 Web Speech API 实现实时语音识别：

```typescript
// 使用示例
const { isListening, transcript, startListening, stopListening } = useSpeechRecognition()

// 开始录音
startListening()

// 获取识别文本
console.log(transcript)
```

特性：
- 实时语音识别
- 连续识别模式
- 自动断句
- 错误处理

### 2. Markdown编辑

支持完整的 GFM（GitHub Flavored Markdown）语法：

```markdown
# 标题
**粗体** *斜体* ~~删除线~~

- 列表项1
- 列表项2

[链接](url)
`代码`
```

特性：
- 实时预览
- 代码高亮
- 表格支持
- 任务列表

### 3. 本地存储

基于 IndexedDB 的持久化存储：

```typescript
// 数据库结构
interface Note {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
  isPinned: boolean
}
```

特性：
- 离线可用
- 大容量存储
- 快速查询
- 自动索引

### 4. 自动保存

防抖 1 秒自动保存：

```typescript
// 防抖Hook
const debouncedContent = useDebounce(content, 1000)

// 自动保存
useEffect(() => {
  saveNote(debouncedContent)
}, [debouncedContent])
```

---

## 开发指南

### 代码规范

项目使用 ESLint + Prettier 进行代码规范：

```bash
# 运行代码检查
npm run lint

# 自动修复
npm run lint -- --fix
```

### Git提交规范

建议使用约定式提交：

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具相关
```

### 组件开发流程

1. 在 src/components/ 下创建组件文件
2. 使用 TypeScript 定义 Props 类型
3. 添加 JSDoc 注释
4. 编写单元测试
5. 创建 Storybook 文档

### 测试规范

```typescript
// 示例测试
describe('NoteCard', () => {
  it('should render note title', () => {
    render(<NoteCard note={mockNote} />)
    expect(screen.getByText('Test Note')).toBeInTheDocument()
  })
})
```

---

## 部署

### Vercel部署（推荐）

项目已配置 vercel.json，支持一键部署：

```bash
# 安装Vercel CLI
npm i -g vercel

# 部署
vercel
```

### 其他平台

```bash
# 构建
npm run build

# dist目录可部署到任何静态服务器
```

### PWA安装

应用支持 PWA，用户可以：
1. 在浏览器中访问应用
2. 点击地址栏右侧的"安装"按钮
3. 将应用安装到桌面

---

## 浏览器支持

| 浏览器 | 版本 | 语音识别 | 备注 |
|--------|------|----------|------|
| Chrome | 90+ | 完全支持 | 推荐使用 |
| Edge | 90+ | 完全支持 | 推荐使用 |
| Firefox | 90+ | 不支持 | 其他功能正常 |
| Safari | 14+ | 部分支持 | 需要webkit前缀 |

注意：语音识别功能依赖于浏览器的 Web Speech API 支持

---

## 常见问题

### 1. 语音识别不工作？

解决方案：
- 确保使用 Chrome 或 Edge 浏览器
- 检查麦克风权限是否已授权
- 确保使用 HTTPS 或 localhost

### 2. 数据存储在哪里？

答案：数据存储在浏览器的 IndexedDB 中，完全本地化，不会上传到服务器。

### 3. 如何备份数据？

解决方案：
- 进入设置页面
- 点击"导出数据"按钮
- 保存 JSON 文件

### 4. PWA安装失败？

解决方案：
- 确保使用 HTTPS 访问
- 清除浏览器缓存后重试
- 检查浏览器是否支持 PWA

---

## 快捷键

- Ctrl+N: 新建笔记（可扩展）
- Ctrl+S: 保存笔记（可扩展）

---

## 许可证

MIT