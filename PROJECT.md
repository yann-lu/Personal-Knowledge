# 个人知识库系统 - 项目文档

## 项目概述

个人知识库系统是一个基于现代Web技术栈构建的知识管理平台，旨在帮助用户高效地组织、管理和检索个人知识内容。系统采用飞书风格的UI设计，提供直观、美观的用户体验。

## 需求分析

### 功能需求

#### 1. 首页展示 ✅
- **统计数据展示**: 显示知识库总数、知识点总数、平均得分等关键指标
- **知识库分类卡片**: 以卡片形式展示不同类型的知识库
- **搜索功能**: 提供全局搜索入口，支持快捷键操作
- **新建功能**: 快速创建新的知识库或知识点，支持弹框交互
- **搜索弹框**: 点击搜索框或快捷键打开搜索弹框，支持实时搜索和键盘导航
- **知识库详情页面**: 支持卡片/列表视图切换，瀑布流布局，标签筛选等功能
- **主题切换**: 支持亮色/暗色主题切换，自动检测系统偏好

#### 2. 知识库管理 🔄
- **知识库CRUD**: 创建、读取、更新、删除知识库
- **知识库详情页面**: 展示知识库信息，支持视图切换和标签筛选
- **分类管理**: 支持多级分类体系
- **标签系统**: 为知识库添加标签便于分类和检索
- **权限控制**: 设置知识库的访问权限

#### 3. 知识点管理 🔄
- **内容编辑**: 支持富文本编辑器，包括Markdown支持
- **附件管理**: 支持图片、文档等附件上传
- **版本控制**: 记录知识点的修改历史
- **关联关系**: 建立知识点之间的关联关系

#### 4. 搜索与检索 🔄
- **全文搜索**: 支持标题、内容、标签的全文检索
- **高级筛选**: 按分类、标签、时间等条件筛选
- **搜索历史**: 记录用户搜索历史
- **智能推荐**: 基于用户行为推荐相关内容

### 非功能需求

#### 1. 性能要求
- **响应时间**: 页面加载时间 < 2秒
- **并发处理**: 支持100+并发用户
- **数据量**: 支持10万+知识点存储

#### 2. 兼容性要求
- **浏览器兼容**: 支持Chrome、Firefox、Safari、Edge最新版本
- **设备适配**: 支持桌面端、平板、手机端响应式设计
- **分辨率**: 支持1920x1080到375x667分辨率范围

#### 3. 安全性要求
- **数据安全**: 本地存储，用户数据隐私保护
- **输入验证**: 防止XSS、SQL注入等安全漏洞
- **访问控制**: 基于角色的访问控制机制

## 技术架构

### 前端架构

```
┌─────────────────────────────────────────┐
│                 用户界面层                │
├─────────────────────────────────────────┤
│  Header  │  Search  │  Navigation      │
├─────────────────────────────────────────┤
│  HomePage │ KnowledgeBase │ Editor      │
├─────────────────────────────────────────┤
│           组件层 (Components)            │
├─────────────────────────────────────────┤
│  StatsSection │ KnowledgeCard │ Modal   │
├─────────────────────────────────────────┤
│           状态管理层 (State)             │
├─────────────────────────────────────────┤
│  Context API │ Local Storage │ Cache   │
├─────────────────────────────────────────┤
│           工具层 (Utils)                │
├─────────────────────────────────────────┤
│  API Client │ Validators │ Helpers     │
└─────────────────────────────────────────┘
```

### 技术栈选择

#### 核心技术
- **React 18**: 前端框架，支持并发特性和Hooks
- **TypeScript**: 类型安全，提高代码质量和开发效率
- **Vite**: 构建工具，快速的开发服务器和构建性能

#### 样式方案
- **CSS3**: 原生CSS，使用CSS Variables实现主题系统
- **CSS Modules**: 避免样式冲突，提高可维护性
- **PostCSS**: CSS后处理器，支持现代CSS特性

#### 状态管理
- **React Context**: 全局状态管理
- **Local Storage**: 本地数据持久化
- **Session Storage**: 会话级数据存储

#### 开发工具
- **ESLint**: 代码质量检查
- **Prettier**: 代码格式化
- **Husky**: Git钩子管理
- **Commitizen**: 规范化提交信息

### 目录结构设计

```
src/
├── components/          # 可复用组件
│   ├── common/         # 通用组件
│   │   ├── Button/
│   │   ├── Modal/
│   │   ├── Input/
│   │   ├── Loading/
│   │   └── CreateKnowledgeModal/
│   ├── layout/         # 布局组件
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   └── Footer/
│   └── business/       # 业务组件
│       ├── KnowledgeCard/
│       ├── StatsSection/
│       └── SearchBox/
├── pages/              # 页面组件
│   ├── HomePage/
│   ├── KnowledgeDetail/
│   ├── KnowledgeBase/
│   ├── Editor/
│   └── Settings/
├── hooks/              # 自定义Hooks
│   ├── useLocalStorage.ts
│   ├── useSearch.ts
│   └── useTheme.ts
├── context/            # Context状态管理
│   ├── AppContext.tsx
│   ├── ThemeContext.tsx
│   └── DataContext.tsx
├── utils/              # 工具函数
│   ├── api.ts
│   ├── validators.ts
│   ├── helpers.ts
│   └── constants.ts
├── types/              # TypeScript类型定义
│   ├── index.ts
│   ├── api.ts
│   └── components.ts
├── assets/             # 静态资源
│   ├── images/
│   ├── icons/
│   └── fonts/
└── styles/             # 全局样式
    ├── globals.css
    ├── variables.css
    ├── components.css
    └── utilities.css
```

## 数据模型设计

### 核心实体

#### KnowledgeBase (知识库)
```typescript
interface KnowledgeBase {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  tags: string[];
  itemCount: number;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
}
```

#### KnowledgeItem (知识点)
```typescript
interface KnowledgeItem {
  id: string;
  knowledgeBaseId: string;
  title: string;
  content: string;
  summary: string;
  tags: string[];
  attachments: Attachment[];
  relatedItems: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  mastery: number;
  createdAt: Date;
  updatedAt: Date;
  viewCount: number;
}
```

#### Category (分类)
```typescript
interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  icon: string;
  color: string;
  order: number;
}
```

#### Tag (标签)
```typescript
interface Tag {
  id: string;
  name: string;
  color: string;
  description?: string;
  usageCount: number;
}
```

## 设计系统

### 颜色系统

#### 现代化颜色系统（OKLCH颜色空间）
```css
:root {
  /* 亮色主题 */
  --background: oklch(98% 0.002 106);
  --foreground: oklch(15% 0.005 285);
  --card: oklch(100% 0 0);
  --card-foreground: oklch(15% 0.005 285);
  --primary: oklch(47% 0.15 258);
  --primary-foreground: oklch(98% 0.002 106);
  --muted: oklch(96% 0.015 106);
  --muted-foreground: oklch(45% 0.015 285);
  --border: oklch(90% 0.015 106);
  --radius: 0.5rem;
}

[data-theme="dark"] {
  /* 暗色主题 */
  --background: oklch(13% 0.006 285);
  --foreground: oklch(98% 0.002 106);
  --card: oklch(15% 0.006 285);
  --card-foreground: oklch(98% 0.002 106);
  --primary: oklch(70% 0.15 258);
  --primary-foreground: oklch(13% 0.006 285);
  --muted: oklch(20% 0.015 285);
  --muted-foreground: oklch(65% 0.015 106);
  --border: oklch(25% 0.015 285);
}
```

#### 语义化颜色
```css
:root {
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #06b6d4;
}
```

### 字体系统

```css
:root {
  /* 字体族 */
  --font-family-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  --font-family-mono: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  
  /* 字体大小 */
  --font-size-xs: 0.75rem;    /* 12px */
  --font-size-sm: 0.875rem;   /* 14px */
  --font-size-base: 1rem;     /* 16px */
  --font-size-lg: 1.125rem;   /* 18px */
  --font-size-xl: 1.25rem;    /* 20px */
  --font-size-2xl: 1.5rem;    /* 24px */
  --font-size-3xl: 1.875rem;  /* 30px */
  
  /* 字重 */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

### 间距系统

```css
:root {
  --spacing-xs: 0.25rem;   /* 4px */
  --spacing-sm: 0.5rem;    /* 8px */
  --spacing-md: 1rem;      /* 16px */
  --spacing-lg: 1.5rem;    /* 24px */
  --spacing-xl: 2rem;      /* 32px */
  --spacing-2xl: 3rem;     /* 48px */
  --spacing-3xl: 4rem;     /* 64px */
}
```

### 圆角系统

```css
:root {
  --border-radius-sm: 0.25rem;  /* 4px */
  --border-radius-md: 0.5rem;   /* 8px */
  --border-radius-lg: 0.75rem;  /* 12px */
  --border-radius-xl: 1rem;     /* 16px */
  --border-radius-full: 9999px;
}
```

### 阴影系统

```css
:root {
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
}
```

## 组件规范

### 组件开发原则

1. **单一职责**: 每个组件只负责一个功能
2. **可复用性**: 组件应该是通用的，可在多个场景使用
3. **可组合性**: 组件可以组合成更复杂的组件
4. **类型安全**: 使用TypeScript定义清晰的Props接口
5. **性能优化**: 使用React.memo、useMemo等优化性能

### 组件命名规范

- **组件文件**: PascalCase，如 `KnowledgeCard.tsx`
- **组件目录**: PascalCase，如 `KnowledgeCard/`
- **样式文件**: kebab-case，如 `knowledge-card.module.css`
- **测试文件**: 组件名 + `.test.tsx`，如 `KnowledgeCard.test.tsx`

### 组件结构模板

```typescript
// KnowledgeCard.tsx
import React from 'react';
import styles from './knowledge-card.module.css';

// Props接口定义
interface KnowledgeCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  itemCount: number;
  progress: number;
  onClick?: () => void;
  className?: string;
}

// 组件实现
const KnowledgeCard: React.FC<KnowledgeCardProps> = ({
  title,
  description,
  icon,
  color,
  itemCount,
  progress,
  onClick,
  className
}) => {
  return (
    <div 
      className={`${styles.card} ${className || ''}`}
      onClick={onClick}
    >
      {/* 组件内容 */}
    </div>
  );
};

export default KnowledgeCard;
```

## 代码规范

### TypeScript规范

1. **严格模式**: 启用strict模式
2. **类型定义**: 优先使用interface而非type
3. **泛型使用**: 合理使用泛型提高代码复用性
4. **枚举定义**: 使用const enum提高性能

### React规范

1. **函数组件**: 优先使用函数组件和Hooks
2. **Props解构**: 在函数参数中解构Props
3. **默认值**: 使用默认参数而非defaultProps
4. **事件处理**: 使用useCallback优化事件处理函数

### CSS规范

1. **BEM命名**: 使用BEM命名规范
2. **CSS变量**: 使用CSS变量实现主题系统
3. **响应式**: 移动端优先的响应式设计
4. **性能**: 避免深层嵌套，优化CSS性能

### Git规范

#### 分支命名
- `main`: 主分支
- `develop`: 开发分支
- `feature/功能名`: 功能分支
- `bugfix/问题描述`: 修复分支
- `hotfix/紧急修复`: 热修复分支

#### 提交信息格式
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Type类型**:
- `feat`: 新功能
- `fix`: 修复bug
- `docs`: 文档更新
- `style`: 代码格式修改
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具变动

## 开发流程

### 功能开发流程

1. **需求分析**: 明确功能需求和验收标准
2. **技术设计**: 设计组件结构和数据流
3. **编码实现**: 按照代码规范实现功能
4. **单元测试**: 编写和运行单元测试
5. **集成测试**: 测试功能集成效果
6. **代码审查**: 提交PR进行代码审查
7. **部署上线**: 合并代码并部署

### 质量保证

1. **代码检查**: ESLint + Prettier自动检查
2. **类型检查**: TypeScript编译时检查
3. **单元测试**: Jest + React Testing Library
4. **E2E测试**: Cypress端到端测试
5. **性能监控**: Web Vitals性能指标

## 项目里程碑

### Phase 1: 基础框架 ✅
- [x] 项目初始化和环境配置
- [x] 基础UI组件库搭建
- [x] 首页布局和样式实现
- [x] 响应式设计适配
- [x] 现代化设计系统（OKLCH颜色空间）
- [x] 暗色主题支持
- [x] 主题切换功能实现
- [x] 新建知识库弹框功能
- [x] 搜索弹框功能实现
- [x] 知识库详情页面实现

### Phase 2: 核心功能 🔄
- [x] 知识库详情页面
- [ ] 知识库管理功能
- [ ] 知识点CRUD操作
- [x] 搜索弹框基础功能
- [ ] 高级搜索和筛选功能
- [ ] 数据持久化方案

### Phase 3: 高级功能 📋
- [ ] Markdown编辑器集成
- [ ] 文件上传和管理
- [ ] 导入导出功能
- [ ] 主题系统完善

### Phase 4: 优化完善 📋
- [ ] 性能优化
- [ ] 用户体验优化
- [ ] 错误处理完善
- [ ] 文档和测试完善

## 风险评估

### 技术风险
1. **浏览器兼容性**: 使用Polyfill解决兼容性问题
2. **性能问题**: 实施代码分割和懒加载
3. **数据丢失**: 实现数据备份和恢复机制

### 项目风险
1. **需求变更**: 采用敏捷开发，快速响应变更
2. **时间压力**: 合理规划里程碑，确保核心功能优先
3. **技术债务**: 定期重构，保持代码质量

---

**文档版本**: v1.0  
**最后更新**: 2024年1月  
**维护者**: 个人知识库系统开发团队