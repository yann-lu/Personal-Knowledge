import React, { useState, useEffect } from 'react';
import { AppRouter } from './components/AppRouter';
import './App.css';



// 主应用组件
function App() {

  const [knowledgeBases, setKnowledgeBases] = useState([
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
  ]);

  const handleCreateKnowledge = (data: { name: string; description: string; icon: string }) => {
    const newKnowledge = {
      id: knowledgeBases.length + 1,
      title: data.name,
      icon: data.icon,
      count: 0,
      date: new Date().toISOString().split('T')[0],
      description: data.description,
      color: '#6366f1'
    };
    setKnowledgeBases([...knowledgeBases, newKnowledge]);
  };

  const handleKnowledgeCardClick = (id: number) => {
    // 路由跳转将在HomePage组件中处理
  };





  return (
    <div className="app">
      <AppRouter
        knowledgeBases={knowledgeBases}
        onCreateKnowledge={handleCreateKnowledge}
        onKnowledgeCardClick={handleKnowledgeCardClick}
      />
    </div>
  );
}

export default App;
