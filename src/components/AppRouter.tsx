import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './HomePage';
import KnowledgePointsPage from './KnowledgePointsPage';
import { NewKnowledgePoint } from './NewKnowledgePoint';
import KnowledgePointView from './KnowledgePointView';
import KnowledgePointEdit from './KnowledgePointEdit';

interface AppRouterProps {
  knowledgeBases: any[];
  onCreateKnowledge: (data: { name: string; description: string; icon: string }) => void;
  onKnowledgeCardClick: (id: number) => void;
}

export const AppRouter: React.FC<AppRouterProps> = ({
  knowledgeBases,
  onCreateKnowledge,
  onKnowledgeCardClick
}) => {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              knowledgeBases={knowledgeBases}
              onCreateKnowledge={onCreateKnowledge}
              onKnowledgeCardClick={onKnowledgeCardClick}
            />
          } 
        />
        <Route 
          path="/knowledge/:id" 
          element={<KnowledgePointsPage />} 
        />
        <Route 
           path="/knowledge-point/:id" 
           element={<KnowledgePointView />} 
         />
         <Route 
           path="/knowledge-point/:id/edit" 
           element={<KnowledgePointEdit />} 
         />
        <Route 
          path="/knowledge/:id/new-point" 
          element={<NewKnowledgePoint />} 
        />
      </Routes>
    </Router>
  );
};