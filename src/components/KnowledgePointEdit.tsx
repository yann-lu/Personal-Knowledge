import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './KnowledgePointEdit.css';

interface KnowledgePointEditProps {}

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

// 表情符号选项
const emojiOptions = [
  '📚', '📝', '💡', '🔧', '🎯', '⚡', '🚀', '💻', '🎨', '🔍',
  '📊', '🎵', '🏆', '🌟', '💎', '🔥', '⭐', '🎪', '🎭', '🎨',
  '⚛️', '📘', '🔨', '🛠️', '📋', '📌', '🎲', '🎯', '🎪', '🎨'
];

export const KnowledgePointEdit: React.FC<KnowledgePointEditProps> = () => {
  const { knowledgeId, pointId } = useParams<{ knowledgeId: string; pointId: string }>();
  const navigate = useNavigate();

  // 表单状态
  const [title, setTitle] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('📝');
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // 根据 pointId 查找知识点
  const knowledgePoint = mockKnowledgePoints.find(point => point.id === parseInt(pointId || '0'));

  // 初始化表单数据
  useEffect(() => {
    if (knowledgePoint) {
      setTitle(knowledgePoint.title);
      setSelectedIcon(knowledgePoint.icon);
      setContent(knowledgePoint.content);
      setTags(knowledgePoint.tags);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  }, [knowledgePoint]);

  const handleBack = () => {
    navigate(`/knowledge/${knowledgeId}/point/${pointId}`);
  };

  const handleCancel = () => {
    navigate(`/knowledge/${knowledgeId}/point/${pointId}`);
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      alert('请填写标题和内容');
      return;
    }

    setIsSaving(true);
    
    // 模拟保存操作
    setTimeout(() => {
      console.log('保存知识点:', {
        id: pointId,
        title: title.trim(),
        icon: selectedIcon,
        content: content.trim(),
        tags: tags.filter(tag => tag.trim() !== ''),
        updatedAt: new Date().toLocaleDateString('zh-CN')
      });
      
      setIsSaving(false);
      // 保存成功后跳转到查看页面
      navigate(`/knowledge/${knowledgeId}/point/${pointId}`);
    }, 1000);
  };

  const handleAddTag = () => {
    const newTag = tagInput.trim();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleTagInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  if (isLoading) {
    return (
      <div className="knowledge-point-edit">
        <div className="loading-message">
          <p>加载中...</p>
        </div>
      </div>
    );
  }

  if (!knowledgePoint) {
    return (
      <div className="knowledge-point-edit">
        <div className="error-message">
          <h2>知识点不存在</h2>
          <p>抱歉，找不到您要编辑的知识点。</p>
          <button onClick={() => navigate(`/knowledge/${knowledgeId}`)} className="back-btn">
            返回知识库
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="knowledge-point-edit">
      {/* 头部导航 */}
      <header className="edit-header">
        <div className="header-left">
          <button onClick={handleBack} className="back-button">
            ← 返回
          </button>
          <div className="breadcrumb">
            <span className="breadcrumb-item">{knowledgePoint.knowledgeBaseName}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item">{knowledgePoint.title}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">编辑</span>
          </div>
        </div>
        <div className="header-right">
          <button onClick={handleCancel} className="cancel-button">
            取消
          </button>
          <button 
            onClick={handleSave} 
            className="save-button"
            disabled={isSaving}
          >
            {isSaving ? '保存中...' : '💾 保存'}
          </button>
        </div>
      </header>

      {/* 编辑表单 */}
      <main className="edit-content">
        <div className="form-container">
          {/* 标题和图标 */}
          <div className="form-group">
            <label className="form-label">标题</label>
            <div className="title-input-group">
              <div className="icon-selector">
                <button 
                  className="icon-button"
                  onClick={() => setShowIconPicker(!showIconPicker)}
                >
                  {selectedIcon}
                </button>
                {showIconPicker && (
                  <div className="icon-picker">
                    {emojiOptions.map((emoji, index) => (
                      <button
                        key={index}
                        className={`icon-option ${selectedIcon === emoji ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedIcon(emoji);
                          setShowIconPicker(false);
                        }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="请输入知识点标题"
                className="title-input"
              />
            </div>
          </div>

          {/* 标签 */}
          <div className="form-group">
            <label className="form-label">标签</label>
            <div className="tags-container">
              <div className="tags-list">
                {tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                    <button 
                      onClick={() => handleRemoveTag(tag)}
                      className="tag-remove"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="tag-input-group">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={handleTagInputKeyPress}
                  placeholder="添加标签"
                  className="tag-input"
                />
                <button onClick={handleAddTag} className="add-tag-button">
                  添加
                </button>
              </div>
            </div>
          </div>

          {/* 内容 */}
          <div className="form-group">
            <label className="form-label">内容</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="请输入知识点内容，支持 Markdown 格式"
              className="content-textarea"
              rows={20}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default KnowledgePointEdit;