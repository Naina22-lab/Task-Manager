export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: { username: string } | null;
}

export interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}