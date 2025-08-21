import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import SearchModal from './SearchModal';
import './KnowledgeDetail.css';

interface KnowledgeItem {
  id: number;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  viewCount: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  status: 'draft' | 'published' | 'archived';
}

interface KnowledgeDetailProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const KnowledgeDetail: React.FC<KnowledgeDetailProps> = ({ theme, onToggleTheme }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // 模拟知识库数据 - 实际应用中应该从API获取
  const knowledgeBases = [
    {
      id: 1,
      title: '前端开发',
      icon: '💻',
      count: 53,
      date: '2024-01-15',
      description: '前端开发相关的技术知识库储备实践，包含 React、Vue、JavaScript 等技术栈',
      color: '#6366f1'
    },
    {
      id: 2,
      title: '项目管理',
      icon: '📊',
      count: 28,
      date: '2024-01-12',
      description: '项目管理方法论和工具使用指南，敏捷开发、团队协作等实践经验',
      color: '#ec4899'
    },
    {
      id: 3,
      title: '设计系统',
      icon: '🎨',
      count: 41,
      date: '2024-01-10',
      description: 'UI/UX设计规范和组件文档，设计规范和交互指南',
      color: '#8b5cf6'
    },
    {
      id: 4,
      title: '技术学习',
      icon: '📚',
      count: 67,
      date: '2024-01-08',
      description: '新技术学习记录总结，保持技术水平敏锐度和持续学习',
      color: '#06b6d4'
    },
    {
      id: 5,
      title: '工作经验',
      icon: '💼',
      count: 89,
      date: '2024-01-05',
      description: '工作中遇到的问题和解决方案，经验总结和思考',
      color: '#f59e0b'
    },
    {
      id: 6,
      title: '学习笔记',
      icon: '📝',
      count: 34,
      date: '2024-01-03',
      description: '日常学习和阅读的笔记整理，知识点总结和思考记录',
      color: '#10b981'
    }
  ];
  
  const knowledgeBase = knowledgeBases.find(kb => kb.id === parseInt(id || '1'));
  
  if (!knowledgeBase) {
    return <div>知识库不存在</div>;
  }
  
  const handleBack = () => {
    navigate('/');
  };
  
  const handleCreateNewPoint = () => {
    navigate(`/knowledge/${id}/new-point`);
  };
  const [viewMode, setViewMode] = useState<'card' | 'list'>('list');
  const [selectedTags, setSelectedTags] = useState<string[]>(['全部']);
  const [filteredItems, setFilteredItems] = useState<KnowledgeItem[]>([]);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);

  // 模拟知识点数据
  const knowledgeItems: KnowledgeItem[] = [
    {
      id: 1,
      title: 'React Hooks 最佳实践',
      content: 'React Hooks 最佳实践使用 React Hooks 时需要注意的要点：- 只在函数组件顶层调用 Hook - 不要在循环、条件或嵌套函数中调用 Hook - 使用 ESLint 插件来确保正确使用',
      tags: ['React', 'Hooks', '最佳实践'],
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
      viewCount: 128,
      difficulty: 3,
      status: 'published'
    },
    {
      id: 2,
      title: '项目架构设计',
      content: '前端架构设计原则，良好的架构设计是项目成功的基础',
      tags: ['架构', '设计'],
      createdAt: '2024-01-14',
      updatedAt: '2024-01-14',
      viewCount: 89,
      difficulty: 4,
      status: 'published'
    },
    {
      id: 3,
      title: '知识点 3',
      content: '这是第三个知识点的内容描述，包含了详细的技术说明和实践经验。',
      tags: ['架构', '数据'],
      createdAt: '2024-01-10',
      updatedAt: '2024-01-12',
      viewCount: 45,
      difficulty: 2,
      status: 'published'
    },
    {
      id: 4,
      title: 'TypeScript 进阶技巧',
      content: 'TypeScript 高级类型和泛型的使用技巧，提升代码质量和开发效率。',
      tags: ['TypeScript', '进阶'],
      createdAt: '2024-01-08',
      updatedAt: '2024-01-09',
      viewCount: 156,
      difficulty: 4,
      status: 'published'
    },
    {
      id: 5,
      title: 'CSS Grid 布局详解',
      content: 'CSS Grid 是现代网页布局的强大工具，本文详细介绍其使用方法。',
      tags: ['CSS', '布局'],
      createdAt: '2024-01-05',
      updatedAt: '2024-01-06',
      viewCount: 92,
      difficulty: 3,
      status: 'published'
    },
    {
      id: 6,
      title: 'Vite 构建优化',
      content: 'Vite 构建工具的性能优化技巧和最佳实践分享。',
      tags: ['Vite', '构建', '优化'],
      createdAt: '2024-01-03',
      updatedAt: '2024-01-04',
      viewCount: 73,
      difficulty: 3,
      status: 'published'
    }
  ];

  // 获取所有标签
  const allTags = ['全部', ...Array.from(new Set(knowledgeItems.flatMap(item => item.tags)))];

  // 筛选逻辑
  useEffect(() => {
    let filtered = knowledgeItems;
    
    // 标签筛选
    if (selectedTags.length > 0 && !selectedTags.includes('全部')) {
      filtered = filtered.filter(item => 
        selectedTags.some(tag => item.tags.includes(tag))
      );
    }
    
    setFilteredItems(filtered);
  }, [selectedTags]);

  const handleTagToggle = (tag: string) => {
    if (tag === '全部') {
      setSelectedTags(['全部']);
    } else {
      setSelectedTags(prev => {
        const newTags = prev.filter(t => t !== '全部');
        return newTags.includes(tag) 
          ? newTags.filter(t => t !== tag)
          : [...newTags, tag];
      });
    }
  };

  const getDifficultyColor = (difficulty: number) => {
    const colors = {
      1: '#10b981', // 简单 - 绿色
      2: '#06b6d4', // 容易 - 青色
      3: '#f59e0b', // 中等 - 黄色
      4: '#ef4444', // 困难 - 红色
      5: '#8b5cf6'  // 专家 - 紫色
    };
    return colors[difficulty as keyof typeof colors] || colors[3];
  };

  const getDifficultyText = (difficulty: number) => {
    const texts = {
      1: '简单',
      2: '容易', 
      3: '中等',
      4: '困难',
      5: '专家'
    };
    return texts[difficulty as keyof typeof texts] || '中等';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  return (
    <div className="knowledge-detail">
      {/* 头部导航 */}
      <div className="knowledge-detail-header">
        <div className="header-nav">
          <button className="back-btn" onClick={handleBack}>
            ← 返回
          </button>
          <div className="knowledge-info">
            <div className="knowledge-icon">{knowledgeBase.icon}</div>
            <div className="knowledge-meta">
              <h1 className="knowledge-title">{knowledgeBase.title}</h1>
              <p className="knowledge-description">{knowledgeBase.description}</p>
            </div>
          </div>
        </div>
        
        <div className="header-center">
          <div className="search-section">
            <div className="search-box" onClick={() => setIsSearchModalOpen(true)}>
              <span className="search-placeholder">搜索知识点</span>
              <span className="search-icon">🔍</span>
            </div>
          </div>
        </div>
        
        <div className="header-actions">
          <div className="view-toggle">
            <button 
              className={`toggle-btn ${viewMode === 'card' ? 'active' : ''}`}
              onClick={() => setViewMode('card')}
            >
              ⊞ 卡片
            </button>
            <button 
              className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              ☰ 列表
            </button>
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="new-item-btn" onClick={handleCreateNewPoint}>
            + 新建知识点
          </button>
        </div>
      </div>

      {/* 标签筛选 */}
      <div className="filter-section">
        <div className="filter-header">
          <span className="filter-title">标签筛选</span>
          <div className="filter-header-right">
            {selectedTags.length > 0 && !selectedTags.includes('全部') && (
              <button 
                className="clear-filters"
                onClick={() => setSelectedTags(['全部'])}
              >
                清除筛选 ({selectedTags.length})
              </button>
            )}
            <div className="stats-info">
              <span className="stats-text">{filteredItems.length} 个知识点</span>
            </div>
          </div>
        </div>
        <div className="tag-filters">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`tag-filter ${selectedTags.includes(tag) ? 'active' : ''}`}
              onClick={() => handleTagToggle(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* 知识点列表 */}
      <div className="knowledge-items">
        <div className={`items-container ${viewMode}`}>
          {filteredItems.map(item => (
            <div key={item.id} className="knowledge-item">
              <div className="item-header">
                <div className="item-title-row">
                  <h3 className="item-title">{item.title}</h3>
                  <div className="item-meta">
                    <span 
                      className="difficulty-badge" 
                      style={{ backgroundColor: getDifficultyColor(item.difficulty) }}
                    >
                      {getDifficultyText(item.difficulty)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="item-content">
                <p className="item-description">{item.content}</p>
              </div>
              
              <div className="item-tags">
                {item.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="item-tag">{tag}</span>
                ))}
              </div>
              
              <div className="item-footer">
                <div className="item-stats">
                  <span className="stat-item">
                    👁️ {item.viewCount}
                  </span>
                  <span className="stat-item">
                    📅 {formatDate(item.updatedAt)}
                  </span>
                </div>
                <div className="item-actions">
                  <button className="action-btn">查看</button>
                  <button className="action-btn">编辑</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <div className="empty-text">
              {selectedTags.length > 0 && !selectedTags.includes('全部') ? '没有找到匹配的知识点' : '暂无知识点'}
            </div>
            <div className="empty-hint">
              {selectedTags.length > 0 && !selectedTags.includes('全部') ? '尝试调整筛选条件' : '点击上方按钮创建第一个知识点'}
            </div>
          </div>
        )}
      </div>
      
      {/* 搜索弹框 */}
      <SearchModal 
        isOpen={isSearchModalOpen} 
        onClose={() => setIsSearchModalOpen(false)} 
      />
    </div>
  );
};

export default KnowledgeDetail;