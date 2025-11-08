import React, { createContext, useContext, useState, useEffect } from 'react';
import type {  ReactNode} from 'react';
import MockAPI from '../services/MockAPI';
import type { Task, AuthState, TasksState } from '../types';

interface AppState {
  auth: AuthState;
  tasks: TasksState;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  loadTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const AppContext = createContext<AppState | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    token: null,
    user: null
  });

  const [tasks, setTasks] = useState<TasksState>({
    tasks: [],
    loading: false,
    error: null
  });

  useEffect(() => {
    const savedAuth = MockAPI.getAuth();
    if (savedAuth?.isAuthenticated) {
      setAuth(savedAuth);
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const authData = await MockAPI.login(username, password);
      setAuth(authData);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    MockAPI.clearAuth();
    setAuth({ isAuthenticated: false, token: null, user: null });
    setTasks({ tasks: [], loading: false, error: null });
  };

  const loadTasks = async () => {
    setTasks(prev => ({ ...prev, loading: true, error: null }));
    try {
      const data = await MockAPI.fetchTasks();
      setTasks({ tasks: data, loading: false, error: null });
    } catch (error) {
      setTasks(prev => ({ ...prev, loading: false, error: 'Failed to load tasks' }));
    }
  };

  const addTask = async (task: Omit<Task, 'id' | 'createdAt'>) => {
    try {
      const newTask = await MockAPI.createTask(task);
      setTasks(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
    } catch (error) {
      throw error;
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const updated = await MockAPI.updateTask(id, updates);
      setTasks(prev => ({
        ...prev,
        tasks: prev.tasks.map(t => t.id === id ? updated : t)
      }));
    } catch (error) {
      throw error;
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await MockAPI.deleteTask(id);
      setTasks(prev => ({
        ...prev,
        tasks: prev.tasks.filter(t => t.id !== id)
      }));
    } catch (error) {
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{
      auth,
      tasks,
      login,
      logout,
      loadTasks,
      addTask,
      updateTask,
      deleteTask
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};