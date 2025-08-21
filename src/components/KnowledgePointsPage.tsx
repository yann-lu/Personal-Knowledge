import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SearchModal } from './SearchModal';
import './KnowledgePointsPage.css';

interface KnowledgePoint {
  id: number;
  title: string;
  icon: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface KnowledgeBase {
  id: number;
  title: string;
  icon: string;
  description: string;
  color: string;
}

interface KnowledgePointsPageProps {}

const KnowledgePointsPage: React.FC<KnowledgePointsPageProps> = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeBase | null>(null);
  const [knowledgePoints, setKnowledgePoints] = useState<KnowledgePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // 模拟数据加载
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 模拟知识库数据
      const mockKnowledgeBase: KnowledgeBase = {
        id: parseInt(id || '1'),
        title: 'React 开发指南',
        icon: '⚛️',
        description: 'React 框架学习和开发经验总结',
        color: '#61dafb'
      };
      
      // 模拟知识点数据
      const mockKnowledgePoints: KnowledgePoint[] = [
        {
          id: 1,
          title: 'React Hooks 基础',
          icon: '🎣',
          content: 'React Hooks 是 React 16.8 引入的新特性，允许你在不编写 class 的情况下使用 state 以及其他的 React 特性。',
          tags: ['React', 'Hooks', '基础'],
          createdAt: '2024-01-15',
          updatedAt: '2024-01-20'
        },
        {
          id: 2,
          title: 'useState 详解',
          icon: '📊',
          content: 'useState 是最常用的 Hook，用于在函数组件中添加状态管理功能。',
          tags: ['React', 'Hooks', 'useState'],
          createdAt: '2024-01-16',
          updatedAt: '2024-01-18'
        },
        {
          id: 3,
          title: 'useEffect 生命周期',
          icon: '🔄',
          content: 'useEffect Hook 让你能够在函数组件中执行副作用操作，相当于 componentDidMount、componentDidUpdate 和 componentWillUnmount 这三个函数的组合。',
          tags: ['React', 'Hooks', 'useEffect', '生命周期'],
          createdAt: '2024-01-17',
          updatedAt: '2024-01-19'
        },
        {
          id: 4,
          title: 'React Router 路由管理',
          icon: '🛣️',
          content: 'React Router 是 React 应用中最常用的路由库，提供了声明式的路由配置方式。',
          tags: ['React', 'Router', '路由'],
          createdAt: '2024-01-18',
          updatedAt: '2024-01-21'
        },
        {
          id: 5,
          title: 'Context API 状态管理',
          icon: '🌐',
          content: 'Context API 提供了一种在组件树中传递数据的方法，而不必一级一级手动传递 props。',
          tags: ['React', 'Context', '状态管理'],
          createdAt: '2024-01-19',
          updatedAt: '2024-01-22'
        },
        {
          id: 6,
          title: 'React 性能优化',
          icon: '⚡',
          content: 'React 应用性能优化的最佳实践，包括 memo、useMemo、useCallback 等优化技巧。',
          tags: ['React', '性能优化', 'memo'],
          createdAt: '2024-01-20',
          updatedAt: '2024-01-23'
        }
      ];
      
      setKnowledgeBase(mockKnowledgeBase);
      setKnowledgePoints(mockKnowledgePoints);
      setLoading(false);
    };
    
    loadData();
  }, [id]);

  // 获取所有标签
  const allTags = Array.from(
    new Set(knowledgePoints.flatMap(point => point.tags))
  );

  // 过滤知识点
  const filteredPoints = knowledgePoints.filter(point => {
    const matchesSearch = point.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         point.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || point.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const handlePointClick = (pointId: number) => {
    navigate(`/knowledge-point/${pointId}`);
  };

  const handleEditClick = (pointId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/knowledge-point/${pointId}/edit`);
  };

  const handleBackClick = () => {
    navigate('/');
  };

  const handleNewPointClick = () => {
    navigate(`/knowledge/${id}/new-point`);
  };

  if (loading) {
    return (
      <div className="knowledge-points-page">
        <div className="loading-message">
          <p>加载中...</p>
        </div>
      </div>
    );
  }

  if (!knowledgeBase) {
    return (
      <div className="knowledge-points-page">
        <div className="error-message">
          <h2>知识库不存在</h2>
          <p>请检查链接是否正确</p>
          <button className="back-btn" onClick={handleBackClick}>
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="knowledge-points-page">
      {/* 头部导航 */}
      <header className="points-header">
        <div className="header-left">
          <button className="back-button" onClick={handleBackClick}>
            <span>←</span>
            <span>返回</span>
          </button>
          <div className="breadcrumb">
            <span className="breadcrumb-item">知识库</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{knowledgeBase.title}</span>
          </div>
        </div>
        <div className="header-right">
          <div className="search-box" onClick={() => setIsSearchOpen(true)}>
            <input
              type="text"
              placeholder="搜索知识库或知识点"
              className="search-input"
              readOnly
            />
            <span className="search-shortcut">⌘ K</span>
          </div>
          <button className="new-point-button" onClick={handleNewPointClick}>
            + 新建知识点
          </button>
        </div>
      </header>

      {/* 知识库信息 */}
      <div className="knowledge-base-info">
        <div className="kb-details">
          <div className="kb-icon" style={{ backgroundColor: knowledgeBase.color }}>
            {knowledgeBase.icon}
          </div>
          <div className="kb-info">
            <h1 className="kb-title">{knowledgeBase.title}</h1>
            <p className="kb-description">{knowledgeBase.description}</p>
          </div>
        </div>
        <div className="kb-stats">
          <span className="stat-item">
            <span className="stat-number">{knowledgePoints.length}</span>
            <span className="stat-label">个知识点</span>
          </span>
          <span className="stat-item">
            <span className="stat-number">{allTags.length}</span>
            <span className="stat-label">个标签</span>
          </span>
        </div>
      </div>

      {/* 标签过滤 */}
      <div className="filters-section">
        <div className="tags-filter">
          <button
            className={`tag-filter ${!selectedTag ? 'active' : ''}`}
            onClick={() => setSelectedTag(null)}
          >
            全部
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              className={`tag-filter ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* 知识点列表 */}
      <div className="points-content">
        {filteredPoints.length === 0 ? (
          <div className="empty-message">
            <p>没有找到匹配的知识点</p>
            <button className="new-point-btn" onClick={handleNewPointClick}>
              创建第一个知识点
            </button>
          </div>
        ) : (
          <div className="points-container grid">
            {filteredPoints.map(point => (
              <div
                key={point.id}
                className="point-item point-card"
                onClick={() => handlePointClick(point.id)}
              >
                <div className="point-header">
                  <div className="point-icon">{point.icon}</div>
                  <div className="point-info">
                    <h3 className="point-title">{point.title}</h3>
                  </div>
                  <div className="point-actions">
                    <button
                      className="edit-button"
                      onClick={(e) => handleEditClick(point.id, e)}
                      title="编辑"
                    >
                      ✏️
                    </button>
                  </div>
                </div>
                <p className="point-content">
                  {point.content.length > 100
                    ? `${point.content.substring(0, 100)}...`
                    : point.content
                  }
                </p>
                <div className="point-tags">
                  {point.tags.map(tag => (
                    <span key={tag} className="point-tag">{tag}</span>
                  ))}
                </div>
                <div className="point-meta">
                  <span className="point-date">
                    更新于 {point.updatedAt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
};

export default KnowledgePointsPage;