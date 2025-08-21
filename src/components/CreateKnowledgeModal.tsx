import React, { useState } from 'react';
import './CreateKnowledgeModal.css';

interface CreateKnowledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; description: string; icon: string }) => void;
}

const icons = [
  '📚', '💻', '📊', '🎨', '💡', '🔧', '🎯', '🚀',
  '⭐', '🔥', '✨', '📝', '💼', '🎓', '🧪', '⚡'
];

export const CreateKnowledgeModal: React.FC<CreateKnowledgeModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [selectedIcon, setSelectedIcon] = useState('📚');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (name.trim()) {
      onSubmit({
        name: name.trim(),
        description: description.trim(),
        icon: selectedIcon
      });
      // 重置表单
      setName('');
      setDescription('');
      setSelectedIcon('📚');
      onClose();
    }
  };

  const handleCancel = () => {
    // 重置表单
    setName('');
    setDescription('');
    setSelectedIcon('📚');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">新建知识库</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="form-section">
            <label className="form-label">选择图标</label>
            <div className="icon-grid">
              {icons.map((icon) => (
                <button
                  key={icon}
                  className={`icon-button ${
                    selectedIcon === icon ? 'icon-button-selected' : ''
                  }`}
                  onClick={() => setSelectedIcon(icon)}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">
              知识库名称 <span className="required">*</span>
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="输入知识库名称"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
            />
          </div>

          <div className="form-section">
            <label className="form-label">
              描述 <span className="required">*</span>
            </label>
            <textarea
              className="form-textarea"
              placeholder="描述这个知识库的用途和内容"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
              rows={4}
            />
            <div className="char-count">{description.length}/500</div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={handleCancel}>
            取消
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            创建知识库
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateKnowledgeModal;