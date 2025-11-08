import React from 'react';
import { Circle, Clock, CheckCircle2, Edit2, Trash2 } from 'lucide-react';
import type { Task } from '../types';
import '../styles/TaskCard.css';

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: Task['status']) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const statusConfig = {
    'todo': { icon: Circle, className: 'todo', label: 'To Do' },
    'in-progress': { icon: Clock, className: 'in-progress', label: 'In Progress' },
    'done': { icon: CheckCircle2, className: 'done', label: 'Done' }
  };

  const config = statusConfig[task.status];
  const StatusIcon = config.icon;

  return (
    <div className="task-card">
      <div className="task-card-header">
        <div className="task-card-content">
          <h3 className="task-card-title">{task.title}</h3>
          <p className="task-card-description">{task.description}</p>
        </div>
        <div className="task-card-actions">
          <button
            onClick={onEdit}
            className="action-button edit"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={onDelete}
            className="action-button delete"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="task-card-footer">
        <div className={`status-badge ${config.className}`}>
          <StatusIcon size={16} />
          <span>{config.label}</span>
        </div>
        
        <select
          value={task.status}
          onChange={(e) => onStatusChange(e.target.value as Task['status'])}
          className="status-select"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;