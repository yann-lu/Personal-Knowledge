# 个人知识库系统

一个基于 React + TypeScript + Vite 构建的现代化个人知识库管理系统，采用飞书风格的UI设计。

## 🚀 功能特性

- **现代化UI设计**: 采用飞书风格的界面设计，简洁美观
- **响应式布局**: 支持桌面端和移动端的完美适配
- **知识库管理**: 支持多种类型的知识库分类管理
- **统计数据展示**: 实时展示知识库数量、知识点等统计信息
- **搜索功能**: 快速搜索知识库和知识内容
- **TypeScript支持**: 完整的类型安全保障

## 📦 技术栈

- **前端框架**: React 18
- **开发语言**: TypeScript
- **构建工具**: Vite
- **样式方案**: CSS3 + CSS Variables
- **代码规范**: ESLint

## 🛠️ 开发环境

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:5173](http://localhost:5173) 查看应用。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
personal-knowledge2/
├── public/                 # 静态资源
├── src/                   # 源代码
│   ├── components/        # 组件目录（待扩展）
│   ├── assets/           # 资源文件
│   ├── App.tsx           # 主应用组件
│   ├── App.css           # 主样式文件
│   ├── index.css         # 全局样式
│   ├── main.tsx          # 应用入口
│   └── vite-env.d.ts     # Vite类型声明
├── index.html            # HTML模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
├── vite.config.ts        # Vite配置
└── README.md            # 项目说明
```

## 🎨 设计系统

### 颜色规范

- **主色调**: `#6366f1` (Indigo)
- **辅助色**: `#ec4899` (Pink), `#06b6d4` (Cyan)
- **灰度色**: `#f8fafc` ~ `#1e293b`
- **成功色**: `#10b981`
- **警告色**: `#f59e0b`
- **错误色**: `#ef4444`

### 字体规范

- **主字体**: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'
- **代码字体**: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace

### 间距规范

- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px

## 🧩 组件说明

### Header 组件
- 包含Logo、搜索框和新建按钮
- 支持快捷键搜索（⌘ K）
- 响应式设计

### StatsSection 组件
- 展示知识库统计数据
- 支持数字动画效果
- 彩色数字显示

### KnowledgeCard 组件
- 知识库分类卡片
- 支持图标、标题、描述、统计信息
- 悬停动画效果
- 彩色进度条

## 📝 开发规范

### 代码风格

- 使用 TypeScript 进行类型安全开发
- 遵循 ESLint 代码规范
- 组件采用函数式组件 + Hooks
- 使用 CSS Variables 进行主题管理

### 命名规范

- **组件**: PascalCase (如: `KnowledgeCard`)
- **文件**: kebab-case (如: `knowledge-card.tsx`)
- **CSS类**: kebab-case (如: `.knowledge-card`)
- **变量**: camelCase (如: `knowledgeBases`)

### Git 提交规范

- `feat`: 新功能
- `fix`: 修复bug
- `docs`: 文档更新
- `style`: 样式更新
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

## 🔮 后续规划

- [ ] 添加知识库详情页面
- [ ] 实现知识点的增删改查
- [ ] 添加标签系统
- [ ] 实现全文搜索
- [ ] 添加导入导出功能
- [ ] 支持Markdown编辑器
- [ ] 添加暗色主题
- [ ] 实现数据持久化

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**开发者**: 个人知识库系统开发团队  
**最后更新**: 2024年1月
