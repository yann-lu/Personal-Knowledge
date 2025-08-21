import React, { useState, useEffect, useRef } from 'react';
import './SearchModal.css';

interface SearchResult {
  id: number;
  title: string;
  type: 'knowledge' | 'note';
  description: string;
  icon: string;
  count?: number;
  lastUpdated: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // 模拟最近浏览数据
  const recentItems: SearchResult[] = [
    {
      id: 1,
      title: '前端开发',
      type: 'knowledge',
      description: '知识库 • 前端 React 17 开发 • 53 个知识点',
      icon: '💻',
      count: 53,
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      title: 'React Hooks 最佳实践',
      type: 'note',
      description: '知识点 • 前端开发 • 2 小时前修改过',
      icon: '📝',
      lastUpdated: '2024-01-15'
    }
  ];

  // 模拟搜索功能
  const allItems: SearchResult[] = [
    ...recentItems,
    {
      id: 3,
      title: '项目管理',
      type: 'knowledge',
      description: '知识库 • 项目管理方法论 • 28 个知识点',
      icon: '📊',
      count: 28,
      lastUpdated: '2024-01-12'
    },
    {
      id: 4,
      title: '设计系统',
      type: 'knowledge',
      description: '知识库 • UI/UX设计规范 • 41 个知识点',
      icon: '🎨',
      count: 41,
      lastUpdated: '2024-01-10'
    }
  ];

  // 搜索逻辑
  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = allItems.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // 自动聚焦
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // 键盘事件处理
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  const handleItemClick = (item: SearchResult) => {
    console.log('点击了:', item.title);
    onClose();
  };

  if (!isOpen) return null;

  const displayItems = searchQuery.trim() ? searchResults : recentItems;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-header">
          <div className="search-input-container">
            <span className="search-icon">🔍</span>
            <input
              ref={inputRef}
              type="text"
              className="search-modal-input"
              placeholder="搜索知识库或知识点..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="search-modal-body">
          {!searchQuery.trim() && (
            <div className="search-section">
              <div className="search-section-title">最近浏览</div>
            </div>
          )}
          
          {displayItems.length > 0 ? (
            <div className="search-results">
              {displayItems.map((item) => (
                <div
                  key={item.id}
                  className="search-result-item"
                  onClick={() => handleItemClick(item)}
                >
                  <div className="search-result-icon">{item.icon}</div>
                  <div className="search-result-content">
                    <div className="search-result-title">{item.title}</div>
                    <div className="search-result-description">{item.description}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : searchQuery.trim() ? (
            <div className="search-empty">
              <div className="search-empty-icon">🔍</div>
              <div className="search-empty-text">未找到相关内容</div>
              <div className="search-empty-hint">尝试使用其他关键词搜索</div>
            </div>
          ) : null}
        </div>

        <div className="search-modal-footer">
          <div className="search-shortcuts">
            <div className="search-shortcut">
              <kbd>↑</kbd><kbd>↓</kbd> 导航
            </div>
            <div className="search-shortcut">
              <kbd>↵</kbd> 选择
            </div>
            <div className="search-shortcut">
              <kbd>esc</kbd> 关闭
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;