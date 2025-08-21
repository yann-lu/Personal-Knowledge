import React, { useState } from 'react';
import { CreateKnowledgeModal } from './CreateKnowledgeModal';
import { SearchModal } from './SearchModal';
import { useNavigate } from 'react-router-dom';

// 头部组件
interface HeaderProps {
  onOpenModal: () => void;
  onOpenSearch: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenModal, onOpenSearch }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">📚</div>
          <div className="logo-text">
            <h1>知识库</h1>
            <p>智能知识管理系统</p>
          </div>
        </div>
        <div className="header-actions">
          <div className="search-box" onClick={onOpenSearch}>
            <input 
              type="text" 
              placeholder="搜索知识库或知识点" 
              className="search-input"
              readOnly
            />
            <span className="search-shortcut">⌘ K</span>
          </div>
          <button className="new-knowledge-btn" onClick={onOpenModal}>
            + 新建知识库
          </button>
        </div>
      </div>
    </header>
  );
};

// 统计数据组件
const StatsSection: React.FC = () => {
  return (
    <div className="stats-section">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-number">6</div>
            <div className="stat-label">知识库</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <div className="stat-number">312</div>
            <div className="stat-label">知识点</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏷️</div>
          <div className="stat-content">
            <div className="stat-number">45</div>
            <div className="stat-label">标签</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-number">28</div>
            <div className="stat-label">收藏</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 知识库卡片组件
interface KnowledgeCardProps {
  id: number;
  title: string;
  icon: string;
  count: number;
  date: string;
  description: string;
  color: string;
  onClick?: (id: number) => void;
}

const KnowledgeCard: React.FC<KnowledgeCardProps> = ({ 
  id,
  title, 
  icon, 
  count, 
  date, 
  description, 
  color,
  onClick 
}) => {
  return (
    <div className="knowledge-card" onClick={() => onClick?.(id)}>
      <div className="card-header">
        <div className="card-icon" style={{ backgroundColor: color }}>{icon}</div>
        <div className="card-meta">
          <span className="card-count">{count} 个知识点</span>
          <span className="card-date">{date}</span>
        </div>
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

interface HomePageProps {
  knowledgeBases: any[];
  onCreateKnowledge: (data: { name: string; description: string; icon: string }) => void;
  onKnowledgeCardClick: (id: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  knowledgeBases,
  onCreateKnowledge,
  onKnowledgeCardClick
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleKnowledgeCardClick = (id: number) => {
    navigate(`/knowledge/${id}`);
  };

  return (
    <>
      <Header 
        onOpenModal={() => setIsModalOpen(true)} 
        onOpenSearch={() => setIsSearchOpen(true)} 
      />
      <main className="main-content">
        <div className="content-container">
          <StatsSection />
          <div className="knowledge-grid">
            {knowledgeBases.map((kb) => (
              <KnowledgeCard key={kb.id} {...kb} onClick={handleKnowledgeCardClick} />
            ))}
          </div>
        </div>
      </main>
      
      <CreateKnowledgeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={onCreateKnowledge}
      />
      
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
};