# 技术方案

## 技术选型说明

| 分类         | 技术              | 版本      | 选型理由              |
| ---------- | --------------- | ------- | ----------------- |
| 核心框架       | React           | ^18.3.1 | 生态成熟，支持Hooks和并发特性 |
| 语言         | TypeScript      | ^5.5.3  | 类型安全，提升代码可维护性     |
| 构建工具       | Vite            | ^5.4.8  | 开发体验好，构建速度快       |
| 状态管理       | Zustand         | ^5.0.2  | 轻量简洁，API友好        |
| 数据库        | Dexie.js        | ^4.0.11 | IndexedDB的优雅封装    |
| UI组件库      | shadcn/ui       | ^2.1.6  | 高质量组件，可定制性强       |
| 样式方案       | Tailwind CSS    | ^3.4.14 | 原子化CSS，开发效率高      |
| 路由         | React Router    | ^6.26.2 | 官方推荐，功能完整         |
| Markdown渲染 | react-markdown  | ^9.0.1  | 可定制的Markdown渲染    |
| 测试框架       | Vitest          | ^2.1.2  | Vite原生，速度快        |
| 组件文档       | Storybook       | ^8.3.5  | 组件开发和文档一体化        |
| PWA支持      | vite-plugin-pwa | ^0.20.5 | 开箱即用的PWA配置        |

## 文件结构设计

```
/src
  /assets             # 静态资源
  /components         # 组件
    /common           # 通用组件
    /notes            # 笔记相关组件
    /voice            # 语音相关组件
    /ui               # shadcn/ui组件
  /db                 # 数据库层
  /hooks              # 自定义Hooks
  /pages              # 页面组件
  /stores             # 状态管理
  /styles             # 样式文件
  /types              # TypeScript类型
  /utils              # 工具函数
  App.tsx             # 应用组件
  main.tsx            # 应用入口
```

## 数据模型设计

### Note 数据模型

```TypeScript
interface Note {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

## 功能模块分解与技术实现

### 1. 初始化模块

* **文件路径**: `/src/main.tsx`

* **主要功能**: React应用初始化、主题配置、路由挂载

* **技术实现**:

  * 使用React 18的createRoot

  * 配置Tailwind CSS主题

  * 初始化Dexie数据库

### 2. 数据层

* **文件路径**: `/src/db/database.ts`, `/src/db/noteRepository.ts`

* **主要功能**: IndexedDB封装、笔记CRUD操作

* **技术实现**:

  * 使用Dexie.js创建数据库表

  * Repository模式封装数据操作

  * 支持搜索和置顶功能

### 3. 状态管理

* **文件路径**: `/src/stores/noteStore.ts`, `/src/stores/uiStore.ts`

* **主要功能**: 笔记状态、UI状态管理

* **技术实现**:

  * Zustand状态管理

  * persist中间件持久化UI状态

  * 响应式状态更新

### 4. 自定义Hooks

* **文件路径**: `/src/hooks/`

* **主要功能**: 语音识别、防抖、快捷键

* **技术实现**:

  * Web Speech API封装

  * 防抖自动保存

  * 键盘事件监听

### 5. UI组件

* **文件路径**: `/src/components/`

* **主要功能**: 笔记卡片、编辑器、语音按钮

* **技术实现**:

  * shadcn/ui组件

  * Tailwind CSS样式

  * 暗色主题支持

### 6. 页面路由

* **文件路径**: `/src/App.tsx`, `/src/pages/`

* **主要功能**: 页面导航和路由管理

* **技术实现**:

  * React Router v6

  * 嵌套路由配置

  * 路由守卫

## 核心技术实现路径

### 语音识别

使用Web Speech API，封装为useSpeechRecognition Hook，支持：

* 权限请求

* 连续识别

* 错误处理

* 状态管理

### 自动保存

使用防抖Hook，监听输入变化，延迟1秒后自动保存到IndexedDB

### 暗色主题

使用Tailwind CSS的dark:变体，配合本地存储保存主题偏好

### Markdown渲染

使用react-markdown配合remark-gfm插件，支持完整的GFM语法

## 部署方案

### 部署平台

* 使用Vercel进行部署

* 配置vercel.json

* 支持PWA安装

### 环境变量

无特殊环境变量，纯前端应用

## 开发工具配置

### ESLint

* 基础规则: ESLint推荐规则

* React插件: eslint-plugin-react, eslint-plugin-react-hooks

* TypeScript支持: @typescript-eslint

### Prettier

* 代码格式化

* 与ESLint集成

### Husky

* Git Hooks

* 提交前代码检查

### Vitest

* 单元测试

* React Testing Library

* 覆盖率报告

