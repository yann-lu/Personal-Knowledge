import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './KnowledgePointView.css';

interface KnowledgePointViewProps {}

interface KnowledgePoint {
  id: number;
  title: string;
  icon: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  knowledgeBaseId: number;
  knowledgeBaseName: string;
}

// 模拟知识点数据
const mockKnowledgePoints: KnowledgePoint[] = [
  {
    id: 1,
    title: 'React Hooks 基础概念',
    icon: '⚛️',
    content: `# React Hooks 基础概念

React Hooks 是 React 16.8 引入的新特性，它让你在不编写 class 的情况下使用 state 以及其他的 React 特性。

## 主要 Hooks

### useState
\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

### useEffect
\`\`\`javascript
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

### useContext
\`\`\`javascript
const theme = useContext(ThemeContext);
\`\`\`

## 使用规则

1. 只在最顶层使用 Hook
2. 只在 React 函数中调用 Hook
3. 使用 ESLint 插件来强制执行这些规则

## 优势

- 更简洁的代码
- 更好的逻辑复用
- 更容易测试
- 更好的性能优化`,
    tags: ['React', 'Hooks', 'JavaScript'],
    createdAt: '2024/11/15',
    updatedAt: '2024/11/16',
    knowledgeBaseId: 1,
    knowledgeBaseName: 'React Hooks 最佳实践'
  },
  {
    id: 2,
    title: 'TypeScript 类型系统',
    icon: '📘',
    content: `# TypeScript 类型系统

TypeScript 是 JavaScript 的超集，为 JavaScript 添加了静态类型定义。

## 基本类型

### 原始类型
\`\`\`typescript
let isDone: boolean = false;
let decimal: number = 6;
let color: string = "blue";
\`\`\`

### 数组
\`\`\`typescript
let list: number[] = [1, 2, 3];
let list: Array<number> = [1, 2, 3];
\`\`\`

### 接口
\`\`\`typescript
interface User {
  name: string;
  age: number;
  email?: string; // 可选属性
}
\`\`\`

## 高级类型

### 联合类型
\`\`\`typescript
let value: string | number;
\`\`\`

### 泛型
\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\``,
    tags: ['TypeScript', '类型系统', '编程'],
    createdAt: '2024/11/14',
    updatedAt: '2024/11/15',
    knowledgeBaseId: 2,
    knowledgeBaseName: '项目架构设计'
  }
];

export const KnowledgePointView: React.FC<KnowledgePointViewProps> = () => {
  const { knowledgeId, pointId } = useParams<{ knowledgeId: string; pointId: string }>();
  const navigate = useNavigate();

  // 根据 pointId 查找知识点
  const knowledgePoint = mockKnowledgePoints.find(point => point.id === parseInt(pointId || '0'));

  if (!knowledgePoint) {
    return (
      <div className="knowledge-point-view">
        <div className="error-message">
          <h2>知识点不存在</h2>
          <p>抱歉，找不到您要查看的知识点。</p>
          <button onClick={() => navigate(`/knowledge/${knowledgeId}`)} className="back-btn">
            返回知识库
          </button>
        </div>
      </div>
    );
  }

  const handleBack = () => {
    navigate(`/knowledge/${knowledgeId}`);
  };

  const handleEdit = () => {
    navigate(`/knowledge/${knowledgeId}/point/${pointId}/edit`);
  };

  return (
    <div className="knowledge-point-view">
      {/* 头部导航 */}
      <header className="point-header">
        <div className="header-left">
          <button onClick={handleBack} className="back-button">
            ← 返回
          </button>
          <div className="breadcrumb">
            <span className="breadcrumb-item">{knowledgePoint.knowledgeBaseName}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{knowledgePoint.title}</span>
          </div>
        </div>
        <div className="header-right">
          <button onClick={handleEdit} className="edit-button">
            ✏️ 编辑
          </button>
        </div>
      </header>

      {/* 知识点内容 */}
      <main className="point-content">
        <div className="point-meta">
          <div className="point-title">
            <span className="point-icon">{knowledgePoint.icon}</span>
            <h1>{knowledgePoint.title}</h1>
          </div>
          <div className="point-info">
            <span className="info-item">
              📅 创建时间: {knowledgePoint.createdAt}
            </span>
            <span className="info-item">
              🔄 更新时间: {knowledgePoint.updatedAt}
            </span>
          </div>
          <div className="point-tags">
            {knowledgePoint.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="point-body">
          <div className="content-container">
            <pre className="content-text">{knowledgePoint.content}</pre>
          </div>
        </div>
      </main>
    </div>
  );
};

export default KnowledgePointView;