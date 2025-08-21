import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './NewKnowledgePoint.css';

interface NewKnowledgePointProps {}

const EMOJI_OPTIONS = [
  '📝', '💡', '🔧', '📊', '🎯', '⚡', '🚀', '💻',
  '📚', '🎨', '🔍', '⭐', '🏆', '🔥', '💎', '🎪',
  '🌟', '🎭', '🎪', '🎨', '🎯', '🎲'
];

export const NewKnowledgePoint: React.FC<NewKnowledgePointProps> = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // 模拟知识库数据 - 实际应用中应该从API获取
  const knowledgeBases = [
    {
      id: 1,
      title: '前端开发',
      icon: '💻'
    },
    {
      id: 2,
      title: '项目管理',
      icon: '📊'
    },
    {
      id: 3,
      title: '设计系统',
      icon: '🎨'
    },
    {
      id: 4,
      title: '技术学习',
      icon: '📚'
    },
    {
      id: 5,
      title: '工作经验',
      icon: '💼'
    },
    {
      id: 6,
      title: '学习笔记',
      icon: '📝'
    }
  ];
  
  const knowledgeBase = knowledgeBases.find(kb => kb.id === parseInt(id || '1'));
  
  if (!knowledgeBase) {
    return <div>知识库不存在</div>;
  }
  

  
  const onSave = (data: {
    title: string;
    icon: string;
    tags: string[];
    content: string;
  }) => {
    // 这里可以添加保存知识点到数据库的逻辑
    console.log('保存知识点:', data);
    // 保存成功后返回详情页
    navigate(`/knowledge/${id}`);
  };
  
  const onBack = () => {
    navigate(`/knowledge/${id}`);
  };
  const [title, setTitle] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('📝');
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [content, setContent] = useState('');

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert('请输入知识点标题');
      return;
    }
    
    onSave({
      title: title.trim(),
      icon: selectedIcon,
      tags,
      content
    });
  };

  return (
    <div className="new-knowledge-point">
      {/* 头部导航 */}
      <header className="nkp-header">
        <div className="nkp-header-content">
          <div className="breadcrumb">
            <button className="breadcrumb-item" onClick={onBack}>
              {knowledgeBase.icon} {knowledgeBase.title}
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">新建知识点</span>
          </div>
          <div className="header-actions">
            <button className="btn-secondary" onClick={onBack}>
              取消
            </button>
            <button className="btn-primary" onClick={handleSave}>
              保存
            </button>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="nkp-main">
        <div className="nkp-container">
          {/* 图标和标题 */}
          <div className="form-group">
            <label className="form-label">标题 *</label>
            <div className="title-input-group">
              <div className="icon-selector">
                <button 
                  className="selected-icon"
                  onClick={() => setShowIconPicker(!showIconPicker)}
                >
                  {selectedIcon}
                </button>
                {showIconPicker && (
                  <div className="icon-picker">
                    {EMOJI_OPTIONS.map((emoji) => (
                      <button
                        key={emoji}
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
                className="form-input title-input"
                placeholder="输入知识点标题"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>

          {/* 标签输入 */}
          <div className="form-group">
            <label className="form-label">标签</label>
            <div className="tags-container">
              <div className="tags-list">
                {tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                    <button 
                      className="tag-remove"
                      onClick={() => handleRemoveTag(tag)}
                    >
                      ×
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  className="tag-input"
                  placeholder="输入标签后按回车"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                />
              </div>
            </div>
          </div>

          {/* 内容编辑器 */}
          <div className="form-group content-group">
            <label className="form-label">内容 *</label>
            <div className="editor-container">
              <div className="editor-toolbar">
                <span className="editor-hint">
                  支持 Markdown 语法，快速格式化文本
                </span>
              </div>
              <textarea
                className="content-editor"
                placeholder="# 一级标题\n\n## 二级标题\n\n**粗体文本**\n\n*斜体文本*\n\n- 列表项\n\n```javascript\n// 代码块\nconsole.log('Hello World');\n```\n\n[链接](http://example.com)"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </div>

          {/* 底部提示 */}
          <div className="editor-footer">
            <div className="markdown-tips">
              <span className="tip-icon">💡</span>
              <span>Markdown 快速语法：</span>
              <div className="tips-list">
                <span className="tip">**粗体**</span>
                <span className="tip">*斜体*</span>
                <span className="tip"># 标题</span>
                <span className="tip">- 列表</span>
                <span className="tip">`代码`</span>
                <span className="tip">[链接](url)</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
