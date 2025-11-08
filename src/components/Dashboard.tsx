import React, { useState, useEffect } from 'react';
import { CheckCircle2, LogOut, Plus, Circle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import  type { Task } from '../types';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const { auth, tasks, logout, loadTasks, addTask, updateTask, deleteTask } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (task: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      await updateTask(editingTask.id, task);
    } else {
      await addTask(task);
    }
    setEditingTask(undefined);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };

  const handleStatusChange = async (id: string, status: Task['status']) => {
    await updateTask(id, { status });
  };

  const todoTasks = tasks.tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.tasks.filter(t => t.status === 'in-progress');
  const doneTasks = tasks.tasks.filter(t => t.status === 'done');

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="dashboard-header-content">
          <div className="dashboard-header-left">
            <div className="dashboard-logo">
              <CheckCircle2 size={24} />
            </div>
            <div className="dashboard-header-info">
              <h1>Task Manager</h1>
              <p>Welcome, {auth.user?.username}</p>
            </div>
          </div>
          <button onClick={logout} className="logout-button">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-controls">
          <div className="dashboard-info">
            <h2>Your Tasks</h2>
            <p>
              {tasks.tasks.length} {tasks.tasks.length === 1 ? 'task' : 'tasks'} total
            </p>
          </div>
          <button
            onClick={() => {
              setEditingTask(undefined);
              setModalOpen(true);
            }}
            className="new-task-button"
          >
            <Plus size={20} />
            New Task
          </button>
        </div>

        {tasks.loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading tasks...</p>
          </div>
        ) : tasks.error ? (
          <div className="error-container">
            <p>{tasks.error}</p>
          </div>
        ) : tasks.tasks.length === 0 ? (
          <div className="empty-state">
            <Circle size={48} />
            <h3>No tasks yet</h3>
            <p>Get started by creating your first task</p>
            <button
              onClick={() => {
                setEditingTask(undefined);
                setModalOpen(true);
              }}
              className="empty-state-button"
            >
              <Plus size={20} />
              Create Task
            </button>
          </div>
        ) : (
          <div className="tasks-grid">
            <div className="task-column">
              <h3>
                <Circle size={20} />
                To Do
                <span className="count">({todoTasks.length})</span>
              </h3>
              <div className="task-list">
                {todoTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={() => handleEdit(task)}
                    onDelete={() => handleDelete(task.id)}
                    onStatusChange={(status) => handleStatusChange(task.id, status)}
                  />
                ))}
                {todoTasks.length === 0 && (
                  <div className="no-tasks">No tasks to do</div>
                )}
              </div>
            </div>

            <div className="task-column">
              <h3>
                <Clock size={20} />
                In Progress
                <span className="count">({inProgressTasks.length})</span>
              </h3>
              <div className="task-list">
                {inProgressTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={() => handleEdit(task)}
                    onDelete={() => handleDelete(task.id)}
                    onStatusChange={(status) => handleStatusChange(task.id, status)}
                  />
                ))}
                {inProgressTasks.length === 0 && (
                  <div className="no-tasks">No tasks in progress</div>
                )}
              </div>
            </div>

            <div className="task-column">
              <h3>
                <CheckCircle2 size={20} />
                Done
                <span className="count">({doneTasks.length})</span>
              </h3>
              <div className="task-list">
                {doneTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={() => handleEdit(task)}
                    onDelete={() => handleDelete(task.id)}
                    onStatusChange={(status) => handleStatusChange(task.id, status)}
                  />
                ))}
                {doneTasks.length === 0 && (
                  <div className="no-tasks">No completed tasks</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(undefined);
          }}
          onSave={handleAddTask}
        />
      )}
    </div>
  );
};

export default Dashboard;